
let currentDevice = "Computer";

function showDevice(device) {
  currentDevice = device;

  const result = document.getElementById("result");

  const problems = device === "Computer"
    ? [
        ["slow", "Computer is slow"],
        ["internet", "Internet not working"],
        ["startup", "Computer won't start"]
      ]
    : [
        ["battery", "Battery problems"],
        ["charging", "Charging problems"],
        ["apps", "Apps not working"]
      ];

  result.innerHTML = `
    <h3>${device} Diagnostics</h3>

    ${problems.map(([id, name]) =>
      `<button onclick="showProblem('${id}')">${name}</button>`
    ).join("")}

    <p>Select a problem to get help.</p>
    <button onclick="goHome()">← Back to devices</button>
  `;
}

function showProblem(problem) {
  const solutions = {
    slow: "Close unused programs and check your storage.",
    internet: "Check your Wi-Fi and restart your router.",
    startup: "Check the power connection and try restarting.",
    battery: "Check battery usage and close unused apps.",
    charging: "Check your cable and charging connection.",
    apps: "Update the app and restart your smartphone."
  };

  document.getElementById("result").innerHTML = `
    <h3>Suggested solution</h3>
    <p>${solutions[problem]}</p>
    <button onclick="showDevice(currentDevice)">← Back</button>
  `;
}

function goHome() {
  document.getElementById("result").innerHTML = "";
}
