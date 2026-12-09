chrome.commands.onCommand.addListener(async (command) => {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const i = tabs.findIndex((t) => t.active);
  const step = command === "next-tab" ? 1 : -1;
  const target = tabs[(i + step + tabs.length) % tabs.length];
  await chrome.tabs.update(target.id, { active: true });
});
