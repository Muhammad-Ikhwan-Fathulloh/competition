import { a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, ref, withAsyncContext, computed, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderComponent, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const scope = ref("");
    const q = ref("");
    const sort = ref("deadline");
    const { data, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/lomba",
      {
        query: computed(() => ({ scope: scope.value || void 0, q: q.value || void 0, sort: sort.value })),
        watch: [scope, q, sort],
        default: () => ({ count: 0, items: [] })
      },
      "$Bqq8nHnG3e"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    function fmtDate(iso, raw) {
      if (!iso) return raw || "Tanggal belum diketahui";
      return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Semua lomba</h1><div class="toolbar"><input${ssrRenderAttr("value", unref(q))} type="search" placeholder="Cari judul, sumber, tema, atau lokasi"><select><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(scope)) ? ssrLooseContain(unref(scope), "") : ssrLooseEqual(unref(scope), "")) ? " selected" : ""}>Nasional &amp; internasional</option><option value="nasional"${ssrIncludeBooleanAttr(Array.isArray(unref(scope)) ? ssrLooseContain(unref(scope), "nasional") : ssrLooseEqual(unref(scope), "nasional")) ? " selected" : ""}>Nasional</option><option value="internasional"${ssrIncludeBooleanAttr(Array.isArray(unref(scope)) ? ssrLooseContain(unref(scope), "internasional") : ssrLooseEqual(unref(scope), "internasional")) ? " selected" : ""}>Internasional</option></select><select><option value="deadline"${ssrIncludeBooleanAttr(Array.isArray(unref(sort)) ? ssrLooseContain(unref(sort), "deadline") : ssrLooseEqual(unref(sort), "deadline")) ? " selected" : ""}>Deadline terdekat</option><option value="terbaru"${ssrIncludeBooleanAttr(Array.isArray(unref(sort)) ? ssrLooseContain(unref(sort), "terbaru") : ssrLooseEqual(unref(sort), "terbaru")) ? " selected" : ""}>Baru diambil</option></select></div>`);
      if (unref(pending)) {
        _push(`<p class="empty">Memuat\u2026</p>`);
      } else if (unref(data).count === 0) {
        _push(`<p class="empty">Belum ada lomba yang cocok.</p>`);
      } else {
        _push(`<div class="grid"><!--[-->`);
        ssrRenderList(unref(data).items, (l) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: l.id,
            to: `/lomba/${l.id}`,
            class: "card"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="${ssrRenderClass([l.scope, "tag"])}"${_scopeId}>${ssrInterpolate(l.scope)}</span><h2${_scopeId}>${ssrInterpolate(l.judul)}</h2><div class="meta"${_scopeId}><span class="deadline"${_scopeId}>${ssrInterpolate(fmtDate(l.deadlineAt, l.deadline))}</span>`);
                if (l.hadiah) {
                  _push2(`<span${_scopeId}>Hadiah: ${ssrInterpolate(l.hadiah)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (l.lokasi) {
                  _push2(`<span${_scopeId}>${ssrInterpolate(l.lokasi)}</span>`);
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
                    createVNode("span", { class: "deadline" }, toDisplayString(fmtDate(l.deadlineAt, l.deadline)), 1),
                    l.hadiah ? (openBlock(), createBlock("span", { key: 0 }, "Hadiah: " + toDisplayString(l.hadiah), 1)) : createCommentVNode("", true),
                    l.lokasi ? (openBlock(), createBlock("span", { key: 1 }, toDisplayString(l.lokasi), 1)) : createCommentVNode("", true),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pages-CFHRB6cv.mjs.map
