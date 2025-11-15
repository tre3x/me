// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const categories = card.getAttribute("data-category") || "";
      if (filter === "all" || categories.includes(filter)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// AI widget
const aiWidgetToggle = document.getElementById("aiWidgetToggle");
const aiWidgetPanel = document.getElementById("aiWidgetPanel");
const aiWidgetForm = document.getElementById("aiWidgetForm");
const aiWidgetText = document.getElementById("aiWidgetText");
const aiWidgetBody = document.getElementById("aiWidgetBody");

if (aiWidgetToggle && aiWidgetPanel) {
  aiWidgetToggle.addEventListener("click", () => {
    aiWidgetPanel.classList.toggle("open");
  });
}

// Simple offline “bot” with canned responses
const cannedAnswers = [
  {
    match: /distill|asr|speech/i,
    answer:
      "My ASR distillation work focuses on compressing large speech models into smaller students while keeping word error rate low, so they can run on edge devices."
  },
  {
    match: /agri|agriculture|crop|farm/i,
    answer:
      "For agriculture, I work on datasets and tasks that stress-test how LLMs and VLMs reason about crops, soil, and climate decisions."
  },
  {
    match: /deepfake|forensic/i,
    answer:
      "My deepfake research explored spatial–temporal cues and multimodal fusion to make detectors more robust to different manipulation methods."
  },
  {
    match: /eeg|seizure|signal/i,
    answer:
      "On EEG, I build deep models for seizure detection in animal data, focusing on generalization and calibration under distribution shifts."
  },
  {
    match: /skills|stack|tech/i,
    answer:
      "I mostly work with Python, PyTorch, Hugging Face, and typical experiment tooling, plus vector search and retrieval tools when working with LLMs."
  }
];

function getBotReply(message) {
  for (const item of cannedAnswers) {
    if (item.match.test(message)) {
      return item.answer;
    }
  }
  return "Short version: I build and evaluate models for vision, speech, and signals, with a recent focus on LLM/VLM evaluation. For details, check the Research and Projects sections above!";
}

if (aiWidgetForm && aiWidgetText && aiWidgetBody) {
  aiWidgetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = aiWidgetText.value.trim();
    if (!text) return;

    // Add user message
    const userMsg = document.createElement("div");
    userMsg.className = "ai-msg ai-msg-user";
    userMsg.innerHTML = `<p>${escapeHtml(text)}</p>`;
    aiWidgetBody.appendChild(userMsg);

    aiWidgetText.value = "";

    // Add bot reply
    const reply = getBotReply(text);
    const botMsg = document.createElement("div");
    botMsg.className = "ai-msg ai-msg-bot";
    botMsg.innerHTML = `<p>${escapeHtml(reply)}</p>`;
    aiWidgetBody.appendChild(botMsg);

    // Scroll to bottom
    aiWidgetBody.scrollTop = aiWidgetBody.scrollHeight;
  });
}

// Basic HTML escaping for safety
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
