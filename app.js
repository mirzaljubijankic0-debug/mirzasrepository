
function showDevice(device) {
  const result = document.getElementById("result");

  if (device === "Computer") {
    result.innerHTML = `
      <h3>Computer Diagnostics</h3>
      <button onclick="showProblem('slow')">Computer is slow</button>
      <button onclick="showProblem('internet')">Internet not working</button>
      <button onclick="showProblem('startup')">Computer won't start</button>
    `;
  } else {
    result.innerHTML = `
      <h3>Smartphone Diagnostics</h3>
      <button onclick="showProblem('battery')">Battery problems</button>
      <button onclick="showProblem('charging')">Charging problems</button>
      <button onclick="showProblem('apps')">Apps not working</button>
    `;
  }
}

function showProblem(problem) {
  const solutions = {
    slow: "Close unused programs and check available storage.",
    internet: "Restart your router and check your Wi-Fi connection.",
    startup: "Check the power connection and try a normal restart.",
    battery: "Check battery usage and close apps you don't need.",
    charging: "Check the charging cable and try another compatible charger.",
    apps: "Update the app and restart your smartphone."
  };

  document.getElementById("result").innerHTML =
    `<h3>Suggested solution</h3><p>${solutions[problem]}</p>
    <button onclick="showDevice('Computer')">Back</button>`;
}
