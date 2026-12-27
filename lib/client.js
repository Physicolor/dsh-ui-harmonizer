window.__ModuleLoader__.load({
	id: "dsh-ui-harmonizer",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		_deepseek_ai_dsh_client_ui_primitives = __toESM(_deepseek_ai_dsh_client_ui_primitives, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region \0dsh-css:src/client/self/sheet-tokens.module.css.mjs
		const css$32 = ":root{--enhancer-content-width:748px;--enhancer-sidebar-scale:1}";
		const tagId$32 = "dsh-ui-harmonizer/sheet-tokens.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$32) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$32;
			tag.textContent = css$32;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/chat-chrome-scale.module.css.mjs
		const css$31 = "body{--enhancer-chat-scale:calc(var(--dsh-content-font-size,14px) / 14px)}";
		const tagId$31 = "dsh-ui-harmonizer/chat-chrome-scale.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$31) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$31;
			tag.textContent = css$31;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-widgets/width-handle-squeeze.module.css.mjs
		const css$30 = "body.dsx-stats-active [data-width-handle]{--enhc-squeeze:calc(var(--dsx-rail-w,0px) / 2);--enhc-content:min(var(--dsh-chat-content-width), calc(100% - var(--dsx-rail-w,0px) - var(--dsh-scrollbar-width,0px) - 2px));transition:right var(--ds-transition-duration-slow) var(--ds-ease-in-out), left var(--ds-transition-duration-slow) var(--ds-ease-in-out)}body.dsx-stats-active [data-width-handle][data-side=left]{right:calc(50% + var(--enhc-content) / 2 + 24px + var(--enhc-squeeze))}body.dsx-stats-active [data-width-handle][data-side=right]{left:calc(50% + var(--enhc-content) / 2 + 24px - var(--enhc-squeeze))}";
		const tagId$30 = "dsh-ui-harmonizer/width-handle-squeeze.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$30) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$30;
			tag.dataset.enhcAdapter = "dsh-widgets";
			tag.textContent = css$30;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/composer-and-menu.module.css.mjs
		const css$29 = "[data-slot=\"conversation.composer.bar\"] [class$=_trigger],[data-slot=\"conversation.composer.bar\"] [class$=_add],[data-slot=\"conversation.composer.bar\"] [class$=_primary]{zoom:var(--enhancer-chat-scale,1)}[role=menu][class*=_list_]{padding:calc(4px * var(--enhancer-chat-scale,1));border-radius:calc(16px * var(--enhancer-chat-scale,1));min-width:calc(144px * var(--enhancer-chat-scale,1));max-width:calc(360px * var(--enhancer-chat-scale,1))}[role=menu] [class*=_item_]{font-size:calc(13px * var(--enhancer-chat-scale,1));line-height:calc(20px * var(--enhancer-chat-scale,1));min-height:calc(34px * var(--enhancer-chat-scale,1));padding:calc(6px * var(--enhancer-chat-scale,1)) calc(8px * var(--enhancer-chat-scale,1));border-radius:calc(12px * var(--enhancer-chat-scale,1));gap:calc(6px * var(--enhancer-chat-scale,1))}[role=menu] [class*=_itemIcon_],[role=menu] [class*=_check_]{width:calc(14px * var(--enhancer-chat-scale,1));height:calc(14px * var(--enhancer-chat-scale,1))}";
		const tagId$29 = "dsh-ui-harmonizer/composer-and-menu.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$29) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$29;
			tag.textContent = css$29;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/plugin-surfaces.module.css.mjs
		const css$28 = "[data-enhc-surface=stage]{background-color:var(--dsw-alias-bg-base)!important}[data-enhc-surface=grid]{gap:10px!important}[data-enhc-surface=tile]{border-radius:var(--dsw-radius-xl)!important}[data-enhc-surface=compact]{border-radius:var(--dsw-radius-lg)!important}:is([data-enhc-surface=tile],[data-enhc-surface=compact]):not(:hover,:focus-visible,:focus-within){box-shadow:none!important}[data-enhc-surface=trigger]{box-sizing:border-box!important;height:var(--enhc-trigger-height)!important;min-height:var(--enhc-trigger-height)!important;border-radius:var(--enhc-trigger-radius)!important;font-size:var(--enhc-trigger-font)!important;column-gap:var(--enhc-trigger-gap)!important;align-items:center!important;padding-block:0!important}[data-enhc-surface=trigger][style*=--enhc-trigger-icon\\:] svg{width:var(--enhc-trigger-icon)!important;height:var(--enhc-trigger-icon)!important}";
		const tagId$28 = "dsh-ui-harmonizer/plugin-surfaces.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$28) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$28;
			tag.textContent = css$28;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/sidebar-chrome.module.css.mjs
		const css$27 = "[data-slot=sidebar] [class*=_newSession]:is([class$=_newSession],[class*=_newSession\\ ]){font-size:calc(14px * var(--enhancer-sidebar-scale));height:calc(38px * var(--enhancer-sidebar-scale))}[data-slot=sidebar] [class*=_newSessionLabel]:is([class$=_newSessionLabel],[class*=_newSessionLabel\\ ]){max-width:calc(200px * var(--enhancer-sidebar-scale))}:not([data-sidebar-collapsed]) [data-slot=sidebar] [class$=_logoRow] [class$=_iconButton]{width:calc(28px * var(--enhancer-sidebar-scale));height:calc(28px * var(--enhancer-sidebar-scale))}:not([data-sidebar-collapsed]) [data-slot=sidebar] [class$=_logoRow] [class$=_iconButton] svg{width:calc(16px * var(--enhancer-sidebar-scale));height:calc(16px * var(--enhancer-sidebar-scale))}[data-sidebar-collapsed] [data-slot=sidebar] [class$=_logoRow] [class$=_iconButton]{width:36px;height:36px}[data-sidebar-collapsed] [data-slot=sidebar] [class$=_logoRow] [class$=_iconButton] svg{width:16px;height:16px}[data-slot=sidebar\\.settings] [class$=_trigger]{font-size:calc(14px * var(--enhancer-sidebar-scale));height:calc(34px * var(--enhancer-sidebar-scale))}[data-slot=\"sidebar.footer.action\"] [class$=_badge]{font-size:calc(14px * var(--enhancer-sidebar-scale));height:calc(49px * var(--enhancer-sidebar-scale))}[data-slot=\"sidebar.footer.action\"] [class$=_badge] svg{width:calc(14px * var(--enhancer-sidebar-scale));height:calc(14px * var(--enhancer-sidebar-scale))}[data-slot=\"sidebar.footer.action\"] [class$=_badgeCount]{font-size:calc(12px * var(--enhancer-sidebar-scale));line-height:calc(16px * var(--enhancer-sidebar-scale))}[data-slot=sidebar] :has(>[data-slot=\"sidebar.footer.action\"]){flex-direction:column;align-items:stretch}[data-slot=sidebar\\.workspaces]{font-size:calc(14px * var(--enhancer-sidebar-scale))}[data-slot=sidebar\\.workspaces] [class$=_title]{font-size:calc(14px * var(--enhancer-sidebar-scale));line-height:calc(20px * var(--enhancer-sidebar-scale))}[data-slot=sidebar\\.workspaces] [class$=_meta],[data-slot=sidebar\\.workspaces] [class$=_time]{font-size:calc(12px * var(--enhancer-sidebar-scale))}[data-slot=sidebar\\.workspaces] [class$=_sectionHeader]{font-size:calc(13px * var(--enhancer-sidebar-scale))}:not([data-sidebar-collapsed]) [data-slot=sidebar\\.workspaces] [class$=_iconButton]{width:calc(28px * var(--enhancer-sidebar-scale));height:calc(28px * var(--enhancer-sidebar-scale))}:not([data-sidebar-collapsed]) [data-slot=sidebar\\.workspaces] [class$=_iconButton] svg{width:calc(16px * var(--enhancer-sidebar-scale));height:calc(16px * var(--enhancer-sidebar-scale))}[data-sidebar-collapsed] [data-slot=sidebar\\.workspaces] [class$=_iconButton]{width:36px;height:36px}[data-sidebar-collapsed] [data-slot=sidebar\\.workspaces] [class$=_iconButton] svg{width:16px;height:16px}";
		const tagId$27 = "dsh-ui-harmonizer/sidebar-chrome.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$27) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$27;
			tag.textContent = css$27;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/self/settings-section-headers.module.css.mjs
		const css$26 = "[data-slot=settings\\.section] .enhc-page-title{color:var(--dsw-alias-label-primary);margin:0;font-size:18px;font-weight:500;line-height:28px}[data-slot=settings\\.section] .enhc-page-intro{color:var(--dsw-alias-label-tertiary);border-bottom:1px solid var(--dsw-alias-border-l2);margin:0 0 12px;padding-bottom:12px;font-size:13px;line-height:20px}";
		const tagId$26 = "dsh-ui-harmonizer/settings-section-headers.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$26) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$26;
			tag.textContent = css$26;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/settings-and-crumb.module.css.mjs
		const css$25 = "button[class$=_crumb],button[class$=_crumbCurrent]{max-width:560px}[class$=_versionPicker] select{-webkit-appearance:none;appearance:none;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);cursor:pointer;border:none;border-radius:18px;min-width:0;height:32px;padding:0 32px 0 14px;font-size:13px;line-height:20px}[class$=_versionPicker] select:hover{background-color:var(--dsw-alias-interactive-bg-hover)}[class$=_versionPicker] select:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:1px}[class$=_versionPicker] select option{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:13px}";
		const tagId$25 = "dsh-ui-harmonizer/settings-and-crumb.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$25) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$25;
			tag.textContent = css$25;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/self/settings-controls.module.css.mjs
		const css$24 = ".enhc-width-choice{flex-wrap:wrap;justify-content:end;align-items:center;gap:10px;display:flex}.enhc-width-choice>button{font:inherit;color:var(--dsw-alias-state-business-primary);cursor:pointer;background:0 0;border:0;padding:6px;font-size:13px}.enhc-width-choice>button:disabled{color:var(--dsw-alias-label-secondary);cursor:default}.uitw-stepper-control{align-items:center;gap:8px;display:inline-flex}.uitw-stepper{background:var(--dsw-alias-bg-module-platform);border-radius:var(--dsw-radius-md,12px);justify-content:center;align-items:center;min-width:72px;height:36px;display:inline-flex;position:relative}.uitw-stepper-value{text-align:center;font-variant-numeric:tabular-nums;min-width:18px;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px}.uitw-stepper-arrows{opacity:0;transition:opacity var(--ds-transition-duration-fast,.15s) var(--ds-ease-in-out,ease);flex-direction:column;gap:2px;display:flex;position:absolute;right:8px}.uitw-stepper:hover .uitw-stepper-arrows,.uitw-stepper:focus-within .uitw-stepper-arrows{opacity:1}.uitw-stepper-arrow{background:color-mix(in srgb, var(--dsw-alias-bg-layer-1) 75%, transparent);width:17px;height:12px;color:var(--dsw-alias-label-primary);cursor:pointer;border:none;border-radius:4px;justify-content:center;align-items:center;padding:0;display:inline-flex}.uitw-stepper-arrow:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.uitw-stepper-arrow:disabled{opacity:.4;cursor:default}.uitw-stepper-unit{color:var(--dsw-alias-label-secondary);font-size:14px;line-height:22px}.uitw-select-wrap{max-width:100%;display:inline-flex;position:relative}.uitw-select{box-sizing:border-box;border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-module-platform);max-width:100%;height:36px;color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;border:0;align-items:center;gap:12px;padding:0 14px;font-size:14px;line-height:22px;display:inline-flex}.uitw-select:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.uitw-select:disabled{cursor:default}.uitw-select-label{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.uitw-select-chevron{flex:none}.uitw-switch{box-sizing:border-box;corner-shape:round;background:var(--dsw-alias-border-l3);cursor:pointer;border:0;border-radius:999px;flex:none;width:36px;height:20px;padding:2px;display:inline-block;position:relative}.uitw-switch[aria-checked=true]{background:var(--dsw-alias-brand-primary)}.uitw-switch:disabled{cursor:default;opacity:.5}.uitw-switch:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}.uitw-switch-thumb{corner-shape:round;background:var(--dsw-alias-label-primary-foreground);border-radius:50%;width:16px;height:16px;transition:transform .12s;display:block}.uitw-switch[aria-checked=false] .uitw-switch-thumb{background:var(--dsw-alias-switch-thumb)}.uitw-switch[aria-checked=true] .uitw-switch-thumb{transform:translate(16px)}";
		const tagId$24 = "dsh-ui-harmonizer/settings-controls.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$24) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$24;
			tag.textContent = css$24;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-genui/genui-switch.module.css.mjs
		const css$23 = "body .V1MMBW_switch{box-sizing:border-box;corner-shape:round;background:var(--dsw-alias-border-l3);border:0;border-radius:999px;width:36px;height:20px;padding:2px;transition:none}body .V1MMBW_switch.V1MMBW_switchOn{background:var(--dsw-alias-brand-primary);border-color:#0000}body .V1MMBW_switch .V1MMBW_switchKnob{corner-shape:round;background:var(--dsw-alias-switch-thumb);width:16px;height:16px;box-shadow:none;border-radius:50%;transition:transform .12s;top:2px;left:2px}body .V1MMBW_switch.V1MMBW_switchOn .V1MMBW_switchKnob{background:var(--dsw-alias-label-primary-foreground);left:2px;transform:translate(16px)}body .V1MMBW_switchRow:focus-within .V1MMBW_switch{box-shadow:none;outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}";
		const tagId$23 = "dsh-ui-harmonizer/genui-switch.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$23) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$23;
			tag.dataset.enhcAdapter = "dsh-genui";
			tag.textContent = css$23;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/commandcode-provider/cc-switch-focus-ring.module.css.mjs
		const css$22 = "body .cc-toggle:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}";
		const tagId$22 = "dsh-ui-harmonizer/cc-switch-focus-ring.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$22) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$22;
			tag.dataset.enhcAdapter = "commandcode-provider";
			tag.textContent = css$22;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-better-sidebar/toggle-buttons.module.css.mjs
		const css$21 = "body [class$=_toggleButton]{border:1px solid var(--dsw-alias-border-l2);width:32px;height:32px;color:var(--dsw-alias-label-secondary);background:0 0;border-radius:16px}body [class$=_toggleButton]:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}body [class$=_toggleButton][aria-pressed=true],body [class$=_toggleButton][aria-pressed=true]:hover{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted);border-color:#0000}";
		const tagId$21 = "dsh-ui-harmonizer/toggle-buttons.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$21) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$21;
			tag.dataset.enhcAdapter = "dsh-better-sidebar";
			tag.textContent = css$21;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-widgets/capsule-no-override-note.module.css.mjs
		const css$20 = "";
		const tagId$20 = "dsh-ui-harmonizer/capsule-no-override-note.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$20) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$20;
			tag.dataset.enhcAdapter = "dsh-widgets";
			tag.textContent = css$20;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-better-sidebar/panel-chrome.module.css.mjs
		const css$19 = "body .nArs4W_panel{background:var(--enhc-solid-fill,var(--dsw-alias-bg-layer-1));border:none;border-left:1px solid var(--dsw-alias-border-l2);box-shadow:var(--dsw-shadow-lv3);border-radius:14px 0 0 14px;top:6px;overflow:hidden}body .nArs4W_bottomPanel{background:var(--enhc-solid-fill,var(--dsw-alias-bg-base));border-top:1px solid var(--dsw-alias-border-l2)}";
		const tagId$19 = "dsh-ui-harmonizer/panel-chrome.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$19) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$19;
			tag.dataset.enhcAdapter = "dsh-better-sidebar";
			tag.textContent = css$19;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/session-header.module.css.mjs
		const css$18 = "[data-slot=conversation\\.header]>header:has([data-slot=\"conversation.session.header\"] [class$=_titleCluster]>[class$=_tabs][data-enhc-relocated]){transition:margin-right var(--ds-transition-duration-slow) var(--ds-ease-in-out);margin-right:var(--dsh-sidebar-width,0px)!important;border-bottom:none!important;min-height:0!important;padding:10px 28px 10px 20px!important}[data-slot=conversation\\.header]>header:has([data-slot=\"conversation.session.header\"]:is(:not([data-plugin]),[data-plugin^=\"@deepseek-ai/\"])){z-index:21;background:var(--enhc-solid-fill,var(--dsw-alias-bg-base));position:relative}[data-slot=conversation\\.header]>header:has([data-enhc-relocated]):after{content:none}[class$=_titleCluster]>[class$=_tabs][data-enhc-relocated]{flex-wrap:nowrap;flex:none;align-self:center;align-items:center;gap:24px;width:auto;margin:0 0 0 8px;padding-left:0}[class$=_titleCluster]>[class$=_tabs][data-enhc-relocated] [class$=_tabLabel]{padding:0}[class$=_titleCluster]>[class$=_tabs][data-enhc-relocated] [class$=_viewTabs]>button[class*=_tab]{align-self:center;height:auto;min-height:0;margin:0 -10px;padding:0 10px 3px;position:relative;top:2px}[class$=_titleRow] [data-enhc-header-hidden]{display:none!important}";
		const tagId$18 = "dsh-ui-harmonizer/session-header.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$18) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$18;
			tag.textContent = css$18;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-better-sidebar/panel-tabs.module.css.mjs
		const css$17 = "body .nArs4W_tabBar{height:44px;min-height:44px}body .nArs4W_panel .nArs4W_tab{border-right:none;align-self:stretch;gap:6px;height:auto;padding:0 12px;font-size:14px;line-height:20px}body .nArs4W_panel .nArs4W_tab svg{width:16px;height:16px}body .nArs4W_panel .nArs4W_tabClose{width:16px;height:16px}body .nArs4W_panel .nArs4W_tabClose svg{width:14px;height:14px}body .nArs4W_panel .nArs4W_tabBarPlus{width:20px;height:20px}body .nArs4W_panel .nArs4W_tabBarPlus svg{width:16px;height:16px}body .nArs4W_panel .nArs4W_pane{background:var(--dsw-alias-bg-layer-1)}body .nArs4W_panel .nArs4W_paneContent,body .nArs4W_panel .nArs4W_paneTab,body .nArs4W_panel .nArs4W_explorer,body .nArs4W_panel .nArs4W_explorerBody{min-width:0;max-width:100%}body .nArs4W_panel .nArs4W_explorerBody{overflow-x:hidden}body .nArs4W_panel .nArs4W_explorerRow{max-width:100%}";
		const tagId$17 = "dsh-ui-harmonizer/panel-tabs.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$17) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$17;
			tag.dataset.enhcAdapter = "dsh-better-sidebar";
			tag.textContent = css$17;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-better-sidebar/root-squeeze.module.css.mjs
		const css$16 = "html #root{width:100%;margin-right:0}html #root>div[data-slot=root]>div>div:nth-child(2){margin-bottom:0}[data-slot=conversation\\.session]>[class$=_viewArea]:not(:where([data-sidebar-chat] *)){margin-right:var(--dsh-sidebar-width,0px);transition:margin-right var(--ds-transition-duration-slow) var(--ds-ease-in-out)}";
		const tagId$16 = "dsh-ui-harmonizer/root-squeeze.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$16) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$16;
			tag.dataset.enhcAdapter = "dsh-better-sidebar";
			tag.textContent = css$16;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-better-sidebar/composer-seat-yield.module.css.mjs
		const css$15 = "div[class$=_composerSeat]:not(:where([data-sidebar-chat] *)){margin-right:var(--dsh-sidebar-width,0px);transition:margin-right var(--ds-transition-duration-slow) var(--ds-ease-in-out)}";
		const tagId$15 = "dsh-ui-harmonizer/composer-seat-yield.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$15) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$15;
			tag.dataset.enhcAdapter = "dsh-better-sidebar";
			tag.textContent = css$15;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/frame-column-transition.module.css.mjs
		const css$14 = "html.enhc-panel-glide [class$=_frame]:has(>[data-rightbar-col],>[class$=_rightbarCol]):not([data-dragging],[data-rightbar-instant],[data-rightbar-fullscreen],[data-animating]){transition:grid-template-columns var(--ds-transition-duration-slow) var(--ds-ease-in-out)}html.enhc-panel-glide.enhc-window-resizing [class$=_frame]:has(>[data-rightbar-col],>[class$=_rightbarCol]){transition:none}html.enhc-panel-glide [data-animating] [data-conversation-scroll][data-enhc-summary-track=native]{padding-inline-end:var(--enhc-summary-inset)!important;transition-property:none!important}html.enhc-panel-glide[data-enhc-instant] [class$=_frame],html.enhc-panel-glide[data-enhc-instant] [class$=_scrollBody],html.enhc-panel-glide[data-enhc-instant] [data-composer-seat]{transition-duration:1ms!important}html.enhc-panel-glide[data-enhc-opening] [data-sidebar-right-panel]:not([data-sidebar-right-panel=fullscreen]) [data-dockkit-host=dock]{animation:enhc-panel-glide-in var(--ds-transition-duration-slow) var(--ds-ease-in-out) both}@keyframes enhc-panel-glide-in{0%{transform:translateX(var(--dsh-sidebar-width,100%))}to{transform:none}}";
		const tagId$14 = "dsh-ui-harmonizer/frame-column-transition.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$14) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$14;
			tag.textContent = css$14;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/chrome/surface-motion.module.css.mjs
		const css$13 = "[role=dialog] nav button[data-enhc-selection]{isolation:isolate;position:relative;background:0 0!important}[role=dialog] nav button[data-enhc-selection]:before{content:\"\";pointer-events:none;z-index:-1;border-radius:inherit;background:var(--dsw-specific-sidebar-nav-item-active,var(--dsw-alias-interactive-bg-hover));position:absolute;inset:0}[data-enhc-exit],[data-enhc-exit] *{pointer-events:none!important;user-select:none!important;transition:none!important}@media (prefers-reduced-motion:reduce){[data-enhc-exit]{display:none!important}}";
		const tagId$13 = "dsh-ui-harmonizer/surface-motion.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$13) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$13;
			tag.textContent = css$13;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/chrome/history.module.css.mjs
		const css$12 = "@media screen{[data-conversation-variant=main] [data-chat-flow]>[data-slot=\"conversation.chat.flow\"]>[data-enhc-history]:not(:focus-within){content-visibility:auto;contain-intrinsic-block-size:auto var(--enhc-history-height)}}";
		const tagId$12 = "dsh-ui-harmonizer/history.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$12) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$12;
			tag.textContent = css$12;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-widgets/rail-overlay-squeeze.module.css.mjs
		const css$11 = "body.dsx-stats-active [data-conversation-scroll]:has([data-conversation-composer-overlay])>[class$=_composerSeat]{right:calc(var(--dsh-scrollbar-width,0px) + var(--dsx-rail-w,220px))}";
		const tagId$11 = "dsh-ui-harmonizer/rail-overlay-squeeze.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$11) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$11;
			tag.dataset.enhcAdapter = "dsh-widgets";
			tag.textContent = css$11;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-widgets/shared-column.module.css.mjs
		const css$10 = "html[data-enhc-rail-shared] body.dsx-stats-active .dsx-stats-rail,html[data-enhc-rail-shared] body.dsx-stats-active .dsx-magnify-layer,html[data-enhc-rail-shared] body.dsx-stats-active .dsx-stats-addpanel{--dsx-rail-right:var(--enhc-rail-panel-inset)}html[data-enhc-rail-shared] .dsx-stats-drawer:not([data-yielded]) .dsx-stats-rail{transform:none!important}html[data-enhc-rail-shared] .dsx-stats-drawer:not([data-yielded],[data-retired],[data-no-room],[inert]) .dsx-stats-rail:is(:hover,:focus-within) .dsx-stats-add:not(.dsx-slot-cut){visibility:visible;opacity:1;transition-delay:0s}@supports (right:anchor(--dsx-center right)){html[data-enhc-rail-shared] body.dsx-stats-active .dsx-stats-rail,html[data-enhc-rail-shared] body.dsx-stats-active .dsx-magnify-layer,html[data-enhc-rail-shared] body.dsx-stats-active .dsx-stats-addpanel{--dsx-rail-right:anchor(--dsx-center right, var(--enhc-rail-panel-inset))}}html body.dsx-stats-active [data-conversation-content][data-conversation-variant=main][data-dsx-has-probe][data-enhc-stack-covered]{--dsx-chat-claim:var(--dsh-chat-end-inset-resolved,0px)!important}html.enhc-panel-glide body.dsx-stats-active [data-conversation-scroll][data-enhc-summary-track=widgets]{padding-inline-end:var(--enhc-summary-inset)!important;transition-property:none!important}html.enhc-panel-glide body.dsx-stats-active [class$=_frame]:is([data-animating],[data-dragging]) [data-conversation-content][data-conversation-variant=main] [data-conversation-scroll]:not([data-enhc-summary-track]){padding-inline-end:clamp(0px, calc(100% - var(--dsh-chat-content-width) - 74px), var(--enhc-rail-rest-width,var(--dsx-chat-claim,0px)))!important;transition-property:none!important}html.enhc-panel-glide body.dsx-stats-active [class$=_frame]:is([data-animating],[data-dragging]) [data-conversation-content][data-conversation-variant=main] [data-width-handle]{transition-property:none!important}";
		const tagId$10 = "dsh-ui-harmonizer/shared-column.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$10) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$10;
			tag.dataset.enhcAdapter = "dsh-widgets";
			tag.textContent = css$10;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-widgets/rail-vs-context-view.module.css.mjs
		const css$9 = "body.dsx-stats-active [data-conversation-scroll]:has(.lc-root)>[data-composer-seat]:not(:has([data-approval-key],[data-question-key],[data-plan-review-key])){height:0;min-height:0;margin:0;padding:0;display:flex;overflow:hidden}";
		const tagId$9 = "dsh-ui-harmonizer/rail-vs-context-view.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$9) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$9;
			tag.dataset.enhcAdapter = "dsh-widgets";
			tag.textContent = css$9;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-context/overview-modal-layer.module.css.mjs
		const css$8 = "body:has(.lc-ov-backdrop) div:has(>[data-slot=shell\\.overlay]){z-index:300}body:has(.lc-ov-backdrop) .dsx-magnify-layer{display:none}";
		const tagId$8 = "dsh-ui-harmonizer/overview-modal-layer.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$8) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$8;
			tag.dataset.enhcAdapter = "dsh-context";
			tag.textContent = css$8;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-context/overview-window-shell.module.css.mjs
		const css$7 = "body .lc-ov-card{border-radius:var(--dsw-radius-panel);background:var(--dsw-alias-bg-layer-2);box-shadow:var(--dsw-elevation-prominent);border:0;padding:0}body .lc-ov-head{margin-bottom:4px;padding:22px 24px 0}body .lc-ov-title{font-size:16px;font-weight:500;line-height:24px}.lc-ov-head .lc-modal-close{box-sizing:border-box;border-radius:28px;justify-content:center;align-items:center;width:28px;height:28px;padding:0;display:inline-flex}.lc-ov-head .lc-modal-close:hover{background:var(--dsw-alias-interactive-bg-hover)}body .lc-ov-scroll{padding:0 24px 24px}";
		const tagId$7 = "dsh-ui-harmonizer/overview-window-shell.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$7) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$7;
			tag.dataset.enhcAdapter = "dsh-context";
			tag.textContent = css$7;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-context/overview-content-rhythm.module.css.mjs
		const css$6 = ".lc-ov-card .lc-card{border-radius:20px;padding:12px 14px}.lc-ov-card .lc-ov-kpis{gap:10px}";
		const tagId$6 = "dsh-ui-harmonizer/overview-content-rhythm.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$6) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$6;
			tag.dataset.enhcAdapter = "dsh-context";
			tag.textContent = css$6;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-context/entry-icon-monochrome.module.css.mjs
		const css$5 = ".lc-ov-entry-icon *,.lc-ov-head-icon *{fill:currentColor}";
		const tagId$5 = "dsh-ui-harmonizer/entry-icon-monochrome.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$5) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$5;
			tag.dataset.enhcAdapter = "dsh-context";
			tag.textContent = css$5;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-context/dark-active-pill.module.css.mjs
		const css$4 = "body[data-ds-dark-theme] .lc-ov-card .lc-gran-on,body[data-ds-dark-theme] .lc-ov-card .lc-gran-on:hover,body[data-ds-dark-theme] .lc-ov-card .lc-ov-chip-on,body[data-ds-dark-theme] .lc-ov-card .lc-ov-chip-on:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}";
		const tagId$4 = "dsh-ui-harmonizer/dark-active-pill.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$4) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$4;
			tag.dataset.enhcAdapter = "dsh-context";
			tag.textContent = css$4;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/self/doctor-page.module.css.mjs
		const css$3 = ".enhc-doctor{min-width:0;min-height:100%;color:var(--dsw-alias-label-primary);flex-direction:column;gap:12px;padding-bottom:20px;display:flex}.enhc-doctor .enhc-preference-group:first-child{margin-top:0}.enhc-doctor h3{color:var(--dsw-alias-label-primary);margin:22px 0 7px;font-size:13px;font-weight:500;line-height:22px}.enhc-panel{background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-base));border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-xl,20px);padding:0 16px;container-type:inline-size}.enhc-doctor .enhc-line{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:16px 0;display:flex}.enhc-line>div:first-child{flex:210px;min-width:0}.enhc-panel strong,.enhc-examples strong{font-size:14px;font-weight:500;line-height:22px}.enhc-panel p,.enhc-doctor .enhc-examples p{color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere;margin:3px 0 0;font-size:12px;line-height:18px}.enhc-summary{align-items:center;gap:12px;display:flex}.enhc-sign{border-radius:var(--dsw-radius-md);width:34px;height:34px;color:var(--dsw-alias-state-business-primary);background:color-mix(in srgb,currentColor 9%,transparent);flex:none;place-items:center;display:grid}.enhc-sign[data-tone=warn]{color:var(--dsw-alias-state-warn-primary)}.enhc-sign[data-tone=ok]{color:var(--dsw-alias-state-success-primary,var(--dsw-alias-state-business-primary))}.enhc-doctor :is(.enhc-text-action,.enhc-fallback-button){font:inherit;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:8px;padding:5px 8px;font-size:12px}.enhc-doctor .enhc-fallback-button{border:.5px solid var(--dsw-alias-border-l3);height:28px;padding:0 10px}.enhc-doctor .enhc-text-action:hover,.enhc-doctor .enhc-fallback-button:hover{background:var(--dsw-alias-interactive-bg-hover)}.enhc-counts{border-block:.5px solid var(--dsw-alias-border-l2);grid-template-columns:1.4fr 1fr 1fr;gap:8px;padding:13px 0;display:grid}.enhc-counts>div+div{border-inline-start:.5px solid var(--dsw-alias-border-l2);padding-inline-start:16px}.enhc-counts strong{font-variant-numeric:tabular-nums;font-size:18px;line-height:26px}.enhc-doctor .enhc-hint{color:var(--dsw-alias-label-secondary);margin:12px 0 8px}.enhc-doctor summary{cursor:pointer;user-select:none}.enhc-panel summary,.enhc-examples>summary{color:var(--dsw-alias-label-secondary);padding-block:8px;font-size:13px;line-height:20px}.enhc-doctor summary::marker{color:var(--dsw-alias-label-tertiary);font-size:10px}.enhc-check-details summary:hover{color:var(--dsw-alias-label-primary)}.enhc-doctor :is(summary,button,a):focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}.enhc-check-details summary span:last-child{float:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary)}.enhc-resources h3{margin-top:10px}.enhc-panel details+details,.enhc-panel .enhc-actions,.enhc-resources details,.enhc-examples{border-top:.5px solid var(--dsw-alias-border-l2)}.enhc-doctor .enhc-actions{padding:12px 0}.enhc-resources details[open],.enhc-examples[open]{padding-bottom:14px}.enhc-resources textarea{width:100%;font:inherit;color:inherit;background:0 0}.enhc-resources a,.enhc-doctor .enhc-examples>summary{color:var(--dsw-alias-state-business-primary)}.enhc-trio{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:4px 0 10px;display:grid}.enhc-trio [data-current=true] strong{color:var(--dsw-alias-state-business-primary)}.enhc-examples{container-type:inline-size}.enhc-mini{background:var(--dsw-static-neutral-bluish-75,var(--dsw-alias-bg-module-platform));border:.5px solid var(--dsw-alias-border-l2);border-radius:12px;margin-bottom:7px;padding:14px 10px}body[data-ds-dark-theme] .enhc-mini{background:var(--dsw-alias-bg-base)}.enhc-mini>div{grid-template-columns:1fr 1fr;gap:8px;display:grid}.enhc-mini span{background:var(--dsw-alias-bg-layer-2);border:.5px solid var(--dsw-alias-border-l2);border-radius:8px;align-content:center;justify-items:center;gap:7px;height:60px;display:grid;box-shadow:0 2px 5px #00000012}.enhc-mini i,.enhc-mini b{background:var(--dsw-alias-label-tertiary);opacity:.4;border-radius:2px;width:48%;height:4px}.enhc-mini b{background:var(--dsw-alias-label-secondary);opacity:.7;width:30%;height:10px}@container (width<=400px){.enhc-trio{grid-template-columns:1fr}.enhc-trio>div{grid-template-columns:110px minmax(0,1fr);align-items:center;gap:0 12px;display:grid}.enhc-mini{grid-row:1/3;margin:0;padding:7px}.enhc-mini span{height:44px}.enhc-counts strong{font-size:15px}.enhc-counts>div+div{padding-inline-start:7px}}.enhc-doctor-block{min-width:0;padding:0 0 12px}.enhc-doctor .enhc-doctor-h3{display:none}.enhc-doctor-row{border-top:.5px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;flex-wrap:wrap;align-items:baseline;gap:4px 12px;padding:7px 0;font-size:12px;line-height:18px;display:flex}.enhc-doctor-code{white-space:normal;flex:180px;min-width:0}.enhc-doctor-right{max-width:100%;color:var(--dsw-alias-label-tertiary)}";
		const tagId$3 = "dsh-ui-harmonizer/doctor-page.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/self/compatibility.module.css.mjs
		const css$2 = ".enhc-preferences{min-width:0;color:var(--dsw-alias-label-primary)}.enhc-preferences h3,.enhc-audit-title{color:var(--dsw-alias-label-primary);margin:24px 0 6px;font-size:13px;font-weight:500;line-height:22px}.enhc-preferences p,.enhc-audit-note{color:var(--dsw-alias-label-tertiary);margin:3px 0 0;font-size:12px;line-height:18px}.enhc-preference-group,.enhc-preferences>.enhc-preference{background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-base));border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-xl,20px);padding:0 16px}.enhc-preferences>.enhc-preference{padding-block:16px}.enhc-preference-group{margin-top:10px}.enhc-preference{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 24px;padding:16px 0;display:flex}.enhc-preference>div:first-child{overflow-wrap:anywhere;flex:180px;min-width:0}.enhc-preference strong{font-size:14px;font-weight:400;line-height:22px}.enhc-preference+.enhc-preference{border-top:.5px solid var(--dsw-alias-border-l2)}.enhc-audit-title{margin-bottom:0}.enhc-audit-note{margin:-6px 0 0}.enhc-differences{margin-top:6px;font-size:12px;line-height:19px}.enhc-differences summary{color:var(--dsw-alias-state-business-primary);cursor:pointer;width:fit-content}.enhc-differences ul{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;margin:8px 0 0;padding-left:18px}.enhc-preference:has(.enhc-differences[open]){align-items:flex-start}[data-enhc-part=title],[data-enhc-part=injected]{font-family:var(--dsw-font-family,inherit)!important;color:var(--dsw-alias-label-primary)!important;margin:0!important;font-size:18px!important;font-weight:500!important;line-height:28px!important}[data-enhc-part=intro]{color:var(--dsw-alias-label-tertiary)!important;margin:0!important;font-size:13px!important;font-weight:400!important;line-height:20px!important}[data-enhc-part=label],[data-enhc-part=description]{font-family:var(--dsw-font-family,inherit)!important;color:var(--dsw-alias-label-primary)!important;font-size:14px!important;font-weight:400!important;line-height:22px!important}[data-enhc-part=description]{color:var(--dsw-alias-label-tertiary)!important;margin:0!important;font-size:12px!important;line-height:18px!important}[data-enhc-part=decoration]{display:none!important}[data-enhc-part=card]{border-radius:var(--dsw-radius-xl,20px)!important;background-color:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-base))!important;border-color:var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2))!important;padding-inline:16px!important}[data-enhc-part=row]{column-gap:8px!important;padding-block:16px!important}[data-enhc-part=action]{border-radius:var(--dsw-radius-md,12px)!important;font-family:var(--dsw-font-family,inherit)!important;font-size:13px!important;line-height:20px!important}[data-enhc-part=icon]{color:inherit!important}[data-enhc-part=icon] [fill]:not([fill=none]):not([fill^=url\\(]){fill:currentColor!important}[data-enhc-part=icon] [stroke]:not([stroke=none]):not([stroke^=url\\(]){stroke:currentColor!important}";
		const tagId$2 = "dsh-ui-harmonizer/compatibility.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/plugins/dsh-genui/width-hygiene.module.css.mjs
		const css$1 = "[data-genui-panel]{box-sizing:border-box;contain:inline-size;display:block;min-width:0!important}[data-genui]{contain:inline-size;min-width:0!important;max-width:100%!important}[data-genui-tool]{contain:inline-size;min-width:0!important;max-width:100%!important}[data-genui-panel-body]{min-width:0!important;max-width:100%!important;overflow-x:auto!important}[data-genui-panel] svg,[data-genui] svg,[data-genui] pre,[data-genui] canvas,[data-genui] img,[data-genui-mermaid] svg{height:auto;max-width:100%!important}[class*=panelToggle]{box-sizing:border-box;max-width:100%!important;padding:11px 16px!important}[class*=panelToggle] [class*=panelTitle]{flex:1!important;min-width:0!important}[class*=panelToggle] [class*=panelBadge],[class*=panelToggle] [class*=panelChevron]{margin-left:8px;flex:none!important}[class*=toolFallback]{min-width:0!important}[class*=toolFallbackMeta]{flex:1!important;min-width:0!important}[class*=tlTime]{flex:none!important;min-width:0!important}[data-genui-panel-body] [class*=banner],[data-genui-tool] [class*=banner],[data-genui] [class*=banner]{width:auto!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;padding-left:16px!important;padding-right:16px!important}[data-genui-tool] [class*=steps],[data-genui] [class*=steps]{padding-left:16px!important;padding-right:16px!important}";
		const tagId$1 = "dsh-ui-harmonizer/width-hygiene.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId$1;
			tag.dataset.enhcAdapter = "dsh-genui";
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:src/client/harness/turn-navigator-room.module.css.mjs
		const css = "html[data-nav-room=\"1\"] [data-conversation-scroll] [class$=_slot]:has(>nav)>nav{display:block!important}";
		const tagId = "dsh-ui-harmonizer/turn-navigator-room.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ui-harmonizer";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/harness/settings-header/classes.ts
		/**
		* The settings-page header class pair — the plugin's ONLY header hook.
		*
		* Layer: harness (these classes are stamped onto the DSH body's own settings
		* pages, so they belong with the normalization code, not with our own UI).
		*
		* PRIVATE HASH CLASSES ARE NOT USED HERE; the opposite is true: these are OUR
		* class names, and `self/settings-section-headers.module.css` is the only
		* stylesheet that may key on them. The Doctor reads them to count stamped
		* pages — see `self/doctor/`.
		*/
		/** Page-title class. Kept on the page's REAL heading node — nothing is wrapped. */
		const TITLE_CLASS = "enhc-page-title";
		/** Page-description class, carrying the closing hairline. */
		const INTRO_CLASS = "enhc-page-intro";
		/**
		* Attribution mark on the header nodes THIS PLUGIN rendered.
		*
		* The reconciler's classes cannot answer "is this heading ours?": it stamps the
		* product's own headings with the same pair. This attribute can, and the General
		* header needs the answer before it may suppress itself — see
		* `self/settings/general-header.tsx`.
		*/
		const HEADER_MARK_ATTR = "data-enhc-page-header";
		//#endregion
		//#region src/client/harness/settings-header/recipe.tsx
		/**
		* `SettingsPageHeader` — the React half of the one settings-header architecture.
		*
		* Layer: harness. It renders the same two nodes the official pages ship (an
		* `<h2>` page title and a `<p>` page description, as siblings, with NO wrapper
		* of our own), so this plugin's own pages are structurally identical to a
		* foreign page's. Any change here must be mirrored by the reconciler in
		* `./reconciler.ts`, which stamps the same class pair onto other people's pages.
		*/
		/**
		* The page header as a React element: exactly the two nodes a foreign page
		* ships, with no wrapper of our own — one skeleton for every page.
		* @param props.title - page title text.
		* @param props.intro - page description text.
		* @returns the title and description as siblings.
		*/
		function SettingsPageHeader({ title, intro }) {
			return react.createElement(react.Fragment, null, react.createElement("h2", {
				className: TITLE_CLASS,
				key: "title",
				[HEADER_MARK_ATTR]: ""
			}, title), react.createElement("p", {
				className: INTRO_CLASS,
				key: "intro",
				[HEADER_MARK_ATTR]: ""
			}, intro));
		}
		//#endregion
		//#region src/client/core/i18n.ts
		/**
		* Minimal i18n for dsh-ui-harmonizer — every user-facing string, both languages.
		*
		* Layer: core (infrastructure; it is imported by self/ UI, harness/ reconcilers
		* and core/state-model alike, and depends on nothing but the DOM).
		* Seams: the official language switch as the product publishes it — localStorage
		* key `dsh-language` and `<html lang="…">` — with `navigator.language` as the
		* last-resort fallback. No private plugin classes, no product internals.
		*
		* Every getter re-evaluates on each call so switching Settings → Language
		* takes effect without a page reload. Detection priority:
		*   1. localStorage key 'dsh-language' (written by the official Settings panel)
		*   2. <html lang="…"> attribute (synced by the product when the setting changes)
		*   3. navigator.language (fallback for SSR / private mode)
		*/
		/** Detect current locale, re-evaluated on every call. */
		function detectLocale() {
			try {
				const stored = localStorage.getItem("dsh-language");
				if (stored !== null && stored !== "") return stored;
			} catch {}
			try {
				const htmlLang = document.documentElement.lang;
				if (htmlLang) return htmlLang;
			} catch {}
			try {
				return navigator.language;
			} catch {
				return "zh-CN";
			}
		}
		function isZh() {
			return detectLocale().startsWith("zh");
		}
		function getGeneralTitle() {
			return isZh() ? "通用设置" : "General";
		}
		function getGeneralDesc() {
			return isZh() ? "管理语言、外观、界面与对话行为等基础偏好。" : "Manage language, appearance, interface and chat behavior preferences.";
		}
		function getRowWidthTitle() {
			return isZh() ? "对话内容宽度" : "Chat Content Width";
		}
		function getRowWidthDesc() {
			return isZh() ? "与两侧拖拽条同步。窗口变窄时临时缩小，恢复空间后回到你选的宽度。" : "Synced with the drag handles. Narrow windows reduce the width temporarily.";
		}
		function getRowSidebarSizeTitle() {
			return isZh() ? "工作区字号" : "Workspace font size";
		}
		function getRowSidebarSizeDesc() {
			return isZh() ? "调整左栏工作区列表的文字、按钮和图标大小。" : "Resize text, buttons and icons in the workspace list.";
		}
		function getRowFontTitle() {
			return isZh() ? "字体" : "Font";
		}
		function getRowFontDesc() {
			return isZh() ? "选择对话字体。等宽字体也会用于代码块。" : "Choose a chat font. Monospace fonts also apply to code blocks.";
		}
		/** Second half of the font row: which surfaces the stack applies to. */
		function getScopeTitle() {
			return isZh() ? "字体作用范围" : "Font scope";
		}
		function getScopeDesc() {
			return isZh() ? "选择「整个界面」后，菜单和侧栏也使用所选字体。" : "Choose Whole UI to include menus and sidebars.";
		}
		function getScopeContentLabel() {
			return isZh() ? "对话正文" : "Chat only";
		}
		function getScopeUiLabel() {
			return isZh() ? "整个界面" : "Whole UI";
		}
		/** Suffix on a preset the machine does not have installed. */
		function getFontMissingLabel() {
			return isZh() ? "未安装" : "not installed";
		}
		/** Coordinate the sidebar, transcript and composer on supported renderers. */
		function getRowPanelGlideTitle() {
			return isZh() ? "侧栏开合平顺" : "Smooth Panel Toggle";
		}
		function getRowPanelGlideDesc() {
			return isZh() ? "协调右栏、对话和输入框的移动，避免开合时重复挤压正文。" : "Coordinate the sidebar, transcript and composer to avoid squeezing the content twice.";
		}
		function getFontLabel(id) {
			const zh = isZh();
			switch (id) {
				case "default": return zh ? "跟随 Harness" : "Harness default";
				case "harmony": return "HarmonyOS Sans SC";
				case "yahei": return zh ? "微软雅黑优先" : "Microsoft YaHei";
				case "noto": return "Noto Sans SC";
				case "serif": return zh ? "衬线（宋体风）" : "Serif";
				case "mono": return zh ? "等宽" : "Monospace";
				case "courier": return "Courier New";
				default: return id;
			}
		}
		function getDoctorSectionLabel() {
			return isZh() ? "UI 兼容性" : "UI Compatibility";
		}
		function getDoctorTitle() {
			return isZh() ? "UI 兼容性" : "UI Compatibility";
		}
		function getDoctorDesc() {
			return isZh() ? "选择哪些区域跟随宿主样式。单独设置的插件优先使用自己的选项。" : "Choose which surfaces follow the host. Individual plugin choices take priority.";
		}
		function getDoctorRunLabel() {
			return isZh() ? "运行检查" : "Run check";
		}
		function getDoctorExportLabel() {
			return isZh() ? "导出 Markdown" : "Export Markdown";
		}
		function getDoctorResetLabel() {
			return isZh() ? "清空跨视图记录" : "Reset cross-view ledger";
		}
		/** Right-hand column of a coupling row; `count` is its live match count. */
		function getDoctorMatchCount(count) {
			return isZh() ? `命中 ${count} 处` : `${count} matches`;
		}
		function getDoctorGlassLabel() {
			return isZh() ? "半透明玻璃" : "glass";
		}
		function getDoctorSolidLabel() {
			return isZh() ? "实色" : "solid";
		}
		/** Note under a list whose rows were capped; `shown` of `total` are rendered. */
		function getDoctorTruncatedNote(shown, total) {
			return isZh() ? `仅显示前 ${shown} 条，共 ${total} 条` : `showing first ${shown} of ${total}`;
		}
		/**
		* Note under a list that clipped cell TEXT (not rows) at `limit` characters.
		*
		* Separate from {@link getDoctorTruncatedNote} on purpose: the two cuts used to
		* be silent and inconsistent (cells were sliced in the view layer with no
		* marker at all), so the reader could not tell a short selector from a clipped
		* one. Each cut now names itself.
		*/
		function getDoctorTruncatedCellsNote(limit) {
			return isZh() ? `部分单元格已截断至前 ${limit} 个字符（导出的 Markdown 保留全文）` : `some cells truncated to the first ${limit} characters (the Markdown export keeps the full text)`;
		}
		/** Returns the [introPrefix, title] pairs for the title-fill logic,
		*  keyed by current locale. */
		function getKnownTitles() {
			if (isZh()) return [["管理侧边卡片", "侧边卡片"]];
			return [["Manage side cards", "Side Cards"]];
		}
		//#endregion
		//#region src/client/self/settings/general-header.tsx
		/**
		* `GeneralHeader` — the header block registered first on Settings → General.
		*
		* Layer: self (our own page copy), rendered through the harness header recipe
		* so it is structurally identical to every other page's header.
		*/
		/**
		* The General settings page header block (title + description), registered
		* first in General.
		*
		* Rendered by {@link SettingsPageHeader}, the plugin's single header recipe: the
		* same two sibling nodes (`h2.enhc-page-title` + `p.enhc-page-intro`) that the
		* reconciler puts on every other settings page, and the same skeleton the
		* official pages ship. It used to be an inline-styled div column of its own — a
		* second implementation of the official header numbers that no stylesheet rule
		* could reach.
		*
		* DSH 0.3.0-rc.1 gives the General page its own `<h2>` above the first group,
		* inside the same `settings.section`. Injecting our copy there then printed the
		* page title TWICE — once as the page header and once between "常规" and the
		* first row (measured on the live panel: `h2.RmVo8q_title` at y=212 and
		* `h2.enhc-page-title` at y=297, both reading 通用设置). A page that already
		* titles itself must keep exactly one header, so this component steps aside
		* when it can see one that we did not render. Older builds without a native
		* title keep the injected header, which is why the check is structural rather
		* than a version constant.
		* @returns the official two-node header, or null when the page ships its own.
		*/
		function GeneralHeader() {
			const title = getGeneralTitle();
			const [hasNativeTitle, setHasNativeTitle] = react.useState(false);
			react.useLayoutEffect(() => {
				const section = document.querySelector("[data-slot='settings.section']");
				if (section === null) return;
				const native = [...section.querySelectorAll("h1, h2, h3, h4, h5, h6, [role=\"heading\"]")].some((node) => {
					if (node.hasAttribute("data-enhc-page-header") || !node.textContent?.trim()) return false;
					if (node.textContent.trim() === title) return true;
					return !node.closest("[data-slot^=\"settings.general.\"]") && node.matches("h1,h2,[aria-level=\"1\"],[aria-level=\"2\"]") && !!node.closest("[data-slot-item][data-plugin^=\"@deepseek-ai/\"]");
				});
				setHasNativeTitle(native);
			}, [title]);
			if (hasNativeTitle) return null;
			return react.createElement(SettingsPageHeader, {
				title,
				intro: getGeneralDesc()
			});
		}
		//#endregion
		//#region src/client/harness/controls/settings-row.tsx
		/**
		* `SettingsRow` — the official settings-row skeleton.
		*
		* Layer: harness (copied from the product's settings pages): title and
		* description stacked on the left with a 48px right gutter, the control in a
		* `flex: none` box capped at 60% width, and the row's closing hairline. The
		* tokens are the product's own, so the row reads as native on any page it is
		* injected into.
		*/
		/**
		* One settings row: title + description on the left, control on the right.
		* @param props.title - row label.
		* @param props.desc - one-line explanation under the label.
		* @param props.control - the control element rendered on the right.
		* @returns the row element.
		*/
		function SettingsRow({ title, desc, control }) {
			const id = react.useId();
			return react.createElement("div", {
				role: "group",
				"aria-labelledby": id,
				"aria-describedby": id + "-desc",
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8,
					padding: "16px 0",
					borderBottom: "1px solid var(--dsw-alias-border-l2)"
				}
			}, [react.createElement("div", {
				key: "text",
				style: {
					flex: 1,
					minWidth: 0,
					display: "flex",
					flexDirection: "column",
					gap: 4,
					paddingRight: 48
				}
			}, [react.createElement("div", {
				key: "title",
				id,
				style: {
					fontSize: 14,
					lineHeight: "22px",
					color: "var(--dsw-alias-label-primary)"
				}
			}, title), react.createElement("div", {
				key: "desc",
				id: id + "-desc",
				style: {
					fontSize: 12,
					lineHeight: "18px",
					color: "var(--dsw-alias-label-tertiary)"
				}
			}, desc)]), react.createElement("div", {
				key: "control",
				style: {
					flex: "none",
					maxWidth: "60%",
					minWidth: 0
				}
			}, control)]);
		}
		//#endregion
		//#region src/client/core/react/use-mirrored.ts
		/**
		* `useMirrored` — the props → local state mirror every control in this plugin uses.
		*
		* Layer: core (infrastructure). Extracted from the five controls that each
		* carried the same two lines (`components.tsx`), so the reason for the mirror
		* lives in exactly one place:
		*
		* The parent mutates the SHARED state object in place (`Object.assign(state, …)`
		* in index.ts) and never re-renders this component, so a purely controlled
		* control would give no visual feedback on click. The local copy paints the
		* click immediately, and the effect adopts an EXTERNAL change (another surface
		* editing the same knob, or a state reload) on the next render.
		*
		* @param value - the controlled value coming from shared state.
		* @returns the local mirror and its setter.
		*/
		function useMirrored(value) {
			const [local, setLocal] = react.useState(value);
			react.useEffect(() => {
				setLocal(value);
			}, [value]);
			return [local, setLocal];
		}
		//#endregion
		//#region src/client/harness/controls/stepper-control.tsx
		/**
		* `StepperControl` — the official stepper recipe, replicated.
		*
		* Layer: harness (copied from the product's theme font-size row): a pill
		* carrying the centred value, an up/down arrow column revealed on hover and
		* anchored to the pill's right edge, and the unit label after the pill. The
		* geometry lives in `self/settings-controls.module.css` (`uitw-stepper*`);
		* re-check it against the installed primitives when the product changes.
		*
		* Values follow the persisted setting; the arrows step by `step` and clamp to
		* [min, max].
		*/
		/**
		* Numeric stepper with a local mirror so the value updates immediately on
		* click; an external change to the same knob is adopted on the next render.
		* @param props.min - smallest allowed value (also disables the down arrow).
		* @param props.max - largest allowed value (also disables the up arrow).
		* @param props.step - increment per arrow press.
		* @param props.value - the persisted value.
		* @param props.onChange - called with the clamped next value.
		* @param props.unit - unit suffix printed after the pill and in arrow labels.
		* @returns the stepper element.
		*/
		function StepperControl({ min, max, step, value, onChange, unit }) {
			const [local, setLocal] = useMirrored(value);
			const bump = (delta) => {
				const next = Math.min(max, Math.max(min, local + delta));
				if (next === local) return;
				setLocal(next);
				onChange(next);
			};
			const arrow = (key, dir, disabled, delta) => react.createElement("button", {
				key,
				type: "button",
				className: "uitw-stepper-arrow",
				disabled,
				"aria-label": `${delta > 0 ? "+" : ""}${delta} ${unit}`,
				onClick: () => bump(delta)
			}, react.createElement("svg", {
				width: 9,
				height: 9,
				viewBox: "0 0 16 16",
				fill: "none",
				"aria-hidden": true
			}, react.createElement("path", {
				d: dir === "up" ? "M4 10l4-4 4 4" : "M4 6l4 4 4-4",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})));
			return react.createElement("div", { className: "uitw-stepper-control" }, [react.createElement("div", {
				key: "pill",
				className: "uitw-stepper"
			}, [react.createElement("span", {
				key: "v",
				className: "uitw-stepper-value"
			}, String(local)), react.createElement("span", {
				key: "a",
				className: "uitw-stepper-arrows"
			}, [arrow("up", "up", local >= max, step), arrow("down", "down", local <= min, -step)])]), react.createElement("span", {
				key: "u",
				className: "uitw-stepper-unit"
			}, unit)]);
		}
		//#endregion
		//#region src/client/harness/controls/switch-control.tsx
		/**
		* `SwitchControl` — the product's OWN Switch, one class pair instead of a look-alike.
		*
		* Layer: harness. The geometry lives in
		* `self/settings-controls.module.css` (`.uitw-switch` / `.uitw-switch-thumb`)
		* rather than in inline styles, for the same reason every other control in this
		* plugin is class-driven: only a stylesheet can express `corner-shape: round`,
		* `:focus-visible` and `:disabled`. The declarations there are copied from
		* `@deepseek-ai/dsh-client-ui-primitives`' `Switch.module.css` (read out of the
		* live CSSOM; the product's core CSS carries no data-plugin tag) — 36×20,
		* `padding: 2px`, radius 999px, track `--dsw-alias-border-l3` → on
		* `--dsw-alias-brand-primary`, 16px thumb sliding `translate(16px)` on a .12s
		* transform with no thumb shadow.
		*
		* REPLACED 2026-09-30: the previous inline recipe was 36×22 / radius 11, filled
		* `--dsw-alias-state-business-primary` (DeepSeek BLUE) when on, and carried a
		* 16px thumb with a `0 1px 2px` drop shadow sliding on `left` — a different
		* control from the one the product's own settings rows draw.
		*/
		/**
		* A controlled button that flips on click. It holds a local mirror of the value
		* so the thumb slides and the fill changes immediately on click; external value
		* changes (another surface editing the same switch) are adopted via the effect.
		* Without the mirror the parent's in-place state mutation never re-renders this
		* component and the click gives no visual feedback.
		* @param props.checked - the persisted on/off value.
		* @param props.onChange - called with the flipped value.
		* @returns the switch element.
		*/
		function SwitchControl({ checked, onChange, ariaLabel }) {
			const [local, setLocal] = useMirrored(checked);
			return react.createElement("button", {
				type: "button",
				role: "switch",
				"aria-label": ariaLabel,
				"aria-checked": local,
				className: "uitw-switch",
				onClick: () => {
					const next = !local;
					setLocal(next);
					onChange(next);
				}
			}, react.createElement("span", { className: "uitw-switch-thumb" }));
		}
		//#endregion
		//#region src/client/harness/controls/select-control.tsx
		/**
		* `SelectControl` — the product's own Select, RENDERED BY THE PRODUCT'S OWN CODE.
		*
		* Layer: harness. This plugin does not re-implement the control: it calls
		* `Menu` from `@deepseek-ai/dsh-client-ui-primitives`, exactly as the product's
		* settings rows do. That is what makes the popup the real thing — the portalled
		* translucent surface, the check on the chosen row, the arrow walk, Escape,
		* outside-dismiss and focus return all come from the shipped component, so they
		* cannot drift from the product's.
		*
		* THE OFFICIAL CALL SITE this mirrors (extracted from the app bundle,
		* `@deepseek-ai/dsh-client-ui-permission-presets/lib/client.js`, `PermissionRow` —
		* the 权限 row in Settings → General):
		*
		*   Menu({ open, onClose, items: options.map(o => ({ id: o.id, label })),
		*          selectedId, onSelect, align: 'end', portal: true,
		*          anchor: <button className={styles.selector} aria-haspopup="menu"
		*                          aria-expanded={open} onClick={toggle}>
		*                    {label}<IconChevronDownOutlineRegular className={styles.chevron}/>
		*                  </button> })
		*
		* The anchor's classes are the product's own trigger recipe, transcribed in
		* `self/settings-controls.module.css` and verified against the live DOM by
		* `scripts/probes/settings/verify-select-parity.mjs` (36px, radius 12,
		* `--dsw-alias-bg-module-platform`, no border, padding 0 14, gap 12, 14px/22px).
		*
		* REPLACED 2026-09-30: the previous version hand-built the surface, its material
		* layer, the rows and the check from measured CSSOM values. It matched the
		* product's numbers but was still a re-implementation — and the product's own
		* `Menu` was importable all along (the loader's frozen platform table resolves
		* `@deepseek-ai/dsh-client-ui-primitives`; `@omdsh-dev/dsh-genui` has required it
		* from its bundle since v0.1). The rule this file now follows: never rebuild a
		* product control, render the product's component.
		*/
		/**
		* A controlled single-choice dropdown in the product's own Select language.
		*
		* Holds a local mirror of the value so the trigger's text updates on pick even
		* when the parent mutates its state in place (same reason `SwitchControl` does);
		* external value changes are adopted via the effect.
		* @param props.options - the rows, in display order.
		* @param props.value - the persisted id.
		* @param props.onChange - called with the picked id.
		* @param props.ariaLabel - accessible name for the trigger (the row's title).
		* @returns the trigger and, while open, the product's Menu surface.
		*/
		function SelectControl({ options, value, onChange, ariaLabel }) {
			const [local, setLocal] = useMirrored(value);
			const [open, setOpen] = react.useState(false);
			const selected = options.find((o) => o.id === local) ?? options[0];
			const items = options.map((o) => ({
				id: o.id,
				label: o.note === void 0 ? o.label : `${o.label} · ${o.note}`
			}));
			return (0, _deepseek_ai_dsh_client_ui_primitives.Menu)({
				open,
				items,
				selectedId: local,
				align: "end",
				portal: true,
				onSelect: (id) => {
					setOpen(false);
					setLocal(id);
					onChange(id);
				},
				onClose: () => {
					setOpen(false);
				},
				anchor: react.createElement("button", {
					type: "button",
					className: "uitw-select",
					"aria-haspopup": "menu",
					"aria-expanded": open,
					"aria-label": ariaLabel,
					onClick: () => {
						setOpen((v) => !v);
					}
				}, [react.createElement("span", {
					key: "label",
					className: "uitw-select-label"
				}, selected?.label ?? ""), react.createElement(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, {
					key: "chevron",
					className: "uitw-select-chevron"
				})])
			});
		}
		//#endregion
		//#region src/client/core/state-model.ts
		/**
		* The plugin's own state shape: types, product defaults and the storage key.
		*
		* This module owns nothing but the model. Persistence lives in
		* `./state-store.ts`; the product's chat-width channel (a DSH key, not ours)
		* lives in `../harness/chat-width.ts`.
		*/
		/** Resolved preset with locale-aware label (for use in components). */
		function getPresetLabel(id) {
			return getFontLabel(id);
		}
		/** Product defaults; the plugin applies these on boot and treats them as the neutral baseline. */
		const DEFAULT_STATE = {
			width: 748,
			sidebarSize: 14,
			fontId: "default",
			fontScope: "content",
			panelGlide: true,
			surfaceMotion: true,
			deferHistory: true
		};
		/** localStorage key holding the persisted enhancer state. */
		const STORAGE_KEY = "harness-ui-enhancer.state";
		//#endregion
		//#region src/client/core/dom/font-probe.ts
		/**
		* Font-installed probe — pure DOM, no React.
		*
		* Layer: core (infrastructure). No `--dsw-*` token is read here and no CSS is
		* involved: the answer comes from canvas text metrics alone, so this module is
		* safe to call from any surface (settings row, Doctor, a future diagnostics
		* page). Moved verbatim out of `components.tsx`.
		*/
		/**
		* Whether a font family is installed, measured by comparing rendered text
		* width against two different baselines. `document.fonts.check` reports true
		* for unknown families in Chromium, so it cannot answer this question, and a
		* single baseline gives false negatives when the family happens to be the
		* platform's default for that generic (measured: Consolas is Chromium's
		* default `monospace` on Windows, so a monospace baseline alone reported it
		* missing).
		* @param family - family name to test (the preset's first entry).
		* @returns true when the family resolves differently from either baseline.
		*/
		function isFamilyInstalled(family) {
			try {
				const ctx = document.createElement("canvas").getContext("2d");
				if (ctx === null) return true;
				const probe = "汉字漢字abcXYZ0123";
				const width = (font) => {
					ctx.font = font;
					return ctx.measureText(probe).width;
				};
				const sansBaseline = width("72px sans-serif");
				const monoBaseline = width("72px monospace");
				const bogusSans = width("72px \"__enhc_missing__\", sans-serif");
				const bogusMono = width("72px \"__enhc_missing__\", monospace");
				const withSans = width(`72px "${family}", sans-serif`);
				const withMono = width(`72px "${family}", monospace`);
				return withSans !== sansBaseline && withSans !== bogusSans || withMono !== monoBaseline && withMono !== bogusMono;
			} catch {
				return true;
			}
		}
		//#endregion
		//#region src/client/self/settings/font-selector.tsx
		/**
		* `FontSelector` — this plugin's font-preset picker.
		*
		* Layer: self (the options are OUR `FONT_PRESETS`, not a product control). The
		* control itself is NOT bespoke: it is `harness/controls/SelectControl`, i.e. the
		* product's own settings Select, so this row is drawn by the same rules as
		* 权限 / 语言. The only local content is the option table and the installed-font
		* hint, which greys nothing and blocks nothing — an absent family is annotated,
		* never hidden, because the reader may be picking a family for another machine's
		* config or about to install it.
		*
		* REPLACED 2026-09-30: this file used to carry ~60 lines of inline styles for a
		* look-alike pill and menu (radius 18, a 1px `border-inverted`, the
		* `--dsw-specific-menu` fill, `--dsw-shadow-lv3`, 40px rows). Every one of those
		* numbers was a different control than the product draws; the shared
		* SelectControl now carries the measured recipe instead.
		*/
		/**
		* Font-preset dropdown: the product's settings Select over our presets.
		* @param props.value - the persisted preset id.
		* @param props.onChange - called with the picked preset id.
		* @param props.presets - the preset table to list.
		* @returns the trigger and, while open, its menu.
		*/
		function FontSelector({ value, onChange, presets }) {
			const options = presets.map((p) => ({
				id: p.id,
				label: getPresetLabel(p.id),
				note: p.probe !== null && !isFamilyInstalled(p.probe) ? getFontMissingLabel() : void 0
			}));
			return react.createElement(SelectControl, {
				options,
				value,
				onChange
			});
		}
		//#endregion
		//#region src/client/harness/chat-width.ts
		/**
		* The PRODUCT's own chat-width preference — the same key its `WidthHandle`s
		* (the two `div[data-width-handle]` drag strips beside the transcript) write on
		* release, and the same one `ConversationRoot` re-reads on every column resize.
		*
		* The width row and those handles therefore share ONE value: the row writes this
		* key plus `--dsh-chat-user-width`, and a drag by either handle lands here for
		* the next panel open. Writing the key alone would not repaint (the product only
		* re-reads it on resize), which is why the inline property is written too.
		*/
		const CHAT_WIDTH_KEY = "dsh.conversation.contentWidth";
		/** The product's edge budget (24px inset + 40px handle strip + 24px safe zone per side). */
		const CHAT_WIDTH_EDGE_BUDGET = 176;
		/** Minimum range of the stepper. The host supports wider columns. */
		const CHAT_WIDTH_MAX = 1e3;
		/**
		* The element that consumes `--dsh-chat-user-width`: `ConversationRoot` is the
		* only `*_root[data-phase]` node under the conversation outlet.
		* @returns the conversation root, or null before it is mounted.
		*/
		function conversationRoot() {
			const scope = document.querySelector("[data-slot=\"main.conversation\"], [data-slot=\"conversation\"]") ?? document;
			const root = scope.querySelector("[data-conversation-content][data-conversation-variant=\"main\"][data-content-phase=\"active\"]") ?? scope.querySelector("[data-conversation-content][data-conversation-variant=\"main\"]") ?? scope.querySelector("[class$=\"_root\"][data-phase]");
			return root instanceof HTMLElement ? root : null;
		}
		/**
		* Clamp a width into the product's contract, measured against the live column
		* exactly the way `resolveContentWidth` does.
		* @param width - the wanted transcript width in px.
		* @returns the width the product will actually accept.
		*/
		function clampChatWidth(width) {
			const root = conversationRoot();
			const ceiling = root === null ? Math.max(CHAT_WIDTH_MAX, Math.round(width)) : Math.max(640, root.offsetWidth - CHAT_WIDTH_EDGE_BUDGET);
			return Math.min(Math.max(Math.round(width), 640), ceiling);
		}
		/** Keep both arrows usable after decreasing a wide preference in a small window. */
		function stepperLimit(preference) {
			return Math.max(CHAT_WIDTH_MAX, preference ?? 0, (conversationRoot()?.offsetWidth ?? 0) - CHAT_WIDTH_EDGE_BUDGET);
		}
		/**
		* Read the product's persisted chat width.
		* @returns the stored width, or null when unset, unreadable, or not a number.
		*/
		function readChatWidth() {
			try {
				const raw = localStorage.getItem(CHAT_WIDTH_KEY);
				if (raw === null) return null;
				const value = Number(raw);
				return Number.isFinite(value) && value > 0 ? value : null;
			} catch {
				return null;
			}
		}
		/**
		* Publish a width on the product's channel: the persisted key AND the inline
		* property the CSS axis reads.
		* @param width - explicit user preference, or null to restore host sizing.
		*/
		function writeChatWidth(width) {
			if (width !== null && (!Number.isFinite(width) || width <= 0)) return;
			try {
				if (width === null) localStorage.removeItem(CHAT_WIDTH_KEY);
				else localStorage.setItem(CHAT_WIDTH_KEY, String(width));
			} catch {}
			const root = conversationRoot();
			if (root === null) return;
			if (width === null) root.style.removeProperty("--dsh-chat-user-width");
			else root.style.setProperty("--dsh-chat-user-width", `${clampChatWidth(width)}px`);
		}
		/**
		* Adopt the product's persisted chat width INTO a live state object.
		* @param state - the live state object to update in place.
		* @returns true when a stored width was adopted.
		*/
		function adoptSharedWidth(state) {
			const shared = readChatWidth();
			if (shared === null) return false;
			state.width = Math.max(Math.round(shared), 640);
			return true;
		}
		//#endregion
		//#region src/client/self/settings/general-rows.tsx
		/**
		* `SettingsGeneralRow` — the "界面定制" block registered in Settings → General.
		*
		* Layer: self (this plugin's own knobs). The row/control shells it composes come
		* from `harness/controls/*`; the labels come from `i18n.ts` so a language switch
		* re-reads them. Every control is a MODULE-LEVEL constant — never defined inline
		* here — so React keeps its identity across renders.
		*/
		function WidthControl({ state, onApply }) {
			const [chosen, setChosen] = react.useState(readChatWidth);
			const [limit] = react.useState(() => stepperLimit(chosen));
			const measured = document.querySelector("[data-chat-flow]")?.offsetWidth;
			const fallback = Math.min(limit, Math.max(640, measured || state.width));
			const auto = isZh() ? "自动" : "Auto";
			return react.createElement("div", { className: "enhc-width-choice" }, react.createElement("button", {
				type: "button",
				disabled: chosen === null,
				"aria-pressed": chosen === null,
				"aria-label": isZh() ? "恢复自动宽度" : "Restore automatic width",
				onClick: () => {
					writeChatWidth(null);
					setChosen(null);
					onApply({});
				}
			}, auto), react.createElement(StepperControl, {
				min: 640,
				max: limit,
				step: 4,
				value: chosen ?? fallback,
				unit: "px",
				onChange: (width) => {
					setChosen(width);
					onApply({ width });
				}
			}));
		}
		/**
		* Render only the groups requested by this extension point.
		* @param props.groups - General also hosts any unavailable groups.
		* @param props.state - the shared enhancer state.
		* @param props.onApply - patch applier (mutates shared state + re-applies CSS).
		* @param props.presets - font preset table handed to the selector.
		* @returns the column of rows.
		*/
		function SettingsGeneralRow({ state, onApply, presets, groups }) {
			const rows = [];
			if (groups.includes("display")) rows.push(react.createElement(SettingsRow, {
				key: "width",
				title: getRowWidthTitle(),
				desc: getRowWidthDesc(),
				control: react.createElement(WidthControl, {
					state,
					onApply
				})
			}), react.createElement(SettingsRow, {
				key: "history",
				title: isZh() ? "长对话按需绘制" : "Defer offscreen history",
				desc: isZh() ? "让浏览器暂缓绘制远处的历史消息，滚动到附近时恢复。" : "Let the browser defer distant messages until they approach the visible area.",
				control: react.createElement(SwitchControl, {
					ariaLabel: isZh() ? "长对话按需绘制" : "Defer offscreen history",
					checked: state.deferHistory,
					onChange: (v) => {
						onApply({ deferHistory: v });
					}
				})
			}));
			if (groups.includes("general")) rows.push(react.createElement(SettingsRow, {
				key: "sidebar",
				title: getRowSidebarSizeTitle(),
				desc: getRowSidebarSizeDesc(),
				control: react.createElement(StepperControl, {
					min: 12,
					max: 20,
					step: 1,
					value: state.sidebarSize,
					unit: "px",
					onChange: (v) => {
						onApply({ sidebarSize: v });
					}
				})
			}), react.createElement(SettingsRow, {
				key: "font-family",
				title: getRowFontTitle(),
				desc: getRowFontDesc(),
				control: react.createElement(FontSelector, {
					value: state.fontId,
					presets,
					onChange: (v) => {
						onApply({ fontId: v });
					}
				})
			}), react.createElement(SettingsRow, {
				key: "font-scope",
				title: getScopeTitle(),
				desc: getScopeDesc(),
				control: react.createElement(SelectControl, {
					options: [{
						id: "content",
						label: getScopeContentLabel()
					}, {
						id: "ui",
						label: getScopeUiLabel()
					}],
					value: state.fontScope,
					onChange: (v) => {
						onApply({ fontScope: v });
					},
					ariaLabel: getScopeTitle()
				})
			}));
			if (groups.includes("interaction")) rows.push(react.createElement(SettingsRow, {
				key: "surface-motion",
				title: isZh() ? "菜单与窗口动效" : "Menu and dialog motion",
				desc: isZh() ? "让菜单和窗口平滑开合，选中背景随设置项移动。遵循系统的减少动态效果偏好。" : "Animate menus, dialogs and the settings selection. Respects reduced motion.",
				control: react.createElement(SwitchControl, {
					ariaLabel: isZh() ? "菜单与窗口动效" : "Menu and dialog motion",
					checked: state.surfaceMotion,
					onChange: (v) => {
						onApply({ surfaceMotion: v });
					}
				})
			}), react.createElement(SettingsRow, {
				key: "panel-glide",
				title: getRowPanelGlideTitle(),
				desc: getRowPanelGlideDesc(),
				control: react.createElement(SwitchControl, {
					ariaLabel: getRowPanelGlideTitle(),
					checked: state.panelGlide,
					onChange: (v) => {
						onApply({ panelGlide: v });
					}
				})
			}));
			return react.createElement("div", { style: {
				display: "flex",
				flexDirection: "column"
			} }, rows);
		}
		//#endregion
		//#region src/client/core/harmony/contract.ts
		/** Custom property names published on `<html>`. */
		const VARS = {
			contract: "--enhc-contract",
			surfaceSolid: "--enhc-surface-solid",
			glassAware: "--enhc-glass-aware",
			contentWidth: "--enhc-content-width",
			sidebarScale: "--enhc-sidebar-scale"
		};
		//#endregion
		//#region src/client/self/font-presets.ts
		/** Font presets: id → stack (null keeps the product default). Labels are
		*  resolved at render time via getFontLabel() so language switches take effect
		*  without a page reload. `mono` presets also own the code/code-block tokens;
		*  prose presets leave code on the product's own code family. `probe` is the
		*  family name the settings row checks against the machine's installed fonts. */
		const FONT_PRESETS = [
			{
				id: "default",
				stack: null,
				mono: false,
				probe: null
			},
			{
				id: "harmony",
				stack: "'HarmonyOS Sans SC', 'HarmonyOS Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif",
				mono: false,
				probe: "HarmonyOS Sans SC"
			},
			{
				id: "yahei",
				stack: "'Microsoft YaHei', 'PingFang SC', 'Segoe UI', sans-serif",
				mono: false,
				probe: "Microsoft YaHei"
			},
			{
				id: "noto",
				stack: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
				mono: false,
				probe: "Noto Sans SC"
			},
			{
				id: "serif",
				stack: "Georgia, 'Times New Roman', 'Songti SC', 'SimSun', serif",
				mono: false,
				probe: "Georgia"
			},
			{
				id: "mono",
				stack: "'JetBrains Mono', 'SF Mono', Consolas, 'Courier New', monospace",
				mono: true,
				probe: "JetBrains Mono"
			},
			{
				id: "courier",
				stack: "'Courier New', 'Consolas', monospace",
				mono: true,
				probe: "Courier New"
			}
		];
		//#endregion
		//#region src/client/core/state-store.ts
		/**
		* Persistence on this plugin's OWN storage key (`STORAGE_KEY`).
		*
		* The width bounds are imported from the product channel in
		* `../harness/chat-width.ts` so this file never keeps a second copy of them.
		*/
		/**
		* Adopt the product's persisted chat width when there is one.
		* @param state - the state loaded from this plugin's own key.
		* @returns the state with the shared width applied when one is stored.
		*/
		function withSharedWidth(state) {
			const next = { ...state };
			adoptSharedWidth(next);
			return next;
		}
		/**
		* Read the persisted state, falling back to defaults on any parse or shape
		* error (the key may be absent, corrupted, or from an older schema that also
		* carried a now-removed `fontSize` field).
		* @returns the merged persisted state.
		*/
		function loadState() {
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				if (raw === null) return withSharedWidth({ ...DEFAULT_STATE });
				const parsed = JSON.parse(raw);
				delete parsed.card;
				const state = {
					...DEFAULT_STATE,
					...parsed
				};
				if (!Number.isFinite(state.width) || state.width < 640 || state.width > 1e3) state.width = DEFAULT_STATE.width;
				if (!Number.isFinite(state.sidebarSize) || state.sidebarSize < 12 || state.sidebarSize > 20) state.sidebarSize = DEFAULT_STATE.sidebarSize;
				if (typeof state.fontId !== "string" || !FONT_PRESETS.some((p) => p.id === state.fontId)) state.fontId = DEFAULT_STATE.fontId;
				if (state.fontScope !== "content" && state.fontScope !== "ui") state.fontScope = DEFAULT_STATE.fontScope;
				if (typeof state.panelGlide !== "boolean") state.panelGlide = DEFAULT_STATE.panelGlide;
				if (typeof state.surfaceMotion !== "boolean") state.surfaceMotion = DEFAULT_STATE.surfaceMotion;
				if (typeof state.deferHistory !== "boolean") state.deferHistory = DEFAULT_STATE.deferHistory;
				return withSharedWidth(state);
			} catch {
				return withSharedWidth({ ...DEFAULT_STATE });
			}
		}
		/** Persist the current state to localStorage. */
		function saveState(state) {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
			} catch {}
		}
		//#endregion
		//#region src/client/harness/fonts.ts
		/**
		* Font application on the product's official channels.
		*
		* The chosen stack is written as INLINE custom properties on `<body>`
		* publishing `--dsw-font-*` and the `--dsh-content-font-*` references. This is
		* deliberate: the tokens are declared by the theme inside a `<style>` tag that
		* the product appends AFTER our bundle's tag (measured: ours at head order 4,
		* the theme's at 25), so an equal-specificity stylesheet rule of ours loses no
		* matter when we rewrite it. Inline properties are order-independent and the
		* disposer removes them.
		*
		* WHERE the whole-UI family is written is load-bearing, and the target element
		* moved in DSH 0.2.1: the theme used to fix `--dsw-font-family` at `:root`, so
		* an inline property on `<html>` won. 0.2.1 declares it in a `body{…}` rule
		* instead —
		*
		*   :root { --dsw-font-family: var(--dsh-font-family-text-default); … }
		*   body  { --dsw-font-family: var(--dsh-font-family-text, var(--dsh-font-family-text-default)), … }
		*
		* — and a declaration on `body` beats anything inherited from `<html>`, whatever
		* the inline origin. Measured on 0.2.1-rc.2 (live GUI, 2026-10-17): writing
		* `--dsw-font-family` inline on `<html>` left `getComputedStyle(body).fontFamily`
		* at the product default, while the same write on `<body>` — or the official
		* `--dsh-font-family-text` on either element — took effect. The whole-UI scope
		* therefore writes `<body>`, and also publishes the product's own role channel
		* so every rule that reads it directly agrees with the resolved token.
		*
		* A mono preset owns the product's code role the same way (`--dsh-font-family-code`
		* plus the `--ds-font-family-code` token the theme resolves from it).
		*
		* The resolved token is the load-bearing write: the product's own settings
		* applier CLEARS the role variable when its font field is empty (measured on
		* 0.2.1-rc.2 — our inline `--dsh-font-family-text` read back empty after a
		* reload that applied the stack correctly, while `--dsw-font-family` survived).
		* Publishing the role variable too keeps the two channels agreeing wherever the
		* product does not clear it.
		*/
		/** One preset resolved to a stack, or null for the product default. */
		function presetStack(id) {
			const preset = FONT_PRESETS.find((p) => p.id === id);
			if (preset === void 0 || preset.stack === null) return null;
			return {
				stack: preset.stack,
				mono: preset.mono
			};
		}
		/** Official size channel, referenced so the product's own row keeps working. */
		const SIZE = "var(--dsh-content-font-size, 14px)";
		const LINE = "calc(24px + var(--dsh-content-font-delta, 0px))";
		const DELTA = "var(--dsh-content-font-delta, 0px)";
		const SIZE_2 = "var(--dsh-content-font-size-secondary, 13px)";
		const DELTA_2 = "var(--dsh-content-font-delta-secondary, 0px)";
		/**
		* Prose tokens, expressed on top of the product's own size variables.
		*
		* Every size here is a reference to the official channel (`--dsh-content-font-
		* size` and its delta), never a fixed px, so installing this plugin cannot
		* freeze or fight the product's own font-size row. Only the family changes.
		* @param family - the font stack to substitute.
		* @returns token name → value.
		*/
		function proseTokens(family) {
			const f = family;
			return {
				"--dsw-font-markdown-base": `400 ${SIZE}/${LINE} ${f}`,
				"--dsw-font-markdown-base-strong": `600 ${SIZE}/${LINE} ${f}`,
				"--dsw-font-markdown-base-italic": `italic 400 ${SIZE}/${LINE} ${f}`,
				"--dsw-font-markdown-base-strong-italic": `italic 600 ${SIZE}/${LINE} ${f}`,
				"--dsw-font-markdown-h1": `700 calc(21px + ${DELTA})/calc(30px + ${DELTA}) ${f}`,
				"--dsw-font-markdown-h2": `700 calc(19px + ${DELTA})/calc(28px + ${DELTA}) ${f}`,
				"--dsw-font-markdown-h3": `700 calc(18px + ${DELTA})/calc(26px + ${DELTA}) ${f}`,
				"--dsw-font-markdown-h4": `600 ${SIZE}/calc(24px + ${DELTA}) ${f}`,
				"--dsw-font-markdown-table": `400 ${SIZE_2}/calc(22px + ${DELTA_2}) ${f}`,
				"--dsw-font-markdown-table-head": `500 ${SIZE_2}/calc(22px + ${DELTA_2}) ${f}`
			};
		}
		/**
		* Code tokens, only written for monospace presets — a prose stack must never
		* drag the code family with it (the product keeps `--ds-font-family-code`).
		* @param family - the monospace stack to substitute.
		* @returns token name → value.
		*/
		function codeTokens(family) {
			return {
				"--dsw-font-markdown-code": `400 12px/19px ${family}`,
				"--dsw-font-markdown-code-block": `400 11px/19px ${family}`,
				"--dsw-font-markdown-code-block-small": `400 11px/16px ${family}`,
				"--dsw-font-markdown-code-font-family": family
			};
		}
		/** Only roll back a property while the value we wrote still owns it. */
		let appliedFontProps = [];
		let appliedFont;
		function setFontToken(el, name, text) {
			const previous = el.style.getPropertyValue(name);
			const priority = el.style.getPropertyPriority(name);
			if (previous === text) return;
			el.style.setProperty(name, text);
			appliedFontProps.push({
				el,
				name,
				previous,
				priority,
				value: el.style.getPropertyValue(name)
			});
		}
		/**
		* Family channels the whole-UI scope owns, in write order.
		*
		* Both names are written: the product's role variable is what the theme's own
		* `--dsw-font-family` declaration resolves, and the resolved token is what every
		* component actually consumes. Publishing only the role variable would leave the
		* outcome dependent on which of the two bodies held the winning declaration;
		* publishing only the token would leave `var(--dsh-font-family-text)` readers on
		* the product's stack.
		* @param mono - whether the preset is a monospace stack.
		* @returns the custom property names.
		*/
		function uiFamilyTokens(mono) {
			const text = ["--dsh-font-family-text", "--dsw-font-family"];
			return mono ? [
				...text,
				"--dsh-font-family-code",
				"--ds-font-family-code"
			] : text;
		}
		/** Respect pre-existing inline theme overrides and changes made while enabled. */
		function clearFontProps() {
			for (const { el, name, previous, priority, value } of appliedFontProps) {
				if (el.style.getPropertyValue(name) !== value || el.style.getPropertyPriority(name)) continue;
				if (previous) el.style.setProperty(name, previous, priority);
				else el.style.removeProperty(name);
			}
			appliedFontProps = [];
			appliedFont = void 0;
		}
		/**
		* Apply the chosen font stack.
		* @param state - current enhancer state.
		*/
		function applyFont(state) {
			if (appliedFont?.fontId === state.fontId && appliedFont.fontScope === state.fontScope && appliedFontProps[0]?.el === document.body) return;
			clearFontProps();
			const preset = presetStack(state.fontId);
			if (preset === null) return;
			const body = document.body;
			if (body === null) return;
			appliedFont = {
				fontId: state.fontId,
				fontScope: state.fontScope
			};
			if (state.fontScope === "ui") for (const name of uiFamilyTokens(preset.mono)) setFontToken(body, name, preset.stack);
			const tokens = {
				...proseTokens(preset.stack),
				...preset.mono ? codeTokens(preset.stack) : {}
			};
			for (const [name, value] of Object.entries(tokens)) setFontToken(body, name, value);
		}
		//#endregion
		//#region src/client/harness/chrome/instant-track.ts
		/**
		* Right-panel toggle: the track lands in one frame, the conversation glides, and
		* the panel slides over the space it took.
		*
		* WHAT THE MOTION IS
		*
		* The frame's grid track is snapped to its final value in the click's own task
		* (`data-enhc-instant` + finishing the 1ms transition that publishes the beat
		* dsh-widgets' rail yield reads), the conversation's CONTENT BOX is squeezed by a
		* CSS transition on the same 300ms curve (`beginPinch`), and the right-hand
		* occupant rides the product's own slide — or the keyframe this module's
		* stylesheet adds for the OPEN direction (`data-enhc-opening`).
		*
		* The pinch is three writes and one variable:
		*
		*   1. at the click, before the product writes the track, the conversation
		*      viewport (`_scrollBody`) is pinned to its CURRENT width. That width is the
		*      wider of the two resting states (the panel takes 768px out of the closed
		*      one), and pinning it is what keeps the clip from shrinking under the
		*      transcript in the commit frame;
		*   2. in the commit's own task the pin is released long enough to READ the
		*      product's target geometry, then re-applied at the wider of the two widths
		*      with `padding-right` set to the value that reproduces the pre-toggle
		*      content box;
		*   3. `padding-right` is eased to the value that reproduces the post-toggle
		*      content box. Both things the conversation is laid out against — the
		*      column's `margin: 0 auto` centring and its responsive `max-width` — follow
		*      continuously instead of stepping, and the clip's border box never moves;
		*   4. `--dsh-chat-user-width`, the product's own measure for the column (written
		*      inline on the conversation wrapper in the same commit that writes the
		*      track), is registered as an animatable `<length>` and carries the same
		*      300ms curve, so `max-width` interpolates on that clock too;
		*   5. when the padding transition ends, the pin, the padding and the owner's
		*      transition are dropped in ONE task, and the content box does not move.
		*
		* WHY THE CLIP IS PINNED, AND WHY PADDING IS THE CHANNEL
		*
		* The conversation is not one box: the transcript column and the composer capsule
		* both live inside `_scrollBody`, the scroll container, and its padding box is
		* the clip (measured: 1425px wide closed, 657px open, a 5px scrollbar, and the
		* panel's column — 768px of it — is taken out of it in the SAME commit that
		* writes the track). A cover that only moved a box was therefore painted outside
		* the new clip from its very first frame: measured on a 1707x1067 window, 588px
		* of transcript at its old 466px left edge ran 117px past the 937px clip and the
		* panel's surface covered that strip — the report "the area appears pressed
		* against the sidebar and only then translates". Holding the clip is what removes
		* that, and it is also what makes padding a legal channel: with the border box
		* pinned, `padding-right` IS the distance from the content box's right edge to
		* the clip's edge, so a transition on it is the squeeze itself.
		*
		* WHY A TRANSITION AND NOT A PER-FRAME CARRY
		*
		* The previous answer, retained below uncalled as the rollback path (`startFlip`,
		* `startWidthCarry`, `MOTION_ENABLED = false`), carried each payload box by left
		* + width inside the pinned clip. It is geometrically exact, but the transcript
		* re-wraps on every frame of the ease and every frame needs a JavaScript
		* measurement: measured 5-6 painted positions per 300ms toggle on a long
		* conversation, and on a 2.9k-node one the animated width cost p50 7.3ms /
		* p90 53.8ms per frame (4.2 / 8.2 idle-adjacent), ~4x that on the long threads
		* this product is used for. The pinch does the same "hold the clip, move the
		* content box" with one property change the browser interpolates itself:
		* measured 6+ intermediate widths per toggle, all three transitions starting in
		* the same millisecond, and no JavaScript on the animation frames.
		*
		* The header is the one host carried by WIDTH instead, because its LEFT edge is
		* pinned to the left column and only its right edge travels; its content (the
		* tabs, the badge pool, the right-hand buttons) is small enough that the reflow
		* per frame is cheap, and the alternative — a positional offset — cannot widen a
		* title column.
		*
		* WHY THE SNAP EXISTS (unchanged)
		*
		* `harness/frame-column-transition.module.css` keeps the AppFrame's
		* `grid-template-columns` transition permanently, because DSH 0.2.0 gates it
		* behind `[data-animating]` and sets that attribute on the same commit that
		* writes the new track — so the transition never starts. That permanent tween is
		* right for the LEFT panel, whose track change costs one relayout. It is wrong
		* for the RIGHT panel, because opening/closing it rewrites a LAYOUT property
		* across the whole frame:
		*
		*   measured (1707x1067, one right-panel toggle, long conversation loaded)
		*     - the center track eases 1427px -> 659px, and every frame of the 300ms
		*       window re-lays out the entire frame (scrollHeight 10857 -> 10905 ->
		*       10929 -> stable);
		*     - the product's own ResizeObserver wakes per frame: 27 callbacks against
		*       10 for the equivalent left-panel toggle (3.7x);
		*     - main-thread exclusive time in that window goes to UpdateLayoutTree
		*       (506.8ms of a 987.0ms busy window; Layerize 210.3ms, Paint 71.3ms),
		*       i.e. the thread is re-styling and re-laying out, not painting — while
		*       the compositor thread spends 0.6ms and the GPU thread 0ms;
		*     - sampled at frame granularity the whole 226ms ease produced 3 frames
		*       (~13fps inside the window, 70-80fps outside it).
		*
		* The track is snapped by setting `data-enhc-instant` on `<html>` in a
		* CAPTURE-phase listener, i.e. before the product's own handler writes the new
		* track — a bubble-phase or observer-based gate is too late, because the
		* before-change style is already the after-change one by then. It is an
		* attribute rather than a class because the theme observer on `<html>`'s
		* `class` would rebuild the material layer on each write (measured 6.74ms); see
		* `INSTANT_ATTR`.
		*
		* WHY THE GATE IS FINISHED, NOT SKIPPED
		*
		* `0.001s` is deliberate (a transition is what publishes the `transitionrun`
		* beat dsh-widgets' rail yield reads, and `0s` — i.e. no transition at all —
		* costs that beat), but a NON-ZERO duration also means the computed value is
		* still the OLD one for the whole rendering step that starts the transition:
		* measured in isolation, `transition: width 0.001s` reads 700px in the step that
		* writes 200px and 200px only in the next one. So the step whose paint should
		* hold the new layout does not lay the new track out at all — while the
		* product's panel slide needs no layout and starts in that very step.
		*
		* Finishing the gate's transitions in the microtask that follows the product's
		* own track write settles the value inside that same task, so the layout, the
		* product's own ResizeObserver, the carry and the slide all land in ONE
		* rendering step. The transition still runs and still dispatches
		* `transitionrun`/`transitionstart`/`transitionend`, which is the whole point of
		* keeping it (`finish()` in a `MutationObserver` callback on the writing task
		* reads the new value in that task and still emits run/start/end — verified in
		* isolation before this was written).
		*
		* WHY THE OPEN DIRECTION NEEDS A SLIDE OF ITS OWN
		*
		* The product's occupant owns two rules (module `OUqwTW`):
		*
		*   [data-dockkit-host=dock]                            { transform: translateX(var(--dsh-sidebar-width));
		*                                                         visibility: hidden;
		*                                                         transition: transform .3s, visibility 0s linear .3s }
		*   [data-sidebar-right-open] [data-dockkit-host=dock]  { transform: none; visibility: visible;
		*                                                         transition: transform .3s }
		*
		* so the slide is written for BOTH directions — but it only ever RUNS on the
		* close. `SidebarPanel` renders `DockLayout` while expanded, i.e. React mounts
		* the dock IN THE SAME COMMIT that sets `data-sidebar-right-open`; a newly
		* created element has no before-change style, so no transition starts and the
		* dock is inserted directly at its resting rect. `frame-column-transition.module.css`
		* restores the missing half as a keyframe slide (`anim_enhc-panel-glide-in`),
		* which needs no before-change style.
		*
		* WHY THE PANEL'S SURFACE IS NO LONGER PAINTED
		*
		* An earlier build filled the strip the dock had not covered yet with the panel's
		* own surface (read from the dock's first painted child), because the
		* conversation had already shrunk away and the strip showed the frame's
		* background — a grey block that appeared first and was then covered. With the
		* clip held the strip is painted with the CONVERSATION, which is what belongs
		* there while the panel is still arriving, so that fill would now hide the very
		* motion this module is for. Nothing else needed it: the dock covers the strip
		* by the end of the slide.
		*
		* Layer: harness/chrome (DOM behaviour aimed at the DSH shell's own chrome).
		* Seams: `<html>` root classes the harness stylesheet keys on, the product's own
		* `data-sidebar-right-*` toggle attributes, `data-conversation-scroll`, and the
		* hashed module classes the conversation is built from (`_frame`, `_scrollBody`,
		* `_column`, plus the composer bar and header slots the product publishes). No
		* private class names are invented; every hashed one is a suffix match.
		*
		* Everything here is behaviour, not policy: whether any of it runs is decided by
		* the `enhc-panel-glide` root class, which `core/apply.ts` flips from the
		* Settings switch. The CSS gate is written against both
		* (`html.enhc-panel-glide[data-enhc-instant]`), so with the setting off this
		* module is inert twice over.
		*/
		/** Root class `core/apply.ts` keeps while the user has the option enabled. */
		const PANEL_GLIDE_CLASS = "enhc-panel-glide";
		/**
		* Root ATTRIBUTE that collapses the frame's track tween to one frame.
		*
		* An attribute rather than a class, and that is a measured cost decision, not
		* style. `core/harmony/runtime.ts:87-89` keeps a `MutationObserver` on
		* `<html>`'s `class` (a theme may flip by class) whose callback is
		* `refreshMaterial()`, i.e. a `getComputedStyle(document.body)` plus several
		* property reads and writes — and a forced style recalc is exactly what this
		* module exists to avoid. Measured on the live page (`.tmp-h4cost.cjs`, 20
		* add/remove cycles of a class vs 20 `setAttribute` calls on `<html>`,
		* back-to-back in one task): **6.74ms mean / 9.6ms max per class mutation**
		* against **0.02ms mean** per attribute mutation, ~270ms vs 0.4ms over the
		* sample. Both calls here happen in the CAPTURE-phase click handler, i.e.
		* BEFORE the product writes the new track, so that ~6.7ms used to sit directly
		* in the pre-commit critical path of every toggle — twice, once on the way in
		* and once on the way out. The observer's filter does not list the attribute,
		* so these writes wake nothing.
		*/
		const INSTANT_ATTR = "data-enhc-instant";
		/**
		* Root ATTRIBUTE that marks an OPENING toggle, for the duration of the snap.
		*
		* The product mounts its occupant in the commit that opens the panel, so the
		* dock's own slide never starts (see the header). This attribute is what the
		* stylesheet's keyframe slide is gated on, and it is tracked separately from the
		* instant gate so the slide can never be applied to a CLOSE, where the occupant
		* is already animating on the product's own transition.
		*/
		const OPENING_ATTR = "data-enhc-opening";
		/**
		* When the release FIRST runs, counted from the click — and not a lifetime.
		*
		* It has to be late enough that the product's commit has landed (the frame's
		* track write is measured 30-50ms after the click, but on a starved thread the
		* whole commit has run as late as ~178ms) and early enough that the snap's
		* `transition-duration: 0.001s` is off the frame and the viewport well before
		* their next legitimate transition. If the panel's slide is still moving at this
		* point the release defers (see `release`), so this value does not truncate it.
		*/
		const HOLD_MS = 420;
		/**
		* The pinch's clock and curve: the product's own slow motion.
		*
		* The same 300ms / `--ds-ease-in-out` the track snap replaces and the dock slides
		* on, so the panel, the clip and the measure never disagree about when the motion
		* is over.
		*/
		const PINCH_MS = 300;
		const PINCH_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";
		/**
		* How long the pinch waits for the product's track write before it restores.
		*
		* The commit lands 30-50ms after the click normally, as late as ~178ms on a
		* starved thread. A commit that never comes (a refused toggle — no room for the
		* panel, a fullscreen presentation) must not leave the clip pinned for the life
		* of the page, so this is the pin's own deadline.
		*/
		const PINCH_COMMIT_MAX_WAIT_MS = 500;
		/** Root class `frame-track.ts` holds while the window is being resized. */
		const RESIZE_CLASS$1 = "enhc-window-resizing";
		/**
		* Frame attributes that mean "the product asked for a plain cut".
		*
		* `data-rightbar-instant` is the product's own no-animation marker,
		* `data-rightbar-fullscreen` is a presentation (the panel takes the whole stage,
		* there is no squeeze), and `data-dragging` is an in-progress track drag, whose
		* geometry the product is rewriting on every pointermove.
		*/
		const NO_MOTION_ATTRIBUTES = [
			"data-rightbar-instant",
			"data-rightbar-fullscreen",
			"data-dragging"
		];
		/** The product's right-panel toggle and its collapsed-state affordance. */
		const TOGGLE_SELECTOR = "[data-sidebar-right-toggle],[data-sidebar-right-expand]";
		/** AppFrame's grid, which carries the collapsed marker and the inline track. */
		const FRAME_SELECTOR = "[class$=\"_frame\"]";
		/**
		* The conversation viewport — the scroll container whose padding box IS the clip.
		*
		* Measured on 1707x1067: 1427px wide closed, 659px open, 5px of that a scrollbar,
		* and both the transcript column and the composer capsule are descendants of it.
		* Every carry in this module is legal only because this box is pinned back to its
		* wider state for the length of the ease — see `startFlip`.
		*/
		const SCROLL_SELECTOR$1 = "[class$=\"_scrollBody\"]";
		/**
		* The conversation's scroll body, selected by the attribute the PRODUCT
		* publishes (`data-conversation-scroll`).
		*
		* The same element as `_scrollBody` in practice, but read through the stable,
		* self-published seam for the reservation hold below: that is the channel every
		* right-side occupant writes on, and naming the attribute avoids hash-coupling.
		*/
		const RESERVATION_SELECTOR = "[data-conversation-scroll]";
		/**
		* The product's right-hand occupant — the element that carries the slide.
		*
		* The same node as `[class*="_tabCell"]`; selected by the dockkit host marker,
		* which the product publishes itself rather than hashing.
		*/
		const DOCK_SELECTOR = "[data-sidebar-right-panel] [data-dockkit-host=\"dock\"]";
		/**
		* Name of the OPEN slide this module adds through `OPENING_ATTR` (stylesheet).
		*
		* Named here because the release below has to ask the element whether the
		* animation it started is still on screen.
		*/
		const OPENING_ANIMATION = "enhc-panel-glide-in";
		/**
		* How long before the gate's release gives up waiting for motion to finish.
		*
		* Added to `HOLD_MS` to get the deadline. The slide cannot start until the
		* product's own commit mounts the dock, measured at ~180-265ms after the click
		* on a loaded thread — so a deadline counted from the click truncates it.
		* Measured before this wait existed: `animationcancel` at `currentTime
		* 254.7/300` (84.9%) and the dock snapping from `translateX(10.35px)` straight
		* to `none`. The longest honest wait is the latest start seen (265ms) plus the
		* 300ms the slide then runs, so 400ms of margin keeps the whole deferral inside
		* 820ms of the click.
		*/
		const RELEASE_MAX_WAIT_MS = 400;
		/**
		* How often the deferred release re-asks whether the slide is still running.
		*
		* A poll and not an event: the slide is started by a selector this module cannot
		* verify up front. One frame, because this is the only cost of the wait.
		*/
		const RELEASE_POLL_MS = 16;
		/**
		* A transition this short is the gate's own; the product's are 200-300ms.
		*
		* The gate's duration is `0.001s` (see the stylesheet), so anything under a
		* frame is the snap and nothing else.
		*/
		const SETTLE_MAX_MS = 2;
		/**
		* How long after a conversation switch a track transition still counts as part of it.
		*
		* The switch's own state writes land in the commit that mounts the new view; 400ms
		* covers a slow commit (measured ~150ms) with room for the remount's follow-up
		* renders, and is short enough that a left-sidebar toggle a moment later keeps its
		* own ease.
		*/
		const SWITCH_WINDOW_MS = 400;
		/** Transcript column — `xz4KEq_column`; a transform-safe carry host. */
		const PROSE_SELECTOR = "[class$=\"_column\"]";
		/**
		* The element that paints the input capsule inside the composer bar.
		*
		* Carried by `left`, never by `transform`: its subtree contains
		* `[data-slot=conversation.input.overlay]` -> `.dsx-stats-drawer` ->
		* `.dsx-stats-drawer-zoom` -> `.dsx-stats-rail`, three `position: fixed` nodes,
		* so a transform on this host rewrites their containing block and drags the rail
		* into the viewport (measured: rail 1247 -> 553, and an inverse transform on the
		* rail does not repair it — 1247 -> 412). `left` is a layout property, so it does
		* not create a containing block and the fixed subtree stays put (measured: rail
		* drift 0.0 at 60/150/240ms).
		*/
		const COMPOSER_SELECTOR = "[data-slot=\"conversation.composer.bar\"] [class*=\"_card\"]";
		/**
		* The conversation header, whose right edge rides the same track change.
		*
		* Its left edge is pinned to the left column and its right edge is the panel's,
		* so it is the one host carried by WIDTH rather than by position; the pair of
		* selectors is the same pair the header stylesheet anchors on, so the two halves
		* cannot drift apart. Anchored on the slot the product guarantees, never on a
		* hashed module class.
		*/
		const HEADER_SELECTOR = "[data-slot='conversation.header'] > header:has([class$='_titleCluster'] > [class$='_tabs']), [data-slot='conversation.session.header'] > header";
		/**
		* The hosts carried by POSITION through one toggle, and how each is offset.
		*
		* `property` is a promise about the host, not a preference: the composer capsule
		* cannot take a transform (see `COMPOSER_SELECTOR`), and the column has no
		* `position: fixed` descendant to protect (measured 0 of 10878 in the corpus) so
		* the compositor path is free there.
		*/
		const CARRY_HOSTS = [{
			selector: PROSE_SELECTOR,
			property: "transform"
		}, {
			selector: COMPOSER_SELECTOR,
			property: "left"
		}];
		/**
		* Read an element's painted left edge and width, or null when it is gone.
		*
		* @param el - candidate element.
		* @returns the border box in viewport space, or null.
		*/
		function boxOf(el) {
			if (el === null || !el.isConnected) return null;
			const r = el.getBoundingClientRect();
			return {
				left: r.left,
				width: r.width
			};
		}
		/**
		* Is this click opening the right panel (rather than closing it)?
		*
		* Read from the product's own collapsed marker on the frame. Both markers are
		* checked because the attribute is written by the same commit as the track and
		* the inline track is the more primitive of the two: on a narrow window the
		* attribute can also mean "no room for the panel", which is still a state the
		* slide must not be added to.
		*
		* @returns true when the panel is collapsed right now, i.e. this click opens.
		*/
		function openingFrom(frame) {
			if (frame === null) return false;
			const track = frame.style.gridTemplateColumns;
			if (track !== "") return /minmax\(\s*[^,]+,\s*0px\s*\)\s*$/.test(track);
			return frame.hasAttribute("data-rightbar-collapsed");
		}
		/**
		* Has the settle failure been reported this session? See `settleTransitions`.
		*/
		let settleFailureReported = false;
		/**
		* Has a failure to READ the gate's transitions been reported this session?
		*
		* Same reasoning as `settleFailureReported`, for the other silent path: a
		* `getAnimations()` that throws leaves the 1ms transition to settle on its own
		* — a one-frame desync — and without a line in the console the only symptom is
		* the layout arriving a frame late again, with nothing to explain it.
		*/
		let settleReadFailureReported = false;
		/**
		* Settle the gate's own ~0ms transitions, in the task that started them.
		*
		* The gate is `transition-duration: 0.001s !important` on the frame and the
		* conversation viewport (see the stylesheet): non-zero on purpose, because the
		* `transitionrun` it publishes is the beat dsh-widgets' rail yield reads, and
		* because a transition that is not created at all cannot be finished either.
		* What a non-zero duration costs is that the computed value stays the OLD one
		* for the whole rendering step that starts it, so the first frame after the
		* click does not lay the new track out.
		*
		* `finish()` moves the transition to its end without cancelling it, so
		* `transitionrun`/`transitionstart`/`transitionend` are all still dispatched
		* (measured: identical event list with and without the call) while the computed
		* value becomes the new one inside THIS task. The layout, the product's own
		* ResizeObserver, the carry and the panel's slide then land on one frame instead
		* of two.
		*
		* @param hosts - the two elements the gate collapses.
		* @returns how many transitions were settled (0 when the product has not
		*   written its track yet, e.g. because the commit was deferred).
		*/
		function settleTransitions(hosts) {
			let settled = 0;
			for (const host of hosts) {
				if (host === null || !host.isConnected) continue;
				let list;
				try {
					list = host.getAnimations();
				} catch (error) {
					if (!settleReadFailureReported) {
						settleReadFailureReported = true;
						console.info("[dsh-ui-harmonizer] the panel-glide gate could not be read:", error);
					}
					continue;
				}
				for (const animation of list) {
					if (!(animation instanceof CSSTransition)) continue;
					if (animation.playState !== "running") continue;
					const timing = animation.effect === null ? null : animation.effect.getTiming();
					const duration = timing === null ? null : timing.duration;
					if (typeof duration !== "number" || duration > SETTLE_MAX_MS) continue;
					try {
						animation.finish();
						settled += 1;
					} catch (error) {
						if (!settleFailureReported) {
							settleFailureReported = true;
							console.info("[dsh-ui-harmonizer] the panel-glide gate could not be settled:", error);
						}
					}
				}
			}
			return settled;
		}
		/**
		* Read the reservation the right-side occupants currently hold on the
		* conversation.
		*
		* `padding-right` is the ONE channel every right-side occupant writes on:
		* dsh-widgets pads the scroll body with the rail's claim, and dsh-pinned-summary
		* pads it `!important` with the sum (rail claim or card width). Reading the
		* computed value therefore answers "is anything reserving space right now?"
		* without naming either plugin's variable.
		*
		* @param el - the conversation scroll body, or null before it is mounted.
		* @returns the reserved width in px, 0 when nothing is reserved.
		*/
		function readReservation(el) {
			if (el === null) return 0;
			const value = Number.parseFloat(getComputedStyle(el).paddingRight);
			return Number.isFinite(value) && value > .5 ? value : 0;
		}
		/**
		* Read one inline declaration.
		*
		* @param el - element to read.
		* @param property - camel or dashed property name, as `CSSStyleDeclaration` takes it.
		* @returns value and priority; `{ value: '', priority: '' }` when unset.
		*/
		function readInline(el, property) {
			return {
				value: el.style.getPropertyValue(property),
				priority: el.style.getPropertyPriority(property)
			};
		}
		/**
		* Put one inline declaration back.
		*
		* @param el - element the declaration belongs to.
		* @param property - property name.
		* @param saved - the declaration read before this module wrote over it.
		*/
		function restoreInline(el, property, saved) {
			if (saved.value === "") {
				el.style.removeProperty(property);
				return;
			}
			el.style.setProperty(property, saved.value, saved.priority);
		}
		/**
		* The computed `padding-right` of the conversation viewport, in px.
		*
		* Read from the computed style rather than the inline one on purpose: the value
		* that matters is the owners' published reservation, and it may live in a
		* stylesheet rule or be written inline by dsh-widgets/dsh-pinned-summary.
		*
		* @param el - the conversation scroll body.
		* @returns the value in px, 0 when it does not parse.
		*/
		function readPadRight(el) {
			const value = Number.parseFloat(getComputedStyle(el).paddingRight);
			return Number.isFinite(value) ? value : 0;
		}
		const pinchWrites = /* @__PURE__ */ new Set();
		/**
		* Put back every declaration a pinch still owns and forget it.
		*
		* "Still owns" is membership in `wrote`: a value this module wrote is ours to
		* remove, a value an owner wrote after us is not. Called by `stop` and, as a
		* belt, by `endToggle` after `stop` — a declaration whose pinch object is gone
		* can otherwise outlive the toggle.
		*/
		function releasePinchWrites() {
			for (const entry of pinchWrites) {
				const value = entry.el.style.getPropertyValue(entry.property);
				const priority = entry.el.style.getPropertyPriority(entry.property);
				if (!(entry.wrote.has(value) || value === "" && entry.last === "")) continue;
				if (value !== "" && priority !== "important") continue;
				restoreInline(entry.el, entry.property, entry.saved);
				pinchWrites.delete(entry);
			}
		}
		/**
		* The slide: pin the clip wide, land both payload boxes on their FINAL width in
		* the commit frame, and move them by `transform` only.
		*
		* This replaces the pinch above (kept unreachable as the rollback path) because
		* the pinch resized the content box every frame: on a long conversation that is a
		* full relayout per painted frame (measured 60-150ms per step, 9 geometry states
		* per open, 3 LoAFs of ~100ms). A compositor `transform` costs no layout: the
		* prototype measured 20 distinct left edges per 300ms toggle, payload width
		* constant, LoAFs only on the commit itself.
		*
		* The trade is stated, not hidden: the payload WIDTH changes once, in the commit
		* frame (one reflow, unavoidable — the product writes the new
		* `--dsh-chat-user-width` there), and the box is then SLID into place at that
		* final width. The clip stays pinned at the wider of the two viewport widths for
		* the whole slide, so nothing is painted clipped.
		*
		* Geometry: the end state is the product's own resting box. On an OPEN the commit
		* frame is exact. On a CLOSE the product publishes `--dsh-chat-user-width` later
		* than one frame (measured: 640/670 in and after the commit frame vs 616/748
		* resting), so the target comes from the per-state cache (`resolveResting`); a
		* state with no cache yet can lose up to one frame of accuracy and is documented
		* as such.
		*/
		function beginSlide(scroll, frame, hosts, resolveResting) {
			const beforeWidth = scroll.offsetWidth;
			const beforePadding = readPadRight(scroll);
			const writes = [];
			const write = (el, property, value) => {
				let entry = writes.find((item) => item.el === el && item.property === property);
				if (entry === void 0) {
					entry = {
						el,
						property,
						saved: readInline(el, property),
						last: value,
						wrote: /* @__PURE__ */ new Set([value])
					};
					writes.push(entry);
					pinchWrites.add(entry);
				} else {
					entry.last = value;
					entry.wrote.add(value);
				}
				el.style.setProperty(property, value, "important");
			};
			const clear = (el, property) => {
				el.style.removeProperty(property);
				const entry = writes.find((item) => item.el === el && item.property === property);
				if (entry !== void 0) entry.last = "";
			};
			let state = "held";
			let endTimer = 0;
			let commitTimer = 0;
			let trackObserver = null;
			let onEnd = null;
			const stop = () => {
				if (state === "done") return;
				state = "done";
				window.clearTimeout(endTimer);
				window.clearTimeout(commitTimer);
				if (trackObserver !== null) {
					trackObserver.disconnect();
					trackObserver = null;
				}
				if (onEnd !== null) {
					scroll.removeEventListener("transitionend", onEnd);
					const first = hosts[0]?.el;
					if (first !== void 0 && first !== null) first.removeEventListener("transitionend", onEnd);
					onEnd = null;
				}
				releasePinchWrites();
				writes.length = 0;
			};
			/** Drop every property `slideOne` may have written on one host. */
			const resetHost = (el) => {
				for (const property of [
					"transition",
					"width",
					"max-width",
					"margin-left",
					"margin-right",
					"transform"
				]) if (writes.find((item) => item.el === el && item.property === property) !== void 0) clear(el, property);
			};
			/**
			* Land one payload box on its final width and slide it into place.
			*
			* @returns false when the box could not be measured, or when it is already
			*   where it belongs.
			*/
			const slideOne = (host, target) => {
				const el = document.querySelector(host.selector) ?? host.el;
				if (el === null || !el.isConnected) return false;
				write(el, "transition", "none");
				write(el, "width", `${target === null ? host.before.width : target.width}px`);
				write(el, "max-width", "none");
				write(el, "margin-left", "auto");
				write(el, "margin-right", "auto");
				clear(el, "transform");
				el.offsetWidth;
				const base = el.getBoundingClientRect().left;
				const startTx = host.before.left - base;
				const endTx = (target === null ? host.before.left : target.left) - base;
				if (Math.abs(endTx - startTx) < .5) {
					document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";zero:" + Math.round(startTx) + "," + Math.round(endTx) + ",b" + Math.round(base) + ",w" + Math.round(host.before.left) + ",t" + Math.round(target === null ? -9999 : target.left));
					resetHost(el);
					return false;
				}
				write(el, "transform", `translateX(${startTx}px)`);
				el.offsetWidth;
				write(el, "transition", `transform ${PINCH_MS}ms ${PINCH_EASING}`);
				write(el, "transform", `translateX(${endTx}px)`);
				return true;
			};
			const run = (targets, targetScrollWidth, targetPadding) => {
				const clip = Math.max(beforeWidth, targetScrollWidth);
				write(scroll, "box-sizing", "border-box");
				write(scroll, "width", `${clip}px`);
				write(scroll, "padding-right", `${targetPadding}px`);
				scroll.offsetWidth;
				let moving = 0;
				hosts.forEach((host, index) => {
					if (slideOne(host, targets[index] ?? null)) moving += 1;
				});
				document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";" + ("run:" + moving + "/" + hosts.length));
				if (moving === 0) {
					stop();
					return;
				}
				const firstEl = (hosts[0] === void 0 ? null : document.querySelector(hosts[0].selector) ?? hosts[0].el) ?? null;
				onEnd = (event) => {
					if (event.target !== firstEl || event.propertyName !== "transform") return;
					stop();
				};
				if (firstEl !== null) firstEl.addEventListener("transitionend", onEnd);
				endTimer = window.setTimeout(stop, 550);
				if (frame !== null) {
					const track = frame.style.gridTemplateColumns;
					trackObserver = new MutationObserver(() => {
						if (frame.style.gridTemplateColumns === track) return;
						stop();
					});
					trackObserver.observe(frame, {
						attributes: true,
						attributeFilter: ["style"]
					});
				}
			};
			const start = () => {
				if (state !== "held") return;
				if (!scroll.isConnected) {
					stop();
					return;
				}
				state = "running";
				window.clearTimeout(commitTimer);
				document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";start");
				clear(scroll, "box-sizing");
				clear(scroll, "width");
				clear(scroll, "padding-right");
				write(scroll, "transition", "none");
				scroll.offsetWidth;
				const targetScrollWidth = scroll.offsetWidth;
				const targetPadding = readPadRight(scroll);
				/**
				* Read the payload boxes in the product's OWN (unpinned) layout.
				*
				* This order is load-bearing: with the clip pinned wide the column is capped
				* by its \`max-width\` alone (measured 640px), while at rest the same column is
				* 588px because its content box is narrower. Freezing the wide-layout width
				* would land every slide on the wrong width, so the boxes are read while the
				* pin is still lifted, and only then is the clip re-pinned for the slide.
				*/
				const readTargets = () => hosts.map((host) => {
					const box = boxOf(document.querySelector(host.selector) ?? host.el);
					return box === null ? null : {
						left: box.left,
						width: box.width
					};
				});
				const cached = resolveResting();
				document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";cached:" + (cached === null ? "no" : "yes"));
				if (cached !== null) {
					write(scroll, "box-sizing", "border-box");
					write(scroll, "width", `${Math.max(beforeWidth, targetScrollWidth)}px`);
					write(scroll, "padding-right", `${targetPadding}px`);
					scroll.offsetWidth;
					run(cached, targetScrollWidth, targetPadding);
					return;
				}
				let attempts = 0;
				const attempt = () => {
					if (state !== "running") return;
					clear(scroll, "box-sizing");
					clear(scroll, "width");
					clear(scroll, "padding-right");
					write(scroll, "transition", "none");
					scroll.offsetWidth;
					const targets = readTargets();
					let moved = false;
					targets.forEach((target, index) => {
						const before = hosts[index]?.before;
						if (before === void 0 || target === null) return;
						if (Math.abs(target.left - before.left) > .5 || Math.abs(target.width - before.width) > .5) moved = true;
					});
					attempts += 1;
					if (!moved && attempts < 6) {
						window.requestAnimationFrame(attempt);
						return;
					}
					write(scroll, "box-sizing", "border-box");
					write(scroll, "width", `${Math.max(beforeWidth, targetScrollWidth)}px`);
					write(scroll, "padding-right", `${targetPadding}px`);
					scroll.offsetWidth;
					run(targets, targetScrollWidth, targetPadding);
				};
				attempt();
			};
			write(scroll, "transition", "none");
			write(scroll, "box-sizing", "border-box");
			write(scroll, "width", `${beforeWidth}px`);
			write(scroll, "padding-right", `${beforePadding}px`);
			scroll.offsetWidth;
			commitTimer = window.setTimeout(stop, PINCH_COMMIT_MAX_WAIT_MS);
			return {
				start,
				stop,
				busy: () => state !== "done"
			};
		}
		/**
		* Mount the right-panel motion. Returns the disposer `ctx.effect` wants; the
		* listener, the pending timer, the snap class, the carry and the reservation
		* hold all go away with it.
		*/
		function mountInstantTrack() {
			const root = document.documentElement;
			let holdTimer = 0;
			/**
			* Settles the gate's ~0ms transitions in the very task that starts them.
			*
			* Armed in the click and disarmed with the snap class, so the two hosts it
			* watches are only observed during the toggle window.
			*/
			let settleMo = null;
			/**
			* Token identifying the newest toggle.
			*
			* `holdTimer` is a single slot, so a click overwrites the previous click's
			* pending release and can no longer cancel it. Every callback therefore
			* carries the token it was born with and bails once a newer click has made it
			* stale.
			*/
			let generation = 0;
			/**
			* The carry the newest toggle started, so the next one can cancel it.
			*
			* A carry writes inline widths, a clip width and a transform/left; one left
			* behind by a toggle that was interrupted would keep the conversation offset
			* for the life of the page, so every path that ends a toggle stops it.
			*/
			let carries = [];
			/**
			* The content-box pinch the newest toggle started, so every teardown path can
			* stop it.
			*
			* It is kept after it has finished (`busy()` turns false) so `release` can ask
			* whether the squeeze is still moving and so a later cleanup cannot miss it;
			* only a new click, `endToggle` or dispose replaces it.
			*/
			let pinch = null;
			/** When the last workspace conversation switch was clicked, see . */
			let switchAt = 0;
			/** Observes track writes so a switch's grid tween can be finished before paint. */
			let switchMo = null;
			/**
			* Where each carried host came to rest, keyed by the state that produced it.
			*
			* A carry has to end exactly on the resting left edge, and on a CLOSE that
			* geometry is NOT readable from the commit frame: the product caps the
			* transcript column with a responsive `max-width` (measured 640px open, 748px
			* closed) that resolves one frame after the track widens, so the commit frame
			* still reports the open-state measure — 54px and 160px away from the truth.
			* Aiming at that number and correcting afterwards produced a visible
			* right-then-back overshoot (measured on the close: 312 -> 520 -> 466).
			*
			* The state that geometry belongs to is stamped on the frame itself (its inline
			* grid track) plus the reservation, and that pair IS readable in the commit
			* frame. So the last time each state was on screen is where its rest geometry
			* comes from: recorded on the way into a toggle (the state being left) and again
			* once a toggle has settled.
			*/
			const restingByState = /* @__PURE__ */ new Map();
			/**
			* When the release stops waiting for a slide that has not finished.
			*
			* A release that waits is only safe with a hard cap: the OPEN slide is started
			* by a selector this module cannot verify up front (a fullscreen presentation,
			* a narrow window with no room for the dock, an option flipped off mid-flight),
			* and a gate left up forever would squash the product's own 300ms transitions
			* for good.
			*/
			let releaseDeadline = 0;
			/**
			* The last non-zero reservation this page has seen, remembered for the close.
			*
			* With the panel OPEN the reservation is legitimately 0 (the grid took the
			* strip), so a close cannot read what it must return to. The value seen before
			* the panel took the track is that answer, and it is also what the owners
			* themselves restore — see `holdReservation`.
			*/
			let lastReservation = 0;
			/**
			* A temporary `padding-right` written by this module, when an owner missed the
			* toggle's own task.
			*
			* The OWNERS publish in the toggle's task by construction (dsh-pinned-summary
			* from its own `MutationObserver`, dsh-widgets from the frame's
			* `transitionrun`, which this module dispatches by finishing the gate). This
			* hold exists for the case where a third-party owner does not, and it matters
			* in BOTH directions:
			*
			*   - open:  a late owner paints the transcript collapsed while the track is
			*            already final;
			*   - close: a late owner leaves the content box at the full track width, so
			*            the transcript lands at the no-reservation centre and then JUMPS
			*            back when the reservation finally arrives (measured: ~+723ms
			*            after the click, 610 -> 570px).
			*
			* It is probed per frame (`probeHold`) so it is dropped the moment the owners
			* publish it themselves, and bounded by `HOLD_MS`.
			*
			* `previous`/`previousPriority` are the inline declaration this property had
			* BEFORE the hold. They are what `dropHold` puts back: a third-party inline
			* write made after the hold would otherwise be deleted with it (the CSSOM
			* keeps one declaration per property, so an owner writing inline replaces
			* ours, and one writing before us is replaced by ours).
			*/
			let hold = null;
			/** Bounds the hold; the carry is done well before this. */
			let holdDeadline = 0;
			/** Has the hold's give-up path already been reported this session? */
			let holdFailureReported = false;
			/**
			* Take the held `padding-right` back, if it is still ours.
			*
			* Called on every path that ends a toggle (a new click, the release, dispose)
			* so a hold can never survive into the next toggle. Removing it only reveals
			* the owner's own declaration, i.e. the value that was there before this
			* module held it.
			*/
			/**
			* The state stamp a carry's resting geometry is filed under.
			*
			* Both halves are readable in the commit frame, which is what makes a lookup
			* possible at all: the frame's inline track is written by the same commit as
			* the layout, and the reservation is the owners' own publish.
			*/
			const stateKey = () => {
				const frame = document.querySelector(FRAME_SELECTOR);
				const clip = document.querySelector(SCROLL_SELECTOR$1);
				return `${frame === null ? "" : frame.style.gridTemplateColumns}|${Math.round(readReservation(clip))}`;
			};
			/**
			* Record where the carried hosts rest in the state that is on screen NOW.
			*
			* Called on the way into a toggle and once a toggle has settled, so a state
			* that has been seen once can be aimed at exactly on every later visit.
			*/
			/**
			* Where the payload boxes rest in the state that is on screen NOW, if that
			* state has been seen before.
			*
			* This is the slide's end keyframe. An OPEN's commit frame is already exact; a
			* CLOSE's is one frame stale (the product publishes the column's measure after
			* the track write), so the cached geometry is what makes every close but the
			* first land exactly.
			*/
			const restingFor = () => {
				const cached = restingByState.get(stateKey());
				if (cached === void 0) return null;
				return cached.map((box) => box === null ? null : {
					left: box.center - box.width / 2,
					width: box.width
				});
			};
			const rememberResting = () => {
				const seen = CARRY_HOSTS.map((spec) => boxOf(document.querySelector(spec.selector)));
				if (seen.every((box) => box === null)) return;
				restingByState.set(stateKey(), seen.map((box) => box === null ? null : {
					center: box.left + box.width / 2,
					width: box.width
				}));
			};
			const dropHold = () => {
				if (hold === null) return;
				const { el, value, previous, previousPriority } = hold;
				hold = null;
				const current = el.style.getPropertyValue("padding-right");
				if (!(Math.abs(Number.parseFloat(current) - value) < .5)) return;
				if (previous === "") {
					el.style.removeProperty("padding-right");
					return;
				}
				el.style.setProperty("padding-right", previous, previousPriority);
			};
			/**
			* May this click run the content-box pinch?
			*
			* No on every state the product itself treats as a plain cut, and no while the
			* window is being dragged either: `frame-track.ts` then holds the track instant
			* (`enhc-window-resizing`), so a 300ms content squeeze would arrive after the
			* layout it belongs to and read as a separate, late motion. A missing frame is
			* not a veto: without it the pinch is still better than a hard cut, it just has
			* no second track write to watch.
			*
			* @param frame - the AppFrame, or null before it is mounted.
			* @param scroll - the conversation viewport, or null outside a conversation.
			* @returns true when the pinch may run for this click.
			*/
			const pinchEligible = (frame, scroll) => {
				if (scroll === null || !scroll.isConnected) return false;
				if (root.classList.contains(RESIZE_CLASS$1)) return false;
				const host = frame ?? document.querySelector(FRAME_SELECTOR);
				if (host === null) return true;
				for (const attribute of NO_MOTION_ATTRIBUTES) if (host.hasAttribute(attribute)) return false;
				return true;
			};
			/**
			* A window resize wins over the squeeze.
			*
			* The track is instant while the window is dragged (see `frame-track.ts`), and
			* every width the pinch computed is stale the moment the viewport changes, so
			* the pin and its transition are dropped at once. `stop` restores the content
			* box in the same task the resize is handled in.
			*/
			const onWindowResize = () => {
				if (pinch === null) return;
				pinch.stop();
				pinch = null;
			};
			/**
			* Stop every carry and drop the writes it owns.
			*
			* @param withOpening - also drop the OPEN slide (a new click owns the attr).
			*/
			const endToggle = (withOpening) => {
				for (const carry of carries) carry.stop();
				carries = [];
				if (pinch !== null) {
					pinch.stop();
					pinch = null;
				}
				releasePinchWrites();
				if (settleMo !== null) {
					settleMo.disconnect();
					settleMo = null;
				}
				dropHold();
				if (withOpening) root.removeAttribute(OPENING_ATTR);
			};
			/**
			* Is the inline `padding-right` still the declaration this module wrote?
			*
			* A third-party inline write replaces ours (the CSSOM keeps one declaration
			* per property), and that write must never be deleted by this module's
			* cleanup — see the note on `hold`.
			*
			* @param el - the conversation scroll body.
			* @param value - the value the hold wrote.
			* @returns true when the element still carries the hold's own declaration.
			*/
			const isHeld = (el, value) => el.style.getPropertyPriority("padding-right") === "important" && Math.abs(Number.parseFloat(el.style.getPropertyValue("padding-right")) - value) < .5;
			/**
			* Hold the reservation at the value the toggle is about to settle on.
			*
			* Open: 0 — the panel's track IS the reservation's owner there (the grid
			* already took the strip away), so a late owner paints the transcript
			* collapsed.
			* Close: the last non-zero value seen before the panel took the track — the
			* owners restore exactly that, and while it is missing the content box is too
			* wide, so the transcript lands away from its resting place and jumps back when
			* the reservation arrives.
			*
			* The write is inline `!important` because that is what dsh-pinned-summary
			* itself uses; a plain declaration would lose to it.
			*
			* @param opening - is this click opening the panel?
			*/
			const holdReservation = (opening) => {
				const el = document.querySelector(RESERVATION_SELECTOR);
				const frame = document.querySelector(FRAME_SELECTOR);
				if (el === null || frame !== null && (frame.hasAttribute("data-rightbar-instant") || frame.hasAttribute("data-rightbar-fullscreen"))) {
					dropHold();
					return;
				}
				const expected = opening ? 0 : lastReservation;
				if (!(expected > .5) && !opening) {
					dropHold();
					return;
				}
				if (Math.abs(readReservation(el) - expected) < .5) {
					dropHold();
					return;
				}
				hold = {
					el,
					value: expected,
					previous: el.style.getPropertyValue("padding-right"),
					previousPriority: el.style.getPropertyPriority("padding-right")
				};
				el.style.setProperty("padding-right", `${expected}px`, "important");
				holdDeadline = performance.now() + HOLD_MS;
				window.requestAnimationFrame(probeHold);
			};
			/**
			* Ask, once per frame, whether the owners have caught up (and drop the hold).
			*
			* The probe REMOVES the hold inside a rAF callback, reads the computed value,
			* and puts it back when the owners are still behind. That order is what makes
			* the probe invisible: nothing is painted between the read and the rewrite, so
			* no frame can ever show the stale reservation the hold is hiding.
			*
			* Cost, stated: while it runs this is one forced style/layout flush per frame
			* (the `getComputedStyle` read), for at most `HOLD_MS` — which is only paid on
			* the anomalous path. On this machine it has never been observed firing (the
			* owners publish in the toggle's task); `verify-panel-squeeze.cjs` reports
			* whether it did.
			*/
			const probeHold = () => {
				if (hold === null) return;
				const { el, value, previous, previousPriority } = hold;
				if (!isHeld(el, value)) {
					hold = null;
					return;
				}
				el.style.removeProperty("padding-right");
				const owned = readReservation(el);
				if (Math.abs(owned - value) < .5) {
					hold = null;
					if (previous !== "") el.style.setProperty("padding-right", previous, previousPriority);
					return;
				}
				el.style.setProperty("padding-right", `${value}px`, "important");
				if (performance.now() < holdDeadline) {
					window.requestAnimationFrame(probeHold);
					return;
				}
				dropHold();
				if (!holdFailureReported) {
					holdFailureReported = true;
					console.info(`[dsh-ui-harmonizer] the right-side reservation did not settle at ${value}px within ${HOLD_MS}ms; released the hold.`);
				}
			};
			/**
			* Is the OPEN slide still on screen (or still coming)?
			*
			* `getAnimations()` is what separates "running" from "not started yet": the
			* attribute alone cannot, because the dock it animates is mounted by the
			* product's commit ~180-265ms after the click, and an element that does not
			* exist yet has no animation to find. `null` from the query therefore means
			* "the commit has not run yet", which is a keep-waiting answer, not a
			* finished one — but only while the attribute is up, because on a CLOSE
			* there is no slide of this module's at all.
			*/
			const slideRunning = () => {
				if (!root.hasAttribute(OPENING_ATTR)) return false;
				const dock = document.querySelector(DOCK_SELECTOR);
				if (dock === null) return true;
				for (const animation of dock.getAnimations()) if (animation instanceof CSSAnimation && animation.animationName === OPENING_ANIMATION) return animation.playState === "running";
				return false;
			};
			/**
			* Drop the gate and the transient writes it owns.
			*
			* Deferred while the panel is still sliding, and that is the fix for a visible
			* truncation: `HOLD_MS` is counted from the CLICK, while the OPEN slide cannot
			* start before the product's commit mounts the dock — measured 180-265ms
			* later. Releasing on the click's clock therefore cancelled the slide at
			* `currentTime 254.7/300` (84.9%, with no `animationend` at all) and the dock
			* snapped from `translateX(10.35px)` straight to `none`.
			*
			* The INSTANT gate is NOT deferred. Its whole job is the one-frame snap of the
			* track, which is already done by the time this first runs, and leaving
			* `transition-duration: 0.001s !important` on the frame and the viewport would
			* squash any unrelated transition that happens to start in the meantime (the
			* rail's yield writes the viewport's padding). Only the OPEN slide waits.
			*/
			const release = () => {
				holdTimer = 0;
				root.removeAttribute(INSTANT_ATTR);
				if ((carries.some((carry) => carry.busy()) || pinch !== null && pinch.busy() || slideRunning()) && performance.now() < releaseDeadline) {
					holdTimer = window.setTimeout(release, RELEASE_POLL_MS);
					return;
				}
				endToggle(true);
				window.requestAnimationFrame(rememberResting);
			};
			/**
			* One toggle: snap the track, carry the payload, let the panel slide.
			* @param event - the capture-phase click.
			*/
			const onClick = (event) => {
				if (!root.classList.contains("enhc-panel-glide")) return;
				const target = event.target;
				if (!(target instanceof Element) || target.closest(TOGGLE_SELECTOR) === null) return;
				if (document.querySelector("[data-conversation-content][data-conversation-variant=\"main\"]")) return;
				const frame = document.querySelector(FRAME_SELECTOR);
				const opening = openingFrom(frame);
				/**
				* Is a reservation hold up as this click arrives?
				*
				* Read before `endToggle` drops it: a hold means the previous toggle's owners
				* never published, i.e. the anomalous path this module already handles by
				* holding `padding-right`. The pinch writes that same declaration, so it
				* stands down for this click and leaves the hold in charge — a held padding
				* and an eased padding cannot be the same declaration.
				*/
				const staleHold = hold !== null;
				/** The track as it was when the user clicked; a start requires it to differ. */
				const trackAtClick = frame === null ? null : frame.style.gridTemplateColumns;
				endToggle(false);
				generation += 1;
				const mine = generation;
				const reservation = readReservation(document.querySelector(RESERVATION_SELECTOR));
				if (reservation > .5) lastReservation = reservation;
				const scrollBody = document.querySelector(SCROLL_SELECTOR$1);
				scrollBody === null || scrollBody.getBoundingClientRect().width;
				const carryHosts = CARRY_HOSTS.map((spec, index) => {
					const el = document.querySelector(spec.selector);
					const box = boxOf(el);
					return el !== null && box !== null ? {
						el,
						selector: spec.selector,
						property: spec.property,
						before: box,
						index
					} : null;
				}).filter((h) => h !== null);
				const header = document.querySelector(HEADER_SELECTOR);
				header === null || !header.isConnected || header.getBoundingClientRect().width;
				rememberResting();
				root.setAttribute(INSTANT_ATTR, "");
				if (opening) root.setAttribute(OPENING_ATTR, "");
				else root.removeAttribute(OPENING_ATTR);
				if (holdTimer !== 0) window.clearTimeout(holdTimer);
				releaseDeadline = performance.now() + HOLD_MS + RELEASE_MAX_WAIT_MS;
				holdTimer = window.setTimeout(release, HOLD_MS);
				/**
				* The content-box pinch for THIS toggle, when the click is allowed one.
				*
				* Both halves of the pinch are written from here, but at different times: the
				* pin has to be in place in this capture task, BEFORE the product's own
				* handler rewrites the track, while the animated half runs in the commit's
				* own task — after `holdReservation`, so the reservation hold always wins the
				* shared `padding-right` declaration (see the microtask below).
				*
				* `staleHold` is a veto: a hold from an earlier edge is still holding the
				* reservation, and the pinch cannot coexist with it.
				*/
				let pinchForClick = null;
				if (!staleHold && scrollBody !== null && pinchEligible(frame, scrollBody)) try {
					pinchForClick = beginSlide(scrollBody, frame, carryHosts.map((host) => ({
						selector: host.selector,
						el: host.el,
						before: host.before
					})), restingFor);
					pinch = pinchForClick;
					document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";wire");
				} catch (error) {
					document.documentElement.setAttribute("data-om-slide", (document.documentElement.getAttribute("data-om-slide") || "") + ";error:" + String(error));
				}
				else document.documentElement.setAttribute("data-om-slide", `skip:${staleHold ? "hold" : scrollBody === null ? "noscroll" : "gate"}`);
				/**
				* The hosts whose gated transitions this module finishes.
				*
				* NOT the composer seat. It is the one host whose inline style dsh-widgets
				* writes FROM its own transition handlers (`applyRailRight`): finishing its
				* 1 ms `right` transition re-enters that plugin, which writes the seat again,
				* which the observer below reports as a new delivery — an endless settle
				* pulse. The measured freeze: closing the panel over an open widget rail left
				* the renderer pegged at one core with `settleTransitions` on the stack for
				* 7.2 s; with `enhc-panel-glide` off (this path inert) the same close
				* completes in <6 s. The seat's gate still collapses its transition to 1 ms
				* in the stylesheet, so it settles on its own next rendering step.
				*/
				const settleHosts = [frame, scrollBody];
				/**
				* How many settle pulses one toggle may run.
				*
				* A safety net, not the mechanism: each pulse is bounded, but an owner that
				* answers EVERY settle with another gated transition would otherwise keep
				* the observer alive for the life of the page. Six is above the longest
				* legitimate chain seen (track -> claim -> padding) and far below anything a
				* user could notice; after it the remaining 1 ms transitions settle
				* themselves.
				*/
				const SETTLE_ROUNDS_MAX = 6;
				let settleRounds = 0;
				/** Re-entrancy guard: `finish()` must never nest another settle pass. */
				let settling = false;
				/**
				* Finish every gate transition that is running now, and every one those
				* finishes start.
				*
				* One pass is not enough, and the reason is measured: `finish()` on the
				* frame's track dispatches `transitionrun`, dsh-widgets' rail yield listens
				* for exactly that beat and answers it by writing `--dsx-rail-w` — which
				* starts the conversation's `padding-right` transition. A single pass would
				* leave that second transition running into the next rendering step, i.e.
				* the reservation would be one frame late. Four passes is well past the
				* longest chain seen (track -> claim -> padding) and each empty pass exits at
				* once.
				*
				* @returns how many transitions this call finished.
				*/
				const settleAll = () => {
					if (settling) return 0;
					settling = true;
					try {
						let total = 0;
						for (let pass = 0; pass < 4; pass += 1) {
							const settled = settleTransitions(settleHosts);
							if (settled === 0) break;
							total += settled;
						}
						return total;
					} finally {
						settling = false;
					}
				};
				if (settleMo !== null) settleMo.disconnect();
				settleMo = new MutationObserver(() => {
					if (mine !== generation || !root.classList.contains("enhc-panel-glide")) return;
					if (settleRounds >= SETTLE_ROUNDS_MAX) {
						settleMo?.disconnect();
						settleMo = null;
						return;
					}
					settleRounds += 1;
					if (settleAll() === 0) return;
					queueMicrotask(() => {
						if (mine !== generation || !root.classList.contains("enhc-panel-glide")) return;
						settleAll();
						holdReservation(opening);
						const trackMovedAtCommit = frame === null ? true : frame.style.gridTemplateColumns !== trackAtClick;
						if (hold !== null) {
							if (pinchForClick !== null) {
								if (pinch === pinchForClick) pinch = null;
								pinchForClick.stop();
								pinchForClick = null;
							}
							return;
						}
						if (pinchForClick !== null && pinch === pinchForClick && trackMovedAtCommit) pinchForClick.start();
					});
				});
				if (frame !== null) settleMo.observe(frame, {
					attributes: true,
					attributeFilter: ["style"]
				});
				if (scrollBody !== null) settleMo.observe(scrollBody, {
					attributes: true,
					attributeFilter: ["style"]
				});
				/**
				* Safety net for a commit that ran in THIS task.
				*
				* The observer above is created after the click handler ran, so a track the
				* product wrote synchronously in the same task can never be reported to it —
				* and the pinch would sit on its pin until `PINCH_COMMIT_MAX_WAIT_MS`, i.e.
				* hold the clip wide for half a second. One frame later is soon enough to
				* tell the two cases apart (a deferred commit has not written yet, and the
				* observer will see it) and is the soonest the animated half could start
				* anyway.
				*/
				if (pinchForClick !== null) {
					const trackAtClick = frame === null ? null : frame.style.gridTemplateColumns;
					window.requestAnimationFrame(() => {
						if (pinchForClick === null || pinch !== pinchForClick || frame === null) return;
						if (trackAtClick === null || frame.style.gridTemplateColumns === trackAtClick) return;
						settleAll();
						holdReservation(opening);
						if (hold !== null) {
							if (pinch === pinchForClick) pinch = null;
							pinchForClick.stop();
							pinchForClick = null;
							return;
						}
						pinchForClick.start();
					});
				}
			};
			/**
			* A workspace conversation is being switched.
			*
			* The session view is re-mounted, and the right-side reservation (`padding-right`
			* on `[data-conversation-scroll]`, published by dsh-pinned-summary and
			* dsh-widgets) comes back a frame LATER than the new view's first paint. The
			* content box is therefore the full track for one frame and the transcript is
			* painted at the no-reservation centre before snapping back — measured on a
			* 1706px window: the column is painted at 616px and lands at 466px, i.e. the
			* "small pan and back" that fires on every conversation switch.
			*
			* Holding the last published value for the length of the remount is the same
			* mechanism the toggle already uses (`holdReservation`): it is dropped by
			* `probeHold` the moment the owners publish, so it costs one read per frame at
			* worst and nothing at all when they are on time.
			*/
			const onClickSession = (event) => {
				if (!root.classList.contains("enhc-panel-glide")) return;
				const target = event.target;
				if (!(target instanceof Element) || target.closest("[class*=\"sessionRow\"]") === null) return;
				if (document.querySelector("[data-conversation-content][data-conversation-variant=\"main\"]")) return;
				switchAt = performance.now();
				const el = document.querySelector(RESERVATION_SELECTOR);
				if (el === null || hold !== null) return;
				const current = readReservation(el);
				if (!(current > .5)) return;
				hold = {
					el,
					value: current,
					previous: el.style.getPropertyValue("padding-right"),
					previousPriority: el.style.getPropertyPriority("padding-right")
				};
				el.style.setProperty("padding-right", `${current}px`, "important");
				holdDeadline = performance.now() + HOLD_MS;
				window.requestAnimationFrame(probeHold);
			};
			/**
			* Finish any track tween a conversation switch started, before it paints.
			*
			* Only transitions that began within `SWITCH_WINDOW_MS` of a session-row click
			* are touched, so the left sidebar's own toggle keeps its ease and this module's
			* right-panel snap is untouched.
			*/
			const finishSwitchTween = () => {
				if (!root.classList.contains("enhc-panel-glide")) return;
				if (performance.now() - switchAt > SWITCH_WINDOW_MS) return;
				const frame = document.querySelector(FRAME_SELECTOR);
				if (frame === null) return;
				for (const animation of frame.getAnimations()) {
					if (!(animation instanceof CSSTransition)) continue;
					if (!((animation.effect === null ? 0 : Number(animation.effect.getTiming().duration)) > 32)) continue;
					animation.finish();
				}
			};
			switchMo = new MutationObserver(finishSwitchTween);
			const startSwitchWatch = () => {
				const frameEl = document.querySelector(FRAME_SELECTOR);
				if (frameEl === null || switchMo === null) return;
				switchMo.observe(frameEl, {
					attributes: true,
					attributeFilter: ["style"]
				});
			};
			if (document.querySelector(FRAME_SELECTOR) === null) window.requestAnimationFrame(startSwitchWatch);
			else startSwitchWatch();
			document.addEventListener("click", onClick, true);
			document.addEventListener("click", onClickSession, true);
			window.addEventListener("resize", onWindowResize);
			return () => {
				document.removeEventListener("click", onClick, true);
				document.removeEventListener("click", onClickSession, true);
				window.removeEventListener("resize", onWindowResize);
				if (holdTimer !== 0) window.clearTimeout(holdTimer);
				if (switchMo !== null) {
					switchMo.disconnect();
					switchMo = null;
				}
				endToggle(true);
				root.removeAttribute(INSTANT_ATTR);
			};
		}
		//#endregion
		//#region src/client/core/apply.ts
		/**
		* Every root custom property this plugin publishes, in ONE place so the disposer
		* cannot drift from the writers.
		*
		* `--enhc-*` is the Harmony Contract surface (see harmony/contract.ts `VARS`);
		* the `--enhancer-*` pair are the pre-0.10 internal names, kept because the
		* sidebar stylesheet still sizes itself with `--enhancer-sidebar-scale`
		* (27 consumers) and because the Doctor recognizes this plugin's own sheets by
		* it. Both generations are written with the same value.
		*/
		const ROOT_PROPERTIES = [
			VARS.contentWidth,
			VARS.sidebarScale,
			"--enhancer-content-width",
			"--enhancer-sidebar-scale"
		];
		/**
		* Push the current state into the page and persist it. Idempotent; safe to call
		* on every slider move.
		* @param state - current enhancer state.
		*/
		function applyState(state) {
			saveState(state);
			const root = document.documentElement;
			const width = clampChatWidth(readChatWidth() ?? state.width);
			const scale = String(state.sidebarSize / 14);
			root.style.setProperty(VARS.contentWidth, `${width}px`);
			root.style.setProperty(VARS.sidebarScale, scale);
			root.style.setProperty("--enhancer-content-width", `${width}px`);
			root.style.setProperty("--enhancer-sidebar-scale", scale);
			root.classList.toggle(PANEL_GLIDE_CLASS, state.panelGlide && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
			root.classList.toggle("enhc-surface-motion", state.surfaceMotion);
			applyFont(state);
		}
		/**
		* Dispose everything this module wrote: the inline font properties and the root
		* custom properties. Called from the plugin fiber's effect disposer so
		* stopping/updating the plugin leaves zero residue.
		*/
		function disposeDynamicStyle() {
			clearFontProps();
			const root = document.documentElement;
			for (const property of ROOT_PROPERTIES) root.style.removeProperty(property);
			root.classList.remove(PANEL_GLIDE_CLASS);
			root.classList.remove("enhc-surface-motion");
			root.classList.remove("enhc-center-card-on");
			root.removeAttribute("data-enhc-instant");
			root.removeAttribute("data-enhc-opening");
		}
		//#endregion
		//#region src/client/harness/chrome/title-tooltip.ts
		/**
		* Unified native-title tooltips ("tooltip harmonizer").
		*
		* Layer: harness/chrome (DOM behaviour aimed at the DSH shell's own chrome).
		* Seams: the product's Tooltip design language, reproduced with official alias
		* tokens (`--dsw-alias-tooltip-bg`, `--dsw-static-neutral-bluish-00`,
		* `--ds-ease-in-out`) and the raw HTML `title` attribute; the only tag we write is
		* our own `<style data-plugin-css>`. No third-party private class names.
		*
		* The product ships a styled Tooltip primitive (@deepseek-ai/dsh-client-ui-primitives)
		* — dark inverted bubble, `--dsw-alias-tooltip-bg`, fixed positioning in the
		* z-index-100 popup band, 500ms hover delay, immediate on keyboard focus — but
		* any element that only carries the raw HTML `title` attribute (e.g. the model
		* selector trigger `_trigger`) never routes through it and falls back to the
		* OS-native tooltip, which looks foreign next to the rest of the UI.
		*
		* This module harmonizes exactly those stragglers: whenever hovering/focusing
		* an element with a `title` would pop the native tooltip, the attribute is
		* temporarily lifted and the same text is shown in a bubble that replicates
		* the official primitive's geometry and tokens (values extracted from the
		* compiled `.bubble` stylesheet):
		*
		* - placed 8px below the anchor (`side="bottom"` like the product's own
		*   toolbar tooltips), flipped above when there is no room below;
		* - horizontally centered on the anchor, clamped to a 12px viewport margin;
		* - 500ms hover delay, keyboard focus shows immediately;
		* - padding 3px 7px, radius 8px, font 13px/20px, white-space pre-line,
		*   max-width 50vw, z-index 100 (the shell's menu/tooltip/modal band);
		* - 0.15s fade-in on var(--ds-ease-in-out), disabled under reduced motion.
		*
		* The `title` attribute itself stays in the DOM the whole time except during
		* an active hover (that removal is what suppresses the native popup; some app
		* components also key labels off it, so it is restored verbatim — and if the
		* app rewrote the title mid-hover, its newer value wins). Everything else is
		* owned by the returned disposer: listeners, timers, the bubble node and the
		* injected <style> tag disappear together with the plugin fiber.
		*/
		/** Hover delay before the bubble appears; mirrors the product's own toolbars (delayMs=500). */
		const HOVER_DELAY_MS = 500;
		/** Viewport margin the bubble never crosses, mirroring the primitive's EDGE_MARGIN. */
		const EDGE_MARGIN = 12;
		/** Gap between the anchor edge and the bubble, mirroring the primitive (+/-8). */
		const ANCHOR_GAP = 8;
		/** CSS for the bubble. Literal `enhc-tt-*` classes (runtime-set, unhashed),
		*  official alias tokens with conservative fallbacks for boot-time hovers. */
		const TOOLTIP_CSS = `
.enhc-tt-bubble {
  position: fixed;
  z-index: 100;
  width: max-content;
  max-width: 50vw;
  box-sizing: border-box;
  padding: 3px 7px;
  border-radius: 8px;
  background: var(--dsw-alias-tooltip-bg, #16181d);
  color: var(--dsw-static-neutral-bluish-00, #f9fafb);
  font-size: 13px;
  line-height: 20px;
  white-space: pre-line;
  overflow-wrap: break-word;
  pointer-events: none;
  animation: enhc-tt-in 0.15s var(--ds-ease-in-out, ease-in-out);
}
.enhc-tt-bubble[data-side="bottom"] { transform: translate(-50%); }
.enhc-tt-bubble[data-side="top"] { transform: translate(-50%, -100%); }
@keyframes enhc-tt-in { 0% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .enhc-tt-bubble { animation: none; }
}
`;
		/** Opt-out marker: an ancestor carrying this attribute keeps its native tooltip. */
		const OPT_OUT_SELECTOR = "[data-enhc-no-tooltip]";
		/** Loader id of this plugin and tag id of its injected stylesheet. Both spellings
		*  are the ones the loader knows (`tsdown.config.ts`: banner id `dsh-ui-harmonizer`,
		*  tagId `<id>/<basename>`), so an unload sweep actually finds and removes the tag
		*  instead of leaving it behind for the whole session. */
		const PLUGIN_ID$1 = "dsh-ui-harmonizer";
		const STYLE_TAG_ID = `${PLUGIN_ID$1}/title-tooltip`;
		/** Currently presented tip, if any. */
		let active = null;
		/** Pending show timer (null when nothing scheduled). */
		let showTimer = null;
		/** Lazily created bubble node; display toggled via [hidden]. */
		let bubble = null;
		/**
		* Resolve the effective anchor for a hover/focus target: the nearest element
		* carrying a `title`, unless opted out or meaningless (html/body document
		* titles). Returns null when the native tooltip should simply stay silent.
		* @param target - event target from the delegated listener.
		* @returns the anchor element or null.
		*/
		function resolveAnchor(target) {
			const anchor = (target instanceof Element ? target : null)?.closest("[title]") ?? null;
			if (anchor === null) return null;
			const tag = anchor.tagName;
			if (tag === "HTML" || tag === "BODY") return null;
			if (anchor.closest(OPT_OUT_SELECTOR) !== null) return null;
			if ((anchor.getAttribute("title") ?? "").trim() === "") return null;
			return anchor;
		}
		/**
		* Create the singleton bubble node (hidden) plus its style tag.
		* @returns the bubble element.
		*/
		function ensureBubble() {
			if (document.getElementById("enhc-tt-style") === null) {
				const style = document.createElement("style");
				style.id = "enhc-tt-style";
				style.dataset.plugin = PLUGIN_ID$1;
				style.dataset.pluginCss = STYLE_TAG_ID;
				style.dataset.pluginDynamic = STYLE_TAG_ID;
				style.textContent = TOOLTIP_CSS;
				document.head.appendChild(style);
			}
			if (bubble === null || !bubble.isConnected) {
				bubble = document.createElement("div");
				bubble.className = "enhc-tt-bubble";
				bubble.dataset.side = "bottom";
				bubble.setAttribute("role", "tooltip");
				bubble.hidden = true;
				document.body.appendChild(bubble);
			}
			return bubble;
		}
		/**
		* Compute bottom/top placement and clamp horizontally, mirroring the
		* primitive's fit(): measure after setting text, flip sides vertically when
		* the preferred side would clip, and slide into the viewport horizontally.
		* @param el - anchor element.
		*/
		function place(el) {
			const tip = ensureBubble();
			const r = el.getBoundingClientRect();
			const x = r.left + r.width / 2;
			let side = "bottom";
			let y = r.bottom + ANCHOR_GAP;
			tip.style.left = `${x}px`;
			tip.style.top = `${y}px`;
			const box = tip.getBoundingClientRect();
			const fitsBelow = r.bottom + ANCHOR_GAP + box.height <= window.innerHeight - EDGE_MARGIN;
			const fitsAbove = r.top - ANCHOR_GAP - box.height >= EDGE_MARGIN;
			if (!fitsBelow && fitsAbove) {
				side = "top";
				y = r.top - ANCHOR_GAP;
			}
			let left = x;
			if (box.right > window.innerWidth - EDGE_MARGIN) left += window.innerWidth - EDGE_MARGIN - box.right;
			if (left < EDGE_MARGIN) left = EDGE_MARGIN;
			tip.dataset.side = side;
			tip.style.left = `${left}px`;
			tip.style.top = `${y}px`;
		}
		/**
		* Show the bubble for the given anchor immediately (keyboard focus path uses
		* zero delay, mirroring the primitive).
		* @param tip - active anchor + lifted text.
		*/
		function showNow(tip) {
			const tipEl = ensureBubble();
			tipEl.textContent = tip.title;
			tipEl.hidden = false;
			place(tip.el);
		}
		/**
		* Tear down the current presentation: cancel the pending timer, restore the
		* lifted title (unless the app already wrote a fresh one mid-hover) and hide
		* the bubble. Safe to call with nothing active.
		*/
		function settle() {
			if (showTimer !== null) {
				clearTimeout(showTimer);
				showTimer = null;
			}
			if (active !== null) {
				if (!active.el.hasAttribute("title")) active.el.setAttribute("title", active.title);
				active = null;
			}
			if (bubble !== null) bubble.hidden = true;
		}
		/**
		* Enter a new anchor: settle the previous one, lift the native title so the
		* browser cannot pop its own tooltip, and schedule the delayed show.
		* @param anchor - newly hovered element.
		*/
		function enter(anchor) {
			settle();
			const title = anchor.getAttribute("title");
			if (title === null || title.trim() === "") return;
			active = {
				el: anchor,
				title
			};
			anchor.removeAttribute("title");
			showTimer = window.setTimeout(() => {
				showTimer = null;
				if (active !== null) showNow(active);
			}, HOVER_DELAY_MS);
		}
		let teardownPrevious = null;
		/**
		* Mount the unified title-tooltip behavior. Idempotent: a second call first
		* disposes the previous instance.
		* @returns disposer removing listeners, timers, the bubble and the style tag.
		*/
		function mountTitleTooltips(allowed = () => true) {
			teardownPrevious?.();
			ensureBubble();
			const onMouseOver = (e) => {
				const candidate = resolveAnchor(e.target);
				const anchor = candidate && allowed(candidate) ? candidate : null;
				if (anchor !== null && anchor === active?.el) return;
				if (anchor === null) return;
				enter(anchor);
			};
			const onMouseOut = (e) => {
				if (active === null) return;
				const to = e.relatedTarget;
				if (to instanceof Node && active.el.contains(to)) return;
				settle();
			};
			const onFocusIn = (e) => {
				const candidate = resolveAnchor(e.target);
				const anchor = candidate && allowed(candidate) ? candidate : null;
				if (anchor === null || anchor === active?.el) return;
				settle();
				const title = anchor.getAttribute("title");
				if (title === null || title.trim() === "") return;
				active = {
					el: anchor,
					title
				};
				anchor.removeAttribute("title");
				showNow(active);
			};
			const onFocusOut = (e) => {
				if (active === null) return;
				const to = e.relatedTarget;
				if (to instanceof Node && active.el.contains(to)) return;
				settle();
			};
			const onLeave = () => settle();
			const onKeyDown = (e) => {
				if (e.key === "Escape") settle();
			};
			const onResize = () => {
				if (active !== null && active.el.isConnected) place(active.el);
				else settle();
			};
			document.addEventListener("mouseover", onMouseOver);
			document.addEventListener("mouseout", onMouseOut);
			document.addEventListener("focusin", onFocusIn);
			document.addEventListener("focusout", onFocusOut);
			document.addEventListener("scroll", onLeave, true);
			window.addEventListener("wheel", onLeave, { passive: true });
			window.addEventListener("resize", onResize);
			window.addEventListener("blur", onLeave);
			document.addEventListener("keydown", onKeyDown);
			const dispose = () => {
				settle();
				document.removeEventListener("mouseover", onMouseOver);
				document.removeEventListener("mouseout", onMouseOut);
				document.removeEventListener("focusin", onFocusIn);
				document.removeEventListener("focusout", onFocusOut);
				document.removeEventListener("scroll", onLeave, true);
				window.removeEventListener("wheel", onLeave);
				window.removeEventListener("resize", onResize);
				window.removeEventListener("blur", onLeave);
				document.removeEventListener("keydown", onKeyDown);
				bubble?.remove();
				bubble = null;
				document.getElementById("enhc-tt-style")?.remove();
				if (teardownPrevious === dispose) teardownPrevious = null;
			};
			teardownPrevious = dispose;
			return dispose;
		}
		//#endregion
		//#region src/client/core/harmony/compatibility.ts
		/** Preferences are keyed by the renderer's module id, never by visible text. */
		const modes = [
			"native",
			"standard",
			"enhanced"
		];
		function minimumLevel(part) {
			switch (part) {
				case "stage":
				case "trigger":
				case "title":
				case "intro":
				case "injected":
				case "label":
				case "description": return "standard";
				case "tile":
				case "compact":
				case "grid":
				case "card":
				case "row":
				case "decoration":
				case "icon":
				case "action": return "enhanced";
			}
		}
		function permits(mode, part) {
			return mode === "enhanced" || mode === "standard" && minimumLevel(part) === "standard";
		}
		const SETTINGS_KEY = "dsh-ui-harmonizer.compatibility.v1";
		const valid = (value) => modes.some((mode) => mode === value);
		function ownerId(value) {
			if (typeof value !== "string") return "";
			const name = value.trim();
			const id = /^@[^/]+\/client$/.test(name) ? name : name.replace(/\/client$/, "");
			if (!/^(?:@[\w.-]+\/)?[A-Za-z0-9][\w.-]*$/.test(id) || id === "dsh-ui-harmonizer" || id.startsWith("@deepseek-ai/") || id.length > 214) return "";
			return id;
		}
		const slotsToInspect = [
			"settings.section",
			"settings.section.icon",
			"settings.general.item",
			"settings.general.group",
			...[
				"display",
				"interaction",
				"notifications",
				"data",
				"updates"
			].map((part) => "settings.general.group." + part + ".item"),
			"conversation.session.header.actions",
			"conversation.session.header.utilities",
			"conversation.session.header.views.actions",
			"conversation.session.panel.section",
			"conversation.view",
			"conversation.input.overlay",
			"conversation.composer.dock",
			"conversation.input.dock",
			"conversation.input.left",
			"conversation.input.right",
			"conversation.input.model.label",
			"plugins.bundle.config",
			"plugins.row.config",
			"plugins.detail.section",
			"plugins.item",
			"sidebar.panellist",
			"sidebar.footer.action",
			"sidebar.right.pane.tab",
			"shell.bottom",
			"shell.overlay",
			"main"
		];
		function createCompatibility(slots) {
			const overrides = /* @__PURE__ */ new Map();
			const seen = /* @__PURE__ */ new Map();
			const combined = (id) => {
				const areas = seen.get(id);
				if (!areas) return;
				const samples = [...areas.values()];
				return {
					parts: [...new Set(samples.flatMap((report) => report.parts))],
					missingIntro: areas.get("settings")?.missingIntro ?? false,
					differences: samples.flatMap((report) => report.differences)
				};
			};
			const listeners = /* @__PURE__ */ new Set();
			let initial = "standard";
			try {
				const data = JSON.parse(localStorage.getItem("dsh-ui-harmonizer.compatibility.v1") ?? "{}");
				if (valid(data?.mode)) initial = data.mode;
				for (const [key, value] of Object.entries(data?.overrides ?? {})) {
					const id = ownerId(key);
					if (id && valid(value)) overrides.set(id, value);
				}
			} catch {}
			const config = {
				defaultMode: initial,
				saved: true,
				effective: (key) => {
					const id = ownerId(key);
					return id ? overrides.get(id) ?? config.defaultMode : "native";
				},
				choose: (key, value) => {
					if (key === null) {
						if (!valid(value)) return;
						config.defaultMode = value;
					} else {
						const id = ownerId(key);
						if (!id) return;
						if (value === "inherit") overrides.delete(id);
						else if (valid(value)) overrides.set(id, value);
						else return;
					}
					try {
						localStorage.setItem(SETTINGS_KEY, JSON.stringify({
							mode: config.defaultMode,
							overrides: Object.fromEntries(overrides)
						}));
						config.saved = true;
					} catch {
						config.saved = false;
					}
					for (const listener of listeners) listener();
				},
				subscribe: (fn) => {
					listeners.add(fn);
					return () => {
						listeners.delete(fn);
					};
				},
				inspect: (key, report, area = "settings") => {
					const id = ownerId(key);
					if (!id) return;
					const areas = seen.get(id) ?? /* @__PURE__ */ new Map();
					areas.set(area, report);
					seen.set(id, areas);
				},
				watchOwners: (listener) => {
					const stops = [];
					if (slots.subscribe) for (const key of slotsToInspect) try {
						const stop = slots.subscribe(key, listener);
						if (typeof stop === "function") stops.push(stop);
					} catch {}
					return () => {
						for (const stop of stops) stop();
					};
				},
				rows: (liveOnly) => {
					const names = /* @__PURE__ */ new Map();
					const sections = /* @__PURE__ */ new Map();
					const icons = /* @__PURE__ */ new Set();
					const add = (key, label = "") => {
						const id = ownerId(key);
						if (id && !names.has(id)) names.set(id, label.trim().slice(0, 72) || id);
					};
					for (const slot of slotsToInspect) try {
						for (const entry of slots.entriesOfSlot?.(slot) ?? []) {
							const owner = ownerId(entry.module);
							const key = entry.options?.id;
							if (!liveOnly && key && slot === "settings.section.icon") icons.add(key);
							if (!owner) continue;
							if (!liveOnly && key && slot === "settings.section") {
								const group = sections.get(owner) ?? /* @__PURE__ */ new Set();
								group.add(key);
								sections.set(owner, group);
							}
							let label = "";
							const source = entry.options?.label;
							if (!liveOnly && slot === "settings.section" && source) try {
								const value = typeof source === "function" ? source() : source;
								if (typeof value === "string") label = value;
							} catch {}
							add(entry.module, label);
						}
					} catch {}
					for (const el of document.querySelectorAll("[data-slot-item][data-plugin], [data-slot=\"main\"][data-plugin], style[data-plugin][data-plugin-css]")) add(el.getAttribute("data-plugin"));
					if (!liveOnly) for (const id of [...seen.keys(), ...overrides.keys()]) add(id);
					return [...names].sort(([a], [b]) => a.localeCompare(b)).map(([id, label]) => ({
						id,
						label,
						choice: overrides.get(id) ?? "inherit",
						inspection: combined(id),
						defaultIcon: icons.size > 0 && [...sections.get(id) ?? []].some((key) => !icons.has(key))
					}));
				}
			};
			return config;
		}
		/** An opt-out also switches off the older, package-specific stylesheets.
		* Styles stay owned by this plugin, keeping the loader's unload hooks intact. */
		function mountAdapterPolicy(config) {
			const paused = /* @__PURE__ */ new Set();
			const refresh = () => {
				const known = config.rows(true);
				for (const sheet of document.querySelectorAll("style[data-plugin=\"dsh-ui-harmonizer\"][data-enhc-adapter]")) {
					const name = sheet.dataset.enhcAdapter;
					const matches = known.filter(({ id }) => id === name || id.endsWith("/" + name) || name === "commandcode-provider" && (id === "dsh-commandcode-provider" || id.endsWith("/dsh-commandcode-provider")));
					const disabled = matches.length !== 1 || config.effective(matches[0].id) === "native";
					if (disabled && !sheet.media) {
						sheet.media = "not all";
						paused.add(sheet);
					}
					if (!disabled && paused.delete(sheet) && sheet.media === "not all") sheet.removeAttribute("media");
				}
			};
			refresh();
			const stop = config.subscribe(refresh);
			const stopOwners = config.watchOwners(refresh);
			const observer = new MutationObserver((changes) => {
				if (changes.some((change) => [...change.addedNodes, ...change.removedNodes].some((n) => n instanceof HTMLStyleElement && n.hasAttribute("data-plugin")))) refresh();
			});
			observer.observe(document.head, { childList: true });
			return () => {
				stop();
				stopOwners();
				observer.disconnect();
				for (const sheet of paused) if (sheet.media === "not all") sheet.removeAttribute("media");
				paused.clear();
			};
		}
		//#endregion
		//#region src/client/harness/settings-header/plugin-parts.ts
		const OWNER$1 = "[data-slot-item][data-plugin]";
		const SECTION = "[data-slot=\"settings.section\"]";
		const ITEM$1 = "[data-slot=\"settings.general.item\"],[data-slot^=\"settings.general.group.\"][data-slot$=\".item\"]";
		const ACTIONS = "[data-slot=\"conversation.session.header.utilities\"],[data-slot=\"conversation.session.header.actions\"],[data-slot=\"sidebar.footer.action\"],[data-slot=\"settings.section.icon\"]";
		const SCOPE = [
			SECTION,
			ITEM$1,
			ACTIONS
		].join(",");
		const CARD = "[data-settings-card],.settings-card,.card,[class$=\"_card\"],[class$=\"_rowCard\"]";
		const ROW = "[data-settings-row],.setting-row,.settings-row,.row,[class$=\"_row\"],[class$=\"_field\"]";
		const ISLAND = "pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status]";
		const CONTROLS = "button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex]";
		const MARK$3 = "data-enhc-part";
		const PAGE_TEXT = "h1,h2,[role=\"heading\"][aria-level=\"1\"],[role=\"heading\"][aria-level=\"2\"],[class$=\"_title\"],.page-title,.settings-title";
		const INTRO = "[class$=\"_intro\"],[class$=\"_subtitle\"],[class$=\"_sub\"],.intro,.subtitle,.page-description,p";
		const text = (node) => node?.textContent?.trim() ?? "";
		const inside = (el, selector) => {
			const closest = el.closest(selector);
			return !!closest && !!el.closest(OWNER$1)?.contains(closest);
		};
		function pageName(page) {
			const nav = page.closest("[role=\"dialog\"]")?.querySelector("nav button[aria-current=\"true\"]");
			return text(nav?.querySelector("[class$=\"_navLabel\"]") ?? nav);
		}
		/** A declaration alone is insufficient to hide an icon. Require redundant
		* decoration, no interaction, and no accessible name or status. */
		function decorative(svg) {
			return svg.matches("svg[aria-hidden=\"true\"],svg[role=\"presentation\"],img[alt=\"\"]") && !svg.matches("[aria-label],[aria-labelledby],[title],[tabindex],[onclick]") && !svg.querySelector("title,desc,a,[tabindex],[aria-label],[role=\"img\"],[onclick]") && !inside(svg, "button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex],pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status]");
		}
		function inspectPart(el, part) {
			const typography = {
				title: [
					18,
					28,
					500,
					"primary"
				],
				intro: [
					13,
					20,
					400,
					"tertiary"
				],
				label: [
					14,
					22,
					400,
					"primary"
				],
				description: [
					12,
					18,
					400,
					"tertiary"
				]
			};
			const targets = {};
			if (part === "title" || part === "intro" || part === "label" || part === "description") {
				const [size, height, weight, token] = typography[part];
				targets.fontSize = size + "px";
				targets.lineHeight = height + "px";
				targets.fontWeight = String(weight);
				const color = getComputedStyle(document.body).getPropertyValue("--dsw-alias-label-" + token).trim();
				if (/^#[\da-f]{6}$/i.test(color)) targets.color = "rgb(" + color.slice(1).match(/../g).map((c) => parseInt(c, 16)).join(", ") + ")";
				else if (/^rgba?\([\d., %]+\)$/i.test(color)) targets.color = color;
			} else if (part === "card") {
				const radius = getComputedStyle(document.body).getPropertyValue("--dsw-radius-xl").trim();
				targets.borderTopLeftRadius = /^\d+px$/.test(radius) ? radius : "20px";
				targets.paddingInlineStart = "16px";
			} else if (part === "row") targets.paddingBlockStart = "16px";
			else return [];
			const computed = getComputedStyle(el);
			const differences = [];
			for (const metric of Object.keys(targets)) {
				const before = computed[metric];
				const target = targets[metric];
				if (before !== target) differences.push({
					part,
					metric,
					before,
					target
				});
			}
			return differences;
		}
		/** The renderer provides the boundary. Never infer ownership from a class
		* prefix, from a translated page label or from arbitrary document text. */
		function mountPluginParts(config) {
			let applied = /* @__PURE__ */ new Map();
			const headings = /* @__PURE__ */ new Map();
			const readings = /* @__PURE__ */ new WeakMap();
			const scan = () => {
				const next = /* @__PURE__ */ new Map();
				const retained = /* @__PURE__ */ new Set();
				for (const seat of document.querySelectorAll(SCOPE)) for (const host of seat.querySelectorAll(":scope > [data-slot-item][data-plugin]")) {
					const id = ownerId(host.getAttribute("data-plugin"));
					if (!id || host.closest("[data-enhc-native], [hidden]")) continue;
					const mode = config.effective(id);
					const found = /* @__PURE__ */ new Set();
					const differences = /* @__PURE__ */ new Map();
					let readCount = 0;
					const safe = (el) => el.closest(OWNER$1) === host && !el.closest(ISLAND);
					const use = (el, role) => {
						if (!safe(el)) return;
						found.add(role);
						if (seat.matches(SECTION) && readCount++ < 80) {
							let reading = readings.get(el);
							if (!reading || reading.part !== role) {
								reading = {
									part: role,
									differences: inspectPart(el, role)
								};
								readings.set(el, reading);
							}
							for (const change of reading.differences) differences.set(role + change.metric, change);
						}
						if (!permits(mode, role)) return;
						if (!applied.has(el) && el.hasAttribute(MARK$3)) return;
						next.set(el, role);
					};
					if (seat.matches(ACTIONS)) {
						for (const button of host.querySelectorAll(":scope > button")) {
							if (button.matches("[aria-pressed],[aria-expanded],[aria-haspopup],[disabled]") || button.querySelector(ISLAND)) continue;
							if (text(button)) use(button, "action");
						}
						for (const icon of host.querySelectorAll(":scope > svg")) if (decorative(icon) && !icon.querySelector("image,linearGradient,radialGradient,mask")) use(icon, "icon");
						continue;
					}
					const page = seat.matches(SECTION);
					const top = (el) => safe(el) && !inside(el, "[data-settings-card],.settings-card,.card,[class$=\"_card\"],[class$=\"_rowCard\"],[data-settings-row],.setting-row,.settings-row,.row,[class$=\"_row\"],[class$=\"_field\"],fieldset,button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex]");
					let intro;
					if (page) {
						const container = host.firstElementChild;
						const nearTop = (el) => el.parentElement === host || el.parentElement === container || !!(el.parentElement?.matches("header,[class$=\"_titleRow\"],.title-row,.page-header") && el.parentElement.parentElement === container);
						const candidates = (selector) => [...host.querySelectorAll(selector)].filter((el) => top(el) && nearTop(el) && el !== headings.get(host) && !!text(el));
						const titles = candidates(PAGE_TEXT).filter((el) => !el.querySelector(PAGE_TEXT) && !el.querySelector(CONTROLS));
						const title = titles.find((el) => el.matches("h1,h2,[role=\"heading\"]")) ?? titles[0];
						intro = candidates(INTRO).find((el) => !el.querySelector("button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex],svg,pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status]") && (!el.matches("p") || el.previousElementSibling === null || el.previousElementSibling === title || el.previousElementSibling === title?.parentElement || el.previousElementSibling === headings.get(host)));
						if (title) {
							use(title, "title");
							for (const icon of title.querySelectorAll(":scope > svg,:scope > img")) if (decorative(icon)) use(icon, "decoration");
							if (title.parentElement?.matches("header,.title-row,[class$=\"_titleRow\"],.page-header")) {
								for (const icon of title.parentElement.querySelectorAll(":scope > svg,:scope > img")) if (decorative(icon)) use(icon, "decoration");
							}
						} else {
							const label = pageName(host);
							const root = container === headings.get(host) ? container?.nextElementSibling : container;
							const control = host.querySelector(CONTROLS);
							const possibleTitle = [...host.querySelectorAll("h1,h2,[role=\"heading\"],.title,header,.heading,[class$=\"_heading\"]")].some((el) => el !== headings.get(host) && top(el));
							const mount = intro?.parentElement ?? (root?.matches("div,section,form") && !root.matches("[data-settings-card],.settings-card,.card,[class$=\"_card\"],[class$=\"_rowCard\"],[data-settings-row],.setting-row,.settings-row,.row,[class$=\"_row\"],[class$=\"_field\"]") && (root.querySelector(ROW) || root.querySelector(CARD)) ? root : null);
							if (label && label.length < 96 && !possibleTitle && mount && safe(mount) && ![...mount.children].some((node) => node !== headings.get(host) && text(node) === label) && (intro || control && safe(control)) && !mount.closest("[data-settings-card],.settings-card,.card,[class$=\"_card\"],[class$=\"_rowCard\"],[data-settings-row],.setting-row,.settings-row,.row,[class$=\"_row\"],[class$=\"_field\"]") && (!mount.querySelector("h1,h2") || mount.contains(headings.get(host) ?? null))) {
								found.add("injected");
								if (mode !== "native") {
									const heading = headings.get(host) ?? document.createElement("h2");
									if (heading.textContent !== label) heading.textContent = label;
									if (heading.parentElement !== mount) mount.insertBefore(heading, intro ?? mount.firstChild);
									headings.set(host, heading);
									retained.add(host);
									use(heading, "injected");
								}
							}
						}
						if (intro) use(intro, "intro");
					}
					for (const row of host.querySelectorAll(ROW)) {
						if (!safe(row) || !row.querySelector(CONTROLS) || row.matches(CONTROLS) || row.querySelector(ROW)) continue;
						const label = row.querySelector("label,[class$=\"_label\"],[class$=\"_title\"],.label,.setting-label");
						if (!label || !text(label) || !safe(label) || label.querySelector("button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex],pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status]")) continue;
						use(label, "label");
						const desc = row.querySelector("[class$=\"_description\"],[class$=\"_desc\"],.description,.setting-description");
						if (desc && !desc.querySelector("button,[role=\"button\"],input,select,textarea,a[href],[role=\"switch\"],[role=\"checkbox\"],[role=\"combobox\"],[tabindex],pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status]")) use(desc, "description");
						if (!row.querySelector(ISLAND)) {
							use(row, "row");
							const card = row.closest(CARD);
							if (card && safe(card) && !card.querySelector("pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role=\"alert\"],[role=\"status\"],[role=\"log\"],[role=\"img\"],[aria-live],[hidden],[data-state=\"error\"],[aria-invalid=\"true\"],.error,.success,.warning,[class$=\"_error\"],[class$=\"_danger\"],[class$=\"_warning\"],[data-status],table,img,video")) use(card, "card");
						}
					}
					if (page) config.inspect(id, {
						parts: [...found],
						missingIntro: !intro,
						differences: [...differences.values()]
					});
				}
				for (const [host, heading] of headings) if (!retained.has(host)) {
					heading.remove();
					headings.delete(host);
				}
				for (const [node, role] of applied) if (!next.has(node) && node.getAttribute(MARK$3) === role) node.removeAttribute(MARK$3);
				for (const [node, role] of next) if (node.getAttribute(MARK$3) !== role) node.setAttribute(MARK$3, role);
				applied = next;
			};
			let frame = 0;
			const schedule = () => {
				if (!frame) frame = requestAnimationFrame(() => {
					frame = 0;
					scan();
				});
			};
			const observer = new MutationObserver((changes) => {
				for (const change of changes) {
					if (change.target instanceof Element && change.target.closest(SCOPE + ",[role=\"dialog\"] nav")) return schedule();
					if (change.type === "childList") {
						for (const node of [...change.addedNodes, ...change.removedNodes]) if (node instanceof Element && (node.matches(SCOPE) || node.querySelector(SCOPE))) return schedule();
					}
				}
			});
			scan();
			const unsubscribe = config.subscribe(scan);
			observer.observe(document.body, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: [
					"data-plugin",
					"aria-current",
					"data-enhc-native",
					"hidden",
					"aria-hidden",
					"aria-label"
				]
			});
			return () => {
				unsubscribe();
				observer.disconnect();
				cancelAnimationFrame(frame);
				for (const heading of headings.values()) heading.remove();
				for (const [node, role] of applied) if (node.getAttribute(MARK$3) === role) node.removeAttribute(MARK$3);
				headings.clear();
				applied.clear();
			};
		}
		//#endregion
		//#region src/client/harness/plugin-surfaces.ts
		const MAIN$2 = "[data-slot=\"main\"][data-plugin]:not([data-plugin^=\"@deepseek-ai/\"])";
		const TARGET = "[data-slot=\"main\"][data-plugin]:not([data-plugin^=\"@deepseek-ai/\"]),:is([data-slot=\"conversation.input.left\"],[data-slot=\"conversation.input.right\"]) > [data-plugin][data-slot-item]:not([data-plugin^=\"@deepseek-ai/\"])";
		const REFERENCE = ":is([data-slot=\"conversation.input.permission\"],[data-slot=\"conversation.input.model\"])[data-plugin^=\"@deepseek-ai/\"]";
		const WATCH$1 = "[data-slot=\"main\"][data-plugin]:not([data-plugin^=\"@deepseek-ai/\"]),:is([data-slot=\"conversation.input.left\"],[data-slot=\"conversation.input.right\"]) > [data-plugin][data-slot-item]:not([data-plugin^=\"@deepseek-ai/\"]),:is([data-slot=\"conversation.input.permission\"],[data-slot=\"conversation.input.model\"])[data-plugin^=\"@deepseek-ai/\"]";
		const PROTECTED = "[data-enhc-native],[hidden],[aria-hidden=\"true\"],[inert],[contenteditable],textarea,input,select,pre,code,canvas,video,article,iframe,[aria-live],[data-status],[role=\"log\"],[role=\"status\"],[role=\"alert\"],[role=\"dialog\"],[role=\"menu\"],[role=\"listbox\"],[role=\"application\"],[role=\"toolbar\"],[role=\"tablist\"],[role=\"switch\"]";
		const MARK$2 = "data-enhc-surface";
		const px$1 = parseFloat;
		function rgb(value) {
			const hex = value.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];
			if (hex) return hex.match(hex.length === 3 ? /./g : /../g)?.map((x) => parseInt(x.length === 1 ? x + x : x, 16));
			return value.match(/^rgb\((\d+), (\d+), (\d+)\)$/)?.slice(1).map(Number);
		}
		function near(style, base) {
			const color = rgb(style.backgroundColor);
			return !!color && style.backgroundImage === "none" && Math.max(...color) - Math.min(...color) <= 12 && color.every((v, i) => Math.abs(v - base[i]) <= 30);
		}
		function pageParts(host, use) {
			const roots = [...host.children].filter((n) => n instanceof HTMLElement && n.offsetWidth > 0);
			if (roots.length !== 1) return;
			const root = roots[0];
			if (!root.matches("main,section,div,[role=\"main\"]") || root.closest(PROTECTED) || root.querySelector("[data-chat-flow],[data-composer-card]")) return;
			const bounds = host.offsetWidth ? host : host.parentElement;
			if (!bounds || !bounds.offsetWidth || root.offsetWidth < bounds.offsetWidth * .9 || root.offsetHeight < bounds.offsetHeight * .85 || root.offsetHeight < 180) return;
			const theme = getComputedStyle(document.body);
			const base = rgb(theme.getPropertyValue("--dsw-alias-bg-base"));
			if (!base) return;
			const safe = (node) => node.closest("[data-plugin]") === host && !node.closest(PROTECTED);
			const groups = [];
			const queue = [root];
			let budget = 160;
			while (queue.length && budget > 0) {
				const parent = queue.shift();
				const items = [];
				for (const node of parent.children) {
					if (--budget < 0) break;
					if (!(node instanceof HTMLElement) || !node.matches("div,section,ul,li,main,button,a") || !safe(node) || node.offsetWidth < 76 || node.offsetHeight < 54) continue;
					const s = getComputedStyle(node);
					if (s.position === "fixed" || s.position === "absolute") continue;
					if (px$1(s.borderTopLeftRadius) >= 3 && px$1(s.borderTopLeftRadius) <= 32 && px$1(s.paddingInlineStart) >= 4 && px$1(s.borderTopWidth) > 0 && near(s, base) && !node.matches("[aria-pressed],[aria-selected],[aria-expanded]") && !node.querySelector("[contenteditable],textarea,canvas,video,iframe,[data-plugin],[data-enhc-native]")) items.push(node);
					else if (!node.matches("a,button,[role=\"button\"]")) queue.push(node);
				}
				if (items.length) groups.push({
					parent,
					items
				});
			}
			const repeated = groups.some((g) => g.items.length >= 2);
			if (!repeated && !root.querySelector("h1,[role=\"heading\"][aria-level=\"1\"]")) return;
			if (near(getComputedStyle(root), base)) use(root, "stage", { backgroundColor: "rgb(" + base.join(", ") + ")" });
			if (!repeated) return;
			for (const { parent, items } of groups) {
				const layout = getComputedStyle(parent);
				if (!/^(grid|flex)$/.test(layout.display)) continue;
				if (parent !== root && items.length > 1 && items.length === parent.childElementCount && layout.display === "grid" && layout.rowGap === layout.columnGap && px$1(layout.columnGap) >= 6 && px$1(layout.columnGap) <= 12) use(parent, "grid", { columnGap: "10px" });
				for (const node of items) {
					const compact = node.offsetHeight < 110;
					const radius = theme.getPropertyValue(compact ? "--dsw-radius-lg" : "--dsw-radius-xl").trim();
					if (radius) use(node, compact ? "compact" : "tile", { borderTopLeftRadius: radius });
				}
			}
		}
		function inputParts(host, use) {
			const bar = host.closest("[data-composer-card],[data-slot=\"conversation.composer.bar\"]");
			if (!bar) return;
			const refs = [...bar.querySelectorAll(":is([data-slot=\"conversation.input.permission\"],[data-slot=\"conversation.input.model\"])[data-plugin^=\"@deepseek-ai/\"] button")].filter((b) => b.offsetHeight >= 20 && b.offsetHeight <= 36 && b.offsetWidth > b.offsetHeight && b.closest("[data-plugin]")?.matches(REFERENCE));
			const ref = host.parentElement?.matches("[data-slot=\"conversation.input.right\"]") ? refs.at(-1) : refs[0];
			if (!ref) return;
			const s = getComputedStyle(ref);
			const icon = ref.querySelector("svg")?.getBoundingClientRect().width;
			if (![
				s.fontSize,
				s.borderTopLeftRadius,
				s.columnGap
			].every((v) => /^\d+(\.\d+)?px$/.test(v))) return;
			const metrics = {
				height: ref.offsetHeight + "px",
				borderTopLeftRadius: s.borderTopLeftRadius,
				fontSize: s.fontSize,
				columnGap: s.columnGap
			};
			const vars = {
				height: metrics.height,
				radius: metrics.borderTopLeftRadius,
				font: metrics.fontSize,
				gap: metrics.columnGap
			};
			if (icon && icon >= 12 && icon <= 20) vars.icon = icon + "px";
			for (const node of host.querySelectorAll("button,[role=\"button\"]")) {
				if (node.closest("[data-plugin]") !== host || node.closest(PROTECTED) || node.querySelector("input,select,textarea,[contenteditable],canvas,img,video,[data-plugin],[aria-live],[data-enhc-native]") || node.matches("[type=\"submit\"],[aria-invalid=\"true\"]") || node.offsetHeight < 16 || node.offsetHeight > 44 || node.offsetWidth <= node.offsetHeight || node.offsetWidth > 200) continue;
				let ancestor = node.parentElement;
				while (ancestor && ancestor !== host && !ancestor.matches("button,[role=\"button\"],[popover]") && !/absolute|fixed/.test(getComputedStyle(ancestor).position)) ancestor = ancestor.parentElement;
				const style = getComputedStyle(node);
				if (ancestor !== host || !/^(inline-)?(flex|block|grid)$/.test(style.display) || /absolute|fixed/.test(style.position) || style.backgroundImage !== "none") continue;
				const glyphs = node.querySelectorAll("svg");
				const glyph = glyphs[0]?.getBoundingClientRect();
				const ownVars = { ...vars };
				if (glyphs.length !== 1 || !glyph || glyph.width !== glyph.height || glyph.width < 10 || glyph.width > 20 || glyphs[0].querySelector("image,linearGradient,radialGradient,title")) delete ownVars.icon;
				use(node, "trigger", metrics, ownVars);
			}
		}
		/** One sample per role and metric. No draft, page or label text is read. */
		function mountPluginSurfaces(config) {
			let active = /* @__PURE__ */ new Map();
			const originals = /* @__PURE__ */ new WeakMap();
			const clear = (node, match) => {
				if (node.getAttribute(MARK$2) === match.kind) node.removeAttribute(MARK$2);
				for (const [key, value] of Object.entries(match.vars ?? {})) {
					const prop = "--enhc-trigger-" + key;
					if (node.style.getPropertyValue(prop) === value) node.style.removeProperty(prop);
				}
			};
			const scan = () => {
				const next = /* @__PURE__ */ new Map();
				for (const host of document.querySelectorAll(TARGET)) {
					const id = ownerId(host.dataset.plugin);
					if (!id || host.closest(PROTECTED)) continue;
					const main = host.matches(MAIN$2);
					const parts = /* @__PURE__ */ new Set();
					const diffs = /* @__PURE__ */ new Map();
					const use = (node, kind, metrics, vars) => {
						if (!active.has(node) && node.hasAttribute(MARK$2)) return;
						const part = kind;
						parts.add(part);
						const sample = originals.get(node) ?? {};
						const style = getComputedStyle(node);
						for (const metric of Object.keys(metrics)) {
							const before = sample[metric] ??= style[metric];
							const target = metrics[metric];
							if (before !== target) diffs.set(part + metric, {
								part,
								metric,
								before,
								target
							});
						}
						originals.set(node, sample);
						if (permits(config.effective(id), part) && (active.has(node) || !vars || Object.keys(vars).every((key) => !node.style.getPropertyValue("--enhc-trigger-" + key)))) next.set(node, {
							kind,
							vars
						});
					};
					if (main) pageParts(host, use);
					else inputParts(host, use);
					if (parts.size) config.inspect(id, {
						parts: [...parts],
						missingIntro: false,
						differences: [...diffs.values()]
					}, main ? "main" : "composer");
				}
				for (const [node, match] of active) {
					const replacement = next.get(node);
					if (!replacement || match.vars?.icon && !replacement.vars?.icon) clear(node, match);
				}
				for (const [node, match] of next) {
					if (node.getAttribute(MARK$2) !== match.kind) node.setAttribute(MARK$2, match.kind);
					for (const [key, value] of Object.entries(match.vars ?? {})) {
						const prop = "--enhc-trigger-" + key;
						if (node.style.getPropertyValue(prop) !== value) node.style.setProperty(prop, value);
					}
				}
				active = next;
			};
			let frame = 0;
			const schedule = () => {
				if (!frame) frame = requestAnimationFrame(() => {
					frame = 0;
					scan();
				});
			};
			const observer = new MutationObserver((records) => {
				for (const r of records) {
					if (!(r.target instanceof Element) || r.target.closest("[contenteditable]")) continue;
					if (r.target.closest(WATCH$1) || r.type === "attributes" && (r.target === document.body || r.target.matches("[data-slot=\"main\"],[data-slot-item]") || r.target.querySelector(TARGET))) return schedule();
					for (const n of [...r.addedNodes, ...r.removedNodes]) if (n instanceof Element && (n.matches(WATCH$1) || n.querySelector(WATCH$1))) return schedule();
				}
			});
			observer.observe(document.body, {
				subtree: true,
				childList: true,
				attributes: true,
				attributeFilter: [
					"data-plugin",
					"data-enhc-native",
					"hidden",
					"inert",
					"data-ds-dark-theme"
				]
			});
			window.addEventListener("resize", schedule);
			const stop = config.subscribe(scan);
			scan();
			return () => {
				stop();
				observer.disconnect();
				window.removeEventListener("resize", schedule);
				cancelAnimationFrame(frame);
				for (const [node, match] of active) clear(node, match);
				active.clear();
			};
		}
		//#endregion
		//#region src/client/core/harmony/material.ts
		/**
		* Material detection: does the interface currently read as opaque or glass?
		* Derived from the live semantic tokens, never from a plugin's identity.
		*/
		/**
		* Parse a CSS color and decide whether it is meaningfully translucent.
		*
		* Themes express glass by replacing the semantic tokens with semi-transparent
		* values (`ctx.theme.overrideTokens`), so the tokens themselves are the one
		* honest signal — plugin identity is not. Unresolved values (`var(...)`,
		* `color-mix(...)`) are treated as opaque: guessing there would flip the
		* material on a token that simply had not been computed yet.
		* @param value - the computed custom property value.
		* @returns true when the value resolves to alpha < 0.98.
		*/
		function isTranslucent(value) {
			const v = value.trim().toLowerCase();
			if (v === "") return false;
			if (v === "transparent") return true;
			const rgb = /^rgba?\(([^)]+)\)$/u.exec(v);
			if (rgb !== null) {
				const parts = rgb[1].split(/[\s,/]+/u).filter((s) => s !== "");
				if (parts.length < 4) return false;
				const alpha = Number(parts[3].replace("%", ""));
				if (!Number.isFinite(alpha)) return false;
				return parts[3].includes("%") ? alpha / 100 < .98 : alpha < .98;
			}
			const hex = /^#([0-9a-f]{4}|[0-9a-f]{8})$/u.exec(v);
			if (hex !== null) {
				const digits = hex[1];
				const pair = digits.length === 4 ? digits[3] + digits[3] : digits.slice(6, 8);
				return Number.parseInt(pair, 16) / 255 < .98;
			}
			return false;
		}
		/**
		* Read the material state from the live tokens.
		* @returns true when the base/layer surfaces are translucent.
		*/
		function detectGlass() {
			try {
				const style = getComputedStyle(document.body);
				return [
					style.getPropertyValue("--dsw-alias-bg-base"),
					style.getPropertyValue("--dsw-alias-bg-layer-1"),
					style.getPropertyValue("--dsw-specific-sidebar-fill")
				].some(isTranslucent);
			} catch {
				return false;
			}
		}
		//#endregion
		//#region src/client/core/harmony/rail.ts
		const emptySpace = () => ({
			room: 0,
			inset: 0,
			top: 0,
			bottom: 0
		});
		const rank = (n) => n !== void 0 && Number.isFinite(n) ? n : 0;
		const length = (n) => Math.max(0, Math.ceil(rank(n)));
		const gap = 12;
		/** Admit by minimum width before distributing surplus. No optional expansion
		* can displace a neighbour that would fit. Insets include the actual gaps. */
		function allocate(space, all, side) {
			const requests = all.filter((s) => s.role === side + "-rail" && s.occupancy !== "float" && length(s.minWidth) > 0);
			requests.sort((a, b) => rank(b.priority) - rank(a.priority) || rank(a.order) - rank(b.order) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
			const inset = length(space.inset);
			const total = space.bottom > space.top ? Math.max(0, Math.floor(rank(space.room) + rank(space.inset) - inset)) : 0;
			let free = total;
			const widths = requests.map((surface) => {
				const min = length(surface.minWidth);
				const cost = min + (free === total ? 0 : gap);
				if (cost > free) return 0;
				free -= cost;
				return min;
			});
			let reserved = 0;
			const slots = requests.map((surface, index) => {
				const min = widths[index];
				if (!min) return {
					id: surface.id,
					width: 0,
					inset: 0,
					deferred: true
				};
				const start = reserved + (reserved ? gap : 0);
				const extra = Math.min(free, Math.max(0, length(surface.preferredWidth) - min));
				free -= extra;
				const width = min + extra;
				reserved = start + width;
				return {
					id: surface.id,
					width,
					inset: inset + start,
					deferred: false
				};
			});
			const state = total === 0 || requests.length > 0 && reserved === 0 ? "none" : slots.some((s) => s.deferred) ? "partial" : "open";
			return {
				slots,
				budget: {
					total,
					reserved,
					free,
					state,
					top: space.top,
					bottom: space.bottom
				}
			};
		}
		//#endregion
		//#region src/client/core/harmony/runtime.ts
		/**
		* The contract runtime: service registration, published variables and the
		* material watcher.
		*/
		/**
		* Create the contract runtime: the service, the published variables and the
		* material watcher (a MutationObserver on the theme attributes — the way the
		* product actually applies a theme — plus the optional `theme/change` hook and
		* a cheap poll so nothing else can leave the published variables stale).
		* @param provide - `ctx.reflect.provide`, injected so this module stays inert.
		* @param onThemeChange - optional subscription hook (`ctx.on('theme/change', …)`).
		* @returns the runtime plus a disposer.
		*/
		function createHarmonyRuntime(provide, onThemeChange) {
			const surfaces = /* @__PURE__ */ new Map();
			const listeners = /* @__PURE__ */ new Set();
			let active = true;
			let glass = detectGlass();
			const space = {
				left: emptySpace(),
				right: emptySpace()
			};
			let layout = {
				left: allocate(space.left, [], "left"),
				right: allocate(space.right, [], "right")
			};
			const notify = () => {
				const list = [...surfaces.values()].map((record) => record.surface);
				layout = {
					left: allocate(space.left, list, "left"),
					right: allocate(space.right, list, "right")
				};
				for (const listener of [...listeners]) try {
					listener();
				} catch (error) {
					console.warn("[dsh-ui-harmonizer] surface listener failed", error);
				}
			};
			const service = {
				version: "1.1",
				registerSurface: (surface) => {
					if (!active || !surface || typeof surface.id !== "string" || !surface.id.trim()) return () => {};
					const record = { surface: { ...surface } };
					const id = surface.id;
					surfaces.set(id, record);
					notify();
					return () => {
						if (surfaces.get(id) !== record) return;
						surfaces.delete(id);
						notify();
					};
				},
				surfaces: () => [...surfaces.values()].map((record) => ({ ...record.surface })),
				railBudget: (side = "right") => ({ ...layout[side].budget }),
				railSlots: (side = "right") => layout[side].slots.map((slot) => ({ ...slot })),
				effectiveWidth: (id) => layout.left.slots.find((s) => s.id === id)?.width ?? layout.right.slots.find((s) => s.id === id)?.width ?? 0,
				glassAware: () => glass,
				onChange: (listener) => {
					if (!active) return () => {};
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				}
			};
			const root = document.documentElement;
			root.style.setProperty(VARS.contract, "1.1");
			const refreshMaterial = () => {
				if (!active) return;
				const next = detectGlass();
				root.style.setProperty(VARS.glassAware, next ? "1" : "0");
				const base = next ? "transparent" : getComputedStyle(document.body).getPropertyValue("--dsw-alias-bg-base").trim() || "var(--dsw-alias-bg-base)";
				root.style.setProperty("--enhc-solid-fill", base);
				const wasSolid = root.style.getPropertyValue(VARS.surfaceSolid) !== "0";
				root.style.setProperty(VARS.surfaceSolid, next ? "0" : "1");
				if (next !== glass) {
					glass = next;
					notify();
				} else if (!wasSolid && !next) notify();
			};
			refreshMaterial();
			const unsubscribeTheme = onThemeChange?.(refreshMaterial);
			const THEME_ATTRS = [
				"class",
				"data-ds-dark-theme",
				"data-ds-theme-source"
			];
			const themeObserver = new MutationObserver(refreshMaterial);
			themeObserver.observe(root, {
				attributes: true,
				attributeFilter: THEME_ATTRS
			});
			if (document.body !== null) themeObserver.observe(document.body, {
				attributes: true,
				attributeFilter: THEME_ATTRS
			});
			const poll = window.setInterval(refreshMaterial, 2e3);
			const disposeService = provide("uiHarmony", service);
			return {
				service,
				setSpace: (left, right) => {
					if (!active) return;
					const same = (a, b) => a.room === b.room && a.inset === b.inset && a.top === b.top && a.bottom === b.bottom;
					if (same(left, space.left) && same(right, space.right)) return;
					space.left = left;
					space.right = right;
					notify();
				},
				refreshMaterial,
				dispose: () => {
					if (!active) return;
					active = false;
					disposeService();
					if (unsubscribeTheme !== void 0) unsubscribeTheme();
					themeObserver.disconnect();
					window.clearInterval(poll);
					surfaces.clear();
					space.left = emptySpace();
					space.right = emptySpace();
					notify();
					listeners.clear();
					root.style.removeProperty(VARS.contract);
					root.style.removeProperty(VARS.glassAware);
					root.style.removeProperty(VARS.surfaceSolid);
					root.style.removeProperty("--enhc-solid-fill");
				}
			};
		}
		//#endregion
		//#region src/client/self/doctor/engine.ts
		/**
		* Layer: self. The read-only Harmony Doctor audit engine.
		*
		* It belongs to `self/` because what it audits is THIS plugin's own rules and
		* couplings — our selectors, our declarations, our reach into other plugins'
		* private surfaces — so the findings are ours to fix.
		*
		* Data sources, and nothing else: `document.styleSheets` (our injected
		* CSS-module and tooltip sheets, plus `adoptedStyleSheets`) for the rule and
		* coupling inventory, and the `localStorage` ledger under `LEDGER_KEY` for the
		* cross-view "dead everywhere" verdict.
		*
		* Harmony Doctor —the audit engine.
		*
		* A coordinator whose coordination targets are invisible to it is the core
		* failure this plugin kept hitting: 107 of 134 of its own selectors matched
		* nothing on one view, and its panel-state predicate keyed on a class that
		* better-sidebar 0.24.1 no longer ships. Both failures were silent.
		*
		* The Doctor makes them loud, with measurements only:
		*
		*   1. **Dead-rule ledger.** A selector is only dead when it matches nothing
		*      in ANY view it has been observed in. The ledger persists across views
		*      (hero —session —settings —panels), so the verdict sharpens as the
		*      user moves around instead of being decided by whichever screen was open
		*      when someone pressed the button.
		*   2. **Foreign coupling health.** Selectors that name another plugin's hashed
		*      CSS-module class or undocumented `data-*` host, with a live match count — *      the difference between "still works" and "dead since their last release".
		*   3. **Conflict / redundancy checks.** Which of our declarations actually win
		*      (inline self-check) and which are no-ops (measured by disabling our own
		*      sheets and re-reading the computed value).
		*   4. **Surface inventory.** Every slot, every cross-plugin data attribute and
		*      every published contract variable, so "who owns this surface" is data
		*      rather than folklore.
		*
		* Everything is read-only apart from a synchronous disable/restore of our own
		* stylesheets, which never paints.
		*/
		/** Path/storage key for the cross-view ledger. */
		const LEDGER_KEY = "harness-ui-harmonizer.audit-ledger";
		/**
		* Foreign-plugin markers we know we (or a sibling) reach into.
		*
		* Two corrections measured 2026-09-30:
		*   - `data-dsh-*` is NOT a better-sidebar private hook: the PRODUCT uses that
		*     namespace itself (`data-dsh-automatic-focus` is written by the shell and
		*     read by its theme CSS), so it is registered as a harness hook. Reporting it
		*     as a third-party coupling pointed the blame at the wrong owner and inflated
		*     that owner's match count.
		*   - the old `market-hash` entry (`.eGUBIq_` / `.Pz1RTq_`) matched NOTHING in the
		*     installed `dshmarket` — a dead registration that three documents then
		*     repeated as current fact. Removed rather than kept "for history": the
		*     Doctor's job is to report what actually bites.
		*/
		const FOREIGN_PATTERNS = [
			{
				id: "better-sidebar-hash",
				owner: "dsh-better-sidebar",
				test: /\.nArs4W_[A-Za-z0-9_]+/gu
			},
			{
				id: "harness-data-hooks",
				owner: "harness (product)",
				test: /\[data-dsh-[a-z-]+\]/gu
			},
			{
				id: "widgets-hash",
				owner: "dsh-widgets",
				test: /(?:\.dsx-[a-z-]+|--dsx-[a-z-]+)/gu
			},
			{
				id: "widgets-data",
				owner: "dsh-widgets",
				test: /\[data-dsx-[a-z-]+\]/gu
			},
			{
				id: "notification-hash",
				owner: "dsh-notification",
				test: /\.dsh_notification_[a-z_]+/gu
			},
			{
				id: "genui-data",
				owner: "@omdsh-dev/dsh-genui",
				test: /\[data-genui[a-z-]*\]/gu
			}
		];
		/**
		* Read the cross-view ledger.
		* @returns the ledger (empty on any storage failure).
		*/
		function readLedger() {
			try {
				const raw = localStorage.getItem(LEDGER_KEY);
				if (raw === null) return { views: {} };
				const parsed = JSON.parse(raw);
				return typeof parsed.views === "object" && parsed.views !== null ? parsed : { views: {} };
			} catch {
				return { views: {} };
			}
		}
		/**
		* Record this view's matched selectors into the ledger.
		* @param view - view name (e.g. `hero`, `settings-general`).
		* @param matched - selectors that matched at least one element.
		* @param total - selectors evaluated in this view.
		*/
		function writeLedger(view, matched, total) {
			try {
				const ledger = readLedger();
				ledger.views[view] = {
					matched: [...matched],
					total
				};
				localStorage.setItem(LEDGER_KEY, JSON.stringify(ledger));
			} catch {}
		}
		/** Clear the ledger (offered in the UI so a stale verdict can be discarded). */
		function resetLedger() {
			try {
				localStorage.removeItem(LEDGER_KEY);
			} catch {}
		}
		/** Our own injected stylesheets (CSS-module tags and the tooltip tag). */
		function ourSheets() {
			const out = [];
			const isOurs = (node) => {
				if (node === null || node.nodeType !== 1) return false;
				const attrs = [...node.attributes].map((a) => `${a.name}=${a.value}`).join(" ");
				return /harmonizer|harness-ui-enhancer/iu.test(attrs);
			};
			for (const sheet of document.styleSheets) try {
				if (sheet.disabled || sheet.media.mediaText === "not all") continue;
				if (isOurs(sheet.ownerNode)) out.push({
					owner: sheet.ownerNode.dataset.pluginCss ?? "inline",
					sheet
				});
			} catch {}
			for (const sheet of document.adoptedStyleSheets ?? []) try {
				if (sheet.disabled || sheet.media.mediaText === "not all") continue;
				if ([...sheet.cssRules].some((r) => (r.cssText ?? "").includes("--enhancer-content-width") || (r.cssText ?? "").includes(".enhc-"))) out.push({
					owner: "adoptedStyleSheet",
					sheet
				});
			} catch {}
			return out;
		}
		/**
		* Walk every rule of our sheets.
		* @param visit - called with each style rule's selector list, text and media.
		*/
		function eachRule(visit) {
			const walk = (rules, media) => {
				for (const rule of rules) {
					const anyRule = rule;
					if (anyRule.selectorText !== void 0) visit(anyRule.selectorText, anyRule.cssText, media);
					if (anyRule.cssRules !== void 0 && anyRule.cssRules.length > 0) walk(anyRule.cssRules, anyRule.conditionText !== void 0 && anyRule.selectorText === void 0 ? media === null ? anyRule.conditionText : `${media} && ${anyRule.conditionText}` : media);
				}
			};
			for (const { sheet } of ourSheets()) try {
				walk(sheet.cssRules, null);
			} catch {}
		}
		/**
		* Split a selector list on its TOP-LEVEL commas only.
		*
		* `selectorText` is a serialized list, so a naive `split(',')` tears apart
		* `:has(> [data-slot='main'], > [data-slot='conversation'])` into fragments that
		* match nothing and are then reported as dead rules —a false positive the first
		* probe run produced (measured: one such fragment appeared in the "matched" list
		* while its sibling was counted as dead).
		* @param selectorText - the rule's selector list.
		* @returns the individual selectors, trimmed.
		*/
		function splitSelectors(selectorText) {
			const out = [];
			let depth = 0;
			let quote = null;
			let start = 0;
			for (let i = 0; i < selectorText.length; i++) {
				const ch = selectorText[i];
				if (quote !== null) {
					if (ch === quote) quote = null;
					continue;
				}
				if (ch === "\"" || ch === "'") {
					quote = ch;
					continue;
				}
				if (ch === "(" || ch === "[") depth++;
				else if (ch === ")" || ch === "]") depth--;
				else if (ch === "," && depth === 0) {
					out.push(selectorText.slice(start, i).trim());
					start = i + 1;
				}
			}
			out.push(selectorText.slice(start).trim());
			return out.filter((s) => s !== "");
		}
		/**
		* Count matches for one selector without throwing on un-queryable syntax.
		* @param selector - a single selector (no comma).
		* @returns element count, or -1 when the selector cannot be evaluated.
		*/
		function countMatches(selector) {
			try {
				return document.querySelectorAll(selector).length;
			} catch {
				return -1;
			}
		}
		/**
		* Audit our own rules in the current view and merge the result into the ledger.
		* @param view - view name.
		* @returns the per-view verdict plus the cross-view verdict.
		*/
		function auditRules(view) {
			const seen = /* @__PURE__ */ new Set();
			const matched = /* @__PURE__ */ new Set();
			const dead = [];
			const unqueryable = [];
			eachRule((selectorText, _cssText, media) => {
				for (const selector of splitSelectors(selectorText)) {
					if (seen.has(selector)) continue;
					seen.add(selector);
					const count = selector.includes("::") ? -1 : countMatches(selector);
					if (count < 0) unqueryable.push({
						selector,
						media
					});
					else if (count === 0) dead.push({
						selector,
						media
					});
					else matched.add(selector);
				}
			});
			const total = matched.size + dead.length;
			writeLedger(view, [...matched], total);
			const ledger = readLedger();
			const viewsSeen = Object.keys(ledger.views);
			const matchedEver = /* @__PURE__ */ new Set();
			for (const entry of Object.values(ledger.views)) for (const s of entry.matched) matchedEver.add(s);
			const deadEverywhere = [];
			if (viewsSeen.length > 1) {
				for (const row of dead) if (!matchedEver.has(row.selector)) deadEverywhere.push(row);
			}
			return {
				totalSelectors: total,
				matchedInThisView: matched.size,
				deadInThisView: dead.length,
				viewsSeen,
				unqueryable,
				deadInEveryView: deadEverywhere,
				deadRowsInThisView: dead
			};
		}
		/**
		* Inventory selectors that couple us to another plugin's private surface.
		* @returns one row per (plugin, selector) with a live match count.
		*/
		function auditCouplings() {
			const rows = /* @__PURE__ */ new Map();
			eachRule((selectorText) => {
				for (const pattern of FOREIGN_PATTERNS) {
					if (!new RegExp(pattern.test.source, "gu").test(selectorText)) continue;
					for (const selector of splitSelectors(selectorText)) {
						const occurrences = (selector.match(new RegExp(pattern.test.source, "gu")) ?? []).length;
						if (occurrences === 0) continue;
						const key = `${pattern.id}|${selector}`;
						const existing = rows.get(key);
						if (existing !== void 0) {
							existing.occurrences += occurrences;
							continue;
						}
						rows.set(key, {
							plugin: pattern.owner,
							kind: pattern.id,
							selector,
							matches: countMatches(selector),
							occurrences
						});
					}
				}
			});
			return [...rows.values()].sort((a, b) => a.matches - b.matches);
		}
		/**
		* Inventory every surface on the page: slots, cross-plugin data attributes,
		* published contract variables and surfaces other plugins declared to us.
		* @param service - the live contract service, when available.
		* @returns sorted surface rows.
		*/
		function auditSurfaces(service) {
			const rows = [];
			const slots = /* @__PURE__ */ new Map();
			for (const el of document.querySelectorAll("[data-slot]")) {
				const name = el.getAttribute("data-slot") ?? "";
				slots.set(name, (slots.get(name) ?? 0) + 1);
			}
			for (const [name, count] of slots) rows.push({
				kind: "slot",
				name,
				count,
				detail: ""
			});
			const attrs = /* @__PURE__ */ new Map();
			for (const el of document.querySelectorAll("*")) for (const attr of el.attributes) {
				if (!/^data-(dsh|dsx|genui|duc|enhc)/u.test(attr.name)) continue;
				attrs.set(attr.name, (attrs.get(attr.name) ?? 0) + 1);
			}
			for (const [name, count] of attrs) rows.push({
				kind: "data-attribute",
				name,
				count,
				detail: ""
			});
			const root = getComputedStyle(document.documentElement);
			for (const [key, name] of Object.entries(VARS)) rows.push({
				kind: "contract-variable",
				name,
				count: 1,
				detail: root.getPropertyValue(name).trim() || "(unset)",
				...key === "" ? {} : {}
			});
			const declared = service?.surfaces() ?? [];
			for (const surface of declared) rows.push({
				kind: "declared-surface",
				name: surface.id,
				count: 1,
				detail: `${surface.role}${surface.occupies === void 0 ? "" : ` · ${surface.occupies}`}`
			});
			return rows;
		}
		/**
		* Check whether our declarations are the ones in effect.
		*
		* Two honest tests, no CSSOM guessing:
		* - **inline self-check**: a property we set inline must read back as we set it;
		* - **redundancy test**: disabling our own sheets must CHANGE the computed value
		*   of a contested property, otherwise our rule achieves nothing the product
		*   (or another plugin) already achieves.
		* @param probes - selector/property pairs worth contesting.
		* @returns findings.
		*/
		function auditConflicts(probes) {
			const rows = [];
			const inlineTargets = [];
			for (const el of [document.documentElement, document.body]) for (const name of el.style) if (/^--(?:enhc|enhancer)-/.test(name)) inlineTargets.push([el, name]);
			for (const [el, name] of inlineTargets) {
				const ours = el.style.getPropertyValue(name).trim();
				const winner = getComputedStyle(el).getPropertyValue(name).trim();
				if (winner === "" && ours !== "") rows.push({
					property: name,
					target: el === document.body ? "body (inline)" : "html (inline)",
					ours,
					winner,
					verdict: "someone-else-wins"
				});
			}
			const sheets = ourSheets();
			for (const probe of probes) {
				const el = document.querySelector(probe.target);
				if (el === null) continue;
				const before = getComputedStyle(el).getPropertyValue(probe.property);
				const disabled = [];
				let without;
				try {
					for (const { sheet } of sheets) {
						disabled.push(sheet.disabled);
						sheet.disabled = true;
					}
					without = getComputedStyle(el).getPropertyValue(probe.property);
				} finally {
					for (const [i, previous] of disabled.entries()) sheets[i].sheet.disabled = previous;
				}
				const after = getComputedStyle(el).getPropertyValue(probe.property);
				if (before === after && before === without) rows.push({
					property: probe.property,
					target: probe.target,
					ours: before || "(none)",
					winner: without || "(none)",
					verdict: "redundant"
				});
				else if (before !== after) rows.push({
					property: probe.property,
					target: probe.target,
					ours: before,
					winner: after,
					verdict: "someone-else-wins"
				});
			}
			return rows;
		}
		/** Properties worth contesting, derived from the measured 0.1.5 conflicts. */
		const CONFLICT_PROBES = [
			{
				target: "[data-input-scroll]",
				property: "font-size"
			},
			{
				target: "[data-slot='conversation.header'] > header",
				property: "background-color"
			},
			{
				target: "[data-slot='conversation.header'] > header",
				property: "min-height"
			},
			{
				target: "[data-slot='conversation.session']",
				property: "margin-right"
			},
			{
				target: "[class$='_flowItem']",
				property: "content-visibility"
			},
			{
				target: "body",
				property: "--dsw-font-markdown-base"
			},
			{
				target: "html",
				property: "--dsw-font-family"
			}
		];
		/**
		* Run the whole audit in the current view.
		* @param options - the live contract service and the view name.
		* @returns the report, ready to render or export.
		*/
		function runDoctor(options) {
			const root = getComputedStyle(document.documentElement);
			return {
				contractVersion: "1.1",
				at: (/* @__PURE__ */ new Date()).toISOString(),
				url: location.origin === "null" ? location.protocol : location.origin,
				view: options.view,
				material: {
					glassAware: options.service?.glassAware() ?? false,
					solidFill: root.getPropertyValue("--enhc-solid-fill").trim(),
					surfaceSolid: root.getPropertyValue(VARS.surfaceSolid).trim()
				},
				rules: auditRules(options.view),
				couplings: auditCouplings(),
				surfaces: auditSurfaces(options.service),
				conflicts: auditConflicts(CONFLICT_PROBES)
			};
		}
		/**
		* Render the report as Markdown for a GitHub issue or a README table.
		* @param report - the report to serialize.
		* @returns Markdown text.
		*/
		function reportToMarkdown(report) {
			const lines = [];
			lines.push(`# Harmony Doctor report`, "", `- generated: ${report.at}`, `- url: ${report.url}`, `- view: ${report.view}`, `- contract: ${report.contractVersion}`, `- material: ${report.material.glassAware ? "translucent (glass)" : "opaque"} (solid-fill: ${report.material.solidFill || "unset"})`, "");
			lines.push(`## Rules`);
			lines.push(`- total selectors: ${report.rules.totalSelectors}`);
			lines.push(`- matched in this view: ${report.rules.matchedInThisView}`);
			lines.push(`- dead in this view: ${report.rules.deadInThisView}`);
			lines.push(`- views observed: ${report.rules.viewsSeen.join(", ")}`);
			lines.push(`- excluded from DOM counts: ${report.rules.unqueryable.length}`);
			lines.push(`- dead in EVERY observed view: ${report.rules.viewsSeen.length > 1 ? report.rules.deadInEveryView.length : "insufficient views"}`);
			if (report.rules.deadInEveryView.length > 0) {
				lines.push("", "| selector | media |", "| --- | --- |");
				for (const row of report.rules.deadInEveryView) lines.push(`| \`${row.selector}\` | ${row.media ?? "-"} |`);
			}
			lines.push("", "## Foreign couplings");
			lines.push("", "| plugin | kind | matches | selector |", "| --- | --- | --- | --- |");
			for (const row of report.couplings) lines.push(`| ${row.plugin} | ${row.kind} | ${row.matches} | \`${row.selector.replaceAll("|", "\\|")}\` |`);
			lines.push("", "## Conflicts / redundancy");
			lines.push("", "| verdict | property | target | ours | winner |", "| --- | --- | --- | --- | --- |");
			for (const row of report.conflicts) lines.push(`| ${row.verdict} | ${row.property} | \`${row.target}\` | ${row.ours} | ${row.winner} |`);
			lines.push("", "## Surfaces");
			lines.push("", "| kind | name | count | detail |", "| --- | --- | --- | --- |");
			for (const row of report.surfaces) lines.push(`| ${row.kind} | \`${row.name}\` | ${row.count} | ${row.detail} |`);
			return lines.join("\n");
		}
		//#endregion
		//#region src/client/self/doctor/view-context.ts
		/**
		* `currentView` — the ledger's view key.
		*
		* Layer: self (the Doctor is this plugin's own page). The returned strings are
		* PERSISTED as the cross-view ledger key in `doctor.ts`, so they must not be
		* renamed or re-cased: `settings` / `session` / `hero` are the vocabulary the
		* stored ledger is keyed on, and changing one silently resets its history.
		*/
		/**
		* Name the view the audit is running in, from the DOM rather than from state:
		* the ledger only becomes meaningful when the names are stable and distinct.
		* @returns a view key such as `settings`, `session` or `hero`.
		*/
		function currentView() {
			if (document.querySelector("[data-slot='settings.section']") !== null) return "settings";
			return document.querySelector("[data-slot='conversation.session'] [class*='_flowItem'], [class*='markdown']") === null ? "hero" : "session";
		}
		//#endregion
		//#region src/client/self/doctor/parts.tsx
		/**
		* Doctor page primitives — the two small presentational pieces.
		*
		* Layer: self (our own page). They carry no state and no DOM writes, so they
		* stay separate from `./view.tsx` and are re-rendered freely.
		*
		* TRUNCATION IS OWNED HERE, AND ONLY HERE (fixed 2026-09-30). The page used to
		* cut in two places: `view.tsx` sliced the conflict rows' `ours`/`winner` cells
		* at 40 chars while building the rows, and this file capped the row list at
		* {@link ROW_CAP} — so a row was silently clipped with no marker at all (the
		* cell cut), and the note below the list only ever described the ROW cap. A
		* reader could not tell a short selector from a clipped one. Both cuts now live
		* in this layer, each one is marked: the cell cut appends an ellipsis and the
		* list cut prints {@link getDoctorTruncatedNote}. Callers must not slice.
		*/
		/** The one and only row cap; callers must not slice as well. */
		const ROW_CAP = 60;
		/** The one and only character cap for a cell; callers must not slice as well. */
		const CELL_CAP = 40;
		/**
		* Clip one cell to {@link CELL_CAP} characters and mark the clip.
		*
		* The marker (an ellipsis) is part of the contract: without it the two cut
		* states are indistinguishable in the UI. The full text stays in the report and
		* in the Markdown export, so the visible cut never hides data from the reader
		* who exports.
		* @param text - the raw cell text.
		* @returns the text, clipped with a trailing ellipsis when it was too long.
		*/
		function clipCell(text) {
			return text.length > CELL_CAP ? `${text.slice(0, CELL_CAP)}…` : text;
		}
		/**
		* A titled list of `<selector> · matches` rows, capped at {@link ROW_CAP}
		* entries with an explicit truncation note below it. Cell text longer than
		* {@link CELL_CAP} is clipped here too, with its own note, so every cut this
		* page makes is announced exactly once.
		* @param props.title - block heading.
		* @param props.rows - the row pairs; an empty array renders the empty text.
		* @param props.empty - text shown when there are no rows.
		* @returns the block element.
		*/
		function RowList({ title, rows, empty }) {
			const truncated = rows.length > ROW_CAP;
			const shown = truncated ? rows.slice(0, ROW_CAP) : rows;
			const clippedCells = shown.some((row) => row.left.length > CELL_CAP || row.right.length > CELL_CAP);
			return react.createElement("div", { className: "enhc-doctor-block" }, [
				react.createElement("h3", {
					key: "h",
					className: "enhc-doctor-h3"
				}, title),
				rows.length === 0 ? react.createElement("p", {
					key: "e",
					className: "enhc-doctor-empty"
				}, empty) : react.createElement("div", {
					key: "l",
					className: "enhc-doctor-rows"
				}, shown.map((row, i) => react.createElement("div", {
					key: `${i}-${row.left}`,
					className: "enhc-doctor-row"
				}, [react.createElement("code", {
					key: "l",
					className: "enhc-doctor-code"
				}, clipCell(row.left)), react.createElement("span", {
					key: "r",
					className: row.tone === "warn" ? "enhc-doctor-right enhc-warn" : "enhc-doctor-right"
				}, clipCell(row.right))]))),
				truncated ? react.createElement("p", {
					key: "t",
					className: "enhc-doctor-empty"
				}, getDoctorTruncatedNote(ROW_CAP, rows.length)) : null,
				clippedCells ? react.createElement("p", {
					key: "c",
					className: "enhc-doctor-empty"
				}, getDoctorTruncatedCellsNote(CELL_CAP)) : null
			]);
		}
		//#endregion
		//#region src/client/self/doctor/compatibility-view.tsx
		const labels = {
			native: ["保留原样", "Original"],
			standard: ["标准", "Standard"],
			enhanced: ["增强", "Enhanced"],
			inherit: ["跟随默认", "Use default"]
		};
		const names = {
			stage: ["中栏", "Page"],
			tile: ["信息卡片", "Dashboard cards"],
			compact: ["小型卡片", "Compact cards"],
			grid: ["卡片组", "Card grid"],
			trigger: ["输入栏按钮", "Composer controls"],
			title: ["页标题", "Title"],
			intro: ["简介", "Introduction"],
			injected: ["补全标题", "Added title"],
			decoration: ["标题装饰", "Title decoration"],
			card: ["卡片", "Cards"],
			row: ["设置行", "Rows"],
			label: ["标签", "Labels"],
			description: ["行说明", "Descriptions"],
			icon: ["图标", "Icons"],
			action: ["操作按钮", "Actions"]
		};
		const metrics = {
			backgroundColor: ["背景色", "Background"],
			height: ["高度", "Height"],
			columnGap: ["间距", "Gap"],
			fontSize: ["字号", "Font size"],
			lineHeight: ["行高", "Line height"],
			fontWeight: ["字重", "Weight"],
			borderTopLeftRadius: ["圆角", "Corner radius"],
			paddingInlineStart: ["横向内边距", "Side padding"],
			paddingBlockStart: ["纵向内边距", "Vertical padding"],
			color: ["文字颜色", "Text color"]
		};
		function Example({ active, lang }) {
			const t = (zh, en) => lang === 0 ? zh : en;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
				className: "enhc-examples",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: t("对比三档效果", "Compare levels") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "enhc-trio",
						children: modes.map((level) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							"data-current": active === level,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "enhc-mini",
									"aria-hidden": "true",
									"data-enhc-surface": permits(level, "stage") ? "stage" : void 0,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										"data-enhc-surface": permits(level, "grid") ? "grid" : void 0,
										children: [0, 1].map((i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											"data-enhc-surface": permits(level, "compact") ? "compact" : void 0,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {})]
										}, i))
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: labels[level][lang] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: level === "native" ? t("沿用插件外观", "Plugin styles") : level === "standard" ? t("对齐页面底色", "Match the page") : t("再对齐卡片与间距", "Also align cards and gaps") })
							]
						}, level))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("中栏卡片示意。输入栏按钮在标准档已对齐，增强档不会再放大。", "Illustrative card layout. Composer buttons are already aligned in Standard and stay the same in Enhanced.") })
				]
			});
		}
		function CompatibilityView({ config, children }) {
			const [, refresh] = react.useReducer((n) => n + 1, 0);
			react.useEffect(() => config.subscribe(refresh), [config]);
			react.useEffect(() => config.watchOwners(refresh), [config]);
			const lang = isZh() ? 0 : 1;
			const t = (zh, en) => lang === 0 ? zh : en;
			const rows = config.rows();
			const select = (id, label, current) => {
				const levels = id === null ? [...modes] : ["inherit", ...modes];
				return react.createElement(SelectControl, {
					options: levels.map((key) => ({
						id: key,
						label: labels[key][lang]
					})),
					value: current,
					ariaLabel: label,
					onChange: (next) => config.choose(id, next)
				});
			};
			const main = t("默认协调程度", "Default compatibility");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "enhc-preferences",
				"aria-label": main,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "enhc-preference-group",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "enhc-preference",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: main }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: config.defaultMode === "native" ? t("保留插件原有外观。全局字体和窗口布局单独设置。", "Keep plugin styles. Global fonts and window layout are separate.") : config.defaultMode === "standard" ? t("对齐中栏底色、输入栏按钮和设置文字，保留插件内部排版。", "Match page backgrounds, composer controls and settings text. Keep the internal layout.") : t("在标准基础上，统一成组卡片的圆角和间距、设置行的留白，收起重复装饰。", "Also align card corners, gaps and settings rows, and hide redundant decoration.") })] }), select(null, main, config.defaultMode)]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Example, {
							active: config.defaultMode,
							lang
						})]
					}),
					!config.saved && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						children: t("浏览器未能保存。这次选择仅在当前页面生效。", "Could not save this change. It applies to this page only.")
					}),
					children,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("按插件选择", "Plugin overrides") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
						t("跟随默认的插件目前使用「", "Plugins using the default currently follow "),
						labels[config.defaultMode][lang],
						t("」。未采样时，请先打开对应页面。", ". Visit a plugin page to sample its styles.")
					] }),
					rows.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("尚未识别到社区插件。", "No community plugins detected yet.") }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "enhc-preference-group",
						children: rows.map(({ id, label, choice, inspection, defaultIcon }) => {
							const current = config.effective(id);
							const seen = inspection?.parts ?? [];
							const covered = seen.filter((part) => permits(current, part));
							const more = seen.some((part) => minimumLevel(part) === "enhanced");
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "enhc-preference",
								"data-enhc-owner": id,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: label }),
									label !== id && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: id }),
									defaultIcon && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("未登记专用的设置导航图标", "No custom settings navigation icon registered") }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [!inspection ? t("本次尚未采样", "Not sampled yet") : !seen.length ? t("未找到可安全调整的部件", "No safe matches") : current === "native" ? t("已保留原样", "Original styles retained") : covered.length ? t("协调范围 · ", "In scope · ") + covered.map((part) => names[part][lang]).join(t("、", ", ")) : t("当前档位保留原样", "Unchanged at this level"), inspection?.missingIntro && t(" · 缺少页面简介", " · No introduction found")] }),
									current === "enhanced" && seen.length > 0 && !more && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("与标准档相同，没有额外调整。", "Same as Standard for these parts.") }),
									inspection && inspection.differences.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
										className: "enhc-differences",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", { children: [
												t("查看样式差异", "Compare styles"),
												" · ",
												inspection.differences.length
											] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("首次采样 → 参考样式。标注的是生效所需的最低档位。", "Original sample → reference. Each line shows the minimum level.") }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", { children: inspection.differences.map((d) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [
												names[d.part][lang],
												" ",
												metrics[d.metric][lang],
												"　",
												d.before,
												" → ",
												d.target,
												" · ",
												labels[minimumLevel(d.part)][lang]
											] }, d.part + d.metric)) })
										]
									})
								] }), select(id, label + t("的协调程度", " compatibility"), choice)]
							}, id);
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/self/doctor/view.tsx
		/**
		* Harmony Doctor — the settings page.
		*
		* Layer: self (this plugin's own page inside `settings.section`). It runs the
		* audit engine on demand and renders the result inline, with a Markdown export
		* for a README table or an upstream issue. The audit ledger and plugin
		* preferences are separate. Both live locally with no model calls.
		*/
		/**
		* The audit page: a run/export/reset bar over the last report.
		* @param props.service - the harmony service the engine audits against.
		* @returns the page element.
		*/
		function DoctorView({ service, compatibility }) {
			const zh = isZh();
			const t = (cn, en) => zh ? cn : en;
			const [report, setReport] = react.useState(null);
			const run = () => {
				const samples = compatibility.rows().flatMap((row) => {
					if (!row.inspection) return [];
					return [{
						id: row.id,
						mode: compatibility.effective(row.id),
						parts: row.inspection.parts
					}];
				});
				setReport({
					...runDoctor({
						view: currentView(),
						service
					}),
					samples
				});
			};
			const exportMd = () => {
				if (report === null) return;
				const text = reportToMarkdown(report) + "\n\n## Sampled plugin parts\n" + report.samples.map((row) => "- " + row.id + " (" + row.mode + ") · " + row.parts.join(", ")).join("\n");
				const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
				const url = URL.createObjectURL(blob);
				const anchor = document.createElement("a");
				anchor.href = url;
				anchor.download = `harmony-doctor-${report.view}-${Date.now()}.md`;
				document.body.append(anchor);
				anchor.click();
				requestAnimationFrame(() => {
					anchor.remove();
					URL.revokeObjectURL(url);
				});
			};
			const reset = () => {
				resetLedger();
				setReport(null);
			};
			const risks = report?.conflicts.filter((r) => r.verdict === "someone-else-wins") ?? [];
			const unchanged = report?.conflicts.filter((r) => r.verdict === "redundant") ?? [];
			const multiple = (report?.rules.viewsSeen.length ?? 0) > 1;
			const details = report ? [
				{
					title: t("可能被覆盖的样式", "Possible overrides"),
					rows: risks.map((r) => ({
						left: r.target,
						right: r.property + " · " + r.ours + " → " + r.winner
					}))
				},
				{
					title: t("本次采样的插件与范围", "Sampled plugins and scope"),
					rows: report.samples.map((row) => {
						const scope = row.parts.filter((part) => permits(row.mode, part));
						return {
							left: row.id,
							right: row.mode === "native" ? t("保留原样", "Original") : scope.map((part) => names[part][zh ? 0 : 1]).join(zh ? "、" : ", ") || t("暂无适用调整", "No eligible parts")
						};
					})
				},
				{
					title: t("开关样式后数值相同", "Unchanged properties"),
					rows: unchanged.map((r) => ({
						left: r.target,
						right: r.property + " · " + r.winner
					}))
				},
				{
					title: multiple ? t("在 " + report.rules.viewsSeen.length + " 个视图中都未命中", "Unseen across " + report.rules.viewsSeen.length + " views") : t("当前页面未命中的规则", "Unmatched on this page"),
					rows: (multiple ? report.rules.deadInEveryView : report.rules.deadRowsInThisView).map((r) => ({
						left: r.selector,
						right: r.media || "CSS"
					}))
				},
				{
					title: t("其他插件相关规则", "Cross-plugin rules"),
					rows: report.couplings.map((r) => ({
						left: r.selector,
						right: r.plugin + " · " + getDoctorMatchCount(r.matches)
					}))
				},
				{
					title: t("插槽与界面区域", "Slots and surfaces"),
					rows: report.surfaces.map((r) => ({
						left: r.name,
						right: [
							r.kind,
							r.detail,
							r.count > 1 ? "×" + r.count : ""
						].filter(Boolean).join(" · ")
					}))
				}
			] : [];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "enhc-doctor",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsPageHeader, {
						title: getDoctorTitle(),
						intro: getDoctorDesc()
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(CompatibilityView, {
						config: compatibility,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("兼容性检查", "Compatibility check") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "enhc-panel enhc-check",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "enhc-line",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "enhc-summary",
									role: "status",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "enhc-sign",
										"data-tone": !report ? "info" : risks.length ? "warn" : "ok",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											width: "18",
											height: "18",
											viewBox: "0 0 20 20",
											stroke: "currentColor",
											strokeWidth: "1.65",
											fill: "none",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											children: !report ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
												cx: "8.5",
												cy: "8.5",
												r: "5.75"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13 13 4.25 4.25" })] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
												cx: "10",
												cy: "10",
												r: "7.5"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: risks.length ? "M10 6v5m0 3v.2" : "M6.6 10.1l2.2 2.3 4.8-5" })] })
										})
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: !report ? t("检查当前页面", "Check this page") : risks.length ? t("有 " + risks.length + " 处样式需要复核", risks.length + " styles to review") : t("当前页面未发现明显冲突", "No obvious conflicts on this page") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: !report ? t("检查样式覆盖和插件占用的区域。仅在本机运行。", "Inspect styles and occupied areas locally.") : t("设置页 · ", "Settings · ") + new Date(report.at).toLocaleTimeString(zh ? "zh-CN" : "en", {
										hour: "2-digit",
										minute: "2-digit"
									}) + " · " + (report.material.glassAware ? getDoctorGlassLabel() : getDoctorSolidLabel()) })] })]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Action, {
									primary: !report,
									onClick: run,
									children: getDoctorRunLabel()
								})]
							}), report && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "enhc-counts",
									children: [
										[t("当前命中规则", "Matched rules"), report.rules.matchedInThisView + " / " + report.rules.totalSelectors],
										[t("已采样插件", "Plugins sampled"), report.samples.length],
										[t("需复核", "To review"), risks.length]
									].map(([key, value]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: value }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: key })] }, key))
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "enhc-hint",
									children: risks.length ? t("展开复核项，找到对应区域。可将相关插件切到「保留原样」再对照。", "Review the affected areas. Switch a plugin to Original to compare.") : t("当前只统计可查询的样式。未命中的规则也可能属于其他页面，可展开查看具体范围。", "Only queryable selectors are counted. Unmatched rules may belong to other pages.")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "enhc-check-details",
									children: details.map(({ title, rows }, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
										open: i === 0 && rows.length > 0,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: rows.length })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RowList, {
											title,
											rows,
											empty: t("没有记录", "No entries")
										})]
									}, title))
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "enhc-line enhc-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Action, {
										onClick: exportMd,
										children: getDoctorExportLabel()
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										className: "enhc-text-action",
										type: "button",
										onClick: reset,
										children: getDoctorResetLabel()
									})]
								})
							] })]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesignGuide, {})
				]
			});
		}
		function Action({ primary, onClick, children }) {
			const Control = _deepseek_ai_dsh_client_ui_primitives.Button;
			if (Control) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Control, {
				type: "button",
				size: "sm",
				variant: primary ? "primary" : "outline",
				onClick,
				children
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "enhc-fallback-button",
				onClick,
				children
			});
		}
		function DesignGuide() {
			const [copied, setCopied] = react.useState("ready");
			const t = (cn, en) => isZh() ? cn : en;
			const command = "/dsh-plugin-design";
			const prompt = "/dsh-plugin-design " + t("请先阅读相关设计指引，再为我的插件选择合适的插槽和原生控件，并说明如何验证。", "Read the relevant guide, select suitable slots and native controls for my plugin, and explain how to verify them.");
			const copy = async () => {
				try {
					await navigator.clipboard.writeText(prompt);
					setCopied("ok");
				} catch {
					setCopied("manual");
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "enhc-resources",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("插件开发", "Plugin development") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "enhc-panel",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "enhc-line",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: "DSH Design Resources" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("将指引复制到新会话，让 AI 按需查阅插槽、控件源码和验收清单。", "Copy the prompt into a new chat to look up slots, component source and checks.") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Action, {
								onClick: copy,
								children: copied === "ok" ? t("已复制", "Copied") : t("复制给 AI", "Copy prompt")
							})]
						}),
						copied === "manual" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							"aria-label": t("手动复制指引", "Copy prompt manually"),
							readOnly: true,
							value: prompt,
							onFocus: (e) => e.target.select()
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: t("使用方式与来源", "Usage and source") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: command }),
								" · ",
								t("在支持技能的宿主中随插件登记。只复制，不自动发送。旧版可直接读取包内的 design/SKILL.md。", "Registered where supported. Nothing is sent automatically. Earlier hosts can read design/SKILL.md in the package.")
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
									href: "https://github.com/Physicolor/dsh-design-resources/tree/ebea66e8d4bfe57413ac11ee9f2e14013debbcb0",
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Physicolor · ebea66e"
								}),
								" · MIT · ",
								t("随插件更新，卸载时移除登记。", "Updated with the plugin and unregistered on removal.")
							] })
						] })
					]
				})]
			});
		}
		//#endregion
		//#region src/client/core/dom/layout-container.ts
		/**
		* `layoutContainer` — the ancestor that actually lays a node out.
		*
		* Layer: core (pure DOM, no React, no tokens). Shared by the settings-header
		* reconciler and anything else that has to reason about the product's slot
		* outlets, which are `display: contents` wrappers contributing no box of their
		* own. Moved verbatim out of `settings-page.ts`.
		*/
		/**
		* Walk up while a node is `display: contents`, which contributes no box of its
		* own (the product's slot outlets use it, so the flex container above is the
		* one owning the gap).
		* @param node - the element to start from (usually a header's parent).
		* @returns the first ancestor that creates a box.
		*/
		function layoutContainer(node) {
			for (let el = node; el !== null; el = el.parentElement) if (getComputedStyle(el).display !== "contents") return el;
			return null;
		}
		//#endregion
		//#region src/client/harness/settings-header/reconciler.ts
		/**
		* Align the headings of settings pages owned by Harness. A real heading
		* takes precedence, including on pages such as General with no introduction.
		* Community pages are scoped separately in plugin-parts.ts. The fallback
		* below never promotes a field description into a page introduction.
		*/
		/** The official title→description distance: the official section's own `gap`. */
		const OFFICIAL_HEAD_GAP = 12;
		const INTRO_SELECTOR = "p, [class$='_intro'], [class$='_subtitle'], [class$='_sub']";
		const NESTED_SCOPE = [
			"[class$=\"_row\"]",
			"[class$=\"_rowCard\"]",
			"[class$=\"_card\"]",
			"[class$=\"_field\"]",
			"form",
			"button",
			"[hidden]",
			"[aria-live]",
			"[role=\"status\"]",
			"[role=\"alert\"]",
			"[data-enhc-native]",
			"[data-enhc-page-header]"
		].join(",");
		function pageNode(owner, node) {
			if (node.closest("[data-slot-item]") !== owner || node.closest(NESTED_SCOPE)) return false;
			const parent = node.parentElement;
			return parent === owner || parent === owner.firstElementChild || !!(parent?.matches("header") && parent.parentElement === owner.firstElementChild);
		}
		/**
		* A cheap content digest for the header fingerprint.
		*
		* The signature used `title.textContent?.length` and therefore treated a
		* re-worded title of the SAME length as "unchanged": switching Settings →
		* Language left the page showing the previous locale's heading until the user
		* navigated away and back (measured symptom: `Settings` → `设置`, both 8 chars
		* in the nav, page title frozen in the first language). A hash of the TEXT is
		* the smallest fix — same cost class as building the signature string, exact
		* for any content change, and it keeps the fingerprint free of per-mutation
		* `getComputedStyle` work by short-circuiting on the O(1) identity checks
		* first (see the call site).
		* @param text - the title's text content (empty string for a null text node).
		* @returns a 32-bit unsigned digest of the text.
		*/
		function hashText(text) {
			let hash = 2166136261;
			for (let i = 0; i < text.length; i++) {
				hash ^= text.charCodeAt(i);
				hash = Math.imul(hash, 16777619);
			}
			return hash >>> 0;
		}
		/**
		* Applied work per section element. A plain Map (not a WeakMap) because the
		* disposer has to walk it; it stays tiny — one live settings page at a time —
		* and {@link prune} drops the nodes the panel already unmounted.
		*/
		const applied = /* @__PURE__ */ new Map();
		/**
		* Undo everything one page's record holds.
		* @param record - the record to unwind.
		* @param keepInjected - an injected `<h2>` that must survive this pass (it was
		*   just created for the page being normalized, so removing it would undo the
		*   very work being done).
		*/
		function release(record, keepInjected = null) {
			for (const node of record.stamped) node.classList.remove(TITLE_CLASS, INTRO_CLASS);
			for (const { el, previous, priority, value } of record.spaced) {
				if (el.style.marginTop !== value || el.style.getPropertyPriority("margin-top")) continue;
				if (previous) el.style.setProperty("margin-top", previous, priority);
				else el.style.removeProperty("margin-top");
			}
			if (record.injected !== null && record.injected !== keepInjected) record.injected.remove();
			record.injected = keepInjected;
			record.stamped = [];
			record.spaced = [];
		}
		/** Drop records for sections the settings panel has unmounted. */
		function prune() {
			for (const [section, record] of applied) {
				if (section.isConnected) continue;
				release(record);
				applied.delete(section);
			}
		}
		function findTitle(owner, injected) {
			for (const selector of ["h1,h2,[role=\"heading\"][aria-level=\"1\"]", "[class$=\"_title\"],[class$=\"_heading\"]"]) for (const node of owner.querySelectorAll(selector)) {
				if (node === injected || !pageNode(owner, node) || !node.textContent?.trim()) continue;
				if (node.querySelector("h1,h2,button,input,select")) continue;
				return node;
			}
			return null;
		}
		function findIntro(owner, title) {
			for (const node of owner.querySelectorAll(INTRO_SELECTOR)) {
				if (!pageNode(owner, node) || !node.textContent?.trim()) continue;
				if (node.querySelector("button,input,select,a,svg,[role=\"status\"]")) continue;
				if (title && !areSiblings(title, node)) continue;
				if (node.matches("p") && node.previousElementSibling && node.previousElementSibling !== title && !node.previousElementSibling.classList.contains("enhc-page-title")) continue;
				return node;
			}
			return null;
		}
		/**
		* Whether the two header nodes share their parent, i.e. the page laid them out
		* as the official skeleton does. Only then can the gap between them be measured
		* and corrected; a page that puts its description somewhere else is left with
		* its own layout.
		* @param title - the title node.
		* @param intro - the description node.
		* @returns true when both are siblings.
		*/
		function areSiblings(title, intro) {
			return title.parentElement !== null && title.parentElement === intro.parentElement;
		}
		/**
		* The label for a page whose own mark-up has no title: the active settings-nav
		* item (product contract: `aria-current="true"` on exactly one cell), then the
		* known intro-prefix table. Never invents prose — an unresolvable page is left
		* alone.
		* @param intro - the page's description node.
		* @returns the title text, or '' when it cannot be resolved.
		*/
		function resolveInjectedTitle(intro) {
			const nav = intro.closest("[role=\"dialog\"]")?.querySelector("nav button[aria-current=\"true\"]");
			const name = nav?.querySelector("[class$=\"_navLabel\"]")?.textContent?.trim() || nav?.textContent?.trim();
			if (name && name.length < 96) return name;
			const text = (intro.textContent ?? "").trim();
			return getKnownTitles().find(([prefix]) => text.startsWith(prefix))?.[1] ?? "";
		}
		/**
		* Mark one page's header and give it the official geometry.
		*
		* Idempotent, additive and reversible by construction: existing nodes only lose
		* the classes and inline spacing we added, the injected `<h2>` is ours to remove,
		* and nothing is moved or re-parented (a foreign React tree must never see a
		* wrapper it did not render).
		* @param section - the `settings.section` root.
		*/
		function normalizeSection(section, owner) {
			const record = applied.get(section) ?? {
				stamped: [],
				injected: null,
				spaced: [],
				title: null,
				intro: null,
				signature: ""
			};
			let title = findTitle(owner, record.injected);
			const intro = findIntro(owner, title);
			if (!title) {
				const label = ![...owner.querySelectorAll("h1,h2,[role=\"heading\"]")].some((node) => node !== record.injected && pageNode(owner, node)) && intro && resolveInjectedTitle(intro);
				if (!intro?.parentElement || !label) {
					release(record);
					applied.delete(section);
					return;
				}
				const heading = record.injected ?? document.createElement("h2");
				if (heading.textContent !== label) heading.textContent = label;
				if (heading.parentElement !== intro.parentElement) intro.parentElement.insertBefore(heading, intro);
				record.injected = heading;
				title = heading;
			}
			const siblings = !!intro && areSiblings(title, intro);
			const container = layoutContainer(title.parentElement);
			const containerGap = container === null ? 0 : Number.parseFloat(getComputedStyle(container).rowGap);
			const gapCorrection = Number.isFinite(containerGap) ? OFFICIAL_HEAD_GAP - containerGap : OFFICIAL_HEAD_GAP;
			const containerInset = container === null ? 0 : (Number.parseFloat(getComputedStyle(container).paddingTop) || 0) + (Number.parseFloat(getComputedStyle(container).borderTopWidth) || 0);
			const signature = `${siblings}|${containerGap}|${containerInset}|${hashText(title.textContent ?? "")}`;
			if (record.title === title && record.intro === intro && record.signature === signature) return;
			release(record, title === record.injected ? title : null);
			title.classList.add(TITLE_CLASS);
			record.stamped = [title];
			if (intro) {
				intro.classList.add(INTRO_CLASS);
				record.stamped.push(intro);
			}
			record.title = title;
			record.intro = intro;
			record.signature = signature;
			const space = (el, value) => {
				const previous = el.style.getPropertyValue("margin-top");
				const priority = el.style.getPropertyPriority("margin-top");
				el.style.marginTop = value + "px";
				record.spaced.push({
					el,
					previous,
					priority,
					value: el.style.marginTop
				});
			};
			if (siblings && intro && Math.abs(gapCorrection) > .01) space(intro, gapCorrection);
			if (container && owner.contains(container) && !title.previousElementSibling && containerInset > .01 && containerInset <= 24) space(title, -containerInset);
			applied.set(section, record);
		}
		/**
		* Mount the settings-page header normalizer.
		*
		* Re-scans on DOM/attribute changes (the settings panel renders its section
		* lazily and swaps it on navigation). Ignore changes outside the settings
		* surface, especially timed widgets, panel transitions and streaming text.
		* @returns disposer that removes every class, inline spacing and injected title.
		*/
		function mountSettingsPageHeaders() {
			const scan = () => {
				const section = document.querySelector("[data-slot='settings.section']");
				const host = section?.querySelector(":scope > [data-slot-item]");
				const module = host?.getAttribute("data-plugin") ?? "";
				if (section && host && module.startsWith("@deepseek-ai/")) normalizeSection(section, host);
				else if (section) {
					const record = applied.get(section);
					if (record) {
						release(record);
						applied.delete(section);
					}
				}
				prune();
			};
			scan();
			let frame = 0;
			const schedule = () => {
				if (frame !== 0) return;
				frame = window.requestAnimationFrame(() => {
					frame = 0;
					scan();
				});
			};
			const sectionSelector = "[data-slot=\"settings.section\"]";
			const observer = new MutationObserver((records) => {
				if (frame) return;
				for (const record of records) {
					if (record.target instanceof Element && record.target.closest("[data-slot=\"settings.section\"],[role=\"dialog\"] nav")) return schedule();
					if (record.type !== "childList") continue;
					for (const el of [...record.addedNodes, ...record.removedNodes]) if (el instanceof Element && (el.matches(sectionSelector) || el.childElementCount && el.querySelector(sectionSelector))) return schedule();
				}
			});
			observer.observe(document.body, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: [
					"class",
					"aria-current",
					"aria-expanded"
				]
			});
			return () => {
				if (frame !== 0) window.cancelAnimationFrame(frame);
				observer.disconnect();
				for (const [section, record] of applied) {
					release(record);
					applied.delete(section);
				}
			};
		}
		//#endregion
		//#region src/client/harness/chrome/menu-anchor.ts
		/**
		* Popup width follows its row — a portalled menu is pinned to the row that opened it.
		*
		* Layer: harness/chrome (DOM behaviour aimed at the DSH shell's own chrome).
		* Seams: the official slot seats `[data-slot='settings.launcher']` /
		* `[data-slot='settings.trigger']` plus the trigger's `aria-haspopup` /
		* `aria-expanded` state. No private (hashed) class names are read.
		*
		* The product's `Menu` primitive renders a portalled dropdown card whose width is
		* content-driven: the shipped `_list_` recipe is `min-width:218px;
		* max-width:360px`, so a menu opened from a full-width sidebar row lands NARROWER
		* than the row it hangs from. Measured on the desktop account menu (settings
		* launcher seat, `settings.launcher`): the row is the sidebar's full 256px while
		* the 设置 / 意见反馈 / 退出登录 card painted 218px — an obvious "the popup does
		* not belong to this row" seam.
		*
		* This adapter closes that seam for the sidebar's own rows: when a portalled menu
		* opens from a trigger registered in the settings-launcher seat, the card is
		* pinned to the trigger row's width (and therefore shares its left AND right
		* edge). Everything is scoped to that seat — the composer's model/permission
		* pickers and every other menu keep their own recipe untouched.
		*
		* Why JS and not CSS: the portal destroys the DOM relationship (the card is a
		* child of `<body>`, the row lives in the sidebar), and the card carries no
		* owner class when the account plugin leaves `listClassName` unset. The one
		* stable contract at popup time is the OPEN TRIGGER — `aria-haspopup` +
		* `aria-expanded="true"` — plus the slot its row was registered into.
		*/
		/** Seats whose rows own a full-width popup. */
		const LAUNCHER_SEATS = ["[data-slot='settings.launcher']", "[data-slot='settings.trigger']"];
		/** Our marker on a card we sized (removed again on dispose). */
		const MARKER = "data-enhc-anchor-width";
		/** Inline properties this adapter writes, for exact removal. */
		const OWNED_PROPERTIES = [
			"width",
			"min-width",
			"max-width",
			"box-sizing"
		];
		/**
		* The row a just-opened portalled menu belongs to.
		*
		* The primitive does not link the two nodes (no `aria-controls`, the card is
		* portalled to `<body>`), so the open trigger is the link. Triggers outside the
		* launcher seats are ignored — those menus are not row-shaped.
		*
		* DIALOG TRIGGERS ARE EXCLUDED (fixed 2026-09-30). The seat check alone was not
		* enough: `[data-slot='settings.trigger']` holds the shell's own settings button,
		* whose `aria-haspopup` is `dialog` and whose `aria-expanded` is `true` for as
		* long as the settings dialog is open. The old selector `[aria-haspopup]
		* [aria-expanded='true']` therefore matched it while that dialog was up, and any
		* menu opened on a settings page was force-pinned to the sidebar button's width
		* (and marked `data-enhc-anchor-width`) — a third-party plugin resizing the
		* product's own popups. Accept only MENU triggers: the modern spelling `menu`,
		* plus the legacy boolean `true` that older primitives used.
		* @returns the trigger element, or null when the open menu is not a row menu.
		*/
		function openRowTrigger() {
			const selector = "[aria-haspopup='menu'][aria-expanded='true'], [aria-haspopup='true'][aria-expanded='true']";
			for (const seat of LAUNCHER_SEATS) {
				const seatEl = document.querySelector(seat);
				if (seatEl === null) continue;
				const trigger = seatEl.querySelector(selector);
				if (trigger instanceof HTMLElement) return trigger;
			}
			return null;
		}
		/**
		* Pin one portalled menu card to the width of the row that opened it.
		* @param card - the `[role='menu']` element the primitive just mounted.
		*/
		function alignCard(card) {
			const trigger = openRowTrigger();
			if (trigger === null) return;
			const width = Math.round(trigger.getBoundingClientRect().width);
			if (!(width > 0)) return;
			card.style.boxSizing = "border-box";
			card.style.width = `${width}px`;
			card.style.minWidth = `${width}px`;
			card.style.maxWidth = `${width}px`;
			card.setAttribute(MARKER, String(width));
		}
		/**
		* Mount the row-width adapter.
		*
		* A MutationObserver on `document.body` sees the portal mount; the card is
		* already positioned by the primitive's layout effect at that point, so
		* re-measuring the row is free of layout thrash (one rect read per open).
		*
		* State is per mount: the set of cards we wrote to lives in this closure, so a
		* second mount cannot release the first instance's cards (and vice versa) —
		* only this instance's disposer clears exactly its own inline widths.
		* @returns disposer that clears the inline width from any card still mounted.
		*/
		function mountMenuAnchorWidth() {
			/** Menus this instance wrote to. Closed menus leave the document, so it is pruned. */
			const touched = /* @__PURE__ */ new Set();
			const inspect = (node) => {
				if (!(node instanceof HTMLElement)) return;
				if (node.matches("[role='menu']")) {
					touched.add(node);
					alignCard(node);
					return;
				}
				for (const card of node.querySelectorAll("[role='menu']")) {
					touched.add(card);
					alignCard(card);
				}
			};
			const observer = new MutationObserver((records) => {
				for (const record of records) for (const node of record.addedNodes) inspect(node);
				for (const card of touched) if (!card.isConnected) touched.delete(card);
			});
			observer.observe(document.body, { childList: true });
			return () => {
				observer.disconnect();
				for (const card of touched) {
					for (const property of OWNED_PROPERTIES) card.style.removeProperty(property);
					card.removeAttribute(MARKER);
				}
				touched.clear();
			};
		}
		//#endregion
		//#region src/client/harness/chrome/style-keeper.ts
		const GRACE_MS = 500;
		function stylesheetOwner(id, claimant, live) {
			if (!claimant || !id) return "";
			const matches = live.filter((name) => {
				const base = name.split("/").at(-1);
				return id === base + "-style" || id === base + "-styles";
			});
			return matches.length === 1 && matches[0] !== claimant.replace(/\/client$/, "") ? matches[0] : "";
		}
		function mountStyleKeeper(config) {
			const timers = /* @__PURE__ */ new Set();
			const repaired = /* @__PURE__ */ new Map();
			const live = () => config.rows(true).map((row) => row.id);
			const reconcile = () => {
				if (!repaired.size) return;
				const owners = live();
				for (const [tag, owner] of repaired) {
					if (tag.isConnected && owners.includes(owner) && config.effective(owner) !== "native") continue;
					repaired.delete(tag);
					tag.remove();
				}
			};
			const observer = new MutationObserver((records) => {
				for (const record of records) for (const node of record.removedNodes) {
					if (!(node instanceof HTMLStyleElement) || node.isConnected || node.disabled || !node.id || node.hasAttribute("data-plugin-css") || !node.dataset.plugin) continue;
					repaired.delete(node);
					const owner = stylesheetOwner(node.id, node.dataset.plugin, live());
					if (!owner || config.effective(owner) === "native") continue;
					const timer = window.setTimeout(() => {
						timers.delete(timer);
						if (node.isConnected || !node.textContent || document.getElementById(node.id) || config.effective(owner) === "native" || stylesheetOwner(node.id, node.dataset.plugin, live()) !== owner) return;
						const tag = document.createElement("style");
						tag.id = node.id;
						tag.media = node.media;
						if (node.nonce) tag.nonce = node.nonce;
						tag.textContent = node.textContent;
						repaired.set(tag, owner);
						document.head.appendChild(tag);
					}, GRACE_MS);
					timers.add(timer);
				}
			});
			observer.observe(document.head, { childList: true });
			observer.observe(document.body, { childList: true });
			const stop = config.subscribe(reconcile);
			const unwatch = config.watchOwners(reconcile);
			return () => {
				observer.disconnect();
				stop();
				unwatch();
				for (const timer of timers) window.clearTimeout(timer);
				for (const [tag] of repaired) tag.remove();
				repaired.clear();
				timers.clear();
			};
		}
		//#endregion
		//#region src/client/harness/chrome/frame-track.ts
		/**
		* The AppFrame track's animation gate — a root class while the window is being resized.
		*
		* Layer: harness/chrome (DOM behaviour aimed at the DSH shell's own chrome).
		* Seams: the `<html>` root class the harness stylesheet keys on
		* (`harness/frame-column-transition.module.css`), i.e. our own root class plus the
		* window `resize` event — no private class names, no product internals.
		*
		* DSH 0.2.0 puts the frame's `transition: grid-template-columns …` behind
		* `[data-animating]`, and the component sets that attribute in a
		* `useLayoutEffect` on the SAME commit that writes the new inline track. CSS
		* Transitions start from the before-change style, which at that moment still
		* has `transition-property: all; duration: 0s` — so no transition ever starts
		* and the conversation column snaps to its new width in one frame (measured:
		* 1640px -> 776px in a single frame, no transitionrun/start/end on the frame,
		* `data-animating` cleared 600ms later by the component's fallback timer).
		*
		* The stylesheet (frame-column-transition.module.css) therefore keeps the transition
		* on the frame permanently. That is safe for every case the product itself excludes
		* (its `[data-dragging]` / `[data-rightbar-instant]` /
		* `[data-rightbar-fullscreen]` rules are more specific), EXCEPT the one it
		* guards in JS: a viewport change (`viewportChanged` in AppFrame skips
		* `setAnimating`), where an eased track would make the columns lag the window
		* edge while the user drags it.
		*
		* This module owns exactly that exception: while the window is being resized,
		* `<html>` carries `enhc-window-resizing` and the frame's transition is off.
		* The class is held for a settle window after the last resize event, because
		* the resize burst and the grid write are not ordered (the first event of a
		* drag can arrive after React already committed the new track) — a short hold
		* keeps the tail of a drag instant instead of easing.
		*/
		/** Root class the stylesheet keys the "no transition" rule on. */
		const RESIZE_CLASS = "enhc-window-resizing";
		/** How long the class outlives the last resize event. */
		const RESIZE_SETTLE_MS = 240;
		/**
		* Mount the resize exception. Returns the disposer `ctx.effect` wants; the
		* class, the listener and any pending timer all go away with it.
		*/
		function mountFrameTrackTransition() {
			let timer = 0;
			const root = document.documentElement;
			const onResize = () => {
				if (!root.classList.contains(RESIZE_CLASS)) root.classList.add(RESIZE_CLASS);
				if (timer !== 0) window.clearTimeout(timer);
				timer = window.setTimeout(() => {
					timer = 0;
					root.classList.remove(RESIZE_CLASS);
				}, RESIZE_SETTLE_MS);
			};
			window.addEventListener("resize", onResize);
			return () => {
				window.removeEventListener("resize", onResize);
				if (timer !== 0) window.clearTimeout(timer);
				root.classList.remove(RESIZE_CLASS);
			};
		}
		//#endregion
		//#region src/client/harness/chrome/surface-motion.ts
		const SELECTOR = "[data-model-menu],[data-menu-material][role=\"menu\"],[role=\"dialog\"][aria-modal=\"true\"]";
		const CURRENT = "[role=\"dialog\"] nav button[aria-current=\"true\"]";
		const EASING = "cubic-bezier(.4,0,.2,1)";
		const MOTION = "enhc-surface-motion";
		const GHOST = "data-enhc-exit";
		const MARK$1 = "data-enhc-selection";
		/**
		* A menu/dialog can be removed in the click's own React commit. Its exit must
		* never delay the action, retain focus, handle events or reinsert a React node.
		* Import a bounded, inert picture into a detached template; strip IDs, portal
		* hooks, resources, editable fields and event attributes before attaching it.
		*/
		function exitFace(el) {
			if (el.querySelector("iframe,object,embed,script,video,audio,canvas,[contenteditable],input[type=\"password\"],[data-sensitive]")) return null;
			if (el.getElementsByTagName("*").length > 520) return null;
			const face = document.createElement("template").content.ownerDocument.importNode(el, true);
			face.querySelectorAll("style,link,meta,base,img,image,picture,source,textarea,input,select,form,svg use,template,foreignObject,animate,animateTransform,set").forEach((n) => n.remove());
			for (const item of [face, ...face.querySelectorAll("*")]) {
				if (item.localName.includes("-")) return null;
				for (const attr of [...item.attributes]) {
					if (/^(class|viewBox|d|x|y|width|height|r|cx|cy|points|rx|ry|stroke-width|stroke-linecap|stroke-linejoin|fill-rule|clip-rule|xmlns)$/i.test(attr.name)) continue;
					if (/^(style|fill|stroke)$/i.test(attr.name) && !/url\s*\(|image-set\s*\(/i.test(attr.value)) continue;
					item.removeAttribute(attr.name);
				}
			}
			face.inert = true;
			face.setAttribute("aria-hidden", "true");
			face.setAttribute(GHOST, "");
			return face;
		}
		function mountSurfaceMotion(config) {
			const reduced = matchMedia("(prefers-reduced-motion: reduce)");
			const root = document.documentElement;
			const enabled = () => root.classList.contains(MOTION) && !reduced.matches && !!HTMLElement.prototype.animate;
			const active = /* @__PURE__ */ new Map();
			const ghosts = /* @__PURE__ */ new Map();
			let current = null;
			let selection;
			function clearGhosts() {
				for (const [face, effect] of ghosts) {
					effect.cancel();
					face.remove();
				}
				ghosts.clear();
			}
			function clearSelection() {
				if (!selection) return;
				selection.target.removeAttribute(MARK$1);
				selection.animation.cancel();
				selection = void 0;
			}
			function followSelection() {
				const target = document.querySelector(CURRENT);
				if (target === current) return;
				const last = current;
				current = target;
				let offset = 0;
				if (selection) offset = (1 - (selection.animation.effect?.getComputedTiming().progress ?? 0)) * selection.delta;
				clearSelection();
				if (!enabled() || !target || !last?.isConnected || target.parentElement !== last.parentElement || !target.closest("[role=\"dialog\"]")?.querySelector("[data-slot=\"settings.section\"]") || !target.className.includes("_navCell") || !target.offsetHeight) return;
				const delta = last.offsetTop - target.offsetTop + offset;
				if (Math.abs(delta) < 1) return;
				target.setAttribute(MARK$1, "");
				try {
					const animation = target.animate([{ transform: "translateY(" + delta + "px)" }, { transform: "translateY(0)" }], {
						pseudoElement: "::before",
						duration: 180,
						easing: EASING
					});
					if (!(animation.effect instanceof KeyframeEffect) || animation.effect.pseudoElement !== "::before") {
						animation.cancel();
						target.removeAttribute(MARK$1);
						return;
					}
					animation.id = "enhc-settings-selection";
					selection = {
						target,
						animation,
						delta
					};
					animation.onfinish = animation.oncancel = () => {
						if (selection?.animation === animation) {
							target.removeAttribute(MARK$1);
							selection = void 0;
						}
					};
				} catch {
					target.removeAttribute(MARK$1);
				}
			}
			let triggerOwner;
			let triggerNative = false;
			let dropOrigin = 0;
			const rememberTrigger = (event) => {
				if (event instanceof KeyboardEvent && ![
					"Enter",
					" ",
					"ArrowDown",
					"ArrowUp",
					"ContextMenu"
				].includes(event.key)) return;
				if (!(event.target instanceof Element)) return;
				const raw = event.target.closest("[data-slot-item][data-plugin]")?.getAttribute("data-plugin");
				triggerOwner = ownerId(raw) || void 0;
				triggerNative = !!event.target.closest("[data-enhc-native]");
				clearTimeout(dropOrigin);
				if (triggerOwner || triggerNative) dropOrigin = window.setTimeout(() => {
					triggerOwner = void 0;
					triggerNative = false;
				}, 0);
			};
			const owns = (el, origin) => {
				if (el.closest("[data-enhc-native]")) return false;
				const raw = el.closest("[data-plugin]")?.getAttribute("data-plugin");
				if (origin && config.effective(origin) === "native") return false;
				if (!raw) return el.hasAttribute("data-menu-material") || el.hasAttribute("data-model-menu") || !!(el.previousElementSibling?.matches("[class$=\"_mask\"]") && el.parentElement?.matches("[class$=\"_overlay\"]"));
				if (raw.startsWith("@deepseek-ai/") || raw === "dsh-ui-harmonizer") return true;
				return !!ownerId(raw) && config.effective(raw) !== "native";
			};
			const resize = new ResizeObserver((entries) => {
				for (const { target } of entries) {
					const item = active.get(target);
					if (item && target.isConnected && !item.start && target.clientWidth) item.rect = target.getBoundingClientRect();
				}
			});
			function enter(el) {
				if (!enabled() || !el.isConnected || active.has(el) || el.closest("[data-enhc-exit]") || triggerNative || !owns(el, triggerOwner)) return;
				const kind = el.matches("[aria-modal=\"true\"][role=\"dialog\"]") ? "dialog" : "menu";
				const cs = getComputedStyle(el);
				if (!el.offsetWidth || !el.offsetHeight || cs.display === "none" || cs.visibility !== "visible" || el.hasAttribute("data-menu-phase") || kind === "menu" && cs.position !== "fixed" && cs.position !== "absolute" || cs.animationName !== "none" || el.getAnimations().length || cs.scale && cs.scale !== "none" || cs.opacity !== "1") return;
				const rect = el.getBoundingClientRect();
				const above = el.hasAttribute("data-model-menu") || el.getAttribute("data-anchor-side") === "top";
				const origin = kind === "dialog" ? "50% 50%" : above ? "50% 100%" : "50% 0%";
				const item = {
					el,
					kind,
					rect,
					origin,
					owner: triggerOwner,
					layer: cs.zIndex === "auto" || kind === "dialog" ? "1000" : cs.zIndex
				};
				clearGhosts();
				const mask = el.previousElementSibling;
				if (kind === "dialog" && mask instanceof HTMLElement && mask.matches("[class$=\"_mask\"]") && mask.parentElement?.matches("[class$=\"_overlay\"]") && !mask.getAnimations().length) {
					const style = getComputedStyle(mask);
					const layer = getComputedStyle(mask.parentElement).zIndex;
					if (style.opacity === "1" && style.backgroundColor !== "rgba(0, 0, 0, 0)" && layer !== "auto") {
						item.layer = layer;
						const motion = mask.animate([{ opacity: 0 }, { opacity: 1 }], {
							duration: 200,
							easing: EASING
						});
						motion.id = "enhc-scrim-in";
						item.mask = {
							color: style.backgroundColor,
							motion
						};
					}
				}
				const effect = el.animate([{
					opacity: 0,
					scale: kind === "dialog" ? ".975" : ".97",
					transformOrigin: origin
				}, {
					opacity: 1,
					scale: "1",
					transformOrigin: origin
				}], {
					duration: kind === "dialog" ? 200 : 160,
					easing: EASING
				});
				effect.id = "enhc-" + kind + "-in";
				item.start = effect;
				active.set(el, item);
				resize.observe(el);
				effect.onfinish = () => {
					item.start = void 0;
					if (el.isConnected) item.rect = el.getBoundingClientRect();
				};
			}
			function fadeOut(node, kind, opacity) {
				node.inert = true;
				node.setAttribute("aria-hidden", "true");
				node.setAttribute(GHOST, "");
				document.body.appendChild(node);
				const scale = kind === "dialog" ? .975 : kind === "menu" ? .97 : 1;
				const animation = node.animate([{
					opacity,
					scale: String(scale + (1 - scale) * opacity)
				}, {
					opacity: 0,
					scale: String(scale)
				}], {
					duration: (kind === "menu" ? 120 : 160) * opacity,
					easing: "cubic-bezier(.4,0,1,1)",
					fill: "forwards"
				});
				animation.id = "enhc-" + kind + "-out";
				ghosts.set(node, animation);
				animation.onfinish = animation.oncancel = () => {
					ghosts.delete(node);
					node.remove();
				};
			}
			function leave(item) {
				const { el, kind, rect, origin, layer } = item;
				active.delete(el);
				resize.unobserve(el);
				const opacity = item.start?.effect?.getComputedTiming().progress ?? 1;
				item.start?.cancel();
				item.mask?.motion.cancel();
				if (!enabled() || !rect.width || !rect.height || opacity < .1 || document.hidden || el.hasAttribute("data-menu-phase")) return;
				if (item.mask) {
					const scrim = document.createElement("div");
					Object.assign(scrim.style, {
						position: "fixed",
						inset: "0",
						background: item.mask.color,
						zIndex: layer,
						pointerEvents: "none"
					});
					fadeOut(scrim, "scrim", opacity);
				}
				const face = exitFace(el);
				if (!face) return;
				Object.assign(face.style, {
					position: "fixed",
					inset: "auto",
					top: rect.y + "px",
					left: rect.x + "px",
					boxSizing: "border-box",
					width: rect.width + "px",
					height: rect.height + "px",
					minWidth: "0",
					minHeight: "0",
					overflow: "hidden",
					transform: "none",
					transformOrigin: origin,
					margin: "0",
					zIndex: layer,
					pointerEvents: "none",
					userSelect: "none"
				});
				fadeOut(face, kind, opacity);
			}
			function reset() {
				clearGhosts();
				clearSelection();
				for (const item of active.values()) {
					item.start?.cancel();
					item.mask?.motion.cancel();
				}
				active.clear();
				resize.disconnect();
				current = null;
			}
			const changes = new MutationObserver((records) => {
				if (!enabled()) {
					if (active.size || selection || ghosts.size) reset();
					return;
				}
				let navigation = false;
				const arriving = /* @__PURE__ */ new Set();
				for (const record of records) {
					if (record.type === "attributes") {
						if (record.attributeName === "aria-current" && record.target instanceof Element && record.target.closest("[role=\"dialog\"] nav")) navigation = true;
						continue;
					}
					for (const node of record.addedNodes) {
						if (!(node instanceof HTMLElement) || node.hasAttribute(GHOST) || !node.isConnected) continue;
						if (node.matches(SELECTOR)) arriving.add(node);
						if (node.childElementCount) for (const el of node.querySelectorAll(SELECTOR)) arriving.add(el);
					}
				}
				for (const item of active.values()) if (!item.el.isConnected) {
					if (item.kind === "dialog") navigation = true;
					leave(item);
				}
				for (const el of arriving) {
					if (el.matches("[role=\"dialog\"]")) navigation = true;
					enter(el);
				}
				if (navigation) followSelection();
			});
			changes.observe(document.body, {
				subtree: true,
				childList: true,
				attributes: true,
				attributeFilter: ["aria-current"]
			});
			changes.observe(root, {
				attributes: true,
				attributeFilter: ["class"]
			});
			reduced.addEventListener("change", reset);
			window.addEventListener("resize", clearGhosts);
			document.addEventListener("visibilitychange", clearGhosts);
			const events = [
				"pointerdown",
				"click",
				"keydown"
			];
			for (const type of events) document.addEventListener(type, rememberTrigger, true);
			const off = config.subscribe(() => {
				for (const [el, item] of active) if (!owns(el, item.owner)) {
					item.start?.cancel();
					item.mask?.motion.cancel();
					resize.unobserve(el);
					active.delete(el);
				}
				clearGhosts();
			});
			return () => {
				changes.disconnect();
				reduced.removeEventListener("change", reset);
				window.removeEventListener("resize", clearGhosts);
				document.removeEventListener("visibilitychange", clearGhosts);
				clearTimeout(dropOrigin);
				for (const type of events) document.removeEventListener(type, rememberTrigger, true);
				off();
				reset();
			};
		}
		//#endregion
		//#region src/client/harness/chrome/history.ts
		/**
		* Let the browser skip distant, completed chat items in the modern renderer.
		* No virtualization, reparenting, transcript reads or scrollTop writes. The
		* estimate is a previous physical measurement of that exact rendered node.
		*/
		const ROOT = "[data-conversation-content][data-conversation-variant=\"main\"][data-content-phase=\"active\"]";
		const OWNER = "[data-slot=\"conversation.chat.flow\"][data-plugin=\"@deepseek-ai/dsh-client-ui-chat\"]";
		const LIST = "[data-chat-flow] > [data-slot=\"conversation.chat.flow\"][data-plugin=\"@deepseek-ai/dsh-client-ui-chat\"]";
		const ITEM = "[data-chat-turn][data-chat-flow-kind]:not([data-turn-process-hidden])";
		const SKIP = [
			"[data-enhc-native]",
			"[contenteditable]",
			"[aria-live]",
			"input",
			"textarea",
			"select",
			"iframe",
			"video",
			"audio",
			"canvas",
			"[role=\"dialog\"]",
			"[data-approval-key]",
			"[data-question-key]",
			"[data-slot-item][data-plugin]:not([data-plugin^=\"@deepseek-ai/\"])",
			"details[open]",
			"[aria-expanded=\"true\"]",
			"[aria-busy=\"true\"]"
		].join(",");
		const KINDS = /* @__PURE__ */ new Set([
			"user",
			"assistant-step",
			"turn-process",
			"turn-tail"
		]);
		const MARK = "data-enhc-history";
		const HEIGHT = "--enhc-history-height";
		/** An observer only exists while the preference and the known renderer are active. */
		function mountHistory() {
			if (typeof IntersectionObserver === "undefined" || !CSS.supports("content-visibility", "auto") || !CSS.supports("contain-intrinsic-block-size", "auto 1px")) return () => {};
			let bound = null;
			let viewport;
			let scheduled = 0;
			const observed = /* @__PURE__ */ new Set();
			const marked = /* @__PURE__ */ new Set();
			const clear = (el) => {
				if (!marked.delete(el)) return;
				el.removeAttribute(MARK);
				el.style.removeProperty(HEIGHT);
			};
			const updateItems = () => {
				if (!bound || !viewport) return;
				const rows = [...bound.children].filter((el) => el instanceof HTMLElement && el.matches(ITEM) && KINDS.has(el.dataset.chatFlowKind ?? ""));
				const recent = /* @__PURE__ */ new Set();
				for (let i = rows.length - 1; i >= 0 && recent.size < 2; i--) {
					const turn = rows[i].dataset.chatTurn;
					if (turn) recent.add(turn);
				}
				const current = new Set(rows.filter((el) => el.dataset.chatTurn && !recent.has(el.dataset.chatTurn)));
				for (const el of observed) if (!current.has(el)) {
					viewport.unobserve(el);
					observed.delete(el);
					clear(el);
				}
				for (const el of current) if (!observed.has(el)) {
					viewport.observe(el);
					observed.add(el);
				}
			};
			const children = new MutationObserver((records) => {
				let changed = false;
				for (const record of records) {
					if (record.target === bound && record.type === "childList") {
						changed = true;
						continue;
					}
					if (!marked.size || !(record.target instanceof Element)) continue;
					const row = record.target.closest("[data-enhc-history]");
					if (row && marked.has(row) && (row.matches(SKIP) || row.querySelector(SKIP))) clear(row);
				}
				if (changed) updateItems();
			});
			const reset = () => {
				children.disconnect();
				viewport?.disconnect();
				viewport = void 0;
				for (const el of marked) clear(el);
				observed.clear();
				bound = null;
			};
			const bind = () => {
				scheduled = 0;
				const list = document.querySelector(ROOT)?.querySelector(LIST);
				const scroll = list?.closest("[data-conversation-scroll]");
				if (bound === list) return;
				reset();
				if (!list || !scroll) return;
				bound = list;
				const observer = new IntersectionObserver((entries) => {
					if (viewport !== observer) return;
					for (const entry of entries) {
						const el = entry.target;
						if (entry.isIntersecting || !el.isConnected || !observed.has(el)) {
							clear(el);
							continue;
						}
						const height = entry.boundingClientRect.height;
						if (!height || marked.has(el) || el.matches(":focus-within," + SKIP) || el.querySelector(SKIP) || el.hasAttribute(MARK) || el.style.getPropertyValue(HEIGHT)) continue;
						el.style.setProperty(HEIGHT, height + "px");
						el.setAttribute(MARK, "");
						marked.add(el);
					}
				}, {
					root: scroll,
					rootMargin: Math.max(768, innerHeight) + "px 0px"
				});
				viewport = observer;
				children.observe(list, {
					subtree: true,
					childList: true,
					attributes: true,
					attributeFilter: [
						"data-enhc-native",
						"contenteditable",
						"open",
						"aria-live",
						"aria-busy",
						"aria-expanded",
						"data-plugin"
					]
				});
				updateItems();
			};
			const tree = new MutationObserver((records) => {
				if (scheduled || bound?.isConnected && bound.closest(ROOT)) return;
				if (!bound && !records.some((r) => r.type === "attributes" || [...r.addedNodes].some((el) => el instanceof Element && (el.matches(OWNER) || el.childElementCount && el.querySelector(OWNER))))) return;
				scheduled = requestAnimationFrame(bind);
			});
			tree.observe(document.body, {
				subtree: true,
				childList: true,
				attributes: true,
				attributeFilter: ["data-content-phase"]
			});
			bind();
			return () => {
				tree.disconnect();
				cancelAnimationFrame(scheduled);
				reset();
			};
		}
		//#endregion
		//#region src/client/harness/header-fit.ts
		/**
		* PROGRESSIVE HEADER-BADGE HIDING
		*
		* The header row is a single flex line:
		*
		*   [ _titleCluster (flex: 1 1 0%, min-width: 0)
		*       [ _crumbs      (flex: 0 1 auto, min-width: 0, overflow: hidden)
		*       | _headerActions (flex: none) > seat (display: contents) > [badges]
		*       | tabs         (relocated here by index.ts) ]
		*     _headerUtilities (flex: none, margin-left: 20px)
		*     _headerCorner    (flex: none) ]
		*
		* Only `_crumbs` can shrink, so when the header narrows the product's own
		* behaviour is to squeeze the session title first and the badges not at all.
		* Measured on the three-badge reference session at 1707x1067 with the panel
		* open: the row has 611px, the title's content wants 212px, and the title is
		* allowed 0 of them while the badges keep all 312.
		*
		* The user asked for the opposite trade — hide 标准模式, then 智能体团队, then
		* 子智能体 as the space goes, and bring them back when it returns. That is what
		* this module does, and it is why the stylesheet's tab rule (`flex: none`) and
		* this one are a pair: the tab rule makes wrapping impossible, this one decides
		* how much of the row the badges are allowed to keep.
		*
		* HOW THE DECISION IS MADE
		*
		* Empirically, not arithmetically. The badges' widths are not constants a rule
		* could be written from: 标准模式's label is `span`-level and the product's own
		* `@container (width <= 540px)` (measured against `_titleRow`) hides it entirely
		* below a 540px row, `智能体团队`'s label disappears below 480px, and the
		* background-task count changes width as jobs start and finish. Reading
		* `_crumbs.clientWidth` after applying a candidate rung is the only measure
		* that stays true for all of those, and it costs one forced layout per rung
		* (the row is 5 flex items deep — measured sub-millisecond).
		*
		* The ladder is a PREFIX of the ordered badge list: rung `n` means "the first
		* `n` badges are hidden", so the whole state is one integer and re-running the
		* fit is idempotent.
		*
		* WHY THE FLOOR IS 160px
		*
		* The title is the thing the badges are spent on, so the fit keeps it above a
		* legibility floor rather than chasing its full content width — a long session
		* title would otherwise retire every badge at a window width that still has
		* plenty of room for a truncated one. 160px is ~9 glyphs of the header title's
		* 13px type plus the leading icon: measured against the reference sessions, it
		* is the point where a title is still identifying itself, and it is what
		* produces "标准模式 hidden, the rest kept" at a 611px row and "nothing hidden"
		* at a 957px one. The floor is a floor, not a target: when the row is too
		* narrow for the title to reach it even with every badge gone (measured at a
		* 400px header, the 1024-1440px window with the panel open) the fit stops at
		* the last rung and accepts the squeeze.
		*
		* `TITLE_SLACK` is the hysteresis that keeps the boundary quiet: a badge comes
		* back only with 24px MORE room than it needed to leave. Without it the rung
		* would flip every frame while a header sits exactly on a threshold, and the
		* open animation crosses several thresholds on the way in.
		*/
		/** The header row whose width decides how many badges fit. */
		const ROW_SELECTOR = "[data-slot='conversation.session.header']:is(:not([data-plugin]),[data-plugin^='@deepseek-ai/']) > [class$='_titleRow']";
		/** The session title — the box the badges have to leave room for. */
		const CRUMBS_SELECTOR = "[class$='_titleCluster'] > [class$='_crumbs']";
		/**
		* The badges' seat.
		*
		* Matched by SLOT ATTRIBUTE, never by class: the product's own module class is
		* hashed (`Dc7zOa_…`) and a suffix match on the seat's wrapper is exactly the
		* kind of selector that dies silently on the next build. The seat is
		* `display: contents`, so its children are the row's flex items.
		*/
		const SEAT_SELECTOR = "[data-slot='conversation.session.header.actions']";
		/** Marks a badge this module has taken out of the row. The stylesheet hides it. */
		const HIDDEN_ATTR = "data-enhc-header-hidden";
		/** px the title keeps before the next badge is dropped. See the module doc. */
		const TITLE_FLOOR = 160;
		/**
		* Rung order. `other` is last and catches everything this module cannot name —
		* today the background-task counter — so an unrecognized badge is only ever the
		* badge that survives longest, never one that is hidden by surprise.
		*/
		const RANK = {
			preset: 0,
			team: 1,
			subagent: 2,
			other: 3
		};
		/**
		* Name a badge from the attributes the product guarantees.
		*
		* Every one of these is locale-free and hash-free, which is the point: the
		* strings the user sees (标准模式, 智能体团队, 子智能体) are runtime locale
		* lookups — they do not exist anywhere in the app archive — so matching text
		* would work in exactly one language and break on the next build's class hashes
		* anyway. Sources, read out of the archive:
		*
		*   subagent  SubagentCatalogAction: the trigger is `aria-haspopup="tree"`.
		*   team      TeamAction: the root carries `data-team-action`.
		*   preset    AgentPresetLabel renders a bare `span` — the only non-`div`
		*             badge in the seat, and the only badge whose box is its own label.
		*
		* @param el - one direct child of the seat.
		* @returns the rung this badge belongs to.
		*/
		function classifyBadge(el) {
			if (el.querySelector("[aria-haspopup=\"tree\"]") !== null) return "subagent";
			if (el.matches("[data-team-action]") || el.querySelector("[data-team-action]") !== null) return "team";
			if (el.tagName === "SPAN") return "preset";
			return "other";
		}
		/**
		* The seat's children, sorted into the ladder order.
		*
		* A stable sort on the rung keeps same-rung badges (there is one `other` today)
		* in their document order, so the ladder never reorders what the user sees.
		*
		* @param seat - the badges' seat.
		* @returns the badge elements, most-spendable first.
		*/
		function orderBadges(seat) {
			return [...seat.children].map((el, index) => ({
				el,
				index,
				rank: RANK[classifyBadge(el)]
			})).sort((a, b) => a.rank - b.rank || a.index - b.index).map((entry) => entry.el);
		}
		/**
		* Put the row into rung `hidden`: hide the first `hidden` badges, show the rest.
		*
		* Writes are guarded by a `hasAttribute` compare because `setAttribute` dirties
		* style even when the value is unchanged — re-asserting the same rung on every
		* frame of a panel animation would otherwise re-invalidate the header fifteen
		* times a second for nothing.
		*
		* @param badges - the ordered badges.
		* @param hidden - how many of them, from the front, should be gone.
		*/
		function applyRung(badges, hidden) {
			for (let i = 0; i < badges.length; i += 1) {
				const gone = i < hidden;
				if (gone === badges[i].hasAttribute(HIDDEN_ATTR)) continue;
				if (gone) badges[i].setAttribute(HIDDEN_ATTR, "");
				else badges[i].removeAttribute(HIDDEN_ATTR);
			}
		}
		/**
		* Mount the fit. Returns the disposer `ctx.effect` wants; every observer, the
		* attribute this module wrote and the last rung all go away with it.
		*/
		function mountHeaderFit() {
			let row = null;
			let seat = null;
			let crumbs = null;
			let badges = [];
			/** The rung currently applied. The search starts here, not at zero. */
			let hidden = 0;
			/**
			* Apply rung `n` and read back what the title gets.
			*
			* The read is the point of the whole module: it is the product's own layout
			* answering "is the title readable now?", which is a question no arithmetic
			* over badge widths can answer while the widths themselves depend on the row.
			*
			* @param n - candidate rung.
			* @returns `_crumbs`'s content width in that rung.
			*/
			const titleWidthAt = (n) => {
				applyRung(badges, n);
				return crumbs === null ? TITLE_FLOOR : crumbs.clientWidth;
			};
			/**
			* Re-run the ladder against the row's current width.
			*
			* Runs inside the observers' callbacks (after layout, before paint), so the
			* rung the user first sees is the rung the layout implies — the badges never
			* paint at a width they are about to be removed from.
			*/
			const fit = () => {
				if (badges.length === 0) {
					hidden = 0;
					return;
				}
				let next = Math.min(hidden, badges.length);
				while (next < badges.length && titleWidthAt(next) < TITLE_FLOOR) next += 1;
				while (next > 0 && titleWidthAt(next - 1) >= 184) next -= 1;
				hidden = next;
				applyRung(badges, hidden);
			};
			const seatObserver = new MutationObserver(() => {
				badges = seat === null ? [] : orderBadges(seat);
				fit();
			});
			/**
			* (Re)bind to the current row/seat and hand them to the observers.
			*
			* Called on mount and whenever the current nodes leave the document. The
			* ResizeObserver delivers an initial entry to a newly observed target, so a
			* rebind always ends in a `fit()` without any extra polling.
			*/
			const sync = () => {
				const nextRow = document.querySelector(ROW_SELECTOR);
				const nextCrumbs = nextRow?.querySelector(CRUMBS_SELECTOR) ?? null;
				const nextSeat = nextCrumbs?.parentElement?.querySelector(SEAT_SELECTOR) ?? null;
				if (nextRow === row && nextSeat === seat && nextCrumbs === crumbs) return;
				row = nextRow;
				seat = nextSeat;
				crumbs = nextCrumbs;
				rowSizeObserver.disconnect();
				if (row !== null) rowSizeObserver.observe(row);
				seatObserver.disconnect();
				if (seat !== null) seatObserver.observe(seat, {
					childList: true,
					subtree: true,
					characterData: true
				});
				badges = seat === null ? [] : orderBadges(seat);
				fit();
			};
			const rowSizeObserver = new ResizeObserver(() => {
				if (row === null || !row.isConnected) {
					sync();
					return;
				}
				fit();
			});
			/**
			* Rebind when the header is rebuilt (session switch, hot reload).
			*
			* The document-level observer exists only for that: while the bound nodes are
			* connected it does one `isConnected` check and returns, because every
			* geometry and badge-set change already reaches this module through the two
			* observers above. `isConnected` is a DOM flag, so the steady-state cost of
			* this observer is the callback itself, no layout.
			*/
			const documentObserver = new MutationObserver(() => {
				if (row !== null && row.isConnected && seat !== null && seat.isConnected) return;
				sync();
			});
			sync();
			documentObserver.observe(document.body, {
				childList: true,
				subtree: true
			});
			return () => {
				documentObserver.disconnect();
				seatObserver.disconnect();
				rowSizeObserver.disconnect();
				for (const node of document.querySelectorAll(`[${HIDDEN_ATTR}]`)) node.removeAttribute(HIDDEN_ATTR);
				badges = [];
				hidden = 0;
			};
		}
		/** Root attribute the stylesheet gates on. */
		const ROOM_ATTRIBUTE = "data-nav-room";
		/** The conversation's scroll host — the product's own hook for this region. */
		const SCROLL_SELECTOR = "[data-conversation-scroll]";
		/** The transcript column: the element that carries the resolved chat width. */
		const CONTENT_SELECTOR = "[class$='_column']";
		/** Variables carrying the measurements, for probes and bug reports. */
		const FREE_VAR = "--enhc-nav-free";
		const FREE_LEFT_VAR = "--enhc-nav-free-left";
		const NEEDED_VAR = "--enhc-nav-needed";
		/**
		* Root attribute `harness/chrome/instant-track.ts` holds for a right-panel
		* toggle's window (`data-enhc-instant`; same literal, named here because it is
		* now a cross-module contract).
		*
		* While it is up the frame's track is snapped and the conversation viewport is
		* being squeezed by a CSS transition, i.e. the content box changes on EVERY
		* frame. Measuring there is both wrong (the answer is a transitional one) and
		* expensive: this module's two `getBoundingClientRect` reads plus a
		* `getComputedStyle` are a forced synchronous layout inside the animation, and
		* they are the largest single forced-layout source in the window (measured: 8
		* calls / 88ms per open on a long conversation).
		*/
		const INSTANT_ATTRIBUTE = "data-enhc-instant";
		const MAIN$1 = "[data-conversation-content][data-conversation-variant=\"main\"]";
		function releaseLegacyRoom() {
			if (published === null) return;
			published = null;
			const root = document.documentElement;
			root.removeAttribute(ROOM_ATTRIBUTE);
			root.style.removeProperty(FREE_VAR);
			root.style.removeProperty(FREE_LEFT_VAR);
			root.style.removeProperty(NEEDED_VAR);
		}
		/** The live conversation scroll host, or null outside a session. */
		function scrollHost() {
			return document.querySelector(SCROLL_SELECTOR);
		}
		/** The live transcript column, or null while it is not mounted. */
		function contentColumn() {
			return scrollHost()?.querySelector(CONTENT_SELECTOR) ?? null;
		}
		/**
		* The two free widths beside the transcript, in px.
		*
		* The scroll host is the product's harness box: its content box holds the
		* centered column, so half of `content box width - column width` is the slack on
		* each side, and the navigator's `right: 12px` inset and its own width both fit
		* inside that half. A right-side rail's reservation is part of the host's
		* padding, so it is already out of the content box — this does not have to
		* subtract it, which also keeps the answer right while a plugin animates its own
		* reservation (dsh-widgets' padding and its published `--dsx-rail-w` disagree
		* mid-transition).
		*
		* The column's own resolved width is read back rather than recomputed from
		* `--dsh-chat-content-width`, so an explicit `--dsh-chat-user-width` (the width
		* row or either drag handle) and the product's adaptive clamp are honored
		* without duplicating its resolution.
		* @returns `{ right, left }` free widths; `0` for both when there is no session.
		*/
		function freeBesidesTranscript() {
			const scroll = scrollHost();
			const column = contentColumn();
			if (scroll === null || column === null) return {
				right: 0,
				left: 0
			};
			const scrollStyle = getComputedStyle(scroll);
			const scrollBox = scroll.getBoundingClientRect();
			const padStart = Number.parseFloat(scrollStyle.paddingLeft);
			const padEnd = Number.parseFloat(scrollStyle.paddingRight);
			const contentBox = scrollBox.width - (Number.isFinite(padStart) ? padStart : 0) - (Number.isFinite(padEnd) ? padEnd : 0);
			const columnBox = column.getBoundingClientRect();
			const contentWidth = columnBox.width < 1 ? contentBox : columnBox.width;
			const slack = Math.max(0, contentBox - contentWidth) / 2;
			return {
				right: slack,
				left: slack
			};
		}
		/**
		* The last published state, as `room|right|left`. Every write below is a custom
		* property or attribute on `<html>`, which invalidates the whole tree; the host
		* runs 100+ style tags and its own root observers, so a measurement that repeats
		* a value must cost nothing.
		*/
		let published = null;
		/**
		* Measure and publish. Safe to call at any time; publishes "no room" when the
		* conversation is not mounted.
		* @returns true when this call changed what is published.
		*/
		function publishTurnNavigatorRoom() {
			if (scrollHost()?.closest(MAIN$1)) {
				const changed = published !== null;
				releaseLegacyRoom();
				return changed;
			}
			const { right, left } = freeBesidesTranscript();
			const room = right >= 56 && left >= 56;
			const next = `${room ? "1" : ""}|${Math.round(right)}|${Math.round(left)}`;
			if (next === published) return false;
			published = next;
			const root = document.documentElement;
			root.style.setProperty(NEEDED_VAR, `56px`);
			root.style.setProperty(FREE_VAR, `${Math.round(right)}px`);
			root.style.setProperty(FREE_LEFT_VAR, `${Math.round(left)}px`);
			if (room) root.setAttribute(ROOM_ATTRIBUTE, "1");
			else root.removeAttribute(ROOM_ATTRIBUTE);
			return true;
		}
		/**
		* Install the room probe.
		*
		* Re-measures on a viewport resize, on a size change of the conversation host or
		* of the transcript column (a rail, a panel, the product's own track, a mounted
		* session), and on the conversation host appearing or being replaced. Work is
		* coalesced into one animation frame, and a measurement that changes nothing
		* writes nothing.
		* @returns the disposer, which also clears every published value.
		*/
		function mountTurnNavigatorRoom() {
			let frame = 0;
			let modern = false;
			const schedule = () => {
				if (frame !== 0 || modern) return;
				frame = requestAnimationFrame(() => {
					frame = 0;
					if (document.documentElement.hasAttribute(INSTANT_ATTRIBUTE)) return;
					if (document.querySelector("[data-animating][class$=\"_frame\"],[data-dragging][class$=\"_frame\"]")) return;
					publishTurnNavigatorRoom();
				});
			};
			/**
			* Start/stop of the toggle window.
			*
			* On START the frame already queued by a ResizeObserver / `transitionend` /
			* structure record is CANCELLED — checking the attribute inside the callback
			* is too late for it on a starved thread (measured 2026-11-26: 3-4 publishes
			* per open still landed inside the window, because the rAF that was already
			* pending ran after the click). On END the final measurement is scheduled;
			* explicitly, rather than on a `transitionend`: the OPEN direction's panel
			* slide is a keyframe animation, so on that path no transition event has to
			* arrive after the window at all.
			*/
			const instant = new MutationObserver(() => {
				if (document.documentElement.hasAttribute(INSTANT_ATTRIBUTE)) {
					if (frame !== 0) {
						cancelAnimationFrame(frame);
						frame = 0;
					}
					return;
				}
				schedule();
			});
			instant.observe(document.documentElement, {
				attributes: true,
				attributeFilter: [INSTANT_ATTRIBUTE]
			});
			instant.observe(document.body, {
				attributes: true,
				subtree: true,
				attributeFilter: ["data-animating", "data-dragging"]
			});
			let scroll = null;
			let column = null;
			const sizes = new ResizeObserver(schedule);
			/** Track the current host/column pair; re-binds when the product swaps one. */
			const bind = () => {
				const nextScroll = scrollHost();
				const nextColumn = contentColumn();
				modern = !!nextScroll?.closest(MAIN$1);
				if (modern) releaseLegacyRoom();
				if (nextScroll !== scroll) {
					if (scroll !== null) sizes.unobserve(scroll);
					scroll = nextScroll;
					if (scroll !== null && !modern) sizes.observe(scroll);
				}
				if (nextColumn !== column) {
					if (column !== null) sizes.unobserve(column);
					column = nextColumn;
					if (column !== null && !modern) sizes.observe(column);
				}
			};
			const structure = new MutationObserver((records) => {
				if (scroll?.isConnected && (modern || column?.isConnected)) return;
				let relevant = false;
				for (const record of records) {
					if (record.addedNodes.length === 0 && record.removedNodes.length === 0) continue;
					relevant = true;
					break;
				}
				if (!relevant) return;
				bind();
				schedule();
			});
			bind();
			structure.observe(document.body, {
				childList: true,
				subtree: true
			});
			window.addEventListener("resize", schedule);
			document.documentElement.addEventListener("transitionend", schedule);
			schedule();
			return () => {
				if (frame !== 0) cancelAnimationFrame(frame);
				instant.disconnect();
				sizes.disconnect();
				structure.disconnect();
				window.removeEventListener("resize", schedule);
				document.documentElement.removeEventListener("transitionend", schedule);
				releaseLegacyRoom();
			};
		}
		//#endregion
		//#region src/client/harness/chrome/panel-inset.ts
		function freeSpace(width, gutter, preference) {
			const content = preference === null ? Math.min(880, Math.max(680, width * .64)) : Math.min(Math.max(640, preference), Math.max(640, width - 176));
			return width - gutter - content;
		}
		function nativeInset(width, geometry) {
			const { gutter, reserve, clearance, preference } = geometry;
			const free = freeSpace(width, gutter, preference);
			if (free < reserve + clearance) return 0;
			return Math.max(0, 2 * reserve - free);
		}
		function trackExpression(g) {
			if (![
				g.closed,
				g.open,
				g.reserve,
				g.clearance,
				g.gutter
			].every(Number.isFinite) || g.closed <= g.open || g.open < 400 || g.reserve < 1 || g.clearance < 0 || g.gutter < 0 || g.preference !== null && (!Number.isFinite(g.preference) || g.preference < 1)) return "";
			return interpolateInsets(g.closed, g.open, nativeInset(g.closed, g), nativeInset(g.open, g));
		}
		function interpolateInsets(closed, open, start, end) {
			if (![
				closed,
				open,
				start,
				end
			].every(Number.isFinite) || closed <= open || open < 400 || start < 0 || end < 0 || start >= closed || end >= open) return "";
			if (Math.abs(start - end) > closed - open) return "";
			return `clamp(0px, calc(${end}px + (100% - ${open}px) * ${((start - end) / (closed - open)).toFixed(7)}), ${Math.max(start, end)}px)`;
		}
		const px = (style, name) => {
			const value = style.getPropertyValue(name).trim();
			return /^\d+(\.\d+)?px$/.test(value) ? parseFloat(value) : NaN;
		};
		/** Only accept the host's own measured reserve, not another plugin's claim. */
		function summaryMetrics(style) {
			const reserve = px(style, "--dsh-chat-end-reserve");
			const clearance = px(style, "--dsh-composer-side-clearance") + 16;
			const expected = px(style, "--panel-clear") + px(style, "--panel-edge") + px(style, "--panel-min-width");
			if (![
				expected,
				reserve,
				clearance
			].every(Number.isFinite) || Math.abs(reserve - expected) > 1) return;
			return {
				reserve,
				clearance
			};
		}
		/** The reserve marker reports the user's pinned intent even when the host
		* undocks its summary. Never re-enable an unpinned card. */
		function coverPinnedStack(main, style, width, gutter, preference) {
			if (!main.querySelector("[data-session-panel-probe][data-session-panel-reserve]")) return false;
			const native = summaryMetrics(style);
			return !!native && freeSpace(width, gutter, preference) < native.reserve + native.clearance - .001;
		}
		function measureDeck(deck, main, style) {
			const pad = px(style, "--dsx-rail-pad");
			const width = px(style, "--dsx-rail-w");
			const cell = deck.querySelector(".dsx-stats-card-slot")?.offsetWidth ?? 0;
			const native = main.querySelector("[data-session-panel-probe][data-session-panel-reserve]") ? summaryMetrics(style) : {
				reserve: 0,
				clearance: 0
			};
			if (!native || !Number.isFinite(pad) || !Number.isFinite(width) || !width || deck.offsetWidth !== width || cell < 100 || width < cell + 2 * pad) return;
			return {
				width,
				cell,
				pad,
				...native
			};
		}
		/**
		* First opening only. Widgets 1.9.6 reserves 74px for edge controls and a
		* further 24px safety gap, uses cells >=100px and grows by up to two 10px
		* steps. Use the observed shape only where the target is unambiguous.
		* No other plugin's settings or storage are read. A settled sample wins.
		*/
		function projectDeck(deck, open, gutter) {
			const roomAt = (width) => Math.round(freeSpace(width, 0, deck.preference) - 74) - 24;
			const room = roomAt(open);
			if (room < 100) return 0;
			if (!deck.layout) return;
			const { width, cell, pad, reserve, clearance } = deck.layout;
			const geometry = {
				closed: deck.closed,
				open,
				gutter,
				reserve,
				clearance,
				preference: deck.preference
			};
			if (deck.closedInset === void 0 || Math.abs(Math.max(width, nativeInset(deck.closed, geometry)) - deck.closedInset) > 1) return;
			if (reserve && freeSpace(open, gutter, deck.preference) < reserve + clearance - .001) return 0;
			const native = nativeInset(open, geometry);
			if (room < 100 + 2 * pad || native >= room) return native;
			if (room >= width) return Math.max(native, width);
			if (2 * cell + 3 * pad !== width || roomAt(deck.closed) < width + 20) return;
			const maxTwin = 20 * Math.floor((room - 3 * pad) / 20) + 3 * pad;
			if (native >= Math.max(maxTwin, cell + 2 * pad)) return native;
			if (room < 2 * Math.max(100, cell - 20) + 3 * pad && room >= cell + 2 * pad) return Math.max(native, cell + 2 * pad);
		}
		/** A measured rest width belongs to this session, window and user width. */
		function deckExpression(deck, open, gutter) {
			if (deck.closedInset === void 0) return "";
			const end = deck.open === open ? deck.openInset : projectDeck(deck, open, gutter);
			return end === void 0 ? "" : interpolateInsets(deck.closed, open, deck.closedInset, end);
		}
		function coordinateSummary(rest) {
			const { frame, main, scroll, closed, left } = rest;
			if (!frame.isConnected || !main.isConnected || !scroll.isConnected || document.body.classList.contains("dsx-stats-active") !== !!rest.deck || frame.matches("[data-dragging],[data-rightbar-instant],[data-rightbar-fullscreen],[data-sidebar-drawer]")) return "";
			const sizes = frame.style.gridTemplateColumns.match(/^([\d.]+)px minmax\((?:0|400)px, 1fr\) minmax\(0px, ([\d.]+)px\)$/);
			if (!sizes || Math.abs(Number(sizes[1]) - left) > 1) return "";
			const width = Number(sizes[2]);
			const open = width > 0 ? Math.max(400, closed - width) : rest.open;
			if (rest.deck) return deckExpression(rest.deck, open, rest.gutter);
			if (!main.querySelector("[data-session-panel-probe][data-session-panel-reserve]")) return "";
			const metrics = summaryMetrics(getComputedStyle(main));
			return metrics ? trackExpression({
				...rest,
				open,
				...metrics
			}) : "";
		}
		//#endregion
		//#region src/client/harness/rail-space.ts
		const MAIN = "[data-conversation-content][data-conversation-variant=\"main\"][data-content-phase=\"active\"]";
		const TOP = "[data-session-panel]:not([data-session-panel-motion=\"exit\"])";
		const RAIL = ".dsx-stats-rail";
		const FRAME_BAR = "[data-rightbar-col],[class$=\"_rightbarCol\"]";
		const WATCH = [
			MAIN,
			"[data-conversation-scroll]",
			"[data-chat-flow]",
			"[data-composer-card]",
			TOP,
			RAIL,
			FRAME_BAR,
			"[data-slot=\"conversation.session.header\"]",
			"[data-slot=\"conversation.chat.aside\"]"
		].join(",");
		const GAP = 16;
		const KNOB = 44;
		const RIGHT = "--enhc-rail-panel-inset";
		const NATIVE_INSET = "--enhc-summary-inset";
		/**
		* Read both visible boundaries after Harness has laid out its three tracks.
		* Native summary and Widgets share one vertical stack. Never add their widths,
		* assign another padding, edit their switches, or grant space on other views.
		*/
		function mountRailSpace(runtime, config) {
			const root = document.documentElement;
			const observed = /* @__PURE__ */ new Set();
			let frame = 0;
			let previousScroll = null;
			let restTrack;
			let tracked;
			let releaseTimer = 0;
			let lastDeck;
			let checkedMotion = false;
			let suspended = false;
			const suspend = () => {
				if (suspended) return;
				suspended = true;
				runtime.setSpace(emptySpace(), emptySpace());
			};
			const releaseTrack = () => {
				clearTimeout(releaseTimer);
				releaseTimer = 0;
				tracked?.removeAttribute("data-enhc-summary-track");
				tracked?.style.removeProperty(NATIVE_INSET);
				tracked = void 0;
			};
			let coveredDrawer = null;
			let yieldedStack = null;
			const yieldStack = (main) => {
				if (main === yieldedStack) return;
				yieldedStack?.removeAttribute("data-enhc-stack-covered");
				yieldedStack = main;
				main?.setAttribute("data-enhc-stack-covered", "");
			};
			const cover = (drawer) => {
				if (coveredDrawer === drawer) return;
				if (coveredDrawer) coveredDrawer.inert = false;
				coveredDrawer = drawer && !drawer.inert ? drawer : null;
				if (coveredDrawer) coveredDrawer.inert = true;
			};
			let active = true;
			const write = (el, name, value) => {
				if (!value) {
					if (el.style.getPropertyValue(name)) el.style.removeProperty(name);
					return;
				}
				if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
			};
			const publish = (left, right, join = 0) => {
				suspended = false;
				write(root, RIGHT, join > 0 ? join + "px" : "");
				if (join > 0 !== root.hasAttribute("data-enhc-rail-shared")) root.toggleAttribute("data-enhc-rail-shared", join > 0);
				runtime.setSpace(left, right);
			};
			const schedule = () => {
				if (active && !frame) frame = requestAnimationFrame(measure);
			};
			const resize = new ResizeObserver(schedule);
			const align = () => {
				if (!restTrack?.frame.isConnected || !restTrack.frame.matches("[data-animating]") || !root.classList.contains("enhc-panel-glide") || restTrack.deck && config.effective("dsh-widgets") === "native") return false;
				if (!checkedMotion) {
					const expression = coordinateSummary(restTrack);
					if (tracked) releaseTrack();
					if (expression) {
						tracked = restTrack.scroll;
						write(restTrack.scroll, NATIVE_INSET, expression);
						restTrack.scroll.setAttribute("data-enhc-summary-track", restTrack.deck ? "widgets" : "native");
						checkedMotion = true;
					}
				}
				return true;
			};
			const measure = () => {
				frame = 0;
				if (align()) {
					checkedMotion = true;
					suspend();
					return;
				}
				checkedMotion = false;
				if (document.querySelector("[data-animating][class$=\"_frame\"],[data-dragging][class$=\"_frame\"]")) {
					releaseTrack();
					suspend();
					return;
				}
				const main = document.querySelector(MAIN);
				const scroll = main?.querySelector("[data-conversation-scroll]");
				const flow = main?.querySelector("[data-chat-flow]");
				const input = main?.querySelector("[data-composer-card]");
				const summary = main?.querySelector(TOP);
				const bar = document.querySelector(FRAME_BAR);
				const deck = main?.querySelector(RAIL) ?? document.querySelector("body > .dsx-stats-drawer-layer .dsx-stats-rail");
				if (previousScroll && previousScroll !== scroll) {
					write(previousScroll, "--enhc-rail-rest-width", "");
					lastDeck = void 0;
				}
				previousScroll = scroll ?? null;
				restTrack = void 0;
				const targets = /* @__PURE__ */ new Set();
				for (const el of [
					main,
					scroll,
					flow,
					input,
					summary,
					bar,
					deck
				]) if (el) {
					targets.add(el);
					if (!observed.has(el)) {
						resize.observe(el);
						observed.add(el);
					}
				}
				for (const el of observed) if (!targets.has(el)) {
					resize.unobserve(el);
					observed.delete(el);
				}
				if (!main || !scroll || !flow || !input || !scroll.clientWidth || !input.offsetWidth || !flow.offsetWidth) {
					releaseTrack();
					if (scroll) write(scroll, "--enhc-rail-rest-width", "");
					yieldStack(null);
					cover(null);
					publish(emptySpace(), emptySpace());
					return;
				}
				const view = scroll.getBoundingClientRect();
				const column = flow.getBoundingClientRect();
				const composer = input.getBoundingClientRect();
				const rightEdge = Math.min(innerWidth, view.right, bar?.offsetWidth ? bar.getBoundingClientRect().left : innerWidth);
				const edge = Math.max(column.right, composer.right);
				const inner = Math.min(composer.left, column.left);
				const grip = (side) => {
					const el = main.querySelector("[data-width-handle][data-side=\"" + side + "\"]");
					return el?.offsetWidth ? el.getBoundingClientRect() : void 0;
				};
				const left = Math.min(inner, grip("left")?.left ?? inner);
				const right = Math.max(edge, grip("right")?.right ?? edge);
				const top = Math.ceil(Math.max(0, view.top) + 8);
				const bottom = Math.floor(Math.min(innerHeight, view.bottom, composer.top) - 8);
				const panel = summary?.getBoundingClientRect();
				const widget = deck?.closest(".dsx-stats-drawer");
				const occupied = deck && widget && document.body.classList.contains("dsx-stats-active") && !widget.matches("[data-yielded],[data-no-room],[data-retired]") ? deck.offsetWidth : 0;
				const responsive = !!(deck && widget && !widget.matches("[data-retired]") && config.effective("dsh-widgets") !== "native" && document.body.classList.contains("dsx-stats-active"));
				const rest = responsive ? deck.offsetWidth : 0;
				const inset = Math.ceil(Math.max(0, innerWidth - rightEdge));
				const hasBar = (bar?.offsetWidth ?? 0) > 1;
				const grid = bar?.parentElement;
				let stackCovered = false;
				let settling = false;
				if (!responsive) lastDeck = void 0;
				if (grid && grid.matches("[class$=\"_frame\"]") && grid.contains(main) && (responsive || !document.body.classList.contains("dsx-stats-active") && main.querySelector("[data-session-panel-probe]"))) {
					const width = main.offsetWidth;
					const closed = width + (bar?.offsetWidth ?? 0);
					const preference = readChatWidth();
					if (responsive) {
						if (!lastDeck || lastDeck.closed !== closed || lastDeck.preference !== preference) lastDeck = {
							closed,
							preference
						};
						const style = getComputedStyle(main);
						stackCovered = hasBar && coverPinnedStack(main, style, width, width - scroll.clientWidth, preference);
						yieldStack(stackCovered ? main : null);
						const claim = parseFloat(style.getPropertyValue("--dsh-chat-end-inset"));
						const actual = parseFloat(getComputedStyle(scroll).paddingInlineEnd);
						const target = lastDeck.layout?.width;
						if (hasBar && !stackCovered && tracked === scroll && target && Math.abs(actual - target) < 1 && claim > 0 && claim < target - 1 && claim >= target - 60) {
							settling = true;
							if (!releaseTimer) releaseTimer = window.setTimeout(() => {
								releaseTrack();
								schedule();
							}, 550);
						}
						if (Number.isFinite(claim) && Math.abs(actual - claim) < 1) {
							if (hasBar) {
								lastDeck.open = width;
								lastDeck.openInset = claim;
							} else {
								if (lastDeck.closedInset !== claim) lastDeck.open = void 0;
								lastDeck.closedInset = claim;
								lastDeck.layout = occupied && deck ? measureDeck(deck, main, style) : void 0;
							}
						}
					}
					restTrack = {
						frame: grid,
						main,
						scroll,
						closed,
						open: hasBar ? width : 0,
						gutter: width - scroll.clientWidth,
						left: main.getBoundingClientRect().left - grid.getBoundingClientRect().left,
						preference,
						deck: lastDeck
					};
				}
				if (!settling) releaseTrack();
				if (!stackCovered) yieldStack(null);
				const joins = !stackCovered && config.effective("dsh-widgets") !== "native" && hasBar && occupied > 0 && rightEdge - edge >= occupied + GAP && (!panel || panel.left >= edge + GAP) && (!panel || panel.bottom + 48 < view.bottom) && bottom > top;
				cover(responsive && widget && hasBar && !joins ? widget : null);
				const existing = Math.max(panel ? rightEdge - panel.left : 0, !hasBar || joins ? occupied : 0);
				write(scroll, "--enhc-rail-rest-width", rest ? rest + "px" : "");
				publish({
					room: left - view.left - GAP - KNOB,
					inset: view.left + KNOB,
					top,
					bottom
				}, {
					room: rightEdge - right - GAP - Math.max(KNOB, existing + GAP),
					inset: inset + Math.max(KNOB, existing + GAP),
					top,
					bottom
				}, joins ? inset : 0);
			};
			const mutations = new MutationObserver((changes) => {
				if (restTrack?.deck && !checkedMotion && changes.some((c) => c.target === restTrack?.frame && c.attributeName === "data-animating")) align();
				if (!suspended && changes.some((c) => (c.attributeName === "data-animating" || c.attributeName === "data-dragging") && c.target instanceof Element && c.target.matches("[class$=\"_frame\"]:is([data-animating],[data-dragging])"))) suspend();
				for (const change of changes) {
					if (change.type === "attributes") return schedule();
					for (const node of [...change.addedNodes, ...change.removedNodes]) if (node instanceof Element && (node.matches(WATCH) || node.querySelector(WATCH))) return schedule();
				}
			});
			mutations.observe(document.body, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: [
					"data-yielded",
					"data-no-room",
					"data-retired",
					"data-content-phase",
					"data-session-panel-motion",
					"data-session-panel",
					"data-sidebar-right-open",
					"data-rightbar-collapsed",
					"data-animating",
					"data-dragging"
				]
			});
			mutations.observe(root, {
				attributes: true,
				attributeFilter: ["data-enhc-instant", "data-enhc-opening"]
			});
			const onEnd = (e) => {
				if (e.target instanceof Element && e.target.matches(WATCH + ",[data-dockkit-host],.dsx-stats-drawer,[class$=\"_frame\"]")) schedule();
			};
			document.addEventListener("transitionend", onEnd, true);
			document.addEventListener("animationend", onEnd, true);
			const invalidate = () => {
				if (releaseTimer) releaseTrack();
				schedule();
			};
			window.addEventListener("resize", invalidate);
			const off = config.subscribe(invalidate);
			measure();
			return () => {
				active = false;
				off();
				resize.disconnect();
				mutations.disconnect();
				document.removeEventListener("transitionend", onEnd, true);
				document.removeEventListener("animationend", onEnd, true);
				window.removeEventListener("resize", invalidate);
				cancelAnimationFrame(frame);
				observed.clear();
				releaseTrack();
				cover(null);
				yieldStack(null);
				if (previousScroll) write(previousScroll, "--enhc-rail-rest-width", "");
				publish(emptySpace(), emptySpace());
			};
		}
		//#endregion
		//#region src/client/index.ts
		/**
		* Plugin id stamped on every style tag we own, and the label on every
		* `ctx.effect` (fiber diagnostics). ONE spelling: the historical
		* `harness-ui-enhancer` survived in three places (here, tsdown.config.ts's
		* bundle id, title-tooltip's tag id) and the loader could only sweep the tags
		* that matched its own id — the tooltip bubble's stylesheet leaked on unload
		* because of it. `dsh-ui-harmonizer` is the package name and the loader's id.
		*/
		const PLUGIN_ID = "dsh-ui-harmonizer";
		const SESSION_HEADER = "[data-slot=\"conversation.session.header\"]";
		/** Streaming chat and widget updates must not rescan the document for tabs. */
		function headerChanged(changes) {
			for (const change of changes) {
				if (change.target instanceof Element && change.target.closest(SESSION_HEADER)) return true;
				for (const node of change.addedNodes) if (node instanceof Element && (node.matches(SESSION_HEADER) || node.childElementCount && node.querySelector(SESSION_HEADER))) return true;
			}
			return false;
		}
		/** Required services: the slot registry (React is a platform module). */
		const inject = ["slots"];
		/**
		* Client plugin body: restore persisted state, apply CSS, register surfaces.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			const state = loadState();
			const compatibility = createCompatibility(ctx.slots);
			ctx.effect(() => mountAdapterPolicy(compatibility), `${PLUGIN_ID}: stylesheet preferences`);
			ctx.effect(() => mountTurnNavigatorRoom(), `${PLUGIN_ID}: turn navigator room`);
			const harmony = createHarmonyRuntime((name, value) => ctx.reflect.provide(name, value));
			ctx.effect(() => () => harmony.dispose(), `${PLUGIN_ID}: harmony contract`);
			ctx.effect(() => mountRailSpace(harmony, compatibility), `${PLUGIN_ID}: conversation margins`);
			ctx.effect(() => {
				const disposers = [harmony.service.registerSurface({
					id: "dsh-ui-harmonizer:settings-rows",
					role: "settings-page",
					tokens: ["--dsw-alias-border-l2", "--dsw-alias-state-business-primary"],
					opaque: false,
					note: "the rows in Settings → General, plus the UI Compatibility page"
				})];
				return () => {
					for (const dispose of disposers) dispose();
				};
			}, `${PLUGIN_ID}: surface declarations`);
			ctx.effect(() => {
				applyState(state);
				return disposeDynamicStyle;
			}, `${PLUGIN_ID}: css lifecycle`);
			ctx.effect(() => {
				let origin = null;
				const relocateTabs = () => {
					const header = document.querySelector(SESSION_HEADER);
					const row = header?.querySelector(":scope > [class$=\"_titleRow\"]");
					const titleCluster = row?.querySelector(":scope > [class$=\"_titleCluster\"]");
					const actions = titleCluster?.querySelector(":scope > [class$=\"_headerActions\"]");
					const tabs = header?.querySelector(":scope > [class$=\"_tabs\"]");
					if (!header || !titleCluster || !tabs || !actions || header.matches("[data-plugin]:not([data-plugin^=\"@deepseek-ai/\"])") || !titleCluster.querySelector(":scope > [class$=\"_crumbs\"]") || !row?.querySelector(":scope > [class$=\"_headerUtilities\"]") || !tabs.querySelector("[data-conversation-tabs][role=\"tablist\"]")) return;
					if (origin?.element !== tabs) origin = {
						parent: tabs.parentNode,
						nextSibling: tabs.nextSibling,
						element: tabs
					};
					tabs.setAttribute("data-enhc-relocated", "");
					titleCluster.insertBefore(tabs, actions.nextSibling);
				};
				relocateTabs();
				const observer = new MutationObserver((records) => {
					if (headerChanged(records)) relocateTabs();
				});
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
				return () => {
					observer.disconnect();
					const tabs = origin?.element;
					tabs?.removeAttribute("data-enhc-relocated");
					if (!tabs?.isConnected || origin === null) return;
					if (!origin.parent.isConnected) return;
					if (!tabs.parentElement?.matches("[class$=\"_titleCluster\"]")) return;
					const ref = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null;
					origin.parent.insertBefore(tabs, ref);
				};
			}, `${PLUGIN_ID}: session tabs relocation`);
			const mountBottomToggle = () => {
				let origin = null;
				const placeBottomToggle = () => {
					const button = document.querySelector("[data-slot=\"conversation.session.header\"] [data-dsh-bottom-toggle]");
					const holder = button === null ? null : button.parentElement;
					const cluster = holder === null ? null : holder.parentElement;
					if (holder === null || cluster === null) return;
					if (!cluster.className.includes("_titleCluster")) return;
					if (cluster.lastElementChild === holder) return;
					if (origin?.element !== holder) origin = {
						parent: holder.parentNode,
						nextSibling: holder.nextSibling,
						element: holder
					};
					cluster.appendChild(holder);
				};
				placeBottomToggle();
				const observer = new MutationObserver((records) => {
					if (headerChanged(records)) placeBottomToggle();
				});
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
				return () => {
					observer.disconnect();
					const holder = origin?.element;
					if (!holder?.isConnected || origin === null) return;
					if (!origin.parent.isConnected) return;
					if (!holder.parentElement?.className.includes("_titleCluster")) return;
					const ref = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null;
					origin.parent.insertBefore(holder, ref);
				};
			};
			ctx.effect(() => {
				let stop;
				const reconcile = () => {
					if (compatibility.effective("dsh-better-sidebar") !== "native") stop ??= mountBottomToggle();
					else {
						stop?.();
						stop = void 0;
					}
				};
				reconcile();
				const unsubscribe = compatibility.subscribe(reconcile);
				return () => {
					unsubscribe();
					stop?.();
				};
			}, `${PLUGIN_ID}: bottom-panel toggle placement`);
			ctx.effect(() => mountSettingsPageHeaders(), `${PLUGIN_ID}: settings page headers`);
			ctx.effect(() => mountPluginParts(compatibility), `${PLUGIN_ID}: plugin appearance`);
			ctx.effect(() => mountPluginSurfaces(compatibility), `${PLUGIN_ID}: plugin surfaces`);
			ctx.effect(() => mountMenuAnchorWidth(), `${PLUGIN_ID}: row popup width`);
			ctx.effect(() => mountStyleKeeper(compatibility), `${PLUGIN_ID}: third-party stylesheet keeper`);
			ctx.effect(() => mountFrameTrackTransition(), `${PLUGIN_ID}: frame track animation`);
			ctx.effect(() => {
				const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
				let stop;
				const sync = () => {
					stop?.();
					stop = void 0;
					document.documentElement.classList.toggle(PANEL_GLIDE_CLASS, state.panelGlide && !reduced.matches);
					if (!reduced.matches) stop = mountInstantTrack();
				};
				sync();
				reduced.addEventListener("change", sync);
				return () => {
					reduced.removeEventListener("change", sync);
					stop?.();
				};
			}, `${PLUGIN_ID}: instant track + panel glide`);
			ctx.effect(() => mountSurfaceMotion(compatibility), `${PLUGIN_ID}: shared surface motion`);
			let stopHistory;
			const syncHistory = () => {
				if (state.deferHistory) stopHistory ??= mountHistory();
				else {
					stopHistory?.();
					stopHistory = void 0;
				}
			};
			ctx.effect(() => {
				syncHistory();
				return () => {
					stopHistory?.();
					stopHistory = void 0;
				};
			}, `${PLUGIN_ID}: offscreen history`);
			ctx.effect(() => mountHeaderFit(), `${PLUGIN_ID}: header badge fit`);
			ctx.effect(() => mountTitleTooltips((anchor) => {
				if (anchor.closest("[data-enhc-native]")) return false;
				const id = ownerId(anchor.closest("[data-slot-item][data-plugin]")?.getAttribute("data-plugin"));
				return !id || compatibility.effective(id) !== "native";
			}), `${PLUGIN_ID}: unified native-title tooltips`);
			const patch = (next) => {
				if (next.width === void 0) adoptSharedWidth(state);
				else writeChatWidth(next.width);
				Object.assign(state, next);
				applyState(state);
				if (next.deferHistory !== void 0) syncHistory();
			};
			const surfaceProps = {
				state,
				onApply: patch,
				presets: FONT_PRESETS
			};
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "ui-enhancer-header",
				order: -100
			}, GeneralHeader));
			const activeGroups = /* @__PURE__ */ new Set();
			const listeners = /* @__PURE__ */ new Set();
			const listen = (fn) => {
				listeners.add(fn);
				return () => {
					listeners.delete(fn);
				};
			};
			const grouped = ["display", "interaction"];
			const snapshot = () => grouped.filter((key) => activeGroups.has(key)).join(",");
			for (const key of grouped) {
				const name = "settings.general.group." + key + ".item";
				ctx.slots.inject(name, () => {
					const dispose = ctx.slots.register({
						name,
						id: "ui-enhancer-" + key,
						order: key === "display" ? 45 : 30
					}, () => react.createElement(SettingsGeneralRow, {
						...surfaceProps,
						groups: [key]
					}));
					activeGroups.add(key);
					for (const fn of listeners) fn();
					return () => {
						if (typeof dispose === "function") dispose();
						activeGroups.delete(key);
						for (const fn of listeners) fn();
					};
				});
			}
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "ui-enhancer",
				order: 30
			}, function GeneralSettings() {
				react.useSyncExternalStore(listen, snapshot);
				return react.createElement(SettingsGeneralRow, {
					...surfaceProps,
					groups: ["general", ...grouped.filter((key) => !activeGroups.has(key))]
				});
			}));
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "ui-harmony",
				order: 40,
				label: () => getDoctorSectionLabel()
			}, () => react.createElement(DoctorView, {
				service: harmony.service,
				compatibility
			})));
			const sliders = _deepseek_ai_dsh_client_ui_primitives.IconSlidersTwoOutlineMedium;
			if (sliders) ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id: "ui-harmony",
				order: 40
			}, () => react.createElement(sliders, { size: 16 })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map
