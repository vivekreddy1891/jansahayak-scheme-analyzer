// ================= AUTH CHECK =================
// Redirect to login if no session exists
(function checkAuth() {
  const user = sessionStorage.getItem('jansahayak_user');
  if (!user) {
    window.location.href = 'login.html';
  }
})();

// ================= HTML ESCAPING (XSS Protection) =================
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ================= TRANSLATIONS =================
const translations = {
  'en-IN': {
    subtitle: "Find government schemes you're eligible for",
    voiceBtn: "🎤 Fill from Voice",
    previewPlaceholder: "Voice input will appear here",
    namePlaceholder: "Name",
    agePlaceholder: "Age",
    genderDefault: "Gender",
    genderMale: "Male",
    genderFemale: "Female",
    genderOther: "Other",
    statePlaceholder: "State (e.g Telangana)",
    incomePlaceholder: "Annual Income",
    occupationPlaceholder: "Occupation (Student, Farmer, Worker...)",
    studentDefault: "Are you a Student?",
    farmerDefault: "Are you a Farmer?",
    businessDefault: "Do you run a Business?",
    yes: "Yes",
    no: "No",
    categoryDefault: "Category",
    categoryGeneral: "General",
    submitBtn: "Check Schemes",
    resultsTitle: "Recommended Schemes",
    noSchemes: "No schemes found",
    loading: "🔄 Loading...",
    error: "❌ Error connecting to backend",
    viewBtn: "View",
    listenBtn: "🔊 Listen",
    documents: "Documents:"
  },
  'te-IN': {
    subtitle: "మీరు అర్హులైన ప్రభుత్వ పథకాలను కనుగొనండి",
    voiceBtn: "🎤 వాయిస్ ద్వారా నింపండి",
    previewPlaceholder: "వాయిస్ ఇన్‌పుట్ ఇక్కడ కనిపిస్తుంది",
    namePlaceholder: "పేరు",
    agePlaceholder: "వయసు",
    genderDefault: "లింగం",
    genderMale: "పురుషుడు",
    genderFemale: "స్త్రీ",
    genderOther: "ఇతరం",
    statePlaceholder: "రాష్ట్రం (ఉదా: తెలంగాణ)",
    incomePlaceholder: "వార్షిక ఆదాయం",
    occupationPlaceholder: "వృత్తి (విద్యార్థి, రైతు, కార్మికుడు...)",
    studentDefault: "మీరు విద్యార్థి?",
    farmerDefault: "మీరు రైతు?",
    businessDefault: "మీరు వ్యాపారం చేస్తారా?",
    yes: "అవును",
    no: "కాదు",
    categoryDefault: "వర్గం",
    categoryGeneral: "జనరల్",
    submitBtn: "పథకాలు చూడండి",
    resultsTitle: "సిఫార్సు చేసిన పథకాలు",
    noSchemes: "పథకాలు కనుగొనబడలేదు",
    loading: "🔄 లోడ్ అవుతోంది...",
    error: "❌ బ్యాకెండ్‌కు కనెక్ట్ చేయడంలో లోపం",
    viewBtn: "చూడండి",
    listenBtn: "🔊 వినండి",
    documents: "అవసరమైన పత్రాలు:"
  },
  'hi-IN': {
    subtitle: "उन सरकारी योजनाओं को खोजें जिनके लिए आप पात्र हैं",
    voiceBtn: "🎤 आवाज़ से भरें",
    previewPlaceholder: "आवाज़ इनपुट यहाँ दिखाई देगा",
    namePlaceholder: "नाम",
    agePlaceholder: "उम्र",
    genderDefault: "लिंग",
    genderMale: "पुरुष",
    genderFemale: "महिला",
    genderOther: "अन्य",
    statePlaceholder: "राज्य (जैसे तेलंगाना)",
    incomePlaceholder: "वार्षिक आय",
    occupationPlaceholder: "व्यवसाय (छात्र, किसान, मजदूर...)",
    studentDefault: "क्या आप छात्र हैं?",
    farmerDefault: "क्या आप किसान हैं?",
    businessDefault: "क्या आप व्यापार करते हैं?",
    yes: "हाँ",
    no: "नहीं",
    categoryDefault: "वर्ग",
    categoryGeneral: "सामान्य",
    submitBtn: "योजनाएँ देखें",
    resultsTitle: "अनुशंसित योजनाएँ",
    noSchemes: "कोई योजना नहीं मिली",
    loading: "🔄 लोड हो रहा है...",
    error: "❌ बैकएंड से कनेक्ट करने में त्रुटि",
    viewBtn: "देखें",
    listenBtn: "🔊 सुनें",
    documents: "दस्तावेज़:"
  }
};

let currentLang = 'en-IN';

function applyTranslation(lang) {
  currentLang = lang;
  const t = translations[lang] || translations['en-IN'];

  document.getElementById('subtitle').textContent = t.subtitle;
  document.getElementById('voiceBtn').textContent = t.voiceBtn;
  document.getElementById('preview').placeholder = t.previewPlaceholder;
  document.getElementById('name').placeholder = t.namePlaceholder;
  document.getElementById('age').placeholder = t.agePlaceholder;
  document.getElementById('genderDefault').textContent = t.genderDefault;
  document.getElementById('genderMale').textContent = t.genderMale;
  document.getElementById('genderFemale').textContent = t.genderFemale;
  document.getElementById('genderOther').textContent = t.genderOther;
  document.getElementById('state').placeholder = t.statePlaceholder;
  document.getElementById('income').placeholder = t.incomePlaceholder;
  document.getElementById('occupation').placeholder = t.occupationPlaceholder;
  document.getElementById('studentDefault').textContent = t.studentDefault;
  document.getElementById('studentYes').textContent = t.yes;
  document.getElementById('studentNo').textContent = t.no;
  document.getElementById('farmerDefault').textContent = t.farmerDefault;
  document.getElementById('farmerYes').textContent = t.yes;
  document.getElementById('farmerNo').textContent = t.no;
  document.getElementById('businessDefault').textContent = t.businessDefault;
  document.getElementById('businessYes').textContent = t.yes;
  document.getElementById('businessNo').textContent = t.no;
  document.getElementById('categoryDefault').textContent = t.categoryDefault;
  document.getElementById('categoryGeneral').textContent = t.categoryGeneral;
  document.getElementById('submitBtn').textContent = t.submitBtn;
}

// Listen for language change
document.getElementById('language').addEventListener('change', (e) => {
  applyTranslation(e.target.value);
});

// ================= VOICE INPUT =================
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = document.getElementById("language").value;

  const statusEl = document.getElementById("status");
  statusEl.innerText = "🎤 Listening...";
  recognition.start();

  recognition.onresult = function (e) {
    let text = e.results[0][0].transcript.toLowerCase();
    document.getElementById("preview").value = text;
    statusEl.innerText = '✅ Heard: "' + text + '"';

    fillForm(text);
  };

  recognition.onerror = function (e) {
    statusEl.innerText = "❌ Error: " + e.error;
  };

  recognition.onend = function () {
    if (statusEl.innerText.startsWith("🎤")) {
      statusEl.innerText = "⏹ Recording stopped";
    }
  };
}

// ================= VOICE OUTPUT =================
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = document.getElementById("language").value;
  window.speechSynthesis.speak(speech);
}

// ================= TELUGU/HINDI NUMBER HELPERS =================

// Convert Telugu digits (౦-౯) and Hindi digits (०-९) to Arabic digits (0-9)
function convertNativeDigits(text) {
  // Telugu digits
  text = text.replace(/[౦-౯]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x0C66 + 48));
  // Hindi digits
  text = text.replace(/[०-९]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x0966 + 48));
  return text;
}

// Convert Telugu/Hindi number words to digits
function convertNumberWords(text) {
  const numberMap = {
    // Telugu
    'ఒకటి': '1', 'రెండు': '2', 'మూడు': '3', 'నాలుగు': '4', 'అయిదు': '5', 'ఐదు': '5',
    'ఆరు': '6', 'ఏడు': '7', 'ఎనిమిది': '8', 'తొమ్మిది': '9', 'పది': '10',
    'పదకొండు': '11', 'పన్నెండు': '12', 'పదమూడు': '13', 'పధ్నాలుగు': '14', 'పదిహేను': '15',
    'పదహారు': '16', 'పదిహేడు': '17', 'పద్దెనిమిది': '18', 'పంతొమ్మిది': '19', 'ఇరవై': '20',
    'ముప్పై': '30', 'నలభై': '40', 'యాభై': '50', 'అరవై': '60', 'డెబ్బై': '70', 'ఎనభై': '80', 'తొంభై': '90',
    // Hindi
    'एक': '1', 'दो': '2', 'तीन': '3', 'चार': '4', 'पांच': '5', 'पाँच': '5',
    'छह': '6', 'सात': '7', 'आठ': '8', 'नौ': '9', 'दस': '10',
    'ग्यारह': '11', 'बारह': '12', 'तेरह': '13', 'चौदह': '14', 'पंद्रह': '15',
    'सोलह': '16', 'सत्रह': '17', 'अठारह': '18', 'उन्नीस': '19', 'बीस': '20',
    'तीस': '30', 'चालीस': '40', 'पचास': '50', 'साठ': '60', 'सत्तर': '70', 'अस्सी': '80', 'नब्बे': '90',
    // English
    'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5',
    'six': '6', 'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10',
    'eleven': '11', 'twelve': '12', 'thirteen': '13', 'fourteen': '14', 'fifteen': '15',
    'sixteen': '16', 'seventeen': '17', 'eighteen': '18', 'nineteen': '19', 'twenty': '20',
    'thirty': '30', 'forty': '40', 'fifty': '50', 'sixty': '60', 'seventy': '70', 'eighty': '80', 'ninety': '90'
  };

  for (const [word, digit] of Object.entries(numberMap)) {
    text = text.replace(new RegExp(word, 'gi'), digit);
  }
  return text;
}

// Normalize text: convert all native digits and number words to Arabic digits
function normalizeText(text) {
  text = convertNativeDigits(text);
  text = convertNumberWords(text);
  return text;
}

// ================= INCOME =================
function extractIncome(text) {
  text = normalizeText(text);
  let num = text.match(/\d+/);
  if (!num) return null;

  let value = parseInt(num[0]);

  if (text.includes("thousand") || text.includes("వేలు") || text.includes("वేల") || text.includes("हजार")) value *= 1000;
  if (text.includes("lakh") || text.includes("లక్ష") || text.includes("లక్షల") || text.includes("लाख")) value *= 100000;

  return value;
}

// ================= FILL FORM FROM VOICE =================
function fillForm(rawText) {
  // Normalize: convert Telugu/Hindi digits and number words to Arabic digits
  let text = normalizeText(rawText);

  // Name — detect patterns like "name is X", "నా పేరు X", "मेरा नाम X"
  let nameMatch = text.match(/(?:my name is|name is|i am|i'm|నా పేరు|నాపేరు|మా పేరు|పేరు|मेरा नाम|नाम)\s+([a-zA-Z\u0C00-\u0C7F\u0900-\u097F\s]+?)(?:\s+(?:age|వయసు|उम्र|my|i|and|,|\d)|$)/i);
  if (nameMatch) {
    let name = nameMatch[1].trim();
    // Capitalize for English names
    name = name.replace(/\b[a-zA-Z]/g, c => c.toUpperCase());
    document.getElementById("name").value = name;
  }

  // Age — look for number near age keywords
  let ageMatch = text.match(/(?:age|aged|వయసు|ఏజ్|उम्र|आयु)\s*(?:is|ఉంది)?\s*(\d+)/i)
    || text.match(/(\d+)\s*(?:years?\s*old|ఏళ్ళు|ఏళ్లు|సంవత్సరాలు|साल|वर्ष)/i);
  if (ageMatch) {
    let age = parseInt(ageMatch[1]);
    if (age > 0 && age <= 120) {
      document.getElementById("age").value = age;
    }
  }

  // Gender — check female first (since "male" is substring of "female")
  const femaleWords = ["female", "woman", "girl", "lady", "महिला", "लड़की", "औरत", "స్త్రీ", "ఆడ", "ఆడది", "అమ్మాయి", "మహిళ", "లేడీ"];
  const maleWords = ["male", "man", "boy", "पुरुष", "लड़का", "आदमी", "పురుషుడు", "మగ", "మగవాడు", "అబ్బాయి", "మగాడు", "పురుషుడిని"];
  
  if (femaleWords.some(w => text.includes(w))) {
    document.getElementById("gender").value = "Female";
  } else if (maleWords.some(w => text.includes(w))) {
    document.getElementById("gender").value = "Male";
  }

  // Income — look for number near income keywords or with multiplier words
  let incomeMatch = text.match(/(?:income|salary|earning|జీతం|ఆదాయం|సంపాదన|आय|आमदनी|तनख्वाह)\s*(?:is|ఉంది)?\s*(\d+)/i);
  if (incomeMatch) {
    let incomeText = text.substring(text.indexOf(incomeMatch[0]));
    let income = extractIncome(incomeText);
    if (income) document.getElementById("income").value = income;
  } else {
    // Look for numbers with multipliers (e.g., "2 లక్షలు", "50 వేలు")
    let multiplierMatch = text.match(/(\d+)\s*(?:thousand|lakh|lakhs|వేలు|లక్ష|లక్షలు|हजार|लाख)/i);
    if (multiplierMatch) {
      let income = extractIncome(text.substring(text.indexOf(multiplierMatch[0])));
      if (income && income >= 1000) document.getElementById("income").value = income;
    }
  }

  // State — detect Telugu state names
  let stateKeywords = {
    'తెలంగాణ': 'Telangana', 'telangana': 'Telangana',
    'ఆంధ్రప్రదేశ్': 'Andhra Pradesh', 'andhra': 'Andhra Pradesh',
    'కర్ణాటక': 'Karnataka', 'karnataka': 'Karnataka',
    'తమిళనాడు': 'Tamil Nadu', 'tamil nadu': 'Tamil Nadu',
    'మహారాష్ట్ర': 'Maharashtra', 'maharashtra': 'Maharashtra',
    'కేరళ': 'Kerala', 'kerala': 'Kerala',
    'उत्तर प्रदेश': 'Uttar Pradesh', 'uttar pradesh': 'Uttar Pradesh',
    'मध्य प्रदेश': 'Madhya Pradesh', 'madhya pradesh': 'Madhya Pradesh',
    'राजस्थान': 'Rajasthan', 'rajasthan': 'Rajasthan',
    'बिहार': 'Bihar', 'bihar': 'Bihar',
    'गुजरात': 'Gujarat', 'gujarat': 'Gujarat'
  };
  for (const [keyword, state] of Object.entries(stateKeywords)) {
    if (text.toLowerCase().includes(keyword.toLowerCase())) {
      document.getElementById("state").value = state;
      break;
    }
  }

  // Student
  if (text.includes("student") || text.includes("విద్యార్థి") || text.includes("చదువు") || text.includes("छात्र") || text.includes("पढ़ाई")) {
    document.getElementById("student").value = "yes";
    document.getElementById("farmer").value = "no";
    document.getElementById("business").value = "no";
    document.getElementById("occupation").value = "Student";
  }

  // Farmer
  if (text.includes("farmer") || text.includes("rythu") || text.includes("రైతు") || text.includes("వ్యవసాయం") || text.includes("किसान") || text.includes("खेती")) {
    document.getElementById("farmer").value = "yes";
    document.getElementById("student").value = "no";
    document.getElementById("business").value = "no";
    document.getElementById("occupation").value = "Farmer";
  }

  // Business
  if (text.includes("business") || text.includes("shop") || text.includes("vendor") || text.includes("వ్యాపారం") || text.includes("దుకాణం") || text.includes("व्यापार") || text.includes("दुकान")) {
    document.getElementById("business").value = "yes";
    document.getElementById("student").value = "no";
    document.getElementById("farmer").value = "no";
  }

  // Occupation
  if (text.includes("worker") || text.includes("కార్మికుడు") || text.includes("कर्मचारी") || text.includes("मजदूर")) {
    document.getElementById("occupation").value = "Worker";
  }

  // Category
  let lowerText = text.toLowerCase();
  const scWords = ["ఎస్సీ", "ఎస్ సీ", "షెడ్యూల్డ్ కాస్ట్", "అనుసూచిత కులం", "एससी", "अनुसूचित जाति"];
  const stWords = ["ఎస్టీ", "ఎస్ టీ", "షెడ్యూల్డ్ ట్రైబ్", "అనుసూచిత తెగ", "एसटी", "अनुसूचित जनजाति"];
  const obcWords = ["ఓబీసీ", "ఓ బీ సీ", "బీసీ", "బి సి", "వెనుకబడిన", "ओबीसी", "पिछड़ा वर्ग"];
  const genWords = ["జనరల్", "సాధారణ", "सामान्य"];

  if (lowerText.includes("sc") || scWords.some(w => text.includes(w))) document.getElementById("category").value = "sc";
  if (lowerText.includes("st") || stWords.some(w => text.includes(w))) document.getElementById("category").value = "st";
  if (lowerText.includes("obc") || lowerText.includes("bc") || obcWords.some(w => text.includes(w))) document.getElementById("category").value = "obc";
  if (lowerText.includes("general") || genWords.some(w => text.includes(w))) document.getElementById("category").value = "general";
}

// ================= AUTO-POPULATE FROM SIGNUP PROFILE =================
function loadUserProfile() {
  const profileData = sessionStorage.getItem('jansahayak_profile');
  if (!profileData) return;

  try {
    const profile = JSON.parse(profileData);

    if (profile.name) document.getElementById("name").value = profile.name;
    if (profile.age) document.getElementById("age").value = profile.age;
    if (profile.gender) document.getElementById("gender").value = profile.gender;
    if (profile.state) document.getElementById("state").value = profile.state;
    if (profile.income) document.getElementById("income").value = profile.income;
    if (profile.occupation) document.getElementById("occupation").value = profile.occupation;
    if (profile.student) document.getElementById("student").value = profile.student;
    if (profile.farmer) document.getElementById("farmer").value = profile.farmer;
    if (profile.business) document.getElementById("business").value = profile.business;
    if (profile.category) document.getElementById("category").value = profile.category;
  } catch (e) {
    console.error("Failed to load user profile:", e);
  }
}

// Load profile on page load
loadUserProfile();

// ================= ROLE AUTO-DEFAULTS =================
// Selecting "yes" for one role sets the other two to "no"
const studentEl = document.getElementById("student");
const farmerEl = document.getElementById("farmer");
const businessEl = document.getElementById("business");

studentEl.addEventListener("change", () => {
  if (studentEl.value === "yes") {
    farmerEl.value = "no";
    businessEl.value = "no";
  }
});

farmerEl.addEventListener("change", () => {
  if (farmerEl.value === "yes") {
    studentEl.value = "no";
    businessEl.value = "no";
  }
});

businessEl.addEventListener("change", () => {
  if (businessEl.value === "yes") {
    studentEl.value = "no";
    farmerEl.value = "no";
  }
});

// ================= SUBMIT =================
document.getElementById("userForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const t = translations[currentLang] || translations['en-IN'];

  let userData = {
    name: document.getElementById("name").value,
    age: parseInt(document.getElementById("age").value),
    gender: document.getElementById("gender").value,
    state: document.getElementById("state").value,
    income: parseInt(document.getElementById("income").value),
    occupation: document.getElementById("occupation").value,
    student: document.getElementById("student").value,
    farmer: document.getElementById("farmer").value,
    business: document.getElementById("business").value,
    category: document.getElementById("category").value
  };

  let result = document.getElementById("result");
  result.innerHTML = t.loading;

  try {
    const backendURL = `http://${window.location.hostname}:3000/getSchemes`;
    const res = await fetch(backendURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });

    const data = await res.json();

    if (data.length === 0) {
      result.innerHTML = `<p>${escapeHTML(t.noSchemes)}</p>`;
      speak(t.noSchemes);
      return;
    }

    // ================= SAVE TO HISTORY =================
    const historyEntry = {
      timestamp: new Date().toISOString(),
      profile: userData,
      results: data,
      lang: currentLang
    };
    const existing = JSON.parse(localStorage.getItem('jansahayak_history') || '[]');
    existing.unshift(historyEntry); // newest first
    if (existing.length > 20) existing.splice(20); // keep last 20
    localStorage.setItem('jansahayak_history', JSON.stringify(existing));

    // Store results and redirect to results page
    sessionStorage.setItem('jansahayak_results', JSON.stringify(data));
    sessionStorage.setItem('jansahayak_lang', currentLang);
    window.location.href = 'results.html';

  } catch (err) {
    console.error(err);
    result.innerHTML = t.error;
  }
});