
let currentDevice = "Computer";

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

// DIAGNOSTICS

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

// TECHFIX AI ASSISTANT

function sendAssistantMessage() {
  const input = document.getElementById("ai-input");
  const message = input.value.trim();

  if (!message) return;

  addChatMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    const answer = getAssistantAnswer(message);
    addChatMessage(answer, "bot");
  }, 400);
}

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

function getAssistantAnswer(message) {
  const text = message.toLowerCase();

  if (
    text.includes("iphone") ||
    text.includes("handy") ||
    text.includes("smartphone")
  ) {
    if (text.includes("lad") || text.includes("charging")) {
      return "📱 Charging problem? Try a compatible cable and adapter, check the power outlet and restart your phone. If it still doesn't charge, get the charging port checked by a technician.";
    }

    if (text.includes("akku") || text.includes("battery")) {
      return "🔋 Battery problem? Check your battery usage in settings, look for apps using lots of energy and check for software updates.";
    }

    return "📱 I can help with your smartphone! Is it a battery, charging, Wi-Fi, storage or app problem?";
  }

  if (
    text.includes("computer") ||
    text.includes("pc") ||
    text.includes("laptop")
  ) {
    if (text.includes("langsam") || text.includes("slow")) {
      return "💻 Is your computer slow? Close unused programs, check your storage and install available updates.";
    }

    if (text.includes("start")) {
      return "💻 Check the power connection and outlet first. If your computer still won't start, ask a technician to check it.";
    }

    return "💻 I can help with your computer! Is it running slowly, overheating, having internet problems or having sound problems?";
  }

  if (
    text.includes("wifi") ||
    text.includes("internet") ||
    text.includes("wlan")
  ) {
    return "🌐 Try switching Wi-Fi off and on, restarting your router and reconnecting your device. Does another device have internet?";
  }

  if (
    text.includes("hallo") ||
    text.includes("hey") ||
    text.includes("hello")
  ) {
    return "Hey! 👋 Welcome to TechFix AI. Tell me what's wrong with your device and I'll try to help!";
  }

  if (
    text.includes("danke") ||
    text.includes("thanks")
  ) {
    return "You're welcome! 😊 Is there anything else I can help you with?";
  }

  return "I'm here to help! Could you tell me which device you use and what exactly isn't working? For example: iPhone, computer, Wi-Fi or an app.";
}

// ENTER KEY SUPPORT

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
