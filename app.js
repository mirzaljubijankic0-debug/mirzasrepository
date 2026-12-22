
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
      "Check how much storage space is available.",
      "Install available system updates."
    ]
  },
  internet: {
    title: "Internet connection problem",
    steps: [
      "Check if Wi-Fi is switched on.",
      "Restart your router.",
      "Reconnect to your Wi-Fi network.",
      "Test another device on the same network."
    ]
  },
  startup: {
    title: "Computer won't start",
    steps: [
      "Check the power cable.",
      "Make sure the power outlet works.",
      "Disconnect unnecessary accessories.",
      "If it still doesn't start, ask a technician for help."
    ]
  },
  overheating: {
    title: "Computer is overheating",
    steps: [
      "Place the computer on a hard, flat surface.",
      "Make sure the ventilation openings are clear.",
      "Close demanding programs.",
      "If overheating continues, get it checked."
    ]
  },
  sound: {
    title: "No sound",
    steps: [
      "Check the volume settings.",
      "Make sure the correct audio device is selected.",
      "Reconnect your headphones or speakers.",
      "Restart the computer."
    ]
  },
  battery: {
    title: "Battery drains quickly",
    steps: [
      "Check which apps use the most battery.",
      "Reduce screen brightness if needed.",
      "Close apps running in the background.",
      "Check for available software updates."
    ]
  },
  charging: {
    title: "Charging problems",
    steps: [
      "Try another compatible charging cable.",
      "Check whether the power adapter works.",
      "Try another power outlet.",
      "If the problem continues, contact a repair technician."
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
      "Back up important files before deleting them."
    ]
  },
  wifi: {
    title: "Wi-Fi is not working",
    steps: [
      "Switch Wi-Fi off and on again.",
      "Check whether other devices can connect.",
      "Restart your router.",
      "Reconnect to your Wi-Fi network."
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
