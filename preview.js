(function () {
  var lib = window.PluginMagicApiWujieEditorVue2;
  if (!lib || !lib.mountStandalone) { throw new Error('PluginMagicApiWujieEditorVue2.mountStandalone 未导出'); }
  var params = new URLSearchParams(location.search);
  var base = params.get('base');
  var config = { baseURL: '', serverURL: '', title: 'magic-api', inJar: false };
  if (base) {
    config.baseURL = base;
    config.serverURL = params.get('server') || '';
  } else {
    // 无 base：走包内置 mock（示例数据），只做界面预览。
    showPreviewNotice();
  }
  if (params.get('title')) config.title = params.get('title');
  window.MAGIC_API_EDITOR_CONFIG = config;
  window.__MAGIC_API_EDITOR_APP__ = lib.mountStandalone('#app');

  function showPreviewNotice() {
    var bar = document.createElement("div");
    bar.setAttribute("data-magic-preview", "1");
    bar.textContent = "预览模式 · 加 ?base= 接真实后端";
    // 窄屏把提示条放到工具栏上方，避免遮挡顶栏标题与底部状态栏
    var narrow = window.innerWidth <= 820;
    bar.style.cssText = [
      "position:fixed", "left:50%", "transform:translateX(-50%)",
      "bottom:" + (narrow ? "74px" : "30px"),
      "z-index:4000", "max-width:calc(100vw - 24px)", "padding:6px 12px",
      "border-radius:16px", "background:rgba(31,35,41,.88)", "color:#fff",
      "font:12px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Microsoft YaHei\",sans-serif",
      "box-shadow:0 6px 18px rgba(0,0,0,.18)", "pointer-events:none", "white-space:nowrap",
      "overflow:hidden", "text-overflow:ellipsis"
    ].join(";");
    document.body.appendChild(bar);
    // 10s 后自动淡出，不再常驻（窄屏更早一点消失，避免压住工具栏）
    setTimeout(function () {
      bar.style.transition = "opacity .4s";
      bar.style.opacity = "0";
      setTimeout(function () { bar.remove(); }, 500);
    }, narrow ? 3500 : 10000);
  }
})();
