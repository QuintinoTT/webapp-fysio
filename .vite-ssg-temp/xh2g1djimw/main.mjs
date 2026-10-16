import { createHead } from "@unhead/vue/server";
import { computed, createSSRApp, createTextVNode, createVNode, defineComponent, mergeProps, onMounted, ref, resolveComponent, toDisplayString, unref, useSSRContext, watch, withCtx } from "vue";
import { createMemoryHistory, createRouter, useRoute } from "vue-router";
import { createI18n, useI18n } from "vue-i18n";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { useHead } from "@unhead/vue";
import emailjs from "@emailjs/browser";
import DOMPurify from "dompurify";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/vite-ssg/dist/shared/vite-ssg.ETIvV-80.mjs
var ClientOnly = defineComponent({ setup(props, { slots }) {
	const mounted = ref(false);
	onMounted(() => mounted.value = true);
	return () => {
		if (!mounted.value) return slots.placeholder && slots.placeholder({});
		return slots.default && slots.default({});
	};
} });
//#endregion
//#region node_modules/vite-ssg/dist/index.mjs
function ViteSSG(App, routerOptions, fn, options) {
	const { transformState, registerComponents = true, useHead = true, rootContainer = "#app" } = options ?? {};
	async function createApp$1(routePath) {
		const app = createSSRApp(App);
		let head;
		if (useHead) app.use(head = createHead());
		const router = createRouter({
			history: createMemoryHistory(routerOptions.base),
			...routerOptions
		});
		const { routes } = routerOptions;
		if (registerComponents) app.component("ClientOnly", ClientOnly);
		const appRenderCallbacks = [];
		const onSSRAppRendered = (cb) => appRenderCallbacks.push(cb);
		const triggerOnSSRAppRendered = () => {
			return Promise.all(appRenderCallbacks.map((cb) => cb()));
		};
		const context = {
			app,
			head,
			isClient: false,
			router,
			routes,
			onSSRAppRendered,
			triggerOnSSRAppRendered,
			initialState: {},
			transformState,
			routePath
		};
		await fn?.(context);
		app.use(router);
		let entryRoutePath;
		let isFirstRoute = true;
		router.beforeEach((to, from, next) => {
			if (isFirstRoute || entryRoutePath && entryRoutePath === to.path) {
				isFirstRoute = false;
				entryRoutePath = to.path;
				to.meta.state = context.initialState;
			}
			next();
		});
		{
			const route = context.routePath ?? "/";
			router.push(route);
			await router.isReady();
			context.initialState = router.currentRoute.value.meta.state || {};
		}
		const initialState = context.initialState;
		return {
			...context,
			initialState
		};
	}
	return createApp$1;
}
//#endregion
//#region src/assets/logoPFT-trimmed.webp
var logoPFT_trimmed_default = "data:image/webp;base64,UklGRkIGAABXRUJQVlA4IDYGAAAwOQCdASqLAYMAP3Gu0l00rjYkp1RrWsAuCWlu3T6z6o/sTaS2dHabLjhlySwJrkWj05uzB3NQQZLW2za1n266klLSZwjxiAulpMoa188s4JUplL+MGVE0IA6RWdUdGC7HRMEB4+f9CUjW5syelD2MxQwd0iBFE74IUrVg6DSv7Ne8KiXSILCmRp7t4jSp8yGstIexldANye2t/ZFMGQ04+wHSmermaMWCBQKzfVV1rAljRW5CSYfz8UOdWUOranOdErs8gd6ea0C1VMUY7ZaLQxpL2reo5v3VU7wIgwUmobVyjKJknzYY4q7Xhg1oHoTNvGUUsOsGiYQB6vGFXLLrWmy2mZvsnHphbgZ2cOlOPPFtH/xaFAXreIsB8OMpOYas+8uiFltFg+BLZJ0ydu7wSfB1X0r0njsWUxKTEAfqkRIhnGBA/nUgLketJVbjsQUDLXBMwJGcwWhMBu5dNPRMUtXA4jFSsidO9FCvJPGVNdBgs4/AEzd5bzmWDulpHCGoBdt5HuXkgl/1DpmLEATiPmXXxMwvWsr83wKS7poiyqQtbTMBifAKGiRA9SKMK01IJ1WgsZ4R/VgZv2f9CVtYny5BusoktJl9qGrRZnUtKiwAAP7UHkEe6UBmlCkVdRuGnlNpNPpQiVfb5tmcfDijuOHMVSe48E89S4sDJiTyg+J3qN95WOmMCAjQYIsQv9rs/vvGM79JpcvgjXAoeOwKdtuOd68dGWmQZugDoAAADUAojFQp4Od2v5BERrN6nfqO9Ez3mFznszdJky7t1rG6d5VEXtX0jEg+v4Jn5bg1lXTzreodAs2kjpvC9aNO+18ZAULCpKVom9Loo7a5n6dv+jyKgJlBoN0Gas6Kq1pyB0WIrrapWGQUt1CgtHMZoOH8e9mtyHW324keErhmocoSXMP2myDDouhyy4orEle4x0t6uW7MJ/xLC4HBNf254FEv1fG6cKwyHVtAk6kVJBhzJDWeXbkeiBVXpd/VmrsTxE70+xS8nWKzerHcr8FRNA02Agv297aJTi50t3Kif3IpsJ3LxAhDHdYRYcHM6DHMRByIsLUO3Vh3Z/ueICK4WsAoX6eWALLtdDTAGQSmiSj5x1VqCvGsQLmXAeMS3wq8aZrX5JAA7TbVygOX0cE3B5uUn4mNIueNMUQ/OX2KEpfUHa635SZr/sKaFMh0KoT7i5yja5R1naIR1Ljljc4OodqK+eCZ4otbpb/ILVU0+N+K8d4/DBmW5IAh/meAWcqWL2d38wrOiQd+c4q+uuqagLwy0a46lCLur4F+9EqOrqstchq6QZ27fDYhHhiCBUzPBzuqaZtM9HRizG1K0bxV1xX7BpkyhXN5Q4Atg3z6vemYLbIn+v+M2WsEMKdLwFW6SwnW3GUOrFn7McM0+sTj79GbCYeEDaM5dewrOsMQkxY6kKPwP0ohdVUPHkA4L1H5bl1Po9t+hP5DnNFj9mwhL0rs6W5qDnIdKoZEbv+PKFAvpYyLcRNPIl7nQCD8zrPCtfpcztFkAIHGut88KtFNHLoewt7BTE1B8o9KxUAvc4zY3IJpzihaRTEZ82SKoumYJp5stBCvxN2hRp7HLudgESD3uou35N6PgR4ntttcjVSm4xcNysQa9DOMlAJgntEQBUetNidJgas5KsAuVC479TsiFN4z/sDQElbvibe+uhX4kk6Gxxqfo51Xh18z7qQTtqbiPB7knUiUMgeVUU+7DJwzyxvtW71W+OsMi2sQjX5hhw1M8ZgjmyWq/g7Cf91509urrZxtb1A6TTSEA1YFN7VwMwscbwJGDGikEhx+YEnD6nHyWrRM24hSn7sJkWmn3M2mBtbIEH5Tf16Vt3cf3Y5dHOpTxHdL0EImLi2VIBXpkbP8CZniUzzEeTtlaGkG+W0nhLsWk1fNZR++IQHjdBe2fnZLKqYh3c2bHl0nCVXQ2UwTA2A58HeolTViYXvOb5Zf7pQtvuZwGE4QDAEQ7fd/VCTGirM+opamiwbQnLlKpW7jRyScckYN+sAvCtwnK36oCVBrZfLNY1RYs7mAjnT/GG3O0ojuiUX7w/RZuW4AKOzWa+Thb/mT2oRMQDlhBujN2TRSgQABOb/v+1cd72EAAAAAAAA=";
//#endregion
//#region src/pages/GeneralComponents/NavBar.vue
var _sfc_main$19 = {
	__name: "NavBar",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<!--[--><div class="top-bar d-none d-lg-block"><div class="container d-flex justify-content-between align-items-center"><div><i class="bi bi-geo-alt-fill me-2 text-main"></i> ${ssrInterpolate(unref(t)("common.siteData.address.street"))}, ${ssrInterpolate(unref(t)("common.siteData.address.postalCode"))} ${ssrInterpolate(unref(t)("common.siteData.address.city"))}</div><div class="d-flex gap-4"><a href="tel:0627500183"><i class="bi bi-telephone-fill me-2 text-main"></i>06 27500183</a><a href="mailto:info@performancefysiotwente.com"><i class="bi bi-envelope-fill me-2 text-main"></i>info@performancefysiotwente.com</a></div></div></div><nav class="navbar navbar-expand-lg sticky-top"><div class="container">`);
			_push(ssrRenderComponent(_component_RouterLink, { to: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", logoPFT_trimmed_default)} height="60" alt="logo"${_scopeId}>`);
					else return [createVNode("img", {
						src: logoPFT_trimmed_default,
						height: "60",
						alt: "logo"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<ul class="navbar-nav ms-auto mb-2 mb-lg-0"><li class="nav-item">`);
			_push(ssrRenderComponent(_component_RouterLink, {
				class: "nav-link",
				to: "/#behandelingen"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("common.navbar.links.behandelingen"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("common.navbar.links.behandelingen")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><li class="nav-item">`);
			_push(ssrRenderComponent(_component_RouterLink, {
				class: "nav-link",
				to: "/#tarieven"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("common.navbar.links.tarieven"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("common.navbar.links.tarieven")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><li class="nav-item">`);
			_push(ssrRenderComponent(_component_RouterLink, {
				class: "nav-link",
				to: "/informatie"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("common.navbar.links.informatie"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("common.navbar.links.informatie")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><li class="nav-item">`);
			_push(ssrRenderComponent(_component_RouterLink, {
				class: "nav-link",
				to: "/overmij"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("common.navbar.links.overMij"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("common.navbar.links.overMij")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li></ul>`);
			_push(ssrRenderComponent(_component_RouterLink, {
				class: "btn btn-brand",
				to: "/contact"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("common.navbar.cta"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("common.navbar.cta")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></nav><!--]-->`);
		};
	}
};
var _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/GeneralComponents/NavBar.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
//#endregion
//#region src/pages/GeneralComponents/Footer.vue
var _sfc_main$18 = {
	__name: "Footer",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm } = useI18n();
		const openingstijden = computed(() => tm("common.openingstijden.items").map((item) => ({
			dag: item.dag,
			openingstijd: item.tijd
		})));
		const behandelingen = computed(() => tm("treatments.behandelingen").map((item) => ({
			behandeling: item.behandeling,
			slug: item.slug
		})));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<footer${ssrRenderAttrs(mergeProps({ id: "footer" }, _attrs))}><div class="container"><div class="row gy-4"><div class="col-lg-4"><h5>${ssrInterpolate(unref(t)("common.footer.behandelingen.title"))}</h5><!--[-->`);
			ssrRenderList(behandelingen.value, (item, i) => {
				_push(`<div>`);
				_push(ssrRenderComponent(_component_RouterLink, {
					to: `/behandelingen/${item.slug}`,
					class: "footer-link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.behandeling)}`);
						else return [createTextVNode(toDisplayString(item.behandeling), 1)];
					}),
					_: 2
				}, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--></div><div class="col-lg-4"><h5>${ssrInterpolate(unref(t)("common.openingstijden.title"))}</h5><!--[-->`);
			ssrRenderList(openingstijden.value, (tijd, i) => {
				_push(`<div><p class="footer-link">${ssrInterpolate(tijd.dag)}: ${ssrInterpolate(tijd.openingstijd)}</p></div>`);
			});
			_push(`<!--]--></div><div class="col-lg-4"><h5>${ssrInterpolate(unref(t)("common.footer.contactFooter.title"))}</h5><p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i>Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p><p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i>06 27500183</p><p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p></div></div></div></footer>`);
		};
	}
};
var _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/GeneralComponents/Footer.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
//#endregion
//#region \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
//#endregion
//#region src/pages/LanguageSwitcher.vue
var _sfc_main$17 = {
	__name: "LanguageSwitcher",
	__ssrInlineRender: true,
	setup(__props) {
		const { locale } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "lang-switcher" }, _attrs))} data-v-511dea7f><button class="btn glass-btn" type="button" data-v-511dea7f><span class="flag-icon" data-v-511dea7f><span class="${ssrRenderClass(["fi", unref(locale) === "nl" ? "fi-nl" : "fi-gb"])}" data-v-511dea7f></span> ${ssrInterpolate(unref(locale) === "nl" ? "NL" : "EN")}</span></button></div>`);
		};
	}
};
var _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/LanguageSwitcher.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var LanguageSwitcher_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$17, [["__scopeId", "data-v-511dea7f"]]);
//#endregion
//#region src/Widgets/WhatsAppWidget.vue
var _sfc_main$16 = {
	__name: "WhatsAppWidget",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const whatsappLink = computed(() => {
			const clean = t("common.siteData.phone").replace(/[^0-9]/g, "");
			return `https://wa.me/${clean.startsWith("31") ? clean : "31" + clean.replace(/^0/, "")}`;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<a${ssrRenderAttrs(mergeProps({
				href: whatsappLink.value,
				target: "_blank",
				rel: "noopener noreferrer",
				class: "social-icon whatsapp",
				"aria-label": "Chat op WhatsApp"
			}, _attrs))} data-v-60ce7b95><i class="bi bi-whatsapp" data-v-60ce7b95></i></a>`);
		};
	}
};
var _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/Widgets/WhatsAppWidget.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var WhatsAppWidget_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$16, [["__scopeId", "data-v-60ce7b95"]]);
//#endregion
//#region src/Widgets/InstagramWidget.vue
var _sfc_main$15 = {
	__name: "InstagramWidget",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const instagramLink = computed(() => t("common.siteData.instagram"));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<a${ssrRenderAttrs(mergeProps({
				href: instagramLink.value,
				target: "_blank",
				rel: "noopener noreferrer",
				class: "social-icon instagram",
				"aria-label": "Volg ons op Instagram"
			}, _attrs))} data-v-866d7740><i class="bi bi-instagram" data-v-866d7740></i></a>`);
		};
	}
};
var _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/Widgets/InstagramWidget.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var InstagramWidget_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$15, [["__scopeId", "data-v-866d7740"]]);
//#endregion
//#region src/Widgets/FacebookWidget.vue
var _sfc_main$14 = {
	__name: "FacebookWidget",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const facebookLink = computed(() => t("common.siteData.facebook"));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<a${ssrRenderAttrs(mergeProps({
				href: facebookLink.value,
				target: "_blank",
				rel: "noopener noreferrer",
				class: "social-icon facebook",
				"aria-label": "Volg ons op Facebook"
			}, _attrs))} data-v-e9fcfc5d><i class="bi bi-facebook" data-v-e9fcfc5d></i></a>`);
		};
	}
};
var _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/Widgets/FacebookWidget.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var FacebookWidget_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$14, [["__scopeId", "data-v-e9fcfc5d"]]);
//#endregion
//#region src/schema.js
var DAY_LOOKUP = {
	maandag: "Monday",
	dinsdag: "Tuesday",
	woensdag: "Wednesday",
	donderdag: "Thursday",
	vrijdag: "Friday",
	zaterdag: "Saturday",
	zondag: "Sunday",
	monday: "Monday",
	tuesday: "Tuesday",
	wednesday: "Wednesday",
	thursday: "Thursday",
	friday: "Friday",
	saturday: "Saturday",
	sunday: "Sunday"
};
function toE164(raw) {
	const digits = String(raw).replace(/[^0-9]/g, "");
	return digits.startsWith("31") ? `+${digits}` : `+31${digits.replace(/^0/, "")}`;
}
function buildSchema({ t, tm, rt, route, locale, origin, url }) {
	const str = (v) => typeof v === "string" ? v : rt(v);
	const practiceId = `${origin}/#practice`;
	const websiteId = `${origin}/#website`;
	const name = "Performance Fysiotherapie Twente";
	const byHours = /* @__PURE__ */ new Map();
	for (const item of tm("common.openingstijden.items")) {
		const day = DAY_LOOKUP[str(item.dag).trim().toLowerCase()];
		const match = str(item.tijd).match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
		if (!day || !match) continue;
		const key = `${match[1]}-${match[2]}`;
		if (!byHours.has(key)) byHours.set(key, {
			opens: match[1],
			closes: match[2],
			days: []
		});
		byHours.get(key).days.push(day);
	}
	const openingHoursSpecification = [...byHours.values()].map(({ opens, closes, days }) => ({
		"@type": "OpeningHoursSpecification",
		dayOfWeek: days,
		opens,
		closes
	}));
	const graph = [{
		"@type": "Physiotherapy",
		"@id": practiceId,
		name,
		alternateName: t("common.siteData.businessName"),
		url: `${origin}/`,
		description: t("seo.home.description"),
		logo: `${origin}/favicon.png`,
		image: `${origin}/og-image.jpg`,
		telephone: toE164(t("common.siteData.phone")),
		email: t("common.siteData.email"),
		address: {
			"@type": "PostalAddress",
			streetAddress: t("common.siteData.address.street"),
			postalCode: t("common.siteData.address.postalCode"),
			addressLocality: t("common.siteData.address.city"),
			addressRegion: "Overijssel",
			addressCountry: "NL"
		},
		areaServed: {
			"@type": "City",
			name: t("common.siteData.address.city")
		},
		openingHoursSpecification,
		identifier: {
			"@type": "PropertyValue",
			propertyID: "KvK",
			value: t("common.siteData.kvk")
		},
		founder: {
			"@type": "Person",
			name: t("common.siteData.owner"),
			jobTitle: t("common.siteData.ownerTitle"),
			url: `${origin}/overmij`
		},
		sameAs: [t("common.siteData.instagram"), t("common.siteData.facebook")]
	}];
	if (route.meta.seo === "home") {
		graph.push({
			"@type": "WebSite",
			"@id": websiteId,
			url: `${origin}/`,
			name,
			inLanguage: locale,
			publisher: { "@id": practiceId }
		});
		const faq = tm("faq.questions").map((q) => ({
			question: str(q.question),
			answer: str(q.answer)
		})).filter((q) => q.question && q.answer);
		if (faq.length) graph.push({
			"@type": "FAQPage",
			"@id": `${url}#faq`,
			inLanguage: locale,
			mainEntity: faq.map((q) => ({
				"@type": "Question",
				name: q.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: q.answer
				}
			}))
		});
	}
	if (route.params.slug) graph.push({
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: `${origin}/`
			},
			{
				"@type": "ListItem",
				position: 2,
				name: t("behandelingenOverzicht.title"),
				item: `${origin}/#behandelingen`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: t(`${route.params.slug}.hero.title`),
				item: url
			}
		]
	});
	return {
		"@context": "https://schema.org",
		"@graph": graph
	};
}
//#endregion
//#region src/seo.js
var SITE_ORIGIN = "https://www.performancefysiotwente.com";
var OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
var OG_LOCALES = {
	nl: "nl_NL",
	en: "en_GB"
};
function useRouteSeo() {
	const route = useRoute();
	const { t, te, tm, rt, locale } = useI18n();
	const raw = (key) => {
		const m = tm(key);
		return typeof m === "string" ? m : rt(m);
	};
	const seo = computed(() => {
		const slug = route.params.slug;
		let title, description, robots = "index, follow";
		if (slug) if (te(`${slug}.meta.title`)) {
			title = raw(`${slug}.meta.title`);
			description = raw(`${slug}.meta.description`);
		} else {
			title = raw("seo.notFound.title");
			description = raw("seo.notFound.description");
			robots = "noindex, follow";
		}
		else {
			const key = route.meta.seo;
			if (key && te(`seo.${key}.title`)) {
				title = raw(`seo.${key}.title`);
				description = raw(`seo.${key}.description`);
			} else {
				title = raw("seo.notFound.title");
				description = raw("seo.notFound.description");
				robots = "noindex, follow";
			}
		}
		const url = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path.replace(/\/+$/, "")}`;
		const indexable = !robots.startsWith("noindex");
		return {
			title,
			description,
			robots,
			url,
			indexable,
			schema: indexable ? buildSchema({
				t,
				tm,
				rt,
				route,
				locale: locale.value,
				origin: SITE_ORIGIN,
				url
			}) : null
		};
	});
	useHead(() => {
		const s = seo.value;
		return {
			title: s.title,
			htmlAttrs: { lang: locale.value },
			meta: [
				{
					name: "description",
					content: s.description
				},
				{
					name: "robots",
					content: s.robots
				},
				{
					property: "og:title",
					content: s.title
				},
				{
					property: "og:description",
					content: s.description
				},
				{
					property: "og:url",
					content: s.url
				},
				{
					property: "og:locale",
					content: OG_LOCALES[locale.value] ?? "nl_NL"
				},
				{
					property: "og:image",
					content: OG_IMAGE
				}
			],
			link: s.indexable ? [{
				rel: "canonical",
				href: s.url
			}] : [],
			script: s.schema ? [{
				id: "ld-json",
				type: "application/ld+json",
				innerHTML: JSON.stringify(s.schema)
			}] : []
		};
	});
}
//#endregion
//#region src/App.vue
var _sfc_main$13 = defineComponent({
	components: {
		FacebookWidget: FacebookWidget_default,
		InstagramWidget: InstagramWidget_default,
		WhatsAppWidget: WhatsAppWidget_default,
		LanguageSwitcher: LanguageSwitcher_default,
		Footer: _sfc_main$18,
		NavBar: _sfc_main$19
	},
	setup() {
		useRouteSeo();
		const { locale } = useI18n();
		onMounted(() => {
			const saved = localStorage.getItem("locale");
			if (saved && saved !== locale.value) locale.value = saved;
		});
	}
});
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
	const _component_NavBar = resolveComponent("NavBar");
	const _component_RouterView = resolveComponent("RouterView");
	const _component_LanguageSwitcher = resolveComponent("LanguageSwitcher");
	const _component_WhatsAppWidget = resolveComponent("WhatsAppWidget");
	const _component_InstagramWidget = resolveComponent("InstagramWidget");
	const _component_FacebookWidget = resolveComponent("FacebookWidget");
	const _component_Footer = resolveComponent("Footer");
	_push(`<!--[-->`);
	_push(ssrRenderComponent(_component_NavBar, null, null, _parent));
	_push(ssrRenderComponent(_component_RouterView, null, null, _parent));
	_push(ssrRenderComponent(_component_LanguageSwitcher, null, null, _parent));
	_push(ssrRenderComponent(_component_WhatsAppWidget, null, null, _parent));
	_push(ssrRenderComponent(_component_InstagramWidget, null, null, _parent));
	_push(ssrRenderComponent(_component_FacebookWidget, null, null, _parent));
	_push(ssrRenderComponent(_component_Footer, null, null, _parent));
	_push(`<!--]-->`);
}
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/App.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var App_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$13, [["ssrRender", _sfc_ssrRender$3]]);
//#endregion
//#region src/pages/Contact.vue
var _sfc_main$12 = /*@__PURE__*/ Object.assign({
	data() {
		return {
			formData: {
				voornaam: "",
				achternaam: "",
				telefoon: "",
				email: "",
				klacht: "",
				privacyAkkoord: false,
				middelsteNaam: ""
			},
			isSending: false,
			statusMessage: ""
		};
	},
	methods: { async sendEmail() {
		if (this.formData.middelsteNaam) return;
		if (!this.formData.privacyAkkoord) {
			this.statusMessage = "U moet akkoord gaan met de privacyverklaring.";
			return;
		}
		this.isSending = true;
		this.statusMessage = "";
		const SERVICE_ID = "service_7kk5kfk";
		const TEMPLATE_ID_BUSINESS = "template_44b2rsg";
		const TEMPLATE_ID_CUSTOMER = "template_n2xxahk";
		const PUBLIC_KEY = "NLmbu_ydPn-62EnzM";
		const strip = (dirtyHtml) => {
			const cleanHtml = DOMPurify.sanitize(dirtyHtml);
			const div = document.createElement("div");
			div.innerHTML = cleanHtml;
			return div.textContent.trim();
		};
		const templateParams = {
			voornaam: strip(this.formData.voornaam),
			achternaam: strip(this.formData.achternaam),
			telefoon: strip(this.formData.telefoon),
			reply_to: strip(this.formData.email),
			klacht: strip(this.formData.klacht)
		};
		try {
			const responseBusiness = await emailjs.send(SERVICE_ID, TEMPLATE_ID_BUSINESS, templateParams, PUBLIC_KEY);
			if ((await emailjs.send(SERVICE_ID, TEMPLATE_ID_CUSTOMER, templateParams, PUBLIC_KEY)).status === 200 && responseBusiness.status === 200) {
				this.statusMessage = "Uw aanvraag is succesvol verzonden!";
				this.formData = {
					voornaam: "",
					achternaam: "",
					telefoon: "",
					email: "",
					klacht: "",
					privacyAkkoord: false
				};
			}
		} catch (error) {
			this.statusMessage = "Er is iets misgegaan. Probeer het later opnieuw.";
		} finally {
			this.isSending = false;
		}
	} }
}, {
	__name: "Contact",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm } = useI18n();
		const openingstijden = computed(() => tm("common.openingstijden.items").map((item) => ({
			dag: item.dag,
			openingstijd: item.tijd
		})));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_router_link = resolveComponent("router-link");
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "contact",
				class: "min-vh-100"
			}, _attrs))} data-v-f3bcbdce><div class="container-xl py-5" data-v-f3bcbdce><h1 class="section-h" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.title"))} <span style="${ssrRenderStyle({ "color": "var(--main)" })}" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.highlight"))}</span></h1><hr class="title-rule" data-v-f3bcbdce><div class="row g-4" data-v-f3bcbdce><div class="col-lg-4" data-r data-v-f3bcbdce><div class="info-row" data-v-f3bcbdce><i class="bi bi-geo-alt-fill info-icon" data-v-f3bcbdce></i><div data-v-f3bcbdce><div class="info-lbl" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.adresLabel"))}</div><div class="info-val" data-v-f3bcbdce>${ssrInterpolate(unref(t)("common.siteData.address.street"))}<br data-v-f3bcbdce> ${ssrInterpolate(unref(t)("common.siteData.address.postalCode"))} ${ssrInterpolate(unref(t)("common.siteData.address.city"))}</div></div></div><div class="info-row" data-v-f3bcbdce><i class="bi bi-telephone-fill info-icon" data-v-f3bcbdce></i><div data-v-f3bcbdce><div class="info-lbl" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.phoneLabel"))}</div><div class="info-val" data-v-f3bcbdce><a href="tel:0627500183" data-v-f3bcbdce>${ssrInterpolate(unref(t)("common.siteData.phone"))}</a></div></div></div><div class="info-row" data-v-f3bcbdce><i class="bi bi-envelope-fill info-icon" data-v-f3bcbdce></i><div data-v-f3bcbdce><div class="info-lbl" data-v-f3bcbdce>EMAIL</div><div class="info-val" data-v-f3bcbdce><a href="mailto:info@performancefysiotwente.com" data-v-f3bcbdce>${ssrInterpolate(unref(t)("common.siteData.email"))}</a></div></div></div><hr style="${ssrRenderStyle({ "border-color": "var(--light-line)" })}" data-v-f3bcbdce><p style="${ssrRenderStyle({
				"font-size": ".72rem",
				"font-weight": "700",
				"letter-spacing": ".1em",
				"text-transform": "uppercase",
				"color": "var(--mid)",
				"margin-bottom": ".8rem"
			})}" data-v-f3bcbdce>${ssrInterpolate(unref(t)("common.openingstijden.title"))}</p><!--[-->`);
			ssrRenderList(openingstijden.value, (tijd) => {
				_push(`<div class="d-flex justify-content-between info-lbl" data-v-f3bcbdce><span data-v-f3bcbdce>${ssrInterpolate(tijd.dag)}:</span><span data-v-f3bcbdce>${ssrInterpolate(tijd.openingstijd)}</span></div>`);
			});
			_push(`<!--]--></div><div class="col-lg-8 d-flex flex-column" data-r data-d="1" data-v-f3bcbdce><form class="d-flex flex-column h-100 gap-3" data-v-f3bcbdce><div class="row g-3" data-v-f3bcbdce><div class="col-md-6" data-v-f3bcbdce><label class="contact-label" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.form.firstName"))}</label><input type="text"${ssrRenderAttr("value", _ctx.formData.voornaam)} class="contact-input" maxlength="20"${ssrRenderAttr("placeholder", unref(t)("contact.form.firstNamePlaceholder"))} required data-v-f3bcbdce></div><div class="col-md-6" data-v-f3bcbdce><label class="contact-label" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.form.lastName"))}</label><input type="text"${ssrRenderAttr("value", _ctx.formData.achternaam)} class="contact-input" maxlength="20"${ssrRenderAttr("placeholder", unref(t)("contact.form.lastNamePlaceholder"))} required data-v-f3bcbdce></div><div class="col-md-6" data-v-f3bcbdce><label class="contact-label" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.phoneLabel"))}</label><input type="tel" pattern="[0-9\\s\\+\\-]{10,15}"${ssrRenderAttr("value", _ctx.formData.telefoon)} class="contact-input"${ssrRenderAttr("placeholder", unref(t)("contact.phonePlaceholder"))} required data-v-f3bcbdce></div><div class="col-md-6" data-v-f3bcbdce><label class="contact-label" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.form.email"))}</label><input type="email"${ssrRenderAttr("value", _ctx.formData.email)} class="contact-input" maxlength="50"${ssrRenderAttr("placeholder", unref(t)("contact.form.emailPlaceholder"))} required data-v-f3bcbdce></div></div><div class="d-flex flex-column flex-grow-1" data-v-f3bcbdce><label class="contact-label" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.form.complaint"))}</label><textarea class="contact-input flex-grow-1"${ssrRenderAttr("placeholder", unref(t)("contact.form.complaintPlaceholder"))} maxlength="200" required data-v-f3bcbdce>${ssrInterpolate(_ctx.formData.klacht)}</textarea></div><input type="text"${ssrRenderAttr("value", _ctx.formData.middelsteNaam)} style="${ssrRenderStyle({ "display": "none" })}" tabindex="-1" autocomplete="off" data-v-f3bcbdce><div data-v-f3bcbdce><div class="form-check mb-2" data-v-f3bcbdce><input class="form-check-input" type="checkbox" id="p3"${ssrIncludeBooleanAttr(Array.isArray(_ctx.formData.privacyAkkoord) ? ssrLooseContain(_ctx.formData.privacyAkkoord, null) : _ctx.formData.privacyAkkoord) ? " checked" : ""} required data-v-f3bcbdce><label class="form-check-label" for="p3" style="${ssrRenderStyle({
				"font-size": ".8rem",
				"color": "var(--mid)"
			})}" data-v-f3bcbdce>${ssrInterpolate(unref(t)("contact.form.agree"))} `);
			_push(ssrRenderComponent(_component_router_link, {
				to: "/privacy",
				style: { "color": "var(--main)" }
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("contact.form.privacyPolicy"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("contact.form.privacyPolicy")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</label></div><button type="submit" class="btn-submit-blk"${ssrIncludeBooleanAttr(_ctx.isSending) ? " disabled" : ""} data-v-f3bcbdce>${ssrInterpolate(_ctx.isSending ? unref(t)("contact.form.sending") : unref(t)("contact.form.submit"))}</button>`);
			if (_ctx.statusMessage) _push(`<div class="mt-2" style="${ssrRenderStyle({
				"font-size": "0.9rem",
				"font-weight": "bold",
				"color": "var(--main)"
			})}" data-v-f3bcbdce>${ssrInterpolate(_ctx.statusMessage)}</div>`);
			else _push(`<!---->`);
			_push(`</div></form></div></div></div></section>`);
		};
	}
});
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/Contact.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var Contact_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$12, [["__scopeId", "data-v-f3bcbdce"]]);
//#endregion
//#region src/pages/Privacy.vue
var _sfc_main$11 = {
	__name: "Privacy",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "pf-wrap" }, _attrs))}><h1>${ssrInterpolate(unref(t)("privacy.title"))}</h1><div class="pf-hero-bar"></div><div class="pf-intro"><p>${ssrInterpolate(unref(t)("privacy.intro.p1"))}</p><p style="${ssrRenderStyle({ "margin-bottom": "0" })}">${ssrInterpolate(unref(t)("privacy.intro.p2"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.personalData.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.personalData.intro"))}</p><ul><!--[-->`);
			ssrRenderList(unref(tm)("privacy.personalData.items"), (item) => {
				_push(`<li>${ssrInterpolate(item)}</li>`);
			});
			_push(`<!--]--></ul><p>${ssrInterpolate(unref(t)("privacy.personalData.footer"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.sensitiveData.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.sensitiveData.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.processing.title"))}</h2><!--[-->`);
			ssrRenderList(unref(tm)("privacy.processing.cards"), (card) => {
				_push(`<div class="pf-card" style="${ssrRenderStyle({ "margin-bottom": "1rem" })}"><h3>${ssrInterpolate(card.title)}</h3><p style="${ssrRenderStyle({ "margin-bottom": "0.4rem" })}">${ssrInterpolate(card.description)}</p><span class="pf-grondslag">${ssrInterpolate(card.basis)}</span></div>`);
			});
			_push(`<!--]--></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.automated.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.automated.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.retention.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.retention.intro"))}</p><ul><!--[-->`);
			ssrRenderList(unref(tm)("privacy.retention.items"), (item) => {
				_push(`<li>${ssrInterpolate(item)}</li>`);
			});
			_push(`<!--]--></ul></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.thirdParties.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.thirdParties.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.cameras.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.cameras.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.cookies.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.cookies.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.rights.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.rights.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.security.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.security.text"))}</p></div><div class="pf-section"><h2>${ssrInterpolate(unref(t)("privacy.contact.title"))}</h2><p>${ssrInterpolate(unref(t)("privacy.contact.intro"))}</p><div class="pf-contact-block"><p><strong>PerformanceFysioTwente</strong></p><hr><p> Rigtersbleek-Aalten 34<br> 7521 RA Enschede<br> info@performancefysiotwente.com </p></div></div></div>`);
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/Privacy.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
//#endregion
//#region src/assets/background-TST_3.webp
var background_TST_3_default = "/assets/background-TST_3-BiOLMRZ3.webp";
//#endregion
//#region src/scripts.js
function useFlyInAnimation() {
	onMounted(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		}, {
			threshold: .15,
			rootMargin: "0px 0px -100px 0px"
		});
		document.querySelectorAll(".anim-fly-left, .anim-stagger-item, .anim-fly-right").forEach((el) => {
			observer.observe(el);
		}, 500);
	});
}
//#endregion
//#region src/pages/HomeComponents/Behandelingen.vue
var _sfc_main$10 = {
	__name: "Behandelingen",
	__ssrInlineRender: true,
	setup(__props) {
		useFlyInAnimation();
		const { t, tm } = useI18n();
		const behandelingen = computed(() => tm("treatments.behandelingen").map((item) => ({
			icon: item.icon,
			behandeling: item.behandeling,
			omschrijving: item.omschrijving,
			slug: item.slug
		})));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "behandelingen",
				class: "py-5 my-4"
			}, _attrs))}><div class="container"><div class="row mb-5"><div class="col-lg-8"><h2 class="section-title">${ssrInterpolate(unref(t)("home.behandelingen.titlePre"))}<span>${ssrInterpolate(unref(t)("home.behandelingen.titleHighlight"))}</span></h2></div></div><div class="row g-4"><!--[-->`);
			ssrRenderList(behandelingen.value, (item) => {
				_push(`<div class="col-md-6 col-lg-3">`);
				_push(ssrRenderComponent(_component_RouterLink, {
					to: `/behandelingen/${item.slug}`,
					style: { "text-decoration": "none" }
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="service-card h-100"${_scopeId}><i class="${ssrRenderClass([
							"bi",
							item.icon,
							"service-icon"
						])}"${_scopeId}></i><h5${_scopeId}>${ssrInterpolate(item.behandeling)}</h5><p class="mb-3"${_scopeId}>${ssrInterpolate(item.omschrijving)}</p><span class="read-more"${_scopeId}>${ssrInterpolate(unref(t)("treatments.readMore"))} <i class="bi bi-arrow-right"${_scopeId}></i></span></div>`);
						else return [createVNode("div", { class: "service-card h-100" }, [
							createVNode("i", { class: [
								"bi",
								item.icon,
								"service-icon"
							] }, null, 2),
							createVNode("h5", null, toDisplayString(item.behandeling), 1),
							createVNode("p", { class: "mb-3" }, toDisplayString(item.omschrijving), 1),
							createVNode("span", { class: "read-more" }, [createTextVNode(toDisplayString(unref(t)("treatments.readMore")) + " ", 1), createVNode("i", { class: "bi bi-arrow-right" })])
						])];
					}),
					_: 2
				}, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/Behandelingen.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
//#endregion
//#region src/pages/HomeComponents/Hero.vue
var _sfc_main$9 = {
	__name: "Hero",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<header${ssrRenderAttrs(mergeProps({
				class: "hero-section",
				id: "hero"
			}, _attrs))}><div class="container hero-content"><div class="row"><div class="col-lg-7 col-xl-6"><h1><span class="hero-eyebrow text-main">${ssrInterpolate(unref(t)("home.hero.eyebrow"))}</span>${ssrInterpolate(unref(t)("home.hero.titleLine1"))}<br><span class="text-main">${ssrInterpolate(unref(t)("home.hero.titleHighlight"))}</span> ${ssrInterpolate(unref(t)("home.hero.titleLine2"))}</h1><p>${ssrInterpolate(unref(t)("home.hero.intro"))}</p><div class="d-flex gap-3 flex-wrap mt-4">`);
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "/contact",
				class: "btn btn-brand"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("home.hero.ctaPrimary"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("home.hero.ctaPrimary")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "#behandelingen",
				class: "btn btn-outline-brand",
				style: {
					"border-color": "white",
					"color": "white"
				}
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("home.hero.ctaSecondary"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("home.hero.ctaSecondary")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></div></header>`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/Hero.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
//#endregion
//#region src/assets/fysio_4.webp
var fysio_4_default = "/assets/fysio_4-DJ0T1WWc.webp";
//#endregion
//#region src/pages/HomeComponents/Info.vue
var _sfc_main$8 = {
	__name: "Info",
	__ssrInlineRender: true,
	setup(__props) {
		useFlyInAnimation();
		const { t, tm } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<article${ssrRenderAttrs(mergeProps({
				id: "info",
				class: "dark-info-section"
			}, _attrs))} data-v-8f4c0910><div class="container" data-v-8f4c0910><div class="row align-items-center" data-v-8f4c0910><div class="col-lg-6 mb-5 mb-lg-0" data-v-8f4c0910><h2 class="section-title mb-4" data-v-8f4c0910>${ssrInterpolate(unref(t)("home.info.titleLine1"))} <br data-v-8f4c0910><span class="text-main" data-v-8f4c0910>${ssrInterpolate(unref(t)("home.info.titleLine2"))}</span></h2><p class="mb-4" style="${ssrRenderStyle({
				"color": "#cbd5e1",
				"font-size": "1.1rem",
				"line-height": "1.7"
			})}" data-v-8f4c0910>${ssrInterpolate(unref(t)("home.info.text"))}</p><!--[-->`);
			ssrRenderList(unref(tm)("home.info.items"), (text, i) => {
				_push(`<div class="check-item anim-fly-right" style="${ssrRenderStyle({ "--delay": `${i * .25}s` })}" data-v-8f4c0910><i class="bi bi-check2-square" data-v-8f4c0910></i><span data-v-8f4c0910>${ssrInterpolate(text)}</span></div>`);
			});
			_push(`<!--]-->`);
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "/contact",
				class: "btn btn-brand mt-4"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("home.info.cta"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("home.info.cta")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="col-lg-5 offset-lg-1" data-v-8f4c0910><div class="image-frame" data-v-8f4c0910><img class="img-fluid section-image"${ssrRenderAttr("src", fysio_4_default)} alt="Fysiotherapeut tijdens een behandeling in de praktijk in Enschede" data-v-8f4c0910></div></div></div></div></article>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/Info.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var Info_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["__scopeId", "data-v-8f4c0910"]]);
//#endregion
//#region src/pages/HomeComponents/Tarieven.vue
var _sfc_main$7 = {
	__name: "Tarieven",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm, locale } = useI18n();
		const tarieven = computed(() => tm("pricing.items").map((item) => ({
			omschrijving: item.omschrijving,
			tarief: item.price
		})));
		function formatTarief(bedrag) {
			return new Intl.NumberFormat({
				nl: "nl-NL",
				en: "en-GB"
			}[locale.value] || "nl-NL", {
				style: "currency",
				currency: "EUR"
			}).format(bedrag);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "tarieven",
				class: "tarieven-section"
			}, _attrs))}><div class="container"><h2 class="section-title">${ssrInterpolate(unref(t)("pricing.titlePre"))}<span style="${ssrRenderStyle({ "color": "var(--main)" })}">${ssrInterpolate(unref(t)("pricing.titleHighlight"))}</span></h2><div class="tarieven-card mt-4"><table class="table tarieven-table"><thead><tr><th><h6>${ssrInterpolate(unref(t)("pricing.tableHeaderBehandeling"))}</h6></th><th class="text-end"><h6>${ssrInterpolate(unref(t)("pricing.tableHeaderPrice"))}</h6></th></tr></thead><tbody><!--[-->`);
			ssrRenderList(tarieven.value, (item, i) => {
				_push(`<tr class="anim-fly-left" style="${ssrRenderStyle({ "--delay": .1 * i + "s" })}"><td>${ssrInterpolate(item.omschrijving)}</td><td class="tarief-col">${ssrInterpolate(formatTarief(item.tarief))}</td></tr>`);
			});
			_push(`<!--]--></tbody></table></div></div></section>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/Tarieven.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
//#endregion
//#region src/pages/HomeComponents/FAQ.vue
var _sfc_main$6 = defineComponent({
	name: "FAQ",
	setup() {
		const { t, tm } = useI18n();
		const activeIndex = ref(null);
		const toggle = (index) => {
			activeIndex.value = activeIndex.value === index ? null : index;
		};
		return {
			t,
			tm,
			activeIndex,
			toggle
		};
	}
});
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
	_push(`<section${ssrRenderAttrs(mergeProps({
		id: "faq",
		class: "faq-section"
	}, _attrs))} data-v-636ad888><div class="container" data-v-636ad888><div class="row justify-content-center" data-v-636ad888><div class="col-lg-8 text-center" data-v-636ad888><h2 class="section-title" data-v-636ad888>${ssrInterpolate(_ctx.t("faq.title"))}</h2><p class="faq-subtitle" data-v-636ad888>${ssrInterpolate(_ctx.t("faq.subtitle"))}</p></div></div><div class="row justify-content-center mt-4" data-v-636ad888><div class="col-lg-9" data-v-636ad888><div class="faq-list" data-v-636ad888><!--[-->`);
	ssrRenderList(_ctx.tm("faq.questions"), (item, index) => {
		_push(`<div class="faq-item" data-v-636ad888><button type="button" class="${ssrRenderClass([{ open: _ctx.activeIndex === index }, "faq-question"])}"${ssrRenderAttr("aria-expanded", _ctx.activeIndex === index)}${ssrRenderAttr("aria-controls", `faq-answer-${index}`)} data-v-636ad888><span data-v-636ad888>${ssrInterpolate(item.question)}</span><span class="faq-icon" data-v-636ad888><i class="${ssrRenderClass([_ctx.activeIndex === index ? "bi-dash" : "bi-plus", "bi"])}" data-v-636ad888></i></span></button><div${ssrRenderAttr("id", `faq-answer-${index}`)} class="${ssrRenderClass([{ open: _ctx.activeIndex === index }, "faq-answer"])}" data-v-636ad888><div class="faq-answer-inner" data-v-636ad888>${ssrInterpolate(item.answer)}</div></div></div>`);
	});
	_push(`<!--]--></div></div></div></div></section>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/FAQ.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var FAQ_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$2], ["__scopeId", "data-v-636ad888"]]);
//#endregion
//#region unused images/Zorgverzekeraars.png
var Zorgverzekeraars_default$2 = "/assets/Zorgverzekeraars-BrAP26Hp.png";
//#endregion
//#region src/pages/HomeComponents/Zorgverzekeraars.vue
var _sfc_main$5 = defineComponent({
	name: "Zorgverzekeraars",
	setup() {
		const { t } = useI18n();
		return {
			t,
			zorgverzekeraarsImage: Zorgverzekeraars_default$2
		};
	}
});
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
	_push(`<section${ssrRenderAttrs(mergeProps({
		class: "zorgverzekeraars-section",
		style: { backgroundImage: `url(${_ctx.zorgverzekeraarsImage})` }
	}, _attrs))} data-v-145a874a><div class="zorgverzekeraars-overlay" data-v-145a874a></div><div class="container position-relative" data-v-145a874a><div class="row align-items-center" data-v-145a874a><div class="col-lg-7" data-v-145a874a><div class="zorgverzekeraars-content" data-v-145a874a><span class="section-label" data-v-145a874a>${ssrInterpolate(_ctx.t("zorgverzekeraars.label"))}</span><h2 data-v-145a874a>${ssrInterpolate(_ctx.t("zorgverzekeraars.title"))}</h2><div class="accent-line" data-v-145a874a></div><p class="highlight-text" data-v-145a874a>${ssrInterpolate(_ctx.t("zorgverzekeraars.highlight"))}</p><p class="description" data-v-145a874a>${ssrInterpolate(_ctx.t("zorgverzekeraars.text"))}</p></div></div></div></div></section>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/HomeComponents/Zorgverzekeraars.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var Zorgverzekeraars_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-145a874a"]]);
//#endregion
//#region src/pages/Home.vue
useHead({ link: [{
	rel: "preload",
	as: "image",
	href: background_TST_3_default,
	fetchpriority: "high"
}] });
var _sfc_main$4 = defineComponent({ components: {
	Zorgverzekeraars: Zorgverzekeraars_default$1,
	FAQ: FAQ_default,
	Info: Info_default,
	Hero: _sfc_main$9,
	NavBar: _sfc_main$19,
	Behandelingen: _sfc_main$10,
	Footer: _sfc_main$18,
	Tarieven: _sfc_main$7
} });
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
	const _component_Hero = resolveComponent("Hero");
	const _component_behandelingen = resolveComponent("behandelingen");
	const _component_Info = resolveComponent("Info");
	const _component_Zorgverzekeraars = resolveComponent("Zorgverzekeraars");
	const _component_Tarieven = resolveComponent("Tarieven");
	const _component_FAQ = resolveComponent("FAQ");
	_push(`<!--[-->`);
	_push(ssrRenderComponent(_component_Hero, null, null, _parent));
	_push(ssrRenderComponent(_component_behandelingen, null, null, _parent));
	_push(ssrRenderComponent(_component_Info, null, null, _parent));
	_push(ssrRenderComponent(_component_Zorgverzekeraars, null, null, _parent));
	_push(`<div style="${ssrRenderStyle({
		"width": "100%",
		"height": "10px",
		"background-color": "var(--main)"
	})}"></div>`);
	_push(ssrRenderComponent(_component_Tarieven, null, null, _parent));
	_push(ssrRenderComponent(_component_FAQ, null, null, _parent));
	_push(`<!--]-->`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/Home.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var Home_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender]]);
//#endregion
//#region src/pages/Informatie.vue
var _sfc_main$3 = {
	__name: "Informatie",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm } = useI18n();
		const activeTab = ref("klachten");
		const klachtenSections = [
			"doel",
			"bespreek",
			"formeel",
			"extern",
			"vertrouwelijk"
		];
		const huisregelsSections = [
			"algemeen",
			"afspraken",
			"hygiene",
			"privacy",
			"betaling",
			"veiligheid"
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "container my-5" }, _attrs))} data-v-87423fe2><div class="text-center mb-5" data-v-87423fe2><h1 data-v-87423fe2>Praktijk<span class="text-main" data-v-87423fe2>informatie</span></h1><p class="text-muted" data-v-87423fe2>Klachtenregeling &amp; Huisregels</p></div><ul class="nav nav-tabs" role="tablist" data-v-87423fe2><li class="nav-item" role="presentation" data-v-87423fe2><button class="${ssrRenderClass([{ active: activeTab.value === "klachten" }, "nav-link"])}" type="button" data-v-87423fe2>${ssrInterpolate(unref(t)("informatie.tabs.klachten"))}</button></li><li class="nav-item" role="presentation" data-v-87423fe2><button class="${ssrRenderClass([{ active: activeTab.value === "huisregels" }, "nav-link"])}" type="button" data-v-87423fe2>${ssrInterpolate(unref(t)("informatie.tabs.huisregels"))}</button></li></ul><div class="p-4 bg-white" data-v-87423fe2>`);
			if (activeTab.value === "klachten") {
				_push(`<div data-v-87423fe2><h3 data-v-87423fe2>${ssrInterpolate(unref(t)("informatie.klachten.title"))}</h3><!--[-->`);
				ssrRenderList(klachtenSections, (key) => {
					_push(`<!--[--><h5 class="mt-4" data-v-87423fe2>${ssrInterpolate(unref(t)(`informatie.klachten.sections.${key}.title`))}</h5><ul data-v-87423fe2>`);
					if (key !== "formeel") _push(`<li data-v-87423fe2>${ssrInterpolate(unref(t)(`informatie.klachten.sections.${key}.text`))}</li>`);
					else _push(`<li data-v-87423fe2>${ssrInterpolate(unref(t)("informatie.klachten.sections.formeel.text"))} <a class="text-main" href="mailto:info@performancefysiotwente.com" data-v-87423fe2>info@performancefysiotwente.com</a></li>`);
					_push(`</ul><!--]-->`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			if (activeTab.value === "huisregels") {
				_push(`<div data-v-87423fe2><h3 data-v-87423fe2>${ssrInterpolate(unref(t)("informatie.huisregels.title"))}</h3><!--[-->`);
				ssrRenderList(huisregelsSections, (key) => {
					_push(`<!--[--><h5 class="mt-4" data-v-87423fe2>${ssrInterpolate(unref(t)(`informatie.huisregels.sections.${key}.title`))}</h5><ul data-v-87423fe2><!--[-->`);
					ssrRenderList(unref(tm)(`informatie.huisregels.sections.${key}.items`), (item, i) => {
						_push(`<li data-v-87423fe2>${ssrInterpolate(item)}</li>`);
					});
					_push(`<!--]--></ul><!--]-->`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/Informatie.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var Informatie_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["__scopeId", "data-v-87423fe2"]]);
//#endregion
//#region src/assets/fysio_3.webp
var fysio_3_default = "/assets/fysio_3-p6WmwpYi.webp";
//#endregion
//#region src/pages/OverMij.vue
var _sfc_main$2 = {
	__name: "OverMij",
	__ssrInlineRender: true,
	setup(__props) {
		useFlyInAnimation();
		const { t, tm } = useI18n();
		const stats = tm("aboutme.stats");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><section class="overmij-hero" data-v-608bde61><div class="container" data-v-608bde61><div class="row align-items-center" data-v-608bde61><div class="col-lg-6 mb-5 mb-lg-0" data-v-608bde61><p class="overmij-eyebrow" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.eyebrow"))}</p><h1 class="overmij-hero-title anim-fly-left" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.title"))} <br data-v-608bde61><span class="text-main" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.name"))}</span></h1></div><div class="col-lg-5 offset-lg-1" data-v-608bde61><div class="image-frame" data-v-608bde61><img class="img-fluid"${ssrRenderAttr("src", fysio_3_default)} alt="Portrait of Wouter Smoors, physiotherapist" data-v-608bde61><div class="hero-stat-badge" data-v-608bde61><span class="hero-stat-number" data-v-608bde61>${ssrInterpolate(unref(stats)[0].number)}</span><span class="hero-stat-label" data-v-608bde61>${ssrInterpolate(unref(stats)[0].label)}</span></div></div></div></div></div></section><section class="stat-bar" data-v-608bde61><div class="container" data-v-608bde61><div class="row text-center g-0" data-v-608bde61><!--[-->`);
			ssrRenderList(unref(stats), (stat, i) => {
				_push(`<div class="col-6 col-md-3 stat-item" data-v-608bde61><div class="stat-number" data-v-608bde61>${ssrInterpolate(stat.number)}</div><div class="stat-label" data-v-608bde61>${ssrInterpolate(stat.label)}</div></div>`);
			});
			_push(`<!--]--></div></div></section><section id="verhaal" class="verhaal-section py-5 my-4" data-v-608bde61><div class="container" data-v-608bde61><div class="row align-items-center g-5" data-v-608bde61><div class="col-lg-5" data-v-608bde61><div class="verhaal-quote-block anim-fly-left" data-v-608bde61><p class="verhaal-quote" data-v-608bde61>&quot;${ssrInterpolate(unref(t)("aboutme.quote"))}&quot;</p><span class="verhaal-quote-attr" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.quoteAuthor"))}</span></div></div><div class="col-lg-6 offset-lg-1" data-v-608bde61><h2 class="section-title" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.story.title"))}<span data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.story.highlight"))}</span></h2><p class="verhaal-body" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.story.paragraph1"))}</p><p class="verhaal-body" data-v-608bde61>${ssrInterpolate(unref(t)("aboutme.story.paragraph2"))}</p></div></div></div></section><!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/OverMij.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var OverMij_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["__scopeId", "data-v-608bde61"]]);
//#endregion
//#region src/assets/Zorgverzekeraars.webp
var Zorgverzekeraars_default = "/assets/Zorgverzekeraars-DZfW-Ijt.webp";
//#endregion
//#region src/assets/background-TST_2.webp
var background_TST_2_default = "/assets/background-TST_2-4M2eW7Fb.webp";
//#endregion
//#region src/assets/copd.webp
var copd_default$2 = "/assets/copd-C72QMXPs.webp";
//#endregion
//#region src/assets/dry-needling.webp
var dry_needling_default$2 = "/assets/dry-needling-CZebxZS8.webp";
//#endregion
//#region src/assets/fysio-training.webp
var fysio_training_default$2 = "/assets/fysio-training-C3zkDZPO.webp";
//#endregion
//#region src/assets/logoPFT-no-text.webp
var logoPFT_no_text_default = "data:image/webp;base64,UklGRhIGAABXRUJQVlA4IAYGAABwIQCdASpsAJAAPikQh0KhoQqskqoMAUJaQb4HUVkQoE4z5wG2A/XT1AfwD0kvRB6AH9r9Gn1APQA8tT2T/3AykJmf9x/HXrzfQXsbnFPs9+Hzmv9x/KrhwgAflf9e71vVNunOO1oAfpD0G/+fzT/VH/g9wn9bf932LzY80MgP4iul6p/YhwRPpqoWqytiSC77EORgZn6O6Hlu/PG04cYUwwvFDs/z1INYwIqZpssilpLlQ48mYmnMh0LVImbI6Edb5ERd7tPXKyqePGo1uzsOgPBhym0wgjJ/ym3ZWr9hgCdA+XLGDalmhS7WjtP5RpAhYW+2bCciuEIqAjH1zY3ca7cfMbRY5YGH7//iJrmIFcrdKAAA/v84SnkG+uFH6ajADd3v/9yh6hHqjsJjfGHkLpvwjZnzymWpu+6HZi2UqjcUFctP8at/cNHNj3/K5n65Rw43xPTar0+Uf/FD3/eBNYmEi8jbTNbeCbUPyqwuZjkd4wf7UxJ+fshx+3mf6FvkO9P9vu+/fwlvWPtdedZzS0m+6xHPZKmJXsvVeoP/h8Rd/DQaXQBNeDs+/yMELuMLZqlEXYKmqayHtXI1trE9AcjyYaahcxOdkzcP66ozmqPuqnF2s7iu6NcGuCQceg2RVDrrv7SIIUELyEprhn+ykTNp6zrpqW2x8vVrlVj51/NJj800ek1vZYd70SZkB/1T1m5/a7+0Y+AhLgR/yM72OQJ6RqtVhiRQ/0HhjwCJ2AQs+9W1xW0oR+5fSm4K0L4EyKUI6O4yp4rbilslf1y2P/uQmDOcEygenO4012SgnGYYvbkEjeUXOkivfXQ3ykMitJI9bM8e6SafbHHm8qSSLxAIU8sx86bnsPB+1hjE3RAaBs7BeCMfOi1mi601j8SLUnHbF40/xAcMIenHQdGtTH/cWqao/zaCiWW9jtfKfXxzRHTZzOR40uWm/L6V0/32TfzGbPmeRYXCsBLY6sBp7BjJ+bYeukeDuCYlIJPQ4Zbu472yaDy8bi7uBRQQ8gSkxnaqg42rZUOJ7W+d0CL7zUYVVStDpyT2jKxpLNqjR/MFx70ApXjz2ZvgBUddZkyka6G1vQArDsAMOGuA/3IZvZmy4+l0J5KyAoqMfKkFUOX/SosOQDbQrIFT6srYX66M+UAKqoq0Txcv62/tBL1+f8TzKspLY8cyqxDzWeNKvIrIY0k/TCNkoQxtkqLixEZVC643JSQHru1C3FuWi8essgQxhjsBcJgwM9erezDYC3CAyyqo2Ga8zOUb5iGUUKD4Aw77oVWZ0ToS/mNW5dC3STzBw/xtMWl/xeX18bB/p88UfNYOHv6E8LfJyORlbYEuOLcZ4/psVEP6bP1zNS8nceX66z/LioG8/IrAwBDYNfe7xs+2Jh6YeR8ZTNw3IlKDM+9It3ZP4Bz79/uZsiLf/MB+s+M1o0+t7L/iAbfKr1p9SBJ0KEkfpq2NcbA5fglPArxuOsofEkzXmC1m/k+ElfZDdTJXVTLsmu2p9d8CzD2YRghBUOgo4LrcNR33ucM8c/2z0CjJ1GI7ZUGClBI4Ia3+NY2fV8mVPy6B3cWSoXBWqJzNbDNw1AfaWKl+FQ3IHsGb2toxDoQ5zRH0ZLj1jBrtfhuRLsxYDLwAWjBsO9UOlPzSzeT3r/70Py25RZDBvQ4MahaevWAhC/UjRkjsLuSuSwmLDQoUxCegtvdi84XFjbX/hi4Qbj2s/+S9qsf8uMDkaNBBcLzhXWEggBogtPLTJo/xJPQtcLW+dMSXjDaeNEGujTyojSCNCRmwaaJd1fUnrg7srmFM5iZ1Agt/0mtG8/6Um/CsJimT1udsifzU4VGGbjASHE2GJQqc9t04GhLlBRk3902W5R5hA0Xe+YPuZ6bh4HCGgC9etEW1Vi+pJFRkXtuTv7xfev8q4FHvGr578cevuikPpMfUVeE7FzXqLf+R37b8q4Ze3V/R6oU/KTAL5qsTYQIlei5W0lz/3P9g2IwLRKzleTi83joZ3ljkipqlec5LZQK9BUXMO/BGN/49ZPFekcNf/hxyvtwSBsEAAAA=";
//#endregion
//#region src/assets/logoPFT.webp
var logoPFT_default = "/assets/logoPFT-CfrPDnYl.webp";
//#endregion
//#region src/assets/manuele-therapie.webp
var manuele_therapie_default$2 = "/assets/manuele-therapie-BsvA94qD.webp";
//#endregion
//#region src/assets/medical-taping.webp
var medical_taping_default$2 = "/assets/medical-taping-B812IFdv.webp";
//#endregion
//#region src/assets/post-op-revalidatie.webp
var post_op_revalidatie_default$2 = "/assets/post-op-revalidatie-DPVYND8u.webp";
//#endregion
//#region src/assets/shockwave-therapie.webp
var shockwave_therapie_default$2 = "/assets/shockwave-therapie-CgTO-D09.webp";
//#endregion
//#region src/pages/NotFound.vue
var _sfc_main$1 = {
	__name: "NotFound",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, tm } = useI18n();
		const behandelingen = computed(() => tm("treatments.behandelingen").map((item) => ({
			behandeling: item.behandeling,
			slug: item.slug
		})));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "not-found py-5" }, _attrs))} data-v-000924ed><div class="container text-center py-lg-5" data-v-000924ed><p class="not-found-code" aria-hidden="true" data-v-000924ed>404</p><h1 data-v-000924ed>${ssrInterpolate(unref(t)("notFound.title"))}</h1><p class="mx-auto mb-4 fs-5" style="${ssrRenderStyle({ "max-width": "560px" })}" data-v-000924ed>${ssrInterpolate(unref(t)("notFound.text"))}</p><div class="d-flex flex-wrap justify-content-center gap-3 mb-5" data-v-000924ed>`);
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "/",
				class: "btn btn-brand"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("notFound.home"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("notFound.home")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "/contact",
				class: "btn btn-outline-brand"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("notFound.contact"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("notFound.contact")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><h2 class="not-found-subtitle" data-v-000924ed>${ssrInterpolate(unref(t)("notFound.treatments"))}</h2><ul class="list-unstyled d-flex flex-wrap justify-content-center gap-2 gap-md-3 mt-3 mb-0" data-v-000924ed><!--[-->`);
			ssrRenderList(behandelingen.value, (item) => {
				_push(`<li data-v-000924ed>`);
				_push(ssrRenderComponent(_component_RouterLink, {
					to: `/behandelingen/${item.slug}`,
					class: "not-found-link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.behandeling)}`);
						else return [createTextVNode(toDisplayString(item.behandeling), 1)];
					}),
					_: 2
				}, _parent));
				_push(`</li>`);
			});
			_push(`<!--]--></ul></div></section>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/NotFound.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var NotFound_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["__scopeId", "data-v-000924ed"]]);
//#endregion
//#region src/pages/BehandelingDetail.vue
var _sfc_main = {
	__name: "BehandelingDetail",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const { t, te, tm } = useI18n();
		const slug = computed(() => route.params.slug);
		const exists = computed(() => te(`${slug.value}.meta.title`));
		const images = /* #__PURE__ */ Object.assign({
			"/src/assets/Zorgverzekeraars.webp": Zorgverzekeraars_default,
			"/src/assets/background-TST_2.webp": background_TST_2_default,
			"/src/assets/background-TST_3.webp": background_TST_3_default,
			"/src/assets/copd.webp": copd_default$2,
			"/src/assets/dry-needling.webp": dry_needling_default$2,
			"/src/assets/fysio-training.webp": fysio_training_default$2,
			"/src/assets/fysio_3.webp": fysio_3_default,
			"/src/assets/fysio_4.webp": fysio_4_default,
			"/src/assets/logoPFT-no-text.webp": logoPFT_no_text_default,
			"/src/assets/logoPFT-trimmed.webp": logoPFT_trimmed_default,
			"/src/assets/logoPFT.webp": logoPFT_default,
			"/src/assets/manuele-therapie.webp": manuele_therapie_default$2,
			"/src/assets/medical-taping.webp": medical_taping_default$2,
			"/src/assets/post-op-revalidatie.webp": post_op_revalidatie_default$2,
			"/src/assets/shockwave-therapie.webp": shockwave_therapie_default$2
		});
		const imageSrc = computed(() => images[`/src/assets/${slug.value}.webp`] ?? null);
		const imageError = ref(false);
		watch(slug, () => {
			imageError.value = false;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			const _component_router_link = resolveComponent("router-link");
			if (exists.value) {
				_push(`<div${ssrRenderAttrs(_attrs)} data-v-014e71c4><section class="treatment-hero anim-fly-left is-visible" data-v-014e71c4><div class="container py-5" data-v-014e71c4><nav aria-label="breadcrumb" data-v-014e71c4><ol class="breadcrumb" data-v-014e71c4><li class="breadcrumb-item" data-v-014e71c4>`);
				_push(ssrRenderComponent(_component_RouterLink, { to: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Home`);
						else return [createTextVNode("Home")];
					}),
					_: 1
				}, _parent));
				_push(`</li><li class="breadcrumb-item" data-v-014e71c4>`);
				_push(ssrRenderComponent(_component_RouterLink, { to: "/#behandelingen" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(unref(t)("behandelingenOverzicht.title"))}`);
						else return [createTextVNode(toDisplayString(unref(t)("behandelingenOverzicht.title")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</li><li class="breadcrumb-item active" aria-current="page" data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.hero.title`))}</li></ol></nav><h1 data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.hero.title`))}</h1><p class="lead" style="${ssrRenderStyle({ "max-width": "640px" })}" data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.hero.subtitle`))}</p></div></section><section class="py-5" data-v-014e71c4><div class="container" data-v-014e71c4><h2 class="section-title mb-4" data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.intro.title`))}</h2><div style="${ssrRenderStyle({ "max-width": "800px" })}" data-v-014e71c4><!--[-->`);
				ssrRenderList(unref(tm)(`${slug.value}.intro.paragraphs`), (paragraph, i) => {
					_push(`<p class="fs-5" data-v-014e71c4>${ssrInterpolate(paragraph)}</p>`);
				});
				_push(`<!--]--></div></div></section><section class="dark-info-section" data-v-014e71c4><div class="container" data-v-014e71c4><div class="row align-items-center g-5" data-v-014e71c4><div class="col-lg-6 order-lg-2" data-v-014e71c4><div class="image-frame" data-v-014e71c4>`);
				if (!imageError.value) _push(`<img${ssrRenderAttr("src", imageSrc.value)}${ssrRenderAttr("alt", unref(t)(`${slug.value}.image.alt`))} class="section-image" data-v-014e71c4>`);
				else _push(`<div class="image-fallback" data-v-014e71c4><i class="bi bi-card-image" data-v-014e71c4></i></div>`);
				_push(`</div></div><div class="col-lg-6 order-lg-1" data-v-014e71c4><h2 data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.indications.title`))}</h2><!--[-->`);
				ssrRenderList(unref(tm)(`${slug.value}.indications.items`), (item, i) => {
					_push(`<div class="check-item" data-v-014e71c4><i class="bi bi-check2" data-v-014e71c4></i><span data-v-014e71c4>${ssrInterpolate(item)}</span></div>`);
				});
				_push(`<!--]--></div></div></div></section><section class="py-5" data-v-014e71c4><div class="container" data-v-014e71c4><div class="approach-callout mx-auto" data-v-014e71c4><p class="mb-0 fs-5" data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.approach.text`))}</p></div></div></section><section class="py-5 text-center" data-v-014e71c4><div class="container" data-v-014e71c4><h2 data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.cta.title`))}</h2><p class="mx-auto mb-4" style="${ssrRenderStyle({ "max-width": "560px" })}" data-v-014e71c4>${ssrInterpolate(unref(t)(`${slug.value}.cta.text`))}</p>`);
				_push(ssrRenderComponent(_component_router_link, {
					to: "/contact",
					class: "btn btn-brand"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(unref(t)(`${slug.value}.cta.button`))}`);
						else return [createTextVNode(toDisplayString(unref(t)(`${slug.value}.cta.button`)), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></section></div>`);
			} else _push(ssrRenderComponent(NotFound_default, _attrs, null, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/pages/BehandelingDetail.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
//#region src/router.js
var routes = [
	{
		path: "/",
		component: Home_default,
		meta: { seo: "home" }
	},
	{
		path: "/contact",
		component: Contact_default,
		meta: { seo: "contact" }
	},
	{
		path: "/overmij",
		component: OverMij_default,
		meta: { seo: "overmij" }
	},
	{
		path: "/informatie",
		component: Informatie_default,
		meta: { seo: "informatie" }
	},
	{
		path: "/privacy",
		component: _sfc_main$11,
		meta: { seo: "privacy" }
	},
	{
		path: "/behandelingen/:slug",
		component: /* @__PURE__ */ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-014e71c4"]])
	},
	{
		path: "/:pathMatch(.*)*",
		component: NotFound_default
	}
];
function smoothScrollTo(element, offset = 80, duration = 800) {
	const targetY = element.getBoundingClientRect().top + window.scrollY - offset;
	const startY = window.scrollY;
	const distance = targetY - startY;
	let startTime = null;
	function step(timestamp) {
		if (!startTime) startTime = timestamp;
		const elapsed = timestamp - startTime;
		const progress = Math.min(elapsed / duration, 1);
		const ease = progress < .5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
		window.scrollTo(0, startY + distance * ease);
		if (progress < 1) requestAnimationFrame(step);
	}
	requestAnimationFrame(step);
}
function scrollBehavior(to, from) {
	if (to.path !== from.path) {
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
		if (to.hash) return new Promise((resolve) => {
			setTimeout(() => {
				const el = document.querySelector(to.hash);
				if (el) smoothScrollTo(el, 80, 800);
				resolve(false);
			}, 100);
		});
		return {
			top: 0,
			behavior: "instant"
		};
	}
	if (to.hash) {
		const el = document.querySelector(to.hash);
		if (el) smoothScrollTo(el, 80, 800);
		return false;
	}
	return {
		top: 0,
		behavior: "instant"
	};
}
//#endregion
//#region src/locales/en/aboutme.json
var aboutme_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => aboutme_default$1,
	eyebrow: () => eyebrow$1,
	name: () => name$1,
	quote: () => quote$1,
	quoteAuthor: () => quoteAuthor$1,
	stats: () => stats$1,
	story: () => story$1,
	title: () => title$13
});
var title$13 = "HI, I'M";
var name$1 = "WOUTER SMOORS";
var eyebrow$1 = "Manual Therapist, MSc.";
var stats$1 = [
	{
		"number": "5+",
		"label": "years of experience"
	},
	{
		"number": "800+",
		"label": "patients treated"
	},
	{
		"number": "5.0★",
		"label": "average rating"
	},
	{
		"number": "100%",
		"label": "health insurers accepted"
	}
];
var quote$1 = "Progress doesn't require a perfect plan, just the discipline to keep building.";
var quoteAuthor$1 = "— Wouter Smoors, MSc Physiotherapy";
var story$1 = {
	"title": "My",
	"highlight": "Story",
	"paragraph1": "After completing my Physiotherapy degree at Saxion University of Applied Sciences in Enschede, I deepened my expertise with a Master's in Manual Therapy at SOMT University in Amersfoort. There, I learned to look beyond just the site of a patient's pain and focus on identifying the underlying cause of the complaint.",
	"paragraph2": "I also spent many years competing in gymnastics at a high level with Borne '28. That athletic background has strongly shaped how I think about movement, physical strain, and recovery. I understand how important it is to trust your body, especially when pain or injury is holding you back."
};
var aboutme_default$1 = {
	title: title$13,
	name: name$1,
	eyebrow: eyebrow$1,
	stats: stats$1,
	quote: quote$1,
	quoteAuthor: quoteAuthor$1,
	story: story$1
};
//#endregion
//#region src/locales/en/behandelingenOverzicht.json
var behandelingenOverzicht_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => behandelingenOverzicht_default$1,
	notFound: () => notFound$3,
	readMore: () => readMore$3,
	subtitle: () => subtitle$5,
	title: () => title$12
});
var title$12 = "Our Treatments";
var subtitle$5 = "Discover our six treatments and find out which approach best suits your complaint.";
var readMore$3 = "Learn More";
var notFound$3 = {
	"title": "Treatment Not Found",
	"text": "This treatment doesn't exist or has been moved.",
	"back": "View All Treatments"
};
var behandelingenOverzicht_default$1 = {
	title: title$12,
	subtitle: subtitle$5,
	readMore: readMore$3,
	notFound: notFound$3
};
//#endregion
//#region src/locales/en/common.json
var common_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => common_default$1,
	footer: () => footer$1,
	navbar: () => navbar$1,
	openingstijden: () => openingstijden$1,
	siteData: () => siteData$1
});
var siteData$1 = {
	"businessName": "Performance Fysio Twente",
	"owner": "Wouter Smoors",
	"ownerTitle": "Manual Therapist, MSc.",
	"address": {
		"street": "Rigtersbleek-Aalten 35",
		"postalCode": "7521 RA",
		"city": "Enschede",
		"country": "Netherlands"
	},
	"phone": "06 27500183",
	"email": "info{'@'}performancefysiotwente.com",
	"kvk": "42064201",
	"instagram": "https://instagram.com/performancefysiotwente",
	"facebook": "https://www.facebook.com/people/Performancefysiotwente/61591061873372/"
};
var footer$1 = {
	"behandelingen": { "title": "Treatments" },
	"contactFooter": { "title": "Contact Details" },
	"bottom": {
		"copyright": "© 2026 Performance Fysio Twente. All rights reserved.",
		"privacyLink": "Privacy Policy"
	}
};
var navbar$1 = {
	"links": {
		"behandelingen": "Treatments",
		"tarieven": "Rates",
		"informatie": "Information",
		"overMij": "About Me"
	},
	"cta": "Book Appointment"
};
var openingstijden$1 = {
	"title": "opening hours",
	"items": [
		{
			"dag": "Monday",
			"tijd": "09:00 - 21:00"
		},
		{
			"dag": "Tuesday",
			"tijd": "09:00 - 21:00"
		},
		{
			"dag": "Wednesday",
			"tijd": "09:00 - 21:00"
		},
		{
			"dag": "Thursday",
			"tijd": "09:00 - 21:00"
		},
		{
			"dag": "Friday",
			"tijd": "09:00 - 21:00"
		},
		{
			"dag": "Saturday",
			"tijd": "09:00 - 21:00"
		}
	]
};
var common_default$1 = {
	siteData: siteData$1,
	footer: footer$1,
	navbar: navbar$1,
	openingstijden: openingstijden$1
};
//#endregion
//#region src/locales/en/contact.json
var contact_exports$1 = /* @__PURE__ */ __exportAll({
	adresLabel: () => adresLabel$1,
	default: () => contact_default$1,
	form: () => form$1,
	highlight: () => highlight$5,
	phoneLabel: () => phoneLabel$1,
	phonePlaceholder: () => phonePlaceholder$1,
	title: () => title$11
});
var title$11 = "PLAN YOUR";
var highlight$5 = "APPOINTMENT";
var phoneLabel$1 = "phone";
var phonePlaceholder$1 = "06 12345678";
var adresLabel$1 = "address";
var form$1 = {
	"firstName": "First Name",
	"firstNamePlaceholder": "First Name",
	"lastName": "Last Name",
	"lastNamePlaceholder": "Last Name",
	"email": "Email",
	"emailPlaceholder": "name{'@'}email.com",
	"complaint": "Complaint",
	"complaintPlaceholder": "Briefly describe your complaint...",
	"agree": "I agree to the",
	"privacyPolicy": "privacy policy",
	"sending": "Sending...",
	"submit": "Request Appointment →"
};
var contact_default$1 = {
	title: title$11,
	highlight: highlight$5,
	phoneLabel: phoneLabel$1,
	phonePlaceholder: phonePlaceholder$1,
	adresLabel: adresLabel$1,
	form: form$1
};
//#endregion
//#region src/locales/en/copd.json
var copd_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$15,
	card: () => card$15,
	cta: () => cta$15,
	default: () => copd_default$1,
	hero: () => hero$17,
	image: () => image$15,
	indications: () => indications$15,
	intro: () => intro$15,
	meta: () => meta$15
});
var meta$15 = {
	"title": "Cardiopulmonary & Vascular Physiotherapy | Performance Fysiotherapie Twente",
	"description": "Cardiopulmonary and vascular physiotherapy at Performance Fysiotherapie Twente: safely building fitness and recovery for heart, vascular, and lung conditions."
};
var card$15 = {
	"title": "Cardiopulmonary & Vascular Physiotherapy",
	"description": "Guidance for heart, vascular, and lung conditions, focused on fitness, breathing, and independence."
};
var image$15 = { "alt": "Physiotherapist guiding a patient through fitness training for heart, vascular, and lung conditions" };
var hero$17 = {
	"title": "Cardiopulmonary & Vascular Physiotherapy",
	"subtitle": "Specialized guidance for heart, vascular, and lung conditions"
};
var intro$15 = {
	"title": "What is cardiopulmonary and vascular physiotherapy?",
	"paragraphs": [
		"Cardiopulmonary and vascular physiotherapy is a specialized form of physiotherapy for people with conditions affecting the heart, blood vessels, or lungs. The guidance focuses on improving fitness, reducing breathlessness and fatigue, and increasing independence in daily life.",
		"Treatment may include fitness and strength training, breathing exercises, advice on managing energy levels, and support in safely building up activity. The exercises are tailored to your health, physical capacity, and personal goals.",
		"Where needed, treatment is coordinated with your GP, pulmonologist, cardiologist, or other healthcare providers involved in your care."
	]
};
var indications$15 = {
	"title": "What complaints can we help with?",
	"items": [
		"COPD and other chronic lung conditions",
		"Asthma or recurring breathlessness",
		"Reduced fitness due to a heart or lung condition",
		"Recovery after a heart attack, heart surgery, or hospital stay",
		"Heart failure or coronary artery disease",
		"Intermittent claudication (leg pain from narrowed blood vessels)",
		"Shortness of breath and difficulty with everyday exertion",
		"Uncertainty about resuming exercise or sports"
	]
};
var approach$15 = { "text": "At Performance Fysiotherapie Twente, we guide you in safely and purposefully building up your fitness and physical capacity. Together, we work toward greater confidence in movement and the most independent daily functioning possible." };
var cta$15 = {
	"title": "Want to know more about cardiopulmonary and vascular physiotherapy?",
	"text": "Get in touch to discuss how we can safely support your fitness and recovery.",
	"button": "Book an Appointment"
};
var copd_default$1 = {
	meta: meta$15,
	card: card$15,
	image: image$15,
	hero: hero$17,
	intro: intro$15,
	indications: indications$15,
	approach: approach$15,
	cta: cta$15
};
//#endregion
//#region src/locales/en/dry-needling.json
var dry_needling_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$14,
	card: () => card$14,
	cta: () => cta$14,
	default: () => dry_needling_default$1,
	hero: () => hero$16,
	image: () => image$14,
	indications: () => indications$14,
	intro: () => intro$14,
	meta: () => meta$14
});
var meta$14 = {
	"title": "Dry Needling | Performance Fysiotherapie Twente",
	"description": "Dry needling at Performance Fysiotherapie Twente: treatment of myofascial trigger points as part of a personalized treatment plan."
};
var card$14 = {
	"title": "Dry Needling",
	"description": "Treatment of tight muscles and trigger points using a thin needle, combined with exercise therapy."
};
var image$14 = { "alt": "Physiotherapist performing dry needling on a patient" };
var hero$16 = {
	"title": "Dry Needling",
	"subtitle": "Targeted treatment of tight muscles and trigger points"
};
var intro$14 = {
	"title": "What is dry needling?",
	"paragraphs": [
		"Dry needling is a physiotherapy technique in which a thin, sterile needle is used to treat tight or sensitive spots in a muscle. These spots are often called myofascial trigger points and can cause local or referred pain.",
		"When the needle reaches a sensitive spot, the muscle may briefly twitch or tighten. Afterward, the muscle can feel temporarily less tense, making movement easier. No fluid or medication is injected.",
		"Dry needling is usually not used as a stand-alone treatment. It's combined with exercises, movement advice, and a gradual build-up of activity to support lasting recovery."
	]
};
var indications$14 = {
	"title": "What complaints can we help with?",
	"items": [
		"Muscle pain and stiffness",
		"Neck and shoulder complaints",
		"Headaches where tense neck or shoulder muscles play a role",
		"Lower back pain",
		"Hip and buttock complaints",
		"Calf and thigh complaints",
		"Overuse injuries and sports injuries",
		"Restricted movement due to increased muscle tension"
	]
};
var approach$14 = { "text": "At Performance Fysiotherapie Twente, we first assess whether tight or sensitive muscles are actually contributing to your complaints. When dry needling is appropriate, we use it in a targeted way as part of a personalized treatment plan." };
var cta$14 = {
	"title": "Want to know more about dry needling?",
	"text": "Wondering if dry needling is right for your complaints? Feel free to get in touch.",
	"button": "Book an Appointment"
};
var dry_needling_default$1 = {
	meta: meta$14,
	card: card$14,
	image: image$14,
	hero: hero$16,
	intro: intro$14,
	indications: indications$14,
	approach: approach$14,
	cta: cta$14
};
//#endregion
//#region src/locales/en/faq.json
var faq_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => faq_default$1,
	questions: () => questions$1,
	subtitle: () => subtitle$4,
	title: () => title$10
});
var title$10 = "Frequently Asked Questions";
var subtitle$4 = "Here you'll find answers to the questions we're asked most often.";
var questions$1 = [
	{
		"question": "How can I book an appointment?",
		"answer": "You can easily get in touch with me through the contact form or by phone. Together we'll find the appointment that suits you best."
	},
	{
		"question": "How long does a treatment take?",
		"answer": "The length of a treatment varies depending on the treatment and your personal situation. You'll receive more information about this when booking your appointment."
	},
	{
		"question": "How often will I need treatment?",
		"answer": "This depends on your personal situation and the goal of the treatment. We'll discuss what works best for you during your first appointment."
	},
	{
		"question": "Can I still cancel or reschedule my appointment?",
		"answer": "Yes, in most cases it's possible to cancel or reschedule an appointment. Please get in touch as soon as possible to do so."
	},
	{
		"question": "What should I bring to my appointment?",
		"answer": "In most cases, you don't need to bring anything special. If something specific is needed for your treatment, I'll let you know in advance."
	},
	{
		"question": "Can I ask questions during a treatment?",
		"answer": "Of course. It's important to me that you feel comfortable and understand what's happening during the treatment, so feel free to ask questions at any time."
	},
	{
		"question": "Are the treatments suitable for everyone?",
		"answer": "Not every treatment is suitable for everyone. During an initial conversation, we'll discuss your situation and determine which treatment is safe and appropriate for you."
	},
	{
		"question": "What if I'm not sure yet which treatment I need?",
		"answer": "That's not a problem. We can discuss your wishes and expectations together, after which I can advise you on the most suitable treatment."
	}
];
var faq_default$1 = {
	title: title$10,
	subtitle: subtitle$4,
	questions: questions$1
};
//#endregion
//#region src/locales/en/fysio-training.json
var fysio_training_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$13,
	card: () => card$13,
	cta: () => cta$13,
	default: () => fysio_training_default$1,
	hero: () => hero$15,
	image: () => image$13,
	indications: () => indications$13,
	intro: () => intro$13,
	meta: () => meta$13
});
var meta$13 = {
	"title": "Physio Training | Performance Fysiotherapie Twente",
	"description": "Physio training at Performance Fysiotherapie Twente: a personalized training program focused on strength, fitness, and lasting recovery."
};
var card$13 = {
	"title": "Physio Training",
	"description": "Goal-oriented, supervised exercise therapy tailored to strength, fitness, and movement control."
};
var image$13 = { "alt": "Physiotherapist guiding a patient during physio training" };
var hero$15 = {
	"title": "Physio Training",
	"subtitle": "Goal-oriented exercise therapy under professional guidance"
};
var intro$13 = {
	"title": "What is physio training?",
	"paragraphs": [
		"Physio training is goal-oriented exercise therapy guided by a physiotherapist. The training is tailored to your complaints, physical capacity, and personal goals, and can focus on strength, fitness, mobility, stability, and movement control.",
		"During training, you'll learn how to move safely and how to build up your activity level step by step. This can help you carry out daily activities, work, sports, or hobbies again with more confidence.",
		"Physio training can be part of a treatment program, but it can also be used as a follow-up when you want to continue working independently on your recovery and physical capacity after regular treatment."
	]
};
var indications$13 = {
	"title": "What complaints can we help with?",
	"items": [
		"Recovery after an injury or period of inactivity",
		"Recurring back, neck, or joint complaints",
		"Reduced muscle strength, fitness, or stability",
		"Building back up after surgery or medical treatment",
		"Support in returning to work or sports",
		"Uncertainty or fear related to movement",
		"Chronic complaints where staying active is important",
		"Need for a personalized, safe training program"
	]
};
var approach$13 = { "text": "At Performance Fysiotherapie Twente, we create a personalized training program based on what you want to be able to do again. We track your progress, adjust exercises as needed, and work toward moving and training as independently as possible." };
var cta$13 = {
	"title": "Want to know more about physio training?",
	"text": "Get in touch to discuss how a personalized training program can help you.",
	"button": "Book an Appointment"
};
var fysio_training_default$1 = {
	meta: meta$13,
	card: card$13,
	image: image$13,
	hero: hero$15,
	intro: intro$13,
	indications: indications$13,
	approach: approach$13,
	cta: cta$13
};
//#endregion
//#region src/locales/en/home.json
var home_exports$1 = /* @__PURE__ */ __exportAll({
	behandelingen: () => behandelingen$3,
	default: () => home_default$1,
	hero: () => hero$14,
	info: () => info$1
});
var hero$14 = {
	"titleLine1": "START",
	"titleHighlight": "YOUR",
	"titleLine2": "RECOVERY.",
	"intro": "No cookie-cutter treatments. I offer results-driven physiotherapy and sports rehabilitation for active people. Come back stronger than ever.",
	"ctaPrimary": "Start Your Recovery",
	"ctaSecondary": "See My Approach",
	"eyebrow": "Physio in Enschede"
};
var behandelingen$3 = {
	"titlePre": "MY",
	"titleHighlight": "EXPERTISE"
};
var info$1 = {
	"titleLine1": "NOT JUST TREATING SYMPTOMS,",
	"titleLine2": "BUT TACKLING ROOT CAUSES.",
	"text": "At Performance Fysio Twente, I don't believe in endless massages that get you nowhere. I analyze the cause of your complaint, build a focused plan, and actively work toward your recovery — so you can reach your goals.",
	"items": [
		"Appointment within 1 week (evening slots available)",
		"High-end training facility for optimal rehabilitation",
		"Contracts with all Dutch health insurers"
	],
	"cta": "Get Fit Again"
};
var home_default$1 = {
	hero: hero$14,
	behandelingen: behandelingen$3,
	info: info$1
};
//#endregion
//#region src/locales/en/informatie.json
var informatie_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => informatie_default$1,
	highlight: () => highlight$4,
	huisregels: () => huisregels$1,
	klachten: () => klachten$1,
	subtitle: () => subtitle$3,
	tabs: () => tabs$1,
	title: () => title$9
});
var title$9 = "Practice";
var highlight$4 = "information";
var subtitle$3 = "Complaints Procedure & House Rules";
var tabs$1 = {
	"klachten": "Complaints Procedure",
	"huisregels": "House Rules"
};
var klachten$1 = {
	"title": "Complaints Procedure",
	"sections": {
		"doel": {
			"title": "1. Purpose",
			"text": "We strive to provide high-quality care and satisfied clients. Even so, there may be times when you're not happy with something. We take complaints seriously and work together with you to find a solution."
		},
		"bespreek": {
			"title": "2. Discuss Your Complaint",
			"text": "First discuss your complaint with your physiotherapist. In most cases, this resolves the issue right away."
		},
		"formeel": {
			"title": "3. Formal Complaint",
			"text": "If necessary, you can submit a written complaint including your details, the date, and a description of the issue."
		},
		"extern": {
			"title": "4. External Complaints Committee",
			"text": "If you remain unsatisfied, you can contact an independent complaints officer."
		},
		"vertrouwelijk": {
			"title": "5. Confidentiality",
			"text": "All complaints are handled confidentially in accordance with GDPR."
		}
	}
};
var huisregels$1 = {
	"title": "House Rules",
	"sections": {
		"algemeen": {
			"title": "1. General",
			"items": [
				"Please arrive 5-10 minutes before your appointment.",
				"Respect the quiet atmosphere of the practice.",
				"Follow staff instructions."
			]
		},
		"afspraken": {
			"title": "2. Appointments",
			"items": [
				"Cancel at least 24 hours in advance.",
				"Late cancellations may be charged.",
				"Arriving late may shorten your treatment time."
			]
		},
		"hygiene": {
			"title": "3. Hygiene",
			"items": ["Arrive clean for your treatment.", "Wear suitable clothing."]
		},
		"privacy": {
			"title": "4. Privacy & Conduct",
			"items": [
				"Respect other clients.",
				"No photos/video without permission.",
				"Your data is handled confidentially."
			]
		},
		"betaling": {
			"title": "5. Payment",
			"items": ["Invoices must be paid on time.", "Check your coverage with your health insurer."]
		},
		"veiligheid": {
			"title": "6. Safety",
			"items": ["Follow instructions during exercises.", "The practice is not responsible for loss or theft."]
		}
	}
};
var informatie_default$1 = {
	title: title$9,
	highlight: highlight$4,
	subtitle: subtitle$3,
	tabs: tabs$1,
	klachten: klachten$1,
	huisregels: huisregels$1
};
//#endregion
//#region src/locales/en/manuele-therapie.json
var manuele_therapie_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$12,
	card: () => card$12,
	cta: () => cta$12,
	default: () => manuele_therapie_default$1,
	hero: () => hero$13,
	image: () => image$12,
	indications: () => indications$12,
	intro: () => intro$12,
	meta: () => meta$12
});
var meta$12 = {
	"title": "Manual Therapy | Performance Fysiotherapie Twente",
	"description": "Manual therapy at Performance Fysiotherapie Twente: targeted treatment of neck, back, and joint complaints by a specialized manual therapist."
};
var card$12 = {
	"title": "Manual Therapy",
	"description": "Targeted treatment of spinal and joint complaints through mobilizations and exercise therapy."
};
var image$12 = { "alt": "Physiotherapist performing manual therapy on a patient" };
var hero$13 = {
	"title": "Manual Therapy",
	"subtitle": "Assessment and treatment of spinal and joint complaints"
};
var intro$12 = {
	"title": "What is manual therapy?",
	"paragraphs": [
		"Manual therapy focuses on assessing and treating complaints of the spine and the joints of the arms and legs. A manual therapist looks not only at the spot where you feel pain, but also examines how you move and which factors might be contributing to the onset or persistence of your complaints.",
		"Treatment can include targeted mobilizations, exercises, advice, and guidance in building back up to daily activities or sports. The goal is to improve your freedom of movement, reduce pain, and help you move with confidence again.",
		"A manual therapist has completed a specialized Master's degree in manual therapy following their physiotherapy training."
	]
};
var indications$12 = {
	"title": "What complaints can we help with?",
	"items": [
		"Headaches and neck pain, sometimes combined with a stiff upper back",
		"Neck pain, with or without radiating pain into the arm",
		"Complaints of the upper back, ribs, or chest",
		"Lower back pain, possibly radiating into the leg",
		"Shoulder complaints, sometimes combined with neck complaints",
		"Pain and stiffness from a frozen shoulder",
		"Hip or elbow complaints",
		"Certain types of dizziness related to neck movement"
	]
};
var approach$12 = { "text": "At Performance Fysiotherapie Twente, you can turn to us for manual therapy in Twente. We carefully investigate the possible source of your complaints and work with you to create a treatment plan that fits your situation and goals." };
var cta$12 = {
	"title": "Want to know more about manual therapy?",
	"text": "Feel free to get in touch to discuss whether manual therapy is a good fit for your complaints.",
	"button": "Book an Appointment"
};
var manuele_therapie_default$1 = {
	meta: meta$12,
	card: card$12,
	image: image$12,
	hero: hero$13,
	intro: intro$12,
	indications: indications$12,
	approach: approach$12,
	cta: cta$12
};
//#endregion
//#region src/locales/en/medical-taping.json
var medical_taping_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$11,
	card: () => card$11,
	cta: () => cta$11,
	default: () => medical_taping_default$1,
	hero: () => hero$12,
	image: () => image$11,
	indications: () => indications$11,
	intro: () => intro$11,
	meta: () => meta$11
});
var meta$11 = {
	"title": "Medical Taping | Performance Fysiotherapie Twente",
	"description": "Medical taping at Performance Fysiotherapie Twente: elastic tape as a functional addition to exercise therapy and advice."
};
var card$11 = {
	"title": "Medical Taping",
	"description": "Support for muscles and joints with elastic tape, as a complement to active treatment."
};
var image$11 = { "alt": "Physiotherapist applying medical tape to a patient" };
var hero$12 = {
	"title": "Medical Taping",
	"subtitle": "Temporary support for muscles and joints with elastic tape"
};
var intro$11 = {
	"title": "What is medical taping?",
	"paragraphs": [
		"Medical taping is a treatment method in which elastic tape is applied to the skin. The tape moves with the body and can temporarily support muscles, joints and other tissues without fully restricting movement.",
		"The tape continuously provides stimuli to the skin. Some people experience temporarily less pain, better movement control or a greater sense of support during daily activities or sports.",
		"Medical taping is usually not a stand-alone treatment. The tape is used as a complement to exercises, advice and the gradual build-up of your capacity to handle load."
	]
};
var indications$11 = {
	"title": "What complaints can we help with?",
	"items": [
		"Muscle pain and muscle tension",
		"Sports injuries and overuse complaints",
		"Neck, shoulder and back complaints",
		"Knee, ankle and foot complaints",
		"Irritation of tendons or muscles",
		"A temporary feeling of instability around a joint",
		"Posture and movement problems",
		"Temporary swelling or fluid retention"
	]
};
var approach$11 = { "text": "At Performance Fysiotherapie Twente, we only use medical taping when it is a meaningful addition to your treatment. We first investigate which factors influence your complaints, and where needed we combine the tape with active exercise and targeted advice." };
var cta$11 = {
	"title": "Want to know more about medical taping?",
	"text": "Curious whether medical taping could complement your treatment? Feel free to get in touch.",
	"button": "Book an appointment"
};
var medical_taping_default$1 = {
	meta: meta$11,
	card: card$11,
	image: image$11,
	hero: hero$12,
	intro: intro$11,
	indications: indications$11,
	approach: approach$11,
	cta: cta$11
};
//#endregion
//#region src/locales/en/notFound.json
var notFound_exports$1 = /* @__PURE__ */ __exportAll({
	contact: () => contact$3,
	default: () => notFound_default$1,
	home: () => home$3,
	text: () => text$3,
	title: () => title$8,
	treatments: () => treatments$1
});
var title$8 = "Page not found";
var text$3 = "This page no longer exists or the address is not quite right. Head back to the homepage or take a look at one of our treatments.";
var home$3 = "Back to homepage";
var contact$3 = "Book an appointment";
var treatments$1 = "Our treatments";
var notFound_default$1 = {
	title: title$8,
	text: text$3,
	home: home$3,
	contact: contact$3,
	treatments: treatments$1
};
//#endregion
//#region src/locales/en/post-op-revalidatie.json
var post_op_revalidatie_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$10,
	card: () => card$10,
	cta: () => cta$10,
	default: () => post_op_revalidatie_default$1,
	hero: () => hero$11,
	image: () => image$10,
	indications: () => indications$10,
	intro: () => intro$10,
	meta: () => meta$10
});
var meta$10 = {
	"title": "Post-Surgery Physiotherapy | Performance Fysiotherapie Twente",
	"description": "Post-surgery rehabilitation at Performance Fysiotherapie Twente: a personalized recovery program tailored to your surgery and rehabilitation."
};
var card$10 = {
	"title": "Post-Surgery Physiotherapy",
	"description": "Personalized rehabilitation guidance after surgery, tailored to your recovery journey."
};
var image$10 = { "alt": "Physiotherapist guiding a patient through rehabilitation after surgery" };
var hero$11 = {
	"title": "Post-Surgery Physiotherapy",
	"subtitle": "Safe and responsible recovery after surgery"
};
var intro$10 = {
	"title": "What is post-surgery physiotherapy?",
	"paragraphs": [
		"After surgery, your body needs time to recover. Physiotherapy helps you move safely and responsibly again, building up daily activities step by step.",
		"Treatment is tailored to the surgery you've had, the instructions from your treating specialist, and your personal goals. Depending on the stage of recovery, guidance may include exercises for mobility, muscle strength, stability, walking, and returning to work or sports.",
		"Throughout rehabilitation, we regularly evaluate how recovery is progressing. The level of activity is adjusted based on how your body responds and in line with the hospital's rehabilitation protocol."
	]
};
var indications$10 = {
	"title": "What complaints can we help with?",
	"items": [
		"Recovery after knee or hip surgery",
		"Rehabilitation after a knee or hip replacement",
		"Recovery after shoulder surgery or a shoulder replacement",
		"Rehabilitation after surgery for a bone fracture",
		"Stiffness, loss of strength, or swelling after surgery",
		"Difficulty walking, climbing stairs, or daily activities",
		"Support in gradually stopping the use of crutches or other aids",
		"Building back up to work, sports, or hobbies"
	]
};
var approach$10 = { "text": "At Performance Fysiotherapie Twente, you'll receive a personalized rehabilitation program tailored to your surgery, starting point, and goals. Where needed, we coordinate treatment with the orthopedic surgeon, GP, or other healthcare providers involved in your care." };
var cta$10 = {
	"title": "Want to know more about rehabilitation after surgery?",
	"text": "Get in touch to discuss your rehabilitation journey.",
	"button": "Book an Appointment"
};
var post_op_revalidatie_default$1 = {
	meta: meta$10,
	card: card$10,
	image: image$10,
	hero: hero$11,
	intro: intro$10,
	indications: indications$10,
	approach: approach$10,
	cta: cta$10
};
//#endregion
//#region src/locales/en/pre-op-revalidatie.json
var pre_op_revalidatie_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$9,
	card: () => card$9,
	cta: () => cta$9,
	default: () => pre_op_revalidatie_default$1,
	hero: () => hero$10,
	image: () => image$9,
	indications: () => indications$9,
	intro: () => intro$9,
	meta: () => meta$9
});
var meta$9 = {
	"title": "Pre-op rehabilitation | Performance Fysiotherapie Twente",
	"description": "Pre-op rehabilitation at Performance Fysiotherapie Twente: a personal training program to prepare you optimally for your surgery and build up more effectively afterwards."
};
var card$9 = {
	"title": "Pre-op rehabilitation",
	"description": "Personal training and guidance before your surgery, focused on strength, fitness, and a good start to your recovery."
};
var image$9 = { "alt": "Physiotherapist guiding a patient during training in preparation for surgery" };
var hero$10 = {
	"title": "Pre-op rehabilitation",
	"subtitle": "Go into your surgery well prepared"
};
var intro$9 = {
	"title": "What is pre-op rehabilitation?",
	"paragraphs": [
		"Pre-op rehabilitation, also known as prehabilitation, is physiotherapy in the period leading up to a planned surgery. The goal is to prepare your body as well as possible, so you start your surgery from a better position.",
		"During the sessions, we work on muscle strength, fitness, mobility, and stability. We also often practice things that become important after the surgery, such as using crutches, getting out of bed or a chair, and climbing stairs safely. You will also receive an explanation of what to expect after the surgery.",
		"Good preparation can help you approach the surgery with more confidence and build up your recovery afterwards in a more targeted way. The training is tailored to your complaints, your capacity, and the instructions of the treating specialist."
	]
};
var indications$9 = {
	"title": "Who is it suitable for?",
	"items": [
		"A planned knee or hip operation, such as a knee or hip replacement",
		"A planned shoulder operation",
		"A planned cruciate ligament reconstruction",
		"A planned back operation",
		"Reduced muscle strength or fitness due to long-term pain or complaints",
		"Stiffness or limited mobility of the joint",
		"Uncertainty or tension about the surgery and recovery",
		"The wish to actively contribute to a smooth recovery"
	]
};
var approach$9 = { "text": "At Performance Fysiotherapie Twente, we create a personal program that fits your surgery, your starting level, and the time you have left before the procedure. After the surgery, we can seamlessly continue with rehabilitation, so you are guided by a therapist who already knows you and your situation." };
var cta$9 = {
	"title": "Want to know more about pre-op rehabilitation?",
	"text": "Are you on the waiting list or is your surgery scheduled? Contact us to discuss how you can prepare as well as possible.",
	"button": "Book an appointment"
};
var pre_op_revalidatie_default$1 = {
	meta: meta$9,
	card: card$9,
	image: image$9,
	hero: hero$10,
	intro: intro$9,
	indications: indications$9,
	approach: approach$9,
	cta: cta$9
};
//#endregion
//#region src/locales/en/pricing.json
var pricing_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => pricing_default$1,
	items: () => items$1,
	tableHeaderBehandeling: () => tableHeaderBehandeling$1,
	tableHeaderPrice: () => tableHeaderPrice$1,
	titleHighlight: () => titleHighlight$3,
	titlePre: () => "Our"
});
var titleHighlight$3 = "Rates";
var tableHeaderBehandeling$1 = "Treatment";
var tableHeaderPrice$1 = "Rate";
var items$1 = [
	{
		"omschrijving": "Physiotherapy session at the practice",
		"price": "47.80"
	},
	{
		"omschrijving": "Manual therapy session at the practice",
		"price": "58.80"
	},
	{
		"omschrijving": "Group session specific treatment",
		"price": "42.50"
	},
	{
		"omschrijving": "Screening, intake and examination",
		"price": "58.80"
	},
	{
		"omschrijving": "Intake and examination after referral",
		"price": "52.80"
	},
	{
		"omschrijving": "Surcharge for at-home treatment",
		"price": "18.40"
	}
];
var pricing_default$1 = {
	titlePre: "Our",
	titleHighlight: titleHighlight$3,
	tableHeaderBehandeling: tableHeaderBehandeling$1,
	tableHeaderPrice: tableHeaderPrice$1,
	items: items$1
};
//#endregion
//#region src/locales/en/seo.json
var seo_exports$1 = /* @__PURE__ */ __exportAll({
	contact: () => contact$2,
	default: () => seo_default$1,
	home: () => home$2,
	informatie: () => informatie$1,
	notFound: () => notFound$2,
	overmij: () => overmij$1,
	privacy: () => privacy$1
});
var home$2 = {
	"title": "Physiotherapy Enschede - Performance Fysiotherapie Twente",
	"description": "Effective physiotherapy and sports rehabilitation in Enschede. Appointments usually within 1 week, contracts with all Dutch health insurers. Start your recovery today!"
};
var contact$2 = {
	"title": "Book an Appointment in Enschede | Performance Fysiotherapie Twente",
	"description": "Book your appointment at Performance Fysiotherapie Twente, Rigtersbleek-Aalten 35, Enschede. Call 06 27500183 or use the form. Evening appointments available."
};
var overmij$1 = {
	"title": "About Wouter Smoors, Manual Therapist Enschede | Performance Fysiotherapie Twente",
	"description": "Meet Wouter Smoors, manual therapist (MSc) and sports physiotherapist in Enschede. Result-driven care that addresses the cause of your complaint."
};
var informatie$1 = {
	"title": "Practice Information: Complaints Procedure and House Rules | Performance Fysiotherapie Twente",
	"description": "Practice information for Performance Fysiotherapie Twente in Enschede: the complaints procedure and house rules."
};
var privacy$1 = {
	"title": "Privacy Statement | Performance Fysiotherapie Twente",
	"description": "Read how Performance Fysiotherapie Twente in Enschede handles your personal and patient data."
};
var notFound$2 = {
	"title": "Page Not Found | Performance Fysiotherapie Twente",
	"description": "This page does not exist (anymore). View our treatments or contact Performance Fysiotherapie Twente in Enschede."
};
var seo_default$1 = {
	home: home$2,
	contact: contact$2,
	overmij: overmij$1,
	informatie: informatie$1,
	privacy: privacy$1,
	notFound: notFound$2
};
//#endregion
//#region src/locales/en/shockwave-therapie.json
var shockwave_therapie_exports$1 = /* @__PURE__ */ __exportAll({
	approach: () => approach$8,
	card: () => card$8,
	cta: () => cta$8,
	default: () => shockwave_therapie_default$1,
	hero: () => hero$9,
	image: () => image$8,
	indications: () => indications$8,
	intro: () => intro$8,
	meta: () => meta$8
});
var meta$8 = {
	"title": "Shockwave therapy | Performance Fysiotherapie Twente",
	"description": "Shockwave therapy at Performance Fysiotherapie Twente: treatment of persistent tendon and muscle complaints with pressure waves as part of a personal treatment plan."
};
var card$8 = {
	"title": "Shockwave therapy",
	"description": "Treatment of persistent tendon and muscle complaints with pressure waves, combined with exercise therapy."
};
var image$8 = { "alt": "Physiotherapist applying shockwave therapy to a patient" };
var hero$9 = {
	"title": "Shockwave therapy",
	"subtitle": "Targeted treatment of persistent tendon and muscle complaints with pressure waves"
};
var intro$8 = {
	"title": "What is shockwave therapy?",
	"paragraphs": [
		"Shockwave therapy is a treatment method in which a special device delivers short, powerful pressure waves through the skin to the tissue being treated. These waves can stimulate blood flow and the tissue's ability to heal, and they are often used for complaints that have lasted for a long time.",
		"During the treatment, the device is placed on the painful area. You may feel the pressure waves as a tapping or pulsing sensation, which can be slightly uncomfortable at times. A session usually lasts only a few minutes, and no needles or medication are used.",
		"Shockwave therapy is usually not used as a stand-alone treatment. It is combined with exercises, advice, and the gradual build-up of load to support lasting recovery."
	]
};
var indications$8 = {
	"title": "Which complaints can you come with?",
	"items": [
		"Tennis elbow or golfer's elbow",
		"Heel spurs and pain under the sole of the foot",
		"Achilles tendon complaints",
		"Shoulder complaints, such as calcific deposits or tendon irritation",
		"Knee complaints, such as jumper's knee",
		"Hip and buttock complaints, such as pain on the outside of the hip",
		"Persistent muscle pain and trigger points",
		"Overuse complaints and sports injuries that do not heal well"
	]
};
var approach$8 = { "text": "At Performance Fysiotherapie Twente, we first assess whether shockwave therapy suits the cause of your complaints. When the treatment is suitable, we use it in a targeted way as part of a personal treatment plan, combined with active exercise and tailored advice." };
var cta$8 = {
	"title": "Want to know more about shockwave therapy?",
	"text": "Curious whether shockwave therapy is suitable for your complaints? Feel free to contact us.",
	"button": "Book an appointment"
};
var shockwave_therapie_default$1 = {
	meta: meta$8,
	card: card$8,
	image: image$8,
	hero: hero$9,
	intro: intro$8,
	indications: indications$8,
	approach: approach$8,
	cta: cta$8
};
//#endregion
//#region src/locales/en/treatments.json
var treatments_exports$1 = /* @__PURE__ */ __exportAll({
	behandelingen: () => behandelingen$2,
	default: () => treatments_default$1,
	readMore: () => readMore$2,
	titleHighlight: () => titleHighlight$2,
	titlePre: () => "My"
});
var titleHighlight$2 = "Expertise";
var readMore$2 = "Read More";
var behandelingen$2 = [
	{
		"icon": "bi bi-person-arms-up",
		"behandeling": "Manual Therapy",
		"omschrijving": "Effective treatment for complex joint and spinal complaints. Immediate improvement in mobility and pain reduction.",
		"slug": "manuele-therapie"
	},
	{
		"icon": "bi bi-lungs",
		"behandeling": "COPD",
		"omschrijving": "Effective support for shortness of breath and reduced physical capacity. Through targeted training, we work on fitness, strength, and better functioning in daily life.",
		"slug": "copd"
	},
	{
		"icon": "bi bi-lightning-charge",
		"behandeling": "Dry Needling",
		"omschrijving": "Fast and highly effective method for releasing muscle tightness (trigger points) that causes referred pain.",
		"slug": "dry-needling"
	},
	{
		"icon": "bi bi-heart-pulse",
		"behandeling": "Post-Op Rehabilitation",
		"omschrijving": "Intensive guidance after surgeries such as knee or hip replacement or ACL reconstruction, for maximum results.",
		"slug": "post-op-revalidatie"
	},
	{
		"icon": "bi bi-clipboard-pulse",
		"behandeling": "Pre-op Rehabilitation",
		"omschrijving": "Targeted training before your surgery for more strength, fitness, and confidence, so your recovery gets off to a good start.",
		"slug": "pre-op-rehabilitation"
	},
	{
		"icon": "bi bi-bandaid",
		"behandeling": "Medical Taping",
		"omschrijving": "Supports muscles and joints without restricting freedom of movement. Ideal for use during sports competitions.",
		"slug": "medical-taping"
	},
	{
		"icon": "bi bi-graph-up-arrow",
		"behandeling": "Physio Training",
		"omschrijving": "Personalized training programs focused on recovery, building strength, and improving mobility and physical capacity.",
		"slug": "fysio-training"
	},
	{
		"icon": "bi bi-soundwave",
		"behandeling": "Shockwave Therapie",
		"omschrijving": "Krachtige drukgolven voor hardnekkige peesklachten en spierpijn, zoals tennisarm, hielspoor en schouderklachten. Stimuleert het herstel waar andere behandelingen stoppen.",
		"slug": "shockwave-therapie"
	}
];
var treatments_default$1 = {
	titlePre: "My",
	titleHighlight: titleHighlight$2,
	readMore: readMore$2,
	behandelingen: behandelingen$2
};
//#endregion
//#region src/locales/en/zorgverzekeraars.json
var zorgverzekeraars_exports$1 = /* @__PURE__ */ __exportAll({
	default: () => zorgverzekeraars_default$1,
	highlight: () => highlight$3,
	label: () => label$1,
	text: () => text$2,
	title: () => title$7
});
var label$1 = "health insurers";
var title$7 = "Contracts with all Dutch health insurers";
var text$2 = "I have contracts with all Dutch health insurers. This means that eligible treatments can be billed directly to your health insurer.";
var highlight$3 = "I have contracts with all Dutch health insurers.";
var zorgverzekeraars_default$1 = {
	label: label$1,
	title: title$7,
	text: text$2,
	highlight: highlight$3
};
//#endregion
//#region src/locales/nl/aboutme.json
var aboutme_exports = /* @__PURE__ */ __exportAll({
	default: () => aboutme_default,
	eyebrow: () => eyebrow,
	name: () => name,
	quote: () => quote,
	quoteAuthor: () => quoteAuthor,
	stats: () => stats,
	story: () => story,
	title: () => title$6
});
var title$6 = "HALLO, IK BEN";
var name = "WOUTER SMOORS";
var eyebrow = "Manueel Therapeut, MSc.";
var stats = [
	{
		"number": "5+",
		"label": "jaar ervaring"
	},
	{
		"number": "800+",
		"label": "behandelde patiënten"
	},
	{
		"number": "5.0★",
		"label": "gemiddelde beoordeling"
	},
	{
		"number": "100%",
		"label": "zorgverzekeraars"
	}
];
var quote = "Vooruitgang vraagt geen perfect plan, maar wel de discipline om te blijven bouwen.";
var quoteAuthor = "— Wouter Smoors, MSc Fysiotherapie";
var story = {
	"title": "Mijn",
	"highlight": "Verhaal",
	"paragraph1": "Na mijn studie Fysiotherapie aan de Saxion Hogeschool in Enschede heb ik mijn kennis verder verdiept met de master Manuele Therapie aan SOMT University in Amersfoort. Daar heb ik geleerd om verder te kijken dan alleen de plek waar iemand pijn heeft, en vooral te zoeken naar de oorzaak achter de klacht.",
	"paragraph2": "Daarnaast heb ik jarenlang op hoog niveau geturnd bij Borne '28. Die sportieve achtergrond heeft mijn kijk op bewegen, belasting en herstel sterk gevormd. Ik weet hoe belangrijk vertrouwen in je lichaam is, zeker wanneer pijn of blessures je beperken."
};
var aboutme_default = {
	title: title$6,
	name,
	eyebrow,
	stats,
	quote,
	quoteAuthor,
	story
};
//#endregion
//#region src/locales/nl/behandelingenOverzicht.json
var behandelingenOverzicht_exports = /* @__PURE__ */ __exportAll({
	default: () => behandelingenOverzicht_default,
	notFound: () => notFound$1,
	readMore: () => readMore$1,
	subtitle: () => subtitle$2,
	title: () => title$5
});
var title$5 = "Onze behandelingen";
var subtitle$2 = "Ontdek onze zes behandelingen en lees welke aanpak het beste bij uw klachten past.";
var readMore$1 = "Meer informatie";
var notFound$1 = {
	"title": "Behandeling niet gevonden",
	"text": "Deze behandeling bestaat niet of is verplaatst.",
	"back": "Bekijk alle behandelingen"
};
var behandelingenOverzicht_default = {
	title: title$5,
	subtitle: subtitle$2,
	readMore: readMore$1,
	notFound: notFound$1
};
//#endregion
//#region src/locales/nl/common.json
var common_exports = /* @__PURE__ */ __exportAll({
	default: () => common_default,
	footer: () => footer,
	navbar: () => navbar,
	openingstijden: () => openingstijden,
	siteData: () => siteData
});
var siteData = {
	"businessName": "Performance Fysio Twente",
	"owner": "Wouter Smoors",
	"ownerTitle": "Manueel Therapeut, MSc.",
	"address": {
		"street": "Rigtersbleek-Aalten 35",
		"postalCode": "7521 RA",
		"city": "Enschede",
		"country": "Nederland"
	},
	"phone": "06 27500183",
	"email": "info{'@'}performancefysiotwente.com",
	"kvk": "42064201",
	"instagram": "https://instagram.com/performancefysiotwente",
	"facebook": "https://www.facebook.com/people/Performancefysiotwente/61591061873372/"
};
var footer = {
	"behandelingen": { "title": "Behandelingen" },
	"contactFooter": { "title": "Contactgegevens" },
	"bottom": {
		"copyright": "© 2026 Performance Fysio Twente. Alle rechten voorbehouden.",
		"privacyLink": "Privacybeleid"
	}
};
var navbar = {
	"links": {
		"behandelingen": "Behandelingen",
		"tarieven": "Tarieven",
		"informatie": "Informatie",
		"overMij": "Over Mij"
	},
	"cta": "Maak Afspraak"
};
var openingstijden = {
	"title": "openingstijden",
	"items": [
		{
			"dag": "Maandag",
			"tijd": "09:00 - 21:00 "
		},
		{
			"dag": "Dinsdag",
			"tijd": "09:00 - 21:00 "
		},
		{
			"dag": "Woensdag",
			"tijd": "09:00 - 21:00 "
		},
		{
			"dag": "Donderdag",
			"tijd": "09:00 - 21:00 "
		},
		{
			"dag": "Vrijdag",
			"tijd": "09:00 - 21:00 "
		},
		{
			"dag": "Zaterdag",
			"tijd": "09:00 - 21:00 "
		}
	]
};
var common_default = {
	siteData,
	footer,
	navbar,
	openingstijden
};
//#endregion
//#region src/locales/nl/contact.json
var contact_exports = /* @__PURE__ */ __exportAll({
	adresLabel: () => adresLabel,
	default: () => contact_default,
	form: () => form,
	highlight: () => highlight$2,
	phoneLabel: () => phoneLabel,
	phonePlaceholder: () => phonePlaceholder,
	title: () => title$4
});
var title$4 = "PLAN UW";
var highlight$2 = "AFSPRAAK";
var phoneLabel = "telefoon";
var phonePlaceholder = "06 12345678";
var adresLabel = "adres";
var form = {
	"firstName": "Voornaam",
	"firstNamePlaceholder": "Voornaam",
	"lastName": "Achternaam",
	"lastNamePlaceholder": "Achternaam",
	"email": "E-mail",
	"emailPlaceholder": "naam{'@'}email.nl",
	"complaint": "Klacht",
	"complaintPlaceholder": "Beschrijf uw klacht in het kort...",
	"agree": "Akkoord met",
	"privacyPolicy": "privacyverklaring",
	"sending": "Verzenden...",
	"submit": "Afspraak aanvragen →"
};
var contact_default = {
	title: title$4,
	highlight: highlight$2,
	phoneLabel,
	phonePlaceholder,
	adresLabel,
	form
};
//#endregion
//#region src/locales/nl/copd.json
var copd_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$7,
	card: () => card$7,
	cta: () => cta$7,
	default: () => copd_default,
	hero: () => hero$8,
	image: () => image$7,
	indications: () => indications$7,
	intro: () => intro$7,
	meta: () => meta$7
});
var meta$7 = {
	"title": "Hart-, vaat- en longfysiotherapie | Performance Fysiotherapie Twente",
	"description": "Hart-, vaat- en longfysiotherapie bij Performance Fysiotherapie Twente: veilig werken aan conditie en herstel bij hart-, vaat- en longaandoeningen."
};
var card$7 = {
	"title": "Hart-, vaat- en longfysiotherapie",
	"description": "Begeleiding bij hart-, vaat- en longaandoeningen, gericht op conditie, ademhaling en zelfstandigheid."
};
var image$7 = { "alt": "Fysiotherapeut begeleidt patiënt bij conditietraining voor hart-, vaat- en longklachten" };
var hero$8 = {
	"title": "Hart-, vaat- en longfysiotherapie",
	"subtitle": "Gespecialiseerde begeleiding bij hart-, vaat- en longaandoeningen"
};
var intro$7 = {
	"title": "Wat is hart-, vaat- en longfysiotherapie?",
	"paragraphs": [
		"Hart-, vaat- en longfysiotherapie is een gespecialiseerde vorm van fysiotherapie voor mensen met aandoeningen aan het hart, de bloedvaten of de longen. De begeleiding is gericht op het verbeteren van de conditie, het verminderen van benauwdheid en vermoeidheid en het vergroten van de zelfstandigheid in het dagelijks leven.",
		"De behandeling kan bestaan uit conditie- en krachttraining, ademhalingsoefeningen, advies over het verdelen van energie en begeleiding bij het verantwoord opbouwen van activiteiten. De oefeningen worden afgestemd op je gezondheid, belastbaarheid en persoonlijke doelen.",
		"Wanneer dat nodig is, wordt de behandeling afgestemd met de huisarts, longarts, cardioloog of andere betrokken zorgverleners."
	]
};
var indications$7 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"COPD en andere chronische longaandoeningen",
		"Astma of terugkerende benauwdheidsklachten",
		"Verminderde conditie door een hart- of longaandoening",
		"Herstel na een hartinfarct, hartoperatie of ziekenhuisopname",
		"Hartfalen of coronair vaatlijden",
		"Etalagebenen door vernauwing van de bloedvaten in de benen",
		"Kortademigheid en moeite met dagelijkse inspanningen",
		"Onzekerheid bij het hervatten van bewegen of sporten"
	]
};
var approach$7 = { "text": "Bij Performance Fysiotherapie Twente begeleiden we je bij het veilig en doelgericht opbouwen van je conditie en belastbaarheid. Samen werken we aan meer vertrouwen in bewegen en een zo zelfstandig mogelijk dagelijks functioneren." };
var cta$7 = {
	"title": "Meer weten over hart-, vaat- en longfysiotherapie?",
	"text": "Neem contact met ons op om te bespreken hoe we jouw conditie en herstel veilig kunnen begeleiden.",
	"button": "Maak een afspraak"
};
var copd_default = {
	meta: meta$7,
	card: card$7,
	image: image$7,
	hero: hero$8,
	intro: intro$7,
	indications: indications$7,
	approach: approach$7,
	cta: cta$7
};
//#endregion
//#region src/locales/nl/dry-needling.json
var dry_needling_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$6,
	card: () => card$6,
	cta: () => cta$6,
	default: () => dry_needling_default,
	hero: () => hero$7,
	image: () => image$6,
	indications: () => indications$6,
	intro: () => intro$6,
	meta: () => meta$6
});
var meta$6 = {
	"title": "Dry needling | Performance Fysiotherapie Twente",
	"description": "Dry needling bij Performance Fysiotherapie Twente: behandeling van myofasciale triggerpoints als onderdeel van een persoonlijk behandelplan."
};
var card$6 = {
	"title": "Dry needling",
	"description": "Behandeling van gespannen spieren en triggerpoints met een dunne naald, gecombineerd met oefentherapie."
};
var image$6 = { "alt": "Fysiotherapeut past dry needling toe bij een patiënt" };
var hero$7 = {
	"title": "Dry needling",
	"subtitle": "Gerichte behandeling van gespannen spieren en triggerpoints"
};
var intro$6 = {
	"title": "Wat is dry needling?",
	"paragraphs": [
		"Dry needling is een behandelmethode binnen de fysiotherapie waarbij met een dunne, steriele naald gespannen of gevoelige plekken in een spier worden behandeld. Deze plekken worden vaak myofasciale triggerpoints genoemd en kunnen lokale of uitstralende pijn veroorzaken.",
		"Wanneer de naald een gevoelige plek bereikt, kan de spier kort aanspannen. Daarna kan de spier tijdelijk minder gespannen aanvoelen en kan bewegen gemakkelijker worden. Er wordt geen vloeistof of medicatie ingespoten.",
		"Dry needling wordt meestal niet als losstaande behandeling gebruikt. Het wordt gecombineerd met oefeningen, bewegingsadvies en het geleidelijk opbouwen van belasting om het herstel duurzaam te ondersteunen."
	]
};
var indications$6 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Spierpijn en spierstijfheid",
		"Nek- en schouderklachten",
		"Hoofdpijn waarbij gespannen nek- of schouderspieren een rol spelen",
		"Lage-rugklachten",
		"Heup- en bilklachten",
		"Kuit- en bovenbeenklachten",
		"Overbelastingsklachten en sportblessures",
		"Bewegingsbeperkingen door verhoogde spierspanning"
	]
};
var approach$6 = { "text": "Bij Performance Fysiotherapie Twente beoordelen we eerst of gespannen of gevoelige spieren daadwerkelijk een rol spelen bij jouw klachten. Wanneer dry needling geschikt is, zetten we het gericht in als onderdeel van een persoonlijk behandelplan." };
var cta$6 = {
	"title": "Meer weten over dry needling?",
	"text": "Benieuwd of dry needling geschikt is voor jouw klachten? Neem gerust contact met ons op.",
	"button": "Maak een afspraak"
};
var dry_needling_default = {
	meta: meta$6,
	card: card$6,
	image: image$6,
	hero: hero$7,
	intro: intro$6,
	indications: indications$6,
	approach: approach$6,
	cta: cta$6
};
//#endregion
//#region src/locales/nl/faq.json
var faq_exports = /* @__PURE__ */ __exportAll({
	default: () => faq_default,
	questions: () => questions,
	subtitle: () => subtitle$1,
	title: () => title$3
});
var title$3 = "Veelgestelde vragen";
var subtitle$1 = "Hier vind je de antwoorden op de vragen die het vaakst worden gesteld.";
var questions = [
	{
		"question": "Hoe kan ik een afspraak maken?",
		"answer": "Je kunt eenvoudig contact met mij opnemen via het contactformulier of telefonisch. Samen bekijken we welke afspraak het beste bij je past."
	},
	{
		"question": "Hoe lang duurt een behandeling?",
		"answer": "De duur van een behandeling verschilt per behandeling en persoonlijke situatie. Bij het maken van de afspraak ontvang je hierover meer informatie."
	},
	{
		"question": "Hoe vaak heb ik een behandeling nodig?",
		"answer": "Dit is afhankelijk van je persoonlijke situatie en het doel van de behandeling. Tijdens een eerste afspraak bespreken we wat voor jou passend is."
	},
	{
		"question": "Kan ik mijn afspraak nog annuleren of verplaatsen?",
		"answer": "Ja, in de meeste gevallen is het mogelijk om een afspraak te annuleren of te verplaatsen. Neem hiervoor zo snel mogelijk contact op."
	},
	{
		"question": "Wat moet ik meenemen naar mijn afspraak?",
		"answer": "In de meeste gevallen hoef je niets speciaals mee te nemen. Mocht er voor jouw behandeling iets nodig zijn, dan laat ik dit vooraf weten."
	},
	{
		"question": "Kan ik tijdens een behandeling vragen stellen?",
		"answer": "Natuurlijk. Ik vind het belangrijk dat je je comfortabel voelt en begrijpt wat er tijdens de behandeling gebeurt. Je kunt daarom altijd vragen stellen."
	},
	{
		"question": "Zijn de behandelingen geschikt voor iedereen?",
		"answer": "Niet iedere behandeling is voor iedereen geschikt. Tijdens een eerste gesprek bespreken we jouw situatie en kijken we welke behandeling verantwoord en passend is."
	},
	{
		"question": "Wat als ik nog niet zeker weet welke behandeling ik nodig heb?",
		"answer": "Dat is geen probleem. We kunnen samen bespreken wat je wensen en verwachtingen zijn, waarna ik je kan adviseren over de meest geschikte behandeling."
	}
];
var faq_default = {
	title: title$3,
	subtitle: subtitle$1,
	questions
};
//#endregion
//#region src/locales/nl/fysio-training.json
var fysio_training_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$5,
	card: () => card$5,
	cta: () => cta$5,
	default: () => fysio_training_default,
	hero: () => hero$6,
	image: () => image$5,
	indications: () => indications$5,
	intro: () => intro$5,
	meta: () => meta$5
});
var meta$5 = {
	"title": "Fysiotraining | Performance Fysiotherapie Twente",
	"description": "Fysiotraining bij Performance Fysiotherapie Twente: een persoonlijk trainingsprogramma gericht op kracht, conditie en duurzaam herstel."
};
var card$5 = {
	"title": "Fysiotraining",
	"description": "Doelgerichte oefentherapie onder begeleiding, afgestemd op kracht, conditie en bewegingscontrole."
};
var image$5 = { "alt": "Fysiotherapeut begeleidt patiënt tijdens fysiotraining" };
var hero$6 = {
	"title": "Fysiotraining",
	"subtitle": "Doelgerichte oefentherapie onder professionele begeleiding"
};
var intro$5 = {
	"title": "Wat is fysiotraining?",
	"paragraphs": [
		"Fysiotraining is doelgerichte oefentherapie onder begeleiding van een fysiotherapeut. De training wordt afgestemd op jouw klachten, belastbaarheid en persoonlijke doelen en kan gericht zijn op kracht, conditie, mobiliteit, stabiliteit en bewegingscontrole.",
		"Tijdens de training leer je hoe je verantwoord kunt bewegen en hoe je de belasting stap voor stap kunt opbouwen. Daardoor kan fysiotraining helpen om dagelijkse activiteiten, werk, sport of hobby's weer met meer vertrouwen uit te voeren.",
		"Fysiotraining kan onderdeel zijn van een behandeltraject, maar ook worden gebruikt als vervolg wanneer je na de reguliere behandeling zelfstandig verder wilt werken aan je herstel en belastbaarheid."
	]
};
var indications$5 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Herstel na een blessure of periode van inactiviteit",
		"Terugkerende rug-, nek- of gewrichtsklachten",
		"Verminderde spierkracht, conditie of stabiliteit",
		"Opbouw na een operatie of medische behandeling",
		"Begeleiding bij het hervatten van werk of sport",
		"Onzekerheid of angst tijdens bewegen",
		"Chronische klachten waarbij actief blijven belangrijk is",
		"Behoefte aan een persoonlijk en verantwoord trainingsprogramma"
	]
};
var approach$5 = { "text": "Bij Performance Fysiotherapie Twente stellen we een persoonlijk trainingsprogramma op dat aansluit bij wat jij weer wilt kunnen. We volgen je voortgang, passen de oefeningen aan wanneer dat nodig is en werken toe naar zo zelfstandig mogelijk bewegen en trainen." };
var cta$5 = {
	"title": "Meer weten over fysiotraining?",
	"text": "Neem contact met ons op om te bespreken hoe een persoonlijk trainingsprogramma jou kan helpen.",
	"button": "Maak een afspraak"
};
var fysio_training_default = {
	meta: meta$5,
	card: card$5,
	image: image$5,
	hero: hero$6,
	intro: intro$5,
	indications: indications$5,
	approach: approach$5,
	cta: cta$5
};
//#endregion
//#region src/locales/nl/home.json
var home_exports = /* @__PURE__ */ __exportAll({
	behandelingen: () => behandelingen$1,
	default: () => home_default,
	hero: () => hero$5,
	info: () => info
});
var hero$5 = {
	"titleLine1": "START",
	"titleHighlight": "JOUW",
	"titleLine2": "HERSTEL.",
	"intro": "Geen standaard behandelingen. Ik bied resultaatgerichte fysiotherapie en sportrevalidatie voor de actieve mens. Kom sterker terug dan ooit.",
	"ctaPrimary": "Start Je Herstel",
	"ctaSecondary": "Bekijk Aanpak",
	"eyebrow": "Fysio in Enschede"
};
var behandelingen$1 = {
	"titlePre": "MIJN",
	"titleHighlight": "EXPERTISE"
};
var info = {
	"titleLine1": "GEEN PLEISTERS PLAKKEN,",
	"titleLine2": "MAAR OORZAKEN AANPAKKEN.",
	"text": "Bij Performance Fysio Twente geloof ik niet in eindeloze massages zonder resultaat. Ik analyseer de oorzaak van uw klacht, maak een strak plan en werk actief aan je herstel. Zodat jij je doelen kunt behalen.",
	"items": [
		"Binnen 1 week een afspraak (ook in de avond)",
		"High-end oefenzaal voor optimale revalidatie",
		"Contracten met alle Nederlandse zorgverzekeraars"
	],
	"cta": "Word Weer Fit"
};
var home_default = {
	hero: hero$5,
	behandelingen: behandelingen$1,
	info
};
//#endregion
//#region src/locales/nl/informatie.json
var informatie_exports = /* @__PURE__ */ __exportAll({
	default: () => informatie_default,
	highlight: () => highlight$1,
	huisregels: () => huisregels,
	klachten: () => klachten,
	subtitle: () => subtitle,
	tabs: () => tabs,
	title: () => title$2
});
var title$2 = "Praktijk";
var highlight$1 = "informatie";
var subtitle = "Klachtenregeling & Huisregels";
var tabs = {
	"klachten": "Klachtenregeling",
	"huisregels": "Huisregels"
};
var klachten = {
	"title": "Klachtenregeling",
	"sections": {
		"doel": {
			"title": "1. Doel",
			"text": "Wij streven naar hoogwaardige zorg en tevreden cliënten. Toch kan het voorkomen dat u ergens niet tevreden over bent. Wij nemen klachten serieus en zoeken samen naar een oplossing."
		},
		"bespreek": {
			"title": "2. Bespreek uw klacht",
			"text": "Bespreek uw klacht eerst met uw fysiotherapeut. Vaak kan dit direct worden opgelost."
		},
		"formeel": {
			"title": "3. Formele klacht",
			"text": "Indien nodig kunt u een schriftelijke klacht indienen met uw gegevens, datum en omschrijving."
		},
		"extern": {
			"title": "4. Externe klachtencommissie",
			"text": "Indien u niet tevreden bent, kunt u terecht bij een onafhankelijke klachtenfunctionaris."
		},
		"vertrouwelijk": {
			"title": "5. Vertrouwelijkheid",
			"text": "Alle klachten worden vertrouwelijk behandeld volgens de AVG."
		}
	}
};
var huisregels = {
	"title": "Huisregels",
	"sections": {
		"algemeen": {
			"title": "1. Algemeen",
			"items": [
				"Wees 5-10 minuten voor uw afspraak aanwezig.",
				"Respecteer rust in de praktijk.",
				"Volg aanwijzingen van medewerkers."
			]
		},
		"afspraken": {
			"title": "2. Afspraken",
			"items": [
				"Minimaal 24 uur van tevoren annuleren.",
				"Te late annuleringen kunnen worden gefactureerd.",
				"Te laat komen kan de behandeltijd verkorten."
			]
		},
		"hygiene": {
			"title": "3. Hygiëne",
			"items": ["Kom schoon naar de behandeling.", "Draag geschikte kleding."]
		},
		"privacy": {
			"title": "4. Privacy & gedrag",
			"items": [
				"Respecteer andere cliënten.",
				"Geen foto/video zonder toestemming.",
				"Gegevens worden vertrouwelijk behandeld."
			]
		},
		"betaling": {
			"title": "5. Betaling",
			"items": ["Facturen dienen tijdig te worden betaald.", "Controleer vergoeding bij uw zorgverzekeraar."]
		},
		"veiligheid": {
			"title": "6. Veiligheid",
			"items": ["Volg instructies bij oefeningen.", "Praktijk is niet verantwoordelijk voor verlies of diefstal."]
		}
	}
};
var informatie_default = {
	title: title$2,
	highlight: highlight$1,
	subtitle,
	tabs,
	klachten,
	huisregels
};
//#endregion
//#region src/locales/nl/manuele-therapie.json
var manuele_therapie_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$4,
	card: () => card$4,
	cta: () => cta$4,
	default: () => manuele_therapie_default,
	hero: () => hero$4,
	image: () => image$4,
	indications: () => indications$4,
	intro: () => intro$4,
	meta: () => meta$4
});
var meta$4 = {
	"title": "Manuele therapie | Performance Fysiotherapie Twente",
	"description": "Manuele therapie bij Performance Fysiotherapie Twente: gerichte behandeling van nek-, rug- en gewrichtsklachten door een gespecialiseerd manueel therapeut."
};
var card$4 = {
	"title": "Manuele therapie",
	"description": "Gerichte behandeling van klachten aan de wervelkolom en gewrichten door middel van mobilisaties en oefentherapie."
};
var image$4 = { "alt": "Fysiotherapeut past manuele therapie toe bij een patiënt" };
var hero$4 = {
	"title": "Manuele therapie",
	"subtitle": "Onderzoek en behandeling van klachten aan de wervelkolom en gewrichten"
};
var intro$4 = {
	"title": "Wat is manuele therapie?",
	"paragraphs": [
		"Manuele therapie is gericht op het onderzoeken en behandelen van klachten aan de wervelkolom en de gewrichten van de armen en benen. Een manueel therapeut kijkt niet alleen naar de plek waar je pijn ervaart, maar onderzoekt ook hoe je beweegt en welke factoren mogelijk bijdragen aan het ontstaan of aanhouden van je klachten.",
		"De behandeling kan bestaan uit gerichte mobilisaties, oefeningen, advies en begeleiding bij het opbouwen van dagelijkse activiteiten of sport. Het doel is om je bewegingsvrijheid te verbeteren, pijn te verminderen en ervoor te zorgen dat je weer met vertrouwen kunt bewegen.",
		"Een manueel therapeut heeft na de opleiding fysiotherapie een gespecialiseerde masteropleiding in de manuele therapie gevolgd."
	]
};
var indications$4 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Hoofd- en nekpijn, eventueel in combinatie met een stijve bovenrug",
		"Nekpijn, met of zonder uitstraling naar de arm",
		"Klachten van de bovenrug, ribben of borstkas",
		"Lage-rugpijn, eventueel met uitstraling naar het been",
		"Schouderklachten, soms in combinatie met nekklachten",
		"Pijn en stijfheid bij een frozen shoulder",
		"Heup- of elleboogklachten",
		"Bepaalde vormen van duizeligheid die samenhangen met het bewegen van de nek"
	]
};
var approach$4 = { "text": "Bij Performance Fysiotherapie Twente kun je terecht voor manuele therapie in Twente. We onderzoeken zorgvuldig waar je klachten vandaan kunnen komen en stellen samen een behandelplan op dat past bij jouw situatie en doelen." };
var cta$4 = {
	"title": "Meer weten over manuele therapie?",
	"text": "Neem gerust contact met ons op om te bespreken of manuele therapie bij jouw klachten past.",
	"button": "Maak een afspraak"
};
var manuele_therapie_default = {
	meta: meta$4,
	card: card$4,
	image: image$4,
	hero: hero$4,
	intro: intro$4,
	indications: indications$4,
	approach: approach$4,
	cta: cta$4
};
//#endregion
//#region src/locales/nl/medical-taping.json
var medical_taping_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$3,
	card: () => card$3,
	cta: () => cta$3,
	default: () => medical_taping_default,
	hero: () => hero$3,
	image: () => image$3,
	indications: () => indications$3,
	intro: () => intro$3,
	meta: () => meta$3
});
var meta$3 = {
	"title": "Medical taping | Performance Fysiotherapie Twente",
	"description": "Medical taping bij Performance Fysiotherapie Twente: elastische tape als functionele aanvulling op oefentherapie en advies."
};
var card$3 = {
	"title": "Medical taping",
	"description": "Ondersteuning van spieren en gewrichten met elastische tape, als aanvulling op actieve behandeling."
};
var image$3 = { "alt": "Fysiotherapeut brengt medical tape aan bij een patiënt" };
var hero$3 = {
	"title": "Medical taping",
	"subtitle": "Tijdelijke ondersteuning van spieren en gewrichten met elastische tape"
};
var intro$3 = {
	"title": "Wat is medical taping?",
	"paragraphs": [
		"Medical taping is een behandelmethode waarbij elastische tape op de huid wordt aangebracht. De tape beweegt mee met het lichaam en kan spieren, gewrichten en andere weefsels tijdelijk ondersteunen zonder de beweging volledig te beperken.",
		"De tape geeft voortdurend prikkels aan de huid. Sommige mensen ervaren hierdoor tijdelijk minder pijn, meer bewegingscontrole of een groter gevoel van ondersteuning tijdens dagelijkse activiteiten of sport.",
		"Medical taping is meestal geen zelfstandige behandeling. De tape wordt gebruikt als aanvulling op oefeningen, advies en het geleidelijk opbouwen van de belastbaarheid."
	]
};
var indications$3 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Spierpijn en spierspanning",
		"Sportblessures en overbelastingsklachten",
		"Nek-, schouder- en rugklachten",
		"Knie-, enkel- en voetklachten",
		"Irritatie van pezen of spieren",
		"Een tijdelijk gevoel van instabiliteit rond een gewricht",
		"Houdings- en bewegingsproblemen",
		"Tijdelijke zwelling of vochtophoping"
	]
};
var approach$3 = { "text": "Bij Performance Fysiotherapie Twente gebruiken we medical taping alleen wanneer het een zinvolle aanvulling is op jouw behandeling. We onderzoeken eerst welke factoren je klachten beïnvloeden en combineren de tape waar nodig met actief oefenen en gericht advies." };
var cta$3 = {
	"title": "Meer weten over medical taping?",
	"text": "Benieuwd of medical taping een aanvulling kan zijn op jouw behandeling? Neem gerust contact op.",
	"button": "Maak een afspraak"
};
var medical_taping_default = {
	meta: meta$3,
	card: card$3,
	image: image$3,
	hero: hero$3,
	intro: intro$3,
	indications: indications$3,
	approach: approach$3,
	cta: cta$3
};
//#endregion
//#region src/locales/nl/notFound.json
var notFound_exports = /* @__PURE__ */ __exportAll({
	contact: () => contact$1,
	default: () => notFound_default,
	home: () => home$1,
	text: () => text$1,
	title: () => title$1,
	treatments: () => treatments
});
var title$1 = "Pagina niet gevonden";
var text$1 = "Deze pagina bestaat niet (meer) of het adres is niet helemaal juist. Ga terug naar de homepage of bekijk een van onze behandelingen.";
var home$1 = "Naar de homepage";
var contact$1 = "Maak een afspraak";
var treatments = "Onze behandelingen";
var notFound_default = {
	title: title$1,
	text: text$1,
	home: home$1,
	contact: contact$1,
	treatments
};
//#endregion
//#region src/locales/nl/post-op-revalidatie.json
var post_op_revalidatie_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$2,
	card: () => card$2,
	cta: () => cta$2,
	default: () => post_op_revalidatie_default,
	hero: () => hero$2,
	image: () => image$2,
	indications: () => indications$2,
	intro: () => intro$2,
	meta: () => meta$2
});
var meta$2 = {
	"title": "Fysiotherapie na een operatie | Performance Fysiotherapie Twente",
	"description": "Revalidatie na een operatie bij Performance Fysiotherapie Twente: een persoonlijk opbouwprogramma afgestemd op jouw operatie en herstel."
};
var card$2 = {
	"title": "Fysiotherapie na een operatie",
	"description": "Persoonlijke revalidatiebegeleiding na een operatie, afgestemd op jouw hersteltraject."
};
var image$2 = { "alt": "Fysiotherapeut begeleidt patiënt tijdens revalidatie na een operatie" };
var hero$2 = {
	"title": "Fysiotherapie na een operatie",
	"subtitle": "Veilig en verantwoord herstellen na een operatie"
};
var intro$2 = {
	"title": "Wat is fysiotherapie na een operatie?",
	"paragraphs": [
		"Na een operatie heeft je lichaam tijd nodig om te herstellen. Fysiotherapie helpt je om op een veilige en verantwoorde manier weer te bewegen en dagelijkse activiteiten stap voor stap op te bouwen.",
		"De behandeling wordt afgestemd op de uitgevoerde operatie, de instructies van de behandelend specialist en jouw persoonlijke doelen. Afhankelijk van de herstelfase kan de begeleiding bestaan uit oefeningen voor mobiliteit, spierkracht, stabiliteit, lopen en het hervatten van werk of sport.",
		"Tijdens de revalidatie evalueren we regelmatig hoe het herstel verloopt. De belasting wordt aangepast aan de reactie van je lichaam en aan het revalidatieprotocol van het ziekenhuis."
	]
};
var indications$2 = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Herstel na een knie- of heupoperatie",
		"Revalidatie na een knie- of heupprothese",
		"Herstel na een schouderoperatie of schouderprothese",
		"Revalidatie na een operatie vanwege een botbreuk",
		"Stijfheid, krachtsverlies of zwelling na een operatie",
		"Problemen met lopen, traplopen of dagelijkse handelingen",
		"Begeleiding bij het afbouwen van krukken of andere hulpmiddelen",
		"Opbouw naar werk, sport of hobby's"
	]
};
var approach$2 = { "text": "Bij Performance Fysiotherapie Twente krijg je een persoonlijk revalidatieprogramma dat aansluit op jouw operatie, uitgangsniveau en doelen. Waar nodig stemmen we de behandeling af met de orthopedisch chirurg, huisarts of andere betrokken zorgverleners." };
var cta$2 = {
	"title": "Meer weten over revalidatie na een operatie?",
	"text": "Neem contact met ons op om jouw revalidatietraject te bespreken.",
	"button": "Maak een afspraak"
};
var post_op_revalidatie_default = {
	meta: meta$2,
	card: card$2,
	image: image$2,
	hero: hero$2,
	intro: intro$2,
	indications: indications$2,
	approach: approach$2,
	cta: cta$2
};
//#endregion
//#region src/locales/nl/pre-op-revalidatie.json
var pre_op_revalidatie_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach$1,
	card: () => card$1,
	cta: () => cta$1,
	default: () => pre_op_revalidatie_default,
	hero: () => hero$1,
	image: () => image$1,
	indications: () => indications$1,
	intro: () => intro$1,
	meta: () => meta$1
});
var meta$1 = {
	"title": "Pre-op revalidatie | Performance Fysiotherapie Twente",
	"description": "Pre-op revalidatie bij Performance Fysiotherapie Twente: een persoonlijk trainingsprogramma om je optimaal voor te bereiden op je operatie en daarna sneller op te bouwen."
};
var card$1 = {
	"title": "Pre-op revalidatie",
	"description": "Persoonlijke training en begeleiding vóór je operatie, gericht op kracht, conditie en een goede start van je herstel."
};
var image$1 = { "alt": "Fysiotherapeut begeleidt patiënt tijdens training ter voorbereiding op een operatie" };
var hero$1 = {
	"title": "Pre-op revalidatie",
	"subtitle": "Goed voorbereid je operatie in"
};
var intro$1 = {
	"title": "Wat is pre-op revalidatie?",
	"paragraphs": [
		"Pre-op revalidatie, ook wel prehabilitatie genoemd, is fysiotherapie in de periode voorafgaand aan een geplande operatie. Het doel is om je lichaam zo goed mogelijk voor te bereiden, zodat je met een betere uitgangssituatie aan je operatie begint.",
		"Tijdens de begeleiding werken we aan spierkracht, conditie, mobiliteit en stabiliteit. Daarnaast oefenen we vaak al met zaken die na de operatie belangrijk zijn, zoals het gebruik van krukken, het opstaan uit bed of van een stoel en het veilig traplopen. Je krijgt ook uitleg over wat je na de operatie kunt verwachten.",
		"Een goede voorbereiding kan je helpen om met meer vertrouwen naar de operatie toe te gaan en het herstel daarna gerichter op te bouwen. De training wordt afgestemd op jouw klachten, belastbaarheid en de aanwijzingen van de behandelend specialist."
	]
};
var indications$1 = {
	"title": "Voor wie is het geschikt?",
	"items": [
		"Een geplande knie- of heupoperatie, zoals een knie- of heupprothese",
		"Een geplande schouderoperatie",
		"Een geplande kruisbandreconstructie",
		"Een geplande rugoperatie",
		"Verminderde spierkracht of conditie door langdurige pijn of klachten",
		"Stijfheid of beperkte beweeglijkheid van het gewricht",
		"Onzekerheid of spanning over de operatie en het herstel",
		"De wens om actief bij te dragen aan een voorspoedig herstel"
	]
};
var approach$1 = { "text": "Bij Performance Fysiotherapie Twente stellen we een persoonlijk programma op dat past bij jouw operatie, jouw uitgangsniveau en de tijd die je nog hebt tot de ingreep. Na de operatie kunnen we het traject naadloos voortzetten met revalidatie, zodat je begeleiding krijgt van een therapeut die jou en jouw situatie al kent." };
var cta$1 = {
	"title": "Meer weten over pre-op revalidatie?",
	"text": "Sta je op de wachtlijst of is je operatie gepland? Neem contact met ons op om te bespreken hoe je je zo goed mogelijk kunt voorbereiden.",
	"button": "Maak een afspraak"
};
var pre_op_revalidatie_default = {
	meta: meta$1,
	card: card$1,
	image: image$1,
	hero: hero$1,
	intro: intro$1,
	indications: indications$1,
	approach: approach$1,
	cta: cta$1
};
//#endregion
//#region src/locales/nl/pricing.json
var pricing_exports = /* @__PURE__ */ __exportAll({
	default: () => pricing_default,
	items: () => items,
	tableHeaderBehandeling: () => tableHeaderBehandeling,
	tableHeaderPrice: () => tableHeaderPrice,
	titleHighlight: () => titleHighlight$1,
	titlePre: () => titlePre$1
});
var titlePre$1 = "Onze";
var titleHighlight$1 = "Tarieven";
var tableHeaderBehandeling = "Behandeling";
var tableHeaderPrice = "Tarief";
var items = [
	{
		"omschrijving": "Zitting fysiotherapie in de praktijk",
		"price": "47.80"
	},
	{
		"omschrijving": "Zitting manuele therapie in de praktijk",
		"price": "58.80"
	},
	{
		"omschrijving": "Groepszitting specifieke behandeling",
		"price": "42.50"
	},
	{
		"omschrijving": "Screening, intake en onderzoek",
		"price": "58.80"
	},
	{
		"omschrijving": "Intake en onderzoek na verwijzing",
		"price": "52.80"
	},
	{
		"omschrijving": "Toeslag voor behandeling aan huis",
		"price": "18.40"
	}
];
var pricing_default = {
	titlePre: titlePre$1,
	titleHighlight: titleHighlight$1,
	tableHeaderBehandeling,
	tableHeaderPrice,
	items
};
//#endregion
//#region src/locales/nl/seo.json
var seo_exports = /* @__PURE__ */ __exportAll({
	contact: () => contact,
	default: () => seo_default,
	home: () => home,
	informatie: () => informatie,
	notFound: () => notFound,
	overmij: () => overmij,
	privacy: () => privacy
});
var home = {
	"title": "Fysiotherapie Enschede - Performance Fysiotherapie Twente",
	"description": "Effectieve fysiotherapie en sportrevalidatie in Enschede. Binnen 1 week een afspraak, contracten met alle zorgverzekeraars. Start jouw herstel direct!"
};
var contact = {
	"title": "Afspraak maken bij fysiotherapie Enschede | Performance Fysiotherapie Twente",
	"description": "Plan je afspraak bij Performance Fysiotherapie Twente, Rigtersbleek-Aalten 35 in Enschede. Bel 06 27500183 of gebruik het formulier. Ook 's avonds mogelijk."
};
var overmij = {
	"title": "Over Wouter Smoors, manueel therapeut Enschede | Performance Fysiotherapie Twente",
	"description": "Maak kennis met Wouter Smoors, manueel therapeut (MSc) en sportfysiotherapeut in Enschede. Resultaatgerichte zorg met aandacht voor de oorzaak van je klacht."
};
var informatie = {
	"title": "Praktijkinformatie: klachtenregeling en huisregels | Performance Fysiotherapie Twente",
	"description": "Praktijkinformatie van Performance Fysiotherapie Twente in Enschede: de klachtenregeling en huisregels van de praktijk."
};
var privacy = {
	"title": "Privacyverklaring | Performance Fysiotherapie Twente",
	"description": "Lees hoe Performance Fysiotherapie Twente in Enschede omgaat met jouw persoonsgegevens en patiëntgegevens."
};
var notFound = {
	"title": "Pagina niet gevonden | Performance Fysiotherapie Twente",
	"description": "Deze pagina bestaat niet (meer). Bekijk onze behandelingen of neem contact op met Performance Fysiotherapie Twente in Enschede."
};
var seo_default = {
	home,
	contact,
	overmij,
	informatie,
	privacy,
	notFound
};
//#endregion
//#region src/locales/nl/shockwave-therapie.json
var shockwave_therapie_exports = /* @__PURE__ */ __exportAll({
	approach: () => approach,
	card: () => card,
	cta: () => cta,
	default: () => shockwave_therapie_default,
	hero: () => hero,
	image: () => image,
	indications: () => indications,
	intro: () => intro,
	meta: () => meta
});
var meta = {
	"title": "Shockwave therapie | Performance Fysiotherapie Twente",
	"description": "Shockwave therapie bij Performance Fysiotherapie Twente: behandeling van hardnekkige pees- en spierklachten met drukgolven als onderdeel van een persoonlijk behandelplan."
};
var card = {
	"title": "Shockwave therapie",
	"description": "Behandeling van hardnekkige pees- en spierklachten met drukgolven, gecombineerd met oefentherapie."
};
var image = { "alt": "Fysiotherapeut past shockwave therapie toe bij een patiënt" };
var hero = {
	"title": "Shockwave therapie",
	"subtitle": "Gerichte behandeling van hardnekkige pees- en spierklachten met drukgolven"
};
var intro = {
	"title": "Wat is shockwave therapie?",
	"paragraphs": [
		"Shockwave therapie is een behandelmethode waarbij met een speciaal apparaat korte, krachtige drukgolven door de huid heen worden afgegeven aan het te behandelen weefsel. Deze golven kunnen de doorbloeding en het herstelvermogen van het weefsel stimuleren en worden vaak ingezet bij klachten die al langere tijd aanhouden.",
		"Tijdens de behandeling wordt het apparaat op de pijnlijke plek geplaatst. Je kunt de drukgolven voelen als een tikkend of pulserend gevoel, dat soms licht ongemakkelijk is. Een sessie duurt meestal slechts enkele minuten en er worden geen naalden of medicatie gebruikt.",
		"Shockwave therapie wordt meestal niet als losstaande behandeling gebruikt. Het wordt gecombineerd met oefeningen, advies en het geleidelijk opbouwen van belasting om het herstel duurzaam te ondersteunen."
	]
};
var indications = {
	"title": "Met welke klachten kun je terecht?",
	"items": [
		"Tennisarm of golfarm",
		"Hielspoor en pijn onder de voetzool",
		"Achillespeesklachten",
		"Schouderklachten, zoals een kalkafzetting of peesirritatie",
		"Knieklachten, zoals een springersknie",
		"Heup- en bilklachten, zoals pijn aan de zijkant van de heup",
		"Hardnekkige spierpijn en triggerpoints",
		"Overbelastingsklachten en sportblessures die niet goed herstellen"
	]
};
var approach = { "text": "Bij Performance Fysiotherapie Twente beoordelen we eerst of shockwave therapie past bij de oorzaak van jouw klachten. Wanneer de behandeling geschikt is, zetten we deze gericht in als onderdeel van een persoonlijk behandelplan, in combinatie met actief oefenen en gericht advies." };
var cta = {
	"title": "Meer weten over shockwave therapie?",
	"text": "Benieuwd of shockwave therapie geschikt is voor jouw klachten? Neem gerust contact met ons op.",
	"button": "Maak een afspraak"
};
var shockwave_therapie_default = {
	meta,
	card,
	image,
	hero,
	intro,
	indications,
	approach,
	cta
};
//#endregion
//#region src/locales/nl/treatments.json
var treatments_exports = /* @__PURE__ */ __exportAll({
	behandelingen: () => behandelingen,
	default: () => treatments_default,
	readMore: () => readMore,
	titleHighlight: () => titleHighlight,
	titlePre: () => titlePre
});
var titlePre = "Mijn";
var titleHighlight = "Expertise";
var readMore = "Meer informatie";
var behandelingen = [
	{
		"icon": "bi bi-person-arms-up",
		"behandeling": "Manuele Therapie",
		"omschrijving": "Effectieve behandeling voor complexe gewricht- en wervelkolomklachten. Direct meer bewegingsvrijheid en minder pijn.",
		"slug": "manuele-therapie"
	},
	{
		"icon": "bi bi-lungs",
		"behandeling": "COPD",
		"omschrijving": "Effectieve begeleiding bij kortademigheid en verminderde belastbaarheid. Met gerichte training werken we aan conditie, kracht en beter functioneren in het dagelijks leven.",
		"slug": "copd"
	},
	{
		"icon": "bi bi-lightning-charge",
		"behandeling": "Dry Needling",
		"omschrijving": "Snelle en uiterst effectieve methode voor het uitschakelen van spierverhardingen (trigger points) die pijn uitstralen.",
		"slug": "dry-needling"
	},
	{
		"icon": "bi bi-heart-pulse",
		"behandeling": "Post-OP Revalidatie",
		"omschrijving": "Intensieve begeleiding na operaties zoals een nieuwe knie, heup of kruisbandreconstructie voor maximaal resultaat.",
		"slug": "post-op-revalidatie"
	},
	{
		"icon": "bi bi-clipboard-pulse",
		"behandeling": "Pre-op Revalidatie",
		"omschrijving": "Gerichte training vóór je operatie voor meer kracht, conditie en vertrouwen, zodat je herstel daarna een goede start maakt.",
		"slug": "pre-op-revalidatie"
	},
	{
		"icon": "bi bi-bandaid",
		"behandeling": "Medical Taping",
		"omschrijving": "Ondersteuning van spieren en gewrichten zonder bewegingsvrijheid te beperken. Ideaal tijdens sportwedstrijden.",
		"slug": "medical-taping"
	},
	{
		"icon": "bi bi-graph-up-arrow",
		"behandeling": "Fysiotraining",
		"omschrijving": "Gepersonaliseerde trainingsprogramma’s gericht op herstel, krachtopbouw en het verbeteren van mobiliteit en belastbaarheid.",
		"slug": "fysio-training"
	},
	{
		"icon": "bi bi-soundwave",
		"behandeling": "Shockwave Therapie",
		"omschrijving": "Krachtige drukgolven voor hardnekkige peesklachten en spierpijn, zoals tennisarm, hielspoor en schouderklachten. Stimuleert het herstel waar andere behandelingen stoppen.",
		"slug": "shockwave-therapie"
	}
];
var treatments_default = {
	titlePre,
	titleHighlight,
	readMore,
	behandelingen
};
//#endregion
//#region src/locales/nl/zorgverzekeraars.json
var zorgverzekeraars_exports = /* @__PURE__ */ __exportAll({
	default: () => zorgverzekeraars_default,
	highlight: () => highlight,
	label: () => label,
	text: () => text,
	title: () => title
});
var label = "zorgverzekeraars";
var title = "Contracten met alle Nederlandse zorgverzekeraars";
var text = "Ik heb contracten met alle Nederlandse zorgverzekeraars. Hierdoor kunnen behandelingen die hiervoor in aanmerking komen rechtstreeks bij jouw zorgverzekeraar worden gedeclareerd.";
var highlight = "Ik heb contracten met alle Nederlandse zorgverzekeraars.";
var zorgverzekeraars_default = {
	label,
	title,
	text,
	highlight
};
//#endregion
//#region src/i18n.js
var modules = /* #__PURE__ */ Object.assign({
	"./locales/en/aboutme.json": aboutme_exports$1,
	"./locales/en/behandelingenOverzicht.json": behandelingenOverzicht_exports$1,
	"./locales/en/common.json": common_exports$1,
	"./locales/en/contact.json": contact_exports$1,
	"./locales/en/copd.json": copd_exports$1,
	"./locales/en/dry-needling.json": dry_needling_exports$1,
	"./locales/en/faq.json": faq_exports$1,
	"./locales/en/fysio-training.json": fysio_training_exports$1,
	"./locales/en/home.json": home_exports$1,
	"./locales/en/informatie.json": informatie_exports$1,
	"./locales/en/manuele-therapie.json": manuele_therapie_exports$1,
	"./locales/en/medical-taping.json": medical_taping_exports$1,
	"./locales/en/notFound.json": notFound_exports$1,
	"./locales/en/post-op-revalidatie.json": post_op_revalidatie_exports$1,
	"./locales/en/pre-op-revalidatie.json": pre_op_revalidatie_exports$1,
	"./locales/en/pricing.json": pricing_exports$1,
	"./locales/en/seo.json": seo_exports$1,
	"./locales/en/shockwave-therapie.json": shockwave_therapie_exports$1,
	"./locales/en/treatments.json": treatments_exports$1,
	"./locales/en/zorgverzekeraars.json": zorgverzekeraars_exports$1,
	"./locales/nl/aboutme.json": aboutme_exports,
	"./locales/nl/behandelingenOverzicht.json": behandelingenOverzicht_exports,
	"./locales/nl/common.json": common_exports,
	"./locales/nl/contact.json": contact_exports,
	"./locales/nl/copd.json": copd_exports,
	"./locales/nl/dry-needling.json": dry_needling_exports,
	"./locales/nl/faq.json": faq_exports,
	"./locales/nl/fysio-training.json": fysio_training_exports,
	"./locales/nl/home.json": home_exports,
	"./locales/nl/informatie.json": informatie_exports,
	"./locales/nl/manuele-therapie.json": manuele_therapie_exports,
	"./locales/nl/medical-taping.json": medical_taping_exports,
	"./locales/nl/notFound.json": notFound_exports,
	"./locales/nl/post-op-revalidatie.json": post_op_revalidatie_exports,
	"./locales/nl/pre-op-revalidatie.json": pre_op_revalidatie_exports,
	"./locales/nl/pricing.json": pricing_exports,
	"./locales/nl/seo.json": seo_exports,
	"./locales/nl/shockwave-therapie.json": shockwave_therapie_exports,
	"./locales/nl/treatments.json": treatments_exports,
	"./locales/nl/zorgverzekeraars.json": zorgverzekeraars_exports
});
function loadMessages() {
	const messages = {};
	for (const path in modules) {
		const match = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/);
		if (!match) continue;
		const [, locale, namespace] = match;
		messages[locale] = messages[locale] || {};
		messages[locale][namespace] = modules[path].default;
	}
	return messages;
}
function createAppI18n() {
	return createI18n({
		legacy: false,
		locale: "nl",
		fallbackLocale: "nl",
		messages: loadMessages()
	});
}
//#endregion
//#region src/main.js
var createApp = ViteSSG(App_default, {
	routes,
	scrollBehavior
}, ({ app }) => {
	app.use(createAppI18n());
});
//#endregion
export { createApp };
