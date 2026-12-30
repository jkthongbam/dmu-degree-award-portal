function toggleEligibleList(id, button) {
  const content = document.getElementById(id + "-eligible-content");

  if (getComputedStyle(content).display === "none") {
    content.style.display = "block";
    button.textContent = "Hide Eligible List ▲";
  } else {
    content.style.display = "none";
    button.textContent = "Show Eligible List ▼";
  }
}

function toggleIneligibleList(id, button) {
  const content = document.getElementById(id + "-ineligible-content");

  if (getComputedStyle(content).display === "none") {
    content.style.display = "block";
    button.textContent = "Hide Ineligible List ▲";
  } else {
    content.style.display = "none";
    button.textContent = "Show Ineligible List ▼";
  }
}
