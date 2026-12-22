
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
    steps: [
      "Close programs you are not using.",
      "Restart your computer.",
      "Check available storage.",
      "Install system updates."
    ]
  },
  internet: {
    title: "Internet connection problem",
    steps: [
      "Check if Wi-Fi is switched on.",
      "Restart your router.",
      "Reconnect to your Wi-Fi.",
      "Test another device."
    ]
  },
  startup: {
    title: "Computer won't start",
    steps: [
      "Check the power cable.",
      "Make sure the power outlet works.",
      "Disconnect unnecessary accessories.",
      "Ask a technician if the problem continues."
    ]
  },
  overheating: {
    title: "Computer is overheating",
    steps: [
      "Place it on a hard, flat surface.",
      "Keep ventilation openings clear.",
      "Close demanding programs.",
      "Get it checked if overheating continues."
    ]
  },
  sound: {
    title: "No sound",
    steps: [
      "Check the volume settings.",
      "Select the correct audio device.",
      "Reconnect your headphones.",
      "Restart the computer."
    ]
  },
  battery: {
    title: "Battery drains quickly",
    steps: [
      "Check which apps use the most battery.",
      "Reduce screen brightness if needed.",
      "Close unused background apps.",
      "Check for software updates."
    ]
  },
  charging: {
    title: "Charging problems",
    steps: [
      "Try another compatible charging cable.",
      "Check the power adapter.",
      "Try another power outlet.",
      "Contact a repair technician if needed."
    ]
  },
  apps: {
    title: "Apps are not working",
    steps: [
      "Close and reopen the app.",
      "Check your internet connection.",
      "Update the app.",
      "Restart your smartphone."
    ]
  },
  storage: {
    title: "Storage is full",
    steps: [
      "Check which files use the most storage.",
      "Remove files you no longer need.",
      "Uninstall unused apps.",
      "Back up important files first."
    ]
  },
  wifi: {
    title: "Wi-Fi is not working",
    steps: [
      "Switch Wi-Fi off and on.",
      "Check other devices.",
      "Restart your router.",
      "Reconnect to your network."
    ]
  }
};

function showDevice(device) {
  currentDevice = device;

  const result = document.getElementById("result");
  const problems = deviceProblems[device];

  result.innerHTML = `
    <h3>${device} Diagnostics</h3>
    <p>Select the problem you are experiencing:</p>

    <div class="problem-list">
      ${problems.map(([id, name]) => `
        <button onclick="showProblem('${id}')">
          ${name} →
        </button>
      `).join("")}
    </div>

    <button onclick="goHome()">← Back to devices</button>
  `;
}

function showProblem(problem) {
  const result = document.getElementById("result");
  const solution = solutions[problem];

  if (!solution) return;

  result.innerHTML = `
    <h3>${solution.title}</h3>
    <p>Try these steps:</p>

    <ol>
      ${solution.steps.map(step => `<li>${step}</li>`).join("")}
    </ol>

    <button onclick="showDevice(currentDevice)">
      ← Choose another problem
    </button>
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

Help users with:
- iPhones and smartphones
- Computers and laptops
- Windows and macOS
- Wi-Fi and internet
- Apps and software
- Hardware problems

Rules:
- Always answer in the language the user uses.
- Be friendly and professional.
- Give clear step-by-step instructions.
- Ask questions when more information is needed.
- Keep answers reasonably short.
- Never pretend you have checked a device yourself.
- Never recommend dangerous repairs.
- Recommend a qualified technician when necessary.`
};

let aiMessages = [systemMessage];

// ===================================
// CHAT HISTORY
// ===================================

function saveChatHistory() {
  try {
    const history = aiMessages.filter(message =>
      message.role === "user" ||
      message.role === "assistant"
    );

    localStorage.setItem(
      CHAT_STORAGE_KEY,
      JSON.stringify(history)
    );
  } catch (error) {
    console.warn("Could not save chat history:", error);
  }
}

function loadChatHistory() {
  const chat = document.getElementById("ai-messages");

  if (!chat) return;

  try {
    const saved = JSON.parse(
      localStorage.getItem(CHAT_STORAGE_KEY) || "[]"
    );

    const validMessages = Array.isArray(saved)
      ? saved.filter(message =>
          (message.role === "user" ||
           message.role === "assistant") &&
          typeof message.content === "string"
        )
      : [];

    aiMessages = [
      systemMessage,
      ...validMessages
    ];

    chat.innerHTML = "";

    if (validMessages.length === 0) {
      addChatMessage(
        "Hey! 👋 Welcome to TechFix AI. Tell me what's wrong with your device and I'll try to help!",
        "bot"
      );
    } else {
      validMessages.forEach(message => {
        addChatMessage(
          message.content,
          message.role === "user" ? "user" : "bot"
        );
      });
    }
  } catch (error) {
    console.warn("Could not load chat history:", error);

    chat.innerHTML = "";

    addChatMessage(
      "Hey! 👋 Welcome to TechFix AI. How can I help you?",
      "bot"
    );
  }
}

function clearChatHistory() {
  aiMessages = [systemMessage];

  try {
    localStorage.removeItem(CHAT_STORAGE_KEY);
  } catch (error) {
    console.warn("Could not clear chat history:", error);
  }

  const chat = document.getElementById("ai-messages");

  if (chat) {
    chat.innerHTML = "";

    addChatMessage(
      "Hey! 👋 Welcome to TechFix AI. How can I help you?",
      "bot"
    );
  }
}

// ===================================
// LOADING INDICATOR
// ===================================

function showAIProgress(message) {
  const chat = document.getElementById("ai-messages");

  if (!chat) return;

  let status = document.getElementById("ai-loading-status");

  if (!status) {
    status = document.createElement("div");

    status.id = "ai-loading-status";
    status.className = "chat-message bot-message";

    chat.appendChild(status);
  }

  status.textContent = "⚡ Loading TechFix AI: " + message;

  chat.scrollTop = chat.scrollHeight;
}

function removeAIProgress() {
  document.getElementById("ai-loading-status")?.remove();
}

function showThinking() {
  const chat = document.getElementById("ai-messages");

  if (!chat) return;

  removeAIProgress();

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
    throw new Error(
      "WebGPU is not supported by this browser."
    );
  }

  aiLoading = true;

  try {
    showAIProgress(
      "Preparing the AI model. First startup may take a few minutes..."
    );

    const webllm = await import(
      "https://esm.run/@mlc-ai/web-llm"
    );

    aiEngine = await webllm.CreateMLCEngine(
      "Llama-3.2-1B-Instruct-q4f16_1-MLC",
      {
        initProgressCallback: progress => {
          showAIProgress(progress.text);
        }
      }
    );

    removeAIProgress();

    addChatMessage(
      "TechFix AI is ready! 🚀 How can I help you?",
      "bot"
    );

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

  const sendButton = document.querySelector(
    ".ai-input-area button"
  );

  aiBusy = true;

  input.disabled = true;

  if (sendButton) {
    sendButton.disabled = true;
  }

  try {
    const engine = await loadAI();

    aiMessages.push({
      role: "user",
      content: message
    });

    showThinking();

    const response = await engine.chat.completions.create({
      messages: aiMessages,
      temperature: 0.7,
      max_tokens: 350
    });

    const answer =
      response.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate an answer.";

    aiMessages.push({
      role: "assistant",
      content: answer
    });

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
      "Sorry, something went wrong while starting or using the AI. Please check WebGPU support and reload the page.",
      "bot"
    );

  } finally {
    aiBusy = false;

    input.disabled = false;

    if (sendButton) {
      sendButton.disabled = false;
    }

    input.focus();
  }
}

// ===================================
// DISPLAY CHAT MESSAGES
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
      if (event.key === "Enter") {
        sendAssistantMessage();
      }
    });
  }
});
