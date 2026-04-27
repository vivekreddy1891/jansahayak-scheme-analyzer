// ================= VOICE INPUT =================
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = document.getElementById("language").value;

  document.getElementById("status").innerText = "🎤 Listening...";
  recognition.start();

  recognition.onresult = function (e) {
    let text = e.results[0][0].transcript.toLowerCase();
    document.getElementById("preview").value = text;

    fillForm(text);
  };
}

// ================= VOICE OUTPUT =================
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = document.getElementById("language").value;
  window.speechSynthesis.speak(speech);
}

// ================= INCOME =================
function extractIncome(text) {
  let num = text.match(/\d+/);
  if (!num) return null;

  let value = parseInt(num[0]);

  if (text.includes("thousand") || text.includes("వేలు") || text.includes("हजार")) value *= 1000;
  if (text.includes("lakh") || text.includes("లక్ష") || text.includes("लाख")) value *= 100000;

  return value;
}

// ================= FILL FORM FROM VOICE =================
function fillForm(text) {

  // Age
  let ageMatch = text.match(/\d+/);
  if (text.includes("age") || text.includes("వయసు") || text.includes("उम्र")) {
    if (ageMatch) document.getElementById("age").value = ageMatch[0];
  }

  // Gender
  if (text.includes("male")) document.getElementById("gender").value = "Male";
  if (text.includes("female")) document.getElementById("gender").value = "Female";

  // Income
  let income = extractIncome(text);
  if (income) document.getElementById("income").value = income;

  // Student
  if (text.includes("student")) document.getElementById("student").value = "yes";

  // Farmer
  if (text.includes("farmer") || text.includes("rythu")) {
    document.getElementById("farmer").value = "yes";
    document.getElementById("occupation").value = "Farmer";
  }

  // Business
  if (text.includes("business") || text.includes("shop") || text.includes("vendor")) {
    document.getElementById("business").value = "yes";
  }

  // Occupation (basic detection)
  if (text.includes("worker")) document.getElementById("occupation").value = "Worker";
  if (text.includes("student")) document.getElementById("occupation").value = "Student";

  // Category
  if (text.includes("sc")) document.getElementById("category").value = "sc";
  if (text.includes("st")) document.getElementById("category").value = "st";
  if (text.includes("obc")) document.getElementById("category").value = "obc";
}

// ================= SUBMIT =================
document.getElementById("userForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  // Collect all inputs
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

  let schemeCatEl = document.getElementById("schemeCategory");
  let selectedCategory = schemeCatEl ? schemeCatEl.value : "";
  let result = document.getElementById("result");

  result.innerHTML = "🔄 Loading...";

  try {
    const res = await fetch("http://127.0.0.1:5001/getSchemes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)   
    });

    const data = await res.json();

    // Filter by category (UI filter)
    let filtered = data.filter(s => {
      if (selectedCategory && s.category !== selectedCategory) return false;
      return true;
    });

    result.innerHTML = "<h3> Recommended Schemes</h3>";

    if (filtered.length === 0) {
      result.innerHTML += "<p>No schemes found</p>";
      speak("No schemes found");
      return;
    }

    // Voice summary
    let speechText = "Here are some schemes for you. ";
    filtered.slice(0, 2).forEach(s => {
      speechText += `${s.name}. ${s.summary}. `;
    });
    speak(speechText);

    // Display cards
    filtered.forEach(s => {
      let docs = (s.documents || []).map(d => `<li>${d}</li>`).join("");

      result.innerHTML += `
        <div class="scheme-card">
          <h3>${s.name}</h3>
          <p>${s.summary}</p>
          <b>Documents:</b>
          <ul>${docs}</ul>
          <button onclick="window.open('${s.link}')">View</button>
          <button onclick="speak('${s.name}. ${s.summary}')">🔊 Listen</button>
        </div>
      `;
    });

  } catch (err) {
    console.error(err);
    result.innerHTML = "❌ Error connecting to backend";
  }
});