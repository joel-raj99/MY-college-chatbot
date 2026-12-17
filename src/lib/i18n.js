export const LANGUAGES = [
  { code: 'en-US', name: 'English 🇬🇧', nativeName: 'English', langName: 'English' },
  { code: 'hi-IN', name: 'Hindi 🇮🇳', nativeName: 'हिन्दी', langName: 'Hindi' },
  { code: 'ta-IN', name: 'Tamil 🇮🇳', nativeName: 'தமிழ்', langName: 'Tamil' },
  { code: 'te-IN', name: 'Telugu 🇮🇳', nativeName: 'తెలుగు', langName: 'Telugu' },
  { code: 'kn-IN', name: 'Kannada 🇮🇳', nativeName: 'ಕನ್ನಡ', langName: 'Kannada' },
];

export function getLanguageMeta(langCode) {
  return LANGUAGES.find(l => l.code === langCode) || LANGUAGES[0];
}

export const CHATBOT_UI = {
  'en-US': {
    promptBadge: '💬 Enquire Admissions Live!',
    headerTitle: 'Admission Assistant',
    headerStatus: 'Online counselor',
    selectLangTitle: 'Select Chatbot Language',
    autoVoiceOn: 'Auto Voice Response Enabled',
    autoVoiceOff: 'Auto Voice Response Muted',
    formTitle: "Let's Get Started!",
    formSubtitle: 'Introduce yourself to start a live admission chat.',
    fullNameLabel: 'Your Full Name',
    fullNamePlaceholder: 'John Doe',
    emailLabel: 'Email ID',
    emailPlaceholder: 'john@example.com',
    phoneLabel: 'Phone Number',
    phonePlaceholder: '+91 95665 93695',
    courseLabel: 'Course of Interest',
    connectButton: 'Connect & Chat Live',
    formDisclaimer: 'By starting, you agree to allow an admissions representative to follow up.',
    quickTopicsTitle: 'Quick Enquiry Topics',
    chips: [
      { id: 'fees', label: '💰 Course Fees' },
      { id: 'hostel', label: '🏠 Hostels' },
      { id: 'scholarship', label: '🎓 Scholarships' },
      { id: 'placements', label: '💼 Placements' },
      { id: 'admission', label: '📝 Apply Process' },
    ],
    chipQuestions: {
      fees: (course) => `What are the fees for ${course || 'my course'}?`,
      hostel: 'What are the hostel options and hostel fees?',
      scholarship: 'Do you offer scholarships or financial aid?',
      placements: 'What is the placement record for the college?',
      admission: 'What is the application deadline and admission process?',
    },
    listenBtn: 'Listen',
    stopBtn: 'Stop',
    listenTitle: 'Listen to message',
    inputPlaceholder: 'Ask a question or speak...',
    listeningPlaceholder: 'Listening... speak now...',
    micTitle: 'Speak to Assistant',
    micListeningTitle: 'Listening... Click to stop',
    micUnsupported: 'Voice speech recognition is not supported in this browser. Please use Chrome or Edge.',
    uploadTitle: 'Upload PDF or Word Document (Max 10MB)',
    uploadingMsg: (fileName) => `📄 Uploading document: ${fileName}...`,
    uploadSuccessMsg: (fileName, size) => `✅ Successfully uploaded '${fileName}' (${size}). I've attached your document for admission review!`,
    uploadSuccessVoice: (fileName) => `Your document ${fileName} has been uploaded successfully.`,
    uploadFailMsg: (err) => `❌ Upload failed: ${err || 'Server error'}`,
    uploadNetErrMsg: '❌ Failed to upload document due to network error.',
    connectionFallbackMsg: "I'm sorry, I encountered a temporary connection issue. Please feel free to email our admission office directly, or try asking me again.",
    networkErrMsg: 'Oops, something went wrong. Please check your network connection.',
    voiceUnavailable: 'No English voice found in this browser for audio playback.',
    greeting: ({ name, collegeName, course }) =>
      `Hi ${name}! Welcome to the ${collegeName} admission helpline. I see you are interested in the **${course}** program.\n\nHow can I assist you with your admissions today? You can ask about fees, hostel facilities, scholarships, eligibility, or placement details!`,
    languageSwitched: ({ collegeName }) =>
      `Language switched to English. Welcome to ${collegeName}! How can I help you with admissions, courses, fees, or campus facilities?`,
  },

  'hi-IN': {
    promptBadge: '💬 प्रवेश के लिए लाइव पूछताछ करें!',
    headerTitle: 'प्रवेश सहायक',
    headerStatus: 'ऑनलाइन काउंसलर',
    selectLangTitle: 'चैटबॉट भाषा चुनें',
    autoVoiceOn: 'ऑटो वॉइस उत्तर चालू है',
    autoVoiceOff: 'ऑटो वॉइस उत्तर बंद है',
    formTitle: 'आइए शुरू करें!',
    formSubtitle: 'लाइव प्रवेश चैट शुरू करने के लिए अपना परिचय दें।',
    fullNameLabel: 'आपका पूरा नाम',
    fullNamePlaceholder: 'राहुल शर्मा',
    emailLabel: 'ईमेल आईडी',
    emailPlaceholder: 'rahul@example.com',
    phoneLabel: 'फ़ोन नंबर',
    phonePlaceholder: '+91 95665 93695',
    courseLabel: 'पसंदीदा पाठ्यक्रम',
    connectButton: 'जुड़ें और लाइव चैट करें',
    formDisclaimer: 'शुरू करके, आप प्रवेश प्रतिनिधि को आपसे संपर्क करने की अनुमति देते हैं।',
    quickTopicsTitle: 'त्वरित पूछताछ विषय',
    chips: [
      { id: 'fees', label: '💰 कोर्स शुल्क' },
      { id: 'hostel', label: '🏠 छात्रावास' },
      { id: 'scholarship', label: '🎓 छात्रवृत्ति' },
      { id: 'placements', label: '💼 प्लेसमेंट' },
      { id: 'admission', label: '📝 आवेदन प्रक्रिया' },
    ],
    chipQuestions: {
      fees: (course) => `${course || 'मेरे कोर्स'} की फीस कितनी है?`,
      hostel: 'छात्रावास की सुविधाएं और शुल्क क्या हैं?',
      scholarship: 'क्या आप छात्रवृत्ति या वित्तीय सहायता प्रदान करते हैं?',
      placements: 'कॉलेज का प्लेसमेंट रिकॉर्ड कैसा है?',
      admission: 'आवेदन की अंतिम तिथि और प्रवेश प्रक्रिया क्या है?',
    },
    listenBtn: 'सुनें',
    stopBtn: 'रोकें',
    listenTitle: 'संदेश सुनें',
    inputPlaceholder: 'अपना प्रश्न लिखें या बोलें...',
    listeningPlaceholder: 'सुन रहा हूँ... अब बोलें...',
    micTitle: 'सहायक से बोलें',
    micListeningTitle: 'सुन रहा हूँ... रोकने के लिए क्लिक करें',
    micUnsupported: 'इस ब्राउज़र में वॉइस पहचान समर्थित नहीं है। कृपया Chrome या Edge का उपयोग करें।',
    uploadTitle: 'PDF या Word दस्तावेज़ अपलोड करें (अधिकतम 10MB)',
    uploadingMsg: (fileName) => `📄 दस्तावेज़ अपलोड हो रहा है: ${fileName}...`,
    uploadSuccessMsg: (fileName, size) => `✅ '${fileName}' (${size}) सफलतापूर्वक अपलोड हो गया। मैंने इसे प्रवेश समीक्षा के लिए संलग्न कर दिया है!`,
    uploadSuccessVoice: (fileName) => `आपका दस्तावेज़ ${fileName} सफलतापूर्वक अपलोड हो गया है।`,
    uploadFailMsg: (err) => `❌ अपलोड विफल: ${err || 'सर्वर त्रुटि'}`,
    uploadNetErrMsg: '❌ नेटवर्क त्रुटि के कारण दस्तावेज़ अपलोड नहीं हो सका।',
    connectionFallbackMsg: 'क्षमा करें, अस्थायी कनेक्शन समस्या आई है। कृपया हमारे प्रवेश कार्यालय को ईमेल करें या पुनः प्रयास करें।',
    networkErrMsg: 'कुछ गड़बड़ हो गई। कृपया अपना नेटवर्क कनेक्शन जांचें।',
    voiceUnavailable: 'इस ब्राउज़र में हिन्दी (hi-IN) ऑडियो आवाज़ उपलब्ध नहीं है। कृपया Microsoft Edge या हिन्दी वॉइस पैक का उपयोग करें।',
    greeting: ({ name, collegeName, course }) =>
      `नमस्ते ${name}! ${collegeName} की प्रवेश हेल्पलाइन में आपका स्वागत है। आप **${course}** पाठ्यक्रम में रुचि रखते हैं।\n\nआज मैं आपकी प्रवेश प्रक्रिया में कैसे मदद कर सकता हूँ? आप फीस, छात्रावास, छात्रवृत्ति, पात्रता या प्लेसमेंट के बारे में पूछ सकते हैं!`,
    languageSwitched: ({ collegeName }) =>
      `भाषा बदलकर हिन्दी कर दी गई है। ${collegeName} में आपका स्वागत है! आप पाठ्यक्रम, फीस, छात्रावास या प्रवेश प्रक्रिया के बारे में पूछ सकते हैं।`,
  },

  'ta-IN': {
    promptBadge: '💬 சேர்க்கை குறித்து நேரடியாக கேளுங்கள்!',
    headerTitle: 'சேர்க்கை உதவியாளர்',
    headerStatus: 'ஆன்லைன் ஆலோசகர்',
    selectLangTitle: 'சாட்பாட் மொழியைத் தேர்ந்தெடுக்கவும்',
    autoVoiceOn: 'தானியங்கி குரல் பதில் இயக்கத்தில் உள்ளது',
    autoVoiceOff: 'தானியங்கி குரல் பதில் நிறுத்தப்பட்டுள்ளது',
    formTitle: 'தொடங்குவோம்!',
    formSubtitle: 'நேரடி சேர்க்கை உரையாடலைத் தொடங்க உங்கள் விவரங்களை உள்ளிடவும்.',
    fullNameLabel: 'உங்கள் முழு பெயர்',
    fullNamePlaceholder: 'அருண் குமார்',
    emailLabel: 'மின்னஞ்சல் முகவரி',
    emailPlaceholder: 'arun@example.com',
    phoneLabel: 'தொலைபேசி எண்',
    phonePlaceholder: '+91 95665 93695',
    courseLabel: 'விருப்பமான பாடப்பிரிவு',
    connectButton: 'இணைந்து நேரடியாக உரையாடுங்கள்',
    formDisclaimer: 'தொடங்குவதன் மூலம், சேர்க்கை பிரதிநிதி உங்களைத் தொடர்பு கொள்ள அனுமதிக்கிறீர்கள்.',
    quickTopicsTitle: 'விரைவு விசாரணை தலைப்புகள்',
    chips: [
      { id: 'fees', label: '💰 பாடப்பிரிவு கட்டணம்' },
      { id: 'hostel', label: '🏠 விடுதி வசதி' },
      { id: 'scholarship', label: '🎓 கல்வி உதவித்தொகை' },
      { id: 'placements', label: '💼 வேலைவாய்ப்பு' },
      { id: 'admission', label: '📝 சேர்க்கை முறை' },
    ],
    chipQuestions: {
      fees: (course) => `${course || 'என் பாடப்பிரிவு'} கட்டணம் எவ்வளவு?`,
      hostel: 'விடுதி வசதிகள் மற்றும் கட்டணம் என்ன?',
      scholarship: 'கல்வி உதவித்தொகை அல்லது நிதியுதவி உள்ளதா?',
      placements: 'கல்லூரியின் வேலைவாய்ப்பு பதிவு எப்படி உள்ளது?',
      admission: 'விண்ணப்ப கடைசி தேதி மற்றும் சேர்க்கை செயல்முறை என்ன?',
    },
    listenBtn: 'கேளுங்கள்',
    stopBtn: 'நிறுத்து',
    listenTitle: 'செய்தியைக் கேளுங்கள்',
    inputPlaceholder: 'கேள்வி கேளுங்கள் அல்லது பேசுங்கள்...',
    listeningPlaceholder: 'கேட்கிறேன்... இப்போது பேசுங்கள்...',
    micTitle: 'உதவியாளரிடம் பேசுங்கள்',
    micListeningTitle: 'கேட்கிறேன்... நிறுத்த கிளிக் செய்யவும்',
    micUnsupported: 'இந்த உலாவியில் குரல் அறிதல் ஆதரிக்கப்படவில்லை. தயவுசெய்து Chrome அல்லது Edge பயன்படுத்தவும்.',
    uploadTitle: 'PDF அல்லது Word ஆவணம் பதிவேற்றவும் (அதிகபட்சம் 10MB)',
    uploadingMsg: (fileName) => `📄 ஆவணம் பதிவேற்றப்படுகிறது: ${fileName}...`,
    uploadSuccessMsg: (fileName, size) => `✅ '${fileName}' (${size}) வெற்றிகரமாக பதிவேற்றப்பட்டது. சேர்க்கை பரிசீலனைக்காக இணைக்கப்பட்டுள்ளது!`,
    uploadSuccessVoice: (fileName) => `உங்கள் ஆவணம் ${fileName} வெற்றிகரமாக பதிவேற்றப்பட்டது.`,
    uploadFailMsg: (err) => `❌ பதிவேற்றம் தோல்வியடைந்தது: ${err || 'சர்வர் பிழை'}`,
    uploadNetErrMsg: '❌ இணைய பிழை காரணமாக ஆவணத்தைப் பதிவேற்ற முடியவில்லை.',
    connectionFallbackMsg: 'மன்னிக்கவும், தற்காலிக இணைப்பு சிக்கல் ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும் அல்லது சேர்க்கை அலுவலகத்திற்கு மின்னஞ்சல் அனுப்பவும்.',
    networkErrMsg: 'ஏதோ தவறு நடந்துவிட்டது. உங்கள் இணைய இணைப்பைச் சரிபார்க்கவும்.',
    voiceUnavailable: 'இந்த உலாவியில் தமிழ் (ta-IN) குரல் வசதி இல்லை. தயவுசெய்து Microsoft Edge அல்லது தமிழ் குரல் தொகுப்பைப் பயன்படுத்தவும்.',
    greeting: ({ name, collegeName, course }) =>
      `வணக்கம் ${name}! ${collegeName} சேர்க்கை உதவி மையத்திற்கு வரவேற்கிறோம். நீங்கள் **${course}** பாடப்பிரிவில் ஆர்வம் கொண்டுள்ளீர்கள்.\n\nஇன்று உங்கள் சேர்க்கைக்கு நான் எவ்வாறு உதவ முடியும்? கட்டணம், விடுதி வசதி, கல்வி உதவித்தொகை, தகுதி அல்லது வேலைவாய்ப்பு குறித்து கேட்கலாம்!`,
    languageSwitched: ({ collegeName }) =>
      `மொழி தமிழுக்கு மாற்றப்பட்டது. ${collegeName} உதவி மையத்திற்கு வரவேற்கிறோம்! பாடப்பிரிவுகள், கட்டணம், விடுதி அல்லது சேர்க்கை குறித்து கேளுங்கள்.`,
  },

  'te-IN': {
    promptBadge: '💬 ప్రవేశాలపై లైవ్‌లో అడగండి!',
    headerTitle: 'ప్రవేశ సహాయకుడు',
    headerStatus: 'ఆన్‌లైన్ కౌన్సిలర్',
    selectLangTitle: 'చాట్‌బాట్ భాషను ఎంచుకోండి',
    autoVoiceOn: 'ఆటో వాయిస్ ప్రతిస్పందన ఆన్‌లో ఉంది',
    autoVoiceOff: 'ఆటో వాయిస్ ప్రతిస్పందన ఆఫ్‌లో ఉంది',
    formTitle: 'ప్రారంభిద్దాం!',
    formSubtitle: 'లైవ్ ప్రవేశ చాట్ ప్రారంభించడానికి మీ వివరాలను నమోదు చేయండి.',
    fullNameLabel: 'మీ పూర్తి పేరు',
    fullNamePlaceholder: 'కిరణ్ కుమార్',
    emailLabel: 'ఇమెయిల్ ఐడి',
    emailPlaceholder: 'kiran@example.com',
    phoneLabel: 'ఫోన్ నంబర్',
    phonePlaceholder: '+91 95665 93695',
    courseLabel: 'ఆసక్తి ఉన్న కోర్సు',
    connectButton: 'కనెక్ట్ అయి లైవ్ చాట్ చేయండి',
    formDisclaimer: 'ప్రారంభించడం ద్వారా, ప్రవేశ ప్రతినిధి మిమ్మల్ని సంప్రదించడానికి అంగీకరిస్తున్నారు.',
    quickTopicsTitle: 'త్వరిత విచారణ అంశాలు',
    chips: [
      { id: 'fees', label: '💰 కోర్సు ఫీజులు' },
      { id: 'hostel', label: '🏠 హాస్టల్' },
      { id: 'scholarship', label: '🎓 స్కాలర్‌షిప్‌లు' },
      { id: 'placements', label: '💼 ప్లేస్‌మెంట్స్' },
      { id: 'admission', label: '📝 దరఖాస్తు ప్రక్రియ' },
    ],
    chipQuestions: {
      fees: (course) => `${course || 'నా కోర్సు'} ఫీజు వివరాలు ఏమిటి?`,
      hostel: 'హాస్టల్ సౌకర్యాలు మరియు హాస్టల్ ఫీజు ఎంత?',
      scholarship: 'మీరు స్కాలర్‌షిప్‌లు లేదా ఆర్థిక సహాయం అందిస్తారా?',
      placements: 'కళాశాల ప్లేస్‌మెంట్ రికార్డు ఎలా ఉంది?',
      admission: 'దరఖాస్తు గడువు మరియు ప్రవేశ ప్రక్రియ ఏమిటి?',
    },
    listenBtn: 'వినండి',
    stopBtn: 'ఆపండి',
    listenTitle: 'సందేశాన్ని వినండి',
    inputPlaceholder: 'ప్రశ్న అడగండి లేదా మాట్లాడండి...',
    listeningPlaceholder: 'వింటున్నాను... ఇప్పుడు మాట్లాడండి...',
    micTitle: 'సహాయకుడితో మాట్లాడండి',
    micListeningTitle: 'వింటున్నాను... ఆపడానికి క్లిక్ చేయండి',
    micUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి Chrome లేదా Edge ఉపయోగించండి.',
    uploadTitle: 'PDF లేదా Word డాక్యుమెంట్ అప్‌లోడ్ చేయండి (గరిష్టంగా 10MB)',
    uploadingMsg: (fileName) => `📄 డాక్యుమెంట్ అప్‌లోడ్ అవుతోంది: ${fileName}...`,
    uploadSuccessMsg: (fileName, size) => `✅ '${fileName}' (${size}) విజయవంతంగా అప్‌లోడ్ చేయబడింది. ప్రవేశ సమీక్ష కోసం మీ పత్రాన్ని జతచేశాను!`,
    uploadSuccessVoice: (fileName) => `మీ డాక్యుమెంట్ ${fileName} విజయవంతంగా అప్‌లోడ్ చేయబడింది.`,
    uploadFailMsg: (err) => `❌ అప్‌లోడ్ విఫలమైంది: ${err || 'సర్వర్ లోపం'}`,
    uploadNetErrMsg: '❌ నెట్‌వర్క్ లోపం వల్ల డాక్యుమెంట్ అప్‌లోడ్ కాలేదు.',
    connectionFallbackMsg: 'క్షమించండి, తాత్కాలిక కనెక్షన్ సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి లేదా మా ప్రవేశ కార్యాలయానికి ఇమెయిల్ చేయండి.',
    networkErrMsg: 'ఏదో పొరపాటు జరిగింది. దయచేసి మీ నెట్‌వర్క్ కనెక్షన్‌ని తనిఖీ చేయండి.',
    voiceUnavailable: 'ఈ బ్రౌజర్‌లో తెలుగు (te-IN) వాయిస్ అందుబాటులో లేదు. దయచేసి Microsoft Edge లేదా తెలుగు వాయిస్ ప్యాక్ ఉపయోగించండి.',
    greeting: ({ name, collegeName, course }) =>
      `నమస్కారం ${name}! ${collegeName} ప్రవేశ హెల్ప్‌లైన్‌కు స్వాగతం. మీరు **${course}** కోర్సుపై ఆసక్తిగా ఉన్నారు.\n\nఈరోజు మీ ప్రవేశంలో నేను ఎలా సహాయం చేయగలను? ఫీజులు, హాస్టల్, స్కాలర్‌షిప్‌లు, అర్హత లేదా ప్లేస్‌మెంట్ వివరాలను అడగవచ్చు!`,
    languageSwitched: ({ collegeName }) =>
      `భాష తెలుగులోకి మార్చబడింది. ${collegeName}కు స్వాగతం! కోర్సులు, ఫీజులు, హాస్టల్ లేదా ప్రవేశ ప్రక్రియ గురించి అడగండి.`,
  },

  'kn-IN': {
    promptBadge: '💬 ಪ್ರವೇಶದ ಕುರಿತು ನೇರವಾಗಿ ವಿಚಾರಿಸಿ!',
    headerTitle: 'ಪ್ರವೇಶ ಸಹಾಯಕ',
    headerStatus: 'ಆನ್‌ಲೈನ್ ಸಲಹೆಗಾರ',
    selectLangTitle: 'ಚಾಟ್‌ಬಾಟ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    autoVoiceOn: 'ಸ್ವಯಂಚಾಲಿತ ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆ ಸಕ್ರಿಯವಾಗಿದೆ',
    autoVoiceOff: 'ಸ್ವಯಂಚಾಲಿತ ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆ ನಿಷ್ಕ್ರಿಯವಾಗಿದೆ',
    formTitle: 'ಪ್ರಾರಂಭಿಸೋಣ!',
    formSubtitle: 'ನೇರ ಪ್ರವೇಶ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    fullNameLabel: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು',
    fullNamePlaceholder: 'ಕಾರ್ತಿಕ್ ರಾವ್',
    emailLabel: 'ಇಮೇಲ್ ಐಡಿ',
    emailPlaceholder: 'karthik@example.com',
    phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    phonePlaceholder: '+91 95665 93695',
    courseLabel: 'ಆಸಕ್ತಿಯ ಕೋರ್ಸ್',
    connectButton: 'ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಲೈವ್ ಚಾಟ್ ಮಾಡಿ',
    formDisclaimer: 'ಪ್ರಾರಂಭಿಸುವ ಮೂಲಕ, ಪ್ರವೇಶ ಪ್ರತಿನಿಧಿ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಅನುಮತಿಸುತ್ತೀರಿ.',
    quickTopicsTitle: 'ತ್ವರಿತ ವಿಚಾರಣಾ ವಿಷಯಗಳು',
    chips: [
      { id: 'fees', label: '💰 ಕೋರ್ಸ್ ಶುಲ್ಕ' },
      { id: 'hostel', label: '🏠 ಹಾಸ್ಟೆಲ್' },
      { id: 'scholarship', label: '🎓 ವಿದ್ಯಾರ್ಥಿವೇತನ' },
      { id: 'placements', label: '💼 ಪ್ಲೇಸ್‌ಮೆಂಟ್ಸ್' },
      { id: 'admission', label: '📝 ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ' },
    ],
    chipQuestions: {
      fees: (course) => `${course || 'ನನ್ನ ಕೋರ್ಸ್'} ಶುಲ್ಕದ ವಿವರಗಳು ಏನು?`,
      hostel: 'ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಶುಲ್ಕ ಎಷ್ಟು?',
      scholarship: 'ನೀವು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಥವಾ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತೀರಾ?',
      placements: 'ಕಾಲೇಜಿನ ಪ್ಲೇಸ್‌ಮೆಂಟ್ ದಾಖಲೆ ಹೇಗಿದೆ?',
      admission: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕೊನೆಯ ದಿನಾಂಕ ಮತ್ತು ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆ ಏನು?',
    },
    listenBtn: 'ಕೇಳಿ',
    stopBtn: 'ನಿಲ್ಲಿಸಿ',
    listenTitle: 'ಸಂದೇಶವನ್ನು ಕೇಳಿ',
    inputPlaceholder: 'ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಮಾತನಾಡಿ...',
    listeningPlaceholder: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ಈಗ ಮಾತನಾಡಿ...',
    micTitle: 'ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ',
    micListeningTitle: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ನಿಲ್ಲಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
    micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಅಥವಾ Edge ಬಳಸಿ.',
    uploadTitle: 'PDF ಅಥವಾ Word ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಗರಿಷ್ಠ 10MB)',
    uploadingMsg: (fileName) => `📄 ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ: ${fileName}...`,
    uploadSuccessMsg: (fileName, size) => `✅ '${fileName}' (${size}) ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ. ಪ್ರವೇಶ ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ದಾಖಲೆಯನ್ನು ಲಗತ್ತಿಸಲಾಗಿದೆ!`,
    uploadSuccessVoice: (fileName) => `ನಿಮ್ಮ ದಾಖಲೆ ${fileName} ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ.`,
    uploadFailMsg: (err) => `❌ ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ: ${err || 'ಸರ್ವರ್ ದೋಷ'}`,
    uploadNetErrMsg: '❌ ನೆಟ್‌ವರ್ಕ್ ದೋಷದಿಂದಾಗಿ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    connectionFallbackMsg: 'ಕ್ಷಮಿಸಿ, ತಾತ್ಕಾಲಿಕ ಸಂಪರ್ಕ ಸಮಸ್ಯೆ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಮ್ಮ ಪ್ರವೇಶ ಕಚೇರಿಗೆ ಇಮೇಲ್ ಮಾಡಿ.',
    networkErrMsg: 'ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ನೆಟ್‌ವರ್ಕ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    voiceUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ (kn-IN) ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು Microsoft Edge ಅಥವಾ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಬಳಸಿ.',
    greeting: ({ name, collegeName, course }) =>
      `ನಮಸ್ಕಾರ ${name}! ${collegeName} ಪ್ರವೇಶ ಸಹಾಯವಾಣಿಗೆ ಸ್ವಾಗತ. ನೀವು **${course}** ಕೋರ್ಸ್‌ನಲ್ಲಿ ಆಸಕ್ತಿ ಹೊಂದಿದ್ದೀರಿ.\n\nಇಂದು ನಿಮ್ಮ ಪ್ರವೇಶದ ಕುರಿತು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು? ಶುಲ್ಕ, ಹಾಸ್ಟೆಲ್, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಅರ್ಹತೆ ಅಥವಾ ಪ್ಲೇಸ್‌ಮೆಂಟ್ ಬಗ್ಗೆ ಕೇಳಬಹುದು!`,
    languageSwitched: ({ collegeName }) =>
      `ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ${collegeName} ಗೆ ಸ್ವಾಗತ! ಕೋರ್ಸ್‌ಗಳು, ಶುಲ್ಕ, ಹಾಸ್ಟೆಲ್ ಅಥವಾ ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆಯ ಕುರಿತು ಕೇಳಿ.`,
  },
};

export function getUiStrings(langCode) {
  return CHATBOT_UI[langCode] || CHATBOT_UI['en-US'];
}

// Localized templates for fallback / rule-based chatbot answers
const FALLBACK_TEMPLATES = {
  'en-US': {
    courseFeeDetail: (c) =>
      `${c.name} (${c.id || ''}) — Duration: ${c.duration} | Fees: ${c.fees} | Eligibility: ${c.eligibility}`,
    allFees: (courses) =>
      `Our annual tuition fees are:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}): ${c.fees}`).join('\n') +
      `\n\nInstallment options and merit scholarships are available.`,
    hostel:
      'Yes! We offer on-campus residential housing. The hostel charges are ₹65,000 per year, which covers fully-furnished rooms, 3 daily meals, laundry service, and full Wi-Fi/electricity backup.',
    scholarship:
      'We offer merit scholarships: 50% tuition waiver for students scoring above 95% in high school, and 25% waiver for scores between 85% and 94%. We also support government and sports scholarships.',
    placements: (collegeName) =>
      `${collegeName} has an excellent placement record. Our average package is ₹8,50,000/year, and our highest package reached ₹45,00,000 last year. Top recruiters include Google, Microsoft, Meta, Amazon, and TCS.`,
    coursesList: (collegeName, courses) =>
      `We offer the following undergraduate programs at ${collegeName}:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}) — Fees: ${c.fees} | Eligibility: ${c.eligibility}`).join('\n') +
      `\n\nWhich program would you like to know more about?`,
    datesList: (dates) =>
      `Here are the important dates for our admission cycle:\n\n` +
      dates.map(d => `• **${d.event}**: ${d.date}`).join('\n') +
      `\n\nMake sure to complete your application before the deadlines!`,
    facilitiesList: (facilities) =>
      `Our campus is equipped with modern facilities:\n\n` +
      facilities.map(f => `• **${f.name}**: ${f.description}`).join('\n') +
      `\n\nWould you like information on on-campus hostel housing?`,
    processList: (steps) =>
      `Our admission process is simple:\n\n` +
      steps.map(s => `• ${s}`).join('\n') +
      `\n\nYou can start your application right here with our Admission Assistant!`,
    contactInfo: (collegeInfo) =>
      `You can reach the ${collegeInfo.name || 'college'} admission office at:\n• **Email**: ${collegeInfo.email || ''}\n• **Phone**: ${collegeInfo.phone || ''}\n• **Campus Location**: ${collegeInfo.location || ''}`,
    generalWelcome: (collegeName) =>
      `Hello! Thanks for your enquiry. I can help you with details about **${collegeName}**.\n\nYou can ask me about:\n• **Courses** we offer\n• Tuition **Fees** & **Scholarships**\n• On-campus **Hostel** facilities\n• **Placements** & recruiting partners\n• **Admission process** & key **Deadlines**\n\nWhat would you like to explore today?`,
  },

  'hi-IN': {
    courseFeeDetail: (c) =>
      `${c.name} — अवधि: ${c.duration} | शुल्क: ${c.fees} | पात्रता: ${c.eligibility}`,
    allFees: (courses) =>
      `हमारे वार्षिक पाठ्यक्रम शुल्क इस प्रकार हैं:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}): ${c.fees}`).join('\n') +
      `\n\nकिश्तों में भुगतान और मेरिट छात्रवृत्ति के विकल्प भी उपलब्ध हैं।`,
    hostel:
      'हाँ! हमारे परिसर में आवासीय छात्रावास उपलब्ध है। छात्रावास शुल्क ₹65,000 प्रति वर्ष है, जिसमें सुसज्जित कमरे, दिन में 3 बार भोजन, लॉन्ड्री सेवा और पूर्ण वाई-फाई/बिजली बैकअप शामिल है।',
    scholarship:
      'हम मेरिट छात्रवृत्ति प्रदान करते हैं: 12वीं में 95% से अधिक अंक प्राप्त करने वाले छात्रों को 50% ट्यूशन फीस माफी और 85% से 94% अंकों पर 25% की छूट मिलती है। हम सरकारी और खेल छात्रवृत्तियों का भी समर्थन करते हैं।',
    placements: (collegeName) =>
      `${collegeName} का प्लेसमेंट रिकॉर्ड उत्कृष्ट है। हमारा औसत पैकेज ₹8,50,000 प्रति वर्ष है और पिछले वर्ष अधिकतम पैकेज ₹45,00,000 रहा। प्रमुख भर्तीकर्ताओं में Google, Microsoft, Meta, Amazon और TCS शामिल हैं।`,
    coursesList: (collegeName, courses) =>
      `${collegeName} में उपलब्ध प्रमुख पाठ्यक्रम इस प्रकार हैं:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}) — शुल्क: ${c.fees} | पात्रता: ${c.eligibility}`).join('\n') +
      `\n\nआप किस पाठ्यक्रम के बारे में अधिक जानना चाहेंगे?`,
    datesList: (dates) =>
      `प्रवेश चक्र की महत्वपूर्ण तिथियाँ इस प्रकार हैं:\n\n` +
      dates.map(d => `• **${d.event}**: ${d.date}`).join('\n') +
      `\n\nकृपया अंतिम तिथि से पहले अपना आवेदन पूरा करें!`,
    facilitiesList: (facilities) =>
      `हमारे परिसर में आधुनिक सुविधाएँ उपलब्ध हैं:\n\n` +
      facilities.map(f => `• **${f.name}**: ${f.description}`).join('\n') +
      `\n\nक्या आप छात्रावास की जानकारी चाहते हैं?`,
    processList: (steps) =>
      `हमारी प्रवेश प्रक्रिया सरल है:\n\n` +
      steps.map(s => `• ${s}`).join('\n') +
      `\n\nआप यहीं से अपना प्रवेश आवेदन शुरू कर सकते हैं!`,
    contactInfo: (collegeInfo) =>
      `आप ${collegeInfo.name || 'कॉलेज'} के प्रवेश कार्यालय से यहाँ संपर्क कर सकते हैं:\n• **ईमेल**: ${collegeInfo.email || ''}\n• **फ़ोन**: ${collegeInfo.phone || ''}\n• **पता**: ${collegeInfo.location || ''}`,
    generalWelcome: (collegeName) =>
      `नमस्ते! आपकी पूछताछ के लिए धन्यवाद। मैं **${collegeName}** के बारे में आपकी मदद कर सकता हूँ।\n\nआप मुझसे पूछ सकते हैं:\n• उपलब्ध **पाठ्यक्रम (Courses)**\n• **शुल्क (Fees)** और **छात्रवृत्ति (Scholarships)**\n• **छात्रावास (Hostel)** सुविधाएँ\n• **प्लेसमेंट (Placements)** विवरण\n• **प्रवेश प्रक्रिया** और महत्वपूर्ण **तिथियाँ**\n\nआज आप किस विषय में जानना चाहेंगे?`,
  },

  'ta-IN': {
    courseFeeDetail: (c) =>
      `${c.name} — கால அளவு: ${c.duration} | கட்டணம்: ${c.fees} | தகுதி: ${c.eligibility}`,
    allFees: (courses) =>
      `எங்கள் வருடாந்திர கல்வி கட்டண விவரங்கள்:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}): ${c.fees}`).join('\n') +
      `\n\nதவணை முறை மற்றும் தகுதி அடிப்படையிலான கல்வி உதவித்தொகைகளும் உள்ளன.`,
    hostel:
      'ஆம்! எங்கள் வளாகத்தில் மாணவர் விடுதி வசதி உள்ளது. விடுதி கட்டணம் ஆண்டுக்கு ₹65,000 ஆகும். இதில் முழுமையான அறைகள், தினமும் 3 வேளை உணவு, சலவை சேவை மற்றும் வைஃபை/மின்சார வசதி ஆகியவை அடங்கும்.',
    scholarship:
      'நாங்கள் கல்வி உதவித்தொகை வழங்குகிறோம்: 12-ஆம் வகுப்பில் 95% க்கு மேல் மதிப்பெண் பெற்றவர்களுக்கு 50% கட்டணச் சலுகையும், 85% முதல் 94% வரை பெற்றவர்களுக்கு 25% சலுகையும் வழங்கப்படுகிறது. அரசு மற்றும் விளையாட்டு உதவித்தொகைகளும் உண்டு.',
    placements: (collegeName) =>
      `${collegeName} சிறந்த வேலைவாய்ப்பு பதிவைக் கொண்டுள்ளது. சராசரி சம்பள தொகுப்பு ஆண்டுக்கு ₹8,50,000 மற்றும் கடந்த ஆண்டு அதிகபட்சமாக ₹45,00,000 கிடைத்துள்ளது. Google, Microsoft, Meta, Amazon மற்றும் TCS ஆகியவை முக்கிய நிறுவனங்களாகும்.`,
    coursesList: (collegeName, courses) =>
      `${collegeName} வழங்கும் முக்கிய இளங்கலைப் பாடப்பிரிவுகள்:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}) — கட்டணம்: ${c.fees} | தகுதி: ${c.eligibility}`).join('\n') +
      `\n\nஎந்த பாடப்பிரிவைப் பற்றி மேலும் அறிய விரும்புகிறீர்கள்?`,
    datesList: (dates) =>
      `சேர்க்கைக்கான முக்கிய தேதிகள்:\n\n` +
      dates.map(d => `• **${d.event}**: ${d.date}`).join('\n') +
      `\n\nகடைசி தேதிக்கு முன் உங்கள் விண்ணப்பத்தை சமர்ப்பிக்கவும்!`,
    facilitiesList: (facilities) =>
      `எங்கள் வளாகத்தில் உள்ள நவீன வசதிகள்:\n\n` +
      facilities.map(f => `• **${f.name}**: ${f.description}`).join('\n') +
      `\n\nவளாக விடுதி வசதி குறித்து தகவல் தேவையா?`,
    processList: (steps) =>
      `எங்கள் சேர்க்கை செயல்முறை மிகவும் எளிமையானது:\n\n` +
      steps.map(s => `• ${s}`).join('\n') +
      `\n\nநீங்கள் இங்கிருந்தே சேர்க்கை விண்ணப்பத்தைத் தொடங்கலாம்!`,
    contactInfo: (collegeInfo) =>
      `${collegeInfo.name || 'கல்லூரி'} சேர்க்கை அலுவலகத்தைத் தொடர்பு கொள்ள:\n• **மின்னஞ்சல்**: ${collegeInfo.email || ''}\n• **தொலைபேசி**: ${collegeInfo.phone || ''}\n• **வளாக முகவரி**: ${collegeInfo.location || ''}`,
    generalWelcome: (collegeName) =>
      `வணக்கம்! உங்கள் விசாரணைக்கு நன்றி. **${collegeName}** குறித்த விவரங்களுக்கு நான் உதவ முடியும்.\n\nநீங்கள் என்னிடம் கேட்கக்கூடியவை:\n• வழங்கப்படும் **பாடப்பிரிவுகள்**\n• **கட்டணம்** மற்றும் **கல்வி உதவித்தொகை**\n• வளாக **விடுதி** வசதிகள்\n• **வேலைவாய்ப்பு** விவரங்கள்\n• **சேர்க்கை செயல்முறை** மற்றும் முக்கிய **தேதிகள்**\n\nஇன்று எதைப் பற்றி அறிய விரும்புகிறீர்கள்?`,
  },

  'te-IN': {
    courseFeeDetail: (c) =>
      `${c.name} — వ్యవధి: ${c.duration} | ఫీజు: ${c.fees} | అర్హత: ${c.eligibility}`,
    allFees: (courses) =>
      `మా వార్షిక ట్యూషన్ ఫీజు వివరాలు:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}): ${c.fees}`).join('\n') +
      `\n\nవాయిదాల పద్ధతి మరియు మెరిట్ స్కాలర్‌షిప్‌లు అందుబాటులో ఉన్నాయి.`,
    hostel:
      'అవును! మా క్యాంపస్‌లో హాస్టల్ వసతి ఉంది. హాస్టల్ ఫీజు సంవత్సరానికి ₹65,000, ఇందులో ఫర్నిష్డ్ గదులు, రోజుకు 3 పూటలా భోజనం, లాండ్రీ సేవ మరియు పూర్తి వై-ఫై/విద్యుత్ బ్యాకప్ ఉంటాయి.',
    scholarship:
      'మేము మెరిట్ స్కాలర్‌షిప్‌లను అందిస్తాము: ఇంటర్‌లో 95% కంటే ఎక్కువ మార్కులు సాధించిన విద్యార్థులకు 50% ఫీజు రాయితీ, మరియు 85% నుండి 94% మధ్య మార్కులకు 25% రాయితీ ఉంటుంది. ప్రభుత్వ మరియు క్రీడా స్కాలర్‌షిప్‌లకు కూడా సహాయం అందిస్తాము.',
    placements: (collegeName) =>
      `${collegeName} అద్భుతమైన ప్లేస్‌మెంట్ రికార్డును కలిగి ఉంది. సగటు ప్యాకేజీ సంవత్సరానికి ₹8,50,000 మరియు గత సంవత్సరం గరిష్ట ప్యాకేజీ ₹45,00,000. Google, Microsoft, Meta, Amazon మరియు TCS వంటి ప్రముఖ సంస్థలు నియామకాలు చేపడతాయి.`,
    coursesList: (collegeName, courses) =>
      `${collegeName}లో అందుబాటులో ఉన్న కోర్సులు:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}) — ఫీజు: ${c.fees} | అర్హత: ${c.eligibility}`).join('\n') +
      `\n\nమీరు ఏ కోర్సు గురించి మరింత తెలుసుకోవాలనుకుంటున్నారు?`,
    datesList: (dates) =>
      `ప్రవేశ చక్రానికి సంబంధించిన ముఖ్యమైన తేదీలు:\n\n` +
      dates.map(d => `• **${d.event}**: ${d.date}`).join('\n') +
      `\n\nదయచేసి గడువు ముగిసేలోపు మీ దరఖాస్తును పూర్తి చేయండి!`,
    facilitiesList: (facilities) =>
      `మా క్యాంపస్‌లో ఆధునిక సౌకర్యాలు అందుబాటులో ఉన్నాయి:\n\n` +
      facilities.map(f => `• **${f.name}**: ${f.description}`).join('\n') +
      `\n\nక్యాంపస్ హాస్టల్ వసతి గురించి వివరాలు కావాలా?`,
    processList: (steps) =>
      `మా ప్రవేశ ప్రక్రియ చాలా సులభం:\n\n` +
      steps.map(s => `• ${s}`).join('\n') +
      `\n\nమీరు ఇక్కడి నుండే మీ ప్రవేశ విచారణను ప్రారంభించవచ్చు!`,
    contactInfo: (collegeInfo) =>
      `${collegeInfo.name || 'కళాశాల'} ప్రవేశ కార్యాలయాన్ని సంప్రదించండి:\n• **ఇమెయిల్**: ${collegeInfo.email || ''}\n• **ఫోన్**: ${collegeInfo.phone || ''}\n• **క్యాంపస్ చిరునామా**: ${collegeInfo.location || ''}`,
    generalWelcome: (collegeName) =>
      `నమస్కారం! మీ విచారణకు ధన్యవాదాలు. **${collegeName}** గురించిన వివరాలతో నేను సహాయం చేయగలను.\n\nమీరు నన్ను అడగవచ్చు:\n• మేము అందించే **కోర్సులు**\n• **ఫీజులు** & **స్కాలర్‌షిప్‌లు**\n• క్యాంపస్ **హాస్టల్** సౌకర్యాలు\n• **ప్లేస్‌మెంట్స్** వివరాలు\n• **ప్రవేశ ప్రక్రియ** & ముఖ్యమైన **తేదీలు**\n\nఈరోజు మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?`,
  },

  'kn-IN': {
    courseFeeDetail: (c) =>
      `${c.name} — ಅವಧಿ: ${c.duration} | ಶುಲ್ಕ: ${c.fees} | ಅರ್ಹತೆ: ${c.eligibility}`,
    allFees: (courses) =>
      `ನಮ್ಮ ವಾರ್ಷಿಕ ಬೋಧನಾ ಶುಲ್ಕ ವಿವರಗಳು:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}): ${c.fees}`).join('\n') +
      `\n\nಕಂತು ಪಾವತಿ ಮತ್ತು ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೌಲಭ್ಯಗಳು ಲಭ್ಯವಿವೆ.`,
    hostel:
      'ಹೌದು! ನಮ್ಮ ಕ್ಯಾಂಪಸ್‌ನಲ್ಲಿ ವಸತಿ ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯವಿದೆ. ಹಾಸ್ಟೆಲ್ ಶುಲ್ಕ ವರ್ಷಕ್ಕೆ ₹65,000 ಆಗಿದ್ದು, ಸುಸಜ್ಜಿತ ಕೊಠಡಿಗಳು, ದಿನಕ್ಕೆ 3 ಹೊತ್ತು ಊಟ, ಲಾಂಡ್ರಿ ಸೇವೆ ಮತ್ತು ವೈ-ಫೈ/ವಿದ್ಯುತ್ ಬ್ಯಾಕಪ್ ಒಳಗೊಂಡಿದೆ.',
    scholarship:
      'ನಾವು ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ನೀಡುತ್ತೇವೆ: ದ್ವಿತೀಯ ಪಿಯುಸಿಯಲ್ಲಿ 95% ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಕ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 50% ಶುಲ್ಕ ವಿನಾಯಿತಿ ಮತ್ತು 85% ರಿಂದ 94% ಅಂಕಗಳಿಗೆ 25% ವಿನಾಯಿತಿ ದೊರೆಯುತ್ತದೆ. ಸರ್ಕಾರಿ ಮತ್ತು ಕ್ರೀಡಾ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿಗೂ ಬೆಂಬಲವಿದೆ.',
    placements: (collegeName) =>
      `${collegeName} ಅತ್ಯುತ್ತಮ ಪ್ಲೇಸ್‌ಮೆಂಟ್ ದಾಖಲೆಯನ್ನು ಹೊಂದಿದೆ. ನಮ್ಮ ಸರಾಸರಿ ಪ್ಯಾಕೇಜ್ ವರ್ಷಕ್ಕೆ ₹8,50,000 ಆಗಿದ್ದು, ಕಳೆದ ವರ್ಷ ಗರಿಷ್ಠ ಪ್ಯಾಕೇಜ್ ₹45,00,000 ತಲುಪಿದೆ. Google, Microsoft, Meta, Amazon ಮತ್ತು TCS ಪ್ರಮುಖ ನೇಮಕಾತಿದಾರರಾಗಿದ್ದಾರೆ.`,
    coursesList: (collegeName, courses) =>
      `${collegeName} ನಲ್ಲಿ ಲಭ್ಯವಿರುವ ಪದವಿ ಕೋರ್ಸ್‌ಗಳು:\n\n` +
      courses.map(c => `• **${c.name}** (${c.duration}) — ಶುಲ್ಕ: ${c.fees} | ಅರ್ಹತೆ: ${c.eligibility}`).join('\n') +
      `\n\nಯಾವ ಕೋರ್ಸ್ ಬಗ್ಗೆ ನೀವು ಹೆಚ್ಚು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ?`,
    datesList: (dates) =>
      `ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆಯ ಪ್ರಮುಖ ದಿನಾಂಕಗಳು:\n\n` +
      dates.map(d => `• **${d.event}**: ${d.date}`).join('\n') +
      `\n\nಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!`,
    facilitiesList: (facilities) =>
      `ನಮ್ಮ ಕ್ಯಾಂಪಸ್‌ನಲ್ಲಿ ಆಧುನಿಕ ಸೌಲಭ್ಯಗಳಿವೆ:\n\n` +
      facilities.map(f => `• **${f.name}**: ${f.description}`).join('\n') +
      `\n\nಕ್ಯಾಂಪಸ್ ಹಾಸ್ಟೆಲ್ ವಸತಿ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕೇ?`,
    processList: (steps) =>
      `ನಮ್ಮ ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆ ಸರಳವಾಗಿದೆ:\n\n` +
      steps.map(s => `• ${s}`).join('\n') +
      `\n\nನೀವು ಇಲ್ಲಿಂದಲೇ ನಿಮ್ಮ ಪ್ರವೇಶ ವಿಚಾರಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸಬಹುದು!`,
    contactInfo: (collegeInfo) =>
      `${collegeInfo.name || 'ಕಾಲೇಜು'} ಪ್ರವೇಶ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ:\n• **ಇಮೇಲ್**: ${collegeInfo.email || ''}\n• **ಫೋನ್**: ${collegeInfo.phone || ''}\n• **ಕ್ಯಾಂಪಸ್ ವಿಳಾಸ**: ${collegeInfo.location || ''}`,
    generalWelcome: (collegeName) =>
      `ನಮಸ್ಕಾರ! ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ಧನ್ಯವಾದಗಳು. **${collegeName}** ಕುರಿತು ಮಾಹಿತಿ ನೀಡಲು ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.\n\nನೀವು ನನ್ನನ್ನು ಕೇಳಬಹುದು:\n• ಲಭ್ಯವಿರುವ **ಕೋರ್ಸ್‌ಗಳು**\n• **ಶುಲ್ಕ** ಮತ್ತು **ವಿದ್ಯಾರ್ಥಿವೇತನ**\n• ಕ್ಯಾಂಪಸ್ **ಹಾಸ್ಟೆಲ್** ಸೌಲಭ್ಯಗಳು\n• **ಪ್ಲೇಸ್‌ಮೆಂಟ್ಸ್** ವಿವರಗಳು\n• **ಪ್ರವೇಶ ಪ್ರಕ್ರಿಯೆ** ಮತ್ತು ಪ್ರಮುಖ **ದಿನಾಂಕಗಳು**\n\nಇಂದು ನೀವು ಯಾವುದರ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?`,
  },
};

// Localized intent keywords across supported languages
const INTENT_PATTERNS = {
  fees: ['fee', 'fees', 'tuition', 'cost', 'शुल्क', 'फीस', 'ಕಟ್ಟಣ', 'ಶುಲ್ಕ', 'కట్టణం', 'ఫీజు', 'ఫీజులు', 'கட்டணம்', 'பீஸ்'],
  hostel: ['hostel', 'accommodation', 'room', 'mess', 'छात्रावास', 'हॉस्टल', 'விடுதி', 'ஹாஸ்டல்', 'హాస్టల్', 'ಹಾಸ್ಟೆಲ್'],
  scholarship: ['scholarship', 'financial aid', 'waiver', 'छात्रवृत्ति', 'स्कॉलरशिप', 'உதவித்தொகை', 'ஸ்காலர்ஷಿப்', 'స్కాలర్‌షిప్', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  placements: ['placement', 'placements', 'package', 'job', 'recruit', 'प्लेसमेंट', 'नौकरी', 'வேலைவாய்ப்பு', 'பிளேஸ்மென்ட்', 'ప్లేస్‌మెంట్', 'ಪ್ಲೇಸ್‌ಮೆಂಟ್'],
  courses: ['course', 'courses', 'program', 'programs', 'degree', 'degrees', 'department', 'dept', 'study', 'पाठ्यक्रम', 'कोर्स', 'பாடப்பிரிவு', 'படிப்பு', 'కోర్సు', 'కోర్సులు', 'ಕೋರ್ಸ್'],
  dates: ['date', 'dates', 'deadline', 'schedule', 'when', 'तिथि', 'अंतिम तिथि', 'தேதி', 'తేదీ', 'ದಿನಾಂಕ'],
  facilities: ['facility', 'facilities', 'campus', 'lab', 'library', 'sports', 'सुविधा', 'வசதி', 'సౌకర్యం', 'ಸೌಲಭ್ಯ'],
  process: ['process', 'apply', 'admission', 'how to', 'प्रक्रिया', 'आवेदन', 'प्रवेश', 'சேர்க்கை', 'செயல்முறை', 'ప్రవేశ', 'దరఖాస్తు', 'ಪ್ರವೇಶ', 'ಅರ್ಜಿ'],
  contact: ['contact', 'email', 'phone', 'address', 'location', 'संपर्क', 'ईमेल', 'फ़ोन', 'தொடர்பு', 'மின்னஞ்சல்', 'தொலைபேசி', 'సంప్రదించ', 'ಇಮೇಲ್', 'ಸಂಪರ್ಕಿಸಿ'],
};

const COURSE_MATCH_ALIASES = [
  { key: 'aids', terms: ['aids', 'artificial intelligence', 'data science', 'ai & ds', 'ai and ds'] },
  { key: 'cs', terms: ['computer science', 'b.sc. computer', 'bsc cs', 'cs'] },
  { key: 'it', terms: ['information technology', 'b.sc. information', 'bsc it'] },
  { key: 'math', terms: ['mathematics', 'maths', 'math'] },
  { key: 'physics', terms: ['physics'] },
  { key: 'chemistry', terms: ['chemistry'] },
  { key: 'biotech', terms: ['biotechnology', 'biotech'] },
];

function matchesAny(text, list) {
  return list.some(term => text.includes(term));
}

function findMatchingCourse(cleanMsg, courses = []) {
  for (const alias of COURSE_MATCH_ALIASES) {
    if (alias.terms.some(t => cleanMsg.includes(t))) {
      const found = courses.find(c => {
        const lowerName = (c.name || '').toLowerCase();
        return alias.terms.some(t => lowerName.includes(t));
      });
      if (found) return found;
    }
  }
  return courses.find(c => cleanMsg.includes((c.name || '').toLowerCase())) || null;
}

export function buildLocalizedFallbackReply({ message, language, collegeInfo = {}, keywords = [] }) {
  const lang = FALLBACK_TEMPLATES[language] ? language : 'en-US';
  const t = FALLBACK_TEMPLATES[lang];
  const cleanMsg = (message || '').toLowerCase().trim();
  const courses = collegeInfo.courses || [];
  const collegeName = collegeInfo.name || 'our institute';

  // 1. Check specific course fee query (e.g. "FEES-AIDS", "fees for biotechnology", or course name + fees)
  const matchedCourse = findMatchingCourse(cleanMsg, courses);
  if (matchedCourse && (matchesAny(cleanMsg, INTENT_PATTERNS.fees) || cleanMsg.includes('eligibility') || cleanMsg.includes('duration'))) {
    return t.courseFeeDetail(matchedCourse);
  }

  // 2. Check custom keywords in DB
  const sortedKeywords = [...keywords].sort((a, b) => (b.keyword?.length || 0) - (a.keyword?.length || 0));
  let bestMatch = null;
  for (const kw of sortedKeywords) {
    const kwLower = (kw.keyword || '').toLowerCase().trim();
    if (!kwLower) continue;
    if (cleanMsg.includes(kwLower)) {
      bestMatch = kw;
      break;
    }
    const normKw = kwLower.replace(/[\s\-_]+/g, ' ');
    const normMsg = cleanMsg.replace(/[\s\-_]+/g, ' ');
    if (normMsg.includes(normKw)) {
      bestMatch = kw;
      break;
    }
    const parts = kwLower.split(/[\s\-_]+/).filter(Boolean);
    if (parts.length > 1 && parts.every(part => cleanMsg.includes(part))) {
      bestMatch = kw;
      break;
    }
  }

  if (bestMatch) {
    const kwKey = (bestMatch.keyword || '').toLowerCase().trim();
    if (lang === 'en-US') {
      return bestMatch.reply;
    }
    // Translate built-in / department fee keywords into selected language
    if (kwKey.startsWith('fees-')) {
      const deptCourse = findMatchingCourse(kwKey, courses) || findMatchingCourse(bestMatch.reply.toLowerCase(), courses);
      if (deptCourse) return t.courseFeeDetail(deptCourse);
    }
    if (kwKey === 'fees') return t.allFees(courses);
    if (kwKey === 'hostel') return t.hostel;
    if (kwKey === 'scholarship') return t.scholarship;
    if (kwKey === 'placements') return t.placements(collegeName);
    if (bestMatch.replies && bestMatch.replies[lang]) return bestMatch.replies[lang];
    return bestMatch.reply;
  }

  // 3. Localized intent matching (works for English + Hindi + Tamil + Telugu + Kannada queries)
  // Check specific topics (hostel, scholarship, placements) before generic fees so "hostel fees" resolves to hostel.
  if (matchesAny(cleanMsg, INTENT_PATTERNS.hostel)) {
    return t.hostel;
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.scholarship)) {
    return t.scholarship;
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.placements)) {
    return t.placements(collegeName);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.fees)) {
    return matchedCourse ? t.courseFeeDetail(matchedCourse) : t.allFees(courses);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.courses)) {
    return t.coursesList(collegeName, courses);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.dates)) {
    return t.datesList(collegeInfo.dates || []);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.facilities)) {
    return t.facilitiesList(collegeInfo.facilities || []);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.process)) {
    return t.processList(collegeInfo.admissionProcess || []);
  }
  if (matchesAny(cleanMsg, INTENT_PATTERNS.contact)) {
    return t.contactInfo(collegeInfo);
  }

  return t.generalWelcome(collegeName);
}
