import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import os from 'os';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'college_chatbot';

let client;
let clientPromise;

if (uri) {
  // Use global caching across both dev and production to prevent connection exhaustion in serverless
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
}

const projectDbPath = path.join(process.cwd(), 'src', 'lib', 'db.json');
const tmpDbPath = path.join(os.tmpdir(), 'college_chatbot_db.json');

// In-memory cache for fast read/write and serverless durability across invocations in the same container
let inMemoryData = null;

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
  leads: [],
  admissions: []
};

// Helper for MongoDB operations
export async function getMongoDb() {
  if (!uri) return null;
  const client = await clientPromise;
  return client.db(dbName);
}

export async function readDB() {
  // 1. Try MongoDB if configured
  if (uri) {
    try {
      const db = await getMongoDb();
      const collection = db.collection('data');
      const data = await collection.findOne({ _id: 'main_data' });

      if (data) {
        delete data._id;
        inMemoryData = data;
        return data;
      } else {
        // Initialize default data in MongoDB if empty
        await collection.insertOne({ _id: 'main_data', ...defaultData });
        inMemoryData = defaultData;
        return defaultData;
      }
    } catch (error) {
      console.error("MongoDB read error, falling back to local/tmp storage:", error.message);
    }
  }

  // 2. Return in-memory cache if available
  if (inMemoryData) {
    return inMemoryData;
  }

  // 3. Fallback to reading file (project db.json or tmp db.json)
  const pathsToTry = [projectDbPath, tmpDbPath];
  for (const filePath of pathsToTry) {
    try {
      if (fs.existsSync(filePath)) {
        const fileContent = await fs.promises.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(fileContent);
        inMemoryData = parsed;
        return parsed;
      }
    } catch (error) {
      console.warn(`Error reading db file at ${filePath}:`, error.message);
    }
  }

  inMemoryData = defaultData;
  return defaultData;
}

export async function writeDB(data) {
  let mongoSuccess = false;
  let mongoError = null;

  // Keep in-memory cache up to date
  inMemoryData = data;

  // 1. Write to MongoDB if URI is configured
  if (uri) {
    try {
      const db = await getMongoDb();
      const collection = db.collection('data');
      await collection.replaceOne({ _id: 'main_data' }, { _id: 'main_data', ...data }, { upsert: true });
      mongoSuccess = true;
    } catch (error) {
      mongoError = error.message;
      console.error("MongoDB write error:", error.message);
    }
  }

  // 2. Write to local or temporary filesystem
  let fileSuccess = false;
  let fileError = null;

  // Attempt write to project path first
  try {
    const tempPath = `${projectDbPath}.tmp`;
    await fs.promises.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    await fs.promises.rename(tempPath, projectDbPath);
    fileSuccess = true;
  } catch (error) {
    fileError = error.message;
    // On serverless/read-only hosts (like Vercel), projectDbPath is read-only (EROFS).
    // Fall back to /tmp which is writable on serverless platforms.
    try {
      const tmpTempPath = `${tmpDbPath}.tmp`;
      await fs.promises.writeFile(tmpTempPath, JSON.stringify(data, null, 2), 'utf-8');
      await fs.promises.rename(tmpTempPath, tmpDbPath);
      fileSuccess = true;
    } catch (tmpErr) {
      fileError = tmpErr.message;
      console.error("Tmp filesystem write error:", tmpErr.message);
    }
  }

  // 3. Return status
  if (mongoSuccess) {
    return { success: true };
  }

  if (fileSuccess) {
    if (uri && !mongoSuccess) {
      console.warn("Saved to temporary storage, but MongoDB write failed:", mongoError);
      return {
        success: true,
        warning: `Saved to temporary storage, but MongoDB write failed: ${mongoError}. Check MongoDB Atlas Network Access (allow 0.0.0.0/0).`
      };
    }
    return {
      success: true,
      warning: "Saved to local storage. Configure MONGODB_URI in your live deployment environment variables for permanent cloud persistence."
    };
  }

  const detailedReason = uri
    ? `MongoDB write failed: ${mongoError}. Local write failed: ${fileError}.`
    : `MONGODB_URI is missing in production environment variables, and filesystem is read-only (${fileError}). Please set MONGODB_URI in your hosting project settings.`;

  return {
    success: false,
    error: detailedReason
  };
}
