import { u as useRoute, c as createError, a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, withAsyncContext, computed, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { u as useFetch } from './fetch-gZpOex2o.mjs';
import { u as useHead } from './v3-C0hf00Cj.mjs';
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
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { data: l, error } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      `/api/lomba/${route.params.id}`,
      "$-lolqvxBuO"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    if (error.value) {
      throw createError({ statusCode: 404, statusMessage: "Lomba tidak ditemukan", fatal: true });
    }
    useHead({ title: computed(() => {
      var _a, _b;
      return `${(_b = (_a = l.value) == null ? void 0 : _a.judul) != null ? _b : "Lomba"} \xB7 competition`;
    }) });
    function fmtDate(iso, raw) {
      if (!iso) return raw || "Belum diketahui";
      return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(l)) {
        _push(`<div${ssrRenderAttrs(_attrs)}>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u2190 Kembali ke daftar`);
            } else {
              return [
                createTextVNode("\u2190 Kembali ke daftar")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<article class="detail"><span class="${ssrRenderClass([unref(l).scope, "tag"])}">${ssrInterpolate(unref(l).scope)}</span><h1 style="margin-top:10px;">${ssrInterpolate(unref(l).judul)}</h1><dl><dt>Deadline</dt><dd>${ssrInterpolate(fmtDate(unref(l).deadlineAt, unref(l).deadline))}</dd>`);
        if (unref(l).hadiah) {
          _push(`<dt>Hadiah</dt>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(l).hadiah) {
          _push(`<dd>${ssrInterpolate(unref(l).hadiah)}</dd>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(l).lokasi) {
          _push(`<dt>Lokasi</dt>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(l).lokasi) {
          _push(`<dd>${ssrInterpolate(unref(l).lokasi)}</dd>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(l).tema) {
          _push(`<dt>Tema</dt>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(l).tema) {
          _push(`<dd>${ssrInterpolate(unref(l).tema)}</dd>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<dt>Sumber</dt><dd>${ssrInterpolate(unref(l).sumber)}</dd></dl>`);
        if (unref(l).url) {
          _push(`<a${ssrRenderAttr("href", unref(l).url)} target="_blank" rel="noopener noreferrer" class="btn">Buka halaman resmi</a>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</article></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/lomba/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-B-eiD-m7.mjs.map
