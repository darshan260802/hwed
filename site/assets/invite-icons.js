/* Hand-drawn line icons for each ceremony. stroke = currentColor. */
(function () {
  const S = (inner) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    // Ik Onkar in a lotus ring — used for Akhand Path & Anand Karaj
    khanda: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3"/><text x="24" y="33" text-anchor="middle" font-size="26" fill="currentColor" font-family="'Noto Serif Gurmukhi','Noto Sans Gurmukhi',serif">ੴ</text></svg>`,
    lamp: S(`<path d="M24 10c-3 4-4 7-4 9a4 4 0 0 0 8 0c0-2-1-5-4-9z"/><path d="M24 15c-1 2-1.5 3-1.5 4a1.5 1.5 0 0 0 3 0c0-1-.5-2-1.5-4z" fill="currentColor" stroke="none" opacity=".5"/><path d="M8 28h32c-2 6-8 10-16 10S10 34 8 28z"/><path d="M18 38l-2 4h16l-2-4"/>`),
    haldi: S(`<path d="M7 24h34c0 9-7.6 15-17 15S7 33 7 24z"/><path d="M11 24c3-3 7-4 13-4s10 1 13 4"/><circle cx="18" cy="22" r="1.2" fill="currentColor"/><circle cx="25" cy="21" r="1.2" fill="currentColor"/><circle cx="31" cy="22.5" r="1.2" fill="currentColor"/><path d="M34 8c4 3 5 8 3 12M30 10c3 2 3.5 5 2.5 8"/>`),
    jaggo: S(`<path d="M15 22c0-6 4-9 9-9s9 3 9 9c0 8-4 14-9 14s-9-6-9-14z"/><path d="M19 13h10M17 26h14M17 30h14"/><path d="M18 9c-1-2 0-3.5 1-4 1 .5 2 2 1 4zM24 7c-1-2 0-3.5 1-4 1 .5 2 2 1 4zM30 9c-1-2 0-3.5 1-4 1 .5 2 2 1 4z" fill="currentColor" stroke="none"/><path d="M19 36l-2 5h14l-2-5"/>`),
    ring: S(`<circle cx="24" cy="29" r="11"/><circle cx="24" cy="29" r="8"/><path d="M19 18l5-7 5 7-5 3z"/><path d="M24 11v10M19 18h10"/>`),
    dholki: S(`<ellipse cx="13" cy="24" rx="4" ry="10"/><ellipse cx="35" cy="24" rx="4" ry="10"/><path d="M13 14h22M13 34h22"/><path d="M15 15l18 18M15 33l18-18M24 14v20"/>`),
    choora: S(`<ellipse cx="24" cy="18" rx="15" ry="5"/><ellipse cx="24" cy="24" rx="15" ry="5"/><ellipse cx="24" cy="30" rx="15" ry="5"/><path d="M12 34l-3 8M16 35l-1 8M36 34l3 8M32 35l1 8"/><circle cx="9" cy="43" r="1" fill="currentColor"/><circle cx="39" cy="43" r="1" fill="currentColor"/>`),
    horse: S(`<path d="M14 40l2-11c-3-1-5-4-4-8l4-8 3-5 2 4 5 1c4 1 8 5 9 10l1 6c0 2-2 3-3 2l-3-4h-6l-1 13"/><path d="M19 8l-1-4M16 13c-2 2-3 4-2 6"/><circle cx="22" cy="14" r=".9" fill="currentColor"/><path d="M27 21c3 0 5 1 6 3"/>`),
    garland: S(`<path d="M8 8c0 20 7 32 16 32S40 28 40 8"/><g fill="currentColor" stroke="none"><circle cx="9" cy="14" r="2.4"/><circle cx="11" cy="21" r="2.4"/><circle cx="14" cy="28" r="2.4"/><circle cx="18.5" cy="34" r="2.4"/><circle cx="24" cy="37" r="2.6"/><circle cx="29.5" cy="34" r="2.4"/><circle cx="34" cy="28" r="2.4"/><circle cx="37" cy="21" r="2.4"/><circle cx="39" cy="14" r="2.4"/></g><path d="M24 40v4M22 44h4"/>`),
    dinner: S(`<circle cx="24" cy="26" r="15"/><circle cx="24" cy="26" r="10"/><circle cx="19" cy="22" r="2.4"/><circle cx="28" cy="21" r="2.4"/><circle cx="24" cy="30" r="2.8"/><path d="M8 6v10M5 6v6a3 3 0 0 0 6 0V6M40 6c-3 2-3 8 0 10v4"/>`),
    fire: S(`<path d="M24 8c4 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 3-8 1 3 2 4 4 4-1-5 0-9 2-13z"/><path d="M24 26c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 1-3 3-5z" fill="currentColor" stroke="none" opacity=".55"/><path d="M10 40h28M14 36l-2 4M34 36l2 4"/>`),
    doli: S(`<path d="M4 16h40"/><path d="M14 16c0-6 4-9 10-9s10 3 10 9"/><path d="M14 16v18h20V16"/><path d="M19 21h10v13H19z"/><path d="M24 4v3M14 34l-2 4M34 34l2 4"/><circle cx="24" cy="27" r="1.4" fill="currentColor"/>`),
  };
  window.InviteIcons = ICONS;
})();
