/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-popups.js}
 * @base {@link https://zh.wikipedia.org/w/index.php?title=User:Lupin/strings-draft&oldid=579996170}
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-navpop.css}
 * @source {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/Navigation_popups}
 * @license CC-BY-SA-4.0 {@link https://www.qiuwenbaike.cn/wiki/H:CC-BY-SA-4.0}
 */
/**
 * +------------------------------------------------------------+
 * |            === WARNING: GLOBAL GADGET FILE ===             |
 * +------------------------------------------------------------+
 * |       All changes should be made in the repository,        |
 * |                otherwise they will be lost.                |
 * +------------------------------------------------------------+
 * |        Changes to this page may affect many users.         |
 * | Please discuss changes by opening an issue before editing. |
 * +------------------------------------------------------------+
 */
/* <nowiki> */

(() => {

"use strict";

// dist/Navigation_popups/Navigation_popups.js
var _Title2;
var _Navpopup2;
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
      get: () => from[key],
      enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
    });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", {
  value: true
}), mod);
//! src/Navigation_popups/Navigation_popups.ts
var Navigation_popups_exports = {};
__export(Navigation_popups_exports, {
  runtime: () => runtime
});
module.exports = __toCommonJS(Navigation_popups_exports);
//! src/Navigation_popups/modules/popupState.ts
var import_vue = require("vue");
var createRedirState = () => {
  return {
    warn: null,
    topLinks: null,
    title: null,
    htmlData: null,
    otherLinks: null
  };
};
var createInitialState = () => {
  return {
    debug: null,
    error: null,
    image: null,
    title: null,
    topLinks: null,
    otherLinks: null,
    userData: null,
    htmlData: null,
    miscTools: [],
    redlink: null,
    prePreviewSep: false,
    preview: null,
    secondPreview: null,
    previewButton: null,
    previewMore: null,
    postPreview: null,
    fixDab: null,
    redir: createRedirState(),
    redirActive: false,
    layout: []
  };
};
var popupStates = /* @__PURE__ */ new Map();
var createPopupState = () => {
  return (0, import_vue.reactive)(createInitialState());
};
var resetPopupState = (state) => {
  const fresh = createInitialState();
  state.debug = fresh.debug;
  state.error = fresh.error;
  state.image = fresh.image;
  state.title = fresh.title;
  state.topLinks = fresh.topLinks;
  state.otherLinks = fresh.otherLinks;
  state.userData = fresh.userData;
  state.htmlData = fresh.htmlData;
  state.miscTools = [];
  state.redlink = fresh.redlink;
  state.prePreviewSep = fresh.prePreviewSep;
  state.preview = fresh.preview;
  state.secondPreview = fresh.secondPreview;
  state.previewButton = fresh.previewButton;
  state.previewMore = fresh.previewMore;
  state.postPreview = fresh.postPreview;
  state.fixDab = fresh.fixDab;
  state.redir = createRedirState();
  state.redirActive = fresh.redirActive;
  state.layout = fresh.layout;
};
var registerPopupState = (idNumber, state) => {
  popupStates.set(idNumber, state);
};
var getPopupStateById = (idNumber) => {
  return popupStates.get(idNumber);
};
//! src/Navigation_popups/modules/navpopup.ts
var import_vue21 = require("vue");
//! src/Navigation_popups/modules/domdrag.ts
var Drag = class Drag2 {
  constructor() {
    _defineProperty(this, "obj", null);
    _defineProperty(this, "startCondition", void 0);
    _defineProperty(this, "endHook", void 0);
    this.startCondition = null;
    this.endHook = null;
  }
  /**
   * Initialises the Drag instance by telling it which object you want to be draggable, and what
   * you want to drag it by.
   *
   * @param {DOMElement} o The "handle" by which <code>oRoot</code> is dragged.
   * @param {DOMElement} oRoot The object which moves when <code>o</code> is dragged, or <code>o</code> if omitted.
   */
  init(o, oRoot) {
    const self = this;
    this.obj = o;
    o.onmousedown = (e) => {
      self.start(e);
    };
    o.dragging = false;
    o.popups_draggable = true;
    o.hmode = true;
    o.vmode = true;
    o.root = oRoot || o;
    if (Number.isNaN(Number.parseInt(o.root.style.left, 10))) {
      o.root.style.left = "0px";
    }
    if (Number.isNaN(Number.parseInt(o.root.style.top, 10))) {
      o.root.style.top = "0px";
    }
    o.root.onthisStart = () => {
    };
    o.root.onthisEnd = () => {
    };
    o.root.onthis = () => {
    };
  }
  /**
   * Starts the drag.
   *
   * @private
   * @param {Event} e
   */
  start(e) {
    const o = this.obj;
    if (this.startCondition && !this.startCondition(e)) {
      return void 0;
    }
    const root = o.root;
    const y = Number.parseInt(o.vmode ? root.style.top : root.style.bottom, 10);
    const x = Number.parseInt(o.hmode ? root.style.left : root.style.right, 10);
    root.onthisStart(x, y);
    o.lastMouseX = e.clientX;
    o.lastMouseY = e.clientY;
    const self = this;
    o.onmousemoveDefault = document.onmousemove;
    o.dragging = true;
    document.onmousemove = (e2) => {
      self.drag(e2);
    };
    document.onmouseup = () => {
      self.end();
    };
    return false;
  }
  /**
   * Does the drag.
   *
   * @param {Event} e
   * @private
   */
  drag(e) {
    const o = this.obj;
    const root = o.root;
    const ey = e.clientY;
    const ex = e.clientX;
    const y = Number.parseInt(o.vmode ? root.style.top : root.style.bottom, 10);
    const x = Number.parseInt(o.hmode ? root.style.left : root.style.right, 10);
    const nx = x + (ex - o.lastMouseX) * (o.hmode ? 1 : -1);
    const ny = y + (ey - o.lastMouseY) * (o.vmode ? 1 : -1);
    root.style[o.hmode ? "left" : "right"] = `${nx}px`;
    root.style[o.vmode ? "top" : "bottom"] = `${ny}px`;
    o.lastMouseX = ex;
    o.lastMouseY = ey;
    root.onthis(nx, ny);
    return false;
  }
  /**
   * Ends the drag.
   *
   * @private
   */
  end() {
    document.onmousemove = this.obj.onmousemoveDefault;
    document.onmouseup = null;
    this.obj.dragging = false;
    if (this.endHook) {
      this.endHook(Number.parseInt(this.obj.root.style[this.obj.hmode ? "left" : "right"], 10), Number.parseInt(this.obj.root.style[this.obj.vmode ? "top" : "bottom"], 10));
    }
  }
};
var import_vue18 = require("vue");
var import_vue16 = require("vue");
var import_vue15 = require("vue");
var import_codex2 = require("@wikimedia/codex");
var import_vue2 = require("vue");
var PopupHtml_default = /* @__PURE__ */ (0, import_vue2.defineComponent)({
  __name: "PopupHtml",
  props: {
    htmlContent: {
      type: [String, null],
      required: false
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const __returned__ = {};
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue3 = require("vue");
var _hoisted_1 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.htmlContent ? ((0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("div", {
    key: 0,
    class: "popup-html",
    innerHTML: $props.htmlContent
  }, null, 8, _hoisted_1)) : (0, import_vue3.createCommentVNode)("v-if", true);
}
//! src/Navigation_popups/modules/components/PopupHtml.vue
PopupHtml_default.render = render;
PopupHtml_default.__file = "src\\Navigation_popups\\modules\\components\\PopupHtml.vue";
PopupHtml_default.__scopeId = "data-v-d7231968";
var PopupHtml_default2 = PopupHtml_default;
var import_vue4 = require("vue");
var import_vue5 = require("vue");
var PopupImage_default = /* @__PURE__ */ (0, import_vue4.defineComponent)({
  __name: "PopupImage",
  props: {
    image: {
      type: [Object, null],
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const expanded = (0, import_vue5.ref)(false);
    const toggleSize = () => {
      var _props$image;
      if (!((_props$image = props.image) !== null && _props$image !== void 0 && _props$image.togglable)) {
        return;
      }
      expanded.value = !expanded.value;
    };
    (0, import_vue5.watch)(() => {
      var _props$image2;
      return (_props$image2 = props.image) === null || _props$image2 === void 0 ? void 0 : _props$image2.url;
    }, () => {
      expanded.value = false;
    });
    const __returned__ = {
      props,
      expanded,
      toggleSize
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue6 = require("vue");
var _hoisted_12 = {
  key: 0,
  class: "popup-image"
};
var _hoisted_2 = ["href", "title"];
var _hoisted_3 = ["src", "width"];
var _hoisted_4 = ["title"];
var _hoisted_5 = ["src", "width"];
function render2(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.image ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("span", _hoisted_12, [$props.image.href ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("a", {
    key: 0,
    class: "popup-image__link",
    href: $props.image.href,
    title: $props.image.title
  }, [(0, import_vue6.createElementVNode)("img", {
    class: "popup-image__thumb",
    src: $props.image.url,
    width: $props.image.width,
    style: (0, import_vue6.normalizeStyle)($setup.expanded ? {
      width: "100%"
    } : void 0),
    alt: ""
  }, null, 12, _hoisted_3)], 8, _hoisted_2)) : ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("a", {
    key: 1,
    class: "popup-image__link",
    href: "#",
    title: $props.image.title,
    onClick: (0, import_vue6.withModifiers)($setup.toggleSize, ["prevent"])
  }, [(0, import_vue6.createElementVNode)("img", {
    class: "popup-image__thumb",
    src: $props.image.url,
    width: $props.image.width,
    style: (0, import_vue6.normalizeStyle)($setup.expanded ? {
      width: "100%"
    } : void 0),
    alt: ""
  }, null, 12, _hoisted_5)], 8, _hoisted_4))])) : (0, import_vue6.createCommentVNode)("v-if", true);
}
//! src/Navigation_popups/modules/components/PopupImage.vue
PopupImage_default.render = render2;
PopupImage_default.__file = "src\\Navigation_popups\\modules\\components\\PopupImage.vue";
PopupImage_default.__scopeId = "data-v-91e9be5e";
var PopupImage_default2 = PopupImage_default;
var import_vue7 = require("vue");
var PopupLink_default = /* @__PURE__ */ (0, import_vue7.defineComponent)({
  __name: "PopupLink",
  props: {
    link: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const onClick = (event) => {
      if (!props.link.action) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      void props.link.action();
    };
    const onKeydown = (event) => {
      if (!props.link.action || props.link.href) {
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        void props.link.action();
      }
    };
    const __returned__ = {
      props,
      onClick,
      onKeydown
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue8 = require("vue");
var _hoisted_13 = ["href", "title", "target", "rel", "role", "tabindex", "data-nopopup", "data-popupkey"];
function render3(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue8.openBlock)(), (0, import_vue8.createElementBlock)(
    "span",
    {
      class: (0, import_vue8.normalizeClass)(["popup-link-wrapper", $setup.props.link.wrapperClass])
    },
    [(0, import_vue8.createElementVNode)("a", {
      class: (0, import_vue8.normalizeClass)(["popup-link", $setup.props.link.className]),
      href: $setup.props.link.href,
      title: $setup.props.link.title,
      target: $setup.props.link.newWindow ? "_blank" : void 0,
      rel: $setup.props.link.newWindow ? "noopener" : void 0,
      role: $setup.props.link.action && !$setup.props.link.href ? "button" : void 0,
      tabindex: $setup.props.link.action && !$setup.props.link.href ? 0 : void 0,
      "data-nopopup": $setup.props.link.noPopup ? "1" : void 0,
      "data-popupkey": $setup.props.link.shortcut,
      onClick: $setup.onClick,
      onKeydown: $setup.onKeydown
    }, (0, import_vue8.toDisplayString)($setup.props.link.label), 43, _hoisted_13)],
    2
    /* CLASS */
  );
}
//! src/Navigation_popups/modules/components/PopupLink.vue
PopupLink_default.render = render3;
PopupLink_default.__file = "src\\Navigation_popups\\modules\\components\\PopupLink.vue";
PopupLink_default.__scopeId = "data-v-f68fc605";
var PopupLink_default2 = PopupLink_default;
var import_vue11 = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue10 = require("vue");
//! src/Navigation_popups/modules/icons.ts
var cdxIconDownTriangle = "M5 8h10v1l-5 5-5-5z";
//! src/Navigation_popups/modules/components/navRender.ts
var import_vue9 = require("vue");
var renderNavNode = (node, key) => {
  if (node.type === "link") {
    return node.bold ? (0, import_vue9.h)("b", {
      key
    }, (0, import_vue9.h)(PopupLink_default2, {
      link: node.link
    })) : (0, import_vue9.h)(PopupLink_default2, {
      key,
      link: node.link
    });
  }
  if (node.type === "text") {
    return node.bold ? (0, import_vue9.h)("b", {
      key
    }, node.text) : (0, import_vue9.h)("span", {
      key
    }, node.text);
  }
  if (node.type === "break") {
    return (0, import_vue9.h)("br", {
      key
    });
  }
  if (node.type === "hr") {
    return (0, import_vue9.h)("hr", {
      key
    });
  }
  return null;
};
var downIcon = {
  path: cdxIconDownTriangle
};
var PopupMenu_default = (0, import_vue10.defineComponent)({
  name: "PopupMenu",
  props: {
    menu: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const open = (0, import_vue10.ref)(false);
    const root = (0, import_vue10.ref)(null);
    const setOpen = (value) => {
      open.value = value;
    };
    const toggle = () => {
      open.value = !open.value;
    };
    const closeOnOutsideClick = (event) => {
      const rootElement = root.value;
      if (rootElement && event.target instanceof Node && !rootElement.contains(event.target)) {
        open.value = false;
      }
    };
    const onKeydown = (event) => {
      if (event.key === "Escape") {
        open.value = false;
      }
    };
    (0, import_vue10.onMounted)(() => {
      document.addEventListener("click", closeOnOutsideClick);
    });
    (0, import_vue10.onBeforeUnmount)(() => {
      document.removeEventListener("click", closeOnOutsideClick);
    });
    return () => {
      const items = props.menu.items.map((item, index) => {
        if (item.type === "hr") {
          return (0, import_vue10.h)("li", {
            key: index,
            class: "popup-menu__divider",
            role: "separator"
          });
        }
        const rowNodes = item.nodes.map((node, nodeIndex) => {
          return renderNavNode(node, nodeIndex);
        });
        return (0, import_vue10.h)("li", {
          key: index,
          class: ["popup-menu__row", {
            "popup-menu__row--inline": item.inline
          }],
          role: "none"
        }, rowNodes);
      });
      return (0, import_vue10.h)("span", {
        ref: root,
        class: "popup-menu-wrapper",
        onMouseenter: () => {
          setOpen(true);
        },
        onMouseleave: () => {
          setOpen(false);
        },
        onKeydown
      }, [(0, import_vue10.h)(import_codex.CdxButton, {
        class: "popup-menu-trigger",
        weight: "quiet",
        size: "small",
        "aria-expanded": open.value,
        "aria-haspopup": "true",
        onClick: (event) => {
          event.stopPropagation();
          toggle();
        }
      }, {
        default: () => {
          var _props$menu$title;
          return [(0, import_vue10.h)("span", (_props$menu$title = props.menu.title) !== null && _props$menu$title !== void 0 ? _props$menu$title : ""), (0, import_vue10.h)(import_codex.CdxIcon, {
            icon: downIcon,
            size: "x-small"
          })];
        }
      }), (0, import_vue10.h)("ul", {
        class: "popup-menu",
        role: "menu",
        style: open.value ? void 0 : {
          display: "none"
        }
      }, items)]);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupMenu.vue
PopupMenu_default.__file = "src\\Navigation_popups\\modules\\components\\PopupMenu.vue";
PopupMenu_default.__scopeId = "data-v-40ab75e9";
var PopupMenu_default2 = PopupMenu_default;
var PopupNav_default = (0, import_vue11.defineComponent)({
  name: "PopupNav",
  props: {
    nodes: {
      type: Array,
      default: null
    }
  },
  setup(props) {
    return () => {
      if (!props.nodes) {
        return null;
      }
      const children = props.nodes.map((node, index) => {
        if (node.type === "menu") {
          return (0, import_vue11.h)(PopupMenu_default2, {
            key: index,
            menu: node
          });
        }
        return renderNavNode(node, index);
      });
      return (0, import_vue11.h)(import_vue11.Fragment, children);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupNav.vue
PopupNav_default.__file = "src\\Navigation_popups\\modules\\components\\PopupNav.vue";
var PopupNav_default2 = PopupNav_default;
var import_vue14 = require("vue");
var import_vue12 = require("vue");
var PopupDiff_default = (0, import_vue12.defineComponent)({
  name: "PopupDiff",
  props: {
    block: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    return () => {
      const {
        block
      } = props;
      const children = [(0, import_vue12.h)("hr")];
      if (block.dates.length) {
        const rows = block.dates.map((row, index) => {
          return (0, import_vue12.h)("tr", {
            key: index
          }, [(0, import_vue12.h)("td", [(0, import_vue12.h)(PopupLink_default2, {
            link: row.label
          })]), (0, import_vue12.h)("td", row.date)]);
        });
        children.push((0, import_vue12.h)("table", {
          class: "popup_diff_dates"
        }, rows), (0, import_vue12.h)("hr"));
      }
      block.htmlChunks.forEach((chunk, index) => {
        if (index > 0) {
          children.push((0, import_vue12.h)("hr"));
        }
        children.push((0, import_vue12.h)(PopupHtml_default2, {
          htmlContent: chunk
        }));
      });
      if (block.truncated) {
        children.push((0, import_vue12.h)("hr"), (0, import_vue12.h)("b", block.truncatedText));
      }
      return (0, import_vue12.h)("div", {
        class: "popup-diff"
      }, children);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupDiff.vue
PopupDiff_default.__file = "src\\Navigation_popups\\modules\\components\\PopupDiff.vue";
PopupDiff_default.__scopeId = "data-v-cf93c917";
var PopupDiff_default2 = PopupDiff_default;
var import_vue13 = require("vue");
var PopupHistoryTable_default = (0, import_vue13.defineComponent)({
  name: "PopupHistoryTable",
  props: {
    rows: {
      type: Array,
      required: true
    }
  },
  setup(props) {
    return () => {
      const rows = props.rows.map((row, index) => {
        if (row.type === "day") {
          return (0, import_vue13.h)("tr", {
            key: index
          }, [(0, import_vue13.h)("td", {
            colspan: 4
          }, [(0, import_vue13.h)("span", {
            class: "popup_history_date"
          }, row.label)])]);
        }
        const col1 = [];
        row.col1.forEach((link, linkIndex) => {
          col1.push((0, import_vue13.h)(PopupLink_default2, {
            key: linkIndex,
            link
          }));
          if (linkIndex < row.col1.length - 1) {
            col1.push(" | ");
          }
        });
        return (0, import_vue13.h)("tr", {
          key: index,
          class: row.index % 2 ? "popup_history_row_odd" : "popup_history_row_even"
        }, [(0, import_vue13.h)("td", col1), (0, import_vue13.h)("td", [(0, import_vue13.h)(PopupLink_default2, {
          link: row.time
        })]), (0, import_vue13.h)("td", [row.minorCol3 ? (0, import_vue13.h)("b", "m ") : null, (0, import_vue13.h)(PopupLink_default2, {
          link: row.editor
        })]), (0, import_vue13.h)("td", [row.minorCol4 ? (0, import_vue13.h)("b", "m ") : null, (0, import_vue13.h)(PopupHtml_default2, {
          htmlContent: row.htmlComment
        })])]);
      });
      return (0, import_vue13.h)("table", {
        class: "popup-history"
      }, rows);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupHistoryTable.vue
PopupHistoryTable_default.__file = "src\\Navigation_popups\\modules\\components\\PopupHistoryTable.vue";
PopupHistoryTable_default.__scopeId = "data-v-b4588295";
var PopupHistoryTable_default2 = PopupHistoryTable_default;
var renderEntry = (entryText) => {
  let content = entryText.text;
  if (entryText.italic) {
    content = (0, import_vue14.h)("i", content);
  }
  if (entryText.bold) {
    content = (0, import_vue14.h)("b", content);
  }
  return content;
};
var renderBlock = (block, key) => {
  const nodes = [];
  if (block.hrBefore) {
    nodes.push((0, import_vue14.h)("hr", {
      key: `hr-${key}`
    }));
  }
  switch (block.kind) {
    case "html":
      nodes.push((0, import_vue14.h)(PopupHtml_default2, {
        key,
        htmlContent: block.htmlContent
      }));
      break;
    case "text":
      nodes.push((0, import_vue14.h)("div", {
        key,
        class: "popup-text"
      }, block.text));
      break;
    case "links": {
      const links = block.heading ? [(0, import_vue14.h)("h2", block.heading)] : [];
      block.links.forEach((link, linkIndex) => {
        links.push((0, import_vue14.h)(PopupLink_default2, {
          key: linkIndex,
          link
        }));
        if (linkIndex < block.links.length - 1) {
          links.push(", ");
        }
      });
      if (block.suffix) {
        links.push(block.suffix);
      }
      nodes.push((0, import_vue14.h)("div", {
        key,
        class: "popup-links-block"
      }, links));
      break;
    }
    case "history":
      nodes.push((0, import_vue14.h)(PopupHistoryTable_default2, {
        key,
        rows: block.rows
      }));
      break;
    case "userinfo": {
      const entries = [];
      block.entries.forEach((entry, entryIndex) => {
        entries.push(renderEntry(entry));
        if (entryIndex < block.entries.length - 1) {
          entries.push(", ");
        }
      });
      nodes.push((0, import_vue14.h)("div", {
        key,
        class: "popup-userinfo"
      }, entries));
      break;
    }
    case "diff":
      nodes.push((0, import_vue14.h)(PopupDiff_default2, {
        key,
        block
      }));
      break;
    case "alt":
      nodes.push((0, import_vue14.h)("div", {
        key,
        class: "popup-alt"
      }, [(0, import_vue14.h)("b", block.label), " ", block.text]));
      break;
    case "shared":
      nodes.push((0, import_vue14.h)("div", {
        key,
        class: "popup-shared"
      }, [block.label, ": ", (0, import_vue14.h)(PopupLink_default2, {
        link: block.link
      })]));
      break;
  }
  return nodes;
};
var PopupPreview_default = (0, import_vue14.defineComponent)({
  name: "PopupPreview",
  props: {
    blocks: {
      type: Array,
      default: null
    }
  },
  setup(props) {
    return () => {
      if (!props.blocks || props.blocks.length === 0) {
        return null;
      }
      const children = [];
      props.blocks.forEach((block, index) => {
        children.push(...renderBlock(block, index));
      });
      return (0, import_vue14.h)("div", {
        class: "popupPreview"
      }, children);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupPreview.vue
PopupPreview_default.__file = "src\\Navigation_popups\\modules\\components\\PopupPreview.vue";
PopupPreview_default.__scopeId = "data-v-dc86e906";
var PopupPreview_default2 = PopupPreview_default;
//! src/Navigation_popups/modules/pg.ts
var pg = {
  api: {},
  re: {},
  ns: {},
  string: {},
  wiki: {},
  user: {},
  misc: {},
  option: {},
  optionDefault: {},
  flag: {},
  cache: {},
  structures: {},
  timer: {},
  counter: {},
  current: {},
  fn: {},
  escapeQuotesHTML: (text) => {
    return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  },
  unescapeQuotesHTML: (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  },
  endoflist: null
};
//! src/Navigation_popups/modules/titles.ts
var Stringwrapper = class Stringwrapper2 {
  constructor() {
    _defineProperty(this, "value", null);
  }
  /**
   * Wrapper for this.toString().indexOf()
   *
   * @param {string} x
   * @type integer
   */
  indexOf(x) {
    return this.toString().indexOf(x);
  }
  /**
   * Returns this.value.
   *
   * @type String
   */
  toString() {
    return this.value;
  }
  /**
   * Wrapper for {@source String#parenSplit} applied to this.toString()
   *
   * @param {string | RegExp} x
   * @type Array
   */
  split(x) {
    return this.toString().split(x);
  }
  /**
   * Wrapper for this.toString().substring()
   *
   * @param {number} x
   * @param {number} y (optional)
   * @type String
   */
  substring(x, y) {
    if (y === void 0) {
      return this.toString().slice(Math.max(0, x));
    }
    return this.toString().substring(x, y);
  }
  /**
   * Wrapper for this.toString().replace()
   *
   * @param {string | RegExp} x
   * @param {string} y
   * @type String
   */
  replace(x, y) {
    return this.toString().replace(x, y);
  }
};
var Title = (_Title2 = class _Title extends Stringwrapper {
  constructor(val) {
    super();
    _defineProperty(this, "anchor", void 0);
    _defineProperty(this, "ns", void 0);
    _defineProperty(this, "oldid", void 0);
    _defineProperty(this, "title", void 0);
    this.value = null;
    this.anchor = "";
    this.setUtf(val);
  }
  /**
   * Returns the canonical representation of the article title, optionally without anchor.
   *
   * @param {boolean} omitAnchor
   * @fixme Decide specs for anchor
   * @return String The article title and the anchor.
   */
  toString(omitAnchor) {
    return this.value + (!omitAnchor && this.anchor ? `#${this.anchorString()}` : "");
  }
  anchorString() {
    if (!this.anchor) {
      return "";
    }
    const split = this.anchor.split(/((?:\.[\dA-F]{2})+)/);
    const len = split.length;
    let value = "";
    for (let j = 1; j < len; j += 2) {
      value = split[j].split(".").join("%");
      try {
        value = decodeURIComponent(value);
      } catch {
      }
      split[j] = value.split("_").join(" ");
    }
    let ret = split.join("");
    if (ret.includes("%")) {
      try {
        ret = decodeURIComponent(ret);
      } catch {
      }
    }
    return ret;
  }
  urlAnchor() {
    return this.anchor;
  }
  anchorFromUtf(str) {
    this.anchor = str.split(" ").join("_");
  }
  fromURL(h8) {
    if (typeof h8 !== "string") {
      this.value = null;
      return this;
    }
    const splitted = h8.split("?");
    splitted[0] = splitted[0].split("&").join("%26");
    const url = splitted.join("?");
    const contribs = pg.re.contribs.exec(url);
    if (contribs) {
      if (contribs[1] === "title=") {
        contribs[3] = contribs[3].split("+").join(" ");
      }
      const u = new _Title(contribs[3]);
      this.setUtf(_Title.decodeNasties(`${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:${u.stripNamespace()}`));
      return this;
    }
    const email = pg.re.email.exec(url);
    if (email) {
      this.setUtf(_Title.decodeNasties(`${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:${new _Title(email[3]).stripNamespace()}`));
      return this;
    }
    const backlinks = pg.re.backlinks.exec(url);
    if (backlinks) {
      this.setUtf(_Title.decodeNasties(new _Title(backlinks[3])));
      return this;
    }
    const specialdiff = pg.re.specialdiff.exec(url);
    if (specialdiff) {
      this.setUtf(_Title.decodeNasties(new _Title(`${mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId]}:Diff`)));
      return this;
    }
    const m = pg.re.main.exec(url);
    if (m === null) {
      this.value = null;
    } else {
      const fromBotInterface = /\?(.+&)?title=/.test(url);
      if (fromBotInterface) {
        m[2] = m[2].split("+").join("_");
      }
      const extracted = m[2] + (m[3] ? `#${m[3]}` : "");
      this.setUtf(_Title.decodeNasties(extracted));
    }
    return this;
  }
  static decodeNasties(txt) {
    try {
      let ret = decodeURIComponent(_Title.decodeEscapes(txt.toString()));
      ret = ret.replace(/[ _]*$/, "");
      return ret;
    } catch {
      return txt.toString();
    }
  }
  // Decode valid %-encodings, otherwise escape them
  static decodeEscapes(txt) {
    const split = txt.split(/((?:%[\dA-Fa-f]{2})+)/);
    const len = split.length;
    if (len === 1) {
      return split[0].replace(/%(?![\dA-Fa-f]{2})/g, "%25");
    }
    for (let i = 1; i < len; i += 2) {
      split[i] = decodeURIComponent(split[i]);
    }
    return split.join("");
  }
  fromAnchor(a) {
    if (!a) {
      this.value = null;
      return this;
    }
    return this.fromURL(a.href);
  }
  fromWikiText(txt) {
    txt = myDecodeURI(txt);
    this.setUtf(txt);
    return this;
  }
  hintValue() {
    if (!this.value) {
      return "";
    }
    return safeDecodeURI(this.value);
  }
  toUserName(withNs) {
    if (this.namespaceId() !== pg.nsUserId && this.namespaceId() !== pg.nsUsertalkId) {
      this.value = null;
      return;
    }
    this.value = (withNs ? `${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:` : "") + this.stripNamespace().split("/")[0];
  }
  userName(withNs) {
    const t = new _Title(this.value);
    t.toUserName(withNs);
    if (t.value) {
      return t;
    }
    return null;
  }
  toTalkPage() {
    if (this.value === null) {
      return null;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId >= 0 && namespaceId % 2 === 0) {
      const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId + 1];
      if (localizedNamespace !== void 0) {
        this.value = localizedNamespace === "" ? this.stripNamespace() : `${localizedNamespace.split(" ").join("_")}:${this.stripNamespace()}`;
        return this.value;
      }
    }
    this.value = null;
    return null;
  }
  // Return canonical, localized namespace
  namespace() {
    return mw.config.get("wgFormattedNamespaces")[this.namespaceId()];
  }
  namespaceId() {
    const value = this.value;
    const n = value.indexOf(":");
    if (n === -1) {
      return 0;
    }
    const namespaceId = mw.config.get("wgNamespaceIds")[value.slice(0, Math.max(0, n)).split(" ").join("_").toLowerCase()];
    if (namespaceId === void 0) {
      return 0;
    }
    return namespaceId;
  }
  talkPage() {
    const t = new _Title(this.value);
    t.toTalkPage();
    if (t.value) {
      return t;
    }
    return null;
  }
  isTalkPage() {
    if (this.talkPage() === null) {
      return true;
    }
    return false;
  }
  toArticleFromTalkPage() {
    if (this.value === null) {
      return null;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId >= 0 && namespaceId % 2 === 1) {
      const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId - 1];
      if (localizedNamespace !== void 0) {
        this.value = localizedNamespace === "" ? this.stripNamespace() : `${localizedNamespace.split(" ").join("_")}:${this.stripNamespace()}`;
        return this.value;
      }
    }
    this.value = null;
    return null;
  }
  articleFromTalkPage() {
    const t = new _Title(this.value);
    t.toArticleFromTalkPage();
    if (t.value) {
      return t;
    }
    return null;
  }
  articleFromTalkOrArticle() {
    const t = new _Title(this.value);
    if (t.toArticleFromTalkPage()) {
      return t;
    }
    return this;
  }
  isIpUser() {
    var _this$userName$toStri, _this$userName;
    return pg.re.ipUser.test((_this$userName$toStri = (_this$userName = this.userName()) === null || _this$userName === void 0 ? void 0 : _this$userName.toString()) !== null && _this$userName$toStri !== void 0 ? _this$userName$toStri : "");
  }
  stripNamespace() {
    const value = this.value;
    const n = value.indexOf(":");
    if (n === -1) {
      return value;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId === pg.nsMainspaceId) {
      return value;
    }
    return value.slice(Math.max(0, n + 1));
  }
  setUtf(value) {
    var _value$toString;
    const val = typeof value === "string" ? value : (_value$toString = value === null || value === void 0 ? void 0 : value.toString()) !== null && _value$toString !== void 0 ? _value$toString : "";
    if (!val) {
      this.value = "";
      return;
    }
    const anch = val.indexOf("#");
    if (anch === -1) {
      this.value = val.split("_").join(" ");
      this.anchor = "";
      return;
    }
    this.value = val.slice(0, Math.max(0, anch)).split("_").join(" ");
    this.anchor = val.slice(Math.max(0, anch + 1));
    this.ns = null;
  }
  setUrl(urlfrag) {
    const anch = urlfrag.indexOf("#");
    this.value = safeDecodeURI(urlfrag.slice(0, Math.max(0, anch)));
    this.anchor = this.value.slice(Math.max(0, anch + 1));
  }
  append(x) {
    this.setUtf(this.value + x);
  }
  urlString(x) {
    x || (x = {});
    let v = this.toString(true);
    if (!x.omitAnchor && this.anchor) {
      v += `#${this.urlAnchor()}`;
    }
    if (!x.keepSpaces) {
      v = v.split(" ").join("_");
    }
    return encodeURI(v).split("&").join("%26").split("?").join("%3F").split("+").join("%2B");
  }
  removeAnchor() {
    return new _Title(this.toString(true));
  }
  toUrl() {
    return pg.wiki.titlebase + this.urlString();
  }
}, _defineProperty(_Title2, "fromURL", (h8) => {
  return new _Title2().fromURL(h8);
}), _defineProperty(_Title2, "fromAnchor", (a) => {
  return new _Title2().fromAnchor(a);
}), _defineProperty(_Title2, "fromWikiText", (txt) => {
  return new _Title2().fromWikiText(txt);
}), _Title2);
var parseParams = (url) => {
  const specialDiff = pg.re.specialdiff.exec(url);
  if (specialDiff) {
    const split = specialDiff[1].split("/");
    if (split.length === 1) {
      return {
        oldid: split[0],
        diff: "prev"
      };
    } else if (split.length === 2) {
      return {
        oldid: split[0],
        diff: split[1]
      };
    }
  }
  const ret = {};
  if (!url.includes("?")) {
    return ret;
  }
  url = url.split("#")[0];
  const s = url.split("?").slice(1).join(",");
  const t = s.split("&");
  for (const element of t) {
    const z = element.split("=");
    z.push(null);
    ret[z[0]] = z[1];
  }
  if (ret.diff && ret.oldid === void 0) {
    ret.oldid = "prev";
  }
  if (ret.oldid && (ret.oldid === "prev" || ret.oldid === "next" || ret.oldid === "cur")) {
    const helper = ret.diff;
    ret.diff = ret.oldid;
    ret.oldid = helper;
  }
  return ret;
};
var myDecodeURI = (str) => {
  let ret;
  try {
    ret = decodeURIComponent(str.toString());
  } catch {
    return str;
  }
  for (const {
    from,
    to
  } of pg.misc.decodeExtras) {
    ret = ret.split(from).join(to);
  }
  return ret;
};
var safeDecodeURI = (str) => {
  const ret = myDecodeURI(str);
  return ret || str;
};
var isDisambig = (data, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return false;
  }
  return !article.isTalkPage() && pg.re.disambig.test(data);
};
var stubCount = (data, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return false;
  }
  let sectStub = 0;
  let realStub = 0;
  if (pg.re.stub.test(data)) {
    const s = data.split(pg.re.stub);
    for (let i = 1; i < s.length; i += 2) {
      if (s[i]) {
        ++sectStub;
      } else {
        ++realStub;
      }
    }
  }
  return {
    real: realStub,
    sect: sectStub
  };
};
var isValidImageName = (str) => {
  return !str.includes("{");
};
var isInStrippableNamespace = (article) => {
  return article.namespaceId() !== 0;
};
var anchorContainsImage = (a) => {
  if (a === null) {
    return false;
  }
  const kids = a.childNodes;
  for (const kid of kids) {
    if (kid.nodeName === "IMG") {
      return true;
    }
  }
  return false;
};
var markNopopupSpanLinksDone = false;
var isPopupLink = (a) => {
  if (!markNopopupSpanLinksDone) {
    markNopopupSpanLinks();
  }
  if (a.inNopopupSpan) {
    return false;
  }
  if (a.onmousedown || a.getAttribute("nopopup") || a.getAttribute("data-nopopup")) {
    return false;
  }
  const h8 = a.href;
  if (h8 === `${document.location.href}#`) {
    return false;
  }
  if (!pg.re.basenames.test(h8)) {
    return false;
  }
  if (!pg.re.urlNoPopup.test(h8)) {
    return true;
  }
  return (pg.re.email.test(h8) || pg.re.contribs.test(h8) || pg.re.backlinks.test(h8) || pg.re.specialdiff.test(h8)) && !h8.includes("&limit=");
};
var markNopopupSpanLinks = function markNopopupSpanLinks2() {
  if (!getValueOf("popupOnlyArticleLinks")) {
    fixVectorMenuPopups();
  }
  const $body = $("body");
  const s = $body.find(".nopopups").toArray();
  for (const element of s) {
    const as = element.querySelectorAll("a");
    for (const a of as) {
      a.inNopopupSpan = true;
    }
  }
  markNopopupSpanLinksDone = true;
};
var fixVectorMenuPopups = () => {
  const $body = $("body");
  $body.find("nav.vector-menu h3:first a:first").prop("inNopopupSpan", true);
};
//! src/Navigation_popups/modules/string.ts
var import_ext_gadget = require("ext.gadget.i18n");
var uls = (hans, hant = hans) => (0, import_ext_gadget.localize)({
  "zh-hans": hans,
  "zh-hant": hant,
  en: hans
});
var message = {
  // summary data, searching etc.
  article: uls("条目", "條目"),
  category: uls("个分类", "個分類"),
  categories: uls("个分类", "個分類"),
  image: uls("个文件", "個檔案"),
  images: uls("个文件", "個檔案"),
  stub: "小作品",
  "section stub": uls("小章节", "小章節"),
  "Empty page": uls("空页面", "空頁面"),
  kB: uls("千字节<sub>（以1000为一进）</sub>", "千位元組<sub>（以1000為一進）</sub>"),
  bytes: uls("字节", "位元組"),
  day: "天",
  days: "天",
  hour: uls("小时", "小時"),
  hours: uls("小时", "小時"),
  minute: "分",
  minutes: "分",
  second: "秒",
  seconds: "秒",
  week: "周",
  weeks: "周",
  search: uls("搜索", "搜尋"),
  SearchHint: uls("搜索包含 %s 的页面", "搜尋包含 %s 的頁面"),
  "more...": "更多……",
  // article-related actions and info
  // (some actions also apply to user pages)
  actions: uls("操作", "動作"),
  // /// view articles and view talk
  popupsMenu: "Popups",
  "disable previews": uls("禁用预览", "禁用預覽"),
  togglePreviewsHint: uls("切换本页 Popups 的预览开关", "切換本頁 Popups 的預覽開關"),
  "toggle previews": uls("切换预览开关", "切換預覽開關"),
  reset: uls("复位", "複位"),
  disable: "禁用 Popups",
  disablePopupsHint: uls("在本页禁用 Popups，刷新页面以重新启用。", "在本頁禁用 Popups，重新整理頁面以重新啟用。"),
  purgePopupsHint: uls("复位 Popups，清除所有缓存数据。", "複位 Popups，清除所有快取資料。"),
  spacebar: "空格",
  view: uls("查看", "檢視"),
  "view article": uls("查看条目", "檢視條目"),
  viewHint: uls("前往 %s", "前往 %s"),
  talk: uls("讨论", "討論"),
  "talk page": uls("讨论页", "討論頁"),
  "this&nbsp;revision": uls("此修订版本", "此修訂版本"),
  "revision %s of %s": uls("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "Revision %s of %s": uls("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "the revision prior to revision %s of %s": uls("页面 $2 的修订版本 $1 之前的修订版本", "頁面 $2 的修訂版本 $1 之前的修訂版本"),
  "Toggle image size": uls("点击切换图片大小", "點擊切換圖片大小"),
  del: uls("删除", "删除"),
  // /// delete, protect, move
  delete: uls("删除", "删除"),
  deleteHint: uls("删除 %s", "删除 %s"),
  undeleteShort: uls("恢复", "恢復"),
  UndeleteHint: uls("恢复 %s", "恢復 %s"),
  protect: uls("保护", "保護"),
  protectHint: uls("保护 %s", "保護 %s"),
  unprotectShort: uls("解除", "解除"),
  unprotectHint: uls("解除对 %s 的保护", "解除對 %s 的保護"),
  move: uls("移动", "移動"),
  "move page": uls("移动页面", "移動頁面"),
  MovepageHint: uls("修改 %s 的标题", "修改 %s 的標題"),
  edit: uls("编辑", "編輯"),
  // /// edit articles and talk
  "edit article": uls("编辑条目", "編輯條目"),
  editHint: uls("修改 %s 的内容", "修改 %s 的內容"),
  "edit talk": uls("编辑讨论页", "編輯對話頁"),
  new: uls("新", "新"),
  "new topic": uls("新话题", "新話題"),
  newSectionHint: uls("在 %s 增加新的讨论话题", "在 %s 增加新的討論話題"),
  hist: uls("历史", "歷史"),
  // /// history, diffs, editors, related
  history: uls("历史", "歷史"),
  historyHint: uls("%s 的修订历史", "%s 的修訂歷史"),
  last: uls("之前", "之前"),
  // [[MediaWiki:Last]]
  lastEdit: uls("最近更改", "最近更改"),
  "show last edit": uls("最近一次更改", "最新一次修訂"),
  "Show the last edit": uls("显示最近一次更改的差异", "顯示最新一次修訂的差異"),
  lastContrib: uls("最近编辑", "最近編輯"),
  "last set of edits": uls("最近编辑", "最近編輯"),
  lastContribHint: uls("显示由最后一位编辑者造成的差异", "顯示由最後一位編輯者製造的差異"),
  cur: uls("当前", "當前"),
  diffCur: uls("与当前版本的差异", "與目前版本的差異"),
  "Show changes since revision %s": uls("显示自修订版本 %s 的差异", "顯示自修訂版本 %s 的差異"),
  "%s old": uls("%s 前的最后版本", "%s 前的最后版本"),
  // as in 4 weeks old
  oldEdit: uls("旧编辑", "舊編輯"),
  purge: uls("清除缓存", "清除快取"),
  purgeHint: uls("清除服务器中 %s 的缓存", "清除伺服器中 %s 的快取"),
  "Show the edit made to get revision": uls("显示编辑以得到修订版本", "顯示編輯以得到修訂版本"),
  sinceMe: uls("自我", "自我"),
  "changes since mine": uls("自我修订的差异", "自我修訂的差異"),
  sinceMeHint: uls("显示自我上次修改以来的差异", "顯示自我上次修改以來的差異"),
  "Couldn't find an edit by %s\nin the last %s edits to\n%s": uls("在 $3 最近 $2 次编辑中找不到 $1 做出的修改", "在 $3 最近 $2 次編輯中找不到 $1 做出的修改"),
  eds: uls("编辑", "編輯"),
  editors: uls("编辑者", "編輯者"),
  editorListHint: uls("列出编辑过 %s 的用户", "列出編輯過 %s 的使用者"),
  related: uls("相关", "相關"),
  relatedChanges: uls("相关更改", "相關更改"),
  "related changes": uls("相关更改", "相關更改"),
  RecentchangeslinkedHint: uls("显示相关 %s 的修改", "顯示相關 %s 的修改"),
  editOld: uls("编辑旧版", "編輯舊版"),
  // /// edit old version, or revert
  rv: uls("回退", "恢復"),
  revert: uls("回退", "恢復"),
  revertHint: uls("回退到 %s", "恢復到 %s"),
  undo: uls("撤销", "撤銷"),
  undoHint: uls("撤销这次编辑", "撤銷這次編輯"),
  defaultpopupRedlinkSummary: uls("移除到空页面[[%s]]的链接（Popups）", "移除到空頁面[[%s]]的連結（Popups）"),
  defaultpopupFixDabsSummary: uls("消歧义[[%s]]到[[%s]]（Popups）", "消歧義[[%s]]到[[%s]]（Popups）"),
  defaultpopupFixRedirsSummary: uls("忽略从[[%s]]到[[%s]]的重定向（Popups）", "忽略從[[%s]]到[[%s]]的重新導向（Popups）"),
  defaultpopupExtendedRevertSummary: uls("回退到$2在$1时编辑的修订版本$3（Popups）", "還原到$2在$1時製作的修訂版本$3（Popups）"),
  defaultpopupRevertToPreviousSummary: uls("回退到修订版本%s的上一个版本（Popups）", "還原到修訂版本%s的上一個版本（Popups）"),
  defaultpopupRevertSummary: uls("回退到修订版本%s（Popups）", "還原到修訂版本%s（Popups）"),
  defaultpopupQueriedRevertToPreviousSummary: uls("回退到修订版本$1的上一个版本，由$3在$2时编辑（Popups）", "還原到修訂版本$1的上一個版本，由$3在$2時製作（Popups）"),
  defaultpopupQueriedRevertSummary: uls("回退到$3在$2时编辑的修订版本$1（Popups）", "還原到$3在$2時製作的修訂版本$1（Popups）"),
  defaultpopupRmDabLinkSummary: uls("移除到消歧义页[[%s]]的链接（Popups）", "移除到消歧義頁[[%s]]的連結（Popups）"),
  Redirects: uls("重定向", "重定向"),
  // as in Redirects to ...
  // " to ": uls( "到","到" ),
  // as in Redirects to ...
  "Bypass redirect": uls("忽略重定向", "忽略重新導向"),
  disambig: uls("消歧义", "消歧義"),
  // /// add or remove dab etc.
  disambigHint: uls("消歧义这个链接到 [[%s]]", "消歧義這個連結到 [[%s]]"),
  "Click to disambiguate this link to:": uls("点击以消歧义这个链接到：", "點擊以消歧義這個連結到："),
  "remove this link": uls("移除链接", "移除連結"),
  "remove all links to this page from this article": uls("移除此条目到这页的所有链接", "移除此條目到這頁的所有連結"),
  "remove all links to this disambig page from this article": uls("移除此条目到这消歧义的所有链接", "移除此條目到這消歧義的所有連結"),
  mainlink: uls("主链接", "主連結"),
  // /// links, watch, unwatch
  wikiLink: uls("个内部链接", "个內部連結"),
  wikiLinks: uls("个内部链接", "个內部連結"),
  "links here": uls("链入", "鏈入"),
  whatLinksHere: uls("链入页面", "鏈入頁面"),
  "what links here": uls("链入页面", "鏈入頁面"),
  WhatlinkshereHint: uls("显示链接到 %s 的页面", "顯示連結到 %s 的頁面"),
  unwatchShort: uls("取消", "取消"),
  watchThingy: uls("监视", "監視"),
  // called watchThingy because {}.watch is a function
  watchHint: uls("加入 %s 到我的监视列表", "加入 %s 到我的監視列表"),
  unwatchHint: uls("从我的监视列表移除 %s", "從我的監視列表移除 %s"),
  "Only found one editor: %s made %s edits": uls("仅找到一位编者：%s 制造了 %s 次编辑", "僅找到一位編者：%s 製造了 %s 次編輯"),
  "%s seems to be the last editor to the page %s": uls("%s 看上去是 %s 这页的最后一位编者", "%s 看上去是 %s 這頁的最後一位編者"),
  // diff previews
  "Diff truncated for performance reasons": uls("出于性能考虑，差异已被截断", "出於效能考慮，差異已被截斷"),
  "Old revision": uls("旧版本", "舊版本"),
  "New revision": uls("新版本", "新版本"),
  // other special previews
  "Empty category": uls("空的分类", "空的分類"),
  "Category members (%s shown)": uls("分类成员（%s 显示）", "分類成員（%s 顯示）"),
  "No image links found": uls("未找到文件链接", "未找到檔案連結"),
  "File links": uls("文件链接", "檔案連結"),
  // user-related actions and info
  user: uls("用户", "使用者"),
  // /// user page, talk, email, space
  "user&nbsp;page": uls("用户页", "使用者頁"),
  "user talk": uls("用户讨论", "使用者對話"),
  "edit user talk": uls("编辑用户讨论", "編輯使用者對話"),
  "leave comment": uls("留言", "留言"),
  email: uls("电邮", "電郵"),
  "email user": uls("电邮用户", "電郵使用者"),
  space: uls("子页面", "子頁面"),
  count: uls("统计", "統計"),
  // /// contributions, tree, log
  "edit counter": uls("编辑次数", "編輯次數"),
  contribs: uls("贡献", "貢獻"),
  contributions: uls("贡献", "貢獻"),
  deletedContribs: uls("已删除的贡献", "已刪除的貢獻"),
  ContributionsHint: uls("%s 的用户贡献", "%s 的使用者貢獻"),
  log: uls("日志", "日誌"),
  "user log": uls("用户日志", "使用者日誌"),
  userLogHint: uls("显示 %s 的用户日志", "顯示 %s 的使用者日誌"),
  unblockShort: uls("解除", "解除"),
  block: uls("封禁", "封鎖"),
  "block user": uls("封禁用户", "封鎖使用者"),
  IpblocklistHint: uls("解封 %s", "解封 %s"),
  BlockipHint: uls("封禁 %s", "封鎖 %s"),
  "block log": uls("封禁日志", "封鎖日誌"),
  blockLogHint: uls("显示 %s 的封禁日志", "顯示 %s 的封鎖日誌"),
  protectLogHint: uls("显示 %s 的保护日志", "顯示 %s 的保護日誌"),
  pageLogHint: uls("显示 %s 的日志", "顯示 %s 的日誌"),
  deleteLogHint: uls("显示 %s 的删除日志", "顯示 %s 的刪除日誌"),
  // Autoediting
  "Enter a non-empty edit summary or press cancel to abort": uls("输入编辑摘要，或按取消中止操作", "輸入編輯摘要，或按取消中止操作"),
  "Failed to get revision information, please edit manually.\n\n": uls("获取修订版本信息失败，请手动修改。\n\n", "獲取修訂版本資訊失敗，請手動修改。\n\n"),
  "The %s button has been automatically clicked. Please wait for the next page to load.": uls("按钮 %s 已被自动点击，请等待下一个页面加载。", "按鈕 %s 已被自動點擊，請等待下一個頁面載入。"),
  "Could not find button %s. Please check the settings in your javascript file.": uls("找不到按钮 %s，请检查您 JavaScript 文件中的设置。", "找不到按鈕 %s，請檢查您 JavaScript 檔案中的設定。"),
  // Popups setup
  "Open full-size image": uls("查看全尺寸图像", "檢視全尺寸影像"),
  // 以下内容由 AnnAngela 补正
  "enable previews": uls("启用预览", "啟用預覽"),
  "show preview": uls("禁用预览", "禁用預覽"),
  "send thanks": uls("发送感谢", "傳送感謝"),
  ThanksHint: uls("向该用户发送一封感谢消息", "向該使用者傳送一封感謝訊息"),
  "mark patrolled": uls("标记为已巡查", "標記為已巡查"),
  markpatrolledHint: uls("标记该编辑为已巡查", "標記該編輯為已巡查"),
  "Could not marked this edit as patrolled": uls("无法标记该编辑为已巡查", "無法標記該編輯為已巡查"),
  defaultpopupReviewedSummary: uls("标记从版本%s到%s间的编辑为已巡查", "標記從版本%s到%s間的編輯為已巡查"),
  "Image from Qiuwen Baike": uls("共享图片", "共用圖片"),
  "Description page": uls("图片描述页", "圖片描述頁"),
  "Alt text:": uls("替换文本（Alt）：", "替換文字（Alt）："),
  revdel: uls("历史版本被隐藏", "歷史版本被隱藏"),
  DeletedcontributionsHint: uls("用户%s的被删除编辑次数", "使用者%s的被刪除編輯次數"),
  "No backlinks found": uls("找不到链入页面", "找不到鏈入頁面"),
  " and more": uls("以及其他页面", "以及其他頁面"),
  "Not a registered username": uls("非已注册的用户", "非已註冊的使用者"),
  BLOCKED: uls("被封禁", "被封鎖"),
  "Has blocks": uls("被部分封禁", "被部分封鎖"),
  " edits since: ": uls("次编辑，注册日期为", "次編輯，註冊日期為"),
  "last edit on ": uls("最后一次编辑于", "最後一次編輯於"),
  EmailUserHint: uls("给 %s 发送电子邮件", "給 %s 發送電子郵件"),
  RANGEBLOCKED: uls("IP段被封禁", "IP段被封鎖"),
  "IP user": uls("IP用户", "IP使用者"),
  HIDDEN: uls("全域隐藏", "全域隱藏"),
  LOCKED: uls("全域锁定", "全域鎖定"),
  "Invalid user": uls("非法用户名", "非法使用者名稱"),
  diff: uls("差异", "差異"),
  " to ": "至",
  arin: "ARIN lookup",
  editCounterLinkHint: "Count the contributions made by %s",
  "Look up %s in ARIN whois database": "Look up %s in the ARIN whois database",
  "he/him": "he/him",
  "she/her": "she/her",
  autoedit_version: "np20140416",
  PrefixIndexHint: uls("显示用户%s的子页面", "顯示使用者%s的子頁面")
};
//! src/Navigation_popups/modules/tools.ts
var getJsObj = (json) => {
  try {
    const json_ret = JSON.parse(json);
    if (json_ret.warnings) {
      for (const warning of json_ret.warnings) {
        if (warning["*"]) {
          log(warning["*"]);
        } else {
          log(warning.warnings);
        }
      }
    } else if (json_ret.error) {
      errlog(`${json_ret.error.code}: ${json_ret.error.info}`);
    }
    return json_ret;
  } catch {
    errlog(`Something went wrong with getJsObj, json=${json}`);
    return 1;
  }
};
var anyChild = (obj) => {
  const record = obj;
  for (const p in record) {
    if (!Object.hasOwn(record, p)) {
      continue;
    }
    return record[p];
  }
  return null;
};
var upcaseFirst = (str) => {
  if (typeof str !== "string" || str === "") {
    return;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
};
var literalizeRegex = (str) => {
  return mw.util.escapeRegExp(str);
};
var entify = (str) => {
  return str.split("&").join("&amp;").split("<").join("&lt;").split(">").join(
    "&gt;"
    /* +shy */
  ).split('"').join("&quot;");
};
var removeNulls = (val) => {
  return val !== null;
};
var decodeEntities = (text) => {
  if (!text.includes("&")) {
    return text;
  }
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return textarea.value;
};
var autoClickToken = () => {
  return mw.user.sessionId();
};
var joinPath = (list) => {
  return list.filter(removeNulls).join("/");
};
var simplePrintf = (str, subs) => {
  if (!str || !subs) {
    return str;
  }
  const ret = [];
  const s = str.split(/(%s|\$\d+)/);
  let i = 0;
  do {
    ret.push(s.shift());
    if (s.length === 0) {
      break;
    }
    const cmd = s.shift();
    if (cmd === "%s") {
      if (i < subs.length) {
        ret.push(subs[i]);
      } else {
        ret.push(cmd);
      }
      ++i;
    } else {
      const j = Number.parseInt(cmd.replace("$", ""), 10) - 1;
      if (j > -1 && j < subs.length) {
        ret.push(subs[j]);
      } else {
        ret.push(cmd);
      }
    }
  } while (s.length > 0);
  return ret.join("");
};
var isString = (x) => {
  return typeof x === "string" || x instanceof String;
};
var isRegExp = (x) => {
  return x instanceof RegExp;
};
var isArray = (x) => {
  return Array.isArray(x);
};
function map(f, o) {
  if (isArray(o)) {
    return map_array(f, o);
  }
  return map_object(f, o);
}
var map_array = (f, o) => {
  const ret = [];
  for (const element of o) {
    ret.push(f(element));
  }
  return ret;
};
var map_object = (f, o) => {
  const ret = {};
  for (const i in o) {
    if (!Object.hasOwn(o, i)) {
      continue;
    }
    ret[i] = f(o[i]);
  }
  return ret;
};
//! src/Navigation_popups/modules/strings.ts
var popupString = (str) => {
  return message[str] || str;
};
var tprintf = (str, subs) => {
  const list = Array.isArray(subs) ? subs : [subs];
  return simplePrintf(popupString(str), list);
};
//! src/Navigation_popups/modules/pageinfo.ts
var popupFilterPageSize = (data) => {
  return formatBytes(data.length);
};
var popupFilterCountLinks = (data) => {
  const num = countLinks(data);
  return `${String(num)}&nbsp;${num === 1 ? popupString("wikiLink") : popupString("wikiLinks")}`;
};
var popupFilterCountImages = (data) => {
  const num = countImages(data);
  return `${String(num)}&nbsp;${num === 1 ? popupString("image") : popupString("images")}`;
};
var popupFilterCountCategories = (data) => {
  const num = countCategories(data);
  return `${String(num)}&nbsp;${num === 1 ? popupString("category") : popupString("categories")}`;
};
var popupFilterLastModified = (_data, download) => {
  const lastmod = download.lastModified;
  const now = /* @__PURE__ */ new Date();
  if (lastmod && getValueOf("popupLastModified")) {
    const age = Number(now) - Number(lastmod);
    return tprintf("%s old", [formatAge(age)]).replace(/ /g, "&nbsp;");
  }
  return "";
};
var formatAge = (age) => {
  let a = 0 + age;
  const aa = a;
  const seclen = 1e3;
  const minlen = 60 * seclen;
  const hourlen = 60 * minlen;
  const daylen = 24 * hourlen;
  const weeklen = 7 * daylen;
  const numweeks = (a - a % weeklen) / weeklen;
  a -= numweeks * weeklen;
  const sweeks = addunit(numweeks, "week");
  const numdays = (a - a % daylen) / daylen;
  a -= numdays * daylen;
  const sdays = addunit(numdays, "day");
  const numhours = (a - a % hourlen) / hourlen;
  a -= numhours * hourlen;
  const shours = addunit(numhours, "hour");
  const nummins = (a - a % minlen) / minlen;
  a -= nummins * minlen;
  const smins = addunit(nummins, "minute");
  const numsecs = (a - a % seclen) / seclen;
  a -= numsecs * seclen;
  const ssecs = addunit(numsecs, "second");
  if (aa > 4 * weeklen) {
    return sweeks;
  }
  if (aa > weeklen) {
    return `${sweeks} ${sdays}`;
  }
  if (aa > daylen) {
    return `${sdays} ${shours}`;
  }
  if (aa > 6 * hourlen) {
    return shours;
  }
  if (aa > hourlen) {
    return `${shours} ${smins}`;
  }
  if (aa > 10 * minlen) {
    return smins;
  }
  if (aa > minlen) {
    return `${smins} ${ssecs}`;
  }
  return ssecs;
};
var addunit = (num, str) => {
  return `${num} ${num === 1 ? popupString(str) : popupString(`${str}s`)}`;
};
var runPopupFilters = (list, data, download) => {
  const ret = [];
  for (const element of list) {
    if (element && typeof element === "function") {
      const s = element(data, download, download.owner.article);
      if (s) {
        ret.push(s);
      }
    }
  }
  return ret;
};
var getPageInfo = (data, download) => {
  if (!data || data.length === 0) {
    return popupString("Empty page");
  }
  const popupFilters = getValueOf("popupFilters") || [];
  const extraPopupFilters = getValueOf("extraPopupFilters") || [];
  const pageInfoArray = runPopupFilters([...popupFilters, ...extraPopupFilters], data, download);
  let pageInfo = pageInfoArray.join(", ");
  if (pageInfo !== "") {
    var _upcaseFirst;
    pageInfo = (_upcaseFirst = upcaseFirst(pageInfo)) !== null && _upcaseFirst !== void 0 ? _upcaseFirst : pageInfo;
  }
  return pageInfo;
};
var countLinks = (wikiText) => {
  return wikiText.split("[[").length - 1;
};
var countImages = (wikiText) => {
  return (wikiText.split(pg.re.image).length - 1) / (pg.re.imageBracketCount + 1);
};
var countCategories = (wikiText) => {
  return (wikiText.split(pg.re.category).length - 1) / (pg.re.categoryBracketCount + 1);
};
var popupFilterStubDetect = (data, _download, article) => {
  const counts = stubCount(data, article);
  if (counts.real) {
    return popupString("stub");
  }
  if (counts.sect) {
    return popupString("section stub");
  }
  return "";
};
var popupFilterDisambigDetect = (data, _download, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return "";
  }
  return isDisambig(data, article) ? popupString("disambig") : "";
};
var formatBytes = (num) => {
  return num > 949 ? Math.round(num / 100) / 10 + popupString("kB") : `${num}&nbsp;${popupString("bytes")}`;
};
//! src/Navigation_popups/modules/options.ts
var defaultize = (x) => {
  var _pg$option, _pg$option$x;
  const userValue = window[x];
  (_pg$option$x = (_pg$option = pg.option)[x]) !== null && _pg$option$x !== void 0 ? _pg$option$x : _pg$option[x] = userValue === void 0 ? pg.optionDefault[x] : userValue;
};
var newOption = (x, def) => {
  pg.optionDefault[x] = def;
};
var setDefault = (x, def) => {
  return newOption(x, def);
};
var getValueOf = (varName) => {
  defaultize(varName);
  return pg.option[varName];
};
var setOptions = () => {
  let userIsSysop = false;
  const userGroups = mw.config.get("wgUserGroups");
  if (userGroups) {
    for (const group of userGroups) {
      if (group === "sysop" || group === "steward") {
        userIsSysop = true;
      }
    }
  }
  newOption("popupDelay", 0.5);
  newOption("popupHideDelay", 0.5);
  newOption("simplePopups", false);
  newOption("popupStructure", "shortmenus");
  newOption("popupActionsMenu", true);
  newOption("popupSetupMenu", true);
  newOption("popupAdminLinks", userIsSysop);
  newOption("popupShortcutKeys", false);
  newOption("popupHistoricalLinks", true);
  newOption("popupOnlyArticleLinks", true);
  newOption("removeTitles", true);
  newOption("popupMaxWidth", 350);
  newOption("popupSimplifyMainLink", true);
  newOption("popupAppendRedirNavLinks", true);
  newOption("popupTocLinks", false);
  newOption("popupSubpopups", true);
  newOption(
    "popupDragHandle",
    false
    /* 'popupTopLinks' */
  );
  newOption("popupLazyPreviews", true);
  newOption("popupLazyDownloads", true);
  newOption("popupAllDabsStubs", false);
  newOption("popupDebugging", false);
  newOption("popupActiveNavlinks", true);
  newOption("popupModifier", false);
  newOption("popupModifierAction", "enable");
  newOption("popupDraggable", true);
  newOption("popupReview", false);
  newOption("popupLocale", false);
  newOption("popupDateTimeFormatterOptions", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  newOption("popupDateFormatterOptions", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  newOption("popupTimeFormatterOptions", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  newOption("popupImages", true);
  newOption("imagePopupsForImages", true);
  newOption("popupNeverGetThumbs", false);
  newOption("popupThumbAction", "imagepage");
  newOption("popupImageSize", 60);
  newOption("popupImageSizeLarge", 200);
  newOption("popupFixRedirs", false);
  newOption("popupRedirAutoClick", "wpDiff");
  newOption("popupFixDabs", false);
  newOption("popupDabsAutoClick", "wpDiff");
  newOption("popupRevertSummaryPrompt", false);
  newOption("popupMinorReverts", false);
  newOption("popupRedlinkRemoval", false);
  newOption("popupRedlinkAutoClick", "wpDiff");
  newOption("popupWatchDisambiggedPages", null);
  newOption("popupWatchRedirredPages", null);
  newOption("popupDabWiktionary", "last");
  newOption("popupNavLinks", true);
  newOption("popupNavLinkSeparator", " &sdot; ");
  newOption("popupLastEditLink", true);
  newOption("popupEditCounterTool", "supercount");
  newOption("popupEditCounterUrl", "");
  newOption("popupPreviews", true);
  newOption("popupSummaryData", true);
  newOption("popupMaxPreviewSentences", 5);
  newOption("popupMaxPreviewCharacters", 600);
  newOption("popupLastModified", true);
  newOption("popupPreviewKillTemplates", true);
  newOption("popupPreviewRawTemplates", true);
  newOption("popupPreviewFirstParOnly", true);
  newOption("popupPreviewCutHeadings", true);
  newOption("popupPreviewButton", false);
  newOption("popupPreviewButtonEvent", "click");
  newOption("popupPreviewDiffs", true);
  newOption("popupDiffMaxLines", 100);
  newOption("popupDiffContextLines", 2);
  newOption("popupDiffContextCharacters", 40);
  newOption("popupDiffDates", true);
  newOption("popupDiffDatePrinter", "toLocaleString");
  newOption("popupReviewedSummary", popupString("defaultpopupReviewedSummary"));
  newOption("popupFixDabsSummary", popupString("defaultpopupFixDabsSummary"));
  newOption("popupExtendedRevertSummary", popupString("defaultpopupExtendedRevertSummary"));
  newOption("popupRevertSummary", popupString("defaultpopupRevertSummary"));
  newOption("popupRevertToPreviousSummary", popupString("defaultpopupRevertToPreviousSummary"));
  newOption("popupQueriedRevertSummary", popupString("defaultpopupQueriedRevertSummary"));
  newOption("popupQueriedRevertToPreviousSummary", popupString("defaultpopupQueriedRevertToPreviousSummary"));
  newOption("popupFixRedirsSummary", popupString("defaultpopupFixRedirsSummary"));
  newOption("popupRedlinkSummary", popupString("defaultpopupRedlinkSummary"));
  newOption("popupRmDabLinkSummary", popupString("defaultpopupRmDabLinkSummary"));
  newOption("popupHistoryLimit", 50);
  newOption("popupFilters", [popupFilterStubDetect, popupFilterDisambigDetect, popupFilterPageSize, popupFilterCountLinks, popupFilterCountImages, popupFilterCountCategories, popupFilterLastModified]);
  newOption("extraPopupFilters", []);
  newOption("popupOnEditSelection", "cursor");
  newOption("popupPreviewHistory", true);
  newOption("popupImageLinks", true);
  newOption("popupCategoryMembers", true);
  newOption("popupUserInfo", true);
  newOption("popupHistoryPreviewLimit", 25);
  newOption("popupContribsPreviewLimit", 25);
  newOption("popupRevDelUrl", "//en.wikipedia.org/wiki/Wikipedia:Revision_deletion");
  newOption("popupShowGender", true);
  newOption("popupNewWindows", false);
  newOption("popupLinksNewWindow", {
    lastContrib: true,
    sinceMe: true
  });
  newOption("popupDabRegexp", String.raw`\{\{\s*(d(ab|isamb(ig(uation)?)?)|(((geo|hn|road?|school|number)dis)|[234][lc][acw]|(road|ship)index))\s*(\|[^}]*)?\}\}|is a .*disambiguation.*page`);
  newOption("popupAnchorRegexp", "anchors?");
  newOption("popupStubRegexp", "(sect)?stub[}][}]|This .*-related article is a .*stub");
  newOption("popupImageVarsRegexp", "image|image_(?:file|skyline|name|flag|seal)|cover|badge|logo");
};
var PopupSection_default = (0, import_vue15.defineComponent)({
  name: "PopupSection",
  props: {
    name: {
      type: String,
      required: true
    },
    popup: {
      type: Object,
      required: true
    }
  },
  setup(props, {
    slots
  }) {
    const sectionId = (0, import_vue15.computed)(() => {
      var _props$popup$idNumber;
      return `${props.name}${(_props$popup$idNumber = props.popup.idNumber) !== null && _props$popup$idNumber !== void 0 ? _props$popup$idNumber : ""}`;
    });
    const sectionClasses = (0, import_vue15.computed)(() => {
      const classes = [props.name];
      if (props.name === "popupSecondPreview") {
        classes.push("popupPreview");
      }
      if (props.name === getValueOf("popupDragHandle")) {
        classes.push("popupDragHandle");
      }
      return classes;
    });
    const renderContent = () => {
      var _slots$default;
      const ui = props.popup.ui;
      switch (props.name) {
        case "popupError": {
          const errors = [];
          if (ui.debug) {
            errors.push((0, import_vue15.h)("div", {
              class: "popup-error-debug"
            }, ui.debug));
          }
          if (ui.error) {
            errors.push((0, import_vue15.h)("div", {
              class: "popup-error"
            }, ui.error));
          }
          return errors;
        }
        case "popupImage":
          return (0, import_vue15.h)(PopupImage_default2, {
            image: ui.image
          });
        case "popupTopLinks":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.topLinks
          });
        case "popupOtherLinks":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.otherLinks
          });
        case "popupTitle":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.title
          });
        case "popupRedirTopLinks":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.redir.topLinks
          });
        case "popupRedirOtherLinks":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.redir.otherLinks
          });
        case "popupRedirTitle":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.redir.title
          });
        case "popupWarnRedir":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.redir.warn
          });
        case "popupUserData":
          return (0, import_vue15.h)(PopupPreview_default2, {
            blocks: ui.userData
          });
        case "popupData":
          return (0, import_vue15.h)(PopupHtml_default2, {
            htmlContent: ui.htmlData
          });
        case "popupRedirData":
          return (0, import_vue15.h)(PopupHtml_default2, {
            htmlContent: ui.redir.htmlData
          });
        case "popupMiscTools":
          return (0, import_vue15.h)("div", {
            class: "popup-misc-tools"
          }, ui.miscTools.map((tool, index) => {
            return (0, import_vue15.h)(import_codex2.CdxButton, {
              key: index,
              title: tool.title,
              weight: "quiet",
              size: "small",
              onClick: () => {
                var _tool$action;
                void ((_tool$action = tool.action) === null || _tool$action === void 0 ? void 0 : _tool$action.call(tool));
              }
            }, {
              default: () => tool.label
            });
          }));
        case "popupRedlink":
          return (0, import_vue15.h)(PopupNav_default2, {
            nodes: ui.redlink
          });
        case "popupPrePreviewSep":
          return ui.prePreviewSep ? (0, import_vue15.h)("hr") : null;
        case "popupPreview": {
          const button = ui.previewButton;
          const children = [];
          if (button) {
            children.push((0, import_vue15.h)(import_codex2.CdxButton, {
              class: "popup-preview-button",
              weight: "quiet",
              size: "small",
              onClick: () => {
                button.action();
              }
            }, {
              default: () => button.label
            }));
          }
          children.push((0, import_vue15.h)(PopupPreview_default2, {
            blocks: ui.preview
          }));
          return children;
        }
        case "popupSecondPreview":
          return (0, import_vue15.h)(PopupPreview_default2, {
            blocks: ui.secondPreview
          });
        case "popupPreviewMore": {
          const more = ui.previewMore;
          if (!more) {
            return null;
          }
          return (0, import_vue15.h)(import_codex2.CdxButton, {
            class: "popup-more-link",
            weight: "quiet",
            size: "small",
            onClick: () => {
              more.action();
            }
          }, {
            default: () => more.label
          });
        }
        case "popupPostPreview":
          return (0, import_vue15.h)(PopupPreview_default2, {
            blocks: ui.postPreview
          });
        case "popupFixDab": {
          const fixDab = ui.fixDab;
          if (!fixDab) {
            return null;
          }
          const children = [(0, import_vue15.h)("hr"), fixDab.label, (0, import_vue15.h)("br")];
          fixDab.links.forEach((link, index) => {
            children.push((0, import_vue15.h)(PopupLink_default2, {
              key: index,
              link
            }));
            if (index < fixDab.links.length - 1) {
              children.push(", ");
            }
          });
          return (0, import_vue15.h)("div", {
            class: "popup-fix-dab"
          }, children);
        }
        case "popupRedir":
        case "popupGroup":
          return (_slots$default = slots["default"]) === null || _slots$default === void 0 ? void 0 : _slots$default.call(slots);
        default:
          return null;
      }
    };
    return () => {
      return (0, import_vue15.h)("div", {
        id: sectionId.value,
        class: sectionClasses.value
      }, [renderContent()]);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupSection.vue
PopupSection_default.__file = "src\\Navigation_popups\\modules\\components\\PopupSection.vue";
PopupSection_default.__scopeId = "data-v-bd7e92d1";
var PopupSection_default2 = PopupSection_default;
var PopupLayout_default = /* @__PURE__ */ (0, import_vue16.defineComponent)({
  __name: "PopupLayout",
  props: {
    nodes: {
      type: Array,
      required: true
    },
    popup: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const shouldRender = (node) => {
      if (node.name === "popupRedir") {
        return props.popup.ui.redirActive;
      }
      return true;
    };
    const __returned__ = {
      props,
      shouldRender,
      PopupSection: PopupSection_default2
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue17 = require("vue");
function render4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PopupLayout = (0, import_vue17.resolveComponent)("PopupLayout", true);
  return (0, import_vue17.openBlock)(true), (0, import_vue17.createElementBlock)(
    import_vue17.Fragment,
    null,
    (0, import_vue17.renderList)($props.nodes, (node) => {
      return (0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        import_vue17.Fragment,
        {
          key: node.key
        },
        [$setup.shouldRender(node) ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["PopupSection"], {
          key: 0,
          name: node.name,
          popup: $props.popup
        }, {
          default: (0, import_vue17.withCtx)(() => [node.children && node.children.length ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)(_component_PopupLayout, {
            key: 0,
            nodes: node.children,
            popup: $props.popup
          }, null, 8, ["nodes", "popup"])) : (0, import_vue17.createCommentVNode)("v-if", true)]),
          _: 2
          /* DYNAMIC */
        }, 1032, ["name", "popup"])) : (0, import_vue17.createCommentVNode)("v-if", true)],
        64
        /* STABLE_FRAGMENT */
      );
    }),
    128
    /* KEYED_FRAGMENT */
  );
}
//! src/Navigation_popups/modules/components/PopupLayout.vue
PopupLayout_default.render = render4;
PopupLayout_default.__file = "src\\Navigation_popups\\modules\\components\\PopupLayout.vue";
var PopupLayout_default2 = PopupLayout_default;
var import_vue19 = require("vue");
var PopupApp_default = /* @__PURE__ */ (0, import_vue18.defineComponent)({
  __name: "PopupApp",
  props: {
    popup: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const onClick = () => {
      props.popup.raise();
    };
    (0, import_vue19.watch)(() => props.popup.ui, () => {
      if (props.popup.isVisible()) {
        props.popup.limitHorizontalPosition();
      }
    }, {
      deep: true,
      flush: "post"
    });
    const __returned__ = {
      props,
      onClick,
      PopupLayout: PopupLayout_default2
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue20 = require("vue");
function render5(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue20.openBlock)(), (0, import_vue20.createElementBlock)("div", {
    class: "popup-content",
    onClick: $setup.onClick
  }, [(0, import_vue20.createVNode)($setup["PopupLayout"], {
    nodes: $setup.props.popup.ui.layout,
    popup: $setup.props.popup
  }, null, 8, ["nodes", "popup"])]);
}
//! src/Navigation_popups/modules/PopupApp.vue
PopupApp_default.render = render5;
PopupApp_default.__file = "src\\Navigation_popups\\modules\\PopupApp.vue";
PopupApp_default.__scopeId = "data-v-407cf73c";
var PopupApp_default2 = PopupApp_default;
//! src/Navigation_popups/modules/navpopup.ts
var Mousetracker = class Mousetracker2 {
  constructor() {
    _defineProperty(this, "loopDelay", void 0);
    _defineProperty(this, "timer", void 0);
    _defineProperty(this, "active", void 0);
    _defineProperty(this, "dirty", void 0);
    _defineProperty(this, "hooks", void 0);
    _defineProperty(this, "x", void 0);
    _defineProperty(this, "y", void 0);
    _defineProperty(this, "lastHook_x", void 0);
    _defineProperty(this, "lastHook_y", void 0);
    _defineProperty(this, "savedListener", void 0);
    this.loopDelay = 400;
    this.timer = null;
    this.active = false;
    this.dirty = true;
    this.hooks = [];
  }
  /**
   * Adds a hook, to be called when we get events.
   *
   * @param {Function} f A function which is called as
   * <code>f(x,y)</code>. It should return <code>true</code> when it
   * wants to be removed, and <code>false</code> otherwise.
   */
  addHook(f) {
    this.hooks.push(f);
  }
  /**
   * Runs hooks, passing them the x
   * and y coords of the mouse.  Hook functions that return true are
   * passed to {@source Mousetracker#removeHooks} for removal.
   *
   * @private
   */
  runHooks() {
    if (!this.hooks || this.hooks.length === 0) {
      return;
    }
    let remove = false;
    const removeObj = {};
    const {
      x
    } = this;
    const {
      y
    } = this;
    const len = this.hooks.length;
    for (let i = 0; i < len; ++i) {
      if (this.hooks[i](x, y) === true) {
        remove = true;
        removeObj[i] = true;
      }
    }
    if (remove) {
      this.removeHooks(removeObj);
    }
  }
  /**
   * Removes hooks.
   *
   * @private
   * @param {Object} removeObj An object whose keys are the index
   * numbers of functions for removal, with values that evaluate to true
   */
  removeHooks(removeObj) {
    const newHooks = [];
    const len = this.hooks.length;
    for (let i = 0; i < len; ++i) {
      if (!removeObj[i]) {
        newHooks.push(this.hooks[i]);
      }
    }
    this.hooks = newHooks;
  }
  /**
   * Event listener for mouse wiggles.
   * We simply grab the event, set x and y and run the hooks.
   * This makes the cpu all hot and bothered :-(
   *
   * @private
   * @param {Event} e Mousemove event
   */
  track(e) {
    if (e) {
      this.setPosition(e.pageX, e.pageY);
    }
  }
  /**
   * Sets the x and y coordinates stored and takes appropriate action,
   * running hooks as appropriate.
   *
   * @param {Integer} x, y Screen coordinates to set
   * @param {number} x
   * @param {number} y
   */
  setPosition(x, y) {
    this.x = x;
    this.y = y;
    if (this.dirty || this.hooks.length === 0) {
      this.dirty = false;
      return;
    }
    if (typeof this.lastHook_x !== "number") {
      this.lastHook_x = -100;
      this.lastHook_y = -100;
    }
    let diff = (this.lastHook_x - x) * (this.lastHook_y - y);
    diff = diff >= 0 ? diff : -diff;
    if (diff > 1) {
      this.lastHook_x = x;
      this.lastHook_y = y;
      if (this.dirty) {
        this.dirty = false;
      } else {
        this.runHooks();
      }
    }
  }
  /**
   * Sets things in motion, unless they are already that is, registering an event listener on
   * <code>document.onmousemove</code>. A half-hearted attempt is made to preserve the old event
   * listener if there is one.
   */
  enable() {
    if (this.active) {
      return;
    }
    this.active = true;
    this.savedListener = document.onmousemove;
    const self = this;
    document.onmousemove = (e) => {
      self.track(e);
    };
    if (this.loopDelay) {
      this.timer = setInterval(() => {
        self.runHooks();
      }, this.loopDelay);
    }
  }
  /**
   * Disables the tracker, removing the event listener.
   */
  disable() {
    if (!this.active) {
      return;
    }
    if (typeof this.savedListener === "function") {
      document.onmousemove = this.savedListener;
    } else {
      document.onmousemove = null;
    }
    if (this.timer) {
      clearInterval(this.timer);
    }
    this.active = false;
  }
};
var Navpopup = (_Navpopup2 = class _Navpopup {
  constructor() {
    _defineProperty(this, "uid", void 0);
    _defineProperty(this, "visible", void 0);
    _defineProperty(this, "noshow", void 0);
    _defineProperty(this, "hooks", void 0);
    _defineProperty(this, "hookIds", void 0);
    _defineProperty(this, "downloads", void 0);
    _defineProperty(this, "pending", void 0);
    _defineProperty(this, "fuzz", void 0);
    _defineProperty(this, "constrained", void 0);
    _defineProperty(this, "width", void 0);
    _defineProperty(this, "height", void 0);
    _defineProperty(this, "mainDiv", void 0);
    _defineProperty(this, "ui", void 0);
    _defineProperty(this, "app", void 0);
    _defineProperty(this, "left", void 0);
    _defineProperty(this, "top", void 0);
    _defineProperty(this, "tooWide", void 0);
    _defineProperty(this, "maxWidth", void 0);
    _defineProperty(this, "stable_x", void 0);
    _defineProperty(this, "stable_y", void 0);
    _defineProperty(this, "showSoonStableTimer", void 0);
    _defineProperty(this, "className", void 0);
    _defineProperty(this, "idNumber", void 0);
    _defineProperty(this, "delay", void 0);
    _defineProperty(this, "hasPopupMenu", void 0);
    _defineProperty(this, "parentAnchor", void 0);
    _defineProperty(this, "parentPopup", void 0);
    _defineProperty(this, "article", void 0);
    _defineProperty(this, "redir", void 0);
    _defineProperty(this, "originalArticle", void 0);
    _defineProperty(this, "redirTarget", void 0);
    _defineProperty(this, "mouseLeavingTime", void 0);
    _defineProperty(this, "stopPopupTimer", void 0);
    _defineProperty(this, "diffData", void 0);
    this.uid = _Navpopup.uid++;
    this.visible = false;
    this.noshow = false;
    this.hooks = {
      create: [],
      unhide: [],
      hide: []
    };
    this.hookIds = {};
    this.downloads = [];
    this.pending = null;
    this.fuzz = 5;
    this.constrained = true;
    this.width = 0;
    this.height = 0;
    this.mainDiv = null;
    this.ui = createPopupState();
    this.app = null;
    this.createMainDiv();
  }
  /**
   * Retrieves the {@source #visible} attribute, indicating whether the popup is currently visible.
   *
   * @type boolean
   */
  isVisible() {
    return this.visible;
  }
  /**
   * Repositions popup using CSS style.
   *
   * @private
   * @param {integer} x x-coordinate (px)
   * @param {integer} y y-coordinate (px)
   * @param {boolean} noLimitHor Don't call {@source #limitHorizontalPosition}
   */
  reposition(x, y, noLimitHor) {
    log(`reposition(${x},${y},${noLimitHor})`);
    if (x !== void 0 && x !== null) {
      this.left = x;
    }
    if (y !== void 0 && y !== null) {
      this.top = y;
    }
    if (this.left !== void 0 && this.top !== void 0) {
      this.mainDiv.style.left = `${this.left}px`;
      this.mainDiv.style.top = `${this.top}px`;
    }
    if (!noLimitHor) {
      this.limitHorizontalPosition();
    }
  }
  /**
   * Prevents popups from being in silly locations. Hopefully.
   * Should not be run if {@source #constrained} is true.
   *
   * @private
   */
  limitHorizontalPosition() {
    if (!this.constrained || this.tooWide) {
      return;
    }
    this.updateDimensions();
    const x = this.left;
    const w = this.width;
    const cWidth = document.querySelector("body").clientWidth;
    if (x + w >= cWidth || x > 0 && this.maxWidth && this.width < this.maxWidth && this.height > this.width && x > cWidth - this.maxWidth) {
      this.mainDiv.style.left = "-10000px";
      this.mainDiv.style.width = `${this.maxWidth}px`;
      const naturalWidth = this.mainDiv.offsetWidth;
      let newLeft = cWidth - naturalWidth - 1;
      if (newLeft < 0) {
        newLeft = 0;
        this.tooWide = true;
      }
      log(`limitHorizontalPosition: moving to (${newLeft},${this.top}); naturalWidth=${naturalWidth}, clientWidth=${cWidth}`);
      this.reposition(newLeft, null, true);
    }
  }
  /**
   * Brings popup to the top of the z-order.
   * We increment the {@source #highest} property of the contructor here.
   *
   * @private
   */
  raise() {
    this.mainDiv.style.zIndex = `${_Navpopup.highest + 1}`;
    ++_Navpopup.highest;
  }
  /**
   * Shows the popup provided {@source #noshow} is not true.
   * Updates the position, brings the popup to the top of the z-order and unhides it.
   */
  show() {
    if (this.noshow) {
      return;
    }
    this.reposition();
    this.raise();
    this.unhide();
  }
  /**
   * Checks to see if the mouse pointer has
   * stabilised (checking every <code>time</code>/2 milliseconds) and runs the
   * {@source #show} method if it has.
   *
   * @param {integer} time The minimum time (ms) before the popup may be shown.
   */
  showSoonIfStable(time) {
    log(`showSoonIfStable, time=${time}`);
    if (this.visible) {
      return;
    }
    this.noshow = false;
    this.stable_x = -1e4;
    this.stable_y = -1e4;
    const stableShow = () => {
      log("stableShow called");
      const new_x = _Navpopup.tracker.x;
      const new_y = _Navpopup.tracker.y;
      const dx = self.stable_x - new_x;
      const dy = self.stable_y - new_y;
      const fuzz2 = 0;
      if (dx * dx <= fuzz2 && dy * dy <= fuzz2) {
        log("mouse is stable");
        clearInterval(self.showSoonStableTimer);
        self.reposition(new_x + 2, new_y + 2);
        self.show();
        self.limitHorizontalPosition();
        return;
      }
      self.stable_x = new_x;
      self.stable_y = new_y;
    };
    const self = this;
    this.showSoonStableTimer = setInterval(stableShow, time / 2);
  }
  /**
   * Sets the {@source #noshow} flag and hides the popup. This should be called
   * when the mouse leaves the link before
   * (or after) it's actually been displayed.
   */
  banish() {
    log("banish called");
    this.noshow = true;
    if (this.showSoonStableTimer) {
      log("clearing showSoonStableTimer");
      clearInterval(this.showSoonStableTimer);
    }
    this.hide();
  }
  /**
   * Runs hooks added with {@source #addHook}.
   *
   * @private
   * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
   * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
   */
  runHooks(key, when) {
    if (!this.hooks[key]) {
      return;
    }
    const keyHooks = this.hooks[key];
    const len = keyHooks.length;
    for (let i = 0; i < len; ++i) {
      const entry = keyHooks[i];
      if (entry && entry.when === when && Reflect.apply(entry.hook, this, [])) {
        if (entry.hookId) {
          delete this.hookIds[entry.hookId];
        }
        keyHooks[i] = null;
      }
    }
  }
  /**
   * Adds a hook to the popup. Hook functions are run with <code>this</code> set to refer to the
   * Navpopup instance, and no arguments.
   *
   * @param {Function} hook The hook function. Functions that return true are deleted.
   * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
   * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
   * @param {string} uid A truthy string identifying the hook function; if it matches another hook
   * in this position, it won't be added again.
   */
  addHook(hook, key, when, uid) {
    when || (when = "after");
    if (!this.hooks[key]) {
      return;
    }
    let hookId;
    if (uid) {
      hookId = [key, when, uid].join("|");
      if (this.hookIds[hookId]) {
        return;
      }
      this.hookIds[hookId] = true;
    }
    this.hooks[key].push({
      hook,
      when,
      hookId
    });
  }
  /**
   * Creates the main DIV element, which contains all the actual popup content.
   * Runs hooks with key 'create'.
   *
   * @private
   */
  createMainDiv() {
    var _this$className;
    if (this.mainDiv) {
      return;
    }
    this.runHooks("create", "before");
    const mainDiv = document.createElement("div");
    mainDiv.className = (_this$className = this.className) !== null && _this$className !== void 0 ? _this$className : "navpopup_maindiv";
    mainDiv.id = mainDiv.className + this.uid;
    mainDiv.style.position = "absolute";
    mainDiv.style.minWidth = "350px";
    mainDiv.style.display = "none";
    mainDiv.className = "navpopup";
    mainDiv.navpopup = this;
    this.mainDiv = mainDiv;
    document.querySelector("body").append(mainDiv);
    this.app = (0, import_vue21.createApp)(PopupApp_default2, {
      popup: this
    });
    this.app.mount(mainDiv);
    this.runHooks("create", "after");
  }
  /**
   * Calls the {@source #raise} method.
   *
   * @private
   */
  onclickListener() {
    this.raise();
  }
  /**
   * Makes the popup draggable, using a {@source Drag} object.
   *
   * @param {string} handleName
   * @private
   */
  makeDraggable(handleName) {
    if (!this.mainDiv) {
      this.createMainDiv();
    }
    const drag = new Drag();
    if (!handleName) {
      drag.startCondition = (e) => {
        try {
          if (!e.shiftKey) {
            return false;
          }
        } catch {
          return false;
        }
        return true;
      };
    }
    let dragHandle;
    if (handleName) {
      dragHandle = document.getElementById(`${handleName}`);
    }
    dragHandle || (dragHandle = this.mainDiv);
    const self = this;
    drag.endHook = (x, y) => {
      _Navpopup.tracker.dirty = true;
      self.reposition(x, y);
    };
    drag.init(dragHandle, this.mainDiv);
  }
  /**
   * Hides the popup using CSS. Runs hooks with key 'hide'.
   * Sets {@source #visible} appropriately.
   * {@source #banish} should be called externally instead of this method.
   *
   * @private
   */
  hide() {
    this.runHooks("hide", "before");
    this.abortDownloads();
    if (this.visible !== void 0 && this.visible) {
      this.mainDiv.style.display = "none";
      this.visible = false;
    }
    this.runHooks("hide", "after");
  }
  /**
   * Shows the popup using CSS. Runs hooks with key 'unhide'.
   * Sets {@source #visible} appropriately.   {@source #show} should be called externally instead of this method.
   *
   * @private
   */
  unhide() {
    this.runHooks("unhide", "before");
    if (this.visible !== void 0 && !this.visible) {
      this.mainDiv.style.display = "inline";
      this.visible = true;
    }
    this.runHooks("unhide", "after");
  }
  /**
   * Updates the {@source #width} and {@source #height} attributes with the CSS properties.
   *
   * @private
   */
  updateDimensions() {
    this.width = this.mainDiv.offsetWidth;
    this.height = this.mainDiv.offsetHeight;
  }
  /**
   * Checks if the point (x,y) is within {@source #fuzz} of the
   * {@source #mainDiv}.
   *
   * @param {integer} x x-coordinate (px)
   * @param {integer} y y-coordinate (px)
   * @type boolean
   */
  isWithin(x, y, fuzzArg) {
    if (!this.visible) {
      return false;
    }
    this.updateDimensions();
    const fuzz = fuzzArg || 0;
    return x + fuzz >= this.left && x - fuzz <= this.left + this.width && y + fuzz >= this.top && y - fuzz <= this.top + this.height;
  }
  /**
   * Adds a download to {@source #downloads}.
   *
   * @param {Downloader} download
   */
  addDownload(download) {
    if (!download) {
      return;
    }
    this.downloads.push(download);
  }
  /**
   * Aborts the downloads listed in {@source #downloads}.
   *
   * @see Downloader#abort
   */
  abortDownloads() {
    for (const d of this.downloads) {
      if (d && d.abort) {
        d.abort();
      }
    }
    this.downloads = [];
  }
  /**
   * Unmounts the Vue app and removes the popup DOM node (used when purging popups).
   */
  destroy() {
    this.banish();
    const app = this.app;
    const mainDiv = this.mainDiv;
    this.app = null;
    queueMicrotask(() => {
      if (app) {
        app.unmount();
      }
      mainDiv === null || mainDiv === void 0 || mainDiv.remove();
    });
  }
}, _defineProperty(_Navpopup2, "uid", 0), _defineProperty(_Navpopup2, "highest", 1e3), _defineProperty(_Navpopup2, "tracker", new Mousetracker()), _Navpopup2);
//! src/Navigation_popups/modules/lazy.ts
var lazyPromise = null;
var loadLazy = async () => {
  const moduleName = "ext.gadget.Navigation_popupsLazy";
  const require2 = await mw.loader.using(moduleName);
  return require2(moduleName);
};
var withLazy = async (callback) => {
  try {
    lazyPromise !== null && lazyPromise !== void 0 ? lazyPromise : lazyPromise = loadLazy();
    callback(await lazyPromise);
  } catch (error) {
    lazyPromise = null;
    errlog(`Failed to load Navigation_popupsLazy: ${String(error)}`);
  }
};
var loadAPIPreview = (...args) => {
  void withLazy((api2) => {
    api2.loadAPIPreview(...args);
  });
};
var loadDiff = (...args) => {
  void withLazy((api2) => {
    api2.loadDiff(...args);
  });
};
var doSelectionPopup = () => {
  void withLazy((api2) => {
    api2.doSelectionPopup();
  });
};
var autoEdit = () => {
  void withLazy((api2) => {
    api2.autoEdit();
  });
};
//! src/Navigation_popups/modules/shortcutkeys.ts
var lastPopupLinkSelected = null;
var popupHandleKeypress = function popupHandleKeypress2(evt) {
  const keyCode = evt.keyCode;
  if (!keyCode || !pg.current.link || !pg.current.link.navpopup) {
    return;
  }
  if (keyCode === 27) {
    killPopup.call(void 0);
    return false;
  }
  const letter = String.fromCodePoint(keyCode);
  const links = pg.current.link.navpopup.mainDiv.querySelectorAll("a");
  let startLink = 0;
  let i;
  let j;
  if (lastPopupLinkSelected) {
    for (const [i2, link] of Object.entries(links)) {
      if (link === lastPopupLinkSelected) {
        startLink = Number(i2);
      }
    }
  }
  for (j = 0; j < links.length; ++j) {
    i = (startLink + j + 1) % links.length;
    if (links[i].getAttribute("data-popupkey") === letter) {
      if (evt && evt.preventDefault) {
        evt.preventDefault();
      }
      links[i].focus();
      lastPopupLinkSelected = links[i];
      return false;
    }
  }
  if (document.oldPopupOnkeypress) {
    return document.oldPopupOnkeypress(evt);
  }
  return true;
};
var addPopupShortcuts = () => {
  if (document.onkeypress !== popupHandleKeypress) {
    document.oldPopupOnkeypress = document.onkeypress;
  }
  document.onkeypress = popupHandleKeypress;
};
var rmPopupShortcuts = () => {
  var _document$oldPopupOnk;
  lastPopupLinkSelected = null;
  if (document.oldPopupOnkeypress && document.oldPopupOnkeypress === popupHandleKeypress) {
    document.onkeypress = null;
    return;
  }
  document.onkeypress = (_document$oldPopupOnk = document.oldPopupOnkeypress) !== null && _document$oldPopupOnk !== void 0 ? _document$oldPopupOnk : null;
};
//! src/Navigation_popups/modules/downloader.ts
var Downloader = class Downloader2 {
  constructor(url) {
    _defineProperty(this, "http", void 0);
    _defineProperty(this, "url", void 0);
    _defineProperty(this, "id", null);
    _defineProperty(this, "lastModified", void 0);
    _defineProperty(this, "callbackFunction", null);
    _defineProperty(this, "onFailure", null);
    _defineProperty(this, "aborted", false);
    _defineProperty(this, "method", "GET");
    _defineProperty(this, "async", true);
    _defineProperty(this, "data", void 0);
    _defineProperty(this, "owner", void 0);
    this.http = new XMLHttpRequest();
    this.url = url;
    this.id = null;
    this.lastModified = null;
    this.callbackFunction = null;
    this.onFailure = null;
    this.aborted = false;
    this.method = "GET";
    this.async = true;
  }
  /**
   * Submits the http request.
   *
   * @param {*} x
   */
  send(x) {
    if (!this.http) {
      return null;
    }
    return this.http.send(x);
  }
  /* Aborts the download, setting the <code>aborted</code> field to true. */
  abort() {
    if (!this.http) {
      return null;
    }
    this.aborted = true;
    return this.http.abort();
  }
  /** Returns the downloaded data. */
  getData() {
    if (!this.http) {
      return null;
    }
    return this.http.responseText;
  }
  /** Prepares the download. */
  setTarget() {
    if (!this.http) {
      return;
    }
    this.http.open(this.method, this.url, this.async);
    this.http.setRequestHeader("Api-User-Agent", pg.api.userAgent);
  }
  /** Gets the state of the download. */
  getReadyState() {
    if (!this.http) {
      return null;
    }
    return this.http.readyState;
  }
  /**
   * Starts the download.
   * Note that setTarget {@source Downloader#setTarget} must be run first
   */
  start() {
    if (!this.http) {
      return;
    }
    const self = this;
    pg.misc.downloadsInProgress[this.id] = self;
    this.http.send(null);
  }
  /**
   * Gets the 'Last-Modified' date from the download headers.
   * Should be run after the download completes.
   * Returns <code>null</code> on failure.
   *
   * @return {Date}
   */
  getLastModifiedDate() {
    if (!this.http) {
      return null;
    }
    let lastmod;
    try {
      lastmod = this.http.getResponseHeader("Last-Modified");
    } catch {
    }
    if (lastmod) {
      return new Date(lastmod);
    }
    return null;
  }
  /**
   * Sets the callback function.
   *
   * @param {Function} f callback function, called as <code>f(this)</code> on success
   */
  setCallback(f) {
    if (!this.http) {
      return;
    }
    this.http.onreadystatechange = f;
  }
  getStatus() {
    if (!this.http) {
      return null;
    }
    return this.http.status;
  }
};
new Downloader();
pg.misc.downloadsInProgress = {};
var newDownload = function newDownload2(url, id, callback, onfailure) {
  const d = new Downloader(url);
  if (!d.http) {
    return "ohdear";
  }
  d.id = id !== null && id !== void 0 ? id : null;
  d.setTarget();
  onfailure || (onfailure = 2);
  const f = function f2() {
    if (d.getReadyState() === 4) {
      var _this$id;
      delete pg.misc.downloadsInProgress[(_this$id = this.id) !== null && _this$id !== void 0 ? _this$id : ""];
      try {
        if (d.getStatus() === 200) {
          var _d$getData;
          d.data = (_d$getData = d.getData()) !== null && _d$getData !== void 0 ? _d$getData : void 0;
          d.lastModified = d.getLastModifiedDate();
          callback === null || callback === void 0 || callback(d);
        } else if (typeof onfailure === "number") {
          if (onfailure > 0) {
            newDownload2(url, id, callback, onfailure - 1);
          }
        } else if (typeof onfailure === "function") {
          onfailure(d, url, id !== null && id !== void 0 ? id : null, callback);
        }
      } catch {
      }
    }
  };
  d.setCallback(f);
  return d;
};
var fakeDownload = (url, id, callback, data, lastModified, owner) => {
  const d = newDownload(url, void 0, callback);
  d.owner = owner;
  d.id = id !== null && id !== void 0 ? id : null;
  d.data = data;
  d.lastModified = lastModified;
  return callback(d);
};
var startDownload = (url, id, callback) => {
  const d = newDownload(url, id, callback);
  if (typeof d === "string") {
    return d;
  }
  d.start();
  return d;
};
var abortAllDownloads = () => {
  for (const x in pg.misc.downloadsInProgress) {
    if (!Object.hasOwn(pg.misc.downloadsInProgress, x)) {
      continue;
    }
    try {
      pg.misc.downloadsInProgress[x].aborted = true;
      pg.misc.downloadsInProgress[x].abort();
      delete pg.misc.downloadsInProgress[x];
    } catch {
    }
  }
};
//! src/Navigation_popups/modules/getpage.ts
var getPageWithCaching = (url, onComplete, owner) => {
  log(`getPageWithCaching, url=${url}`);
  const i = findInPageCache(url);
  let d;
  if (i > -1) {
    fakeDownload(url, owner.idNumber, onComplete, pg.cache.pages[i].data, pg.cache.pages[i].lastModified, owner);
  } else {
    d = getPage(url, onComplete, owner);
    if (d && owner && owner.addDownload) {
      const download = d;
      owner.addDownload(download);
      download.owner = owner;
    }
  }
};
var getPage = (url, onComplete, owner) => {
  log("getPage");
  const callback = (d) => {
    if (!d.aborted) {
      addPageToCache(d);
      onComplete(d);
    }
  };
  return startDownload(url, owner.idNumber, callback);
};
var findInPageCache = (url) => {
  for (let i = 0; i < pg.cache.pages.length; ++i) {
    if (url === pg.cache.pages[i].url) {
      return i;
    }
  }
  return -1;
};
var addPageToCache = (download) => {
  log(`addPageToCache ${download.url}`);
  const page = {
    url: download.url,
    data: download.data,
    lastModified: download.lastModified
  };
  return pg.cache.pages.push(page);
};
//! src/Navigation_popups/modules/images.ts
var loadImage = (image, navpop) => {
  if (typeof image.stripNamespace !== "function") {
    void mw.notify("loadImages bad", {
      tag: "popups",
      type: "error"
    });
  }
  if (!getValueOf("popupImages")) {
    return;
  }
  if (!isValidImageName(image.toString())) {
    return false;
  }
  const art = image.urlString();
  let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query`;
  url += `&prop=imageinfo&iiprop=url|mime&iiurlwidth=${getValueOf("popupImageSizeLarge")}`;
  url += `&titles=${art}`;
  pendingNavpopTask(navpop);
  const callback = (d) => {
    popupsInsertImage(navpop, d);
  };
  const go = () => {
    getPageWithCaching(url, callback, navpop);
    return true;
  };
  if (navpop.visible || !getValueOf("popupLazyDownloads")) {
    go();
  } else {
    navpop.addHook(go, "unhide", "after", "DOWNLOAD_IMAGE_QUERY_DATA");
  }
  return false;
};
var popupsInsertImage = (navpop, download) => {
  log("popupsInsertImage");
  let imageinfo;
  try {
    const jsObj = getJsObj(download.data);
    const imagepage = anyChild(jsObj.query.pages);
    if (!imagepage || imagepage.imageinfo === void 0) {
      return;
    }
    [imageinfo] = imagepage.imageinfo;
  } catch {
    log("popupsInsertImage failed :(");
    return;
  }
  if (!imageinfo) {
    return;
  }
  let imageUrl = "";
  if (imageinfo.thumburl) {
    imageUrl = imageinfo.thumburl;
  } else if (imageinfo.mime && imageinfo.mime.indexOf("image") === 0 && imageinfo.url) {
    imageUrl = imageinfo.url;
    log("a thumb could not be found, using original image");
  } else {
    log("fullsize imagethumb, but not sure if it's an image");
  }
  if (!imageUrl) {
    return null;
  }
  const state = {
    url: imageUrl,
    width: Number(getValueOf("popupImageSize"))
  };
  const thumbAction = getValueOf("popupThumbAction");
  const isCurrentPageImage = pg.current.article.namespaceId() === pg.nsImageId;
  if (thumbAction === "imagepage" && !isCurrentPageImage) {
    if (imageinfo.descriptionurl) {
      state.href = imageinfo.descriptionurl;
    }
  } else {
    switch (thumbAction) {
      case "imagepage":
      case "sizetoggle":
        state.togglable = true;
        state.title = popupString("Toggle image size");
        break;
      case "linkfull":
        if (imageinfo.url) {
          state.href = imageinfo.url;
        }
        state.title = popupString("Open full-size image");
        break;
      default:
        break;
    }
  }
  navpop.ui.image = state;
  return null;
};
var getValidImageFromWikiText = (wikiText) => {
  let matched;
  let match;
  const t = removeMatchesUnless(wikiText, /(<!--[\S\s]*?-->)/, 1, /^<!--[^[]*popup/i);
  while ((match = pg.re.image.exec(t)) !== null) {
    const m = match[2] || match[6];
    if (m && isValidImageName(m)) {
      matched = m;
      break;
    }
  }
  pg.re.image.lastIndex = 0;
  if (!matched) {
    return null;
  }
  return `${mw.config.get("wgFormattedNamespaces")[pg.nsImageId]}:${upcaseFirst(matched)}`;
};
var removeMatchesUnless = (str, re1, parencount, re2) => {
  const split = str.split(re1);
  const c = parencount + 1;
  for (let i = 0; i < split.length; ++i) {
    if (i % c === 0 || re2.test(split[i])) {
      continue;
    }
    split[i] = "";
  }
  return split.join("");
};
//! src/Navigation_popups/modules/namespaces.ts
var setNamespaces = () => {
  pg.nsSpecialId = -1;
  pg.nsMainspaceId = 0;
  pg.nsImageId = 6;
  pg.nsUserId = 2;
  pg.nsUsertalkId = 3;
  pg.nsCategoryId = 14;
  pg.nsTemplateId = 10;
};
var setRedirs = () => {
  const r = "redirect";
  const R = "REDIRECT";
  const redirLists = {
    ar: [R, "تحويل"],
    be: [r, "перанакіраваньне"],
    bg: [r, "пренасочване", "виж"],
    bs: [r, "Preusmjeri", "preusmjeri", "PREUSMJERI"],
    bn: [R, "পুনর্নির্দেশ"],
    cs: [R, "PŘESMĚRUJ"],
    cy: [r, "ail-cyfeirio"],
    de: [R, "WEITERLEITUNG"],
    el: [R, "ΑΝΑΚΑΤΕΥΘΥΝΣΗ"],
    eo: [R, "ALIDIREKTU", "ALIDIREKTI"],
    es: [R, "REDIRECCIÓN"],
    et: [r, "suuna"],
    ga: [r, "athsheoladh"],
    gl: [r, "REDIRECCIÓN", "REDIRECIONAMENTO"],
    he: [R, "הפניה"],
    hu: [R, "ÁTIRÁNYÍTÁS"],
    is: [r, "tilvísun", "TILVÍSUN"],
    it: [R, "RINVIA", "Rinvia"],
    ja: [R, "転送"],
    mk: [r, "пренасочување", "види"],
    nds: [r, "wiederleiden"],
    "nds-nl": [R, "DEURVERWIEZING", "DUURVERWIEZING"],
    nl: [R, "DOORVERWIJZING"],
    nn: [r, "omdiriger"],
    pl: [R, "PATRZ", "PRZEKIERUJ", "TAM"],
    pt: [R, "redir"],
    ru: [R, "ПЕРЕНАПРАВЛЕНИЕ", "ПЕРЕНАПР"],
    sk: [r, "presmeruj"],
    sr: [r, "Преусмери", "преусмери", "ПРЕУСМЕРИ", "Preusmeri", "preusmeri", "PREUSMERI"],
    tt: [R, "yünältü", "перенаправление", "перенапр"],
    uk: [R, "ПЕРЕНАПРАВЛЕННЯ", "ПЕРЕНАПР"],
    vi: [r, "đổi"],
    yi: [R, "ווייטערפירן"],
    zh: [R, "重定向"]
    // no comma
  };
  const redirList = redirLists[pg.wiki.lang] || [r, R];
  pg.re.redirect = new RegExp(`^\\s*[#](${redirList.join("|")}).*?\\[{2}([^\\|\\]]*)(|[^\\]]*)?\\]{2}\\s*(.*)`, "i");
};
var setInterwiki = () => {
  if (pg.wiki.qiuwen) {
    pg.wiki.interwiki = "zh|mnc";
    pg.re.interwiki = new RegExp(`^${pg.wiki.interwiki}:`);
  } else {
    pg.wiki.interwiki = null;
    pg.re.interwiki = /^$/;
  }
};
var nsRe = (namespaceId) => {
  const imageNamespaceVariants = [];
  for (const [_localizedNamespaceLc, _namespaceId] of Object.entries(mw.config.get("wgNamespaceIds"))) {
    var _upcaseFirst2;
    if (_namespaceId !== namespaceId) {
      continue;
    }
    const localizedNamespaceLc = (_upcaseFirst2 = upcaseFirst(_localizedNamespaceLc)) !== null && _upcaseFirst2 !== void 0 ? _upcaseFirst2 : "";
    imageNamespaceVariants.push(mw.util.escapeRegExp(localizedNamespaceLc).split(" ").join("[ _]"), mw.util.escapeRegExp(encodeURI(localizedNamespaceLc)));
  }
  return `(?:${imageNamespaceVariants.join("|")})`;
};
var nsReImage = () => {
  return nsRe(pg.nsImageId);
};
//! src/Navigation_popups/modules/api.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var api = (0, import_ext_gadget2.initMwApi)("Navigation popups/1.0");
//! src/Navigation_popups/modules/debug.ts
var setupDebugging = () => {
  if (window.popupDebug) {
    window.log = (x) => {
      console.log(x);
    };
    window.errlog = (x) => {
      console.error(`[Popups] ${x}`);
    };
    log("Initializing logger");
  } else {
    window.log = () => {
    };
    window.errlog = () => {
    };
  }
};
//! src/Navigation_popups/modules/init.ts
var setSiteInfo = () => {
  pg.wiki.hostname = location.hostname;
  pg.wiki.qiuwen = /\.qiuwenbaike\.cn|\.qiuwen\.wiki/.test(pg.wiki.hostname);
  pg.wiki.commons = "www.qiuwenbaike.cn";
  pg.wiki.lang = mw.config.get("wgContentLanguage");
  const port = location.port ? `:${location.port}` : "";
  pg.wiki.sitebase = pg.wiki.hostname + port;
};
var setUserInfo = () => {
  const params = {
    action: "query",
    list: "users",
    ususers: mw.config.get("wgUserName"),
    usprop: "rights"
  };
  pg.user.canReview = false;
  if (getValueOf("popupReview")) {
    getMwApi().get(params).done((data) => {
      const {
        rights
      } = data.query.users[0];
      pg.user.canReview = rights.includes("review");
    });
  }
};
var fetchSpecialPageNames = () => {
  const params = {
    action: "query",
    format: "json",
    formatversion: "2",
    meta: "siteinfo",
    siprop: "specialpagealiases",
    uselang: "content",
    // cache for an hour
    smaxage: 3600,
    maxage: 3600
  };
  return getMwApi().get(params).then((data) => {
    pg.wiki.specialpagealiases = data.query.specialpagealiases;
  });
};
var setTitleBase = () => {
  const protocol = window.popupLocalDebug ? "http:" : location.protocol;
  pg.wiki.articlePath = mw.config.get("wgArticlePath").replace(/\/\$1/, "");
  pg.wiki.botInterfacePath = mw.config.get("wgScript");
  pg.wiki.APIPath = `${mw.config.get("wgScriptPath")}/api.php`;
  const titletail = `${pg.wiki.botInterfacePath}?title=`;
  pg.wiki.titlebase = `${protocol}//${pg.wiki.sitebase}${titletail}`;
  pg.wiki.wikibase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.botInterfacePath}`;
  pg.wiki.apiwikibase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.APIPath}`;
  pg.wiki.articlebase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.articlePath}`;
  pg.wiki.commonsbase = `${protocol}//${pg.wiki.commons}${pg.wiki.botInterfacePath}`;
  pg.wiki.apicommonsbase = `${protocol}//${pg.wiki.commons}${pg.wiki.APIPath}`;
  pg.re.basenames = new RegExp(`^(${map(literalizeRegex, [pg.wiki.titlebase, pg.wiki.articlebase]).join("|")})`);
};
var setMainRegex = () => {
  const reStart = "[^:]*://";
  let preTitles = `${literalizeRegex(mw.config.get("wgScriptPath"))}/(?:index[.]php|wiki[.]phtml)[?]title=`;
  preTitles += `|${literalizeRegex(`${pg.wiki.articlePath}/`)}`;
  const reEnd = `(${preTitles})([^&?#]*)[^#]*(?:#(.+))?`;
  pg.re.main = new RegExp(reStart + literalizeRegex(pg.wiki.sitebase) + reEnd);
};
var buildSpecialPageGroup = (specialPageObj) => {
  const variants = [];
  variants.push(mw.util.escapeRegExp(specialPageObj.realname), mw.util.escapeRegExp(encodeURI(specialPageObj.realname)));
  for (const alias of specialPageObj.aliases) {
    variants.push(mw.util.escapeRegExp(alias), mw.util.escapeRegExp(encodeURI(alias)));
  }
  return variants.join("|");
};
var setRegexps = () => {
  setMainRegex();
  const sp = nsRe(pg.nsSpecialId);
  pg.re.urlNoPopup = new RegExp(`((title=|/)${sp}(?:%3A|:)|section=[0-9]|^#$)`);
  for (const specialpage of pg.wiki.specialpagealiases) {
    switch (specialpage.realname) {
      case "Contributions":
        pg.re.contribs = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/|/${nsRe(pg.nsUserId)}:)(.*)`, "i");
        break;
      case "Diff":
        pg.re.specialdiff = new RegExp(`/${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})/([^?#]*)`, "i");
        break;
      case "Emailuser":
        pg.re.email = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/|/(?:${nsRe(pg.nsUserId)}:)?)(.*)`, "i");
        break;
      case "Whatlinkshere":
        pg.re.backlinks = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/)([^&]*)`, "i");
        break;
    }
  }
  const im = nsReImage();
  pg.re.image = new RegExp(`(^|\\[\\[)${im}: *([^|\\]]*[^|\\] ])${String.raw`([^0-9\]]*([0-9]+) *px)?|(?:\n *[|]?|[|]) *`}(${getValueOf("popupImageVarsRegexp")}) *= *(?:\\[\\[ *)?(?:${im}:)?${String.raw`([^|]*?)(?:\]\])? *[|]? *\n`}`, "img");
  pg.re.imageBracketCount = 6;
  pg.re.category = new RegExp(`\\[\\[${nsRe(pg.nsCategoryId)}: *([^|\\]]*[^|\\] ]) *`, "i");
  pg.re.categoryBracketCount = 1;
  pg.re.ipUser = /^(?::(?::|(?::[\dA-Fa-f]{1,4}){1,7})|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){0,6}::|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){7})|(((25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d))$/;
  pg.re.stub = new RegExp(getValueOf("popupStubRegexp"), "im");
  pg.re.disambig = new RegExp(getValueOf("popupDabRegexp"), "im");
  pg.re.oldid = /[&?]oldid=([^&]*)/;
  pg.re.diff = /[&?]diff=([^&]*)/;
};
var setupCache = () => {
  pg.cache.pages = [];
};
var setMisc = () => {
  pg.current.link = null;
  pg.current.links = [];
  pg.current.linksHash = {};
  setupCache();
  pg.timer.checkPopupPosition = null;
  pg.counter.loop = 0;
  pg.idNumber = 0;
  pg.misc.decodeExtras = [
    {
      from: "%2C",
      to: ","
    },
    {
      from: "_",
      to: " "
    },
    {
      from: "%24",
      to: "$"
    },
    {
      from: "%26",
      to: "&"
    }
    // no ,
  ];
};
var getMwApi = () => {
  if (!pg.api.client) {
    pg.api.userAgent = "Navigation popups/1.0";
    pg.api.client = api;
  }
  return pg.api.client;
};
var setupPopupsCompleted = false;
var setupPopups = function setupPopups2(callback) {
  if (setupPopupsCompleted) {
    if (typeof callback === "function") {
      callback();
    }
    return;
  }
  fetchSpecialPageNames().then(() => {
    setupDebugging();
    setSiteInfo();
    setTitleBase();
    setOptions();
    setUserInfo();
    setNamespaces();
    setInterwiki();
    setRegexps();
    setRedirs();
    setMisc();
    setupTooltips();
    log("In setupPopups(), just called setupTooltips()");
    Navpopup.tracker.enable();
    setupPopupsCompleted = true;
    if (typeof callback === "function") {
      callback();
    }
  });
};
//! src/Navigation_popups/modules/links.ts
var applyPopupShortcut = (link, key) => {
  if (!getValueOf("popupShortcutKeys")) {
    return link;
  }
  const keyLabel = key === " " ? popupString("spacebar") : key;
  return {
    ...link,
    shortcut: key,
    title: link.title ? `${link.title} [${keyLabel}]` : link.title
  };
};
var titledDiffLink = (l) => {
  return titledWikiLink({
    article: l.article,
    action: `${l.to}&oldid=${l.from}`,
    newWin: l.newWin,
    noPopup: l.noPopup,
    text: l.text,
    title: l.title,
    /* hack: no oldid here */
    actionName: "diff"
  });
};
var wikiLink = (l) => {
  if (!(typeof l.article === "object" && typeof l.action === "string" && typeof l.text === "string")) {
    return null;
  }
  if (l.oldid === void 0) {
    l.oldid = null;
  }
  const savedOldid = l.oldid;
  if (!/^(edit|view|revert)$/.test(l.action)) {
    l.oldid = null;
  }
  let hint = popupString(`${l.action}Hint`);
  const oldidData = [l.oldid, safeDecodeURI(String(l.article))];
  let revisionString = tprintf("revision %s of %s", oldidData);
  log(`revisionString=${revisionString}`);
  switch (l.action) {
    case "edit&section=new":
      hint = popupString("newSectionHint");
      break;
    case "edit&undo=":
      if (l.diff && l.diff !== "prev" && savedOldid) {
        l.action += `${l.diff}&undoafter=${savedOldid}`;
      } else if (savedOldid) {
        l.action += savedOldid;
      }
      hint = popupString("undoHint");
      break;
    case "revert": {
      const p = parseParams(pg.current.link.href);
      l.action = `edit&autoclick=wpSave&actoken=${autoClickToken()}&autoimpl=${popupString("autoedit_version")}&autosummary=${revertSummary(l.oldid, p.diff)}`;
      if (p.diff === "prev") {
        l.action += "&direction=prev";
        revisionString = tprintf("the revision prior to revision %s of %s", oldidData);
      }
      if (getValueOf("popupRevertSummaryPrompt")) {
        l.action += "&autosummaryprompt=true";
      }
      if (getValueOf("popupMinorReverts")) {
        l.action += "&autominor=true";
      }
      log(`revisionString is now ${revisionString}`);
      break;
    }
    case "markpatrolled":
      l.action = `markpatrolled&rcid=${l.rcid}`;
  }
  if (hint) {
    hint = l.oldid ? simplePrintf(hint, [revisionString]) : simplePrintf(hint, [safeDecodeURI(String(l.article))]);
  } else {
    hint = safeDecodeURI(`${l.article}&action=${l.action}`) + l.oldid ? `&oldid=${l.oldid}` : "";
  }
  return titledWikiLink({
    article: l.article,
    action: l.action,
    text: l.text,
    newWin: l.newWin,
    title: hint,
    oldid: l.oldid,
    noPopup: l.noPopup
  });
};
var revertSummary = (oldid, diff) => {
  let ret = "";
  ret = diff === "prev" ? getValueOf("popupQueriedRevertToPreviousSummary") : getValueOf("popupQueriedRevertSummary");
  return `${ret}&autorv=${oldid}`;
};
var titledWikiLink = (l) => {
  if (l.article === void 0 || l.action === void 0) {
    errlog("got undefined article or action in titledWikiLink");
    return null;
  }
  const base = pg.wiki.titlebase + l.article.urlString();
  let url = base;
  if (l.actionName === void 0 || !l.actionName) {
    l.actionName = "action";
  }
  if (l.action !== "view") {
    url = `${base}&${l.actionName}=${l.action}`;
  }
  if (l.oldid !== void 0 && l.oldid) {
    url += `&oldid=${l.oldid}`;
  }
  let cssClass = pg.misc.defaultNavlinkClassname;
  if (l.className !== void 0 && l.className) {
    cssClass = l.className;
  }
  return generalNavLink({
    url,
    newWin: l.newWin,
    title: l.title === void 0 ? null : l.title,
    text: l.text === void 0 ? null : l.text,
    className: cssClass,
    noPopup: l.noPopup
  });
};
pg.fn.getLastContrib = (wikipage, newWin) => {
  getHistoryInfo(wikipage, (x) => {
    processLastContribInfo(x, {
      page: wikipage,
      newWin
    });
  });
};
var processLastContribInfo = (info, stuff) => {
  if (!info.edits || info.edits.length === 0) {
    void mw.notify("Popups: an odd thing happened. Please retry.", {
      tag: "popups",
      type: "error"
    });
    return;
  }
  if (!info.firstNewEditor) {
    void mw.notify(tprintf("Only found one editor: %s made %s edits", [info.edits[0].editor, info.edits.length]), {
      tag: "popups",
      type: "error"
    });
    return;
  }
  const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${info.firstNewEditor.oldid}`;
  displayUrl(newUrl, stuff.newWin);
};
pg.fn.getDiffSinceMyEdit = (wikipage, newWin) => {
  getHistoryInfo(wikipage, (x) => {
    processDiffSinceMyEdit(x, {
      page: wikipage,
      newWin
    });
  });
};
var processDiffSinceMyEdit = (info, stuff) => {
  if (!info.edits || info.edits.length === 0) {
    void mw.notify("Popups: something fishy happened. Please try again.", {
      tag: "popups",
      type: "error"
    });
    return;
  }
  const friendlyName = stuff.page.split("_").join(" ");
  if (!info.myLastEdit) {
    void mw.notify(tprintf("Couldn't find an edit by %s\nin the last %s edits to\n%s", [info.userName, getValueOf("popupHistoryLimit"), friendlyName]), {
      tag: "popups",
      type: "error"
    });
    return;
  }
  if (info.myLastEdit.index === 0) {
    void mw.notify(tprintf("%s seems to be the last editor to the page %s", [info.userName, friendlyName]), {
      type: "error"
    });
    return;
  }
  const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${info.myLastEdit.oldid}`;
  displayUrl(newUrl, stuff.newWin);
};
var displayUrl = (url, newWin) => {
  if (newWin) {
    window.open(url);
  } else {
    document.location = url;
  }
};
pg.fn.purgePopups = () => {
  processAllPopups(true);
  setupCache();
  pg.option = {};
  abortAllDownloads();
};
var processAllPopups = (nullify, banish) => {
  for (let i = 0; pg.current.links && i < pg.current.links.length; ++i) {
    const link = pg.current.links[i];
    if (!link.navpopup) {
      continue;
    }
    const navpop = link.navpopup;
    if (nullify) {
      navpop.destroy();
      link.navpopup = null;
    } else if (banish) {
      navpop.banish();
    }
    link.simpleNoMore = false;
  }
};
pg.fn.disablePopups = () => {
  processAllPopups(false, true);
  setupTooltips(null, true);
};
pg.fn.togglePreviews = () => {
  processAllPopups(true, true);
  pg.option.simplePopups = !pg.option.simplePopups;
  abortAllDownloads();
};
var magicWatchLink = function magicWatchLink2(l) {
  const link = wikiLink(l);
  if (!link) {
    return null;
  }
  const title = l.article.toString(true);
  const action = this.id;
  return {
    ...link,
    action: () => {
      void pg.fn.modifyWatchlist(title, action !== null && action !== void 0 ? action : "");
    }
  };
};
pg.fn.modifyWatchlist = async (title, action) => {
  const reqData = {
    action: "watch",
    formatversion: "2",
    titles: title,
    uselang: mw.config.get("wgUserLanguage")
  };
  if (action === "unwatch") {
    reqData.unwatch = true;
  }
  const mwTitle = mw.Title.newFromText(title);
  let messageName;
  if (mwTitle && mwTitle.getNamespaceId() > 0 && mwTitle.getNamespaceId() % 2 === 1) {
    messageName = action === "watch" ? "addedwatchtext-talk" : "removedwatchtext-talk";
  } else {
    messageName = action === "watch" ? "addedwatchtext" : "removedwatchtext";
  }
  await getMwApi().postWithToken("watch", reqData);
  await getMwApi().loadMessagesIfMissing([messageName]);
  void mw.notify(mw.message(messageName, title), {
    tag: "popups"
  });
};
var magicHistoryLink = (l) => {
  let title = "";
  let action;
  const wikipage = l.article.toString(true);
  switch (l.id) {
    case "lastContrib":
      action = () => {
        pg.fn.getLastContrib(wikipage, l.newWin ? window : null);
      };
      title = popupString("lastContribHint");
      break;
    case "sinceMe":
      action = () => {
        pg.fn.getDiffSinceMyEdit(wikipage, l.newWin ? window : null);
      };
      title = popupString("sinceMeHint");
      break;
  }
  return generalNavLink({
    newWin: false,
    title,
    text: l.text,
    noPopup: l.noPopup,
    action
  });
};
var popupMenuLink = (l) => {
  const title = popupString(simplePrintf("%sHint", [l.id]));
  const actions = {
    togglePreviews: () => {
      pg.fn.togglePreviews();
    },
    disablePopups: () => {
      pg.fn.disablePopups();
    },
    purgePopups: () => {
      pg.fn.purgePopups();
    }
  };
  return generalNavLink({
    newWin: false,
    title,
    text: l.text,
    noPopup: l.noPopup,
    action: actions[l.id]
  });
};
var specialLink = (l) => {
  var _l$sep;
  if (l.specialpage === void 0 || !l.specialpage) {
    return null;
  }
  const base = `${pg.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId]}:${l.specialpage}`;
  const sep = (_l$sep = l.sep) !== null && _l$sep !== void 0 ? _l$sep : "&target=";
  let article = l.article.urlString({
    keepSpaces: l.specialpage === "Search"
  });
  let hint = popupString(`${l.specialpage}Hint`);
  switch (l.specialpage) {
    case "Log":
      switch (sep) {
        case "&user=":
          hint = popupString("userLogHint");
          break;
        case "&type=block&page=":
          hint = popupString("blockLogHint");
          break;
        case "&page=":
          hint = popupString("pageLogHint");
          break;
        case "&type=protect&page=":
          hint = popupString("protectLogHint");
          break;
        case "&type=delete&page=":
          hint = popupString("deleteLogHint");
          break;
        default:
          log(`Unknown log type, sep=${sep}`);
          hint = "Missing hint (FIXME)";
      }
      break;
    case "PrefixIndex":
      article += "/";
      break;
  }
  hint = hint ? simplePrintf(hint, [safeDecodeURI(l.article.toString())]) : safeDecodeURI(`${l.specialpage}:${l.article}`);
  const url = base + sep + article;
  return generalNavLink({
    url,
    title: hint,
    text: l.text,
    newWin: l.newWin,
    noPopup: l.noPopup
  });
};
var generalLink = (l) => {
  var _l$text;
  let newWin = l.newWin;
  newWin !== null && newWin !== void 0 ? newWin : newWin = getValueOf("popupNewWindows");
  const model = {
    label: decodeEntities((_l$text = l.text) !== null && _l$text !== void 0 ? _l$text : ""),
    newWindow: Boolean(newWin),
    noPopup: Boolean(l.noPopup)
  };
  if (l.url) {
    model.href = l.url;
  }
  if (l.title) {
    model.title = l.title;
  }
  if (l.className) {
    model.className = l.className;
  }
  if (l.action) {
    model.action = l.action;
  }
  return model;
};
var changeLinkTargetLink = (x) => {
  if (x.newTarget) {
    log(`changeLinkTargetLink: newTarget=${x.newTarget}`);
  }
  if (x.oldTarget !== decodeURIComponent(x.oldTarget)) {
    log(`This might be an input problem: ${x.oldTarget}`);
  }
  const cA = mw.util.escapeRegExp(x.oldTarget);
  let chs = cA.charAt(0).toUpperCase();
  chs = `[${chs}${chs.toLowerCase()}]`;
  let currentArticleRegexBit = chs + cA.slice(1);
  currentArticleRegexBit = currentArticleRegexBit.split(/[ _]+|%20/g).join("(?:[_ ]+|%20)").split(String.raw`\(`).join(String.raw`(?:%28|\()`).split(String.raw`\)`).join(String.raw`(?:%29|\))`);
  currentArticleRegexBit = `\\s*(${currentArticleRegexBit}(?:#[^\\[\\|]*)?)\\s*`;
  const title = x.title || mw.config.get("wgPageName").split("_").join(" ");
  const lk = titledWikiLink({
    article: new Title(title),
    newWin: x.newWin,
    action: "edit",
    text: x.text,
    title: x.hint,
    className: "popup_change_title_link"
  });
  if (!(lk !== null && lk !== void 0 && lk.href)) {
    return null;
  }
  let cmd = "";
  if (x.newTarget) {
    const t = x.newTarget;
    const s = mw.util.escapeRegExp(x.newTarget);
    if (x.alsoChangeLabel) {
      cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}]]~g;`;
      cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
      cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
    } else {
      cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}|$1]]~g;`;
      cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
      cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
    }
  } else {
    cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~$1~g;`;
    cmd += `s~\\[\\[${currentArticleRegexBit}[|](.*?)\\]\\]~$2~g`;
  }
  cmd = `autoedit=${encodeURIComponent(cmd)}`;
  cmd += `&autoclick=${encodeURIComponent(x.clickButton)}&actoken=${encodeURIComponent(autoClickToken())}`;
  cmd += x.minor === null ? "" : `&autominor=${encodeURIComponent(String(x.minor))}`;
  cmd += x.watch === null ? "" : `&autowatch=${encodeURIComponent(String(x.watch))}`;
  cmd += `&autosummary=${encodeURIComponent(x.summary)}`;
  cmd += `&autoimpl=${encodeURIComponent(popupString("autoedit_version"))}`;
  return {
    ...lk,
    href: `${lk.href}&${cmd}`
  };
};
var redirLink = (redirMatch, article) => {
  const nodes = [];
  if (getValueOf("popupAppendRedirNavLinks") && getValueOf("popupNavLinks")) {
    nodes.push({
      type: "hr"
    });
    if (getValueOf("popupFixRedirs")) {
      nodes.push({
        type: "text",
        text: popupString("Redirects to: (Fix ")
      });
      log(`redirLink: newTarget=${redirMatch}`);
      const targetLink = changeLinkTargetLink({
        newTarget: redirMatch,
        text: popupString("target"),
        hint: popupString("Fix this redirect, changing just the link target"),
        summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
        oldTarget: article.toString(),
        clickButton: getValueOf("popupRedirAutoClick"),
        minor: true,
        watch: getValueOf("popupWatchRedirredPages")
      });
      if (targetLink) {
        nodes.push({
          type: "link",
          link: applyPopupShortcut(targetLink, "R")
        });
      }
      nodes.push({
        type: "text",
        text: popupString(" or ")
      });
      const targetLabelLink = changeLinkTargetLink({
        newTarget: redirMatch,
        text: popupString("target & label"),
        hint: popupString("Fix this redirect, changing the link target and label"),
        summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
        oldTarget: article.toString(),
        clickButton: getValueOf("popupRedirAutoClick"),
        minor: true,
        watch: getValueOf("popupWatchRedirredPages"),
        alsoChangeLabel: true
      });
      if (targetLabelLink) {
        nodes.push({
          type: "link",
          link: applyPopupShortcut(targetLabelLink, "R")
        });
      }
      nodes.push({
        type: "text",
        text: popupString(")")
      });
    } else {
      nodes.push({
        type: "text",
        text: popupString("Redirects") + popupString(" to ")
      });
    }
    return nodes;
  }
  nodes.push({
    type: "break"
  });
  nodes.push({
    type: "text",
    text: ` ${popupString("Redirects")}${popupString(" to ")}`
  });
  const link = titledWikiLink({
    article: new Title().fromWikiText(redirMatch),
    action: "view",
    text: safeDecodeURI(redirMatch),
    title: popupString("Bypass redirect")
  });
  if (link) {
    nodes.push({
      type: "link",
      link
    });
  }
  return nodes;
};
var arinLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  if (!l.article.isIpUser() || !pg.wiki.qiuwen) {
    return null;
  }
  const uN = l.article.userName();
  return generalNavLink({
    url: `http://ws.arin.net/cgi-bin/whois.pl?queryinput=${encodeURIComponent(String(uN))}`,
    newWin: l.newWin,
    title: tprintf("Look up %s in ARIN whois database", [uN]),
    text: l.text,
    noPopup: 1
  });
};
var toolDbName = (cookieStyle) => {
  let ret = mw.config.get("wgDBname");
  if (!cookieStyle) {
    ret += "_p";
  }
  return ret;
};
var saneLinkCheck = (l) => {
  if (typeof l.article !== "object" || typeof l.text !== "string") {
    return false;
  }
  return true;
};
var editCounterLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  if (!pg.wiki.qiuwen) {
    return null;
  }
  const uN = l.article.userName();
  const tool = getValueOf("popupEditCounterTool");
  let url;
  const defaultToolUrl = "//tools.wmflabs.org/supercount/index.php?user=$1&project=$2.$3";
  switch (tool) {
    case "custom":
      url = simplePrintf(getValueOf("popupEditCounterUrl"), [encodeURIComponent(String(uN)), toolDbName()]);
      break;
    default: {
      const theWiki = pg.wiki.hostname.split(".");
      url = simplePrintf(defaultToolUrl, [encodeURIComponent(String(uN)), theWiki[0], theWiki[1]]);
    }
  }
  return generalNavLink({
    url,
    title: tprintf("editCounterLinkHint", [uN]),
    newWin: l.newWin,
    text: l.text,
    noPopup: 1
  });
};
var editorListLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  const article = l.article.articleFromTalkPage() || l.article;
  const url = `https://xtools.wmflabs.org/articleinfo/${encodeURI(pg.wiki.hostname)}/${article.urlString()}?uselang=${mw.config.get("wgUserLanguage")}`;
  return generalNavLink({
    url,
    title: tprintf("editorListHint", [article]),
    newWin: l.newWin,
    text: l.text,
    noPopup: 1
  });
};
var generalNavLink = (l) => {
  var _l$className;
  (_l$className = l.className) !== null && _l$className !== void 0 ? _l$className : l.className = "popupNavLink";
  return generalLink(l);
};
var getHistoryInfo = (wikipage, whatNext) => {
  log("getHistoryInfo");
  getHistory(wikipage, whatNext ? (d) => {
    whatNext(processHistory(d));
  } : processHistory);
};
var getHistory = (wikipage, onComplete) => {
  log("getHistory");
  const url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&prop=revisions&titles=${new Title(wikipage).urlString()}&rvlimit=${getValueOf("popupHistoryLimit")}`;
  log(`getHistory: url=${url}`);
  return startDownload(url, `${pg.idNumber}history`, onComplete);
};
var processHistory = (download) => {
  const jsobj = getJsObj(download.data);
  try {
    const {
      revisions
    } = anyChild(jsobj.query.pages);
    const edits = [];
    for (const revision of revisions) {
      edits.push({
        oldid: revision.revid,
        editor: revision.user
      });
    }
    log(`processed ${edits.length} edits`);
    return finishProcessHistory(edits, mw.config.get("wgUserName"));
  } catch {
    log("Something went wrong with JSON business");
    return finishProcessHistory([]);
  }
};
var finishProcessHistory = (edits, userName) => {
  const histInfo = {};
  histInfo.edits = edits;
  histInfo.userName = userName;
  for (let i = 0; i < edits.length; ++i) {
    if (histInfo.myLastEdit === void 0 && userName && edits[i].editor === userName) {
      histInfo.myLastEdit = {
        index: i,
        oldid: edits[i].oldid,
        previd: i === 0 ? null : edits[i - 1].oldid
      };
    }
    if (histInfo.firstNewEditor === void 0 && edits[i].editor !== edits[0].editor) {
      histInfo.firstNewEditor = {
        index: i,
        oldid: edits[i].oldid,
        previd: i === 0 ? null : edits[i - 1].oldid
      };
    }
  }
  return histInfo;
};
//! src/Navigation_popups/modules/dab.ts
var retargetDab = (newTarget, oldTarget, friendlyCurrentArticleName, titleToEdit) => {
  log(`retargetDab: newTarget=${newTarget} oldTarget=${oldTarget}`);
  return changeLinkTargetLink({
    newTarget,
    text: newTarget.split(" ").join("&nbsp;"),
    hint: tprintf("disambigHint", [newTarget]),
    summary: simplePrintf(getValueOf("popupFixDabsSummary"), [friendlyCurrentArticleName, newTarget]),
    clickButton: getValueOf("popupDabsAutoClick"),
    minor: true,
    // 原版传 Title 经 escapeRegExp/decodeURIComponent 隐式字符串化，等价于 toString()
    oldTarget: oldTarget.toString(),
    watch: getValueOf("popupWatchDisambiggedPages"),
    title: titleToEdit
  });
};
var linkKey = (link) => {
  var _link$href;
  return `${link.label}\0${(_link$href = link.href) !== null && _link$href !== void 0 ? _link$href : ""}`;
};
var rmDupesFromSortedList = (list) => {
  const ret = [];
  let lastKey = null;
  for (const element of list) {
    const key = linkKey(element);
    if (key !== lastKey) {
      ret.push(element);
      lastKey = key;
    }
  }
  return ret;
};
var listLinks = (wikitext, oldTarget, titleToEdit) => {
  const reg = /\[\[([^|]*?) *(\||]])/gi;
  let ret = [];
  const splitted = wikitext.split(reg);
  const omitRegex = /^[a-z]*:|^[Ss]pecial:|^[Ii]mage|^[Cc]ategory/;
  const friendlyCurrentArticleName = oldTarget.toString();
  const wikPos = getValueOf("popupDabWiktionary");
  for (let i = 1; i < splitted.length; i += 3) {
    const s = splitted[i];
    if (typeof s === "string" && s.length > 0 && !omitRegex.test(s)) {
      const link = retargetDab(s, oldTarget, friendlyCurrentArticleName, titleToEdit);
      if (link) {
        ret.push(link);
      }
    }
  }
  ret.sort((x, y) => {
    const xKey = linkKey(x);
    const yKey = linkKey(y);
    return xKey === yKey ? 0 : xKey < yKey ? -1 : 1;
  });
  ret = rmDupesFromSortedList(ret);
  if (wikPos) {
    const wikTarget = `wiktionary:${friendlyCurrentArticleName.replace(/^(.+)\s+\([^)]+\)\s*$/, "$1")}`;
    const wikLink = retargetDab(wikTarget, oldTarget, friendlyCurrentArticleName, titleToEdit);
    if (wikLink) {
      if (wikPos.toLowerCase() === "first") {
        ret.unshift(wikLink);
      } else {
        ret.push(wikLink);
      }
    }
  }
  const removeLink = changeLinkTargetLink({
    newTarget: null,
    text: popupString("remove this link").split(" ").join("&nbsp;"),
    hint: popupString("remove all links to this disambig page from this article"),
    clickButton: getValueOf("popupDabsAutoClick"),
    oldTarget: oldTarget.toString(),
    summary: simplePrintf(getValueOf("popupRmDabLinkSummary"), [friendlyCurrentArticleName]),
    watch: getValueOf("popupWatchDisambiggedPages"),
    title: titleToEdit
  });
  if (removeLink) {
    ret.push(removeLink);
  }
  return ret;
};
var makeFixDab = (data, navpop) => {
  const titleToEdit = navpop.parentPopup && navpop.parentPopup.article.toString();
  const list = listLinks(data, navpop.originalArticle, titleToEdit);
  if (list.length === 0) {
    log("listLinks returned empty list");
    return null;
  }
  return {
    label: popupString("Click to disambiguate this link to:"),
    links: list
  };
};
var makeFixDabs = (wikiText, navpop) => {
  if (getValueOf("popupFixDabs") && isDisambig(wikiText, navpop.article) && Title.fromURL(location.href).namespaceId() !== pg.nsSpecialId && navpop.article.talkPage()) {
    navpop.ui.fixDab = makeFixDab(wikiText, navpop);
  }
};
var popupRedlinkModel = (article) => {
  return changeLinkTargetLink({
    newTarget: null,
    text: popupString("remove this link").split(" ").join("&nbsp;"),
    hint: popupString("remove all links to this page from this article"),
    clickButton: getValueOf("popupRedlinkAutoClick"),
    oldTarget: article.toString(),
    summary: simplePrintf(getValueOf("popupRedlinkSummary"), [article.toString()])
  });
};
//! src/Navigation_popups/modules/navlinks.ts
var defaultNavlinkSpec = () => {
  let str = "";
  str += "<b><<mainlink|shortcut= >></b>";
  if (getValueOf("popupLastEditLink")) {
    str += "*<<lastEdit|shortcut=/>>|<<lastContrib>>|<<sinceMe>>if(oldid){|<<oldEdit>>|<<diffCur>>}";
  }
  str += "if(user){<br><<contribs|shortcut=c>>*<<userlog|shortcut=L|log>>";
  str += "if(ipuser){*<<arin>>}if(wikimedia){*<<count|shortcut=#>>}";
  str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>|<<blocklog|log>>}}";
  const editstr = "<<edit|shortcut=e>>";
  const editOldidStr = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${editstr}}`;
  const historystr = "<<history|shortcut=h>>|<<editors|shortcut=E|>>";
  const watchstr = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
  str += `<br>if(talk){${editOldidStr}|<<new|shortcut=+>>*${historystr}*${watchstr}*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{${// not a talk page
  editOldidStr}*${historystr}*${watchstr}*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}`;
  str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>*<<move|shortcut=m>>";
  str += "if(admin){<br><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>>}";
  return str;
};
var navLinksModel = (article, _hint, params = {}) => {
  return navlinkStringToModel(defaultNavlinkSpec(), article, params);
};
var expandConditionalNavlinkString = function expandConditionalNavlinkString2(s, article, z, recursionCount) {
  const {
    oldid
  } = z;
  const {
    rcid
  } = z;
  const {
    diff
  } = z;
  recursionCount || (recursionCount = 0);
  const conditionalSplitRegex = /(;?\s*if\s*\(\s*(\w*)\s*\)\s*{([^{}]*)}(\s*else\s*{([^{}]*?)}|))/i;
  const splitted = s.split(conditionalSplitRegex);
  const numParens = 5;
  let ret = splitted[0];
  for (let i = 1; i < splitted.length; i = i + numParens + 1) {
    const testString = splitted[i + 1];
    const trueString = splitted[i + 2];
    let falseString = splitted[i + 4];
    if (falseString === void 0 || !falseString) {
      falseString = "";
    }
    let testResult;
    switch (testString) {
      case "user":
        testResult = !!article.userName();
        break;
      case "talk":
        testResult = !article.talkPage();
        break;
      case "admin":
        testResult = !!getValueOf("popupAdminLinks");
        break;
      case "oldid":
        testResult = !!(oldid !== void 0 && oldid);
        break;
      case "rcid":
        testResult = !!(rcid !== void 0 && rcid);
        break;
      case "ipuser":
        testResult = !!article.isIpUser();
        break;
      case "qiuwen":
        testResult = !!pg.wiki.qiuwen;
        break;
      case "diff":
        testResult = !!(diff !== void 0 && diff);
        break;
    }
    switch (testResult) {
      case null:
        ret += splitted[i];
        break;
      case true:
        ret += trueString;
        break;
      case false:
        ret += falseString;
        break;
    }
    ret += splitted[i + numParens];
  }
  if (conditionalSplitRegex.test(ret) && recursionCount < 10) {
    return expandConditionalNavlinkString2(ret, article, z, recursionCount + 1);
  }
  return ret;
};
var buildNavlinkTag = (element, article, params) => {
  const t = new navlinkTag();
  const ss = element.split("|");
  [t.id] = ss;
  for (let j = 1; j < ss.length; ++j) {
    const sss = ss[j].split("=");
    if (sss.length > 1) {
      [, t[sss[0]]] = sss;
    } else {
      t.text = popupString(sss[0]);
    }
  }
  t.article = article;
  const {
    oldid
  } = params;
  const {
    rcid
  } = params;
  const {
    diff
  } = params;
  if (oldid !== void 0 && oldid !== null) {
    t.oldid = oldid;
  }
  if (rcid !== void 0 && rcid !== null) {
    t.rcid = rcid;
  }
  if (diff !== void 0 && diff !== null) {
    t.diff = diff;
  }
  if (!t.text && t.id !== "mainlink") {
    t.text = popupString(t.id);
  }
  return t;
};
var navlinkStringToModel = (s, article, params) => {
  const expanded = expandConditionalNavlinkString(s, article, params);
  const nodes = [];
  let menu = null;
  let pendingTitle;
  let boldDepth = 0;
  const pushMenuNode = (node) => {
    if (!menu) {
      nodes.push(node);
      return;
    }
    if (menu.currentRow) {
      menu.currentRow.push(node);
      return;
    }
    menu.items.push({
      type: "row",
      inline: false,
      nodes: [node]
    });
  };
  const pushNode = (node) => {
    if (node.type === "link" && boldDepth > 0) {
      node.bold = true;
    }
    if (menu) {
      pushMenuNode(node);
      return;
    }
    nodes.push(node);
  };
  const pushText = (raw) => {
    if (!raw) {
      return;
    }
    const text = decodeEntities(raw);
    const bold = boldDepth > 0;
    if (menu) {
      if (menu.currentRow) {
        menu.currentRow.push(bold ? {
          type: "text",
          text,
          bold: true
        } : {
          type: "text",
          text
        });
      } else if (text.trim()) {
        menu.items.push({
          type: "row",
          inline: false,
          nodes: [bold ? {
            type: "text",
            text,
            bold: true
          } : {
            type: "text",
            text
          }]
        });
      }
      return;
    }
    const previous = nodes.at(-1);
    if ((previous === null || previous === void 0 ? void 0 : previous.type) === "text" && Boolean(previous.bold) === bold) {
      previous.text += text;
      return;
    }
    nodes.push(bold ? {
      type: "text",
      text,
      bold: true
    } : {
      type: "text",
      text
    });
  };
  const tokenRe = /<<(.*?)>>|<menutitle>(.*?)<\/menutitle>|<(\/?menurow|\/?menu|hr|br|\/?b)>|\*/g;
  let lastIndex = 0;
  for (const match of expanded.matchAll(tokenRe)) {
    var _match$index, _match$3;
    const matchIndex = (_match$index = match.index) !== null && _match$index !== void 0 ? _match$index : 0;
    if (matchIndex > lastIndex) {
      pushText(expanded.slice(lastIndex, matchIndex));
    }
    lastIndex = matchIndex + match[0].length;
    if (match[0].startsWith("<<")) {
      var _match$;
      const tag = buildNavlinkTag((_match$ = match[1]) !== null && _match$ !== void 0 ? _match$ : "", article, params);
      const node = tag.getNode();
      if (node) {
        pushNode(node);
      }
      continue;
    }
    if (match[0].startsWith("<menutitle>")) {
      var _match$2;
      pendingTitle = decodeEntities((_match$2 = match[2]) !== null && _match$2 !== void 0 ? _match$2 : "");
      continue;
    }
    const tagName = (_match$3 = match[3]) !== null && _match$3 !== void 0 ? _match$3 : "";
    switch (tagName) {
      case "menu":
        menu = {
          title: pendingTitle,
          items: [],
          currentRow: null
        };
        pendingTitle = void 0;
        break;
      case "/menu":
        if (menu) {
          const menuNode = {
            type: "menu",
            title: menu.title,
            items: menu.items
          };
          menu = null;
          pushNode(menuNode);
        }
        break;
      case "menurow":
        if (menu && !menu.currentRow) {
          menu.currentRow = [];
        }
        break;
      case "/menurow":
        if (menu && menu.currentRow) {
          menu.items.push({
            type: "row",
            inline: true,
            nodes: menu.currentRow
          });
          menu.currentRow = null;
        }
        break;
      case "hr":
        if (menu) {
          menu.items.push({
            type: "hr"
          });
        } else {
          nodes.push({
            type: "hr"
          });
        }
        break;
      case "br":
        if (menu) {
          pushMenuNode({
            type: "break"
          });
        } else {
          nodes.push({
            type: "break"
          });
        }
        break;
      case "b":
        ++boldDepth;
        break;
      case "/b":
        boldDepth = Math.max(0, boldDepth - 1);
        break;
      case "":
        pushText(decodeEntities(getValueOf("popupNavLinkSeparator")));
        break;
    }
  }
  if (lastIndex < expanded.length) {
    pushText(expanded.slice(lastIndex));
  }
  return nodes;
};
var navlinkTag = class navlinkTag2 {
  constructor() {
    _defineProperty(this, "type", void 0);
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "text", void 0);
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "shortcut", void 0);
    _defineProperty(this, "article", void 0);
    _defineProperty(this, "print", void 0);
    _defineProperty(this, "specialpage", void 0);
    _defineProperty(this, "sep", void 0);
    _defineProperty(this, "action", void 0);
    _defineProperty(this, "oldid", void 0);
    _defineProperty(this, "rcid", void 0);
    _defineProperty(this, "diff", void 0);
    _defineProperty(this, "newWin", void 0);
    _defineProperty(this, "noPopup", void 0);
    _defineProperty(this, "from", void 0);
    _defineProperty(this, "to", void 0);
    _defineProperty(this, "actionName", void 0);
    _defineProperty(this, "className", void 0);
    this.type = "navlinkTag";
  }
  getNode() {
    this.getNewWin();
    this.getPrintFunction();
    if (typeof this.print !== "function") {
      errlog(`Oh dear - invalid print function for a navlinkTag, id=${this.id}`);
      return null;
    }
    const printed = this.print(this);
    if (typeof printed === "string") {
      return {
        type: "text",
        text: decodeEntities(printed)
      };
    }
    if (!printed) {
      return null;
    }
    let link = {
      ...printed
    };
    if (this.id) {
      link.wrapperClass = `popup_${this.id}`;
    }
    if (this.shortcut !== void 0) {
      link = applyPopupShortcut(link, this.shortcut);
    }
    return {
      type: "link",
      link
    };
  }
  getNewWin() {
    getValueOf("popupLinksNewWindow");
    if (pg.option.popupLinksNewWindow[this.id] === void 0) {
      this.newWin = null;
    }
    this.newWin = pg.option.popupLinksNewWindow[this.id];
  }
  getPrintFunction() {
    if (typeof this.id !== "string" || typeof this.article !== typeof {}) {
      return;
    }
    this.noPopup = 1;
    switch (this.id) {
      case "contribs":
      case "history":
      case "whatLinksHere":
      case "userPage":
      case "userTalk":
      case "talk":
      case "article":
      case "lastEdit":
        this.noPopup = null;
    }
    switch (this.id) {
      case "email":
      case "contribs":
      case "block":
      case "unblock":
      case "userlog":
      case "userSpace":
      case "deletedContribs":
        this.article = this.article.userName();
    }
    switch (this.id) {
      case "userTalk":
      case "newUserTalk":
      case "editUserTalk":
      case "userPage":
      case "blocklog":
        this.article = this.article.userName(true);
        delete this.oldid;
        break;
      case "pagelog":
      case "deletelog":
      case "protectlog":
        delete this.oldid;
    }
    if (this.id !== "mainlink") {
      this.article = this.article.removeAnchor();
    }
    switch (this.id) {
      case "undelete":
        this.print = specialLink;
        this.specialpage = "Undelete";
        this.sep = "/";
        break;
      case "whatLinksHere":
        this.print = specialLink;
        this.specialpage = "Whatlinkshere";
        break;
      case "relatedChanges":
        this.print = specialLink;
        this.specialpage = "Recentchangeslinked";
        break;
      case "move":
        this.print = specialLink;
        this.specialpage = "Movepage";
        break;
      case "contribs":
        this.print = specialLink;
        this.specialpage = "Contributions";
        break;
      case "deletedContribs":
        this.print = specialLink;
        this.specialpage = "Deletedcontributions";
        break;
      case "email":
        this.print = specialLink;
        this.specialpage = "EmailUser";
        this.sep = "/";
        break;
      case "block":
        this.print = specialLink;
        this.specialpage = "Blockip";
        this.sep = "&ip=";
        break;
      case "unblock":
        this.print = specialLink;
        this.specialpage = "Ipblocklist";
        this.sep = "&action=unblock&ip=";
        break;
      case "userlog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&user=";
        break;
      case "blocklog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=block&page=";
        break;
      case "pagelog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&page=";
        break;
      case "protectlog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=protect&page=";
        break;
      case "deletelog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=delete&page=";
        break;
      case "userSpace":
        this.print = specialLink;
        this.specialpage = "PrefixIndex";
        this.sep = "&namespace=2&prefix=";
        break;
      case "search":
        this.print = specialLink;
        this.specialpage = "Search";
        this.sep = "&fulltext=Search&search=";
        break;
      case "thank":
        this.print = specialLink;
        this.specialpage = "Thanks";
        this.sep = "/";
        this.article.value = this.diff === "prev" ? String(this.oldid) : String(this.diff);
        break;
      case "unwatch":
      case "watch":
        this.print = magicWatchLink;
        this.action = `${this.id}&autowatchlist=1&autoimpl=${popupString("autoedit_version")}&actoken=${autoClickToken()}`;
        break;
      case "history":
      case "unprotect":
      case "protect":
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "delete":
        this.print = wikiLink;
        this.action = "delete";
        if (this.article.namespaceId() === pg.nsImageId) {
          const img = this.article.stripNamespace();
          this.action += `&image=${img}`;
        }
        break;
      case "markpatrolled":
      case "edit":
        delete this.oldid;
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "view":
      case "purge":
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "new":
        this.print = wikiLink;
        this.action = "edit&section=new";
        break;
      case "mainlink":
        if (this.text === void 0) {
          this.text = entify(this.article.toString());
        }
        if (getValueOf("popupSimplifyMainLink") && isInStrippableNamespace(this.article)) {
          const s = this.text.split("/");
          this.text = s.at(-1);
          if (this.text === "" && s.length > 1) {
            this.text = s.at(-2);
          }
        }
        this.print = titledWikiLink;
        if (this.title === void 0 && pg.current.link && pg.current.link.href !== void 0) {
          var _pg$current$link$orig;
          this.title = safeDecodeURI((_pg$current$link$orig = pg.current.link.originalTitle) !== null && _pg$current$link$orig !== void 0 ? _pg$current$link$orig : this.article.toString());
          if (this.oldid !== void 0 && this.oldid) {
            this.title = tprintf("Revision %s of %s", [this.oldid, this.title]);
          }
        }
        this.action = "view";
        break;
      case "userPage":
      case "article":
      case "editArticle":
        delete this.oldid;
        this.article = this.article.articleFromTalkOrArticle();
        this.print = wikiLink;
        this.action = this.id.indexOf("edit") === 0 ? "edit" : "view";
        break;
      case "userTalk":
      case "talk":
        this.article = this.article.talkPage();
        delete this.oldid;
        this.print = wikiLink;
        this.action = "view";
        break;
      case "arin":
        this.print = arinLink;
        break;
      case "count":
        this.print = editCounterLink;
        break;
      case "editors":
        this.print = editorListLink;
        break;
      case "lastEdit":
        this.print = titledDiffLink;
        this.title = popupString("Show the last edit");
        this.from = "prev";
        this.to = "cur";
        break;
      case "oldEdit":
        this.print = titledDiffLink;
        this.title = `${popupString("Show the edit made to get revision")} ${this.oldid}`;
        this.from = "prev";
        this.to = this.oldid;
        break;
      case "editOld":
        this.print = wikiLink;
        this.action = "edit";
        break;
      case "undo":
        this.print = wikiLink;
        this.action = "edit&undo=";
        break;
      case "revert":
        this.print = wikiLink;
        this.action = "revert";
        break;
      case "diffCur":
        this.print = titledDiffLink;
        this.title = tprintf("Show changes since revision %s", [this.oldid]);
        this.from = this.oldid;
        this.to = "cur";
        break;
      case "editUserTalk":
      case "editTalk":
        delete this.oldid;
        this.article = this.article.talkPage();
        this.action = "edit";
        this.print = wikiLink;
        break;
      case "newUserTalk":
      case "newTalk":
        this.article = this.article.talkPage();
        this.action = "edit&section=new";
        this.print = wikiLink;
        break;
      case "lastContrib":
      case "sinceMe":
        this.print = magicHistoryLink;
        break;
      case "togglePreviews":
      case "disablePopups":
      case "purgePopups":
        if (this.id === "togglePreviews") {
          this.text = popupString(pg.option.simplePopups ? "enable previews" : "disable previews");
        }
        this.print = popupMenuLink;
        break;
      default:
        this.print = () => `Unknown navlink type: ${this.id}`;
    }
  }
};
//! src/Navigation_popups/modules/structures.ts
var MAINLINK_TITLE = "<b><<mainlink>></b>";
var EDIT_LINK = "<<edit|shortcut=e>>";
var EDIT_OLDID_LINKS = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${EDIT_LINK}}`;
var WATCH_LINKS = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
var REDIR_LAYOUT = ["popupRedir", ["popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"]];
var PREVIEW_LAYOUT = ["popupMiscTools", ["popupRedlink"], "popupPrePreviewSep", "popupPreview", "popupSecondPreview", "popupPreviewMore", "popupPostPreview", "popupFixDab"];
var REDIR_SPANS = ["popupRedir", "popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"];
pg.structures.original = {};
pg.structures.original.popupLayout = () => {
  return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupUserData", "popupData", "popupOtherLinks", ...REDIR_LAYOUT, ...PREVIEW_LAYOUT];
};
pg.structures.original.popupRedirSpans = () => {
  return REDIR_SPANS;
};
pg.structures.original.popupTitle = (x) => {
  log("defaultstructure.popupTitle");
  if (!getValueOf("popupNavLinks")) {
    return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
  }
  return null;
};
pg.structures.original.popupTopLinks = (x) => {
  log("defaultstructure.popupTopLinks");
  if (getValueOf("popupNavLinks")) {
    return navLinksModel(x.article, x.hint, x.params);
  }
  return null;
};
pg.structures.original.popupRedirTitle = pg.structures.original.popupTitle;
pg.structures.original.popupRedirTopLinks = pg.structures.original.popupTopLinks;
var copyStructure = (oldStructure, newStructure) => {
  pg.structures[newStructure] = {};
  for (const prop in pg.structures[oldStructure]) {
    if (!Object.hasOwn(pg.structures[oldStructure], prop)) {
      continue;
    }
    pg.structures[newStructure][prop] = pg.structures[oldStructure][prop];
  }
};
copyStructure("original", "nostalgia");
pg.structures.nostalgia.popupTopLinks = (x) => {
  let str = "";
  str += "<b><<mainlink|shortcut= >></b>";
  str += "if(user){<br><<contribs|shortcut=c>>";
  str += "if(wikimedia){*<<count|shortcut=#>>}";
  str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>}}";
  const historystr = "<<history|shortcut=h>>";
  str += `<br>if(talk){${EDIT_OLDID_LINKS}|<<new|shortcut=+>>*${historystr}*${WATCH_LINKS}*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{${// not a talk page
  EDIT_OLDID_LINKS}*${historystr}*${WATCH_LINKS}*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}`;
  str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>";
  str += "if(admin){<br>}else{*}<<move|shortcut=m>>";
  str += "if(admin){*<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>}";
  return navlinkStringToModel(str, x.article, x.params);
};
pg.structures.nostalgia.popupRedirTopLinks = pg.structures.nostalgia.popupTopLinks;
copyStructure("original", "fancy");
pg.structures.fancy.popupTitle = (x) => {
  return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
};
pg.structures.fancy.popupTopLinks = (x) => {
  const hist = "<<history|shortcut=h|hist>>|<<lastEdit|shortcut=/|last>>|<<editors|shortcut=E|eds>>";
  const move = "<<move|shortcut=m|move>>";
  return navlinkStringToModel(`if(talk){<<edit|shortcut=e>>|<<new|shortcut=+|+>>*${hist}*<<article|shortcut=a>>|<<editArticle|edit>>*${WATCH_LINKS}*${move}}else{<<edit|shortcut=e>>*${hist}*<<talk|shortcut=t|>>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>*${WATCH_LINKS}*${move}}<br>`, x.article, x.params);
};
pg.structures.fancy.popupOtherLinks = (x) => {
  const admin = "<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d|del>>";
  let user = "<<contribs|shortcut=c>>if(wikimedia){|<<count|shortcut=#|#>>}";
  user += `if(ipuser){|<<arin>>}else{*<<email|shortcut=E|${popupString("email")}>>}if(admin){*<<block|shortcut=b>>}`;
  const normal = "<<whatLinksHere|shortcut=l|links here>>*<<relatedChanges|shortcut=r|related>>";
  return navlinkStringToModel(`<br>if(user){${user}*}if(admin){${admin}if(user){<br>}else{*}}${normal}`, x.article, x.params);
};
pg.structures.fancy.popupRedirTitle = pg.structures.fancy.popupTitle;
pg.structures.fancy.popupRedirTopLinks = pg.structures.fancy.popupTopLinks;
pg.structures.fancy.popupRedirOtherLinks = pg.structures.fancy.popupOtherLinks;
copyStructure("fancy", "fancy2");
pg.structures.fancy2.popupTopLinks = // hack out the <br> at the end and put one at the beginning
(x) => {
  var _result$at;
  const fancyTopLinks = pg.structures.fancy.popupTopLinks;
  const nodes = fancyTopLinks(x);
  if (!nodes) {
    return null;
  }
  const result = [...nodes];
  if (((_result$at = result.at(-1)) === null || _result$at === void 0 ? void 0 : _result$at.type) === "break") {
    result.pop();
  }
  return [{
    type: "break"
  }, ...result];
};
pg.structures.fancy2.popupLayout = () => {
  return ["popupError", "popupImage", "popupTitle", "popupUserData", "popupData", "popupTopLinks", "popupOtherLinks", ...REDIR_LAYOUT, ...PREVIEW_LAYOUT];
};
copyStructure("original", "menus");
pg.structures.menus.popupLayout = () => {
  return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupOtherLinks", ...REDIR_LAYOUT, "popupUserData", "popupData", ...PREVIEW_LAYOUT];
};
pg.structures.menus.popupTopLinks = (x, shorter) => {
  const s = [];
  let hist = "<<history|shortcut=h>>";
  if (!shorter) {
    hist = `<menurow>${hist}|<<editors|shortcut=E>></menurow>`;
  }
  const lastedit = "<<lastEdit|shortcut=/|show last edit>>";
  const thank = "if(diff){<<thank|send thanks>>}";
  const jsHistory = "<<lastContrib|last set of edits>><<sinceMe|changes since mine>>";
  const linkshere = "<<whatLinksHere|shortcut=l|what links here>>";
  const related = "<<relatedChanges|shortcut=r|related changes>>";
  const search = "<menurow><<search|shortcut=s>></menurow>";
  const watch3 = "<menurow><<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>></menurow>";
  const protect = "<menurow><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>></menurow>";
  const del = "<menurow><<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>></menurow>";
  const move = "<<move|shortcut=m|move page>>";
  const editRow = "if(oldid){<menurow><<edit|shortcut=e>>|<<editOld|shortcut=e|this&nbsp;revision>></menurow><menurow><<revert|shortcut=v>>|<<undo>></menurow>}else{<<edit|shortcut=e>>}";
  const markPatrolled = "if(rcid){<<markpatrolled|mark patrolled>>}";
  const newTopic = "if(talk){<<new|shortcut=+|new topic>>}";
  const protectDelete = `if(admin){${protect}${del}}`;
  if (getValueOf("popupActionsMenu")) {
    s.push(`<<mainlink>>*${menuTitle("actions")}`);
  } else {
    s.push(`<<mainlink>>${menuTitle("actions")}`);
  }
  s.push("<menu>", editRow + markPatrolled + newTopic + hist + lastedit + thank);
  if (!shorter) {
    s.push(jsHistory);
  }
  s.push(move + linkshere + related);
  if (!shorter) {
    s.push("<<purge|shortcut=P>>", search);
  }
  if (!shorter) {
    s.push("<<view|shortcut=v>>");
  }
  s.push(`<hr>${watch3}${protectDelete}`, `<hr>if(talk){<<article|shortcut=a|view article>><<editArticle|edit article>>}else{<<talk|shortcut=t|talk page>><<editTalk|edit talk>><<newTalk|shortcut=+|new topic>>}</menu>`);
  const email = "<<email|shortcut=E|email user>>";
  const contribs = "if(wikimedia){<menurow>}<<contribs|shortcut=c|contributions>>if(wikimedia){</menurow>}if(admin){<menurow><<deletedContribs>></menurow>}";
  s.push(`if(user){*${menuTitle("user")}`, "<menu>", "<menurow><<userPage|shortcut=u|user&nbsp;page>>|<<userSpace|space>></menurow>", "<<userTalk|shortcut=t|user talk>><<editUserTalk|edit user talk>><<newUserTalk|shortcut=+|leave comment>>");
  if (shorter) {
    s.push(`if(ipuser){}else{${email}}`);
  } else {
    s.push(`if(ipuser){<<arin>>}else{${email}}`);
  }
  s.push(`<hr>${contribs}<<userlog|shortcut=L|user log>>`, "if(wikimedia){<<count|shortcut=#|edit counter>>}", "if(admin){<menurow><<unblock|unblockShort>>|<<block|shortcut=b|block user>></menurow>}", "<<blocklog|shortcut=B|block log>>", "</menu>}");
  if (getValueOf("popupSetupMenu") && !x.navpop.hasPopupMenu) {
    x.navpop.hasPopupMenu = true;
    s.push(`*${menuTitle("popupsMenu")}<menu>`, "<<togglePreviews|toggle previews>>", "<<purgePopups|reset>>", "<<disablePopups|disable>>", "</menu>");
  }
  return navlinkStringToModel(s.join(""), x.article, x.params);
};
var menuTitle = (s) => {
  return `<menutitle>${popupString(s)}</menutitle>`;
};
if (pg.structures.menus.popupTitle) {
  pg.structures.menus.popupRedirTitle = pg.structures.menus.popupTitle;
}
if (pg.structures.menus.popupTopLinks) {
  pg.structures.menus.popupRedirTopLinks = pg.structures.menus.popupTopLinks;
}
copyStructure("menus", "shortmenus");
var shortmenusTopLinks = (x) => {
  const menusTopLinks = pg.structures.menus.popupTopLinks;
  return menusTopLinks(x, true);
};
pg.structures.shortmenus.popupTopLinks = shortmenusTopLinks;
pg.structures.shortmenus.popupRedirTopLinks = shortmenusTopLinks;
pg.structures.lite = {};
pg.structures.lite.popupLayout = () => {
  return ["popupTitle", "popupPreview"];
};
pg.structures.lite.popupTitle = (x) => {
  log(`${x.article}: structures.lite.popupTitle`);
  return [{
    type: "text",
    text: x.article.toString(),
    bold: true
  }];
};
var getPgStructures = () => {
  return pg.structures;
};
//! src/Navigation_popups/modules/htmloutput.ts
pg.structures = getPgStructures();
var buildLayoutTree = (list, prefix = "") => {
  const nodes = [];
  for (const [index, element] of list.entries()) {
    const key = `${prefix}${index}`;
    if (typeof element === "string") {
      nodes.push({
        key,
        name: element
      });
      continue;
    }
    const children = buildLayoutTree(element, `${key}-`);
    const last = nodes.at(-1);
    if (last) {
      var _last$children;
      last.children = [...(_last$children = last.children) !== null && _last$children !== void 0 ? _last$children : [], ...children];
    } else {
      nodes.push({
        key: `${key}-group`,
        name: "popupGroup",
        children
      });
    }
  }
  return nodes;
};
var flattenLayout = (list, result = []) => {
  for (const element of list) {
    if (typeof element === "string") {
      result.push(element);
    } else {
      flattenLayout(element, result);
    }
  }
  return result;
};
var resolveStructure = () => {
  let structureName = getValueOf("popupStructure");
  let structure = pg.structures[structureName];
  if (!structure || typeof structure !== "object") {
    structureName = pg.optionDefault.popupStructure;
    structure = pg.structures[structureName];
    if (!structure || typeof structure !== "object") {
      structureName = "original";
      structure = pg.structures[structureName];
    }
    pg.option.popupStructure = structureName;
  }
  if (!structure || typeof structure !== "object") {
    return null;
  }
  return {
    name: structureName,
    structure
  };
};
var assignSection = (ui, span, nodes, redir) => {
  if (!nodes || nodes.length === 0) {
    return;
  }
  if (redir) {
    switch (span) {
      case "popupRedirTitle":
        ui.redir.title = nodes;
        break;
      case "popupRedirTopLinks":
        ui.redir.topLinks = nodes;
        break;
      case "popupRedirOtherLinks":
        ui.redir.otherLinks = nodes;
        break;
      default:
        break;
    }
    return;
  }
  switch (span) {
    case "popupTitle":
      ui.title = nodes;
      break;
    case "popupTopLinks":
      ui.topLinks = nodes;
      break;
    case "popupOtherLinks":
      ui.otherLinks = nodes;
      break;
    default:
      break;
  }
};
var fillPopupSections = (args) => {
  const redir = Boolean(args.redir && typeof args.redirTarget === "object");
  const {
    navpopup
  } = args;
  const ui = navpopup.ui;
  const a = navpopup.parentAnchor;
  let article;
  let hint;
  let oldid;
  let params = {};
  if (redir && args.redirTarget) {
    article = args.redirTarget;
  } else {
    article = new Title().fromAnchor(a);
    hint = a.originalTitle || article.hintValue();
    params = parseParams(a.href);
    oldid = getValueOf("popupHistoricalLinks") ? params.oldid : null;
  }
  const rcid = params.rcid;
  const resolved = resolveStructure();
  if (!resolved) {
    ui.error = `Unknown structure (this should never happen): ${String(pg.option.popupStructure)}`;
    return;
  }
  const {
    structure
  } = resolved;
  if (typeof structure.popupLayout !== "function") {
    ui.error = "Bad layout";
    return;
  }
  const layout = structure.popupLayout();
  pg.misc.layout = layout;
  pg.misc.redirSpans = typeof structure.popupRedirSpans === "function" ? structure.popupRedirSpans() : [];
  ui.layout = buildLayoutTree(layout);
  const redirSpans = pg.misc.redirSpans;
  if (redir) {
    ui.redirActive = true;
  }
  const x = {
    article,
    hint,
    oldid,
    rcid,
    navpop: navpopup,
    params
  };
  for (const span of flattenLayout(layout)) {
    const found = Boolean(redirSpans && redirSpans.includes(span));
    if (found && !redir || !found && redir) {
      continue;
    }
    const generator = structure[span];
    if (generator === void 0) {
      continue;
    }
    if (typeof generator !== "function") {
      errlog(`unknown thing with label ${span}`);
      continue;
    }
    if (span === "popupLayout" || span === "popupRedirSpans") {
      continue;
    }
    log(`running ${span}({
				article:${x.article}, hint:${x.hint}, oldid: ${x.oldid}})`);
    const nodes = generator(x);
    assignSection(ui, span, nodes, redir);
  }
};
//! src/Navigation_popups/modules/actions.ts
var popupsDisabled = false;
var tooltipContainers = /* @__PURE__ */ new Set();
var delegatedListeners = null;
var setupTooltips = (container, remove, force) => {
  log(`setupTooltips, container=${container}, remove=${remove}`);
  if (remove) {
    popupsDisabled = true;
    removeDelegatedTooltips();
    if (container) {
      container.querySelectorAll("a").forEach(removeTooltip);
      container.ranSetupTooltipsAlready = false;
    }
    return;
  }
  if (popupsDisabled) {
    return;
  }
  if (!container) {
    if (getValueOf("popupOnEditSelection") && document && document.editform && document.editform.wpTextbox1) {
      document.editform.wpTextbox1.onmouseup = doSelectionPopup;
    }
    container = defaultPopupsContainer();
  }
  if (!force && container.ranSetupTooltipsAlready) {
    return;
  }
  container.ranSetupTooltipsAlready = true;
  tooltipContainers.add(container);
  installDelegatedTooltips();
  pg.flag.finishedLoading = true;
};
var defaultPopupsContainer = () => {
  if (getValueOf("popupOnlyArticleLinks")) {
    return document.querySelector(".skin-vector-2022 .vector-body") || document.querySelector("#mw_content") || document.querySelector("#content") || document.querySelector("#article") || document;
  }
  return document;
};
var removeTooltip = (a) => {
  if (a.originalTitle && !a.title) {
    a.title = a.originalTitle;
  }
  a.hasPopup = false;
  a.popData = void 0;
};
var removeTitle = (a) => {
  a.originalTitle || (a.originalTitle = a.title);
  a.title = "";
};
var restoreTitle = (a) => {
  if (a.title || !a.originalTitle) {
    return;
  }
  a.title = a.originalTitle;
};
var registerHooks = (np) => {
  const popupMaxWidth = getValueOf("popupMaxWidth");
  if (typeof popupMaxWidth === "number") {
    const setMaxWidth = () => {
      np.mainDiv.style.maxWidth = `${popupMaxWidth}px`;
      np.maxWidth = popupMaxWidth;
    };
    np.addHook(setMaxWidth, "unhide", "before");
  }
  np.addHook(addPopupShortcuts, "unhide", "after");
  np.addHook(rmPopupShortcuts, "hide", "before");
};
var removeModifierKeyListener = (a) => {
  const listener = a === null || a === void 0 ? void 0 : a.modifierKeyListener;
  if (!listener) {
    return;
  }
  document.removeEventListener("keydown", listener, false);
  document.removeEventListener("keyup", listener, false);
};
var mouseOverWikiLink = function mouseOverWikiLink2(evt, popData) {
  const self = this;
  if (getValueOf("popupModifier")) {
    const action = getValueOf("popupModifierAction");
    const key = action === "disable" ? "keyup" : "keydown";
    self.modifierKeyListener = (event) => {
      mouseOverWikiLink22(self, event, popData);
    };
    document.addEventListener(key, self.modifierKeyListener, false);
  }
  return mouseOverWikiLink22(self, evt, popData);
};
var footnoteTarget = (a) => {
  const aTitle = Title.fromAnchor(a);
  const anch = aTitle.anchor;
  if (!/^(cite_note-|_note-|endnote)/.test(anch)) {
    return false;
  }
  const lTitle = Title.fromURL(location.href);
  if (lTitle.toString(true) !== aTitle.toString(true)) {
    return false;
  }
  let el = document.getElementById(`${anch}`);
  while (el && typeof el.nodeName === "string") {
    const nt = el.nodeName.toLowerCase();
    if (nt === "li") {
      return el;
    } else if (nt === "body") {
      return false;
    } else if (el.parentNode) {
      el = el.parentNode;
    } else {
      return false;
    }
  }
  return false;
};
var footnotePreview = (x, navpop) => {
  navpop.ui.prePreviewSep = false;
  navpop.ui.preview = [{
    kind: "html",
    htmlContent: x.innerHTML,
    hrBefore: true
  }];
};
var modifierPressed = (evt) => {
  const mod = getValueOf("popupModifier");
  if (!mod) {
    return false;
  }
  return Boolean(evt && evt[`${mod.toLowerCase()}Key`]);
};
var isCorrectModifier = (_a, evt) => {
  if (!getValueOf("popupModifier")) {
    return true;
  }
  const action = getValueOf("popupModifierAction");
  return action === "enable" && modifierPressed(evt) || action === "disable" && !modifierPressed(evt);
};
var mouseOverWikiLink22 = (a, evt, popData) => {
  var _pg$timer$checkPopupP;
  if (!isCorrectModifier(a, evt)) {
    return;
  }
  if (getValueOf("removeTitles")) {
    removeTitle(a);
  }
  if (a === pg.current.link && a.navpopup && a.navpopup.isVisible()) {
    return;
  }
  pg.current.link = a;
  if (getValueOf("simplePopups") && !pg.option.popupStructure) {
    setDefault("popupStructure", "original");
  }
  const article = new Title().fromAnchor(a);
  pg.current.article = article;
  if (!a.navpopup) {
    var _popData$owner, _a$popData;
    a.navpopup = newNavpopup(a, article, (_popData$owner = popData === null || popData === void 0 ? void 0 : popData.owner) !== null && _popData$owner !== void 0 ? _popData$owner : (_a$popData = a.popData) === null || _a$popData === void 0 ? void 0 : _a$popData.owner);
    pg.current.linksHash[a.href] = a.navpopup;
    pg.current.links.push(a);
  }
  if (a.navpopup.pending === null || a.navpopup.pending !== 0) {
    simplePopupContent(a, article);
  }
  a.navpopup.showSoonIfStable(a.navpopup.delay);
  clearInterval((_pg$timer$checkPopupP = pg.timer.checkPopupPosition) !== null && _pg$timer$checkPopupP !== void 0 ? _pg$timer$checkPopupP : void 0);
  pg.timer.checkPopupPosition = setInterval(checkPopupPosition, 600);
  if (getValueOf("simplePopups") && getValueOf("popupPreviewButton") && !a.simpleNoMore) {
    const navpop = a.navpopup;
    navpop.ui.previewButton = {
      label: popupString("show preview"),
      action: () => {
        a.simpleNoMore = true;
        navpop.ui.previewButton = null;
        nonsimplePopupContent(a, article);
      }
    };
  }
  if (a.navpopup.pending !== 0) {
    nonsimplePopupContent(a, article);
  }
};
var simplePopupContent = (a, article) => {
  const navpopup = a.navpopup;
  navpopup.hasPopupMenu = false;
  resetPopupState(navpopup.ui);
  fillPopupSections({
    navpopup
  });
  if (getValueOf("popupDraggable")) {
    let dragHandle = getValueOf("popupDragHandle") || null;
    if (dragHandle && dragHandle !== "all") {
      dragHandle += navpopup.idNumber;
    }
    setTimeout(() => {
      navpopup.makeDraggable(dragHandle !== null && dragHandle !== void 0 ? dragHandle : void 0);
    }, 150);
  }
  if (getValueOf("popupRedlinkRemoval") && a.className === "new") {
    const link = popupRedlinkModel(article);
    navpopup.ui.redlink = link ? [{
      type: "break"
    }, {
      type: "link",
      link
    }] : null;
  }
};
var debugData = (navpopup) => {
  if (getValueOf("popupDebugging") && navpopup.idNumber) {
    navpopup.ui.debug = `idNumber=${navpopup.idNumber}, pending=${navpopup.pending}`;
  }
};
var newNavpopup = (a, article, parent) => {
  var _pg$idNumber;
  const navpopup = new Navpopup();
  navpopup.fuzz = 5;
  navpopup.delay = getValueOf("popupDelay") * 1e3;
  pg.idNumber = ((_pg$idNumber = pg.idNumber) !== null && _pg$idNumber !== void 0 ? _pg$idNumber : 0) + 1;
  navpopup.idNumber = pg.idNumber;
  registerPopupState(navpopup.idNumber, navpopup.ui);
  navpopup.parentAnchor = a;
  if (parent) {
    navpopup.parentPopup = parent;
  }
  navpopup.article = article;
  registerHooks(navpopup);
  return navpopup;
};
var shouldShowNonSimple = (a) => {
  return !getValueOf("simplePopups") || a.simpleNoMore;
};
var shouldShow = (a, option) => {
  if (shouldShowNonSimple(a)) {
    return getValueOf(option);
  }
  return window[option] !== void 0;
};
var nonsimplePopupContent = (a, article) => {
  let diff;
  let history;
  const params = parseParams(a.href);
  const oldid = params.oldid === void 0 ? null : params.oldid;
  if (shouldShow(a, "popupPreviewDiffs")) {
    ({
      diff
    } = params);
  }
  if (shouldShow(a, "popupPreviewHistory")) {
    history = params.action === "history";
  }
  a.navpopup.pending = 0;
  const referenceElement = footnoteTarget(a);
  if (referenceElement) {
    footnotePreview(referenceElement, a.navpopup);
  } else if (diff) {
    loadDiff(article, oldid, diff, a.navpopup);
  } else if (history) {
    loadAPIPreview("history", article, a.navpopup);
  } else if (shouldShowNonSimple(a) && pg.re.contribs.test(a.href)) {
    loadAPIPreview("contribs", article, a.navpopup);
  } else if (shouldShowNonSimple(a) && pg.re.backlinks.test(a.href)) {
    loadAPIPreview("backlinks", article, a.navpopup);
  } else if (
    // FIXME should be able to get all preview combinations with options
    article.namespaceId() === pg.nsImageId && (shouldShow(a, "imagePopupsForImages") || !anchorContainsImage(a))
  ) {
    loadAPIPreview("imagepagepreview", article, a.navpopup);
    loadImage(article, a.navpopup);
  } else {
    if (article.namespaceId() === pg.nsCategoryId && shouldShow(a, "popupCategoryMembers")) {
      loadAPIPreview("category", article, a.navpopup);
    } else if ((article.namespaceId() === pg.nsUserId || article.namespaceId() === pg.nsUsertalkId) && shouldShow(a, "popupUserInfo")) {
      loadAPIPreview("userinfo", article, a.navpopup);
    }
    if (shouldShowNonSimple(a)) {
      startArticlePreview(article, oldid, a.navpopup);
    }
  }
};
var pendingNavpopTask = (navpop) => {
  var _navpop$pending;
  if (navpop && navpop.pending === null) {
    navpop.pending = 0;
  }
  navpop.pending = ((_navpop$pending = navpop.pending) !== null && _navpop$pending !== void 0 ? _navpop$pending : 0) + 1;
  debugData(navpop);
};
var completedNavpopTask = (navpop) => {
  if (navpop && navpop.pending) {
    --navpop.pending;
  }
  debugData(navpop);
};
var startArticlePreview = (article, oldid, navpop) => {
  navpop.redir = 0;
  loadPreview(article, oldid, navpop);
};
var loadPreview = (article, oldid, navpop) => {
  if (!navpop.redir) {
    navpop.originalArticle = article;
  }
  article.oldid = oldid;
  loadAPIPreview("revision", article, navpop);
};
var loadPreviewFromRedir = (redirMatch, navpop) => {
  const target = new Title().fromWikiText(redirMatch[2]);
  if (navpop.article.anchor) {
    target.anchor = navpop.article.anchor;
  }
  navpop.redir++;
  navpop.redirTarget = target;
  navpop.ui.redirActive = true;
  navpop.ui.redir.warn = redirLink(redirMatch[2], navpop.article);
  navpop.article = target;
  fillPopupSections({
    redir: true,
    redirTarget: target,
    navpopup: navpop
  });
  return loadPreview(target, null, navpop);
};
var isApiResponseJSON = (data) => {
  const trimmed = data === null || data === void 0 ? void 0 : data.trim();
  if (!trimmed || !trimmed.startsWith("{")) {
    return false;
  }
  try {
    const parsed = JSON.parse(trimmed);
    return "batchcomplete" in parsed || "warnings" in parsed;
  } catch {
    return false;
  }
};
var insertPreview = (download) => {
  if (!download.owner) {
    return;
  }
  if (isApiResponseJSON(download.data)) {
    errlog("Refusing to render a raw API response as the preview");
    download.owner.ui.preview = [{
      kind: "text",
      text: popupString("Revision preview failed :(")
    }];
    return;
  }
  const redirMatch = pg.re.redirect.exec(download.data);
  if (download.owner.redir === 0 && redirMatch) {
    loadPreviewFromRedir(redirMatch, download.owner);
    return;
  }
  if (download.owner.visible || !getValueOf("popupLazyPreviews")) {
    insertPreviewNow(download);
  } else {
    const id = download.owner.redir ? "PREVIEW_REDIR_HOOK" : "PREVIEW_HOOK";
    download.owner.addHook(() => {
      insertPreviewNow(download);
      return true;
    }, "unhide", "after", id);
  }
};
var insertPreviewNow = (download) => {
  var _download$data;
  if (!download.owner) {
    return;
  }
  const wikiText = (_download$data = download.data) !== null && _download$data !== void 0 ? _download$data : "";
  const navpop = download.owner;
  const art = navpop.redirTarget || navpop.originalArticle;
  makeFixDabs(wikiText, navpop);
  if (getValueOf("popupSummaryData")) {
    navpop.ui.htmlData = getPageInfo(wikiText, download);
  }
  let imagePage = "";
  imagePage = art.namespaceId() === pg.nsImageId ? art.toString() : getValidImageFromWikiText(wikiText);
  if (imagePage) {
    loadImage(Title.fromWikiText(imagePage), navpop);
  }
  if (getValueOf("popupPreviews")) {
    insertArticlePreview(download, art, navpop);
  }
};
var insertArticlePreview = (download, art, navpop) => {
  if (download && typeof download.data === "string") {
    const data = download.data;
    if (art.namespaceId() === pg.nsTemplateId && getValueOf("popupPreviewRawTemplates")) {
      const htmlContent = `<span class="popup-template-source">${entify(data).split("\n").join("<br>")}</span>`;
      navpop.ui.preview = [{
        kind: "html",
        htmlContent,
        hrBefore: true
      }];
    } else {
      void withLazy(({
        prepPreviewmaker
      }) => {
        prepPreviewmaker(data, art, navpop).showPreview();
      });
    }
  }
};
var killPopup = function killPopup2() {
  removeModifierKeyListener(this);
  if (getValueOf("popupShortcutKeys")) {
    rmPopupShortcuts();
  }
  if (!pg) {
    return;
  }
  if (pg.current.link && pg.current.link.navpopup) {
    pg.current.link.navpopup.banish();
  }
  pg.current.link = null;
  abortAllDownloads();
  if (pg.timer.checkPopupPosition) {
    clearInterval(pg.timer.checkPopupPosition);
    pg.timer.checkPopupPosition = null;
  }
  return true;
};
var NAVIGATION_LINK_SELECTOR = [".catlinks", ".mw-changeslist", ".mw-editsection", ".mw-indicators", ".mw-jump-link", ".mw-portlet", ".mw-thanks", ".mw-userlink", ".mw-usertoollinks", ".printfooter"].join(", ");
var selectDelegatedAnchor = (event) => {
  const {
    target
  } = event;
  if (!(target instanceof Element)) {
    return null;
  }
  const anchor = target.closest("a");
  if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) {
    return null;
  }
  if (anchor.getAttribute("nopopup") || anchor.getAttribute("data-nopopup")) {
    return null;
  }
  if (anchor.closest(NAVIGATION_LINK_SELECTOR)) {
    return null;
  }
  if (!getValueOf("popupTocLinks") && anchor.closest("#toc")) {
    return null;
  }
  if (!isPopupLink(anchor)) {
    return null;
  }
  const popupElement = anchor.closest(".navpopup");
  if (!popupElement) {
    let isWithinContainer = false;
    for (const container of tooltipContainers) {
      if (container.contains(anchor)) {
        isWithinContainer = true;
        break;
      }
    }
    if (!isWithinContainer) {
      return null;
    }
  }
  const owner = popupElement === null || popupElement === void 0 ? void 0 : popupElement.navpopup;
  return owner ? {
    anchor,
    popData: {
      owner
    }
  } : {
    anchor
  };
};
var installDelegatedTooltips = () => {
  if (delegatedListeners || popupsDisabled) {
    return;
  }
  const container = document.body;
  if (!container) {
    return;
  }
  const mouseover = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected) {
      mouseOverWikiLink.call(selected.anchor, event, selected.popData);
    }
  };
  const mouseout = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected) {
      mouseOutWikiLink.call(selected.anchor);
    }
  };
  const mousedown = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected) {
      killPopup.call(selected.anchor);
    }
  };
  container.addEventListener("mouseover", mouseover);
  container.addEventListener("mouseout", mouseout);
  container.addEventListener("mousedown", mousedown);
  delegatedListeners = {
    container,
    mouseover,
    mouseout,
    mousedown
  };
};
var removeDelegatedTooltips = () => {
  if (!delegatedListeners) {
    return;
  }
  const {
    container,
    mouseover,
    mouseout,
    mousedown
  } = delegatedListeners;
  container.removeEventListener("mouseover", mouseover);
  container.removeEventListener("mouseout", mouseout);
  container.removeEventListener("mousedown", mousedown);
  delegatedListeners = null;
};
//! src/Navigation_popups/modules/mouseout.ts
var fuzzyCursorOffMenus = (_x, _y, _fuzz, parent) => {
  if (!parent) {
    return null;
  }
  const menus = parent.querySelectorAll(".popup-menu");
  for (const menu of menus) {
    if (menu.offsetWidth > 0) {
      return false;
    }
  }
  return true;
};
var checkPopupPosition = () => {
  if (pg.current.link && pg.current.link.navpopup) {
    pg.current.link.navpopup.limitHorizontalPosition();
  }
};
var mouseOutWikiLink = function mouseOutWikiLink2() {
  const self = this;
  removeModifierKeyListener(self);
  if (self.navpopup === null || self.navpopup === void 0) {
    return;
  }
  if (!self.navpopup.isVisible()) {
    self.navpopup.banish();
    return;
  }
  restoreTitle(self);
  Navpopup.tracker.addHook(posCheckerHook(self.navpopup));
};
var posCheckerHook = (navpop) => {
  return () => {
    if (!navpop.isVisible()) {
      return true;
    }
    if (Navpopup.tracker.dirty) {
      return false;
    }
    const {
      x
    } = Navpopup.tracker;
    const {
      y
    } = Navpopup.tracker;
    const mouseOverNavpop = navpop.isWithin(x, y, navpop.fuzz) || !fuzzyCursorOffMenus(x, y, navpop.fuzz, navpop.mainDiv);
    let t = getValueOf("popupHideDelay");
    if (t) {
      t *= 1e3;
    }
    if (!t) {
      if (!mouseOverNavpop) {
        if (navpop.parentAnchor) {
          restoreTitle(navpop.parentAnchor);
        }
        navpop.banish();
        return true;
      }
      return false;
    }
    const d = Date.now();
    if (!navpop.mouseLeavingTime) {
      navpop.mouseLeavingTime = d;
      return false;
    }
    if (mouseOverNavpop) {
      navpop.mouseLeavingTime = null;
      return false;
    }
    if (d - navpop.mouseLeavingTime > t) {
      navpop.mouseLeavingTime = null;
      navpop.banish();
      return true;
    }
    return false;
  };
};
var runStopPopupTimer = (navpop) => {
  if (!navpop.stopPopupTimer) {
    navpop.stopPopupTimer = setInterval(posCheckerHook(navpop), 500);
    navpop.addHook(() => {
      clearInterval(navpop.stopPopupTimer);
    }, "hide", "before");
  }
};
//! src/Navigation_popups/modules/run.ts
var popups = () => {
  if (window.pg && !(window.pg instanceof HTMLElement)) {
    return;
  }
  window.pg = pg;
  const start = () => {
    setupPopups(() => {
      if (mw.util.getParamValue("autoimpl") === popupString("autoedit_version")) {
        autoEdit();
      }
    });
  };
  if (document.readyState === "complete") {
    start();
  } else {
    $(window).on("load", start);
  }
  (() => {
    let once = true;
    const dynamicContentHandler = ($content) => {
      if ($content.attr("id") === "mw-content-text" && once) {
        once = false;
        return;
      }
      const registerHooksForVisibleNavpops = () => {
        for (let i = 0; pg.current.links && i < pg.current.links.length; i++) {
          const navpop = pg.current.links[i].navpopup;
          if (!navpop || !navpop.isVisible()) {
            continue;
          }
          Navpopup.tracker.addHook(posCheckerHook(navpop));
        }
      };
      const doIt = () => {
        registerHooksForVisibleNavpops();
        $content.each((_index, element) => {
          element.ranSetupTooltipsAlready = false;
          setupTooltips(element);
        });
      };
      setupPopups(doIt);
    };
    mw.hook("wikipage.content").add(dynamicContentHandler);
    mw.hook("ext.echo.overlay.beforeShowingOverlay").add(($overlay) => {
      dynamicContentHandler($overlay.find(".mw-echo-state"));
    });
  })();
};
//! src/Navigation_popups/modules/revisionContent.ts
var mainSlotOf = (revision) => {
  var _revision$slots;
  return revision === null || revision === void 0 || (_revision$slots = revision.slots) === null || _revision$slots === void 0 ? void 0 : _revision$slots["main"];
};
var getRevisionContent = (revision) => {
  var _mainSlotOf$content, _mainSlotOf;
  const content = (_mainSlotOf$content = (_mainSlotOf = mainSlotOf(revision)) === null || _mainSlotOf === void 0 ? void 0 : _mainSlotOf.content) !== null && _mainSlotOf$content !== void 0 ? _mainSlotOf$content : revision === null || revision === void 0 ? void 0 : revision.content;
  return typeof content === "string" ? content : null;
};
var getRevisionContentModel = (revision) => {
  var _mainSlotOf$contentmo, _mainSlotOf2;
  const contentmodel = (_mainSlotOf$contentmo = (_mainSlotOf2 = mainSlotOf(revision)) === null || _mainSlotOf2 === void 0 ? void 0 : _mainSlotOf2.contentmodel) !== null && _mainSlotOf$contentmo !== void 0 ? _mainSlotOf$contentmo : revision === null || revision === void 0 ? void 0 : revision.contentmodel;
  return typeof contentmodel === "string" ? contentmodel : null;
};
//! src/Navigation_popups/modules/runtime.ts
var runtime = {
  pg,
  Title,
  anyChild,
  autoClickToken,
  entify,
  getJsObj,
  isRegExp,
  isString,
  joinPath,
  literalizeRegex,
  simplePrintf,
  getValueOf,
  popupString,
  tprintf,
  completedNavpopTask,
  insertPreview,
  mouseOverWikiLink2: mouseOverWikiLink22,
  newNavpopup,
  pendingNavpopTask,
  setupTooltips,
  generalLink,
  getMwApi,
  getPageWithCaching,
  getPageInfo,
  getPopupStateById,
  getRevisionContent,
  getRevisionContentModel,
  startDownload,
  runStopPopupTimer,
  PopupPreview: PopupPreview_default2
};
//! src/Navigation_popups/Navigation_popups.ts
$(popups);

})();

/* </nowiki> */

