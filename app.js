
function showDevice(device) {
  const result = document.getElementById("result");

  if (device === "Computer") {
    result.innerHTML =
      "Computer selected! PC diagnostics are coming soon.";
  } else if (device === "Smartphone") {
    result.innerHTML =
      "Smartphone selected! Phone diagnostics are coming soon.";
  }
}
