"use client";

/**
 * 라이트/다크 전환 버튼.
 *
 * 기본은 라이트다. 사용자가 이 버튼으로 켠 경우에만 html[data-theme="dark"] 가 붙고,
 * 그 선택은 브라우저에 저장돼 다음 방문에도 유지된다(레이아웃의 인라인 스크립트가 먼저 복원한다).
 * 아이콘은 CSS가 테마에 따라 바꾸므로 자바스크립트 상태 없이도 첫 화면부터 맞게 보인다.
 */
export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      localStorage.setItem("fixworld-theme", next);
    } catch {
      // 저장이 막힌 브라우저에서도 이번 화면에는 그대로 적용된다.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg className="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z" />
      </svg>
      <svg className="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
