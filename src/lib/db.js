import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'college_chatbot';

let client;
let clientPromise;

if (uri) {
  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    client = new MongoClient(uri);
    clientPromise = client.connect();
  }
}

const dbPath = path.join(process.cwd(), 'src', 'lib', 'db.json');

const defaultData = {
  settings: {
    mode: "ai",
    apiKey: "",
    provider: "openrouter",
    model: "openai/gpt-3.5-turbo",
    systemPrompt: "You are the helpful AI Admission Counselor for Apex Institute of Technology & Sciences. Use the college information provided below to answer user queries."
  },
  collegeInfo: {
    name: "Apex Institute of Technology & Sciences",
    tagline: "Fostering Innovation, Integrity, and Excellence since 2010",
    description: "Apex Institute is a premier institution offering state-of-the-art engineering, management, and technology education.",
    location: "Silicon Valley, CA (Metro Campus)",
    email: "admissions@apex-institute.edu",
    phone: "+1 (555) 019-2834",
    courses: [
      { id: "c-1795960200001", name: "B.Sc. – Artificial Intelligence and Data Science (AIDS)", duration: "3 Years", fees: "₹1,50,000", eligibility: "10+2 qualification with Mathematics or Computer Science as a preferred subject." },
      { id: "c-1795960200006", name: "B.Sc. Computer Science", duration: "3 Years", fees: "₹75,000", eligibility: "10+2 qualification with Mathematics or Computer Science." },
      { id: "c-1795960200007", name: "B.Sc. Information Technology", duration: "3 Years", fees: "₹80,000", eligibility: "10+2 qualification from a recognized board." },
      { id: "c-1795960200002", name: "B.Sc. Mathematics", duration: "3 Years", fees: "₹60,000", eligibility: "10+2 qualification with Mathematics." },
      { id: "c-1795960200003", name: "B.Sc. Physics", duration: "3 Years", fees: "₹65,000", eligibility: "10+2 qualification with Physics and Mathematics." },
      { id: "c-1795960200004", name: "B.Sc. Chemistry", duration: "3 Years", fees: "₹65,000", eligibility: "10+2 qualification with Chemistry as a subject." },
      { id: "c-1795960200005", name: "B.Sc. Biotechnology", duration: "3 Years", fees: "₹85,000", eligibility: "10+2 qualification with Biology or related science subjects." }
    ],
    facilities: [
      { name: "Robotics & AI Center", description: "State-of-the-art laboratory powered by industry-grade equipment." }
    ],
    admissionProcess: [
      "Step 1: Submit online enquiry.",
      "Step 2: Fill Application Form."
    ],
    dates: [
      { event: "Applications Open", date: "August 1, 2026" }
    ]
  },
  keywords: [
    { id: "kw-fees-aids", keyword: "fees-aids", reply: "B.Sc. – Artificial Intelligence and Data Science (AIDS) (c-1795960200001) — Duration: 3 Years | Fees: ₹1,50,000 | Eligibility: 10+2 qualification with Mathematics or Computer Science as a preferred subject." },
    { id: "kw-fees-mathematics", keyword: "fees-mathematics", reply: "B.Sc. Mathematics (c-1795960200002) — Duration: 3 Years | Fees: ₹60,000 | Eligibility: 10+2 qualification with Mathematics." },
    { id: "kw-fees-physics", keyword: "fees-physics", reply: "B.Sc. Physics (c-1795960200003) — Duration: 3 Years | Fees: ₹65,000 | Eligibility: 10+2 qualification with Physics and Mathematics." },
    { id: "kw-fees-chemistry", keyword: "fees-chemistry", reply: "B.Sc. Chemistry (c-1795960200004) — Duration: 3 Years | Fees: ₹65,000 | Eligibility: 10+2 qualification with Chemistry as a subject." },
    { id: "kw-fees-biotechnology", keyword: "fees-biotechnology", reply: "B.Sc. Biotechnology (c-1795960200005) — Duration: 3 Years | Fees: ₹85,000 | Eligibility: 10+2 qualification with Biology or related science subjects." },
    { id: "kw-fees-cs", keyword: "fees-computer science", reply: "B.Sc. Computer Science (c-1795960200006) — Duration: 3 Years | Fees: ₹75,000 | Eligibility: 10+2 qualification with Mathematics or Computer Science." },
    { id: "kw-fees-it", keyword: "fees-information technology", reply: "B.Sc. Information Technology (c-1795960200007) — Duration: 3 Years | Fees: ₹80,000 | Eligibility: 10+2 qualification from a recognized board." },
    { id: "k1", keyword: "fees", reply: "Our annual tuition fees are: B.Sc. AIDS (₹1,50,000), B.Sc. Computer Science (₹75,000), B.Sc. Information Technology (₹80,000), B.Sc. Mathematics (₹60,000), B.Sc. Physics (₹65,000), B.Sc. Chemistry (₹65,000), and B.Sc. Biotechnology (₹85,000). Installment options and scholarships are available." }
  ],
  leads: []
};

// Helper for MongoDB operations
export async function getMongoDb() {
  if (!uri) return null;
  const client = await clientPromise;
  return client.db(dbName);
}

export async function readDB() {
  if (uri) {
    try {
      const db = await getMongoDb();
      const collection = db.collection('data');
      const data = await collection.findOne({ _id: 'main_data' });

      if (data) {
        delete data._id;
        return data;
      } else {
        // Initialize default data in MongoDB if empty
        await collection.insertOne({ _id: 'main_data', ...defaultData });
        return defaultData;
      }
    } catch (error) {
      console.error("MongoDB read error, falling back to local file:", error);
    }
  }

  // Fallback to db.json file
  try {
    if (!fs.existsSync(dbPath)) return defaultData;
    const fileContent = await fs.promises.readFile(dbPath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Error reading db.json:", error);
    return defaultData;
  }
}

export async function writeDB(data) {
  let fileWriteSuccess = true;
  try {
    const tempPath = `${dbPath}.tmp`;
    await fs.promises.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    await fs.promises.rename(tempPath, dbPath);
  } catch (error) {
    console.error("Error writing db.json:", error);
    fileWriteSuccess = false;
  }

  if (uri) {
    try {
      const db = await getMongoDb();
      const collection = db.collection('data');
      await collection.replaceOne({ _id: 'main_data' }, { _id: 'main_data', ...data }, { upsert: true });
      return true;
    } catch (error) {
      console.error("MongoDB write error:", error);
      return fileWriteSuccess;
    }
  }

  return fileWriteSuccess;
}
