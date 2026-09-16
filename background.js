const TRANSLATE_URL = 'https://translation.googleapis.com/language/translate/v2';
const CACHE_LIMIT = 100;
const translationCache = new Map();

async function translateText(text) {
  const normalizedText = text.trim();
  if (!normalizedText) throw new Error('번역할 문장이 비어 있습니다.');
  if (normalizedText.length > 1000) throw new Error('한 번에 1,000자까지 번역할 수 있습니다.');

  const cacheKey = `en:ko:${normalizedText}`;
  if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);

  const { googleApiKey } = await chrome.storage.local.get('googleApiKey');
  if (!googleApiKey) {
    const error = new Error('Google Cloud API 키를 먼저 설정해 주세요.');
    error.code = 'MISSING_API_KEY';
    throw error;
  }

  const response = await fetch(`${TRANSLATE_URL}?key=${encodeURIComponent(googleApiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ q: normalizedText, source: 'en', target: 'ko', format: 'text' }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(payload?.error?.message || `번역 요청에 실패했습니다. (${response.status})`);

  const translatedText = payload?.data?.translations?.[0]?.translatedText;
  if (!translatedText) throw new Error('Google에서 번역 결과를 받지 못했습니다.');

  if (translationCache.size >= CACHE_LIMIT)
    translationCache.delete(translationCache.keys().next().value);
  translationCache.set(cacheKey, translatedText);
  return translatedText;
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'OPEN_OPTIONS') {
    chrome.runtime.openOptionsPage();
    return false;
  }
  if (message?.type !== 'TRANSLATE_TEXT') return false;
  translateText(message.text)
    .then((translatedText) => sendResponse({ ok: true, translatedText }))
    .catch((error) => sendResponse({ ok: false, error: error.message, code: error.code }));
  return true;
});
