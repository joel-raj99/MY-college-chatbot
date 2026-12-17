import { NextResponse } from 'next/server';
import { readDB, writeDB } from '@/lib/db';

export async function GET(request) {
  try {
    const db = await readDB();
    return NextResponse.json(db);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read database: " + error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { action, payload } = body;
    const db = await readDB();

    if (!action) {
      return NextResponse.json({ error: "Action is required" }, { status: 400 });
    }


    switch (action) {
      case 'update_settings':
        db.settings = { ...db.settings, ...payload };
        break;

      case 'update_college_info':
        db.collegeInfo = { ...db.collegeInfo, ...payload };
        break;

      case 'save_keyword':
        if (!db.keywords) db.keywords = [];
        if (payload.id) {
          // Update existing keyword
          db.keywords = db.keywords.map(kw => kw.id === payload.id ? { ...kw, ...payload } : kw);
        } else {
          // Create new keyword
          const newKeyword = {
            id: `k-${Date.now()}`,
            keyword: payload.keyword.trim().toLowerCase(),
            reply: payload.reply
          };
          db.keywords.push(newKeyword);
        }
        break;

      case 'delete_keyword':
        db.keywords = (db.keywords || []).filter(kw => kw.id !== payload.id);
        break;

      case 'save_lead':
        if (!db.leads) db.leads = [];
        if (payload.id) {
          // Update existing lead
          db.leads = db.leads.map(lead => lead.id === payload.id ? { ...lead, ...payload } : lead);
        } else {
          // Create new lead
          const newLead = {
            id: `l-${Date.now()}`,
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            course: payload.course || 'Unspecified',
            status: payload.status || 'New',
            notes: payload.notes || '',
            createdAt: new Date().toISOString(),
            chatHistory: payload.chatHistory || []
          };
          db.leads.push(newLead);
        }
        break;

      case 'delete_lead':
        db.leads = (db.leads || []).filter(lead => lead.id !== payload.id);
        break;

      case 'update_lead_status':
        db.leads = (db.leads || []).map(lead => lead.id === payload.id ? { ...lead, status: payload.status } : lead);
        break;

      case 'update_lead_notes':
        db.leads = (db.leads || []).map(lead => lead.id === payload.id ? { ...lead, notes: payload.notes } : lead);
        break;

      case 'save_admission':
        if (!db.admissions) db.admissions = [];
        if (payload.id) {
          db.admissions = db.admissions.map(adm => adm.id === payload.id ? { ...adm, ...payload } : adm);
        } else {
          const newAdmission = {
            id: `ADM-${Date.now().toString().slice(-6)}`,
            username: payload.username,
            transactionId: payload.transactionId,
            orderId: payload.orderId || '',
            paymentGateway: payload.paymentGateway || 'Razorpay',
            paymentMethod: payload.paymentMethod || 'UPI',
            paymentAmount: payload.paymentAmount || '₹500',
            paymentStatus: payload.paymentStatus || 'Paid',
            paidAt: payload.paidAt || new Date().toISOString(),
            fullName: payload.fullName || payload.username,
            email: payload.email || '',
            phone: payload.phone || '',
            dob: payload.dob || '',
            gender: payload.gender || '',
            guardianName: payload.guardianName || '',
            guardianPhone: payload.guardianPhone || '',
            address: payload.address || '',
            city: payload.city || '',
            state: payload.state || '',
            pincode: payload.pincode || '',
            course: payload.course || '',
            schoolName: payload.schoolName || '',
            board: payload.board || '',
            passingYear: payload.passingYear || '',
            percentage: payload.percentage || '',
            documents: payload.documents || [],
            status: payload.status || 'Pending Review',
            notes: payload.notes || '',
            createdAt: new Date().toISOString()
          };
          db.admissions.unshift(newAdmission);
        }
        break;

      case 'update_admission':
        db.admissions = (db.admissions || []).map(adm => adm.id === payload.id ? { ...adm, ...payload } : adm);
        break;

      case 'delete_admission':
        db.admissions = (db.admissions || []).filter(adm => adm.id !== payload.id);
        break;

      default:
        return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
    }

    const writeResult = await writeDB(db);
    const isSuccess = typeof writeResult === 'boolean' ? writeResult : writeResult?.success;

    if (isSuccess) {
      return NextResponse.json({ success: true, db, warning: writeResult?.warning });
    } else {
      const errorMsg = (typeof writeResult === 'object' && writeResult?.error) 
        ? writeResult.error 
        : "Failed to write data";
      return NextResponse.json({ error: errorMsg }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to process request: " + error.message }, { status: 500 });
  }
}
