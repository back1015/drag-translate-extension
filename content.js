(() => {
  const MIN_TEXT_LENGTH = 2;
  const MAX_TEXT_LENGTH = 1000;
  let host = null;
  let panel = null;
  let enabled = true;
  let requestId = 0;
  let activeRange = null;
  let scrollFrame = null;

  chrome.storage.local.get({ enabled: true }, (settings) => {
    enabled = settings.enabled;
  });
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.enabled) {
      enabled = changes.enabled.newValue;
      if (!enabled) removePanel();
    }
  });

  function removePanel() {
    requestId += 1;
    activeRange = null;
    host?.remove();
    host = null;
    panel = null;
  }

  function createPanel() {
    removePanel();
    host = document.createElement('div');
    const shadow = host.attachShadow({ mode: 'closed' });
    const style = document.createElement('style');
    style.textContent = `
      :host { all: initial; }
      .panel { position: fixed; z-index: 2147483647; width: min(340px, calc(100vw - 24px)); box-sizing: border-box; padding: 14px 16px; color: #172033; background: rgba(255,255,255,.98); border: 1px solid rgba(23,32,51,.12); border-radius: 12px; box-shadow: 0 12px 36px rgba(15,23,42,.22); font-family: system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; font-size: 14px; line-height: 1.55; backdrop-filter: blur(12px); }
      .label { margin-bottom: 6px; color: #6b7280; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .translation { white-space: pre-wrap; word-break: break-word; }
      .loading { color: #64748b; }
      .error { color: #b91c1c; }
      .source { margin-top: 10px; padding-top: 10px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px; white-space: pre-wrap; word-break: break-word; }
      button { margin-top: 10px; padding: 7px 10px; border: 0; border-radius: 7px; color: white; background: #2563eb; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
    `;
    panel = document.createElement('div');
    panel.className = 'panel';
    shadow.append(style, panel);
    document.documentElement.appendChild(host);
    return panel;
  }

  function positionPanel(rect) {
    const margin = 12;
    const gap = 10;
    const panelRect = panel.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - panelRect.width / 2;
    let top = rect.bottom + gap;
    left = Math.max(margin, Math.min(left, window.innerWidth - panelRect.width - margin));
    if (top + panelRect.height > window.innerHeight - margin)
      top = rect.top - panelRect.height - gap;
    panel.style.left = `${left}px`;
    panel.style.top = `${Math.max(margin, top)}px`;
  }

  async function showTranslation(text, rect) {
    const currentPanel = createPanel();
    const currentRequestId = requestId;
    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = 'Google 번역';
    const translation = document.createElement('div');
    translation.className = 'translation loading';
    translation.textContent = '번역 중…';
    const source = document.createElement('div');
    source.className = 'source';
    source.textContent = text.length > 180 ? `${text.slice(0, 180)}…` : text;
    currentPanel.append(label, translation, source);
    positionPanel(activeRange?.getBoundingClientRect() ?? rect);

    try {
      const response = await chrome.runtime.sendMessage({ type: 'TRANSLATE_TEXT', text });
      if (!host || currentRequestId !== requestId) return;
      translation.classList.remove('loading');
      if (response?.ok) {
        const decoder = document.createElement('textarea');
        decoder.innerHTML = response.translatedText;
        translation.textContent = decoder.value;
      } else {
        translation.classList.add('error');
        translation.textContent = response?.error || '번역에 실패했습니다.';
        if (response?.code === 'MISSING_API_KEY') {
          const settingsButton = document.createElement('button');
          settingsButton.textContent = 'API 키 설정 열기';
          settingsButton.addEventListener('click', () =>
            chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' }),
          );
          currentPanel.append(settingsButton);
        }
      }
      positionPanel(activeRange?.getBoundingClientRect() ?? rect);
    } catch (error) {
      if (!host || currentRequestId !== requestId) return;
      translation.className = 'translation error';
      translation.textContent = error.message || '확장 프로그램을 새로고침해 주세요.';
      positionPanel(activeRange?.getBoundingClientRect() ?? rect);
    }
  }

  document.addEventListener('mouseup', (event) => {
    if (!enabled || (host && event.composedPath().includes(host))) return;
    window.setTimeout(() => {
      const selection = window.getSelection();
      const text = selection?.toString().trim() ?? '';
      if (
        !selection ||
        selection.rangeCount === 0 ||
        text.length < MIN_TEXT_LENGTH ||
        text.length > MAX_TEXT_LENGTH ||
        !/[A-Za-z]/.test(text)
      ) {
        removePanel();
        return;
      }
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      if (rect.width || rect.height) {
        showTranslation(text, rect);
        activeRange = selection.getRangeAt(0).cloneRange();
      }
    }, 0);
  });

  document.addEventListener('mousedown', (event) => {
    if (host && !event.composedPath().includes(host)) removePanel();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') removePanel();
  });
  window.addEventListener(
    'scroll',
    () => {
      if (!host || !panel || !activeRange || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        if (!host || !panel || !activeRange) return;
        const rect = activeRange.getBoundingClientRect();
        const isVisible =
          rect.bottom >= 0 &&
          rect.top <= window.innerHeight &&
          rect.right >= 0 &&
          rect.left <= window.innerWidth;
        if (isVisible && (rect.width || rect.height)) positionPanel(rect);
        else removePanel();
      });
    },
    { passive: true },
  );
  window.addEventListener('resize', removePanel);
})();
