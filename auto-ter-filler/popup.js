document.getElementById("ratingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const selected = document.querySelector('input[name="rating"]:checked');
  const optionIndex = parseInt(selected.value);

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, {
    action: "fill-radios",
    optionIndex: optionIndex,
  }, (response) => {
    if (chrome.runtime.lastError) {
      alert("Failed to send message to the content script. Reload the page and try again.");
    } else {
      alert(`✅ Filled ${response.filled} rows.`);
    }
  });
});
