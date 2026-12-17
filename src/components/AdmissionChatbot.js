"use client";

import React, { useState, useEffect, useRef } from 'react';
import { LANGUAGES, getUiStrings } from '@/lib/i18n';

export default function AdmissionChatbot({
  collegeInfo = {},
  courses = [],
  isChatOpen,
  setIsChatOpen,
  chatStep,
  setChatStep,
  preselectedCourse = '',
  setPreselectedCourse,
}) {
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const activeCourse = preselectedCourse || courses?.[0]?.name || '';
  const [currentLead, setCurrentLead] = useState(null);

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPromptBadge, setShowPromptBadge] = useState(true);

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Multilingual & Voice Assistant States
  const [selectedLang, setSelectedLang] = useState('en-US');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMsgIdx, setSpeakingMsgIdx] = useState(null);
  const [autoVoice, setAutoVoice] = useState(true);
  const [voiceNotice, setVoiceNotice] = useState('');

  const ui = getUiStrings(selectedLang);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const voicesRef = useRef([]);
  const selectedLangRef = useRef(selectedLang);
  const autoVoiceRef = useRef(autoVoice);
  const handleSendMessageRef = useRef(null);

  useEffect(() => {
    selectedLangRef.current = selectedLang;
  }, [selectedLang]);

  useEffect(() => {
    autoVoiceRef.current = autoVoice;
  }, [autoVoice]);

  useEffect(() => {
    const timer = setTimeout(() => setShowPromptBadge(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Load available browser TTS voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) {
        voicesRef.current = list;
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const findStrictVoice = (voices, targetLang) => {
    if (!voices || voices.length === 0) return null;
    const normalizedTarget = targetLang.replace('_', '-').toLowerCase();
    const prefix = normalizedTarget.split('-')[0];

    const exactMatches = voices.filter(
      (v) => v.lang && v.lang.replace('_', '-').toLowerCase() === normalizedTarget
    );
    if (exactMatches.length > 0) {
      return exactMatches.find((v) => /natural|google|online/i.test(v.name)) || exactMatches[0];
    }

    const prefixMatches = voices.filter((v) => {
      if (!v.lang) return false;
      const vLang = v.lang.replace('_', '-').toLowerCase();
      return vLang === prefix || vLang.startsWith(`${prefix}-`);
    });
    if (prefixMatches.length > 0) {
      return prefixMatches.find((v) => /natural|google|online/i.test(v.name)) || prefixMatches[0];
    }

    return null;
  };

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = selectedLang;

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
        handleSendMessageRef.current?.(transcript);
      };

      rec.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [selectedLang]);

  const speakText = (text, overrideLang = null, msgIdx = null) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;

    const targetLang = overrideLang || selectedLangRef.current;
    const targetUi = getUiStrings(targetLang);

    window.speechSynthesis.cancel();
    setVoiceNotice('');

    const cleanText = text
      .replace(/[*_#`~]/g, '')
      .replace(/[💬💰🏠🎓💼📝📄✅❌⚠️•]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) return;

    const voices =
      voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();

    const matchingVoice = findStrictVoice(voices, targetLang);

    if (!matchingVoice && voices.length > 0) {
      setIsSpeaking(false);
      setSpeakingMsgIdx(null);
      setVoiceNotice(targetUi.voiceUnavailable);
      return;
    }

    if (!matchingVoice && !targetLang.startsWith('en')) {
      setIsSpeaking(false);
      setSpeakingMsgIdx(null);
      setVoiceNotice(targetUi.voiceUnavailable);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = matchingVoice ? matchingVoice.lang : targetLang;
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setSpeakingMsgIdx(msgIdx);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingMsgIdx(null);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeakingMsgIdx(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeakingMsgIdx(null);
    }
  };

  const handleLanguageChange = (newLang) => {
    setSelectedLang(newLang);
    selectedLangRef.current = newLang;
    setVoiceNotice('');
    stopSpeaking();

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error('Error stopping speech recognition:', e);
      }
      setIsListening(false);
    }

    if (chatStep === 'chat') {
      const nextUi = getUiStrings(newLang);
      const collegeName = collegeInfo?.name || 'Sandhiya Arts & Science';

      if (messages.length === 1 && messages[0]?.isGreeting) {
        const updatedGreeting = nextUi.greeting({
          name: currentLead?.name || leadForm.name || '',
          collegeName,
          course: currentLead?.course || activeCourse,
        });
        setMessages([{ sender: 'bot', text: updatedGreeting, lang: newLang, isGreeting: true }]);
        if (autoVoiceRef.current) {
          speakText(updatedGreeting, newLang, 0);
        }
      } else {
        const switchMsg = nextUi.languageSwitched({ collegeName });
        const nextIdx = messages.length;
        setMessages((prev) => [...prev, { sender: 'bot', text: switchMsg, lang: newLang }]);
        if (autoVoiceRef.current) {
          speakText(switchMsg, newLang, nextIdx);
        }
      }
    }
  };

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert(ui.micUnsupported);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      stopSpeaking();
      try {
        recognitionRef.current.lang = selectedLangRef.current;
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error('Error starting speech recognition:', e);
      }
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    e.target.value = '';

    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      alert(`File size exceeds 10MB limit! Selected file is ${(file.size / (1024 * 1024)).toFixed(2)} MB.`);
      return;
    }

    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'doc', 'docx'].includes(ext)) {
      alert('Invalid format! Only PDF (.pdf) and Word documents (.doc, .docx) are allowed.');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    const activeLang = selectedLangRef.current;
    const activeUi = getUiStrings(activeLang);

    setMessages((prev) => [...prev, { sender: 'user', text: activeUi.uploadingMsg(file.name), lang: activeLang }]);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        const successMsg = activeUi.uploadSuccessMsg(data.fileName, data.size);
        setMessages((prev) => [...prev, { sender: 'bot', text: successMsg, lang: activeLang }]);
        if (autoVoiceRef.current) speakText(activeUi.uploadSuccessVoice(data.fileName), activeLang);
      } else {
        const errorMsg = activeUi.uploadFailMsg(data.error);
        setMessages((prev) => [...prev, { sender: 'bot', text: errorMsg, lang: activeLang }]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { sender: 'bot', text: activeUi.uploadNetErrMsg, lang: activeLang }]);
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    if (isChatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen, isTyping]);

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email || !leadForm.phone || !activeCourse) return;

    setIsTyping(true);
    try {
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_lead',
          payload: {
            name: leadForm.name,
            email: leadForm.email,
            phone: leadForm.phone,
            course: activeCourse,
            status: 'New',
            notes: `Enquiry generated online. Interested in: ${activeCourse}`,
            chatHistory: [],
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const newLead = data.db.leads[data.db.leads.length - 1];
        setCurrentLead(newLead);

        const activeLang = selectedLangRef.current;
        const activeUi = getUiStrings(activeLang);
        const greeting = activeUi.greeting({
          name: leadForm.name,
          collegeName: collegeInfo?.name || 'Sandhiya Arts & Science',
          course: activeCourse,
        });

        setMessages([{ sender: 'bot', text: greeting, lang: activeLang, isGreeting: true }]);
        setChatStep('chat');
        if (autoVoiceRef.current) {
          speakText(greeting, activeLang, 0);
        }

        await fetch('/api/db', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'save_lead',
            payload: {
              ...newLead,
              chatHistory: [{ sender: 'bot', text: greeting }],
            },
          }),
        });
      }
    } catch (err) {
      console.error('Error submitting lead:', err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text || text.trim() === '' || !currentLead) return;

    if (!textToSend) setInputValue('');

    const activeLang = selectedLangRef.current;
    const activeUi = getUiStrings(activeLang);

    const updatedMessages = [...messages, { sender: 'user', text, lang: activeLang }];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          leadId: currentLead.id,
          history: messages,
          language: activeLang,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const botMsgIdx = updatedMessages.length;
        setMessages((prev) => [...prev, { sender: 'bot', text: data.reply, lang: activeLang }]);
        if (autoVoiceRef.current) {
          speakText(data.reply, activeLang, botMsgIdx);
        }
      } else {
        const fallbackText = activeUi.connectionFallbackMsg;
        const botMsgIdx = updatedMessages.length;
        setMessages((prev) => [...prev, { sender: 'bot', text: fallbackText, lang: activeLang }]);
        if (autoVoiceRef.current) speakText(fallbackText, activeLang, botMsgIdx);
      }
    } catch (err) {
      console.error(err);
      const errText = activeUi.networkErrMsg;
      const botMsgIdx = updatedMessages.length;
      setMessages((prev) => [...prev, { sender: 'bot', text: errText, lang: activeLang }]);
      if (autoVoiceRef.current) speakText(errText, activeLang, botMsgIdx);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    handleSendMessageRef.current = handleSendMessage;
  });

  const handleSuggestionClick = (keyword) => {
    const activeUi = getUiStrings(selectedLangRef.current);
    let question = '';
    if (keyword === 'fees') {
      question = activeUi.chipQuestions.fees(currentLead?.course);
    } else if (activeUi.chipQuestions[keyword]) {
      question = activeUi.chipQuestions[keyword];
    } else {
      question = keyword;
    }
    handleSendMessage(question);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="relative h-14 w-14 rounded-full bg-linear-to-tr from-violet-600 to-cyan-500 text-white flex items-center justify-center shadow-2xl shadow-violet-600/30 hover:scale-105 active:scale-95 transition cursor-pointer group ring-2 ring-white/20"
        aria-label="Toggle admission chat bot"
      >
        {isChatOpen ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}

        {showPromptBadge && !isChatOpen && (
          <span className="absolute -left-48 top-2 bg-white border border-slate-200 text-slate-900 text-[10px] font-bold rounded-xl px-3.5 py-2 shadow-xl animate-bounce shrink-0 pointer-events-none tracking-tight">
            {ui.promptBadge}
          </span>
        )}
      </button>

      {/* Chat Drawer */}
      {isChatOpen && (
        <div className="absolute bottom-16 right-0 w-87.5 sm:w-95 h-130 rounded-2xl border border-slate-200/80 bg-white shadow-2xl flex flex-col overflow-hidden animate-fadeIn select-text">
          {/* Header */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-linear-to-tr from-violet-600 to-cyan-500 flex items-center justify-center font-bold text-white text-xs">
                AI
              </div>
              <div>
                <h4 className="font-bold text-xs text-white">{ui.headerTitle}</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[9px] text-slate-300 font-semibold uppercase tracking-wider">{ui.headerStatus}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <select
                value={selectedLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-slate-800 text-white text-[10px] font-semibold rounded-lg px-2 py-1 border border-slate-700 focus:outline-none cursor-pointer"
                title={ui.selectLangTitle}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>

              <button
                onClick={() => {
                  if (isSpeaking) stopSpeaking();
                  setAutoVoice(!autoVoice);
                }}
                className={`p-1.5 rounded-lg border transition ${
                  autoVoice
                    ? 'bg-violet-600/30 text-violet-300 border-violet-500/50'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
                title={autoVoice ? ui.autoVoiceOn : ui.autoVoiceOff}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {autoVoice ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  )}
                </svg>
              </button>

              <button
                onClick={() => {
                  stopSpeaking();
                  setIsChatOpen(false);
                }}
                className="text-slate-400 hover:text-white transition p-1"
                aria-label="Close chat drawer"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Voice Availability Notice */}
          {voiceNotice && (
            <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 flex items-center justify-between gap-2 text-[10px] text-amber-800">
              <span>{voiceNotice}</span>
              <button
                type="button"
                onClick={() => setVoiceNotice('')}
                className="font-bold text-amber-700 hover:text-amber-900 shrink-0"
                aria-label="Dismiss voice notice"
              >
                ✕
              </button>
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col">
            {chatStep === 'form' ? (
              <div className="flex-1 flex flex-col justify-center py-2 space-y-4">
                <div className="text-center space-y-1">
                  <h5 className="font-bold text-sm text-slate-900">{ui.formTitle}</h5>
                  <p className="text-[10px] text-slate-500">{ui.formSubtitle}</p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">{ui.fullNameLabel}</label>
                    <input
                      type="text"
                      placeholder={ui.fullNamePlaceholder}
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-violet-500 transition"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">{ui.emailLabel}</label>
                      <input
                        type="email"
                        placeholder={ui.emailPlaceholder}
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-violet-500 transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">{ui.phoneLabel}</label>
                      <input
                        type="tel"
                        placeholder={ui.phonePlaceholder}
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-violet-500 transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">{ui.courseLabel}</label>
                    <select
                      value={activeCourse}
                      onChange={(e) => setPreselectedCourse?.(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-violet-500 transition"
                    >
                      {courses.map((c) => (
                        <option key={c.id || c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs font-bold shadow-md transition mt-4"
                  >
                    {ui.connectButton}
                  </button>
                </form>
                <p className="text-[8px] text-center text-slate-400">{ui.formDisclaimer}</p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-75">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed relative group ${
                          msg.sender === 'user'
                            ? 'bg-violet-600 text-white font-medium shadow-xs rounded-tr-none'
                            : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-tl-none'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>
                        {msg.sender === 'bot' && (
                          <button
                            onClick={() => {
                              if (isSpeaking && speakingMsgIdx === idx) {
                                stopSpeaking();
                              } else {
                                speakText(msg.text, selectedLang, idx);
                              }
                            }}
                            className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-violet-600 hover:text-violet-800 transition"
                            title={ui.listenTitle}
                          >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            </svg>
                            {isSpeaking && speakingMsgIdx === idx ? ui.stopBtn : ui.listenBtn}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-center gap-1.5 pl-1 py-1">
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="border-t border-slate-200 pt-3 mt-2">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-2">{ui.quickTopicsTitle}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ui.chips.map((chip) => (
                      <button
                        key={chip.id}
                        onClick={() => handleSuggestionClick(chip.id)}
                        className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-violet-600 hover:border-violet-300 text-[9px] font-semibold shadow-xs transition"
                        disabled={isTyping}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          {chatStep === 'chat' && (
            <div className="bg-white border-t border-slate-200 p-3 flex gap-1.5 items-center">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition ${
                  isUploading
                    ? 'bg-violet-100 text-violet-600 animate-spin'
                    : 'bg-slate-100 hover:bg-violet-50 hover:text-violet-600 text-slate-600'
                }`}
                title={ui.uploadTitle}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>

              <button
                type="button"
                onClick={toggleSpeechRecognition}
                className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-500/30'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
                title={isListening ? ui.micListeningTitle : ui.micTitle}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>

              <input
                type="text"
                placeholder={isListening ? ui.listeningPlaceholder : ui.inputPlaceholder}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-violet-500 transition"
                disabled={isTyping || isUploading}
              />

              <button
                onClick={() => handleSendMessage()}
                className="h-8 w-8 rounded-xl bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center shrink-0 transition"
                disabled={isTyping || isUploading}
                aria-label="Send message"
              >
                <svg className="h-4 w-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
