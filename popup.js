document.getElementById("save").onclick = async () => {
  const domain = document.getElementById("domain").value;
  const header = document.getElementById("header").value;
  const value = document.getElementById("value").value;

  if (!domain || !header || !value) {
    alert("All fields required");
    return;
  }

  await chrome.storage.local.set({
    config: { domain, header, value }
  });

  chrome.runtime.sendMessage({ type: "UPDATE_RULES" });
  alert("Header saved!");
};
