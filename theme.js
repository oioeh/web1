(function () {
  var KEY = "oioeh_theme:" + location.pathname;

  function getSystemTheme() {
    return "light";
  }

  function getSavedTheme() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === "dark" || v === "light") return v;
    } catch (_) {}
    return null;
  }

  function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    var btn = document.getElementById("oioehThemeBtn");
    if (btn) {
      var isDark = mode === "dark";
      btn.setAttribute("aria-label", isDark ? "데이 모드로 전환" : "나이트 모드로 전환");
      btn.setAttribute("title", isDark ? "데이 모드로 전환" : "나이트 모드로 전환");
      btn.textContent = isDark ? "데이" : "나이트";
    }
  }

  applyTheme(getSavedTheme() || getSystemTheme());

  /* 다른 페이지 안에 iframe으로 들어온 경우(예: 응태의 하루 > 리스트): 테마는 적용하되 버튼은 띄우지 않는다 */
  var inFrame = false;
  try { inFrame = window.self !== window.top; } catch (_) { inFrame = true; }
  if (inFrame) return;

  function mountButton() {
    if (document.getElementById("oioehThemeBtn")) return;
    if (!document.getElementById("oioehThemeStyle")) {
      var st = document.createElement("style");
      st.id = "oioehThemeStyle";
      st.textContent = [
        "#oioehThemeBtn {",
        "  position: fixed;",
        "  right: 12px;",
        "  bottom: calc(12px + env(safe-area-inset-bottom, 0px));",
        "  z-index: 9999;",
        "  height: 36px;",
        "  padding: 0 13px;",
        "  border-radius: 999px;",
        "  border: 1px solid rgba(148,163,184,0.45);",
        "  background: rgba(255,255,255,0.92);",
        "  color: #111827;",
        "  font: 700 12.5px/1 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', sans-serif;",
        "  box-shadow: 0 4px 14px rgba(15,23,42,0.18);",
        "  backdrop-filter: blur(8px);",
        "  -webkit-backdrop-filter: blur(8px);",
        "  cursor: pointer;",
        "  display: inline-flex;",
        "  align-items: center;",
        "  -webkit-tap-highlight-color: transparent;",
        "}",
        ":root[data-theme='dark'] #oioehThemeBtn {",
        "  background: rgba(20,26,34,0.92);",
        "  color: #f3f6fa;",
        "  border-color: rgba(148,163,184,0.35);",
        "  box-shadow: 0 4px 14px rgba(0,0,0,0.4);",
        "}",
        "@media print { #oioehThemeBtn { display: none !important; } }"
      ].join("\n");
      document.head.appendChild(st);
    }

    var btn = document.createElement("button");
    btn.id = "oioehThemeBtn";
    btn.type = "button";
    btn.addEventListener("click", function () {
      var cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      var next = cur === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (_) {}
      applyTheme(next);
    });
    document.body.appendChild(btn);
    applyTheme(document.documentElement.dataset.theme || getSystemTheme());
  }

  if (document.body) mountButton();
  else document.addEventListener("DOMContentLoaded", mountButton);
})();
