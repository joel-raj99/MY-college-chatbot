"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import CollegeLogo from '@/components/CollegeLogo';

export default function OnlineAdmissionPage() {
  const [collegeInfo, setCollegeInfo] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Step 1: Payment Gate State (Application Form only appears after paymentSuccess)
  const [payerUsername, setPayerUsername] = useState('');
  const [payerEmail, setPayerEmail] = useState('');
  const [payerPhone, setPayerPhone] = useState('');
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [razorpayTab, setRazorpayTab] = useState('upi'); // upi, card, netbanking, wallet
  const [upiId, setUpiId] = useState('applicant@okicici');
  const [cardDetails, setCardDetails] = useState({ number: '4111 •••• •••• 1111', expiry: '12/29', cvv: '123' });
  const [selectedBank, setSelectedBank] = useState('SBI');
  const [selectedWallet, setSelectedWallet] = useState('Google Pay');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [paymentInfo, setPaymentInfo] = useState(null); // { username, transactionId, orderId, method, amount, paidAt }

  // Step 2: Application Form State (only unlocked when paymentInfo is set)
  const [appForm, setAppForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Female',
    guardianName: '',
    guardianPhone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    course: '',
    schoolName: '',
    board: 'State Board',
    passingYear: '2026',
    percentage: ''
  });

  // Uploaded Admission Docs
  const [documents, setDocuments] = useState([]);
  const [uploadingDocLabel, setUploadingDocLabel] = useState('');
  const [docUploadError, setDocUploadError] = useState('');

  // Submission State
  const [isSubmittingApp, setIsSubmittingApp] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch('/api/db')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ignore && data?.collegeInfo) {
          setCollegeInfo(data.collegeInfo);
          const list = data.collegeInfo.courses || [];
          setCourses(list);
          if (list.length > 0) {
            setAppForm((prev) => ({ ...prev, course: list[0].name }));
          }
        }
      })
      .catch((err) => console.error('Failed to load college info:', err))
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const handleOpenRazorpay = (e) => {
    e.preventDefault();
    setPaymentError('');
    if (!payerUsername.trim()) {
      const msg = 'Please enter your Username / Full Name to proceed with payment.';
      setPaymentError(msg);
      toast.error(msg);
      return;
    }
    setShowRazorpayModal(true);
  };

  const handleSimulateRazorpayPayment = () => {
    setIsProcessingPayment(true);
    setPaymentError('');

    setTimeout(() => {
      const randSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const timestampPart = Date.now().toString().slice(-8);
      const transactionId = `pay_RZP${timestampPart}${randSuffix}`;
      const orderId = `order_RZP${timestampPart}`;

      const methodLabel =
        razorpayTab === 'upi'
          ? `UPI (${upiId || 'UPI'})`
          : razorpayTab === 'card'
          ? 'Card (Visa •••• 1111)'
          : razorpayTab === 'netbanking'
          ? `NetBanking (${selectedBank})`
          : `Wallet (${selectedWallet})`;

      const receipt = {
        username: payerUsername.trim(),
        transactionId,
        orderId,
        paymentGateway: 'Razorpay',
        paymentMethod: methodLabel,
        paymentAmount: '₹500',
        paymentStatus: 'Paid',
        paidAt: new Date().toISOString()
      };

      setPaymentInfo(receipt);
      setAppForm((prev) => ({
        ...prev,
        fullName: payerUsername.trim(),
        email: payerEmail.trim() || prev.email,
        phone: payerPhone.trim() || prev.phone
      }));
      setIsProcessingPayment(false);
      setShowRazorpayModal(false);
      toast.success(`Payment successful! Transaction ID: ${transactionId}`);
    }, 1200);
  };

  const handleDocUpload = async (e, docLabel) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setDocUploadError('');
    if (file.size > 10 * 1024 * 1024) {
      const msg = `File "${file.name}" exceeds 10MB limit.`;
      setDocUploadError(msg);
      toast.error(msg);
      return;
    }

    setUploadingDocLabel(docLabel);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Document upload failed');
      }

      setDocuments((prev) => [
        ...prev.filter((d) => d.label !== docLabel),
        {
          label: docLabel,
          fileName: data.fileName,
          size: data.size,
          fileUrl: data.fileUrl,
          storageType: data.storageType,
          uploadedAt: new Date().toISOString()
        }
      ]);
      toast.success(`${docLabel} uploaded successfully!`);
    } catch (err) {
      setDocUploadError(err.message);
      toast.error(err.message);
    } finally {
      setUploadingDocLabel('');
    }
  };

  const handleRemoveDoc = (label) => {
    setDocuments((prev) => prev.filter((d) => d.label !== label));
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    if (!paymentInfo) return;

    setIsSubmittingApp(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_admission',
          payload: {
            username: paymentInfo.username,
            transactionId: paymentInfo.transactionId,
            orderId: paymentInfo.orderId,
            paymentGateway: paymentInfo.paymentGateway,
            paymentMethod: paymentInfo.paymentMethod,
            paymentAmount: paymentInfo.paymentAmount,
            paymentStatus: paymentInfo.paymentStatus,
            paidAt: paymentInfo.paidAt,
            ...appForm,
            documents
          }
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      const saved = data.db?.admissions?.[0] || {
        id: `ADM-${Date.now().toString().slice(-6)}`,
        username: paymentInfo.username,
        transactionId: paymentInfo.transactionId,
        course: appForm.course,
        documents
      };
      setSubmittedRecord(saved);
      toast.success('Application submitted to Admission Panel Docs!');
    } catch (err) {
      setSubmitError(err.message);
      toast.error(err.message);
    } finally {
      setIsSubmittingApp(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-violet-600 border-t-transparent"></div>
          <p className="text-xs font-semibold text-slate-500">Loading Online Admission Portal...</p>
        </div>
      </div>
    );
  }

  const collegeName = collegeInfo?.name || 'Sandhiya Arts & Science College';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 px-6 lg:px-14 h-16 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link href="/" className="shrink-0">
            <CollegeLogo name={collegeName} size="sm" />
          </Link>
          <div>
            <h1 className="font-extrabold text-xs sm:text-sm text-slate-900 tracking-tight uppercase">{collegeName}</h1>
            <p className="text-[10px] text-violet-600 font-bold uppercase tracking-wider">Online Admission Portal</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/offline-admission-form.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-violet-700 border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 transition"
          >
            Offline Admission (PDF)
          </a>
          <Link
            href="/"
            className="text-xs font-bold text-violet-700 hover:text-violet-800 border border-violet-200 bg-violet-50 rounded-lg px-3.5 py-1.5 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Progress Stepper */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className={`p-3 rounded-xl border ${!paymentInfo ? 'bg-violet-50 border-violet-300 text-violet-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider">Step 1</p>
              <p className="text-xs font-bold mt-0.5">{paymentInfo ? '✓ Payment Paid (Razorpay)' : 'Fee Payment (Razorpay)'}</p>
            </div>
            <div className={`p-3 rounded-xl border ${paymentInfo && !submittedRecord ? 'bg-violet-50 border-violet-300 text-violet-800' : submittedRecord ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider">Step 2</p>
              <p className="text-xs font-bold mt-0.5">{submittedRecord ? '✓ Application Filled' : paymentInfo ? 'Fill Application Form' : '🔒 Locked Until Payment'}</p>
            </div>
            <div className={`p-3 rounded-xl border ${submittedRecord ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider">Step 3</p>
              <p className="text-xs font-bold mt-0.5">{submittedRecord ? '✓ Sent to Admission Docs' : 'Admin Verification'}</p>
            </div>
          </div>
        </div>

        {/* STEP 1: PAYMENT GATE (Application Form hidden until payment succeeds) */}
        {!paymentInfo && !submittedRecord && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-linear-to-r from-[#072654] to-[#0f3c7c] px-6 py-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-wider mb-2">
                  <span>🔒 Step 1 Required</span>
                  <span>•</span>
                  <span>Razorpay Gateway</span>
                </div>
                <h2 className="text-xl font-extrabold tracking-tight">Admission Application Fee Payment</h2>
                <p className="text-xs text-blue-100 mt-1">
                  Complete the application fee payment first to unlock the Online Admission Application Form.
                </p>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-right shrink-0">
                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-bold">Application Fee</p>
                <p className="text-2xl font-black text-white">₹500</p>
              </div>
            </div>

            <form onSubmit={handleOpenRazorpay} className="p-6 sm:p-8 space-y-5">
              {paymentError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {paymentError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Applicant Username / Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your username (e.g. Sandhiya R)"
                    value={payerUsername}
                    onChange={(e) => setPayerUsername(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3395FF]"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Your Username and Transaction ID will be automatically added to your Application Form after payment.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Email ID
                  </label>
                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={payerEmail}
                    onChange={(e) => setPayerEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3395FF]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={payerPhone}
                    onChange={(e) => setPayerPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3395FF]"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                <span className="text-lg leading-none">🔒</span>
                <div className="text-xs text-amber-900">
                  <p className="font-bold">Application Form Locked Before Payment</p>
                  <p className="text-amber-800 mt-0.5">
                    Once your Razorpay dummy payment succeeds, the full Online Application Form will unlock immediately with your Username and Transaction ID pre-filled.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#072654] hover:bg-[#0d397a] text-white font-bold text-sm shadow-lg shadow-blue-900/20 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Pay ₹500 Securely with Razorpay</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: ONLINE APPLICATION FORM (Only shown AFTER payment succeeds) */}
        {paymentInfo && !submittedRecord && (
          <div className="space-y-6">
            {/* Verified Payment Banner */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-emerald-950">Payment Successful! Application Form Unlocked</h3>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Paid {paymentInfo.paymentAmount} via {paymentInfo.paymentGateway} ({paymentInfo.paymentMethod})
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right bg-white/80 border border-emerald-200 rounded-xl px-4 py-2">
                <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Transaction ID</p>
                <p className="text-xs font-mono font-bold text-emerald-950">{paymentInfo.transactionId}</p>
              </div>
            </div>

            {/* Application Form */}
            <form onSubmit={handleSubmitApplication} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Online Admission Application Form</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Complete your personal, academic, and document details below. All data will be sent to the Admin Panel (Admission Panel Docs).
                </p>
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {submitError}
                </div>
              )}

              {/* Auto-populated Payment Info Section */}
              <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-violet-800">Verified Payment Credentials (Auto-Filled)</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">PAID • ₹500</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Username (Auto-Added)</label>
                    <input
                      type="text"
                      value={paymentInfo.username}
                      readOnly
                      className="w-full bg-white border border-violet-200 rounded-lg px-3.5 py-2 text-xs font-bold text-slate-900 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Transaction ID (Auto-Added)</label>
                    <input
                      type="text"
                      value={paymentInfo.transactionId}
                      readOnly
                      className="w-full bg-white border border-violet-200 rounded-lg px-3.5 py-2 text-xs font-mono font-bold text-emerald-700 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Section 1: Personal Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">1. Personal & Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={appForm.fullName}
                      onChange={(e) => setAppForm({ ...appForm, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email ID <span className="text-red-500">*</span></label>
                    <input
                      type="email"
                      required
                      placeholder="student@example.com"
                      value={appForm.email}
                      onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Mobile Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={appForm.phone}
                      onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Date of Birth <span className="text-red-500">*</span></label>
                      <input
                        type="date"
                        required
                        value={appForm.dob}
                        onChange={(e) => setAppForm({ ...appForm, dob: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Gender</label>
                      <select
                        value={appForm.gender}
                        onChange={(e) => setAppForm({ ...appForm, gender: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Parent / Guardian Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={appForm.guardianName}
                      onChange={(e) => setAppForm({ ...appForm, guardianName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Parent Phone <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={appForm.guardianPhone}
                      onChange={(e) => setAppForm({ ...appForm, guardianPhone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Residential Address <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="Door No, Street, Area"
                      value={appForm.address}
                      onChange={(e) => setAppForm({ ...appForm, address: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3 sm:col-span-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">City <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={appForm.city}
                        onChange={(e) => setAppForm({ ...appForm, city: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">State <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={appForm.state}
                        onChange={(e) => setAppForm({ ...appForm, state: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pincode <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={appForm.pincode}
                        onChange={(e) => setAppForm({ ...appForm, pincode: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Course & Academic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">2. Program & Academic Qualification</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Program / Department Applying For <span className="text-red-500">*</span></label>
                    <select
                      value={appForm.course}
                      onChange={(e) => setAppForm({ ...appForm, course: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      required
                    >
                      {courses.map((c) => (
                        <option key={c.id || c.name} value={c.name}>
                          {c.name} ({c.duration} — {c.fees})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">10+2 School / Institution Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={appForm.schoolName}
                      onChange={(e) => setAppForm({ ...appForm, schoolName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Board</label>
                      <input
                        type="text"
                        value={appForm.board}
                        onChange={(e) => setAppForm({ ...appForm, board: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Year</label>
                      <input
                        type="text"
                        value={appForm.passingYear}
                        onChange={(e) => setAppForm({ ...appForm, passingYear: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Marks % <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 88%"
                        value={appForm.percentage}
                        onChange={(e) => setAppForm({ ...appForm, percentage: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Admission Documents Upload */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">3. Upload Admission Documents (Sent to Admin Admission Panel Docs)</h3>
                  <p className="text-[11px] text-slate-500 mt-1">Allowed formats: PDF, Word (.doc/.docx), or Image (.jpg/.png), max 10MB each.</p>
                </div>

                {docUploadError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {docUploadError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {['10+2 Marksheet', 'ID Proof / TC', 'Passport Photo'].map((docLabel) => {
                    const uploaded = documents.find((d) => d.label === docLabel);
                    const isUploadingThis = uploadingDocLabel === docLabel;
                    return (
                      <div key={docLabel} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-slate-800">{docLabel}</p>
                          {uploaded ? (
                            <p className="text-[11px] text-emerald-700 font-semibold mt-1 break-all">
                              ✓ {uploaded.fileName} ({uploaded.size})
                            </p>
                          ) : (
                            <p className="text-[10px] text-slate-400 mt-1">No file chosen</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="flex-1 text-center cursor-pointer px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-violet-400 text-[11px] font-bold text-violet-700 transition">
                            {isUploadingThis ? 'Uploading...' : uploaded ? 'Replace File' : 'Upload File'}
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                              onChange={(e) => handleDocUpload(e, docLabel)}
                              disabled={Boolean(uploadingDocLabel)}
                              className="hidden"
                            />
                          </label>
                          {uploaded && (
                            <button
                              type="button"
                              onClick={() => handleRemoveDoc(docLabel)}
                              className="text-[11px] font-bold text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmittingApp}
                  className="w-full py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-violet-500/20 transition cursor-pointer"
                >
                  {isSubmittingApp ? 'Submitting Application to Admin Panel...' : 'Submit Online Admission Application'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: SUBMISSION SUCCESS */}
        {submittedRecord && (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-6 shadow-sm">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                Sent to Admin — Admission Panel Docs
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">Application Submitted Successfully!</h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Your online admission application, Razorpay transaction details, and uploaded documents have been submitted to the admissions office.
              </p>
            </div>

            <div className="max-w-lg mx-auto rounded-xl border border-slate-200 bg-slate-50 p-5 text-left space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Application ID:</span>
                <span className="font-mono font-bold text-slate-900">{submittedRecord.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Username:</span>
                <span className="font-bold text-slate-900">{submittedRecord.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Transaction ID:</span>
                <span className="font-mono font-bold text-emerald-700">{submittedRecord.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Program Applied:</span>
                <span className="font-bold text-slate-900 text-right">{submittedRecord.course}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Uploaded Docs:</span>
                <span className="font-bold text-violet-700">{submittedRecord.documents?.length || 0} File(s)</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/"
                className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md transition"
              >
                Return to College Website
              </Link>
              <Link
                href="/admin"
                className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition"
              >
                Open Admin Panel Docs
              </Link>
            </div>
          </div>
        )}
      </main>

      {/* DUMMY RAZORPAY CHECKOUT MODAL */}
      {showRazorpayModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-fadeIn">
            {/* Razorpay Branded Header */}
            <div className="bg-[#072654] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-[#3395FF] flex items-center justify-center font-black text-white text-lg shadow-sm">
                  R
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm">Razorpay Checkout</h3>
                    <span className="px-1.5 py-0.5 rounded bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[9px] font-bold uppercase">Test Mode</span>
                  </div>
                  <p className="text-[11px] text-blue-200 truncate max-w-55">{collegeName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => !isProcessingPayment && setShowRazorpayModal(false)}
                className="text-blue-200 hover:text-white text-lg leading-none p-1"
              >
                ✕
              </button>
            </div>

            {/* Amount & User Strip */}
            <div className="bg-[#0b3472] text-white px-5 py-2.5 flex items-center justify-between text-xs border-t border-white/10">
              <span>Applicant: <strong>{payerUsername}</strong></span>
              <span className="font-extrabold text-sm">₹500.00</span>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 text-[11px] font-bold">
              {[
                { id: 'upi', label: 'UPI / QR' },
                { id: 'card', label: 'Card' },
                { id: 'netbanking', label: 'NetBanking' },
                { id: 'wallet', label: 'Wallet' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRazorpayTab(tab.id)}
                  className={`py-2.5 transition ${
                    razorpayTab === tab.id
                      ? 'bg-white text-[#072654] border-b-2 border-[#3395FF]'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Payment Method Body */}
            <div className="p-5 space-y-4">
              {razorpayTab === 'upi' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Enter Dummy UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#3395FF]"
                    />
                  </div>
                  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-center text-[11px] text-slate-500">
                    Instant Dummy UPI Approval • GPay / PhonePe / Paytm
                  </div>
                </div>
              )}

              {razorpayTab === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Card Number (Dummy)</label>
                    <input
                      type="text"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Expiry</label>
                      <input
                        type="text"
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">CVV</label>
                      <input
                        type="password"
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              {razorpayTab === 'netbanking' && (
                <div className="grid grid-cols-2 gap-2">
                  {['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`p-2.5 rounded-lg border text-xs font-bold transition ${
                        selectedBank === bank
                          ? 'border-[#3395FF] bg-blue-50 text-[#072654]'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
              )}

              {razorpayTab === 'wallet' && (
                <div className="grid grid-cols-3 gap-2">
                  {['Google Pay', 'PhonePe', 'Paytm'].map((wallet) => (
                    <button
                      key={wallet}
                      type="button"
                      onClick={() => setSelectedWallet(wallet)}
                      className={`p-2.5 rounded-lg border text-xs font-bold transition ${
                        selectedWallet === wallet
                          ? 'border-[#3395FF] bg-blue-50 text-[#072654]'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {wallet}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleSimulateRazorpayPayment}
                disabled={isProcessingPayment}
                className="w-full py-3 rounded-xl bg-[#3395FF] hover:bg-[#1b7fe8] disabled:opacity-60 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {isProcessingPayment ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                    <span>Processing Razorpay Payment...</span>
                  </>
                ) : (
                  <span>Pay Now ₹500.00</span>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-400">
                Secured by Razorpay Test Gateway • No real money is charged
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
