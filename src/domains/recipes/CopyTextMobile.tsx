// src/shared/utils/clipboard.ts
export async function copyTextMobileSafe(text: string): Promise<boolean> {
  // 1) Modern path (HTTPS/localhost + user gesture)
  try {
    if (navigator.clipboard?.writeText) {
        console.log("trying to copy!");
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
    console.log("error caught!");
  }

  // 2) iOS/Safari/PWA fallback (deprecated but still needed on mobile)
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    ta.style.fontSize = '16px'; // avoid iOS zoom
    document.body.appendChild(ta);

    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);

    const ok = document.execCommand?.('copy') ?? false;

    document.body.removeChild(ta);
    if (ok) return true;
  } catch {
    /* fall through */
  }

  // 3) Share-sheet fallback (often allowed on iOS if Clipboard blocked)
  try {
    if (navigator.share && typeof navigator.share === 'function') {
      await navigator.share({ text });
      return true;
    }
  } catch {
    /* ignore */
  }

  return false;
}
