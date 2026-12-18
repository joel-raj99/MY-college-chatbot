"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CampusVideoBackdrop from '@/components/CampusVideoBackdrop';
import AdmissionChatbot from '@/components/AdmissionChatbot';
import CollegeLogo from '@/components/CollegeLogo';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const router = useRouter();
  const pageRef = useRef(null);

  const [db, setDb] = useState(null);
  const [loading, setLoading] = useState(true);

  // Floating Chatbot Controls
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatStep, setChatStep] = useState('form');
  const [preselectedCourse, setPreselectedCourse] = useState('');

  // Load College DB
  useEffect(() => {
    let ignore = false;
    fetch('/api/db')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ignore && data) {
          setDb(data);
        }
      })
      .catch((err) => {
        console.error('Error loading college info:', err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // GSAP Entrance, Scroll Reveal & Section-wise Parallax Effects
  useEffect(() => {
    if (loading || !db || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // 0. Global Top Scroll Progress Indicator (tracks both scroll down & scroll up)
      const progressBar = pageRef.current.querySelector('[data-scroll-progress]');
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2
            }
          }
        );
      }

      // 1. Hero Entrance Stagger Timeline
      const heroItems = gsap.utils.toArray('[data-hero-enter]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }

      // 1.2. Hero Foreground Scroll Parallax (moves smoothly up/down as you scroll)
      const heroContent = pageRef.current.querySelector('[data-hero-parallax]');
      const heroSection = pageRef.current.querySelector('#hero');
      if (heroContent && heroSection) {
        gsap.fromTo(
          heroContent,
          { y: 0, opacity: 1 },
          {
            y: -60,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5
            }
          }
        );
      }

      // 1.5. Hero Metrics Count-Up Animation
      gsap.utils.toArray('[data-countup]').forEach((el, idx) => {
        const target = parseInt(el.getAttribute('data-countup') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.6,
          delay: 0.35 + idx * 0.08,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target}${suffix}`;
          }
        });
      });

      // 2. Section-wise Bi-directional Scroll Reveal Blocks (plays on scroll down AND reverses/replays on scroll up)
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 5%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });

      // 3. Staggered Grid Cards inside Sections (bi-directional on scroll up & down)
      gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
        const cards = group.querySelectorAll('[data-stagger-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 32, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: 'bottom 5%',
                toggleActions: 'play reverse play reverse'
              }
            }
          );
        }
      });

      // 4. Section-wise Continuous Scroll Parallax (works seamlessly when scrolling up & down)
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '18');
        const triggerSection = el.closest('section') || el;

        gsap.fromTo(
          el,
          { yPercent: -speed * 0.6 },
          {
            yPercent: speed * 0.6,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
              invalidateOnRefresh: true
            }
          }
        );
      });

      // Refresh ScrollTrigger measurements once layout/media settle
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, pageRef);

    const handleLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoadRefresh);

    return () => {
      window.removeEventListener('load', handleLoadRefresh);
      ctx.revert();
    };
  }, [loading, db]);

  if (loading || !db) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#060913] text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-11 w-11 animate-spin rounded-full border-4 border-violet-500 border-t-cyan-400"></div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Loading Campus Experience...</p>
        </div>
      </div>
    );
  }

  const collegeInfo = db?.collegeInfo || {};
  const courses = collegeInfo.courses || [];
  const facilities = collegeInfo.facilities || [];
  const admissionProcess = collegeInfo.admissionProcess || [];
  const dates = collegeInfo.dates || [];

  return (
    <div ref={pageRef} className="min-h-screen bg-[#060913] font-sans text-slate-900 flex flex-col justify-between selection:bg-blue-600 selection:text-white overflow-x-hidden">

      {/* Sticky Glassmorphic Navbar */}
      <header className="sticky top-0 z-40 bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 px-6 lg:px-16 h-20 flex items-center justify-between text-white">
        <div
          data-scroll-progress
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-linear-to-r from-blue-500 via-cyan-400 to-violet-500 origin-left scale-x-0 pointer-events-none"
        />
        <div className="flex items-center gap-3">
          <CollegeLogo name={collegeInfo.name || 'Sandhiya Arts & Science'} />
          <div>
            <h1 className="font-extrabold text-sm tracking-tight text-white">
              {(collegeInfo.name || 'SANDHIYA ARTS & SCIENCE').toUpperCase()}
            </h1>
            <p className="text-[10px] text-cyan-300 font-semibold tracking-wider uppercase">Admissions 2026-27</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#courses" className="hover:text-white transition">Programs</a>
          <a href="#facilities" className="hover:text-white transition">Facilities</a>
          <a href="#process" className="hover:text-white transition">Admissions</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admission"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-600/25 transition"
          >
            Apply Online
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-2 border border-white/15 hover:border-cyan-400/50 rounded-xl px-4 py-2 text-xs font-bold text-slate-200 hover:text-white transition bg-white/5"
          >
            Admin Panel
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </header>

      <main className="flex-1">

        {/* SECTION 1: HERO — Background Video + GSAP Entrance + Parallax */}
        <section id="hero" className="relative min-h-[92vh] flex items-center bg-[#060913] text-white px-6 lg:px-16 py-20 overflow-hidden">
          <CampusVideoBackdrop
            videoSrc="/videos/campus-hero.webm"
            posterSrc="/images/hero-campus.jpg"
            alt="Campus golden hour aerial architecture"
            parallaxSpeed="22"
            overlayClassName="bg-linear-to-r from-[#060913]/92 via-[#060913]/72 to-[#060913]/45"
          />

          <div data-hero-parallax className="max-w-6xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center will-change-transform">
            <div className="lg:col-span-8 space-y-6">
              

              <h2 data-hero-enter className="text-4xl sm:text-6xl lg:text-[64px] font-black text-white tracking-tight leading-[1.04]">
                Your Gateway to Future-Ready{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 via-cyan-300 to-indigo-300">
                  Innovation &amp; Excellence
                </span>
              </h2>

              <p data-hero-enter className="max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                {collegeInfo.description}
              </p>

              {/* Primary CTA Actions */}
              <div data-hero-enter className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/admission"
                  className="px-7 py-3.5 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl shadow-violet-600/30 transition transform hover:-translate-y-0.5"
                >
                  Online Admission →
                </Link>
                <a
                  href="/offline-admission-form.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition transform hover:-translate-y-0.5"
                >
                  Offline Admission (PDF)
                </a>
                <button
                  onClick={() => {
                    setPreselectedCourse('');
                    setIsChatOpen(true);
                    setChatStep('form');
                  }}
                  className="px-7 py-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 text-xs font-bold border border-cyan-400/30 transition cursor-pointer"
                >
                  💬 Live AI Counselor
                </button>
              </div>

              {/* Hero Live Metrics Bar with GSAP Count-Up */}
              <div data-hero-enter className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-2xl">
                {[
                  { label: 'B.Sc. Departments', target: courses.length || 7, suffix: '' },
                  { label: 'Placement Record', target: 98, suffix: '%' },
                  { label: 'Years of Legacy', target: 15, suffix: '+' },
                  { label: 'Voice & Chat AI', target: 5, suffix: ' Langs' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/10 px-4 py-3 hover:border-blue-400/40 transition">
                    <p
                      data-countup={stat.target}
                      data-suffix={stat.suffix}
                      className="text-xl sm:text-2xl font-black text-white tabular-nums"
                    >
                      0{stat.suffix}
                    </p>
                    <p className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll Cue */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <span>Scroll to Explore</span>
            <span className="h-5 w-3.5 rounded-full border border-white/30 flex items-start justify-center p-0.5">
              <span className="h-1.5 w-1 rounded-full bg-cyan-300 animate-bounce"></span>
            </span>
          </div>
        </section>

        {/* SECTION 2: ABOUT — Editorial Split with Section-wise Campus Photograph & Counter-Parallax */}
        <section id="about" className="bg-white text-slate-900 py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & Contact */}
            <div data-reveal className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-[10px] font-bold uppercase tracking-wider">
                Campus Heritage &amp; Vision
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Academic Excellence Meets Real-World Discovery
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                At {collegeInfo.name}, we foster an atmosphere where curiosity sparks research and practical skill-building. Located at {collegeInfo.location}, our campus connects industry mentors, modern laboratories, and multidisciplinary Arts &amp; Science learning.
              </p>

              {/* Contact Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4 shadow-xs">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Admission Office Contact</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">✉</span>
                    <span className="truncate">{collegeInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">📞</span>
                    <span>{collegeInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5 sm:col-span-2">
                    <span className="h-8 w-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">📍</span>
                    <span>{collegeInfo.location}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">Need instant answers in your language?</span>
                  <button
                    onClick={() => {
                      setPreselectedCourse('');
                      setIsChatOpen(true);
                    }}
                    className="text-xs font-bold text-violet-600 hover:text-violet-800 transition cursor-pointer"
                  >
                    Chat with Assistant →
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section-wise Parallax Image Collage */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[16/11] relative">
                <img
                  data-parallax="18"
                  src="/images/about-campus.jpg"
                  alt="Students collaborating on campus courtyard"
                  className="h-[120%] w-full object-cover -mt-[10%] will-change-transform"
                />
              </div>

              {/* Counter-Parallax Floating Highlight Card */}
              <div
                data-parallax="-14"
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 rounded-2xl bg-slate-950 text-white p-5 shadow-2xl border border-white/10 max-w-xs will-change-transform"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-2xl font-black text-cyan-300">98%</p>
                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Placement Rate</p>
                  </div>
                  <div className="h-8 w-px bg-white/15"></div>
                  <div>
                    <p className="text-2xl font-black text-violet-300">A+</p>
                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Accredited Campus</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PROGRAMS / COURSES — Background Video + Dual Lab Photography + Parallax */}
        <section id="courses" className="relative bg-[#080d1a] text-white py-24 lg:py-32 px-6 lg:px-16 overflow-hidden">
          <CampusVideoBackdrop
            videoSrc="/videos/campus-labs.webm"
            posterSrc="/images/courses-aids-lab.jpg"
            alt="Students inside AI & Science Labs"
            parallaxSpeed="24"
            overlayClassName="bg-linear-to-b from-[#080d1a]/92 via-[#080d1a]/86 to-[#080d1a]/95"
          />

          <div className="max-w-6xl mx-auto space-y-14 relative z-10">
            <div data-reveal className="text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-[10px] font-bold uppercase tracking-wider">
                Our Academic Departments
              </span>
              <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                Undergraduate &amp; Specialized Programs
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl mx-auto font-medium">
                Explore future-focused B.Sc. degrees spanning Artificial Intelligence &amp; Data Science, Computing, and Pure &amp; Life Sciences.
              </p>
            </div>

            {/* Section-wise Parallax Lab Showcase Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div data-parallax="-10" className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-video will-change-transform group">
                <img
                  src="/images/courses-aids-lab.jpg"
                  alt="AI and Data Science Computer Laboratory"
                  className="h-full w-full object-cover group-hover:scale-103 transition duration-500"
                />
              </div>
              <div data-parallax="10" className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-video will-change-transform group">
                <img
                  src="/images/science-lab.jpg"
                  alt="Biotechnology and Chemistry Research Laboratory"
                  className="h-full w-full object-cover group-hover:scale-103 transition duration-500"
                />
              </div>
            </div>

            {/* Courses Grid with Staggered GSAP Entrance */}
            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id || course.name}
                  data-stagger-card
                  className="rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-md p-6 flex flex-col justify-between shadow-xl hover:border-cyan-400/50 hover:bg-white/[0.09] hover:-translate-y-0.5 transition duration-300"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                      {course.duration}
                    </span>
                    <h4 className="font-bold text-base text-white leading-snug">{course.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <span className="font-bold text-cyan-300">Eligibility:</span> {course.eligibility}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Annual Fees</p>
                      <p className="text-sm font-extrabold text-white">{course.fees}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPreselectedCourse(course.name);
                        setIsChatOpen(true);
                        setChatStep('form');
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-violet-600/80 hover:bg-violet-500 text-xs font-bold text-white transition cursor-pointer"
                    >
                      Enquire Course
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: FACILITIES — Split Parallax Campus Architecture & Library Photography */}
        <section id="facilities" className="bg-slate-50 text-slate-900 py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Section-wise Parallax Visual Stack */}
            <div className="lg:col-span-6 space-y-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[16/11]">
                <img
                  data-parallax="16"
                  src="/images/library-campus.jpg"
                  alt="Central Digital Library Atrium"
                  className="h-[120%] w-full object-cover -mt-[10%] will-change-transform"
                />
              </div>
              <div
                data-parallax="-12"
                className="w-3/4 ml-auto -mt-12 relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-video will-change-transform"
              >
                <img
                  src="/images/hero-campus.jpg"
                  alt="Campus Infrastructure View"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Facilities Cards */}
            <div className="lg:col-span-6 space-y-8">
              <div data-reveal className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold uppercase tracking-wider">
                  Vibrant Campus Life
                </span>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  World-Class Campus Facilities
                </h3>
                <p className="text-sm text-slate-600 font-medium">
                  Purpose-built laboratories, digital knowledge centers, residential hostels, and athletic grounds designed for holistic growth.
                </p>
              </div>

              <div data-stagger-group className="space-y-4">
                {facilities.map((fac, idx) => (
                  <div
                    key={idx}
                    data-stagger-card
                    className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-4 shadow-xs hover:shadow-md hover:border-violet-300 transition"
                  >
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-linear-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-slate-900">{fac.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">{fac.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: ADMISSIONS WORKFLOW — Parallax Graduation Backdrop + Online/Offline Modes */}
        <section id="process" className="relative bg-[#0b1020] text-white py-24 lg:py-32 px-6 lg:px-16 overflow-hidden">
          <CampusVideoBackdrop
            posterSrc="/images/admissions-campus.jpg"
            alt="Graduating students outside college admissions hall"
            parallaxSpeed="22"
            overlayClassName="bg-linear-to-b from-[#0b1020]/90 via-[#0b1020]/84 to-[#060913]/96"
          />

          <div className="max-w-6xl mx-auto space-y-14 relative z-10">
            <div data-reveal className="text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                Admissions Workflow 2026-27
              </span>
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Choose Your Admission Mode
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl mx-auto font-medium">
                Select Online Admission to complete Razorpay application payment &amp; submit your digital form, or Offline Admission to open the printable PDF application form.
              </p>
            </div>

            {/* Online vs Offline Admission Selector */}
            <div data-reveal className="max-w-4xl mx-auto space-y-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-200">Quick Admission Mode Redirect:</span>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value === 'online') {
                      router.push('/admission');
                    } else if (e.target.value === 'offline') {
                      window.location.href = '/offline-admission-form.pdf';
                    }
                  }}
                  className="w-full sm:w-72 bg-slate-900 border border-white/20 rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer"
                >
                  <option value="" disabled>-- Select Admission Mode --</option>
                  <option value="online">Online Admission (Razorpay + Form)</option>
                  <option value="offline">Offline Admission (Open PDF Form)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                  href="/admission"
                  className="group rounded-2xl border border-violet-400/35 bg-white/[0.07] backdrop-blur-md hover:border-violet-400 hover:bg-white/[0.12] p-7 shadow-xl transition flex flex-col justify-between gap-4 hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/25 text-violet-200 border border-violet-400/30">
                      ONLINE ADMISSION
                    </span>
                    <h4 className="font-extrabold text-lg text-white group-hover:text-cyan-300 transition">
                      Apply Online &amp; Pay via Razorpay
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Complete the application fee payment first to unlock the digital Application Form with auto-filled Username &amp; Transaction ID, and upload documents directly.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-300 group-hover:underline">Proceed to Online Admission →</span>
                </Link>

                <a
                  href="/offline-admission-form.pdf"
                  className="group rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md hover:border-cyan-400/60 hover:bg-white/[0.12] p-7 shadow-xl transition flex flex-col justify-between gap-4 hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-slate-200 border border-white/20">
                      OFFLINE ADMISSION
                    </span>
                    <h4 className="font-extrabold text-lg text-white group-hover:text-cyan-300 transition">
                      Download Offline Admission Form (PDF)
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Open the printable PDF application form, fill it out manually, attach self-attested copies, and submit at the college campus admission office.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-300 group-hover:underline">Open Offline Admission PDF →</span>
                </a>
              </div>
            </div>

            {/* 4-Step Workflow */}
            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {admissionProcess.map((step, idx) => (
                <div
                  key={idx}
                  data-stagger-card
                  className="rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-md p-6 space-y-3 relative shadow-lg"
                >
                  <span className="inline-flex h-8 w-8 rounded-full bg-linear-to-tr from-violet-600 to-cyan-500 text-white font-extrabold text-xs items-center justify-center shadow-md">
                    {idx + 1}
                  </span>
                  <h4 className="font-bold text-sm text-white">Step {idx + 1}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {step.replace(/^Step \d+: /, '')}
                  </p>
                </div>
              ))}
            </div>

            {/* Important Dates */}
            <div data-reveal className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
              <h4 className="font-bold text-white text-base text-center mb-6">Key Application Dates (Cycle 2026)</h4>
              <div className="space-y-4">
                {dates.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-semibold border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-slate-300">{item.event}</span>
                    <span className="text-cyan-300 font-bold">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#060913] py-10 px-6 lg:px-16 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <CollegeLogo name={collegeInfo.name || 'Sandhiya Arts & Science'} size="sm" />
            <div>
              <p className="text-slate-300 font-semibold">© {new Date().getFullYear()} {collegeInfo.name}. All rights reserved.</p>
              <p className="mt-1 text-[10px] text-slate-500">Accredited Grade A+ Higher Institution</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
            <Link href="/admission" className="text-slate-400 hover:text-white transition">
              Online Admission
            </Link>
            <a href="/offline-admission-form.pdf" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
              Offline Admission PDF
            </a>
            <Link href="/terms" className="text-slate-300 hover:text-cyan-300 transition">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="text-slate-300 hover:text-cyan-300 transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>

      {/* Multilingual Voice & AI Chatbot Widget */}
      <AdmissionChatbot
        collegeInfo={collegeInfo}
        courses={courses}
        isChatOpen={isChatOpen}
        setIsChatOpen={setIsChatOpen}
        chatStep={chatStep}
        setChatStep={setChatStep}
        preselectedCourse={preselectedCourse}
        setPreselectedCourse={setPreselectedCourse}
      />
    </div>
  );
}
