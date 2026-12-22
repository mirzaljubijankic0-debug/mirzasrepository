
let currentDevice = "Computer";

// ===================================
// DIAGNOSTICS
// ===================================

const deviceProblems = {
  Computer: [
    ["slow", "Computer is slow"],
    ["internet", "Internet not working"],
    ["startup", "Computer won't start"],
    ["overheating", "Computer is overheating"],
    ["sound", "No sound"]
  ],
  Smartphone: [
    ["battery", "Battery drains quickly"],
    ["charging", "Charging problems"],
    ["apps", "Apps not working"],
    ["storage", "Storage is full"],
    ["wifi", "Wi-Fi not working"]
  ]
};

const solutions = {
  slow: {
    title: "Computer is running slowly",
    steps: ["Close unused programs.", "Restart your computer.", "Check available storage.", "Install system updates."]
  },
  internet: {
    title: "Internet connection problem",
    steps: ["Check Wi-Fi.", "Restart your router.", "Reconnect to Wi-Fi.", "Test another device."]
  },
  startup: {
    title: "Computer won't start",
    steps: ["Check the power cable.", "Test another power outlet.", "Disconnect unnecessary accessories.", "Contact a technician if needed."]
  },
  overheating: {
    title: "Computer is overheating",
    steps: ["Use a hard, flat surface.", "Keep ventilation openings clear.", "Close demanding programs.", "Contact a technician if it continues."]
  },
  sound: {
    title: "No sound",
    steps: ["Check volume settings.", "Select the correct audio device.", "Reconnect headphones.", "Restart the computer."]
  },
  battery: {
    title: "Battery drains quickly",
    steps: ["Check battery usage.", "Reduce screen brightness if needed.", "Close unused apps.", "Install updates."]
  },
  charging: {
    title: "Charging problems",
    steps: ["Try another compatible cable.", "Check the adapter.", "Try another outlet.", "Contact a repair technician."]
  },
  apps: {
    title: "Apps are not working",
    steps: ["Close and reopen the app.", "Check your internet.", "Update the app.", "Restart your smartphone."]
  },
  storage: {
    title: "Storage is full",
    steps: ["Check storage usage.", "Remove unnecessary files.", "Uninstall unused apps.", "Back up important files."]
  },
  wifi: {
    title: "Wi-Fi is not working",
    steps: ["Switch Wi-Fi off and on.", "Check other devices.", "Restart your router.", "Reconnect to your network."]
  }
};

function showDevice(device) {
  currentDevice = device;
  const result = document.getElementById("result");

  result.innerHTML = `
    <h3>${device} Diagnostics</h3>
    <p>Select the problem you are experiencing:</p>
    <div class="problem-list">
      ${deviceProblems[device].map(([id, name]) =>
        `<button onclick="showProblem('${id}')">${name} →</button>`
      ).join("")}
    </div>
    <button onclick="goHome()">← Back to devices</button>
  `;
}

function showProblem(problem) {
  const solution = solutions[problem];
  if (!solution) return;

  document.getElementById("result").innerHTML = `
    <h3>${solution.title}</h3>
    <p>Try these steps:</p>
    <ol>${solution.steps.map(step => `<li>${step}</li>`).join("")}</ol>
    <button onclick="showDevice(currentDevice)">← Choose another problem</button>
  `;
}

function goHome() {
  document.getElementById("result").innerHTML = "";
}

// ===================================
// TECHFIX AI
// ===================================

let aiEngine = null;
let aiLoading = false;
let aiBusy = false;

const CHAT_STORAGE_KEY = "techfix_chat_history";

const systemMessage = {
  role: "system",
  content: `You are TechFix AI, a professional technical support assistant.
Help with smartphones, computers, Windows, macOS, Wi-Fi, apps and hardware.
Always answer in the user's language.
Give clear, reasonably short step-by-step instructions.
Ask questions when needed.
Never pretend you checked a device yourself.
Never recommend dangerous repairs.
Recommend a qualified technician when necessary.`
};

let aiMessages = [systemMessage];

// ===================================
// CHAT HISTORY
// ===================================

function saveChatHistory() {
  try {
    const history = aiMessages.filter(m =>
      m.role === "user" || m.role === "assistant"
    );
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.warn("Could not save chat history:", error);
  }
}

function loadChatHistory() {
  const chat = document.getElementById("ai-messages");
  if (!chat) return;

  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || "[]");

    const valid = Array.isArray(saved)
      ? saved.filter(m =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string"
        )
      : [];

    aiMessages = [systemMessage, ...valid];
    chat.innerHTML = "";

    if (valid.length === 0) {
      addChatMessage(
        "Hey! 👋 Welcome to TechFix AI. Tell me what's wrong with your device and I'll try to help!",
        "bot"
      );
    } else {
      valid.forEach(m =>
        addChatMessage(m.content, m.role === "user" ? "user" : "bot")
      );
    }
  } catch (error) {
    console.warn("Could not load chat history:", error);
  }
}

// ===================================
// LOADING SCREEN
// ===================================

function showAIProgress(message) {
  const status = document.getElementById("ai-loading-status");
  if (!status) return;

  status.classList.add("active");
  status.innerHTML = `
    <div class="ai-loader"></div>
    <h3>Starting TechFix AI...</h3>
    <p>${message}</p>
  `;
}

function removeAIProgress() {
  const status = document.getElementById("ai-loading-status");
  if (status) status.classList.remove("active");
}

function showThinking() {
  removeThinking();

  const chat = document.getElementById("ai-messages");
  if (!chat) return;

  const thinking = document.createElement("div");
  thinking.id = "ai-thinking";
  thinking.className = "chat-message bot-message";
  thinking.textContent = "⚡ TechFix AI is thinking...";

  chat.appendChild(thinking);
  chat.scrollTop = chat.scrollHeight;
}

function removeThinking() {
  document.getElementById("ai-thinking")?.remove();
}

// ===================================
// LOAD AI MODEL
// ===================================

async function loadAI() {
  if (aiEngine) return aiEngine;

  if (aiLoading) {
    throw new Error("AI is already loading.");
  }

  if (!navigator.gpu) {
    throw new Error("WebGPU is not supported by this browser.");
  }

  aiLoading = true;

  try {
    showAIProgress("Preparing the AI model. First startup may take a few minutes...");

    const webllm = await import("https://esm.run/@mlc-ai/web-llm");

    aiEngine = await webllm.CreateMLCEngine(
      "Llama-3.2-1B-Instruct-q4f16_1-MLC",
      {
        initProgressCallback: progress => {
          showAIProgress(progress.text || "Loading model...");
        }
      }
    );

    removeAIProgress();
    return aiEngine;

  } catch (error) {
    aiEngine = null;
    removeAIProgress();
    throw error;

  } finally {
    aiLoading = false;
  }
}

// ===================================
// SEND MESSAGE
// ===================================

async function sendAssistantMessage() {
  const input = document.getElementById("ai-input");
  if (!input || aiBusy) return;

  const message = input.value.trim();
  if (!message) return;

  addChatMessage(message, "user");
  input.value = "";

  const sendButton = document.querySelector(".ai-input-area button");

  aiBusy = true;
  input.disabled = true;
  if (sendButton) sendButton.disabled = true;

  try {
    aiMessages.push({ role: "user", content: message });
    saveChatHistory();

    const engine = await loadAI();

    showThinking();

    const response = await engine.chat.completions.create({
      messages: aiMessages,
      temperature: 0.7,
      max_tokens: 350
    });

    const answer =
      response.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate an answer.";

    aiMessages.push({ role: "assistant", content: answer });

    if (aiMessages.length > 13) {
      aiMessages.splice(1, 2);
    }

    removeThinking();
    addChatMessage(answer, "bot");
    saveChatHistory();

  } catch (error) {
    console.error("TechFix AI error:", error);
    removeThinking();
    removeAIProgress();

    addChatMessage(
      "Sorry, the AI could not start. Please check WebGPU support and reload the page.",
      "bot"
    );

  } finally {
    aiBusy = false;
    input.disabled = false;
    if (sendButton) sendButton.disabled = false;
    input.focus();
  }
}

// ===================================
// DISPLAY MESSAGES
// ===================================

function addChatMessage(message, sender) {
  const chat = document.getElementById("ai-messages");
  if (!chat) return;

  const bubble = document.createElement("div");
  bubble.className = sender === "user"
    ? "chat-message user-message"
    : "chat-message bot-message";

  bubble.textContent = message;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

// ===================================
// STARTUP
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  loadChatHistory();

  const input = document.getElementById("ai-input");

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") sendAssistantMessage();
    });
  }
});
