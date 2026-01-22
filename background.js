chrome.runtime.onMessage.addListener(async (msg) => {
  if (msg.type !== "UPDATE_RULES") return;

  const { config } = await chrome.storage.local.get("config");
  if (!config) return;

  const rule = {
    id: 1,
    priority: 1,
    action: {
      type: "modifyHeaders",
      requestHeaders: [
        {
          header: config.header,
          operation: "set",
          value: config.value
        }
      ]
    },
    condition: {
      urlFilter: config.domain,
      resourceTypes: [
        "main_frame",
        "xmlhttprequest",
        "sub_frame"
      ]
    }
  };

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
    addRules: [rule]
  });
});
