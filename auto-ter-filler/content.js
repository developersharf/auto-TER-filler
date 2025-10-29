function fillRadios(optionIndex) {
  const rows = document.querySelectorAll("table tr");
  let filled = 0;

  rows.forEach((row) => {
    const radios = row.querySelectorAll('input[type="radio"]');
    if (radios.length === 5 && radios[optionIndex]) {
      radios[optionIndex].checked = true;
      filled++;
    }
  });

  return filled;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "fill-radios") {
    const count = fillRadios(msg.optionIndex);
    sendResponse({ status: "done", filled: count });
  }
});
