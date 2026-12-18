import { a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, withAsyncContext, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { u as useFetch } from './fetch-gZpOex2o.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "terdekat",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/lomba/terdekat",
      {
        query: { limit: 10 },
        default: () => ({ count: 0, items: [] })
      },
      "$PACm80ciOq"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    function fmtDate(iso) {
      if (!iso) return "";
      return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Lomba terdekat</h1><p class="meta">Lomba yang deadline-nya paling dekat dan belum lewat.</p>`);
      if (unref(pending)) {
        _push(`<p class="empty">Memuat\u2026</p>`);
      } else if (unref(data).count === 0) {
        _push(`<p class="empty">Belum ada lomba dengan deadline yang diketahui.</p>`);
      } else {
        _push(`<div class="grid" style="margin-top:14px;"><!--[-->`);
        ssrRenderList(unref(data).items, (l) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: l.id,
            to: `/lomba/${l.id}`,
            class: "card"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="${ssrRenderClass([l.scope, "tag"])}"${_scopeId}>${ssrInterpolate(l.scope)}</span><h2${_scopeId}>${ssrInterpolate(l.judul)}</h2><div class="meta"${_scopeId}><span class="deadline"${_scopeId}>Deadline ${ssrInterpolate(fmtDate(l.deadlineAt))}</span>`);
                if (l.hadiah) {
                  _push2(`<span${_scopeId}>Hadiah: ${ssrInterpolate(l.hadiah)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<span${_scopeId}>${ssrInterpolate(l.sumber)}</span></div>`);
              } else {
                return [
                  createVNode("span", {
                    class: ["tag", l.scope]
                  }, toDisplayString(l.scope), 3),
                  createVNode("h2", null, toDisplayString(l.judul), 1),
                  createVNode("div", { class: "meta" }, [
                    createVNode("span", { class: "deadline" }, "Deadline " + toDisplayString(fmtDate(l.deadlineAt)), 1),
                    l.hadiah ? (openBlock(), createBlock("span", { key: 0 }, "Hadiah: " + toDisplayString(l.hadiah), 1)) : createCommentVNode("", true),
                    createVNode("span", null, toDisplayString(l.sumber), 1)
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/terdekat.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=terdekat-4mfGFlqr.mjs.map
