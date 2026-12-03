/**
 * Shared interactive drag-handle controller for M3 Expressive selector & sub-menu bottom sheets.
 * Provides 1:1 downward drag-to-dismiss, subtle upward rubber-band resistance,
 * velocity/distance threshold dismissal, spring snap-back, and tap-to-dismiss.
 */
export function startSheetDrag(
  e: PointerEvent,
  sheetEl: HTMLElement | null,
  onDismiss: () => void,
): void {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const handleEl = e.currentTarget as HTMLElement | null;
  if (!handleEl) return;

  e.stopPropagation();
  try {
    handleEl.setPointerCapture(e.pointerId);
  } catch {
    // ignore pointer capture errors in synthetic events
  }

  const startY = e.clientY;
  const startTime = performance.now();
  let lastDy = 0;

  if (sheetEl) {
    sheetEl.style.transition = 'none';
  }

  const clearInlineStyles = () => {
    if (!sheetEl) return;
    sheetEl.style.transform = '';
    sheetEl.style.transition = '';
  };

  const onMove = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return;
    const dy = ev.clientY - startY;
    lastDy = dy;
    if (!sheetEl) return;
    if (dy >= 0) {
      sheetEl.style.transform = `translateY(${dy}px)`;
    } else {
      const damped = Math.max(-22, dy * 0.18);
      sheetEl.style.transform = `translateY(${damped}px)`;
    }
  };

  const onEnd = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return;
    handleEl.removeEventListener('pointermove', onMove);
    handleEl.removeEventListener('pointerup', onEnd);
    handleEl.removeEventListener('pointercancel', onEnd);
    try {
      if (handleEl.hasPointerCapture(e.pointerId)) {
        handleEl.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    const elapsed = Math.max(1, performance.now() - startTime);
    const velocity = lastDy / elapsed;
    const sheetH = sheetEl?.getBoundingClientRect().height || 360;
    const isTap = ev.type === 'pointerup' && Math.abs(lastDy) < 6 && elapsed < 260;
    const shouldDismiss =
      ev.type === 'pointerup' &&
      (isTap || lastDy > Math.min(100, sheetH * 0.26) || (lastDy > 28 && velocity > 0.45));

    if (shouldDismiss) {
      navigator.vibrate?.(6);
      if (sheetEl && lastDy > 8) {
        sheetEl.style.transition = 'transform 180ms cubic-bezier(0.3, 0, 0.8, 1)';
        sheetEl.style.transform = 'translateY(100%)';
        onDismiss();
        window.setTimeout(clearInlineStyles, 320);
      } else {
        clearInlineStyles();
        onDismiss();
      }
    } else if (sheetEl) {
      sheetEl.style.transition = 'transform 320ms cubic-bezier(0.2, 0, 0, 1)';
      sheetEl.style.transform = 'translateY(0)';
      window.setTimeout(clearInlineStyles, 340);
    }
  };

  handleEl.addEventListener('pointermove', onMove);
  handleEl.addEventListener('pointerup', onEnd);
  handleEl.addEventListener('pointercancel', onEnd);
}
