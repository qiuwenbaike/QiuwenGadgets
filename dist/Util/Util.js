/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/Util}
 * @author 安忆 <i@anyi.in>
 * @license GPL-3.0-or-later {@link https://www.qiuwenbaike.cn/wiki/H:GPL-3.0}
 */

/**
 * Copyright (C)  安忆
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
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

// dist/Util/Util.js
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
//! src/Util/Util.ts
var Util_exports = {};
__export(Util_exports, {
  MwUri: () => MwUri,
  addEventListenerWithRemover: () => addEventListenerWithRemover,
  changeOpacityWhenMouseEnterOrLeave: () => changeOpacityWhenMouseEnterOrLeave,
  checkA11yConfirmKey: () => checkA11yConfirmKey,
  checkDependencies: () => checkDependencies,
  delay: () => delay,
  generateArray: () => generateArray,
  getBody: () => getBody,
  getHeadingEditSection: () => getHeadingEditSection,
  getHeadingId: () => getHeadingId,
  getLegacyParserParams: () => getLegacyParserParams,
  getNearestPrecedingHeading: () => getNearestPrecedingHeading,
  initMwApi: () => initMwApi,
  scrollTop: () => scrollTop,
  uniqueArray: () => uniqueArray,
  unwrapSections: () => unwrapSections,
  userIsInGroup: () => userIsInGroup
});
module.exports = __toCommonJS(Util_exports);
//! src/Util/modules/addEventListenerWithRemover.ts
var addEventListenerWithRemover = ({
  target,
  type,
  listener,
  options = {}
}) => {
  target.addEventListener(type, listener, options);
  return {
    remove: () => {
      target.removeEventListener(type, listener, options);
    }
  };
};
//! src/Util/modules/changeOpacityWhenMouseEnterOrLeave.ts
var changeOpacityWhenMouseEnterOrLeave = (event, opacity = 0.7) => {
  event.currentTarget.style.opacity = event.type === "mouseenter" ? "1" : opacity.toString();
};
//! src/Util/modules/checkA11yConfirmKey.ts
var checkA11yConfirmKey = (event) => {
  if (["click", "keydown"].includes(event.type)) {
    if (event.type === "keydown") {
      return ["Enter", " "].includes(event.key);
    }
    return true;
  }
  return false;
};
//! src/Util/modules/generateArray.ts
function generateArray(...args) {
  return args.flatMap((arg) => {
    if (Array.isArray(arg)) {
      return arg;
    }
    if (arg instanceof NodeList) {
      return [...arg];
    }
    return [arg];
  });
}
//! src/Util/modules/initMwApi.ts
function initMwApi(userAgent, apiUri) {
  void mw.loader.using("mediawiki.api");
  const apiOptions = {
    ajax: {
      headers: {
        "Api-User-Agent": userAgent ? `Qiuwen/1.1 (${userAgent})` : "Qiuwen/1.1"
      }
    }
  };
  if (apiUri) {
    return new mw.ForeignApi(apiUri, apiOptions);
  }
  return new mw.Api(apiOptions);
}
//! src/Util/modules/uniqueArray.ts
var uniqueArray = function uniqueArray2(args) {
  /**!
   * SPDX-License-Identifier: CC-BY-SA-4.0
   *
   * @source {@link https://stackoverflow.com/questions/9229645/remove-duplicate-values-from-js-array/922982}
   * @license CC-BY-SA-4.0
   */
  const result = [];
  for (const item of args) {
    if (!result.includes(item)) {
      result[result.length] = item;
    }
  }
  return result;
};
//! src/Util/modules/checkDependencies.ts
async function checkDependencies(gadgetNames, option) {
  const api = initMwApi("Util-CheckDependencies");
  const gadgets = uniqueArray(generateArray(gadgetNames));
  option || (option = 1);
  for (const gadget of gadgets) {
    if (option === "0" && mw.user.options.get(`gadget-${gadget}`) === "1" || option === "1" && mw.user.options.get(`gadget-${gadget}`) === "0") {
      await api.postWithEditToken({
        action: "options",
        change: `gadget-${gadget}=${option}`
      });
      await mw.loader.using(`ext.gadget.${gadget}`);
    }
  }
}
//! src/Util/modules/delay.ts
var delay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};
//! src/Util/modules/getBody.ts
var getBody = () => {
  return $.ready.then(() => {
    const $body = $("body");
    return $body;
  });
};
//! src/Util/modules/sectionHeading.ts
var HEADINGS = "h1, h2, h3, h4, h5, h6";
var getHeadingId = (heading) => {
  var _heading$querySelecto;
  return heading.id || ((_heading$querySelecto = heading.querySelector(".mw-headline")) === null || _heading$querySelecto === void 0 ? void 0 : _heading$querySelecto.id) || "";
};
var getHeadingEditSection = (heading) => {
  var _heading$closest, _wrapper$querySelecto;
  const own = heading.querySelector(".mw-editsection");
  if (own) {
    return own;
  }
  const wrapper = (_heading$closest = heading.closest(".mw-heading")) !== null && _heading$closest !== void 0 ? _heading$closest : heading.parentElement;
  return (_wrapper$querySelecto = wrapper === null || wrapper === void 0 ? void 0 : wrapper.querySelector(":scope > .mw-editsection")) !== null && _wrapper$querySelecto !== void 0 ? _wrapper$querySelecto : null;
};
var getNearestPrecedingHeading = (element) => {
  for (let current = element; current && current !== document.body; current = current.parentElement) {
    let sibling = current.previousElementSibling;
    while (sibling) {
      var _at;
      if (sibling.matches(HEADINGS)) {
        return sibling;
      }
      const nested = (_at = [...sibling.querySelectorAll(HEADINGS)].at(-1)) !== null && _at !== void 0 ? _at : null;
      if (nested) {
        return nested;
      }
      sibling = sibling.previousElementSibling;
    }
  }
  return null;
};
//! src/Util/modules/actionParse.ts
var getLegacyParserParams = () => {
  var _match$, _match$2;
  const version = mw.config.get("wgVersion");
  const match = /^(\d+)\.(\d+)/.exec(version);
  if (!match) {
    return {};
  }
  const major = Number((_match$ = match[1]) !== null && _match$ !== void 0 ? _match$ : 0);
  const minor = Number((_match$2 = match[2]) !== null && _match$2 !== void 0 ? _match$2 : 0);
  return major > 1 || major === 1 && minor >= 45 ? {
    parser: "legacy"
  } : {};
};
//! src/Util/modules/mwUri.ts
var MwUri = class extends URL {
  constructor(url, base = location.origin) {
    super(url, base);
  }
  extend(object) {
    for (const [key, value] of Object.entries(object)) {
      this.searchParams.set(key, value);
    }
    return this;
  }
  getRelativePath() {
    return this.pathname + this.search + this.hash;
  }
};
//! src/Util/modules/scrollTop.ts
var scrollTop = (targetHeight, effectsOptionsOrDuration = {}) => {
  const options = typeof effectsOptionsOrDuration === "number" || typeof effectsOptionsOrDuration === "string" ? {
    duration: effectsOptionsOrDuration,
    easing: "linear"
  } : {
    duration: "slow",
    easing: "linear",
    ...effectsOptionsOrDuration
  };
  $(document).find("html, body").animate({
    scrollTop: targetHeight
  }, options);
};
//! src/Util/modules/userIsInGroup.ts
var userIsInGroup = (groups) => {
  const {
    wgUserGroups,
    wgGlobalGroups
  } = mw.config.get();
  return [...wgUserGroups || [], ...wgGlobalGroups || []].some((element) => {
    return generateArray(groups).includes(element);
  });
};
//! src/Util/modules/unwrapSections.ts
var unwrapSections = (root) => {
  for (const section of root.querySelectorAll("section")) {
    section.replaceWith(...section.childNodes);
  }
};

})();

/* </nowiki> */

