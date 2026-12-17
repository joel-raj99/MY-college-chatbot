import { NextResponse } from 'next/server';
import { readDB, writeDB } from '@/lib/db';
import { getLanguageMeta, buildLocalizedFallbackReply } from '@/lib/i18n';

export async function POST(request) {
  try {
    const { message, leadId, history = [], language = 'en-US' } = await request.json();
    if (!message || message.trim() === '') {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const db = await readDB();
    const { settings = {}, collegeInfo = {}, keywords = [] } = db || {};
    let botReply = "";
    let usedAI = false;

    // Language name mapping for instruction
    const { langName: targetLangName } = getLanguageMeta(language);

    // 1. Run AI Chatbot if enabled and API Key is present
    if (settings.mode === 'ai' && settings.apiKey && settings.apiKey.trim() !== '') {
      try {
        const apiKey = settings.apiKey.trim();
        const provider = settings.provider || 'openrouter'; // default or fallback to openrouter
        const systemPrompt = `${settings.systemPrompt || ''}

IMPORTANT LANGUAGE INSTRUCTION:
You MUST reply ONLY in ${targetLangName} language (Language code: ${language}) using its native script. Do NOT reply in English unless English is selected. Even if the user types in English or uses short keywords (such as "fees" or "hostel"), translate your entire response naturally into ${targetLangName} while keeping numbers, fees, and course details accurate.

Here is the official college information for your reference:
COLLEGE NAME: ${collegeInfo.name || ''}
TAGLINE: ${collegeInfo.tagline || ''}
DESCRIPTION: ${collegeInfo.description || ''}
LOCATION: ${collegeInfo.location || ''}
EMAIL: ${collegeInfo.email || ''}
PHONE: ${collegeInfo.phone || ''}

AVAILABLE COURSES:
${(collegeInfo.courses || []).map(c => `- ${c.name} (${c.duration}): Fees are ${c.fees}. Eligibility: ${c.eligibility}`).join('\n')}

CAMPUS FACILITIES:
${(collegeInfo.facilities || []).map(f => `- ${f.name}: ${f.description}`).join('\n')}

ADMISSION PROCESS:
${(collegeInfo.admissionProcess || []).map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

KEY ADMISSION DATES & DEADLINES:
${(collegeInfo.dates || []).map(d => `- ${d.event}: ${d.date}`).join('\n')}

CUSTOM PRE-DEFINED FAQS (Fallback Keywords):
${(keywords || []).map(kw => `- Topic "${kw.keyword}": ${kw.reply}`).join('\n')}
`;

        if (provider === 'openrouter') {
          // Format messages for OpenRouter (OpenAI-compatible text-to-text RAG completion)
          const messages = [
            { role: 'system', content: systemPrompt }
          ];

          const chatContext = history.slice(-10);
          for (const msg of chatContext) {
            messages.push({
              role: msg.sender === 'user' ? 'user' : 'assistant',
              content: msg.text
            });
          }

          messages.push({
            role: 'user',
            content: message
          });

          const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
              'HTTP-Referer': 'http://localhost:3000',
              'X-Title': 'College RAG Chatbot'
            },
            body: JSON.stringify({
              model: settings.model || 'openai/gpt-3.5-turbo',
              messages,
              temperature: 0.3,
              max_tokens: 800
            })
          });

          if (response.ok) {
            const resData = await response.json();
            if (resData.choices && resData.choices[0] && resData.choices[0].message) {
              botReply = resData.choices[0].message.content;
              usedAI = true;
            } else {
              console.error("Unexpected OpenRouter response structure:", resData);
            }
          } else {
            const errText = await response.text();
            console.error("OpenRouter API call failed status:", response.status, errText);
          }
        } else {
          // Google Gemini API Provider
          const contents = [];
          const chatContext = history.slice(-10);
          for (const msg of chatContext) {
            contents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: msg.text }]
            });
          }
          
          contents.push({
            role: 'user',
            parts: [{ text: message }]
          });

          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                contents,
                systemInstruction: {
                  parts: [{ text: systemPrompt }]
                },
                generationConfig: {
                  temperature: 0.3,
                  maxOutputTokens: 800
                }
              })
            }
          );

          if (response.ok) {
            const resData = await response.json();
            if (resData.candidates && resData.candidates[0] && resData.candidates[0].content && resData.candidates[0].content.parts[0]) {
              botReply = resData.candidates[0].content.parts[0].text;
              usedAI = true;
            } else {
              console.error("Unexpected Gemini response structure:", resData);
            }
          } else {
            const errText = await response.text();
            console.error("Gemini API call failed status:", response.status, errText);
          }
        }
      } catch (err) {
        console.error("Error calling AI API:", err);
      }
    }

    // 2. Localized Keyword/Rule-Based Fallback (if AI mode is off, API Key fails, or is missing)
    if (!usedAI) {
      botReply = buildLocalizedFallbackReply({
        message,
        language,
        collegeInfo,
        keywords,
      });
    }

    // 3. Update Lead Chat History in DB if leadId exists
    if (leadId) {
      const leadIndex = db.leads.findIndex(l => l.id === leadId);
      if (leadIndex !== -1) {
        const lead = db.leads[leadIndex];
        const updatedHistory = [...(lead.chatHistory || [])];
        
        // Append user message if not already there, and bot reply
        updatedHistory.push({ sender: 'user', text: message });
        updatedHistory.push({ sender: 'bot', text: botReply });
        
        db.leads[leadIndex] = {
          ...lead,
          chatHistory: updatedHistory
        };
        await writeDB(db);
      }
    }

    return NextResponse.json({ reply: botReply, usedAI });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process chat: " + error.message }, { status: 500 });
  }
}
