import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | College Admission Portal',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-200 font-sans">
      <header className="border-b border-white/10 bg-[#060913]/90 backdrop-blur-xl px-6 lg:px-16 h-16 flex items-center justify-between sticky top-0 z-20">
        <Link href="/" className="font-extrabold text-sm text-white tracking-tight">
          ← Back to College Portal
        </Link>
        <Link href="/terms" className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition">
          Terms &amp; Conditions →
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-14 space-y-8">
        <div className="space-y-2 border-b border-white/10 pb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
            Data Protection &amp; Privacy
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Privacy Policy</h1>
          <p className="text-xs text-slate-400">Last Updated: Academic Cycle 2026–2027</p>
        </div>

        <section className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
            <p>
              When you submit an admission enquiry, chat with our multilingual AI counselor, or complete an online admission application, we collect your name, email address, phone number, guardian details, academic records, payment transaction reference, and uploaded supporting documents.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">2. How We Use Your Data</h2>
            <p>
              Collected information is used strictly to evaluate admission eligibility, process your application, verify fee transactions, communicate admission status updates, and assist you with course, hostel, and scholarship enquiries.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">3. Chatbot &amp; Voice Interactions</h2>
            <p>
              Messages sent in the admission chatbot are stored alongside your enquiry record so admission counselors can follow up effectively. Browser speech recognition and text-to-speech operate locally through your browser&apos;s speech APIs in your selected language.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">4. Document Security &amp; Access</h2>
            <p>
              Uploaded marksheets, identity proofs, and photographs are routed to the college&apos;s Admission Panel Docs and restricted to authorized admission administrators. We never sell or rent applicant data to third parties.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">5. Contact &amp; Data Requests</h2>
            <p>
              To request corrections or removal of your admission enquiry or submitted application records, please contact the college Admission Office using the email and phone details listed on the homepage.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
