const apiKeyInput = document.querySelector("#apiKey");
const saveButton = document.querySelector("#save");
const clearButton = document.querySelector("#clear");
const toggleKeyButton = document.querySelector("#toggleKey");
const status = document.querySelector("#status");

function setStatus(message, type = "") {
  status.textContent = message;
  status.className = type;
}

chrome.storage.local.get("googleApiKey", ({ googleApiKey = "" }) => {
  apiKeyInput.value = googleApiKey;
});

toggleKeyButton.addEventListener("click", () => {
  const shouldShow = apiKeyInput.type === "password";
  apiKeyInput.type = shouldShow ? "text" : "password";
  toggleKeyButton.textContent = shouldShow ? "숨기기" : "보기";
});

saveButton.addEventListener("click", async () => {
  const googleApiKey = apiKeyInput.value.trim();
  if (!googleApiKey) return setStatus("API 키를 입력해 주세요.", "error");
  saveButton.disabled = true;
  setStatus("연결을 확인하고 있습니다…");
  await chrome.storage.local.set({ googleApiKey });
  try {
    const response = await chrome.runtime.sendMessage({ type: "TRANSLATE_TEXT", text: "Hello" });
    if (response?.ok) setStatus(`연결 성공: ${response.translatedText}`, "success");
    else setStatus(response?.error || "연결 테스트에 실패했습니다.", "error");
  } finally {
    saveButton.disabled = false;
  }
});

clearButton.addEventListener("click", async () => {
  await chrome.storage.local.remove("googleApiKey");
  apiKeyInput.value = "";
  setStatus("저장된 API 키를 삭제했습니다.");
});
