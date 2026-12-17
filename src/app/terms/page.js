import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms and Conditions | College Admission Portal',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-200 font-sans">
      <header className="border-b border-white/10 bg-[#060913]/90 backdrop-blur-xl px-6 lg:px-16 h-16 flex items-center justify-between sticky top-0 z-20">
        <Link href="/" className="font-extrabold text-sm text-white tracking-tight">
          ← Back to College Portal
        </Link>
        <Link href="/privacy" className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition">
          Privacy Policy →
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-14 space-y-8">
        <div className="space-y-2 border-b border-white/10 pb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-[10px] font-bold uppercase tracking-wider">
            Legal &amp; Admissions Policy
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Terms and Conditions</h1>
          <p className="text-xs text-slate-400">Effective Academic Cycle: 2026–2027</p>
        </div>

        <section className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">1. Admission Portal Usage</h2>
            <p>
              By accessing this college portal, using the AI Admission Assistant, or submitting an online or offline admission application, you agree to provide accurate, complete, and truthful personal and academic information.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">2. Eligibility &amp; Program Selection</h2>
            <p>
              Admission to any B.Sc. department (including Artificial Intelligence &amp; Data Science, Computer Science, Information Technology, Mathematics, Physics, Chemistry, and Biotechnology) is subject to meeting the stated 10+2 eligibility criteria and verification of original certificates by the Admissions Committee.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">3. Application Fee &amp; Payment Terms</h2>
            <p>
              Online admission applications require payment of the prescribed application fee before the digital application form is unlocked. Recorded Transaction IDs and payment usernames are logged for admission verification in the Admission Panel Docs. Application fees are non-refundable once an application is submitted.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">4. Document Authenticity</h2>
            <p>
              All marksheets, transfer certificates, identity proofs, and photographs uploaded online or submitted offline must be genuine. Any falsified or tampered documentation will result in immediate cancellation of the admission application.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2">
            <h2 className="text-base font-bold text-white">5. Institutional Rights</h2>
            <p>
              The institution reserves the right to update program fee structures, admission deadlines, seat availability, and academic regulations as required by university or statutory guidelines.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
