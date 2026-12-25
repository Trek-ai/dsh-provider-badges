window.__ModuleLoader__.load({
  id: "dsh-provider-badges",
  factory: () => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const name = "dsh-provider-badges";
    const inject = [];
    const STYLE_ID = "dsh-provider-badges/provider-badges.css";

    const CSS = `
/* Provider group headings in the composer model picker (role=menu) and the
   /model popup (role=listbox, aria-label contains /model). The native model
   rows, search box, checkmarks and selection handlers are left untouched. */
html body [role="menu"] [data-menu-group-heading]:not(:has(.dsh-provider-badge)),
html body [role="listbox"][aria-label*="/model" i] [data-menu-group-heading]:not(:has(.dsh-provider-badge)) {
  box-sizing: border-box;
  display: block;
  width: fit-content;
  max-width: calc(100% - 14px);
  margin: 3px 7px 1px;
  padding: 0 6px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 5px;
  background: #0a0a0a;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
}

html body [role="menu"] [data-menu-group-heading][data-stuck]:not(:has(.dsh-provider-badge)),
html body [role="listbox"][aria-label*="/model" i] [data-menu-group-heading][data-stuck]:not(:has(.dsh-provider-badge)) {
  background: #0a0a0a;
}
`;

    function installStyle() {
      if (typeof document === "undefined" || !document.head) return () => {};
      const existing = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
      if (existing !== null) return () => {};
      const style = document.createElement("style");
      style.dataset.plugin = name;
      style.dataset.pluginCss = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);
      return () => { style.remove(); };
    }

    function apply(ctx) {
      if (ctx !== undefined && ctx !== null && typeof ctx.effect === "function") {
        ctx.effect(installStyle, "provider-badges: styles");
      } else {
        installStyle();
      }
    }

    exports.name = name;
    exports.inject = inject;
    exports.apply = apply;
    return module.exports;
  }
});
