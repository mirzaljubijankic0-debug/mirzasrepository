
let currentDevice = "Computer";
console.log("TECHFIX APP JS LOADED");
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
// REAL TECHFIX AI - WEBLLM
// ===================================

let aiEngine = null;
let aiLoading = false;
let aiMessages = [
  {
    role: "system",
    content: `You are TechFix AI, a helpful technical support assistant.

Your job is to help users troubleshoot:
- Smartphones and iPhones
- Computers and laptops
- Windows and macOS
- Wi-Fi and internet
- Apps, software and hardware

Rules:
- Always answer in the language the user uses.
- Be friendly, professional and helpful.
- Give clear step-by-step instructions.
- Ask questions if you need more information.
- Keep answers reasonably short and easy to understand.
- Never pretend you have checked a device yourself.
- Never recommend unsafe repairs or opening devices.
- If a problem requires professional repair, explain that clearly.`
  }
];

async function loadAI() {
  if (aiEngine) return aiEngine;

  if (aiLoading) {
    throw new Error("The AI is already loading. Please wait.");
  }

  aiLoading = true;

  try {
    addChatMessage(
      "Loading TechFix AI for the first time... This may take a few minutes. Please wait.",
      "bot"
    );

    const webllm = await import(
      "https://esm.run/@mlc-ai/web-llm"
    );

    aiEngine = await webllm.CreateMLCEngine(
      "Llama-3.2-1B-Instruct-q4f16_1-MLC",
      {
        initProgressCallback: (progress) => {
          console.log("TechFix AI:", progress.text);
        }
      }
    );

    addChatMessage(
      "TechFix AI is ready! How can I help you? 🚀",
      "bot"
    );

    return aiEngine;

  } catch (error) {
    aiEngine = null;
    throw error;

  } finally {
    aiLoading = false;
  }
}

// ===================================
// CHAT
// ===================================

async function sendAssistantMessage() {
  const input = document.getElementById("ai-input");
  const message = input.value.trim();

  if (!message) return;

  if (aiLoading) {
    addChatMessage(
      "Please wait until the AI has finished loading.",
      "bot"
    );
    return;
  }

  addChatMessage(message, "user");
  input.value = "";

  const sendButton = document.querySelector(".ai-input-area button");

  if (sendButton) sendButton.disabled = true;
  input.disabled = true;

  try {
    const engine = await loadAI();

    aiMessages.push({
      role: "user",
      content: message
    });

    const response = await engine.chat.completions.create({
      messages: aiMessages,
      temperature: 0.7,
      max_tokens: 350
    });

    const answer =
      response.choices[0].message.content ||
      "Sorry, I couldn't generate an answer.";

    aiMessages.push({
      role: "assistant",
      content: answer
    });

    // Keep the conversation within a manageable size
    if (aiMessages.length > 13) {
      aiMessages.splice(1, 2);
    }

    addChatMessage(answer, "bot");

  } catch (error) {
    console.error("TechFix AI error:", error);

    addChatMessage(
      "Sorry, the AI couldn't start or respond. Please check your browser, internet connection and WebGPU support, then reload the page.",
      "bot"
    );

  } finally {
    input.disabled = false;
    if (sendButton) sendButton.disabled = false;
    input.focus();
  }
}

// ===================================
// CHAT MESSAGE DISPLAY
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
// ENTER KEY SUPPORT
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("ai-input");

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        sendAssistantMessage();
      }
    });
  }
});
