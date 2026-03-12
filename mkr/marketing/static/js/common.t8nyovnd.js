const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["static/js/account.hnhad62x.js", "static/js/vendor.mfoufhbt.js", "static/js/shared/account/step.ddlf30i3.js", "static/js/step.j5ovt7i2.js", "static/js/agreement.bvl0g1rf.js", "static/js/auth-manage.b8ciuq95.js", "static/js/feedback.igdco734.js"]))) => i.map(i => d[i]);
var e = Object.defineProperty
    , t = (t, a, o) => ((t, a, o) => a in t ? e(t, a, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: o
    }) : t[a] = o)(t, "symbol" != typeof a ? a + "" : a, o);
import { d as a, r as o, D as n, w as i, e as l, f as s, l as r, x as c, g as d, h as u, A as p, n as m, _ as g, y as v, z as h, C as f, u as y, W as _, X as b, c as w, Y as I, i as T, R as k, F as E, j as A, m as S, E as C, s as L, Z as R, S as P, $ as D, B as N, I as O, L as x, a0 as M, a1 as U, k as $, b as B, N as V, a2 as G, a3 as q, o as H, a4 as j, a5 as F, a6 as z, a7 as W, a8 as Z, p as K, a9 as Y, aa as J, v as Q, ab as X, J as ee, ac as te, M as ae, ad as oe, K as ne, ae as ie, af as le, ag as se, q as re, ah as ce, ai as de, aj as ue, ak as pe, al as me, am as ge, an as ve, ao as he, ap as fe, aq as ye, ar as _e, as as be, at as we, au as Ie, a as Te, av as ke, aw as Ee, T as Ae, ax as Se, ay as Ce, az as Le, aA as Re, aB as Pe, aC as De, aD as Ne, aE as Oe, aF as xe, aG as Me, aH as Ue, aI as $e, aJ as Be, aK as Ve, aL as Ge, aM as qe, aN as He, aO as je, aP as Fe, aQ as ze, aR as We, aS as Ze, aT as Ke, aU as Ye, aV as Je, aW as Qe } from "./vendor.mfoufhbt.js";
const Xe = "data:image/svg+xml,%3csvg%20width='32'%20height='16'%20viewBox='0%200%2032%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M0%208C0%203.58172%203.58172%200%208%200H24C28.4183%200%2032%203.58172%2032%208C32%2012.4183%2028.4183%2016%2024%2016H3C1.34315%2016%200%2014.6569%200%2013V8Z'%20fill='%23D93B3B'/%3e%3cpath%20d='M5.40234%2011.5V4.3418H6.80859L9.73828%209.12207V4.3418H11.0811V11.5H9.63086L6.74512%206.83203V11.5H5.40234ZM12.6143%2011.5V4.3418H17.9219V5.55273H14.0596V7.13965H17.6533V8.3457H14.0596V10.2939H18.0586V11.5H12.6143ZM20.2998%2011.5L18.5908%204.3418H20.0703L21.1494%209.25879L22.458%204.3418H24.1768L25.4316%209.3418L26.5303%204.3418H27.9854L26.2471%2011.5H24.7139L23.2881%206.14844L21.8672%2011.5H20.2998Z'%20fill='white'/%3e%3c/svg%3e"
    , et = {
        key: 0,
        class: "ie-screen-text"
    }
    , tt = g(a({
        name: "BrowserCompatibilityTip",
        emits: ["show-compatibility-tip"],
        setup(e, { emit: t }) {
            const a = "您正在使用非Chrome浏览器访问vivo营销平台，兼容性未经验证，可能导致一些未知的问题。为了更好的操作体验，建议您使用Chrome浏览器访问vivo营销平台。我们正在努力优化对您当前使用浏览器的兼容性，您可以在平台完成兼容性优化后继续使用当前浏览器"
                , g = o("");
            n((() => {
                v()
            }
            ));
            const v = () => {
                if (!h())
                    return g.value = "您正在使用移动端访问vivo营销平台，目前平台仅对移动端提供有限的功能支持，移动端兼容性未经验证，可能导致一些未知的问题。请注意验证您的操作结果。建议新建、编辑广告等复杂操作在PC端使用Chrome浏览器完成。",
                        !0;
                const e = navigator.userAgent
                    , t = e.indexOf("compatible") > -1 && e.indexOf("MSIE") > -1
                    , o = e.indexOf("Edge") > -1 && !t
                    , n = e.indexOf("Trident") > -1 && e.indexOf("rv:11.0") > -1
                    , i = new RegExp("MSIE (\\d+\\.\\d+);");
                if (!t)
                    return o || n ? (g.value = a,
                        !0) : e.indexOf("Chrome") > -1 ? e.toLowerCase().indexOf("se 2.x") > -1 || e.indexOf("Edg") > -1 || e.indexOf("360EE") > -1 ? (g.value = a,
                            !0) : e.indexOf("OPR") > -1 ? (g.value = "您正在使用非Chrome浏览器访问vivo营销平台，兼容性未经验证，极易导致一些未知的问题。为了降低操作风险，建议您使用Chrome浏览器访问vivo营销平台。",
                                !0) : (g.value = "",
                                    !1) : (g.value = a,
                                        !0);
                {
                    i.test(e);
                    const t = parseFloat(RegExp.$1);
                    if (t >= 9 && t < 11)
                        return g.value = "您正在使用非Chrome浏览器访问vivo营销平台，兼容性未经验证，可能导致一些未知的问题。为了更好的操作体验，建议您使用Chrome浏览器访问vivo营销平台。",
                            !0
                }
            }
                , h = () => {
                    const e = navigator.userAgent
                        , t = ["Android", "iPhone", "SymbianOS", "Windows Phone", "iPad", "iPod"];
                    let a = !0;
                    for (let o = 0; o < t.length; o++)
                        if (e.indexOf(t[o]) > 0) {
                            a = !1;
                            break
                        }
                    return a
                }
                ;
            return i((() => g.value), ((e, a) => {
                t("show-compatibility-tip", !!e)
            }
            ), {
                immediate: !0
            }),
                (e, t) => {
                    const a = m("mkt-icon-font");
                    return g.value ? (l(),
                        s("div", et, [r(c(g.value) + " ", 1), d("div", {
                            class: "ie-close",
                            onClick: t[0] || (t[0] = e => g.value = "")
                        }, [u(a, {
                            type: "close"
                        })])])) : p("", !0)
                }
        }
    }), [["__scopeId", "data-v-462c6df3"]])
    , at = {
        class: "block-tips-wrap"
    }
    , ot = (e => (v("data-v-f1726cb7"),
        e = e(),
        h(),
        e))((() => d("div", {
            class: "btw-txt"
        }, " 我们检测到您可能开启了广告拦截插件，它的部分策略可能会影响到vivo营销平台正常功能的使用。 你可以设定特殊规则或将vivo营销平台加入白名单，以便我们更好地提供服务。 ", -1)))
    , nt = g(a({
        __name: "AdBlockPluginTips",
        emits: ["close"],
        setup(e, { emit: t }) {
            function a() {
                t("close")
            }
            return (e, t) => {
                const o = m("mkt-icon-font");
                return l(),
                    s("div", at, [ot, d("div", {
                        class: "ie-close",
                        onClick: a
                    }, [u(o, {
                        type: "close"
                    })])])
            }
        }
    }), [["__scopeId", "data-v-f1726cb7"]])
    , it = {
        1: "tongzhigonggao",
        2: "shenhexiaoxi",
        3: "zhanghuxiaoxi"
    }
    , lt = {
        1: "广告计划",
        2: "广告组",
        3: "广告"
    }
    , st = {
        1: "标题",
        2: "图片",
        3: "落地页",
        4: "其他",
        5: "视频"
    }
    , rt = {
        IMAGE: {
            model: "ad",
            type: 1
        },
        FILE: {
            model: "ad",
            type: 2
        },
        VIDEO: {
            model: "ad",
            type: 3
        },
        ACCOUNT: {
            model: "account",
            type: 2
        }
    }
    , ct = ["src"]
    , dt = g(a({
        name: "ImageView",
        props: {
            isShow: {
                type: Boolean,
                default: !0
            },
            previewUrl: {
                type: String,
                default: ""
            }
        },
        emits: ["update:isShow"],
        setup(e, { emit: t }) {
            const a = e
                , { isShow: o, previewUrl: n } = f(a)
                , i = () => {
                    t("update:isShow", !1)
                }
                ;
            return (e, t) => y(o) ? (l(),
                s("div", {
                    key: 0,
                    class: "view-content",
                    onClick: i
                }, [d("img", {
                    src: y(n),
                    class: "view-image"
                }, null, 8, ct)])) : p("", !0)
        }
    }), [["__scopeId", "data-v-55c3e7f9"]])
    , ut = _.enc.Utf8.parse("115o98eDSioFC111")
    , pt = _.enc.Utf8.parse("1234567890020300");
const mt = 601
    , gt = ".vivo.com.cn"
    , vt = "b_marketing_subid"
    , ht = "https://aikefu-gateway-pre.vmic.xyz/kefuhub/marketing_center/interact.web"
    , ft = "https://aikefu.vivo.com.cn/kefuhub/marketing_center/interact.web"
    , yt = "https://aikefu-gateway-pre.vmic.xyz/kefuhub/marketing_center/suggestquery.do"
    , _t = "https://aikefu.vivo.com.cn/kefuhub/marketing_center/suggestquery.do";
function bt(...e) {
    let t = 0;
    const a = {};
    for (; t < arguments.length; t++) {
        const e = arguments[t];
        for (const t in e)
            a[t] = e[t]
    }
    return a
}
function wt(e) {
    return e.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent)
}
const It = function e(t) {
    function a() { }
    function o(e, o, n) {
        if ("undefined" == typeof document)
            return;
        "number" == typeof (n = bt({
            path: "/"
        }, a.defaults, n)).expires && (n.expires = new Date(1 * +new Date + 864e5 * n.expires)),
            n.expires = n.expires ? n.expires.toUTCString() : "";
        try {
            const e = JSON.stringify(o);
            /^[{[]/.test(e) && (o = e)
        } catch (l) { }
        o = t.write ? t.write(o, e) : String(o),
            e = encodeURIComponent(String(e)).replace(/[()]/g, escape);
        let i = "";
        for (const t in n)
            n[t] && (i += `; ${t}`,
                !0 !== n[t] && (i += `=${n[t].split(";")[0]}`));
        return document.cookie = `${e}=${o}${i}`
    }
    function n(e, a) {
        if ("undefined" == typeof document)
            return;
        const o = {}
            , n = document.cookie ? document.cookie.split("; ") : [];
        let i = 0;
        for (; i < n.length; i++) {
            const s = n[i].split("=");
            let r = s.slice(1).join("=");
            a || '"' !== r.charAt(0) || (r = r.slice(1, -1));
            try {
                const n = wt(s[0]);
                if (r = (t.read || t)(r, n) || wt(r),
                    a)
                    try {
                        r = JSON.parse(r)
                    } catch (l) { }
                if (o[n] = r,
                    e === n)
                    break
            } catch (l) { }
        }
        return e ? o[e] : o
    }
    return a.set = o,
        a.get = function (e) {
            return n(e, !1)
        }
        ,
        a.getJSON = function (e) {
            return n(e, !0)
        }
        ,
        a.remove = function (e, t) {
            o(e, "", bt(t, {
                expires: -1
            }))
        }
        ,
        a.defaults = {},
        a.withConverter = e,
        a
}((function () { }
))
    , Tt = [{
        route: "/newproperty/rta-manage",
        name: "RTA管理",
        whitelist: ["rtaManagement"],
        relation: ""
    }, {
        route: "/newproperty/channel",
        name: "渠道包管理",
        whitelist: ["channelPackage"],
        relation: "",
        isNewAuth: !0
    }]
    , kt = window.MktUtils || {}
    , { asyncLoadImage: Et, ellipsis: At, createFormData: St, sendTrack: Ct, routingCheck: Lt } = kt
    , Rt = (e, t = 9) => At(e, t)
    , Pt = (e = "") => e.length
    , Dt = (e, t, a) => new Promise(((o, n) => {
        var i;
        const l = t.types.includes(e.type)
            , s = e.size / 1024 < t.size;
        l ? s ? void 0 !== t.width && void 0 !== t.height ? null == (i = null == window ? void 0 : window.MktUtils) || i.asyncLoadImage((e => {
            const i = e.width === t.width && e.height === t.height;
            i || (a ? t.errMsgText[a] = t.errMsg.HW : t.errMsgText = t.errMsg.HW,
                n(new Error(t.errMsg.HW))),
                l && s && i && (a ? t.errMsgText[a] = void 0 === t.errMsgText[a] ? "" : void 0 : t.errMsgText = void 0 === t.errMsgText ? "" : void 0,
                    o())
        }
        ))(e) : l && s && (a ? t.errMsgText[a] = void 0 === t.errMsgText[a] ? "" : void 0 : t.errMsgText = void 0 === t.errMsgText ? "" : void 0,
            o()) : (a ? t.errMsgText[a] = t.errMsg.SIZE : t.errMsgText = t.errMsg.SIZE,
                n(new Error(t.errMsg.SIZE))) : (a ? t.errMsgText[a] = t.errMsg.TYPE : t.errMsgText = t.errMsg.TYPE,
                    n(new Error(t.errMsg.TYPE)))
    }
    ))
    , Nt = (e, t, a) => {
        const o = e && e.style;
        if (o) {
            if (void 0 === a)
                return document.defaultView && document.defaultView.getComputedStyle ? a = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (a = e.currentStyle),
                    void 0 === t ? a : a[t];
            t in o || -1 !== t.indexOf("webkit") || (t = `-webkit-${t}`),
                o[t] = a + ("string" == typeof a ? "" : "px")
        }
    }
    , Ot = !!navigator.userAgent.match(/(?:Trident.*rv[ :]?11\.|msie|iemobile)/i)
    , xt = e => {
        if (!e || !e.getBoundingClientRect)
            return Mt();
        let t = e;
        do {
            if (t.clientHeight < t.scrollHeight) {
                const e = Nt(t) || {};
                if (t.clientHeight < t.scrollHeight && ("auto" === e.overflowY || "scroll" === e.overflowY))
                    return t && t.getBoundingClientRect && t !== document.body ? t : Mt()
            }
            t = t.parentNode
        } while (t);
        return Mt()
    }
    , Mt = () => Ot ? document.documentElement : document.scrollingElement
    , Ut = e => St(e)
    , $t = e => {
        if (!e)
            return null;
        const t = new b;
        return t.setPublicKey("MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCpCtF/Tb8RLg207RRMtSPMo2vdNePDOT853pcwG+WIUWP6QY1q4E+MQPBD64gnbsLpI1vBYJIfgFnau2Zuq6EI7ISMJwv9VWKuiq6gFKbb+jOs5xxCRP04cmxk5AUrT0/8StrygmntEAynnIXkASO7Nai1DUmj6MQ9MQaJ/vYLuQIDAQAB"),
            t.encrypt(e)
    }
    , Bt = (e, t = {}, a = {}) => {
        var o;
        const n = window.sessionStorage.getItem("adm-uid") || "";
        return null == (o = null == window ? void 0 : window.ADMONITOR) ? void 0 : o.sendTrack({
            userId: n,
            buriedPointId: e,
            extraParam: t
        }, a)
    }
    , Vt = () => {
        const e = It.get(vt);
        e && It.set("b_account_cpd_uid", function (e) {
            const t = e
                , a = _.AES.encrypt(t, ut, {
                    iv: pt,
                    mode: _.mode.CBC,
                    padding: _.pad.Pkcs7
                }).toString();
            return encodeURIComponent(a)
        }(e), {
            path: "/",
            domain: ".vivo.com.cn"
        })
    }
    ;
const Gt = "/api"
    , qt = () => Qs.get(`${Gt}/account/ad/qualification/new/type/list`)
    , Ht = (e = {}) => Qs.get(`${Gt}/finance/update/dailyBudget`, {
        params: e
    })
    , jt = e => Qs.post(`${Gt}/ad/copy/queryAdCopyTaskByLastId`, e)
    , Ft = `${Gt}/excel/export/retryExport`
    , zt = `${Gt}/v1/excel/export/retryExport`
    , Wt = `${Gt}/excel/export/downloadReport`
    , Zt = `${Gt}/v1/excel/export/downloadReport`
    , Kt = `${Gt}/common/file/upload`
    , Yt = (e = {}) => Qs.get(`${Gt}/img/video/update/noticed`, {
        params: e
    })
    , Jt = (e = {}) => Qs.get(`${Gt}/stats/customColumnList`, {
        params: e
    })
    , Qt = (e = {}) => Qs.post(`${Gt}/ad/budgetPlan/accountLevel/add`, e)
    , Xt = (e = {}) => Qs.post(`${Gt}/ad/budgetPlan/accountLevel/modify`, e)
    , ea = {
        class: "derived"
    }
    , ta = {
        class: "creative-list"
    }
    , aa = {
        class: "creative"
    }
    , oa = (e => (v("data-v-d05172bb"),
        e = e(),
        h(),
        e))((() => d("div", null, [r(" 一键转换仅限审核通过的创意, "), d("br"), r(" 待审核状态的创意可等待其审核 "), d("br"), r(" 完成后再次点击一键转换 ")], -1)))
    , na = {
        class: "dialog-footer"
    }
    , ia = g(a({
        name: "CreativeDerivedDialog",
        props: {
            creativeDerivedVisible: {
                type: Boolean,
                default: !1
            },
            date: {
                type: String,
                default: ""
            }
        },
        emits: ["update:creativeDerivedVisible"],
        setup(e, { emit: t }) {
            const a = e
                , g = S()
                , { creativeDerivedVisible: v, date: h } = f(a)
                , _ = o(!1)
                , b = o([])
                , N = {
                    0: "未派生",
                    1: "未派生",
                    2: "派生中",
                    3: "派生成功",
                    4: "派生失败"
                }
                , O = {
                    1: "待审核",
                    2: "审核通过",
                    3: "审核不通过"
                };
            w((() => g.getters["global/adConfigList"]));
            const x = w((() => g.getters["global/queryInfo"]))
                , M = w((() => 0 === b.value.length));
            n((() => {
                b.value = []
            }
            ));
            const U = () => {
                Bt("mkt_promotion_picToVideo_confirmCancel"),
                    t("update:creativeDerivedVisible", !1)
            }
                , $ = I((function () {
                    if (0 === b.value.length)
                        return C({
                            message: "请选择创意进行转换投放。",
                            type: "warning"
                        });
                    var e;
                    Bt("mkt_promotion_picToVideo_confirmConvert"),
                        t("update:creativeDerivedVisible", !1),
                        (e = b.value,
                            Qs.post(`${Gt}/img/video/derive`, e)).then((() => {
                                C({
                                    message: "操作成功",
                                    type: "success"
                                })
                            }
                            ))
                }
                ), 300)
                , B = (e, t) => {
                    for (let a = 0; a < e.length; a++)
                        if (e[a].id === t.id)
                            return e.splice(a, 1),
                                e
                }
                ;
            return i((() => v.value), (async (e, t) => {
                _.value = e,
                    _.value ? P((async () => {
                        await (async () => {
                            const e = h.value || D().format("YYYY-MM-DD HH:mm:ss");
                            await g.dispatch("global/getQueryInfo", {
                                date: e
                            })
                        }
                        )(),
                            Bt("mkt_promotion_picToVideo_exposure"),
                            b.value = [],
                            x.value.forEach((e => {
                                0 !== e.state && 1 !== e.state || 2 !== e.auditState ? e.checked = !1 : (e.checked = !0,
                                    b.value.push({
                                        id: e.id,
                                        creativeId: e.creativeId
                                    }))
                            }
                            ))
                    }
                    )) : b.value = []
            }
            )),
                (e, t) => {
                    const a = m("el-icon")
                        , o = m("el-checkbox")
                        , n = m("mkt-preview-image")
                        , i = m("el-tooltip")
                        , g = m("el-scrollbar")
                        , v = m("el-button")
                        , h = m("el-dialog");
                    return l(),
                        s("div", ea, [u(h, {
                            modelValue: _.value,
                            "onUpdate:modelValue": t[0] || (t[0] = e => _.value = e),
                            title: "视频创意派生服务",
                            "before-close": U,
                            "append-to-body": !0,
                            width: "980px"
                        }, {
                            footer: T((() => [d("span", na, [u(v, {
                                onClick: U
                            }, {
                                default: T((() => [r("取 消")])),
                                _: 1
                            }), u(v, {
                                type: "primary",
                                disabled: y(M),
                                onClick: y($)
                            }, {
                                default: T((() => [r("一键转换投放")])),
                                _: 1
                            }, 8, ["disabled", "onClick"])])])),
                            default: T((() => [d("h4", null, [u(a, {
                                class: "tinct"
                            }, {
                                default: T((() => [u(y(k))])),
                                _: 1
                            }), r(" 系统已为您优选出下列图片创意，可一键转换为视频类创意进行投放，是否需要转换并投放？ ")]), u(g, {
                                style: {
                                    height: "400px"
                                }
                            }, {
                                default: T((() => [d("ul", ta, [(l(!0),
                                    s(E, null, A(y(x), ((e, t) => (l(),
                                        s("li", {
                                            key: t
                                        }, [u(o, {
                                            modelValue: e.checked,
                                            "onUpdate:modelValue": t => e.checked = t,
                                            disabled: 0 !== e.state && 1 !== e.state || 2 !== e.auditState,
                                            onChange: t => ((e, t) => {
                                                e ? b.value.push({
                                                    id: t.id,
                                                    creativeId: t.creativeId
                                                }) : B(b.value, t)
                                            }
                                            )(t, e)
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"]), u(n, {
                                            src: e.imgFullPath
                                        }, null, 8, ["src"]), d("nav", null, [d("p", aa, [r(" 创意id： "), d("span", null, c(e.creativeId), 1)]), u(i, {
                                            class: "item",
                                            effect: "dark",
                                            content: e.title,
                                            placement: "top-start",
                                            disabled: !(y(Pt)(e.title) > 12)
                                        }, {
                                            default: T((() => [d("p", null, [r(" 创意标题： "), d("span", null, c(y(Rt)(e.title, 12)), 1)])])),
                                            _: 2
                                        }, 1032, ["content", "disabled"]), d("p", null, "派生状态：" + c(N[e.state]), 1), d("p", null, [r(" 审核状态： " + c(O[e.auditState]) + " ", 1), 2 !== e.auditState ? (l(),
                                            L(i, {
                                                key: 0,
                                                class: "item",
                                                effect: "dark",
                                                content: e.title,
                                                placement: "top-start"
                                            }, {
                                                content: T((() => [oa])),
                                                default: T((() => [u(a, null, {
                                                    default: T((() => [u(y(R))])),
                                                    _: 1
                                                })])),
                                                _: 2
                                            }, 1032, ["content"])) : p("", !0)])])])))), 128))])])),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["modelValue"])])
                }
        }
    }), [["__scopeId", "data-v-d05172bb"]])
    , la = {
        class: "dialog-header"
    }
    , sa = {
        class: "h-left"
    }
    , ra = {
        class: "header-title"
    }
    , ca = {
        class: "header-sub-title"
    }
    , da = {
        class: "h-right"
    }
    , ua = {
        class: "go-modify"
    }
    , pa = {
        class: "table-view"
    }
    , ma = ["innerHTML"]
    , ga = g(a({
        __name: "MaterialNoPassDetail",
        props: {
            drawerVisible: {
                type: Boolean,
                default: !1
            },
            rowData: {
                default: () => ({})
            },
            adName: {
                default: ""
            }
        },
        emits: ["hide-drawer"],
        setup(e, { emit: t }) {
            const a = e
                , { drawerVisible: o, rowData: n, adName: i } = f(a)
                , s = w((() => [{
                    materialType: n.value.remark.materialTypeValue || "-",
                    auditRemark: n.value.remark.auditRemark || "-"
                }]));
            function p() {
                t("hide-drawer")
            }
            const g = N();
            function v() {
                const e = {
                    path: "/newpromotion/advertisement",
                    query: {
                        check: !0,
                        ...{
                            aid: n.value.remark.adId,
                            mcode: n.value.remark.materialCode
                        }
                    }
                };
                g.push(e)
            }
            return (e, t) => {
                const a = m("el-button")
                    , i = m("el-table-column")
                    , g = m("el-table")
                    , h = m("el-drawer");
                return l(),
                    L(h, {
                        modelValue: y(o),
                        "onUpdate:modelValue": t[0] || (t[0] = e => O(o) ? o.value = e : null),
                        "custom-class": "root-app__detail-board",
                        "destroy-on-close": !0,
                        "append-to-body": !0,
                        title: y(n).name,
                        direction: "rtl",
                        "with-header": !1,
                        "before-close": p,
                        size: "600"
                    }, {
                        default: T((() => [d("div", la, [d("div", sa, [d("div", ra, "素材Code: " + c(y(n).remark.materialCode), 1), d("div", ca, "所属广告：" + c(y(n).remark.adId || "-"), 1)]), d("div", da, [d("div", ua, [u(a, {
                            type: "primary",
                            text: "",
                            size: "small",
                            onClick: v
                        }, {
                            default: T((() => [r("去修改 >")])),
                            _: 1
                        })])])]), d("div", pa, [u(g, {
                            data: y(s),
                            size: "small"
                        }, {
                            default: T((() => [u(i, {
                                prop: "materialType",
                                label: "素材类型",
                                width: "100"
                            }), u(i, {
                                prop: "auditRemark",
                                label: "审核结果"
                            }, {
                                default: T((e => [d("div", {
                                    innerHTML: e.row.auditRemark
                                }, null, 8, ma)])),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["data"])])])),
                        _: 1
                    }, 8, ["modelValue", "title"])
            }
        }
    }), [["__scopeId", "data-v-920fe291"]])
    , va = {
        class: "message-list_condition"
    }
    , ha = {
        class: "list-condition_select"
    }
    , fa = {
        class: "msg-content"
    }
    , ya = ["innerHTML"]
    , _a = {
        class: "list-opt"
    }
    , ba = g(a({
        name: "MessageList",
        setup(e) {
            const t = S()
                , a = N()
                , c = x()
                , g = [{
                    value: "",
                    label: "全部"
                }, {
                    value: 1,
                    label: "已读"
                }, {
                    value: 0,
                    label: "未读"
                }]
                , v = o()
                , h = o([])
                , f = o(!1)
                , _ = o("")
                , b = o("")
                , I = o(!1)
                , k = o("")
                , R = o(!1)
                , D = w((() => t.getters["global/messageList"]))
                , B = w((() => t.getters["global/messageFilters"]))
                , V = e => e.id
                , G = e => ({
                    set(a) {
                        t.commit("global/UPDATE_MESSAGE_FILTERS", {
                            [e]: a,
                            pageIndex: 1
                        })
                    },
                    get: () => B.value[e]
                })
                , q = w(G("readFlag"))
                , H = w(G("msgType"))
                , j = w((() => ["", "2"].includes(String(H.value))));
            n((async () => {
                window.making = Q,
                    document.body.style.overflow = "hidden",
                    R.value = !0,
                    await t.dispatch("global/getMsgList"),
                    R.value = !1
            }
            )),
                M((() => {
                    document.body.style.overflow = "visible"
                }
                ));
            const F = e => {
                var t;
                return j.value && !!(null == e ? void 0 : e.remark) && !!(null == (t = null == e ? void 0 : e.remark) ? void 0 : t.auditRecordId) && (!!(null == e ? void 0 : e.remark.creativeId) || !!e.remark.advertisementId)
            }
                ;
            const z = () => {
                t.commit("global/UPDATE_MESSAGE_LIST_STATE", !1)
            }
                , W = e => {
                    t.commit("global/UPDATE_MESSAGE_FILTERS", {
                        pageIndex: e
                    })
                }
                , Z = async e => {
                    if (e.readFlag = 1,
                        h.value.indexOf(e.id) < 0)
                        h.value = [],
                            h.value.push(e.id),
                            await t.dispatch("global/getMsgDetail", {
                                id: e.id,
                                msgCategory: e.msgCategory
                            }).then((async t => {
                                _.value = t && t.content || "",
                                    _.value = _.value.replace("<img", "<br/><img"),
                                    _.value = _.value.replace("__IMG_VIDEO__点击查看详情以使用本服务__IMG_VIDEO__", `<a href="javascript:;" class="img-video"  onClick="making('${e.sendDate}')">点击查看详情以使用本服务</a>`)
                            }
                            ));
                    else {
                        const t = h.value.indexOf(e.id);
                        t > -1 && h.value.splice(t, 1)
                    }
                    P((() => {
                        var e, t;
                        null == (t = null == (e = v.value) ? void 0 : e.doLayout) || t.call(e)
                    }
                    ))
                }
                , K = e => {
                    v.value.toggleRowExpansion(e)
                }
                , Y = ({ row: e, column: t, rowIndex: a, columnIndex: o }) => {
                    if (1 === e.readFlag)
                        return {
                            color: "#BFBFBF"
                        }
                }
                , J = e => {
                    const t = e.target;
                    t && "img" === t.tagName.toLowerCase() && (I.value = !0,
                        k.value = t.getAttribute("src"))
                }
                , Q = e => {
                    b.value = e,
                        Bt("mkt_promotion_picToVideo_msgInnerClick"),
                        f.value = !0
                }
                ;
            i((() => B.value), (async (e, a) => {
                R.value = !0,
                    await t.dispatch("global/getMsgList"),
                    R.value = !1
            }
            ), {
                deep: !0
            });
            const X = o(!1)
                , ee = o({});
            return (e, o) => {
                const n = m("el-radio-button")
                    , i = m("el-radio-group")
                    , w = m("el-option")
                    , S = m("el-select")
                    , P = m("mkt-icon-font")
                    , N = m("router-link")
                    , x = m("el-table-column")
                    , M = m("el-button")
                    , G = m("el-table")
                    , j = m("el-pagination")
                    , Q = U("loading");
                return l(),
                    s("div", {
                        class: "message-list-wrap",
                        onClick: o[8] || (o[8] = e => y(t).commit("global/UPDATE_MESSAGE_LIST_STATE", !1))
                    }, [d("div", {
                        id: "messageList",
                        class: "message-list",
                        onClick: o[5] || (o[5] = e => e.stopPropagation())
                    }, [d("div", null, [d("div", va, [u(i, {
                        modelValue: y(H),
                        "onUpdate:modelValue": o[0] || (o[0] = e => O(H) ? H.value = e : null)
                    }, {
                        default: T((() => [u(n, {
                            label: ""
                        }, {
                            default: T((() => [r("全部消息")])),
                            _: 1
                        }), u(n, {
                            label: "1"
                        }, {
                            default: T((() => [r("通知公告")])),
                            _: 1
                        }), u(n, {
                            label: "2"
                        }, {
                            default: T((() => [r("审核消息")])),
                            _: 1
                        }), u(n, {
                            label: "3"
                        }, {
                            default: T((() => [r("账号消息")])),
                            _: 1
                        })])),
                        _: 1
                    }, 8, ["modelValue"]), d("div", ha, [u(S, {
                        modelValue: y(q),
                        "onUpdate:modelValue": o[1] || (o[1] = e => O(q) ? q.value = e : null),
                        placeholder: "全部"
                    }, {
                        default: T((() => [(l(),
                            s(E, null, A(g, (e => u(w, {
                                key: e.value,
                                label: e.label,
                                value: e.value
                            }, null, 8, ["label", "value"]))), 64))])),
                        _: 1
                    }, 8, ["modelValue"])]), u(N, {
                        to: {
                            path: "/tools/message-subscription"
                        }
                    }, {
                        default: T((() => [u(P, {
                            type: "setting",
                            onClick: z
                        })])),
                        _: 1
                    })]), $((l(),
                        L(G, {
                            ref_key: "multipleTableRef",
                            ref: v,
                            class: "msg-table",
                            type: "index",
                            "row-key": V,
                            "expand-row-keys": h.value,
                            data: y(D).list,
                            height: "calc(100vh - 210px)",
                            lazy: "",
                            style: {
                                width: "100%"
                            },
                            "cell-style": Y,
                            onExpandChange: Z,
                            onRowClick: K
                        }, {
                            default: T((() => [u(x, {
                                label: "",
                                align: "left",
                                width: "50"
                            }, {
                                default: T((e => [u(P, {
                                    type: y(it)[null == e ? void 0 : e.row.msgType]
                                }, null, 8, ["type"])])),
                                _: 1
                            }), u(x, {
                                label: "",
                                prop: "title",
                                align: "left",
                                "show-overflow-tooltip": !0
                            }), u(x, {
                                label: "",
                                prop: "sendDate",
                                align: "left",
                                width: "160"
                            }), u(x, {
                                type: "expand",
                                width: "30",
                                align: "left"
                            }, {
                                default: T((e => {
                                    var o, n, i, s;
                                    return [d("div", fa, [d("p", {
                                        class: "list-content",
                                        onClick: J,
                                        innerHTML: _.value
                                    }, null, 8, ya), d("p", _a, [(null == e ? void 0 : e.row.remark) && ((null == e ? void 0 : e.row.remark.creativeId) || (null == e ? void 0 : e.row.remark.advertisementId)) && !F(null == e ? void 0 : e.row) ? (l(),
                                        L(M, {
                                            key: 0,
                                            class: "del-btn",
                                            size: "small",
                                            type: "primary",
                                            text: "",
                                            onClick: t => (e => {
                                                const { query: t } = c || {}
                                                    , o = {};
                                                if (["creativeId", "advertisementId"].forEach((a => {
                                                    if (e[a] && (o[a] = e[a]),
                                                        o[a] && t[a] && o[a] === Number(t[a]))
                                                        return location.reload(),
                                                            !1
                                                }
                                                )),
                                                    Object.keys(o).length > 0) {
                                                    const e = {
                                                        path: "/promotion/advertisement/advertisement",
                                                        query: {
                                                            check: !0,
                                                            ...o
                                                        }
                                                    };
                                                    a.push(e)
                                                }
                                            }
                                            )(null == e ? void 0 : e.row.remark)
                                        }, {
                                            default: T((() => [r(" 查看 ")])),
                                            _: 2
                                        }, 1032, ["onClick"])) : p("", !0), F(null == e ? void 0 : e.row) ? (l(),
                                            L(M, {
                                                key: 1,
                                                class: "del-btn",
                                                size: "small",
                                                type: "primary",
                                                text: "",
                                                onClick: a => (e => {
                                                    const a = {
                                                        isShow: !0,
                                                        creativeInfo: null == e ? void 0 : e.remark,
                                                        isShowToModify: !0
                                                    };
                                                    t.commit("global/SET_NO_PASS", a)
                                                }
                                                )(null == e ? void 0 : e.row)
                                            }, {
                                                default: T((() => [r(" 不通过原因 ")])),
                                                _: 2
                                            }, 1032, ["onClick"])) : p("", !0), (null == (n = null == (o = e.row) ? void 0 : o.remark) ? void 0 : n.materialCode) && (null == (s = null == (i = e.row) ? void 0 : i.remark) ? void 0 : s.adId) ? (l(),
                                                L(M, {
                                                    key: 2,
                                                    class: "del-btn",
                                                    size: "small",
                                                    type: "primary",
                                                    text: "",
                                                    onClick: t => function (e) {
                                                        var t, o;
                                                        (null == (t = null == e ? void 0 : e.remark) ? void 0 : t.adId) ? a.push(`/newpromotion/advertisement?aid=${null == (o = null == e ? void 0 : e.remark) ? void 0 : o.adId}`) : C.warning("广告ID未提供，跳转失败")
                                                    }(e.row)
                                                }, {
                                                    default: T((() => [r(" 查看 ")])),
                                                    _: 2
                                                }, 1032, ["onClick"])) : p("", !0), u(M, {
                                                    class: "del-btn",
                                                    size: "small",
                                                    type: "primary",
                                                    text: "",
                                                    onClick: a => {
                                                        return o = null == e ? void 0 : e.row,
                                                            void t.dispatch("global/deleteMsg", {
                                                                id: o.id,
                                                                msgCategory: o.msgCategory
                                                            });
                                                        var o
                                                    }
                                                }, {
                                                    default: T((() => [r(" 删除 ")])),
                                                    _: 2
                                                }, 1032, ["onClick"])])])]
                                }
                                )),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["expand-row-keys", "data"])), [[Q, R.value]]), u(j, {
                            "page-size": y(B).pageSize,
                            "onUpdate:page-size": o[2] || (o[2] = e => y(B).pageSize = e),
                            class: "message-list-pagination",
                            background: "",
                            layout: "prev, pager, next",
                            total: y(D).total,
                            "current-page": y(B).pageIndex,
                            onCurrentChange: W
                        }, null, 8, ["page-size", "total", "current-page"])]), u(dt, {
                            "is-show": I.value,
                            "onUpdate:is-show": o[3] || (o[3] = e => I.value = e),
                            "preview-url": k.value
                        }, null, 8, ["is-show", "preview-url"]), u(ia, {
                            ref: "reference",
                            "creative-derived-visible": f.value,
                            "onUpdate:creative-derived-visible": o[4] || (o[4] = e => f.value = e),
                            date: b.value
                        }, null, 8, ["creative-derived-visible", "date"])]), X.value ? (l(),
                            L(ga, {
                                key: 0,
                                "drawer-visible": X.value,
                                "onUpdate:drawer-visible": o[6] || (o[6] = e => X.value = e),
                                "row-data": ee.value,
                                "ad-name": "",
                                onHideDrawer: o[7] || (o[7] = e => X.value = !1)
                            }, null, 8, ["drawer-visible", "row-data"])) : p("", !0)])
            }
        }
    }), [["__scopeId", "data-v-08e7736c"]])
    , wa = "latest_login_version"
    , Ia = ["home", "ads", "promotion", "report", "finance", "property", "tools", "newhome", "newads", "newpromotion", "newreport", "newfinance", "newproperty", "newtools"]
    , Ta = {
        "/ads/": "/newads/",
        "/promotion/plan": "/newpromotion/plan",
        "/promotion/group": "/newpromotion/plan",
        "/promotion/advertisement": "/newpromotion/advertisement",
        "/promotion/keyword": "/newpromotion/plan",
        "/promotion/goods": "/newpromotion/list",
        "/promotion/auto-rule": "/newtools/list",
        "/promotion/audience-package": "/newproperty/",
        "/promotion/operation-log": "/newtools/operation-log",
        "/promotion/wordPackage/list": "/newproperty/word-package/list",
        "/report/advert": "/newreport/advert",
        "/report/ad-product": "custom",
        "/report/audience-anas": "/newreport/audience-anas",
        "/finance/record": "/newfinance/record",
        "/finance/fund": "/newfinance/fund",
        "/finance/pay": "/newfinance/pay",
        "/finance/bill": "/newfinance/bill",
        "/finance/info": "/newfinance/info",
        "/property/list": "/newproperty/list",
        "/property/goods-center": "/newproperty/goods-center",
        "/property/rta-manage": "/newproperty/rta-manage",
        "/property/deeplink-manage": "/newproperty/deeplink-manage",
        "/property/monitor-manage": "/newproperty/monitor-manage",
        "/property/convert-manage": "/newproperty/list",
        "/property/smart-subpackage": "/newproperty/list",
        "/property/channel": "/newproperty/channel",
        "/property/debug-tool": "/newproperty/list",
        "/property/event-manage": "/newproperty/event-manage",
        "/property/share": "/newproperty/list",
        "/tools/list": "/newtools/list",
        "/tools/message-subscription": "/newtools/message-subscription",
        "/tools/sdk-detect": "/newtools/list",
        "/tools/toast-settings": "/newtools/list",
        "/tools/ad-clean": "/newtools/list"
    }
    , ka = {
        "/newads/": "/ads/",
        "/newpromotion/plan": "/promotion/plan",
        "/newpromotion/advertisement": "/promotion/advertisement/advertisement",
        "/newreport/advert": "/report/advert",
        "/newreport/audience-anas": "/report/audience-anas",
        "/newreport/material": "/report/advert",
        "/newreport/ad-product/goods-ad": "/report/ad-product?tab=goodsAd",
        "/newreport/ad-product/quick-game": "/report/ad-product?tab=quickGame",
        "/newreport/ad-product/quick-rpk": "/report/ad-product?tab=quickRpk",
        "/newfinance/record": "/finance/record",
        "/newfinance/fund": "/finance/fund",
        "/newfinance/pay": "/finance/pay",
        "/newfinance/bill": "/finance/bill",
        "/newfinance/info": "/finance/info",
        "/newproperty/list": "/property/list",
        "/newproperty/audience-template": "/promotion/audience-package",
        "/newproperty/word-package/list": "/promotion/wordPackage/list",
        "/newproperty/goods-center": "/property/goods-center",
        "/newproperty/rta-manage": "/property/rta-manage",
        "/newproperty/deeplink-manage": "/property/deeplink-manage",
        "/newproperty/monitor-manage": "/property/monitor-manage",
        "/newproperty/channel": "/property/channel",
        "/newproperty/event-manage": "/property/event-manage",
        "/newtools/list": "/tools/list",
        "/newtools/message-subscription": "/tools/message-subscription",
        "/newtools/operation-log": "/promotion/operation-log"
    }
    , Ea = o(!1);
function Aa(e) {
    var t, a;
    const o = e ? "client_exception_catch_mkt_new" : "client_exception_catch_mkt";
    null == (a = null == (t = window.ADMONITOR) ? void 0 : t.setErrorAnalysisId) || a.call(t, o)
}
function Sa() {
    const e = "1" === localStorage.getItem(wa);
    return e !== Ea.value && (Ea.value = e),
        Aa(e),
        e
}
function Ca() {
    const e = Sa();
    Ea.value = e
}
function La(e) {
    try {
        localStorage.setItem(wa, "new" === e ? "1" : "0"),
            Ea.value = "new" === e,
            Aa("new" === e)
    } catch (t) {
        C.warning("缓存已满，请先清除浏览器缓存后，再刷新重试!")
    }
}
function Ra(e, t) {
    const a = "new" === e;
    let o = "";
    if ("/" === t)
        o = t;
    else if (t.startsWith("/account"))
        o = t,
            "/account/qualification" === t && a && (o = "/account/qualification-new");
    else if ((e => Ia.some((t => e.startsWith(`/${t}`))))(t)) {
        if (Ia.some((e => t === `/${e}` || t === `/${e}/`)))
            o = a ? t.replace("/", "/new") : t.replace("/new", "/");
        else {
            const e = Object.keys(a ? Ta : ka);
            for (let n = 0, i = e.length; n < i; n++) {
                const i = e[n];
                if (t.startsWith(i)) {
                    o = a ? Ta[i] : ka[i];
                    break
                }
            }
            if (o) {
                if ("custom" === o) {
                    o = {
                        "/report/ad-product?tab=goodsAd": "/newreport/ad-product/goods-ad",
                        "/report/ad-product?tab=quickGame": "/newreport/ad-product/quick-game",
                        "/report/ad-product?tab=quickRpk": "/newreport/ad-product/quick-rpk"
                    }[t],
                        o || (o = "/newreport/advert")
                }
            } else
                o = a ? "/newhome" : "/home"
        }
    } else
        o = a ? "/newhome" : "/home";
    return o
}
function Pa(e) {
    return e.startsWith("/account") && "/account/qualification" !== e || e.startsWith("/error") || "/" === e
}
const Da = {
    class: "task-list"
}
    , Na = g(a({
        name: "DownloadTask",
        setup(e) {
            const t = S()
                , a = [["正在导出", "下载", "#415fff"], ["导出成功", "下载", "#2b9d00"], ["导出失败", "重试", "#d30000"]]
                , g = o(!1);
            let v;
            const h = w((() => t.getters["global/taskList"]));
            n((() => {
                var e;
                (null == (e = h.value) ? void 0 : e.some((e => 2 === e.status))) && C.warning("文件导出失败，请查看任务列表！"),
                    v = window.setInterval((() => {
                        t.dispatch("global/getTaskList")
                    }
                    ), 3e3)
            }
            )),
                B((() => {
                    clearInterval(v),
                        v = null
                }
                ));
            return i((() => h.value), ((e, t) => {
                var a;
                (null == (a = h.value) ? void 0 : a.every((e => 1 !== e.status))) && (clearInterval(v),
                    v = null)
            }
            ), {
                deep: !0
            }),
                (e, o) => {
                    const n = m("el-table-column")
                        , i = m("el-tooltip")
                        , v = m("el-button")
                        , f = m("el-table")
                        , _ = U("loading");
                    return l(),
                        s("div", Da, [$((l(),
                            L(f, {
                                data: y(h),
                                height: "calc(100vh - 150px)"
                            }, {
                                default: T((() => [u(n, {
                                    label: "任务名称",
                                    prop: "fileName",
                                    "show-overflow-tooltip": ""
                                }), u(n, {
                                    label: "开始时间",
                                    prop: "createTime"
                                }), u(n, {
                                    label: "状态",
                                    width: "80px"
                                }, {
                                    default: T((e => [(null == e ? void 0 : e.row) && 2 === (null == e ? void 0 : e.row.status) ? (l(),
                                        L(i, {
                                            key: 0,
                                            class: "item",
                                            effect: "dark",
                                            content: null == e ? void 0 : e.row.message,
                                            placement: "bottom-end"
                                        }, {
                                            default: T((() => [d("span", {
                                                style: V({
                                                    color: a[null == e ? void 0 : e.row.status][2]
                                                })
                                            }, c(a[null == e ? void 0 : e.row.status][0]), 5)])),
                                            _: 2
                                        }, 1032, ["content"])) : (l(),
                                            s(E, {
                                                key: 1
                                            }, [(null == e ? void 0 : e.row) ? (l(),
                                                s("span", {
                                                    key: 0,
                                                    style: V({
                                                        color: a[null == e ? void 0 : e.row.status][2]
                                                    })
                                                }, c(a[null == e ? void 0 : e.row.status][0]), 5)) : p("", !0)], 64))])),
                                    _: 1
                                }), u(n, {
                                    label: "操作",
                                    width: "80px"
                                }, {
                                    default: T((e => [(null == e ? void 0 : e.row) ? (l(),
                                        L(v, {
                                            key: 0,
                                            type: "primary",
                                            text: "",
                                            disabled: 0 === (null == e ? void 0 : e.row.status),
                                            onClick: a => (({ status: e, id: a }) => {
                                                const o = Sa()
                                                    , n = 1 === e ? o ? Zt : Wt : o ? zt : Ft;
                                                t.dispatch("global/setExportSrc", {
                                                    exportSrc: `${n}?_time=${+new Date}&${Ut({
                                                        id: a
                                                    })}`
                                                })
                                            }
                                            )(null == e ? void 0 : e.row)
                                        }, {
                                            default: T((() => [r(c(a[null == e ? void 0 : e.row.status][1]), 1)])),
                                            _: 2
                                        }, 1032, ["disabled", "onClick"])) : p("", !0)])),
                                    _: 1
                                })])),
                                _: 1
                            }, 8, ["data"])), [[_, g.value]])])
                }
        }
    }), [["__scopeId", "data-v-a7ea65ae"]])
    , Oa = {
        class: "error-text"
    }
    , xa = {
        style: {
            color: "red"
        }
    }
    , Ma = {
        class: "ad-name"
    }
    , Ua = {
        class: "ad-msg"
    }
    , $a = g(a({
        name: "CopyError",
        props: {
            showErrorReason: {
                type: Boolean,
                default: !1
            },
            errorObj: {
                type: Object,
                default: () => { }
            }
        },
        emits: ["update:showErrorReason"],
        setup(e, { emit: t }) {
            const a = e
                , { showErrorReason: o, errorObj: n } = f(a)
                , i = w((() => ["campaignMsg", "groupMsg", "adMsg"].filter((e => Array.isArray(n.value[e]) && n.value[e].length > 0))))
                , u = () => {
                    t("update:showErrorReason", !1)
                }
                , p = e => {
                    switch (e) {
                        case "campaignMsg":
                            return "广告计划";
                        case "groupMsg":
                            return "广告组";
                        case "adMsg":
                            return "广告";
                        default:
                            return "未知层级"
                    }
                }
                ;
            return (e, t) => {
                const a = m("el-dialog");
                return l(),
                    L(a, {
                        modelValue: y(o),
                        "onUpdate:modelValue": t[0] || (t[0] = e => O(o) ? o.value = e : null),
                        title: "查看失败原因",
                        width: "50%",
                        "before-close": u,
                        "modal-append-to-body": !1
                    }, {
                        default: T((() => [(l(),
                            s("div", {
                                key: (new Date).getTime(),
                                class: "content-wrap"
                            }, [(l(!0),
                                s(E, null, A(y(i), ((e, t) => (l(),
                                    s("div", {
                                        key: t,
                                        class: "show-wrap"
                                    }, [d("div", Oa, [r(" 复制" + c(p(e)) + " ", 1), d("span", xa, c(y(n)[e].length), 1), r(" 份失败 ")]), d("ul", null, [(l(!0),
                                        s(E, null, A(y(n)[e], ((e, t) => (l(),
                                            s("li", {
                                                key: t
                                            }, [d("p", Ma, c(e.name), 1), d("p", Ua, c(e.msg), 1)])))), 128))])])))), 128))]))])),
                        _: 1
                    }, 8, ["modelValue"])
            }
        }
    }), [["__scopeId", "data-v-9f0fdc16"]])
    , Ba = (e, t) => kt.dateFormat(e, t)
    , Va = (e = "") => new G.FilterXSS({}).process(e)
    , Ga = e => {
        let t = [];
        return Object.keys(e).forEach((a => {
            var o;
            q(e[a]) ? (null == (o = e[a]) ? void 0 : o.length) && (t = t.concat(e[a].map((e => `${a}=${e}`)))) : void 0 !== e[a] && null !== e[a] && "" !== e[a] && t.push(`${a}=${e[a]}`)
        }
        )),
            `${t.join("&")}`
    }
    , qa = {
        class: "copy-task-list"
    }
    , Ha = ["innerHTML"]
    , ja = {
        key: 1,
        class: "copy-logs"
    }
    , Fa = {
        class: "blue-text"
    }
    , za = {
        class: "result-sate"
    }
    , Wa = {
        class: "load-status"
    }
    , Za = {
        key: 0
    }
    , Ka = {
        key: 1,
        class: "no-more"
    }
    , Ya = g(a({
        name: "CopyTask",
        setup(e) {
            const t = S()
                , a = {
                    0: {
                        desc: "待处理",
                        color: "#415FFF"
                    },
                    1: {
                        desc: "处理中",
                        color: "#415FFF"
                    },
                    2: {
                        desc: "成功",
                        color: "#15AD31"
                    },
                    3: {
                        desc: "失败",
                        color: "#E62412"
                    },
                    4: {
                        desc: "部分成功",
                        color: "#EA5B1D"
                    }
                }
                , i = o()
                , g = o(!1)
                , v = o({
                    campaignMsg: [],
                    groupMsg: [],
                    adMsg: []
                })
                , h = o(!1)
                , f = o(!1)
                , _ = o([])
                , b = o(0)
                , I = o(10);
            let k;
            const E = o([])
                , A = w((() => t.getters["global/taskCenterHandleIdList"]));
            H((() => {
                N(),
                    R()
            }
            )),
                n((() => {
                    P((() => {
                        x()
                    }
                    ))
                }
                )),
                M((() => {
                    D()
                }
                ));
            const C = e => a[e] || {
                desc: `未知状态 ${e}`,
                color: "#ddd"
            }
                , R = () => {
                    D(),
                        k = window.setInterval((async () => {
                            await O().catch((() => {
                                D()
                            }
                            ))
                        }
                        ), 6e4)
                }
                , D = () => {
                    clearInterval(k),
                        k = null
                }
                , N = async () => {
                    const e = await jt({
                        lastId: b.value,
                        pageSize: I.value
                    }).catch((e => {
                        throw new Error("Get CopyList Error =>", e)
                    }
                    ));
                    if (!e)
                        return;
                    const { data: a, lastId: o } = e;
                    a && 0 !== a.length ? (f.value = !1,
                        o && (b.value = o),
                        e.data.forEach((e => {
                            [0, 1].includes(e.state) && t.commit("global/SET_TASK_CENTER_HANDLE_ID_LIST", e.id),
                                _.value.push(e)
                        }
                        ))) : f.value = !0
                }
                , O = async () => {
                    if (0 === A.value.length)
                        return;
                    const e = await jt({
                        idList: A.value,
                        lastId: 0
                    }).catch((e => {
                        throw new Error("Update CopyList Error =>", e)
                    }
                    ));
                    if (!e)
                        return;
                    const { data: a, lastId: o } = e;
                    a && 0 !== a.length && (o && (b.value = o),
                        e.data.forEach((e => {
                            [0, 1].includes(e.state) && t.commit("global/SET_TASK_CENTER_HANDLE_ID_LIST", e.id),
                                _.value.forEach((t => {
                                    t.id === e.id && (t = e)
                                }
                                ))
                        }
                        )))
                }
                , x = () => {
                    var e;
                    const t = null == (e = i.value.$el) ? void 0 : e.querySelector(".ep-table__body-wrapper .ep-scrollbar__wrap");
                    null == t || t.addEventListener("scroll", (() => {
                        t.scrollHeight - t.scrollTop - t.clientHeight <= 0 && !h.value && !f.value && (h.value = !0,
                            f.value = !1,
                            N().then((() => {
                                h.value = !1
                            }
                            )).catch((() => {
                                h.value = !1
                            }
                            )))
                    }
                    ))
                }
                , U = (e = " = ") => Va(e.replace(/复制/g, "<br />复制").slice(6))
                , $ = () => {
                    h.value = !1,
                        f.value = !1,
                        N()
                }
                ;
            return (e, t) => {
                const a = m("el-table-column")
                    , o = m("el-button")
                    , n = m("el-icon")
                    , b = m("el-table");
                return l(),
                    s("div", qa, [u(b, {
                        ref_key: "tableRef",
                        ref: i,
                        data: _.value,
                        "row-key": "id",
                        "expand-row-keys": E.value,
                        height: "calc(100vh - 150px)",
                        onRowClick: t[0] || (t[0] = e => {
                            return t = e,
                                void (E.value.includes(t.id) ? E.value.splice(E.value.indexOf(t.id), 1) : E.value.push(t.id));
                            var t
                        }
                        )
                    }, {
                        append: T((() => [d("div", Wa, [h.value ? (l(),
                            s("p", Za, [u(n, null, {
                                default: T((() => [u(y(j))])),
                                _: 1
                            })])) : p("", !0), f.value ? (l(),
                                s("p", Ka, "没有更多数据了")) : p("", !0), h.value || f.value ? p("", !0) : (l(),
                                    s("p", {
                                        key: 2,
                                        class: "more-data",
                                        onClick: $
                                    }, "加载更多"))])])),
                        default: T((() => [u(a, {
                            type: "expand"
                        }, {
                            default: T((e => [(null == e ? void 0 : e.row.remark) ? (l(),
                                s("div", {
                                    key: 0,
                                    class: "copy-logs",
                                    innerHTML: U(null == e ? void 0 : e.row.remark)
                                }, null, 8, Ha)) : (l(),
                                    s("div", ja, "暂无详情"))])),
                            _: 1
                        }), u(a, {
                            label: "对象",
                            prop: "bizName",
                            "show-overflow-tooltip": ""
                        }, {
                            default: T((e => [d("span", Fa, c(null == e ? void 0 : e.row.bizName), 1)])),
                            _: 1
                        }), u(a, {
                            label: "对象类型",
                            props: "objType"
                        }, {
                            default: T((e => {
                                return [d("span", null, c((t = null == e ? void 0 : e.row,
                                    0 !== (null == t ? void 0 : t.objType.length) && (null == t ? void 0 : t.objType.map((e => lt[e])).join("、")))), 1)];
                                var t
                            }
                            )),
                            _: 1
                        }), u(a, {
                            label: "开始日期",
                            prop: "createTime",
                            width: "200px"
                        }), u(a, {
                            label: "类型",
                            width: "120px"
                        }, {
                            default: T((() => [r("批量复制")])),
                            _: 1
                        }), u(a, {
                            label: "结果",
                            prop: "state",
                            width: "140px"
                        }, {
                            default: T((e => [d("div", za, [d("span", null, [d("div", {
                                class: "text-dot",
                                style: V({
                                    background: C(null == e ? void 0 : e.row.state).color
                                })
                            }, null, 4), r(" " + c(C(null == e ? void 0 : e.row.state).desc), 1)]), [3, 4].includes(null == e ? void 0 : e.row.state) ? (l(),
                                L(o, {
                                    key: 0,
                                    class: "btn-error",
                                    type: "primary",
                                    text: "",
                                    onClick: F((t => {
                                        return a = null == e ? void 0 : e.row,
                                            v.value = a.errorMsg,
                                            void (g.value = !0);
                                        var a
                                    }
                                    ), ["stop"])
                                }, {
                                    default: T((() => [r(" 失败原因 ")])),
                                    _: 2
                                }, 1032, ["onClick"])) : p("", !0)])])),
                            _: 1
                        })])),
                        _: 1
                    }, 8, ["data", "expand-row-keys"]), u($a, {
                        "show-error-reason": g.value,
                        "onUpdate:show-error-reason": t[1] || (t[1] = e => g.value = e),
                        "error-obj": v.value
                    }, null, 8, ["show-error-reason", "error-obj"])])
            }
        }
    }), [["__scopeId", "data-v-2348ad71"]])
    , Ja = {
        class: "task-center"
    }
    , Qa = {
        class: "top-view"
    }
    , Xa = {
        key: 1
    }
    , eo = g(a({
        name: "TaskCenter",
        setup(e) {
            const t = S()
                , a = "DownLoadTask"
                , n = "CopyTask"
                , c = o()
                , g = o(a);
            let v, h;
            const f = w((() => t.getters["global/showTaskList"]))
                , _ = w((() => t.getters["global/hasNewTask"]))
                , b = w((() => t.getters["global/copyTaskIdList"]))
                , I = w((() => t.getters["global/hasNewCopyTask"]))
                , k = w((() => g.value === a ? Na : Ya));
            B((() => {
                clearInterval(v),
                    clearTimeout(h)
            }
            ));
            const E = async () => {
                Bt("mkt_index_download"),
                    _.value && t.commit("global/UPDATE_DOWNLOAD_TASK_STATE", {
                        key: "hasNewTask",
                        flag: !1
                    }),
                    f.value || (R("show"),
                        await t.dispatch("global/getTaskList"))
            }
                , A = e => {
                    g.value = e,
                        e === n && t.commit("global/UPDATE_COPY_TASK_STATE", {
                            key: "hasNewCopyTask",
                            flag: !1
                        })
                }
                , R = (e = "close") => {
                    "show" !== e && (e = "close"),
                        t.commit("global/UPDATE_DOWNLOAD_TASK_STATE", {
                            key: "showTaskList",
                            flag: "show" === e
                        });
                    const { method: o } = {
                        show: {
                            overflow: "hidden",
                            method: "addEventListener"
                        },
                        close: {
                            overflow: "scroll",
                            method: "removeEventListener"
                        }
                    }[e];
                    window[o]("click", P, !0),
                        "close" === e && (g.value = a)
                }
                , P = e => {
                    try {
                        !c.value.contains(e.target) && window.setTimeout(R.bind(this), 0)
                    } catch (t) { }
                }
                , D = async () => {
                    var e;
                    const a = {
                        idList: b.value,
                        lastId: 0,
                        pageSize: b.value.length
                    }
                        , o = await jt(a);
                    if (!Array.isArray(o.data))
                        return;
                    const n = 2
                        , i = 3
                        , l = 4
                        , s = o.data.filter((e => {
                            return t = e.state,
                                [n, i, l].includes(t);
                            var t
                        }
                        )).map((e => e.id));
                    if (!s.length)
                        return;
                    t.commit("global/UPDATE_COPY_TASK_STATE", {
                        key: "hasNewCopyTask",
                        flag: !0
                    });
                    const r = null == (e = b.value) ? void 0 : e.filter((e => !s.includes(e)));
                    t.commit("global/SET_COPY_TASK_ID_LIST", r),
                        C.success("任务完成。详情可查看右上角的任务中心")
                }
                ;
            return i((() => b.value), (async (e, t) => {
                (async () => {
                    clearInterval(v),
                        clearTimeout(h),
                        b.value.length && (v = window.setInterval((async () => {
                            await D().catch((() => {
                                clearInterval(v),
                                    v = null
                            }
                            ))
                        }
                        ), 3e3),
                            h = window.setTimeout((() => {
                                clearInterval(v),
                                    v = null
                            }
                            ), 6e5))
                }
                )()
            }
            ), {
                deep: !0
            }),
                (e, t) => {
                    const o = m("el-badge")
                        , i = m("el-tab-pane")
                        , v = m("el-tabs")
                        , h = m("el-icon");
                    return l(),
                        s("div", Ja, [y(_) || y(I) ? (l(),
                            L(o, {
                                key: 0,
                                "is-dot": ""
                            }, {
                                default: T((() => [d("div", {
                                    class: "task-center-icon",
                                    onClick: E
                                })])),
                                _: 1
                            })) : (l(),
                                s("div", {
                                    key: 1,
                                    class: "task-center-icon",
                                    onClick: E
                                })), u(Z, {
                                    name: "slide"
                                }, {
                                    default: T((() => [y(f) ? (l(),
                                        s("div", {
                                            key: 0,
                                            ref_key: "taskListRef",
                                            ref: c,
                                            class: "task-content"
                                        }, [d("div", Qa, [u(v, {
                                            "model-value": g.value,
                                            onTabChange: A
                                        }, {
                                            default: T((() => [u(i, {
                                                label: "下载任务",
                                                name: a
                                            }), y(Ea) ? p("", !0) : (l(),
                                                L(i, {
                                                    key: 0,
                                                    name: n
                                                }, {
                                                    label: T((() => [y(I) ? (l(),
                                                        L(o, {
                                                            key: 0,
                                                            "is-dot": ""
                                                        }, {
                                                            default: T((() => [r("后台任务")])),
                                                            _: 1
                                                        })) : (l(),
                                                            s("span", Xa, "后台任务"))])),
                                                    _: 1
                                                }))])),
                                            _: 1
                                        }, 8, ["model-value"]), u(h, {
                                            size: 15,
                                            onClick: t[0] || (t[0] = e => R("close"))
                                        }, {
                                            default: T((() => [u(y(z))])),
                                            _: 1
                                        })]), (l(),
                                            L(W(y(k))))], 512)) : p("", !0)])),
                                    _: 1
                                })])
                }
        }
    }), [["__scopeId", "data-v-0835fe73"]])
    , to = () => ((e, t) => {
        const a = J(`${e}`, t)()
            , o = Y(a);
        return Object.assign({}, a, o)
    }
    )("front-global", (() => {
        const e = o({})
            , t = o({});
        let a = !1;
        return {
            userAdvAuthNew: e,
            adConfigListNew: t,
            getUserWhitelistNew: async function () {
                const t = await ((e = {}) => Qs.get(`${Gt}/v1/ad/whitelist/list`, {
                    params: e
                }))();
                a ? JSON.stringify(t) !== JSON.stringify(e.value) && window.location.reload() : (e.value = t,
                    mr.config.globalProperties.$setGlobalState({
                        gsUserAdvAuthNew: t
                    }),
                    a = !0)
            },
            getAdConfigListNew: async function () {
                const e = await (a = {},
                    Qs.post(`${Gt}/v1/ad/config/list`, a));
                var a;
                t.value = e,
                    mr.config.globalProperties.$setGlobalState({
                        gsAdConfigNew: e
                    })
            }
        }
    }
    ))
    , ao = () => {
        const { appContext: e } = K() || {}
            , { $utils: t, $cookies: a } = (null == e ? void 0 : e.config.globalProperties) || {}
            , o = w((() => hr.getters["global/accountInfo"]))
            , n = w((() => hr.getters["global/userAdvAuth"]))
            , { userAdvAuthNew: i } = to()
            , l = w((() => {
                const e = [{
                    title: "定向资产",
                    list: [{
                        name: "vivo-dmp",
                        img: "img-dmp",
                        label: "星轨DMP",
                        link: null == t ? void 0 : t.getURL("DMP_URL"),
                        introduce: "一站式管理人群定向"
                    }, {
                        name: "property-rta-manage",
                        img: "img-rta-manage",
                        label: "RTA管理",
                        auth: "rtaManagement",
                        path: "/newproperty/rta-manage",
                        introduce: "管理RTA接口配置相关信息",
                        isNew: !0
                    }]
                }, {
                    title: "内容资产",
                    list: [{
                        name: "property-goods-center",
                        img: "img-goods-center",
                        label: "商品中心",
                        path: "/newproperty/goods-center",
                        introduce: "管理单商品广告使用的商品内容"
                    }, {
                        name: "property-deeplink-manage",
                        img: "img-deeplink",
                        label: "DeepLink管理",
                        path: "/newproperty/deeplink-manage",
                        introduce: "管理广告创建时使用的DeepLink"
                    }, {
                        name: "custom-wukong-build-site",
                        img: "img-wukong",
                        label: "悟空建站",
                        link: null == t ? void 0 : t.getURL("WUKONG_BUILD_SITE"),
                        introduce: "一站式解决落地页制作"
                    }, {
                        name: "sucai",
                        img: "img-sucai",
                        label: "创意中心",
                        link: null == t ? void 0 : t.getURL("CREATIVE_AD"),
                        introduce: "集合创意制作、编辑、生成一体的创意中心"
                    }, {
                        name: "property-word-package-list",
                        img: "img-dynamic-word",
                        label: "动态词包管理",
                        path: "/newproperty/word-package/list",
                        introduce: "快捷管理动态词包"
                    }, {
                        name: "jinjumao",
                        img: "img-jinjumao",
                        label: "金桔猫",
                        link: null == t ? void 0 : t.getURL("JINJUMAO_SITE"),
                        introduce: "助力电商投放"
                    }, {
                        name: "newproperty-promotion-url-manage",
                        img: "promotion-url-manage",
                        label: "落地页管理",
                        path: "/newproperty/promotion-url-manage",
                        introduce: "用于管理创建计划时使用的推广链接",
                        isNew: !0
                    }]
                }, {
                    title: "转化归因资产",
                    list: [{
                        name: "property-monitor-manage",
                        img: "img-click-monitor",
                        label: "监测管理",
                        path: "/newproperty/monitor-manage",
                        introduce: "配置点击监测以监测广告效果"
                    }, {
                        name: "property-channel",
                        img: "img-channel",
                        label: "渠道包管理",
                        path: "/newproperty/channel",
                        auth: "channelPackage",
                        isNewAuth: !0,
                        introduce: "在此可上传、编辑、管理渠道包"
                    }, {
                        name: "property-smart-subpackage",
                        img: "img-smart-pkg",
                        label: "智能分包",
                        auth: "",
                        path: "/newproperty/smart-subpackage",
                        introduce: "在此可配置智能分包以用于渠道归因"
                    }, {
                        name: "event-manage",
                        img: "img-event-manage",
                        label: "事件管理",
                        auth: "",
                        path: "/newproperty/event-manage",
                        introduce: "根据推广标和转化目标管理回传事件",
                        isNew: !0
                    }]
                }];
                return e.forEach((e => {
                    e.list = e.list.filter((e => function (e) {
                        if (e.auth)
                            return e.isNewAuth ? i.value[e.auth] || !1 : n.value[e.auth] || !1;
                        return !0
                    }(e))),
                        e.list.forEach((e => {
                            e.link && (e.linkPath = r(e))
                        }
                        ))
                }
                )),
                    e
            }
            ))
            , s = w((() => {
                null == t || t.getURL("SERVICE_SITE");
                const e = [{
                    title: "账户辅助",
                    list: [{
                        name: "account",
                        img: "img-account",
                        label: "账户中心",
                        path: "/account/information",
                        introduce: "管理您的投放账户信息"
                    }, {
                        name: "tools-operation-log",
                        img: "img-operationLog",
                        label: "操作日志",
                        path: "/newtools/operation-log",
                        introduce: "在此可通过日志溯源操作行为"
                    }, {
                        name: "tools-message-subscription",
                        img: "img-messageSubscription",
                        label: "消息订阅",
                        path: "/newtools/message-subscription",
                        introduce: "管理账号的消息订阅方式"
                    }, {
                        name: "hub",
                        img: "img-hub",
                        label: "多账户投放工作台",
                        link: null == t ? void 0 : t.getURL("HUB_SITE"),
                        introduce: "批量管理多个广告投放账号（需拥有工作台账号）",
                        isNew: !0
                    }]
                }, {
                    title: "平台辅助",
                    list: [{
                        name: "open-platform",
                        img: "img-open",
                        label: "商业开放平台",
                        link: null == t ? void 0 : t.getURL("OPEN_PLATFORM"),
                        introduce: "接入api带来更多可能"
                    }, {
                        name: "help",
                        img: "img-smart-hosting",
                        label: "常见问题",
                        auth: "",
                        link: "https://ad.vivo.com.cn/help",
                        introduce: "查找平台操作及投放相关问题"
                    }, {
                        name: "ad-college",
                        img: "img-smart-hosting",
                        label: "营销学堂",
                        auth: "",
                        link: "https://adcollege.vivo.com.cn/",
                        introduce: "提供完善的广告业务知识体系"
                    }]
                }];
                return e.forEach((e => {
                    e.list.forEach((e => {
                        e.link && (e.linkPath = r(e))
                    }
                    ))
                }
                )),
                    e
            }
            ))
            , r = e => {
                let t = e.link;
                const o = null == a ? void 0 : a.get(vt);
                return o ? ("vivo-dmp" === e.name || "custom-landing-page" === e.name ? t += `?uuid=${o}` : "appstore-detail" === e.name && Vt(),
                    t) : t
            }
            ;
        return {
            propertyList: l,
            toolsList: s,
            toolsItemClick: ({ name: e }) => {
                hr.commit("global/TARGET", o.value)
            }
        }
    }
    , oo = new window.MktGuidance({
        debug: !1,
        animation: !0,
        zIndex: 9999,
        modalZIndex: 9998
    })
    , no = (e, t, a) => {
        const o = e;
        if (o) {
            const e = o.stepList || []
                , n = [...new Set(e.map((e => e.activePage)))].filter((e => e)).length > 1
                , i = `mkt_guide_${o.id}`;
            if (!a && localStorage.getItem(i))
                return;
            if (n) {
                const e = io(o.stepList || [], t) || [];
                e.length && document.querySelector(e[0].target) && oo.show(e, {
                    showAllDialog: "分布引导" === o.type,
                    btnClick: e => {
                        ("完成" === e || "跳过" === e) && localStorage.setItem(i, "1")
                    }
                })
            } else {
                const e = o.stepList || [];
                e.length && document.querySelector(e[0].target) && (oo.show(e, {
                    showAllDialog: "分布引导" === o.type
                }),
                    localStorage.setItem(i, "1"))
            }
        }
    }
    , io = (e, t) => {
        var a, o;
        const n = [];
        let i = [];
        for (let l = 0; l < e.length; l++)
            (null == (o = null == (a = e[l]) ? void 0 : a.activePage) ? void 0 : o.includes(t)) ? i.push(e[l]) : i.length > 0 && (n.push([...i]),
                i = []);
        return i.length > 0 && n.push([...i]),
            n[0]
    }
    , lo = Object.freeze(Object.defineProperty({
        __proto__: null,
        clearGuideCache: (e, t) => {
            const a = ((e, t) => {
                let a;
                t.startsWith("/") || (t = `/${t}`);
                const o = Object.keys(e);
                for (let n = 0, i = o.length; n < i; n++)
                    if (`/marketing${t}`.includes(o[n])) {
                        a = e[o[n]],
                            a && a.length && (a = a[0]);
                        break
                    }
                return a
            }
            )(e, t);
            if (a) {
                const e = `mkt_guide_${a.id}`;
                localStorage.removeItem(e)
            }
        }
        ,
        mktGuidance: oo,
        showGuide: no
    }, Symbol.toStringTag, {
        value: "Module"
    }))
    , so = e => (v("data-v-664ee43c"),
        e = e(),
        h(),
        e)
    , ro = {
        class: "market-header-wrap"
    }
    , co = so((() => d("div", {
        class: "advert-content mkt-home-square"
    }, null, -1)))
    , uo = {
        class: "market-header-fixed"
    }
    , po = {
        class: "market-header"
    }
    , mo = {
        class: "header-left"
    }
    , go = {
        class: "header-left-logo"
    }
    , vo = {
        key: 0,
        class: "new-version-tag"
    }
    , ho = {
        class: "header-item header-nav"
    }
    , fo = ["onClick"]
    , yo = {
        class: "hmd-wrap"
    }
    , _o = {
        class: "hws-header"
    }
    , bo = so((() => d("div", {
        class: "line"
    }, null, -1)))
    , wo = ["href"]
    , Io = {
        key: 0,
        src: Xe
    }
    , To = {
        key: 0,
        src: Xe
    }
    , ko = {
        class: "hmd-footer-tip"
    }
    , Eo = {
        class: "header-item header-account"
    }
    , Ao = so((() => d("li", null, null, -1)))
    , So = {
        key: 0,
        class: "version-change"
    }
    , Co = {
        class: "download-task"
    }
    , Lo = {
        class: "message"
    }
    , Ro = {
        class: "help"
    }
    , Po = {
        key: 1,
        class: "line"
    }
    , Do = [so((() => d("span", null, null, -1)))]
    , No = {
        key: 2,
        class: "name"
    }
    , Oo = {
        class: "name"
    }
    , xo = {
        key: 0
    }
    , Mo = {
        key: 1
    }
    , Uo = {
        class: "market-header-blank"
    }
    , $o = so((() => d("div", {
        class: "market-header"
    }, null, -1)))
    , Bo = g(a({
        name: "MarketHeader",
        setup(e) {
            const t = S()
                , a = N()
                , i = x()
                , g = o(!1)
                , { appContext: v } = K() || {}
                , { $cookies: h, $utils: f } = (null == v ? void 0 : v.config.globalProperties) || {};
            let _ = null == h ? void 0 : h.get(vt, {
                domain: gt
            });
            _ && (_ = `?uuid=${_}`),
                null == f || f.getURL("E_SITE"),
                null == f || f.getURL("CPD_SITE");
            const b = o(!1)
                , I = o("")
                , k = w((() => t.getters["global/accountInfo"]))
                , C = w((() => t.getters["global/messageListShow"]))
                , R = w((() => t.getters["global/messageCount"]));
            w((() => t.getters["global/userGuideInfo"]));
            const { propertyList: P, toolsList: D, toolsItemClick: O } = (() => {
                const { appContext: e } = K() || {}
                    , { $utils: t, $cookies: a } = (null == e ? void 0 : e.config.globalProperties) || {}
                    , o = w((() => hr.getters["global/accountInfo"]))
                    , n = w((() => hr.getters["global/userAdvAuth"]))
                    , i = w((() => hr.getters["global/hasToastPushAuth"]))
                    , l = w((() => hr.getters["global/hasPropertyAuth"]))
                    , s = w((() => {
                        const e = [{
                            title: "定向资产",
                            list: [{
                                name: "vivo-dmp",
                                img: "img-dmp",
                                label: "星轨DMP",
                                link: null == t ? void 0 : t.getURL("DMP_URL"),
                                introduce: "一站式管理人群定向"
                            }, {
                                name: "promotion-audience-package",
                                img: "img-audience-package",
                                label: "定向包管理",
                                path: "/promotion/audience-package",
                                introduce: "快捷管理定向包，集合定向"
                            }, {
                                name: "property-goods-center",
                                img: "img-goods-center",
                                label: "商品中心",
                                path: "/property/goods-center",
                                introduce: "管理单商品广告使用的商品内容"
                            }, {
                                name: "property-rta-manage",
                                img: "img-rta-manage",
                                label: "RTA管理",
                                auth: "rtaManagement",
                                path: "/property/rta-manage",
                                introduce: "管理RTA接口配置相关信息",
                                isNew: !0
                            }]
                        }, {
                            title: "创意资产",
                            list: [{
                                name: "custom-wukong-build-site",
                                img: "img-wukong",
                                label: "悟空建站",
                                link: null == t ? void 0 : t.getURL("WUKONG_BUILD_SITE"),
                                introduce: "一站式解决落地页制作"
                            }, {
                                name: "jinjumao",
                                img: "img-jinjumao",
                                label: "金桔猫",
                                auth: "jinjumao",
                                link: null == t ? void 0 : t.getURL("JINJUMAO_SITE"),
                                introduce: "助力电商投放"
                            }, {
                                name: "app-detail-page",
                                img: "img-app-detail",
                                label: "APP详情页",
                                auth: "detailPage",
                                link: null == t ? void 0 : t.getURL("APP_DETAIL_PAGE"),
                                introduce: "利用算法能力优选详情页，助力广告效果投放"
                            }, {
                                name: "sucai",
                                img: "img-sucai",
                                label: "创意中心",
                                link: null == t ? void 0 : t.getURL("CREATIVE_AD"),
                                introduce: "集合创意制作、编辑、生成一体的创意中心"
                            }, {
                                name: "program-pkg",
                                img: "img-programPkg",
                                label: "程序化创意包",
                                link: null == t ? void 0 : t.getURL("PROGRAM_PKG_SITE"),
                                introduce: "管理程序化创意"
                            }, {
                                name: "promotion-wordPackage-list",
                                img: "img-dynamic-word",
                                label: "动态词包管理",
                                path: "/promotion/wordPackage/list",
                                introduce: "快捷管理动态词包"
                            }, {
                                name: "property-search-word",
                                img: "img-search-word",
                                label: "星词管家",
                                link: null == t ? void 0 : t.getURL("INTENTION_WORD_PACKAGE"),
                                introduce: "管理关键词类广告的词包"
                            }, {
                                name: "property-deeplink-manage",
                                img: "img-deeplink",
                                label: "DeepLink管理",
                                path: "/property/deeplink-manage",
                                introduce: "管理广告创建时使用的DeepLink"
                            }]
                        }, {
                            title: "转化归因资产",
                            list: [{
                                name: "property-monitor-manage",
                                img: "img-click-monitor",
                                label: "监测管理",
                                path: "/property/monitor-manage",
                                introduce: "配置点击监测以监测广告效果"
                            }, {
                                name: "property-convert-manage",
                                img: "img-convert-manage",
                                label: "转化管理",
                                path: "/property/convert-manage",
                                introduce: "在此查看广告转化数据"
                            }, {
                                name: "property-smart-subpackage",
                                img: "img-smart-pkg",
                                label: "智能分包",
                                auth: ["smartSubpackageAccount"],
                                path: "/property/smart-subpackage",
                                introduce: "在此可配置智能分包以用于渠道归因"
                            }, {
                                name: "property-channel",
                                img: "img-channel",
                                auth: ["channelPackageFeed", "channelPackageLeague", "channelPackageStore"],
                                label: "渠道包管理",
                                path: "/property/channel",
                                introduce: "在此可上传、编辑、管理渠道包"
                            }, {
                                name: "clueManager",
                                img: "img-clue-manager",
                                label: "线索管理",
                                link: null == t ? void 0 : t.getURL("CLUE_MANAGER"),
                                introduce: "查看广告投放转化线索"
                            }, {
                                name: "debugTool",
                                img: "img-debug-tool",
                                auth: ["dataBackDebugTool"],
                                label: "回传事件联调",
                                path: "/property/debug-tool",
                                introduce: "模拟真实广告投放链路，检测转化事件数据回传"
                            }, {
                                name: "event-manage",
                                img: "img-event-manage",
                                label: "事件管理",
                                auth: "",
                                path: "/property/event-manage",
                                introduce: "根据推广标和转化目标管理回传事件",
                                isNew: !0
                            }]
                        }];
                        return l.value && e.push({
                            title: "跨账号资产",
                            list: [{
                                name: "property-share",
                                img: "img-share",
                                label: "资产共享",
                                path: "/property/share",
                                introduce: "在组织内管理和共享您的营销资产"
                            }]
                        }),
                            e.forEach((e => {
                                e.list = e.list.filter((e => d(e))),
                                    e.list.forEach((e => {
                                        e.link && (e.linkPath = c(e))
                                    }
                                    ))
                            }
                            )),
                            e
                    }
                    ))
                    , r = w((() => {
                        const e = [{
                            title: "账户辅助",
                            list: [{
                                name: "account",
                                img: "img-account",
                                label: "账户中心",
                                path: "/account/information",
                                introduce: "管理您的投放账户信息"
                            }, {
                                name: "promotion-operation-log",
                                img: "img-operationLog",
                                label: "操作日志",
                                path: "/promotion/operation-log",
                                introduce: "在此可通过日志溯源操作行为"
                            }, {
                                name: "tools-message-subscription",
                                img: "img-messageSubscription",
                                label: "消息订阅",
                                path: "/tools/message-subscription",
                                introduce: "管理账号的消息订阅方式"
                            }]
                        }, {
                            title: "投放辅助",
                            list: [{
                                name: "tools-sdk-detect",
                                img: "img-detect",
                                label: "页面检测",
                                path: "/tools/sdk-detect",
                                introduce: "帮助检测页面的JSSDK代码是否填写正确"
                            }, {
                                name: "promotion-auto-rule",
                                img: "img-auto-rule",
                                label: "自动规则",
                                path: "/promotion/auto-rule",
                                introduce: "自动化执行特定操作，助力投放效率"
                            }, {
                                name: "toastPushSettings",
                                img: "img-toast-push",
                                label: "安装完成提醒设置",
                                auth: "hasToastPushAuth",
                                independentAuth: !0,
                                path: "/tools/toast-settings",
                                introduce: "应用安装完成提醒可在此进行线上配置"
                            }, {
                                img: "img-ad-clean",
                                name: "adCleanUp",
                                label: "广告清理工具",
                                path: "/tools/ad-clean",
                                introduce: "清理生命周期衰退、低效、劣质的广告"
                            }]
                        }, {
                            title: "平台辅助",
                            list: [{
                                name: "service-market",
                                img: "img-service",
                                label: "服务市场",
                                link: null == t ? void 0 : t.getURL("SERVICE_SITE"),
                                introduce: "在此探索更多产品"
                            }, {
                                name: "open-platform",
                                img: "img-open",
                                label: "商业开放平台",
                                link: null == t ? void 0 : t.getURL("OPEN_PLATFORM"),
                                introduce: "接入api带来更多可能"
                            }, {
                                name: "help",
                                img: "img-smart-hosting",
                                label: "常见问题",
                                auth: "",
                                link: "https://ad.vivo.com.cn/help",
                                introduce: "查找平台操作及投放相关问题"
                            }, {
                                name: "ad-college",
                                img: "img-smart-hosting",
                                label: "营销学堂",
                                auth: "",
                                link: "https://adcollege.vivo.com.cn/",
                                introduce: "提供完善的广告业务知识体系"
                            }, {
                                name: "contract-ad-manage",
                                img: "img-ad-college",
                                label: "合约广告管理",
                                auth: "displayOtherBackwardDataEnable",
                                link: t.getURL("CONTRACT_AD_MANAGE"),
                                introduce: "提供合约广告投放数据",
                                isNew: !0
                            }]
                        }];
                        return e.forEach((e => {
                            e.list = e.list.filter((e => d(e))),
                                e.list.forEach((e => {
                                    e.link && (e.linkPath = c(e))
                                }
                                ))
                        }
                        )),
                            e
                    }
                    ))
                    , c = e => {
                        let t = e.link;
                        const o = null == a ? void 0 : a.get(vt);
                        return o ? ("vivo-dmp" === e.name || "custom-landing-page" === e.name ? t += `?uuid=${o}` : "appstore-detail" === e.name && Vt(),
                            t) : t
                    }
                    , d = e => !e.auth || ("[object Array]" === Object.prototype.toString.call(e.auth) ? e.auth.some((e => n.value[e])) : e.independentAuth ? new Map([["hasToastPushAuth", i.value]]).get(e.auth) || !1 : n.value[e.auth] || !1);
                return {
                    propertyList: s,
                    toolsList: r,
                    toolsItemClick: ({ name: e }) => {
                        const t = new Map([["tools-message-subscription", "mkt_tools_rss"], ["vivo-dmp", "mkt_tools_DMP"], ["promotion-toolsAct-list", "mkt_tools_activities"], ["clueManager", "mkt_tools_clues"], ["tools-channel", "mkt_tools_channelPkg"], ["tools-sdk-detect", "mkt_tools_pageCheck"], ["tools-search-word", "mkt_tools_searchTerms"], ["promotion-auto-rule", "mkt_tools_autoRules"], ["custom-wukong-build-site", "mkt_tools_monkeySiteCreator"], ["promotion-wordPackage-list", "mkt_tools_dynamicWordPkg"], ["sucai", "mkt_tools_ideasCenter"], ["jinjumao", "mkt_tools_goldenOrangeCat"], ["program-pkg", "mkt_tools_programizeCampaign"], ["app-detail-page", "mkt_index_tools_appDetailPage"], ["tools-click-monitor", "mkt_asset_monitor_entrance"], ["property-deeplink-manage", "mkt_asset_deeplink_entrance"], ["property-share", "mkt_home_gate_assetShare"], ["property-rta-manage", "mkt_rtaManage_entry"]]);
                        t.has(e) && Bt(t.get(e)),
                            "adCleanUp" === e && Bt("mkt_ad_clean_tool_Entrance_click", {
                                mkt_ad_clean_tool_entrance_clicktype: "工具箱"
                            }),
                            hr.commit("global/TARGET", o.value)
                    }
                }
            }
            )()
                , { propertyList: M, toolsList: U, toolsItemClick: B } = ao()
                , V = w((() => Ea.value ? M.value : P.value))
                , G = w((() => Ea.value ? U.value : D.value));
            const q = e => "adCleanUp" === (null == e ? void 0 : e.name) ? {
                path: e.path,
                query: {
                    jumpSource: 2
                }
            } : {
                path: e.path
            }
                , j = w((() => {
                    var e;
                    const { path: t } = i || {}
                        , o = a.options.routes || [];
                    if (t) {
                        const a = Y();
                        return a || (null == (e = o.find((e => t.startsWith(`/${String(e.name)}`)))) ? void 0 : e.name)
                    }
                    return ""
                }
                ))
                , F = w((() => {
                    const { path: e } = i || {};
                    return "/" === e[e.length - 1] ? e.substr(0, e.length - 1) : e
                }
                ))
                , z = (({ isNewVersion: e, propertyList: t, toolsList: a }) => {
                    const o = w((() => [{
                        label: "首页",
                        name: "home",
                        path: "/home"
                    }, {
                        label: "推广",
                        name: "promotion",
                        path: "/promotion/"
                    }, {
                        label: "报表",
                        name: "report",
                        path: "/report/"
                    }, {
                        label: "财务",
                        name: "finance",
                        path: "/finance/"
                    }, {
                        label: "资产",
                        name: "property",
                        path: "/property/",
                        children: t.value
                    }, {
                        label: "工具箱",
                        name: "tools",
                        path: "/tools/",
                        children: a.value
                    }]))
                        , n = w((() => [{
                            label: "首页",
                            name: "newhome",
                            path: "/newhome"
                        }, {
                            label: "推广",
                            name: "newpromotion",
                            path: "/newpromotion/"
                        }, {
                            label: "报表",
                            name: "newreport",
                            path: "/newreport/"
                        }, {
                            label: "财务",
                            name: "newfinance",
                            path: "/newfinance/"
                        }, {
                            label: "资产",
                            name: "newproperty",
                            path: "/newproperty/",
                            children: t.value
                        }, {
                            label: "工具箱",
                            name: "newtools",
                            path: "/newtools/",
                            children: a.value
                        }]));
                    return w((() => e.value ? n.value : o.value))
                }
                )({
                    isNewVersion: Ea,
                    propertyList: V,
                    toolsList: G
                })
                , W = w((() => pe.value.newVersionRight && !F.value.includes("first-entry")));
            H((() => {
                t.commit("global/TARGET", k.value),
                    t.dispatch("global/getUnreadMsg"),
                    t.dispatch("global/getGuideBySiteCode"),
                    J()
            }
            ));
            const Y = () => {
                let e = "";
                return V.value.forEach((t => {
                    t.list.forEach((t => {
                        t.path === F.value && (e = Ea.value ? "newproperty" : "property")
                    }
                    ))
                }
                )),
                    G.value.forEach((t => {
                        t.list.forEach((t => {
                            t.path === F.value && (e = Ea.value ? "newtools" : "tools")
                        }
                        ))
                    }
                    )),
                    e
            }
                , J = () => {
                    t.commit("global/SET_HAS_PROPERTY_AUTH", !1),
                        (null == h ? void 0 : h.get("b_marketing_subid")) && t.dispatch("global/getPropertyAuth")
                }
                , oe = e => {
                    b.value = e
                }
                , ne = e => {
                    "help" === e && (Bt("mkt_index_help"),
                        window.open("https://ad.vivo.com.cn/help", "_blank")),
                        "study" === e && (Bt("mkt_index_college"),
                            window.open("https://adcollege.vivo.com.cn/", "_blank"))
                }
                , ie = () => {
                    const e = Ea.value ? "/newhome" : "/home";
                    a.push({
                        path: e
                    }),
                        t.commit("global/TARGET", k.value)
                }
                , le = e => {
                    var t, a;
                    const o = new Map([["account", {
                        track: "mkt_index_accountManagement",
                        fn: re
                    }], ["authManage", {
                        track: "mkt_index_authorizeManagement",
                        fn: ce
                    }], ["updatePassword", {
                        track: "mkt_index_passWordChange",
                        fn: de
                    }], ["logout", {
                        track: "mkt_index_logOut",
                        fn: se
                    }]]);
                    o.has(e) && Bt(null == (t = o.get(e)) ? void 0 : t.track);
                    try {
                        null == (a = o.get(e)) || a.fn()
                    } catch (n) { }
                }
                , se = () => {
                    ae.confirm("您确定退出登录吗?", "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning",
                        center: !0
                    }).then((() => {
                        if (null == h ? void 0 : h.get(vt, {
                            domain: gt
                        }))
                            return null == h || h.remove(vt, {
                                domain: gt
                            }),
                                void (window.location.href = f.getURL("ID_SITE"));
                        sessionStorage.clear(),
                            t.dispatch("global/logout")
                    }
                    )).catch((() => { }
                    ))
                }
                , re = () => {
                    var e, o, n;
                    [2, 6].includes(null == (e = k.value) ? void 0 : e.status) && (null == (o = k.value) ? void 0 : o.lastProtocol) && 0 === (null == (n = k.value) ? void 0 : n.firstUpdateState) ? a.push({
                        name: "account-information"
                    }) : t.commit("global/TARGET", k.value)
                }
                , ce = () => {
                    a.push({
                        path: "/account/auth-manage"
                    })
                }
                , de = () => {
                    a.push({
                        name: "update-password"
                    })
                }
                , ue = async () => {
                    Bt("mkt_index_message"),
                        C.value || (t.commit("global/UPDATE_MESSAGE_FILTERS", {
                            pageSize: Math.ceil((document.documentElement.clientHeight - 210) / 48)
                        }),
                            t.commit("global/UPDATE_MESSAGE_LIST_STATE", !0))
                }
                , pe = w((() => t.getters["global/userAdvAuth"]));
            function me(e) {
                Bt("mkt_new_switch_version_btn_click", {
                    common_type: "new" === e ? "体验新版" : "返回旧版"
                });
                const a = pe.value.newVersionRight;
                "new" !== e || a ? (!function (e, t) {
                    La(e);
                    const a = Ra(e, t);
                    Pa(t) || a === t || vr.push(a)
                }(e, i.path + location.search),
                    t.dispatch("global/getUnreadMsg"),
                    t.commit("global/SET_MESSAGE_LIST_FILTERS_INDEX", 1)) : ae({
                        type: "warning",
                        message: "暂无新版权限，请联系商务处理",
                        cancelButtonText: "关闭",
                        closeOnClickModal: !1
                    })
            }
            return n((() => {
                0 === document.querySelector(".advert-content.mkt-home-square").clientWidth && (g.value = !0)
            }
            )),
                (e, o) => {
                    const n = m("el-icon")
                        , i = m("router-link")
                        , v = m("el-dropdown-item")
                        , h = m("el-dropdown-menu")
                        , f = m("el-dropdown")
                        , _ = m("el-button")
                        , w = m("mkt-icon-font");
                    return l(),
                        s("header", ro, [co, d("div", uo, [g.value ? (l(),
                            L(nt, {
                                key: 0,
                                onClose: o[0] || (o[0] = e => g.value = !1)
                            })) : p("", !0), u(tt, {
                                ref: "browserCompatibleTip",
                                onShowCompatibilityTip: oe
                            }, null, 512), d("div", po, [d("div", mo, [d("div", go, [d("img", {
                                src: "data:image/svg+xml,%3csvg%20width='160'%20height='24'%20viewBox='0%200%20160%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_339_19169)'%3e%3cpath%20d='M24.0488%209.40405H19.0529L12.2937%2018.5143L5.58346%209.40405H0.587546C0.195709%209.40405%20-0.0491891%209.84487%200.195709%2010.1877L9.20795%2022.4326C9.94265%2023.4122%2011.1182%2024%2012.3426%2024C13.5671%2024%2014.7426%2023.4122%2015.4773%2022.4326L24.4896%2010.1877C24.6855%209.84487%2024.4406%209.40405%2024.0488%209.40405Z'%20fill='%23415FFF'/%3e%3cpath%20d='M5.33818%207.93469C6.21981%206.56327%208.47287%204.94694%2012.2933%204.94694C16.1137%204.94694%2018.3668%206.56327%2019.2484%207.93469L24.1953%207.10204C24.4892%207.05306%2024.6851%206.7102%2024.5872%206.41633C22.9708%202.74286%2018.0239%200%2012.2933%200C6.61165%200%201.61573%202.74286%200.0483839%206.36735C-0.0985548%206.66122%200.0973635%207.00408%200.440221%207.05306L5.33818%207.93469Z'%20fill='%23415FFF'/%3e%3cpath%20d='M135.169%207.88037H134.228H133.432H117.437H114.832V9.83445V11.7885H117.437V9.83445H133.432V11.7885H136.037V8.74885C136.037%208.24224%20135.603%207.88037%20135.169%207.88037Z'%20fill='%23333333'/%3e%3cpath%20d='M133.721%2016.4203H132.563H131.55H119.247H116.641V18.3744V19.8219V21.776H119.319H131.622H134.228V16.9993C134.228%2016.7098%20134.011%2016.4203%20133.721%2016.4203ZM119.319%2018.3744H131.622V19.8219H119.319V18.3744Z'%20fill='%23333333'/%3e%3cpath%20d='M143.057%203.46558H140.452L138.787%207.88034H140.886H141.393H147.11V5.78152H142.189L143.057%203.46558Z'%20fill='%23333333'/%3e%3cpath%20d='M158.835%208.24219H158.545H157.243H155.144V3.39319H152.611V8.24219H150.512H147.979V10.2686V11.5714V13.5254V14.9005V16.8546V21.8484H150.512V16.8546H157.315V19.3877L153.045%2018.8811V21.3418L158.618%2021.9931C159.269%2022.0655%20159.921%2021.5589%20159.921%2020.8351V20.4733V16.8546V14.9005V13.5254V11.5714V9.25542C159.848%208.74881%20159.342%208.24219%20158.835%208.24219ZM157.243%2014.8282H150.44V13.4531H157.243V14.8282ZM150.44%2010.2686H157.243V11.5714H150.44V10.2686Z'%20fill='%23333333'/%3e%3cpath%20d='M129.958%2015.4796H132.563V13.815V11.4267C132.563%2011.1372%20132.346%2010.92%20132.057%2010.92H131.261H129.958H120.839H118.233V12.5846V13.815V15.4796H120.839H129.958ZM120.839%2012.5123H129.958V13.7426H120.839V12.5123Z'%20fill='%23333333'/%3e%3cpath%20d='M130.465%203.46558H127.859V4.62355H122.865V3.46558H120.26V4.62355H114.832V6.79474H120.26H122.865H127.859H130.465H136.037V4.62355H130.465V3.46558Z'%20fill='%23333333'/%3e%3cpath%20d='M139.004%2011.2819H140.886V13.9597H139.004V15.9862H140.886V19.8219V19.9667V21.197C140.886%2021.6313%20141.32%2021.9931%20141.755%2021.8484L146.965%2020.2562V18.0126L143.492%2019.0982V16.0585H147.038V14.0321H143.492V11.3543H147.038V9.32782H139.077V11.2819H139.004Z'%20fill='%23333333'/%3e%3cpath%20d='M151.887%207.229L150.295%203.82745H147.762L149.282%207.229H151.887Z'%20fill='%23333333'/%3e%3cpath%20d='M159.921%203.82745H157.388L155.868%207.229H158.401L159.921%203.82745Z'%20fill='%23333333'/%3e%3cpath%20d='M101.37%207.44611H94.8566C88.1259%207.44611%2087.5469%2012.9465%2087.5469%2014.6111C87.5469%2016.2756%2088.1259%2021.776%2094.8566%2021.776H101.37C108.101%2021.776%20108.68%2016.2756%20108.68%2014.6111C108.68%2012.9465%20108.101%207.44611%20101.37%207.44611ZM101.37%2018.5192H94.8566C91.2379%2018.5192%2090.876%2015.5519%2090.876%2014.6111C90.876%2013.6702%2091.1655%2010.7029%2094.8566%2010.7029H101.37C104.989%2010.7029%20105.351%2013.6702%20105.351%2014.6111C105.278%2015.5519%20104.989%2018.5192%20101.37%2018.5192Z'%20fill='%23333333'/%3e%3cpath%20d='M86.2443%207.80798H84.1454C83.277%207.80798%2083.0598%207.95273%2082.698%208.45934C82.3361%208.96595%2076.3291%2018.1574%2076.3291%2018.1574C76.112%2018.4468%2075.9673%2018.5192%2075.6778%2018.5192C75.4606%2018.5192%2075.2435%2018.3745%2075.0264%2018.1574C75.0264%2018.1574%2069.0194%208.96595%2068.6576%208.45934C68.2957%207.95273%2068.1509%207.80798%2067.2101%207.80798H65.1113C64.6047%207.80798%2064.3875%208.16985%2064.677%208.67646C64.9665%209.1107%2071.842%2019.6048%2071.842%2019.6048C72.9276%2021.2694%2073.7961%2021.9208%2075.6054%2021.9208C77.4147%2021.9208%2078.2832%2021.2694%2079.3688%2019.6048C79.3688%2019.6048%2086.2442%209.18307%2086.5337%208.67646C86.8232%208.16985%2086.6785%207.80798%2086.2443%207.80798Z'%20fill='%23333333'/%3e%3cpath%20d='M60.7693%207.80798H59.1771C58.5257%207.80798%2058.3086%208.0251%2058.3086%208.67646V20.9075C58.3086%2021.5589%2058.5257%2021.776%2059.1771%2021.776H60.7693C61.4206%2021.776%2061.6378%2021.4865%2061.6378%2020.9075V8.67646C61.7101%208.0251%2061.4206%207.80798%2060.7693%207.80798Z'%20fill='%23333333'/%3e%3cpath%20d='M60.6967%202.37996C60.1901%201.87335%2059.7559%201.87335%2059.2492%202.37996L58.1637%203.46556C57.657%203.97217%2057.657%204.40641%2058.1637%204.91302L59.2492%205.99862C59.7559%206.50523%2060.1901%206.50523%2060.6967%205.99862L61.7823%204.91302C62.2889%204.40641%2062.2889%203.97217%2061.7823%203.46556L60.6967%202.37996Z'%20fill='%23333333'/%3e%3cpath%20d='M52.7356%207.80798C51.8672%207.80798%2051.65%207.95273%2051.2882%208.45934C50.9987%208.96595%2044.9917%2018.1574%2044.9917%2018.1574C44.7746%2018.4468%2044.6298%2018.5192%2044.3404%2018.5192C44.1232%2018.5192%2043.9061%2018.3745%2043.689%2018.1574C43.689%2018.1574%2037.682%208.96595%2037.3202%208.45934C36.9583%207.95273%2036.8135%207.80798%2035.8727%207.80798H33.7739C33.2673%207.80798%2033.0501%208.16985%2033.3396%208.67646C33.6291%209.1107%2040.5046%2019.6048%2040.5046%2019.6048C41.5902%2021.2694%2042.4587%2021.9208%2044.268%2021.9208C46.0773%2021.9208%2046.9458%2021.2694%2048.0314%2019.6048C48.0314%2019.6048%2054.9068%209.18307%2055.1963%208.67646C55.4858%208.16985%2055.3411%207.80798%2054.7621%207.80798H52.7356Z'%20fill='%23333333'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_339_19169'%3e%3crect%20width='160'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e",
                                class: "cursor-pointer",
                                onClick: ie
                            }), y(Ea) ? (l(),
                                s("div", vo, "新版")) : p("", !0)]), d("nav", ho, [(l(!0),
                                    s(E, null, A(y(z), ((e, o) => (l(),
                                        s("div", {
                                            key: o,
                                            class: ee(["header-nav-sec", {
                                                "tools-sec": ["tools", "property", "newtools", "newproperty"].includes(e.name)
                                            }]),
                                            onClick: o => (e => {
                                                var o, n, i;
                                                const l = new Map([["home", "index"], ["promotion", "mkt_index_promotion"], ["report", "mkt_index_report"], ["tools", "mkt_index_tools"]]);
                                                l.has(e.name) && Bt(l.get(e.name)),
                                                    [2, 6].includes(null == (o = k.value) ? void 0 : o.status) && (null == (n = k.value) ? void 0 : n.lastProtocol) && 0 === (null == (i = k.value) ? void 0 : i.firstUpdateState) ? a.push({
                                                        path: e.path
                                                    }) : t.commit("global/TARGET", k.value)
                                            }
                                            )(e)
                                        }, [e.children ? (l(),
                                            L(f, {
                                                key: 1,
                                                placement: "bottom-start",
                                                "popper-class": "root-app__dropdown-menu-wrap",
                                                onVisibleChange: t => ((e, t) => {
                                                    e && ["tools", "newtools", "property", "newproperty"].includes(t) ? t.includes("property") ? I.value = "鼠标悬停在上方任意选项，了解更多。" : I.value = "鼠标悬停在上方任意选项，了解更多; 工具箱内未找到的功能，可前往“资产”模块查看。" : I.value = ""
                                                }
                                                )(t, e.name)
                                            }, {
                                                dropdown: T((() => [["tools", "property", "newtools", "newproperty"].includes(e.name) ? (l(),
                                                    L(h, {
                                                        key: 0,
                                                        class: "root-app__header-menu-drop"
                                                    }, {
                                                        default: T((() => [d("div", yo, [(l(!0),
                                                            s(E, null, A(e.children, (t => (l(),
                                                                s("div", {
                                                                    key: t.title,
                                                                    class: "hmd-wrap-sec"
                                                                }, [d("span", _o, c(t.title), 1), bo, (l(!0),
                                                                    s(E, null, A(t.list, (t => (l(),
                                                                        L(v, {
                                                                            key: t.label,
                                                                            class: ee(["hws-item", {
                                                                                active: y(F) === t.path
                                                                            }]),
                                                                            onMouseenter: e => {
                                                                                return a = t,
                                                                                    void (I.value = a.introduce);
                                                                                var a
                                                                            }
                                                                            ,
                                                                            onMouseleave: t => {
                                                                                return a = e.name,
                                                                                    void (I.value = "property" === a ? "鼠标悬停在上方任意选项，了解更多。" : "鼠标悬停在上方任意选项，了解更多; 工具箱内未找到的功能，可前往“资产”模块查看。");
                                                                                var a
                                                                            }
                                                                            ,
                                                                            onClick: e => {
                                                                                return a = t,
                                                                                    void (Ea.value ? B(a) : O(a));
                                                                                var a
                                                                            }
                                                                        }, {
                                                                            default: T((() => [t.link ? (l(),
                                                                                s("a", {
                                                                                    key: 0,
                                                                                    href: t.linkPath,
                                                                                    target: "_blank"
                                                                                }, [r(c(t.label) + " ", 1), t.isNew ? (l(),
                                                                                    s("img", Io)) : p("", !0)], 8, wo)) : (l(),
                                                                                        L(i, {
                                                                                            key: 1,
                                                                                            to: q(t)
                                                                                        }, {
                                                                                            default: T((() => [r(c(t.label) + " ", 1), t.isNew ? (l(),
                                                                                                s("img", To)) : p("", !0)])),
                                                                                            _: 2
                                                                                        }, 1032, ["to"]))])),
                                                                            _: 2
                                                                        }, 1032, ["class", "onMouseenter", "onMouseleave", "onClick"])))), 128))])))), 128))]), d("div", ko, [u(n, null, {
                                                                            default: T((() => [u(y(te))])),
                                                                            _: 1
                                                                        }), r(" " + c(I.value), 1)])])),
                                                        _: 2
                                                    }, 1024)) : p("", !0)])),
                                                default: T((() => [d("span", {
                                                    class: ee(["el-dropdown-link", {
                                                        active: y(j) === e.name
                                                    }])
                                                }, [r(c(e.label) + " ", 1), u(n, {
                                                    size: 14,
                                                    class: "icon-arrow-down"
                                                }, {
                                                    default: T((() => [u(y(X))])),
                                                    _: 1
                                                })], 2)])),
                                                _: 2
                                            }, 1032, ["onVisibleChange"])) : (l(),
                                                s("span", {
                                                    key: 0,
                                                    class: ee({
                                                        active: y(j) === e.name
                                                    })
                                                }, c(e.label), 3))], 10, fo)))), 128))])]), d("ul", Eo, [Ao, y(W) ? (l(),
                                                    s("li", So, [y(Ea) ? (l(),
                                                        L(_, {
                                                            key: 1,
                                                            type: "default",
                                                            class: "old-version-btn",
                                                            onClick: o[2] || (o[2] = e => me("old"))
                                                        }, {
                                                            default: T((() => [r(" 返回旧版 ")])),
                                                            _: 1
                                                        })) : (l(),
                                                            s("div", {
                                                                key: 0,
                                                                class: "new-version-btn",
                                                                onClick: o[1] || (o[1] = e => me("new"))
                                                            }, "体验新版"))])) : p("", !0), d("li", Co, [u(eo)]), d("li", Lo, [d("span", {
                                                                class: "inner",
                                                                onClick: ue
                                                            }, [u(w, {
                                                                type: "message"
                                                            }), $(d("span", null, c(y(R)), 513), [[Q, y(R)]])]), u(Z, {
                                                                name: "slide"
                                                            }, {
                                                                default: T((() => [y(C) ? (l(),
                                                                    L(ba, {
                                                                        key: 0
                                                                    })) : p("", !0)])),
                                                                _: 1
                                                            })]), d("li", Ro, [u(f, {
                                                                trigger: "hover",
                                                                placement: "bottom",
                                                                onCommand: ne
                                                            }, {
                                                                dropdown: T((() => [u(h, null, {
                                                                    default: T((() => [u(v, {
                                                                        command: "help"
                                                                    }, {
                                                                        default: T((() => [r("帮助中心")])),
                                                                        _: 1
                                                                    }), u(v, {
                                                                        command: "study"
                                                                    }, {
                                                                        default: T((() => [r("营销学堂")])),
                                                                        _: 1
                                                                    })])),
                                                                    _: 1
                                                                })])),
                                                                default: T((() => [u(w, {
                                                                    type: "help"
                                                                })])),
                                                                _: 1
                                                            })]), y(k) && y(k).name ? (l(),
                                                                s("li", Po, Do)) : p("", !0), y(k) && y(k).name ? (l(),
                                                                    s("li", No, [u(f, {
                                                                        trigger: "click",
                                                                        placement: "bottom-end",
                                                                        onCommand: le
                                                                    }, {
                                                                        dropdown: T((() => [u(h, null, {
                                                                            default: T((() => [u(v, {
                                                                                command: "account",
                                                                                class: "dropdown-item-account"
                                                                            }, {
                                                                                default: T((() => [r(" 账号管理 ")])),
                                                                                _: 1
                                                                            }), u(v, {
                                                                                command: "authManage"
                                                                            }, {
                                                                                default: T((() => [r("授权管理")])),
                                                                                _: 1
                                                                            }), u(v, {
                                                                                command: "updatePassword"
                                                                            }, {
                                                                                default: T((() => [r("修改密码")])),
                                                                                _: 1
                                                                            }), u(v, {
                                                                                command: "logout"
                                                                            }, {
                                                                                default: T((() => [r("退出登录")])),
                                                                                _: 1
                                                                            })])),
                                                                            _: 1
                                                                        })])),
                                                                        default: T((() => [d("span", {
                                                                            class: "el-dropdown-link",
                                                                            onClick: o[3] || (o[3] = e => y(Bt)("mkt_index_account"))
                                                                        }, [d("div", Oo, [y(k).companyName ? (l(),
                                                                            s("h5", xo, c(y(k).companyName), 1)) : p("", !0), y(k).name ? (l(),
                                                                                s("p", Mo, c(y(k).name), 1)) : p("", !0)]), u(n, {
                                                                                    size: 14,
                                                                                    class: "icon-arrow-down"
                                                                                }, {
                                                                                    default: T((() => [u(y(X))])),
                                                                                    _: 1
                                                                                })])])),
                                                                        _: 1
                                                                    })])) : p("", !0)])])]), d("div", Uo, [g.value ? (l(),
                                                                        L(nt, {
                                                                            key: 0,
                                                                            onClose: o[4] || (o[4] = e => g.value = !1)
                                                                        })) : p("", !0), b.value ? (l(),
                                                                            L(tt, {
                                                                                key: 1
                                                                            })) : p("", !0), $o])])
                }
        }
    }), [["__scopeId", "data-v-664ee43c"]])
    , Vo = {
        name: "MarketFooter"
    }
    , Go = e => (v("data-v-8485b391"),
        e = e(),
        h(),
        e)
    , qo = {
        class: "market-footer"
    }
    , Ho = Go((() => d("a", {
        target: "_blank",
        href: "https://beian.miit.gov.cn/"
    }, "粤ICP备14052990号", -1)))
    , jo = Go((() => d("a", {
        target: "_blank",
        href: "http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=44190002004246"
    }, " 粤公网安备 44190002004246号 ", -1)));
const Fo = g(Vo, [["render", function (e, t, a, o, n, i) {
    return l(),
        s("footer", null, [d("div", qo, [r(" Copyright © 2011-" + c((new Date).getFullYear()) + " 广东天宸网络科技有限公司 版权所有 保留一切权利 ", 1), Ho, jo])])
}
], ["__scopeId", "data-v-8485b391"]])
    , zo = {
        class: "dialog-footer"
    }
    , Wo = g(a({
        name: "FreezeContent",
        setup(e) {
            const { appContext: t } = K() || {}
                , { $cookies: a, $utils: n } = (null == t ? void 0 : t.config.globalProperties) || {}
                , i = S()
                , s = o(!1)
                , p = w((() => i.getters["global/accountInfo"]))
                , g = w((() => i.getters["global/alertShow"]))
                , v = w((() => i.getters["global/alertTitle"]))
                , h = () => {
                    if (i.commit("global/ABNORMAL_DIALOG", {
                        isShow: !1,
                        alertType: "",
                        alertTitle: ""
                    }),
                        p.value.uuid) {
                        if (null == a ? void 0 : a.get(vt, {
                            domain: gt
                        }))
                            return a.remove(vt, {
                                domain: gt
                            }),
                                void (window.location.href = n.getURL("ID_SITE"));
                        i.dispatch("global/logout")
                    }
                }
                ;
            return (e, t) => {
                const a = m("el-button")
                    , o = m("el-dialog");
                return l(),
                    L(o, {
                        modelValue: y(g),
                        "onUpdate:modelValue": t[0] || (t[0] = e => O(g) ? g.value = e : null),
                        title: "提示",
                        class: "el-dialog_abnormal",
                        "close-on-click-modal": s.value,
                        "close-on-press-escape": s.value,
                        width: "30%",
                        "before-close": h
                    }, {
                        footer: T((() => [d("span", zo, [u(a, {
                            size: "small",
                            type: "primary",
                            onClick: h
                        }, {
                            default: T((() => [r("确 定")])),
                            _: 1
                        })])])),
                        default: T((() => [d("span", null, c(y(v) || "该账号已冻结,请联系管理员。"), 1)])),
                        _: 1
                    }, 8, ["modelValue", "close-on-click-modal", "close-on-press-escape"])
            }
        }
    }), [["__scopeId", "data-v-5cd13059"]])
    , Zo = {
        class: "dialog-footer"
    }
    , Ko = a({
        name: "CancelContent",
        setup(e) {
            const { appContext: t } = K() || {}
                , { $cookies: a, $utils: n } = (null == t ? void 0 : t.config.globalProperties) || {}
                , i = S()
                , s = o(!1)
                , p = w((() => i.getters["global/accountInfo"]))
                , g = w((() => i.getters["global/alertShow"]))
                , v = w((() => i.getters["global/alertTitle"]))
                , h = () => {
                    var e;
                    if (i.commit("global/ABNORMAL_DIALOG", {
                        isShow: !1,
                        alertType: "",
                        alertTitle: ""
                    }),
                        null == (e = p.value) ? void 0 : e.uuid) {
                        if (null == a ? void 0 : a.get(vt, {
                            domain: gt
                        }))
                            return a.remove(vt, {
                                domain: gt
                            }),
                                void (window.location.href = n.getURL("ID_SITE"));
                        i.dispatch("global/logout")
                    }
                }
                ;
            return (e, t) => {
                const a = m("el-button")
                    , o = m("el-dialog");
                return l(),
                    L(o, {
                        modelValue: y(g),
                        "onUpdate:modelValue": t[0] || (t[0] = e => O(g) ? g.value = e : null),
                        title: "提示",
                        class: "el-dialog_abnormal",
                        "close-on-click-modal": s.value,
                        "close-on-press-escape": s.value,
                        width: "30%",
                        "before-close": h
                    }, {
                        footer: T((() => [d("span", Zo, [u(a, {
                            size: "small",
                            type: "primary",
                            onClick: h
                        }, {
                            default: T((() => [r("确 定")])),
                            _: 1
                        })])])),
                        default: T((() => [d("span", null, c(y(v) || "该账号已注销,请联系管理员。"), 1)])),
                        _: 1
                    }, 8, ["modelValue", "close-on-click-modal", "close-on-press-escape"])
            }
        }
    })
    , Yo = {
        key: 0,
        class: "remind-box"
    }
    , Jo = {
        class: "remind-center"
    }
    , Qo = (e => (v("data-v-b3d9ae30"),
        e = e(),
        h(),
        e))((() => d("nav", null, "经过系统智能优选，你有图片创意适合智能渲染为优质视频创意", -1)))
    , Xo = g(a({
        name: "CreativeDeriveTip",
        setup(e) {
            const t = S()
                , a = o(!1)
                , c = w((() => t.getters["global/noticed"]));
            n((() => {
                t.dispatch("global/getQueryNoticed")
            }
            ));
            const g = () => {
                t.commit("global/SET_NOTTICED", !1),
                    Bt("mkt_promotion_picToVideo_msgCancel")
            }
                , v = () => {
                    t.commit("global/SET_NOTTICED", !1),
                        Yt(),
                        Bt("mkt_promotion_picToVideo_dontDisturbMe")
                }
                , h = () => {
                    Yt(),
                        Bt("mkt_promotion_picToVideo_msgClick"),
                        a.value = !0
                }
                ;
            return i((() => c.value), ((e, t) => {
                e && Bt("mkt_promotion_picToVideo_msgExposure")
            }
            )),
                (e, t) => {
                    const o = m("el-icon")
                        , n = m("el-button");
                    return l(),
                        s("div", null, [y(c) ? (l(),
                            s("div", Yo, [d("header", null, [u(o, {
                                onClick: g
                            }, {
                                default: T((() => [u(y(z))])),
                                _: 1
                            })]), d("nav", Jo, [u(o, {
                                class: "tinct"
                            }, {
                                default: T((() => [u(y(k))])),
                                _: 1
                            }), Qo]), d("footer", null, [u(n, {
                                type: "primary",
                                text: "",
                                class: "footer-button1",
                                onClick: v
                            }, {
                                default: T((() => [r("本周不再提醒")])),
                                _: 1
                            }), u(n, {
                                type: "primary",
                                text: "",
                                class: "footer-button2",
                                onClick: h
                            }, {
                                default: T((() => [r("一键制作")])),
                                _: 1
                            })])])) : p("", !0), u(ia, {
                                "creative-derived-visible": a.value,
                                "onUpdate:creative-derived-visible": t[0] || (t[0] = e => a.value = e)
                            }, null, 8, ["creative-derived-visible"])])
                }
        }
    }), [["__scopeId", "data-v-b3d9ae30"]])
    , en = {
        key: 0,
        class: "fullscreen-announcement-wrap"
    }
    , tn = {
        class: "fullscreen-announcement-title"
    }
    , an = ["innerHTML"]
    , on = g(a({
        name: "FullscreenAnnouncement",
        setup(e) {
            const t = S()
                , a = x()
                , n = o(!1)
                , g = w((() => t.getters["global/accountInfo"]))
                , v = w((() => t.getters["global/announcement"]))
                , h = w((() => {
                    var e, t;
                    return `fullscreen-announcement-${null == (e = g.value) ? void 0 : e.uuid}-${null == (t = v.value) ? void 0 : t.id}`
                }
                ))
                , f = w((() => {
                    var e;
                    return null == (e = v.value) ? void 0 : e.landingPage
                }
                ));
            H((async () => {
                await t.dispatch("global/queryLatestAnnouncement").then((() => {
                    _()
                }
                ))
            }
            ));
            const _ = () => {
                var e, t;
                if (!(null == (e = g.value) ? void 0 : e.uuid) || !(null == (t = v.value) ? void 0 : t.id))
                    return;
                const a = localStorage.getItem(h.value);
                n.value = !a
            }
                , b = () => {
                    var e, t;
                    (null == (e = g.value) ? void 0 : e.uuid) && (null == (t = v.value) ? void 0 : t.id) && (localStorage.setItem(h.value, String(new Date)),
                        n.value = !1)
                }
                , I = () => {
                    var e;
                    b(),
                        window.open(null == (e = v.value) ? void 0 : e.landingPage, "_blank")
                }
                ;
            return i((() => g.value), ((e, t) => {
                _()
            }
            )),
                i((() => a.path), (() => {
                    var e, t;
                    (null == (e = g.value) ? void 0 : e.uuid) && (null == (t = v.value) ? void 0 : t.id) ? _() : n.value = !1
                }
                ), {
                    immediate: !0
                }),
                i((() => Ea.value), (async () => {
                    await t.dispatch("global/queryLatestAnnouncement").then((() => {
                        _()
                    }
                    ))
                }
                )),
                (e, t) => {
                    const a = m("el-button")
                        , o = m("el-dialog");
                    return l(),
                        L(o, {
                            modelValue: n.value,
                            "onUpdate:modelValue": t[0] || (t[0] = e => n.value = e),
                            "append-to-body": "",
                            "close-on-click-modal": !1,
                            "close-on-press-escape": !1,
                            "destroy-on-close": "",
                            center: "",
                            width: "540px",
                            class: "root-app__dialog-announcement"
                        }, {
                            footer: T((() => [y(f) ? (l(),
                                s(E, {
                                    key: 0
                                }, [u(a, {
                                    size: "small",
                                    plain: "",
                                    onClick: b
                                }, {
                                    default: T((() => [r("知道了")])),
                                    _: 1
                                }), u(a, {
                                    type: "primary",
                                    size: "small",
                                    onClick: I
                                }, {
                                    default: T((() => [r("查看详情")])),
                                    _: 1
                                })], 64)) : (l(),
                                    L(a, {
                                        key: 1,
                                        type: "primary",
                                        size: "small",
                                        onClick: b
                                    }, {
                                        default: T((() => [r("知道了")])),
                                        _: 1
                                    }))])),
                            default: T((() => [y(v) ? (l(),
                                s("div", en, [d("h3", tn, c(y(v).title || "平台公告"), 1), d("div", {
                                    class: "fullscreen-announcement-cnt",
                                    innerHTML: y(v).content
                                }, null, 8, an)])) : p("", !0)])),
                            _: 1
                        }, 8, ["modelValue"])
                }
        }
    }), [["__scopeId", "data-v-fb8b2a55"]])
    , nn = (e => (v("data-v-efea0fc7"),
        e = e(),
        h(),
        e))((() => d("div", {
            class: "fullscreen-announcement-wrap"
        }, [d("h3", {
            class: "fullscreen-announcement-title"
        }, "产品资质过期提醒"), d("div", {
            class: "fullscreen-announcement-cnt"
        }, "你有产品资质将于近期失效，请及时上传最新资质以免造成广告停投")], -1)))
    , ln = g(a({
        name: "FullscreenAnnouncement",
        setup(e) {
            const t = S();
            x();
            const a = N()
                , n = o(!1)
                , s = w((() => t.getters["global/accountInfo"]))
                , c = w((() => {
                    var e;
                    const t = Ba(+new Date, "yyyyMMdd");
                    return `fullscreen-announcement-qualification-${null == (e = s.value) ? void 0 : e.uuid}-${t}`
                }
                ));
            H((async () => {
                p()
            }
            ));
            let d = !1;
            const p = async () => {
                await t.dispatch("global/queryQualificationAnnouncement").then((e => {
                    d = e,
                        v()
                }
                ))
            }
                ;
            let g = !1;
            const v = () => {
                var e;
                if (!(null == (e = s.value) ? void 0 : e.uuid))
                    return;
                g = !0;
                const t = localStorage.getItem(c.value);
                n.value = d && !t
            }
                ;
            i((() => s.value), ((e, t) => {
                (null == e ? void 0 : e.uuid) && !g && d && v()
            }
            ));
            const h = () => {
                var e;
                if (!(null == (e = s.value) ? void 0 : e.uuid))
                    return;
                localStorage.setItem(c.value, String(new Date)),
                    n.value = !1;
                const t = a.resolve({
                    path: "/account/qualification-new"
                });
                window.open(t.href, "_blank")
            }
                , f = () => {
                    var e;
                    n.value = !1,
                        (null == (e = s.value) ? void 0 : e.uuid) && localStorage.setItem(c.value, String(new Date))
                }
                ;
            return (e, t) => {
                const a = m("el-button")
                    , o = m("el-dialog");
                return l(),
                    L(o, {
                        modelValue: n.value,
                        "onUpdate:modelValue": t[0] || (t[0] = e => n.value = e),
                        "append-to-body": "",
                        "close-on-click-modal": !1,
                        "close-on-press-escape": !1,
                        "destroy-on-close": "",
                        center: "",
                        width: "540px",
                        class: "root-app__dialog-announcement",
                        onClose: f
                    }, {
                        footer: T((() => [u(a, {
                            type: "primary",
                            size: "small",
                            onClick: h
                        }, {
                            default: T((() => [r("查看资质")])),
                            _: 1
                        })])),
                        default: T((() => [nn])),
                        _: 1
                    }, 8, ["modelValue"])
            }
        }
    }), [["__scopeId", "data-v-efea0fc7"]])
    , sn = (e => (v("data-v-18361988"),
        e = e(),
        h(),
        e))((() => d("div", {
            class: "fullscreen-announcement-wrap"
        }, [d("h3", {
            class: "fullscreen-announcement-title"
        }, "「广告清理工具」自动清理开启通知"), d("div", {
            class: "fullscreen-announcement-cnt"
        }, " ·系统已为2026年1月及以后新建的账户自动开启广告清理工具的自动清理开关。该功能每周自动清理账户内的低效创意以提升账户的广告竞争力。 "), d("div", {
            class: "fullscreen-announcement-cnt"
        }, " ·您可以通过以下路径查看该功能「工具箱→广告清理工具→系统清理→自动清理」。若您希望关闭该功能，您需自行前往上述路径进行关闭操作。 ")], -1)))
    , rn = g(a({
        name: "FullscreenCleanToolsTips",
        setup(e) {
            const t = N()
                , a = o(!1);
            H((async () => {
                n()
            }
            ));
            const n = async () => {
                await ((e = {}) => Qs.get(`${Gt}/auto/cleanup/system/notice`, {
                    params: e
                }))({}).then((e => {
                    e && (a.value = e,
                        Bt("mkt_ad_clean_tool_auth_popup_exposure"))
                }
                ))
            }
                , i = async () => {
                    Ea.value && La("old"),
                        await ((e = {}) => Qs.post(`${Gt}/auto/cleanup/system/confirm`, {
                            params: e
                        }))({}).then((() => {
                            a.value = !1,
                                Bt("mkt_ad_clean_tool_auth_popup_click"),
                                Bt("mkt_ad_clean_tool_Entrance_click", {
                                    mkt_ad_clean_tool_entrance_clicktype: "默认授权知悉弹窗"
                                });
                            const e = t.resolve({
                                path: "/tools/ad-clean",
                                query: {
                                    jumpSource: 3
                                }
                            });
                            window.open(e.href, "_blank")
                        }
                        )).catch((e => {
                            C.error(e)
                        }
                        ))
                }
                ;
            return (e, t) => {
                const o = m("el-button")
                    , n = m("el-dialog");
                return l(),
                    L(n, {
                        modelValue: a.value,
                        "onUpdate:modelValue": t[0] || (t[0] = e => a.value = e),
                        "append-to-body": "",
                        "close-on-click-modal": !1,
                        "close-on-press-escape": !1,
                        "destroy-on-close": "",
                        center: "",
                        width: "540px",
                        class: "root-app__dialog-announcement",
                        "show-close": !1
                    }, {
                        footer: T((() => [u(o, {
                            type: "primary",
                            size: "small",
                            onClick: i
                        }, {
                            default: T((() => [r("我已知悉同意")])),
                            _: 1
                        })])),
                        default: T((() => [sn])),
                        _: 1
                    }, 8, ["modelValue"])
            }
        }
    }), [["__scopeId", "data-v-18361988"]])
    , cn = "/api"
    , dn = () => Qs.get(`${cn}/account/contract/fetch`)
    , un = (e = {}) => Qs.get(`${cn}/account/unbind`, {
        params: e
    })
    , pn = () => Qs.get(`${cn}/account/contact/fetch`)
    , mn = (e = {}, t = {}) => Qs.post(`${cn}/account/contact/save`, e, {
        params: t
    })
    , gn = () => Qs.get(`${cn}/account/change/first/state`)
    , vn = (e = {}, t = {}) => Qs.post(`${cn}/account/ad/industry/save`, e, {
        params: t
    })
    , hn = e => Qs.get(`${cn}/account/email/verify`, {
        params: e
    })
    , fn = e => Qs.get(`${cn}/account/find/password/verify`, {
        params: e
    })
    , yn = (e = {}, t = {}) => Qs.post(`${cn}/account/update/password`, e, {
        params: t
    })
    , _n = () => Qs.get(`${cn}/account/ad/qualification/new/type/highRiskList`)
    , bn = e => Qs.get(`${cn}/app/list`, {
        params: e,
        noToastError: !0
    })
    , wn = e => Qs.get(`${cn}/rpk/list`, {
        params: e,
        noToastError: !0
    })
    , In = (e = {}) => Qs.post(`${cn}/account/advertise/qualification/refreshPkgCnName`, e)
    , Tn = e => Qs.get(`${cn}/account/advertise/qualification/config/list`, {
        params: e,
        noToastError: !0
    })
    , kn = (e = {}) => Qs.post(`${cn}/account/certification/bank/query`, e)
    , En = e => Qs.get(`${cn}/account/certification/district/query`, {
        params: e
    })
    , An = () => Qs.post(`${cn}/account/certification/query`)
    , Sn = (e = {}) => Qs.post(`${cn}/account/certification/save`, e)
    , Cn = (e = {}) => Qs.get(`${cn}/account/certification/verifyPayAmount`, {
        params: e
    })
    , Ln = () => Qs.get(`${cn}/account/certification/cancel`)
    , Rn = (e = {
        code: 0
    }) => Qs.get(`${cn}/account/region/list`, {
        params: e
    })
    , Pn = (e = {}) => Qs.get(`${cn}/account/companyName/check`, {
        params: e
    })
    , Dn = e => Qs.post(`${cn}/authorization/management/cancel`, e)
    , Nn = e => Qs.post(`${cn}/msgMgr/sendVerificationCode`, e)
    , On = e => Qs.get(`${cn}/feedback/cancel`, {
        params: e
    })
    , xn = e => Qs.get(`${cn}/feedback/read`, {
        params: e,
        noToastError: !0
    })
    , Mn = e => Qs.post(`${cn}/feedback/add`, e)
    , Un = e => Qs.get(`${cn}/feedback/get`, {
        params: e
    })
    , $n = `${cn}/faqAssit/file/upload`
    , Bn = `${cn}/faqAssit/file/download`
    , Vn = e => Qs.get(`${cn}/faqAssit/quest/check`, {
        params: e,
        noToastError: !0
    })
    , Gn = e => Qs.get(`${cn}/faqAssit/quest/unsolve`, {
        params: e,
        noToastError: !0
    })
    , qn = "marketing"
    , Hn = [{
        name: "marketing-front-home",
        label: "首页",
        flag: "home",
        devEntry: `//adlocal.vivo.com.cn:8810/${qn}/microapps/home/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/home/`,
        buildEntry: `/${qn}/microapps/home/`,
        activeRule: `/${qn}/home`,
        loadLocal: "__LOCAL_MARKETING_FRONT_HOME__",
        devLoading: !0
    }, {
        name: "marketing-front-promotion",
        label: "推广",
        flag: "promotion",
        devEntry: `//adlocal.vivo.com.cn:8820/${qn}/microapps/promotion/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/promotion/`,
        buildEntry: `/${qn}/microapps/promotion/`,
        activeRule: `/${qn}/promotion`,
        loadLocal: "__LOCAL_MARKETING_FRONT_PROMOTION__",
        devLoading: !0
    }, {
        name: "marketing-front-report",
        label: "报表",
        flag: "report",
        devEntry: `//adlocal.vivo.com.cn:8830/${qn}/microapps/report/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/report/`,
        buildEntry: `/${qn}/microapps/report/`,
        activeRule: `/${qn}/report`,
        loadLocal: "__LOCAL_MARKETING_FRONT_REPORT__",
        devLoading: !0
    }, {
        name: "marketing-front-finance",
        label: "财务",
        flag: "finance",
        devEntry: `//adlocal.vivo.com.cn:8840/${qn}/microapps/finance/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/finance/`,
        buildEntry: `/${qn}/microapps/finance/`,
        activeRule: `/${qn}/finance`,
        loadLocal: "__LOCAL_MARKETING_FRONT_FINANCE__",
        devLoading: !0
    }, {
        name: "marketing-front-tools",
        label: "工具箱",
        flag: "tools",
        devEntry: `//adlocal.vivo.com.cn:8850/${qn}/microapps/tools/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/tools/`,
        buildEntry: `/${qn}/microapps/tools/`,
        activeRule: `/${qn}/tools`,
        loadLocal: "__LOCAL_MARKETING_FRONT_TOOLS__",
        devLoading: !0
    }, {
        name: "marketing-front-ads",
        label: "广告",
        flag: "ads",
        devEntry: `//adlocal.vivo.com.cn:8860/${qn}/microapps/ads/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/ads/`,
        buildEntry: `/${qn}/microapps/ads/`,
        activeRule: `/${qn}/ads`,
        loadLocal: "__LOCAL_MARKETING_FRONT_ADS__",
        devLoading: !0
    }, {
        name: "marketing-front-property",
        label: "资产",
        flag: "property",
        devEntry: `//adlocal.vivo.com.cn:8870/${qn}/microapps/property/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/property/`,
        buildEntry: `/${qn}/microapps/property/`,
        activeRule: `/${qn}/property`,
        loadLocal: "__LOCAL_MARKETING_FRONT_PROPERTY__",
        devLoading: !0
    }, {
        name: "marketing-front-eff",
        label: "效率",
        flag: "eff",
        devEntry: `//adlocal.vivo.com.cn:8880/${qn}/microapps/eff/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/eff/`,
        activeRule: `/${qn}/eff`,
        buildEntry: `/${qn}/microapps/eff/`,
        loadLocal: "__LOCAL_MARKETING_FRONT_EFF__",
        devLoading: !0
    }, {
        name: "marketing-front-home-new",
        label: "首页",
        flag: "newhome",
        devEntry: `//adlocal.vivo.com.cn:9001/${qn}/microapps/newhome/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newhome/`,
        buildEntry: `/${qn}/microapps/newhome/`,
        activeRule: `/${qn}/newhome`,
        loadLocal: "__LOCAL_MARKETING_FRONT_HOME_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-promotion-new",
        label: "推广",
        flag: "newpromotion",
        devEntry: `//adlocal.vivo.com.cn:9002/${qn}/microapps/newpromotion/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newpromotion/`,
        buildEntry: `/${qn}/microapps/newpromotion/`,
        activeRule: `/${qn}/newpromotion`,
        loadLocal: "__LOCAL_MARKETING_FRONT_PROMOTION_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-ads-new",
        label: "广告",
        flag: "newads",
        devEntry: `//adlocal.vivo.com.cn:9003/${qn}/microapps/newads/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newads/`,
        buildEntry: `/${qn}/microapps/newads/`,
        activeRule: `/${qn}/newads`,
        loadLocal: "__LOCAL_MARKETING_FRONT_ADS_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-report-new",
        label: "报表",
        flag: "newreport",
        devEntry: `//adlocal.vivo.com.cn:9004/${qn}/microapps/newreport/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newreport/`,
        buildEntry: `/${qn}/microapps/newreport/`,
        activeRule: `/${qn}/newreport`,
        loadLocal: "__LOCAL_MARKETING_FRONT_REPORT_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-finance-new",
        label: "财务",
        flag: "newfinance",
        devEntry: `//adlocal.vivo.com.cn:9005/${qn}/microapps/newfinance/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newfinance/`,
        buildEntry: `/${qn}/microapps/newfinance/`,
        activeRule: `/${qn}/newfinance`,
        loadLocal: "__LOCAL_MARKETING_FRONT_FINANCE_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-property-new",
        label: "资产",
        flag: "newproperty",
        devEntry: `//adlocal.vivo.com.cn:9006/${qn}/microapps/newproperty/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newproperty/`,
        buildEntry: `/${qn}/microapps/newproperty/`,
        activeRule: `/${qn}/newproperty`,
        loadLocal: "__LOCAL_MARKETING_FRONT_PROPERTY_NEW__",
        devLoading: !0
    }, {
        name: "marketing-front-tools-new",
        label: "工具箱",
        flag: "newtools",
        devEntry: `//adlocal.vivo.com.cn:9007/${qn}/microapps/newtools/`,
        devBuildEntry: `//ad.vivo.com.cn/${qn}/microapps/newtools/`,
        buildEntry: `/${qn}/microapps/newtools/`,
        activeRule: `/${qn}/newtools`,
        loadLocal: "__LOCAL_MARKETING_FRONT_TOOLS_NEW__",
        devLoading: !0
    }];
const jn = {
    ...function (e) {
        var t;
        const a = "build:prod";
        return (null == (t = window.location.host) ? void 0 : t.includes("pre-ad.vivo.com.cn")) ? e["build:pre"] : e[a]
    }({
        "dev:mock": {
            link: {
                SERVICE_SITE: "https://services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-dev.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpd.vivo.com.cn",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://searchterms.vivo.com.cn",
                CREATIVE_AD: "http://adcc.vivo.com.cn",
                ADS_SITE: "http://ad.vivo.com.cn",
                OPEN_PLATFORM: "http://open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            proxyTable: {
                "/api": {
                    target: "http://xmock.vivo.xyz/api/lefq7b!185/",
                    pathRewrite: {
                        "^/api": ""
                    }
                }
            },
            host: "localhost",
            port: 8800,
            assetsPublicPath: `/${qn}/`
        },
        "dev:dev": {
            link: {
                HUB_SITE: "https://dev-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://dev-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-dev.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpd.vivo.com.cn",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://dev-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://dev-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://dev-adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://dev-searchterms.vivo.com.cn",
                CREATIVE_AD: "http://dev-adcc.vivo.com.cn",
                ADS_SITE: "http://dev-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://dev-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://dev-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            proxyTable: {
                "/api": {
                    target: "http://10.101.30.230:8080/webapi",
                    pathRewrite: {
                        "^/api": ""
                    }
                },
                "/fsapi": {
                    target: "http://10.101.18.227:8080/fsapi",
                    pathRewrite: {
                        "^/fsapi": ""
                    }
                }
            },
            host: "adlocal.vivo.com.cn",
            port: 8800,
            assetsPublicPath: `/${qn}/`
        },
        "dev:test": {
            link: {
                HUB_SITE: "https://test-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://test-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-test.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpd.vivo.com.cn",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://test-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://test-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://test-adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://test-searchterms.vivo.com.cn",
                CREATIVE_AD: "http://test-adcc.vivo.com.cn",
                ADS_SITE: "http://test-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://test-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://test-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            proxyTable: {
                "/api": {
                    target: "http://ad-marketing-web-api.test.vivo.lan:8080/webapi",
                    changeOrigin: !0,
                    rewrite: e => e.replace(/^\/api/, "")
                },
                "/fsapi": {
                    target: "http://ad-marketing-fsapi-test.vivo.lan:8080/fsapi",
                    changeOrigin: !0,
                    rewrite: e => e.replace(/^\/fsapi/, "")
                }
            },
            host: "adlocal.vivo.com.cn",
            port: 8800,
            assetsPublicPath: `/${qn}/`
        },
        "dev:be-test": {
            link: {
                HUB_SITE: "https://test-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://test-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-test.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpd.vivo.com.cn",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://test-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://test-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://test-adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://test-searchterms.vivo.com.cn",
                CREATIVE_AD: "http://test-adcc.vivo.com.cn",
                ADS_SITE: "http://test-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://test-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://test-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            proxyTable: {
                "/api": {
                    target: "http://ad-marketing-web-api.test-gray.vivo.lan:8080/webapi",
                    changeOrigin: !0,
                    rewrite: e => e.replace(/^\/api/, "")
                },
                "/fsapi": {
                    target: "http://ad-marketing-fsapi-test.vivo.lan:8080/fsapi",
                    changeOrigin: !0,
                    rewrite: e => e.replace(/^\/fsapi/, "")
                }
            },
            host: "adlocal.vivo.com.cn",
            port: 8800,
            assetsPublicPath: `/${qn}/`
        },
        "dev:test2": {
            link: {
                HUB_SITE: "https://test-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://test2-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-test.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpd.vivo.com.cn",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://test2-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://test2-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://test2-adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://test2-searchterms.vivo.com.cn",
                CREATIVE_AD: "http://test2-adcc.vivo.com.cn",
                ADS_SITE: "http://test2-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://test-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://test2-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            proxyTable: {
                "/api": {
                    target: "http://10.101.34.206:8080/webapi",
                    pathRewrite: {
                        "^/api": ""
                    }
                },
                "/fsapi": {
                    target: "http://10.101.6.212:8080/fsapi",
                    pathRewrite: {
                        "^/fsapi": ""
                    }
                }
            },
            host: "adlocal.vivo.com.cn",
            port: 8800,
            assetsPublicPath: `/${qn}/`
        },
        "build:dev": {
            zip: {
                name: "ad-marketing-page-fore",
                path: "./zip/"
            },
            link: {
                HUB_SITE: "https://dev-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://dev-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-dev.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpdtest.vivo.com.cn/planIdea/overview.action",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://dev-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://dev-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://dev-adpackage.vivo.com.cn",
                FELOG_URL: "http://10.101.17.57",
                INTENTION_WORD_PACKAGE: "https://dev-searchterms.vivo.com.cn",
                CREATIVE_AD: "http://dev-adcc.vivo.com.cn",
                ADS_SITE: "http://dev-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://dev-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://dev-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            assetsPublicPath: `/${qn}/`,
            productionGzip: !1,
            bundleAnalyzerReport: !1,
            prdSourceMapType: !1
        },
        "build:test": {
            zip: {
                name: "ad-marketing-page-fore",
                path: "./zip/"
            },
            link: {
                HUB_SITE: "https://test-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://test-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-test.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpdtest.vivo.com.cn/planIdea/overview.action",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://test-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://test-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://test-adpackage.vivo.com.cn",
                FELOG_URL: "https://st-femonitor.vivo.com.cn",
                INTENTION_WORD_PACKAGE: "https://test-searchterms.vivo.com.cn",
                CREATIVE_AD: "https://test-adcc.vivo.com.cn",
                ADS_SITE: "https://test-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://test-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://test-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            assetsPublicPath: `/${qn}/`,
            productionGzip: !1,
            bundleAnalyzerReport: !1,
            prdSourceMapType: !1
        },
        "build:test2": {
            zip: {
                name: "ad-marketing-page-fore",
                path: "./zip/"
            },
            link: {
                HUB_SITE: "https://test-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://test2-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "http://wukong-test.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "http://h5site.vivo.com.cn:8080/pontos-cp/index.html",
                DEV_SITE: "http://dev.vivo.com.cn",
                ID_SITE: "http://id.vivo.com.cn",
                E_SITE: "http://e.vivo.com.cn",
                CPD_SITE: "http://cpdtest.vivo.com.cn/planIdea/overview.action",
                DMP_URL: "http://test-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "http://lp-test.vivo.com.cn/landingpage/test/views/creator/index.html",
                JINJUMAO_SITE: "http://test2-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://test2-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://test2-adpackage.vivo.com.cn",
                FELOG_URL: "https://st-femonitor.vivo.com.cn",
                INTENTION_WORD_PACKAGE: "https://test2-searchterms.vivo.com.cn",
                CREATIVE_AD: "https://test2-adcc.vivo.com.cn",
                ADS_SITE: "https://test2-ad.vivo.com.cn",
                OPEN_PLATFORM: "http://test-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-test.vivo.com.cn",
                APP_DETAIL_PAGE: "https://test2-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            assetsPublicPath: `/${qn}/`,
            productionGzip: !1,
            bundleAnalyzerReport: !1,
            prdSourceMapType: !1
        },
        "build:pre": {
            zip: {
                name: "ad-marketing-page-fore",
                path: "./zip/"
            },
            link: {
                HUB_SITE: "https://pre-hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://pre-services.vivo.com.cn",
                WUKONG_BUILD_SITE: "https://wukong.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "https://h5site.vivo.com.cn/ad/index.html",
                DEV_SITE: "https://dev.vivo.com.cn",
                ID_SITE: "https://id.vivo.com.cn",
                E_SITE: "https://e.vivo.com.cn",
                CPD_SITE: "https://cpd.vivo.com.cn/planIdea/overview.action",
                DMP_URL: "https://pre-edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "https://lp.vivo.com.cn/landingpage/index.html",
                JINJUMAO_SITE: "https://pre-jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://pre-clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://pre-adpackage.vivo.com.cn",
                FELOG_URL: "https://st-femonitor.vivo.com.cn",
                INTENTION_WORD_PACKAGE: "https://pre-searchterms.vivo.com.cn",
                CREATIVE_AD: "https://pre-adcc.vivo.com.cn",
                ADS_SITE: "https://pre-ad.vivo.com.cn",
                OPEN_PLATFORM: "https://pre-open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad-pre.vivo.com.cn",
                APP_DETAIL_PAGE: "https://pre-adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            assetsPublicPath: `/${qn}/`,
            productionGzip: !1,
            bundleAnalyzerReport: !1,
            prdSourceMapType: !1
        },
        "build:prod": {
            zip: {
                name: "ad-marketing-page-fore",
                path: "./zip/"
            },
            link: {
                HUB_SITE: "https://hub-ad.vivo.com.cn",
                SERVICE_SITE: "https://services.vivo.com.cn",
                WUKONG_BUILD_SITE: "https://wukong.vivo.com.cn",
                ADV_BROWSER_CUSTOM_APP_URL: "https://h5site.vivo.com.cn/ad/index.html",
                DEV_SITE: "https://dev.vivo.com.cn",
                ID_SITE: "https://id.vivo.com.cn",
                E_SITE: "https://e.vivo.com.cn",
                CPD_SITE: "https://cpd.vivo.com.cn/planIdea/overview.action",
                DMP_URL: "https://edmp.vivo.com.cn",
                APPSTORE_DETAIL_SITE: "https://lp.vivo.com.cn/landingpage/index.html",
                JINJUMAO_SITE: "https://jinjumao.vivo.com.cn",
                CLUE_MANAGER: "https://clue.vivo.com.cn",
                PROGRAM_PKG_SITE: "https://adpackage.vivo.com.cn",
                FELOG_URL: "https://st-femonitor.vivo.com.cn",
                INTENTION_WORD_PACKAGE: "https://searchterms.vivo.com.cn",
                CREATIVE_AD: "https://adcc.vivo.com.cn",
                ADS_SITE: "https://ad.vivo.com.cn",
                OPEN_PLATFORM: "https://open-ad.vivo.com.cn",
                CONTRACT_AD_MANAGE: "https://brandad.vivo.com.cn",
                APP_DETAIL_PAGE: "https://adcc.vivo.com.cn/site/preferred-detail-page/home"
            },
            assetsPublicPath: `/${qn}/`,
            productionGzip: !1,
            bundleAnalyzerReport: !1,
            prdSourceMapType: !1
        }
    }).link
}
    , Fn = function (e, t, a, o) {
        const n = document.querySelector(`#${t}`).querySelector("tbody").querySelectorAll("tr")
            , i = n[e]
            , l = i.querySelector("img")
            , s = i.dataset.level
            , r = Boolean(+l.dataset.collapsed)
            , c = r ? "table-row" : "none";
        l.src = r ? o : a,
            l.setAttribute("data-collapsed", r ? "0" : "1");
        for (let d = e + 1, u = n.length; d < u; d++) {
            const e = n[d]
                , t = Boolean(+e.dataset.visible);
            if (!(e.dataset.level > s))
                break;
            e.dataset.level - s == 1 ? (e.setAttribute("data-visible", r ? "1" : "0"),
                e.style.display = c) : r ? t && (e.style.display = c) : e.style.display = c
        }
    };
function zn(e) {
    return e ? e.replace(/\[(.*?)\]\((.*?)\)/g, (function (e, t, a) {
        return `<a href='${a}' target='_blank' style='text-decoration:none;color:#0052CC;'>${t}</a>`
    }
    )) : ""
}
function Wn(e, t, a, o) {
    if ("string" != typeof e[0])
        return "";
    let n = `\n    <tr data-level="${e[0].length}" data-key="${a}" data-visible='1'>\n      `;
    const i = e.slice(0, 2);
    if (2 === i.length) {
        const e = i[0].length
            , l = 18 * e + 12;
        let s = i[1]
            , r = null;
        i[1].replace(/\{(.*?)\}/, ((e, t, a, o) => {
            r = t,
                s = o.slice(0, a) || s
        }
        ));
        let c = "";
        if (t > e) {
            c = `<img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMThweCIgaGVpZ2h0PSIxOHB4IiB2aWV3Qm94PSIwIDAgMTggMTgiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUxLjIgKDU3NTE5KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT7mlLbotbcgY29weSAyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IuS4ieacnyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuaQnOe0oi0xIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA5LjAwMDAwMCwgLTcwOS4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Ikdyb3VwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNTUuMDAwMDAwLCA1MTIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0i5pS26LW3LWNvcHktMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTQuMDAwMDAwLCAxOTcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgaWQ9IlJlY3RhbmdsZS0yMSIgc3Ryb2tlPSIjRDhEOEQ4IiB4PSIwLjUiIHk9IjAuNSIgd2lkdGg9IjE3IiBoZWlnaHQ9IjE3IiByeD0iMiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LDkgTDExLDkiIGlkPSJMaW5lLTMiIHN0cm9rZT0iIzMzMzMzMyIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=" class='table-expand-img' data-collapsed="0" style="cursor:pointer;margin:0;margin-right:12px" onclick="${`(${Fn.toString().replace(/\n/g, " ").replace(/"/g, "'")})(${a}, '${o}', 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMThweCIgaGVpZ2h0PSIxOHB4IiB2aWV3Qm94PSIwIDAgMTggMTgiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUxLjIgKDU3NTE5KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT7lsZXlvIAgY29weTwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSLkuInmnJ8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLmkJzntKItMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTI3MC4wMDAwMDAsIC01NzguMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSJHcm91cCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjU1LjAwMDAwMCwgNTEyLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IuWxleW8gC1jb3B5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNS4wMDAwMDAsIDY2LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtMjEiIHN0cm9rZT0iIzI0NzBGRiIgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSIxNyIgaGVpZ2h0PSIxNyIgcng9IjIiPjwvcmVjdD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNiw5IEwxMiw5IiBpZD0iTGluZS0zIiBzdHJva2U9IiMyNDcwRkYiIHN0cm9rZS1saW5lY2FwPSJzcXVhcmUiPjwvcGF0aD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNOSw2IEw5LDEyIiBpZD0iTGluZS0zIiBzdHJva2U9IiMyNDcwRkYiIHN0cm9rZS1saW5lY2FwPSJzcXVhcmUiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+', 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMThweCIgaGVpZ2h0PSIxOHB4IiB2aWV3Qm94PSIwIDAgMTggMTgiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUxLjIgKDU3NTE5KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT7mlLbotbcgY29weSAyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IuS4ieacnyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuaQnOe0oi0xIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA5LjAwMDAwMCwgLTcwOS4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Ikdyb3VwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNTUuMDAwMDAwLCA1MTIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0i5pS26LW3LWNvcHktMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTQuMDAwMDAwLCAxOTcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgaWQ9IlJlY3RhbmdsZS0yMSIgc3Ryb2tlPSIjMjQ3MEZGIiB4PSIwLjUiIHk9IjAuNSIgd2lkdGg9IjE3IiBoZWlnaHQ9IjE3IiByeD0iMiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LDkgTDExLDkiIGlkPSJMaW5lLTMiIHN0cm9rZT0iIzI0NzBGRiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=')`}" />`
        }
        let d = `<td style='border:1px solid rgba(233,233,233,1);border-collapse:collapse;padding-left:${l}px;vertical-align:middle;'><div style='display:inline-flex;align-items:center;overflow:hidden;float:left;padding-top: 12px;line-height: 1.6;'>${c}<span style='font-size:14px;font-weight:400;color:rgba(51,51,51,1);display:inline-block;line-height: 1.6;'>${zn(s)}</span></div>`;
        if (r) {
            let e = ""
                , t = ""
                , a = "";
            switch (r[0]) {
                case "-":
                    e = "#999",
                        t = "#e9ebef",
                        a = "#dadfe3";
                    break;
                case "+":
                    e = "#FF6600",
                        t = "rgba(255,102,0,0.1)",
                        a = "rgba(255,102,0,0.1)";
                    break;
                default:
                    e = "rgba(31,114,255,1)",
                        t = "rgba(31,114,255,0.1)",
                        a = "rgba(31,114,255,0.1)"
            }
            d = d.concat(`<span style='display:inline-block;font-size:12px;font-weight:400;color:${e};background:${t};border:1px solid ${a};padding:0 5px;float:right;margin-top: 5px;line-height: 1.6;'>${r}</span>`)
        }
        d = d.concat("\n    </td>\n  "),
            n = n.concat(d)
    }
    const l = e.slice(2, e.length).map((e => `<td style='border:1px solid rgba(233,233,233,1);border-collapse:collapse;box-sizing:content-box;font-size:14px;font-weight:400;color:rgba(51,51,51,1);vertical-align:middle;word-break:break-all;line-height: 1.6;'>${zn(e.replace(/`(.*?)`/g, ((e, t) => t ? `<span style='font-size:14px;font-weight:400;color:rgba(51,51,51,1);background:rgba(31,114,255,0.1);border-radius:2px;padding:0 4px;margin-left:4px;margin-right:4px;'>${t}</span>` : "")))}</td>`)).join("");
    return n = n.concat(l, "</tr>"),
        n
}
function Zn(e, t = {}) {
    const { codeBlockManager: a } = Object.getPrototypeOf(e).constructor;
    a.setReplacer("vtable", (function (e) {
        const t = "vtable-".concat(Math.floor(1e5 * Math.random()))
            , a = function (e, t) {
                if (!e)
                    return "";
                const a = e.split("\n");
                if (a.length < 3)
                    return "";
                for (; a[a.length - 1];)
                    a.pop();
                const o = a[0].split("|");
                let n = [30, 25, 45];
                if (o.length > 0 && 3 !== o.length) {
                    const e = 100 / o.length;
                    n = Array(o.length).fill(e)
                }
                const i = []
                    , l = [];
                "" === o[0] && o.shift(),
                    "" === o[o.length - 1] && o.pop(),
                    o.forEach(((e, t) => {
                        const a = n[t];
                        i[t] = a,
                            l[t] = e,
                            e.replace(/\{(.*?)\}/, ((e, o, n, s) => {
                                i[t] = parseFloat(o) || a,
                                    l[t] = s.slice(0, n)
                            }
                            ))
                    }
                    ));
                let s = "<thead style='font-size:14px;font-weight:500;color:rgba(51,51,51,1);box-sizing:content-box;'><tr style='box-sizing:content-box;'>";
                s = s.concat(l.map(((e, t) => `<th style='border:1px solid rgba(233,233,233,1);border-collapse:collapse;background:rgba(250,250,250,1);color:rgba(51,51,51,1);text-align:left;width:${i[t]}%;padding-top:5px;padding-bottom:5px;padding-left:10px;line-height: 1.6;box-sizing:content-box;'>${e}</th>`)).join("")),
                    s = s.concat`</tr></thead>`;
                const r = a.slice(2, a.length)
                    , c = [];
                for (let d = 0; d < r.length; d += 1) {
                    const e = r[d].split("|");
                    if (e.length) {
                        "" === e[e.length - 1] && e.pop();
                        let a = 0;
                        d < r.length - 1 && (a = r[d + 1].split("|")[0].length),
                            c.push(Wn(e, a, d, t))
                    }
                }
                return `<table class='v-table' style='border-collapse:collapse;box-sizing:content-box !important;width:100% !important;margin:0;table-layout:fixed;\nword-break:break-all;'>${s}<tbody>${c.join("")}</tbody></table>`
            }(e, t);
        return setTimeout((() => {
            const e = document.querySelector("#".concat(t));
            e && (e.innerHTML = a)
        }
        ), 0),
            `<div id="${t}"></div>`
    }
    ))
}
function Kn(e, t, a, o, n) {
    const i = document.querySelector(`#${t}`)
        , l = i.querySelector("code")
        , s = i.querySelectorAll(`.tab-${t}`);
    let r = null;
    const c = [];
    s.forEach((function (a) {
        a.id === `${t}-${e}` ? r = a : c.push(a)
    }
    )),
        r && (r.style.color = o,
            r.style.borderBottom = `2px solid ${a}`),
        c.forEach((function (e) {
            e.style.color = n,
                e.style.borderBottom = "none"
        }
        ));
    const d = document.querySelector(`#${t}-${e}`).querySelector(".innerHTML").innerHTML;
    l.innerHTML = d
}
function Yn(e, t, a) {
    const o = [];
    e.replace(/\(code(.*?)\)((.|\s)*?)\(\/code\)/gi, (function (e, t, a) {
        let n = null;
        t && ((t = (t = t.slice(1)).split(" ")).length > 1 ? (n = t[0],
            t = t[1]) : t = n = t[0]),
            o.push({
                text: n,
                lang: t,
                code: a,
                html: ""
            })
    }
    )),
        o.forEach((e => {
            let { lang: t, code: a } = e
                , o = "";
            for (; a.length && "\n" === a[0];)
                o += a[0],
                    a = a.slice(1);
            try {
                "http" === t && (t = "java"),
                    e.html = `${o}${t ? window.hljs.highlight(t, a).value : a}`
            } catch (n) {
                e.html = `${o}${a}`
            }
        }
        ));
    return `<div style='display:flex;color:rgba(0, 0, 0, 0.87);margin-bottom:16px;height: 26px;'>${o.map((function (e, o) {
        const n = `(${Kn.toString().replace(/\n/g, " ").replace(/"/g, "'")})('${e.lang}','${t}', '${a.border}', '${a.text}', '${a.dumbText}')`;
        return `<div style="padding-bottom:4px;\nmargin-right:32px;cursor:pointer;box-sizing:border-box;font-size:14px;font-weight:500;line-height:22px;color:${a.dumbText};" class="tab-${t}" id="${t}-${e.lang}"onclick="${n}" >${e.text}<div class="innerHTML" style="display:none">${e.html}</div></div>`
    }
    )).join("")}\n</div><pre style="background-color:rgb(35, 36, 31);color:rgb(248, 248, 242);border-radius:5px;padding:20px 0 24px 36px;margin:0;padding-top:0;word-break: break-all;\n"><code style="font-size:14px;font-weight:400;">${o.length > 0 ? o[0].html : ""}</code></pre>`
}
function Jn(e, t = {}) {
    const { codeBlockManager: a } = Object.getPrototypeOf(e).constructor;
    a.setReplacer("vcodeblock", (function (e) {
        const t = {
            border: "#3580FF",
            text: "#333333",
            dumbText: "#666666"
        }
            , a = `vcodeblock-${Number(Math.random().toString().substr(3, 8) + Date.now()).toString(36)}`
            , o = Yn(e, a, t);
        return setTimeout((function () {
            const e = document.querySelector(`#${a}`);
            if (e) {
                e.innerHTML = o;
                const n = e.querySelectorAll(`.tab-${a}`)[0];
                n && (n.style.color = t.text,
                    n.style.borderBottom = `2px solid ${t.border}`)
            }
        }
        ), 0),
            `<div id="${a}"></div>`
    }
    ))
}
window.hljs = oe;
const Qn = {
    class: "md-content"
}
    , Xn = g(a({
        __name: "Index",
        props: {
            content: {
                default: "暂无内容"
            }
        },
        emits: ["on-editor-load"],
        setup(e, { emit: t }) {
            const a = e
                , { content: r } = f(a)
                , c = o([])
                , d = o(0)
                , u = o(!1)
                , g = o()
                , v = () => {
                    new ie({
                        el: g.value,
                        initialValue: r.value,
                        plugins: [[le, {
                            hljs: oe
                        }], [Zn], [Jn]],
                        events: {
                            load: () => {
                                const e = g.value.querySelectorAll('img:not([class*="table-expand-img"])')
                                    , t = [];
                                (Array.from(e) || []).forEach(((e, a) => {
                                    e.setAttribute("data-cur-img-index", a),
                                        t.push(e.src)
                                }
                                )),
                                    c.value = t
                            }
                        }
                    })
                }
                ;
            i(r, ((e, t) => {
                e && setTimeout((() => {
                    v()
                }
                ), 0)
            }
            )),
                n((() => {
                    v()
                }
                ));
            const h = {
                mounted: (e, t) => {
                    e.onclick = e => {
                        const t = e.target;
                        "IMG" !== t.tagName || (Array.from(t.classList) || []).includes("table-expand-img") || (d.value = t.dataset.curImgIndex - 0,
                            u.value = !0,
                            document.querySelector("body").style.position = "fixed")
                    }
                }
            };
            function _() {
                var e;
                u.value = !1,
                    null == (e = document.querySelector("body")) || e.removeAttribute("style")
            }
            return (e, t) => {
                const a = m("el-image-viewer");
                return l(),
                    s("div", Qn, [ne(e.$slots, "default", {}, void 0, !0), $((l(),
                        s("div", {
                            ref_key: "viewerRef",
                            ref: g,
                            key: y(r),
                            class: "toastui-editor-contents"
                        })), [[h]]), u.value ? (l(),
                            L(a, {
                                key: 0,
                                teleported: !0,
                                "url-list": c.value,
                                "show-progress": "",
                                "initial-index": d.value,
                                "hide-on-click-modal": !0,
                                onClose: _
                            }, null, 8, ["url-list", "initial-index"])) : p("", !0)])
            }
        }
    }), [["__scopeId", "data-v-7c024434"]])
    , ei = e => (v("data-v-664dbf45"),
        e = e(),
        h(),
        e)
    , ti = {
        class: "assistant-robot"
    }
    , ai = {
        class: "message-user-container"
    }
    , oi = {
        class: "card-hd"
    }
    , ni = ["innerHTML"]
    , ii = ["onClick"]
    , li = {
        key: 0,
        class: "card-bd"
    }
    , si = {
        key: 0,
        class: "message-list"
    }
    , ri = ["onClick"]
    , ci = {
        key: 0,
        class: "robot-no-data"
    }
    , di = ["innerHTML"]
    , ui = ["innerHTML"]
    , pi = {
        key: 1,
        class: "card-footer"
    }
    , mi = {
        key: 0,
        class: "message-total-entry"
    }
    , gi = ["href"]
    , vi = ["href"]
    , hi = {
        key: 0,
        class: "feedback-container"
    }
    , fi = ei((() => d("p", {
        class: "feedback-title"
    }, "您的问题是否解决？", -1)))
    , yi = {
        class: "feedback-button"
    }
    , _i = ["onClick"]
    , bi = ["onClick"]
    , wi = {
        key: 1,
        class: "feedback-tips feedback-yes"
    }
    , Ii = {
        key: 2,
        class: "feedback-tips feedback-no"
    }
    , Ti = ["href"]
    , ki = ["href"]
    , Ei = ei((() => d("img", {
        class: "preview-item",
        src: "https://test-bj-ws.vivo.com.cn/Mg9E1F5e6C1y0RNE/ad/img/20220217/216d38e1d65c40db96c6514ca0e50ef8.jpg"
    }, null, -1)))
    , Ai = g(a({
        name: "AssistantRobot",
        setup(e, { expose: t }) {
            const { parent: a } = K() || {}
                , n = S()
                , g = N()
                , v = o(!1);
            o(null),
                o(0);
            const h = o()
                , f = w((() => n.getters["account/assistant/unreadNumber"]))
                , _ = w((() => n.getters["account/assistant/filter"]))
                , b = w((() => n.getters["account/assistant/robotList"]))
                , I = () => {
                    P((() => {
                        var e, t;
                        const a = window;
                        if (!a.requestAnimationFrame) {
                            let e;
                            a.requestAnimationFrame = function (t) {
                                return e = window.setTimeout(t, 20),
                                    e
                            }
                                ,
                                clearTimeout(e)
                        }
                        const o = null == (t = null == (e = h.value) ? void 0 : e.$el) ? void 0 : t.querySelector(".ep-scrollbar__wrap");
                        (null == o ? void 0 : o.scrollHeight) && (o.scrollTop = o.scrollHeight)
                    }
                    ))
                }
                , k = async (e = -1, t = {}) => {
                    const { questType: a = 1, title: o, type: i, pageIndex: l } = t;
                    await n.dispatch("account/assistant/getPageListByRank", {
                        questType: a,
                        index: e,
                        filter: Object.keys(t).length ? {
                            ...re(_.value),
                            pageIndex: l,
                            type: i
                        } : re(_.value),
                        title: o
                    }).then((() => {
                        if (e > -1)
                            return !1;
                        I()
                    }
                    ))
                }
                , C = se((function (e, t) {
                    Bt("mkt_faq_questionRefresh");
                    const { queryParams: { pageIndex: a, pageSize: o }, total: n, questType: i, title: l, type: s } = e || {}
                        , r = n <= a * o ? 1 : a + 1;
                    if (r === a)
                        return !1;
                    e.queryParams.pageIndex = r;
                    k(t, {
                        pageIndex: r,
                        questType: i,
                        title: l,
                        type: s
                    })
                }
                ), 1e3, {
                    trailing: !1
                })
                , R = async e => {
                    n.commit("account/assistant/SET_ROBOT_LIST", {
                        questType: 3,
                        detail: e
                    });
                    const { id: t } = e;
                    var o;
                    o = {
                        id: t
                    },
                        Qs.get(`${cn}/faqAssit/quest/read`, {
                            params: o,
                            noToastError: !0
                        }),
                        await n.dispatch("account/assistant/getListDetail", {
                            id: t,
                            questType: 2
                        }).then((() => {
                            var e;
                            null == (e = null == a ? void 0 : a.exposed) || e.scrollToBottom()
                        }
                        ))
                }
                , D = (e, t) => {
                    n.commit("account/assistant/SET_ROBOT_FEEDBACK_STATUS", {
                        index: t,
                        status: e
                    });
                    ({
                        1: Vn,
                        2: Gn
                    })[e]({
                        id: b.value[t].id
                    })
                }
                , O = e => {
                    const t = null == g ? void 0 : g.resolve({
                        path: e
                    });
                    return null == t ? void 0 : t.href
                }
                , x = e => `${jn.ADS_SITE}/help?id=${1e4 + ~~e}`;
            return i((() => f.value), ((e, t) => {
                if (e > 0) {
                    n.commit("account/assistant/SET_ROBOT_LIST", {
                        detail: {
                            title: "您有一条反馈已收到答复"
                        },
                        questType: 4
                    });
                    const e = window.setTimeout((() => {
                        clearTimeout(e),
                            I()
                    }
                    ), 30)
                } else
                    k()
            }
            ), {
                immediate: !0
            }),
                t({
                    scrollToBottom: I
                }),
                (e, t) => {
                    const a = m("mkt-icon-font")
                        , o = m("el-dialog")
                        , n = m("el-scrollbar");
                    return l(),
                        L(n, {
                            ref_key: "scrollbarRef",
                            ref: h
                        }, {
                            default: T((() => [d("div", ti, [(l(!0),
                                s(E, null, A(y(b), ((e, t) => {
                                    var o;
                                    return l(),
                                        s(E, null, [3 === e.questType ? (l(),
                                            s("div", {
                                                key: t,
                                                class: "message message-user"
                                            }, [d("div", ai, c(e.title), 1)])) : p("", !0), [1, 2, 4, 5].includes(e.questType) ? (l(),
                                                s("div", {
                                                    key: t,
                                                    class: ee(["message message-robot", {
                                                        rounded: 1 === e.questType,
                                                        "footer-line": [1, 4].includes(e.questType)
                                                    }])
                                                }, [d("div", oi, [d("div", {
                                                    class: ee(["card-title", {
                                                        "answer-title": 2 === e.questType || 5 === e.questType,
                                                        "message-tips-title": 4 === e.questType
                                                    }])
                                                }, [e.title && Array.isArray(e.title) ? (l(!0),
                                                    s(E, {
                                                        key: 0
                                                    }, A(e.title, ((e, t) => (l(),
                                                        s("p", {
                                                            key: t,
                                                            innerHTML: e
                                                        }, null, 8, ni)))), 128)) : (l(),
                                                            s(E, {
                                                                key: 1
                                                            }, [r(c(e.title ? e.title : "猜您想问"), 1)], 64))], 2), 1 === e.questType ? (l(),
                                                                s("div", {
                                                                    key: 0,
                                                                    class: "card-button",
                                                                    onClick: F((a => y(C)(e, t)), ["stop"])
                                                                }, [u(a, {
                                                                    type: "refresh"
                                                                }), r(" 换一批 ")], 8, ii)) : p("", !0)]), [1, 2, 5].includes(e.questType) ? (l(),
                                                                    s("div", li, [1 === e.questType ? (l(),
                                                                        s("ul", si, [(l(!0),
                                                                            s(E, null, A(e.list, ((e, t) => (l(),
                                                                                s("li", {
                                                                                    key: t,
                                                                                    onClick: t => R(e)
                                                                                }, c(e.title), 9, ri)))), 128)), (null == (o = e.list) ? void 0 : o.length) ? p("", !0) : (l(),
                                                                                    s("li", ci, "暂无更多数据哦~"))])) : p("", !0), 2 === e.questType ? (l(),
                                                                                        s(E, {
                                                                                            key: 1
                                                                                        }, [e.answer ? (l(),
                                                                                            s(E, {
                                                                                                key: 0
                                                                                            }, [e.isQuestionConfigAtMktAdmin ? (l(),
                                                                                                L(Xn, {
                                                                                                    key: e.answer,
                                                                                                    content: e.answer
                                                                                                }, null, 8, ["content"])) : (l(),
                                                                                                    s(E, {
                                                                                                        key: 1
                                                                                                    }, [Array.isArray(e.answer) ? (l(!0),
                                                                                                        s(E, {
                                                                                                            key: 0
                                                                                                        }, A(e.answer, ((e, t) => (l(),
                                                                                                            s("p", {
                                                                                                                key: t,
                                                                                                                innerHTML: e
                                                                                                            }, null, 8, di)))), 128)) : (l(),
                                                                                                                s(E, {
                                                                                                                    key: 1
                                                                                                                }, [r(c(e.answer), 1)], 64))], 64))], 64)) : (l(),
                                                                                                                    s("p", {
                                                                                                                        key: 1,
                                                                                                                        class: ee({
                                                                                                                            "robot-no-data": !e.answer
                                                                                                                        })
                                                                                                                    }, "'暂无更多数据哦~'", 2))], 64)) : p("", !0), 5 === e.questType ? (l(),
                                                                                                                        s(E, {
                                                                                                                            key: 2
                                                                                                                        }, [e.answer ? (l(),
                                                                                                                            s("p", {
                                                                                                                                key: 0,
                                                                                                                                innerHTML: e.answer
                                                                                                                            }, null, 8, ui)) : p("", !0)], 64)) : p("", !0)])) : p("", !0), [5].includes(e.questType) ? p("", !0) : (l(),
                                                                                                                                s("div", pi, [[1, 4].includes(e.questType) ? (l(),
                                                                                                                                    s("div", mi, [1 === e.questType ? (l(),
                                                                                                                                        s("a", {
                                                                                                                                            key: 0,
                                                                                                                                            href: x(e.id),
                                                                                                                                            target: "_blank"
                                                                                                                                        }, " 点击查看全部问题 → ", 8, gi)) : p("", !0), 4 === e.questType ? (l(),
                                                                                                                                            s("a", {
                                                                                                                                                key: 1,
                                                                                                                                                href: O("/account/feedback/list"),
                                                                                                                                                target: "_blank"
                                                                                                                                            }, " 点击查看答复详情 → ", 8, vi)) : p("", !0)])) : p("", !0), [2, 3].includes(e.questType) ? (l(),
                                                                                                                                                s(E, {
                                                                                                                                                    key: 1
                                                                                                                                                }, [e.status ? p("", !0) : (l(),
                                                                                                                                                    s("div", hi, [fi, d("div", yi, [d("button", {
                                                                                                                                                        class: "feedback-solved",
                                                                                                                                                        onClick: e => D(1, t)
                                                                                                                                                    }, [u(a, {
                                                                                                                                                        type: "feedback"
                                                                                                                                                    }), r(" 已解决 ")], 8, _i), d("button", {
                                                                                                                                                        class: "feedback-unsolved",
                                                                                                                                                        onClick: e => D(2, t)
                                                                                                                                                    }, [u(a, {
                                                                                                                                                        type: "feedback"
                                                                                                                                                    }), r(" 未解决 ")], 8, bi)])])), 1 === e.status ? (l(),
                                                                                                                                                        s("div", wi, " 感谢您的反馈！能帮到您是我的荣幸。 ")) : p("", !0), 2 === e.status ? (l(),
                                                                                                                                                            s("div", Ii, [r(" 抱歉未解决问题，您可使用 "), d("a", {
                                                                                                                                                                href: x(e.type),
                                                                                                                                                                target: "_blank"
                                                                                                                                                            }, "帮助中心", 8, Ti), r(" 或 "), d("a", {
                                                                                                                                                                href: O("/account/feedback/detail"),
                                                                                                                                                                target: "_blank"
                                                                                                                                                            }, "提交反馈", 8, ki)])) : p("", !0)], 64)) : p("", !0)]))], 2)) : p("", !0)], 64)
                                }
                                )), 256))]), u(o, {
                                    modelValue: v.value,
                                    "onUpdate:modelValue": t[0] || (t[0] = e => v.value = e),
                                    "append-to-body": !1,
                                    "lock-scroll": !1
                                }, {
                                    default: T((() => [Ei])),
                                    _: 1
                                }, 8, ["modelValue"])])),
                            _: 1
                        }, 512)
                }
        }
    }), [["__scopeId", "data-v-664dbf45"]])
    , Si = {
        key: 0,
        class: "quest-category"
    }
    , Ci = g(a({
        name: "QuestCategory",
        emits: ["click"],
        setup(e, { emit: t }) {
            const a = S()
                , n = o("")
                , i = w((() => a.getters["account/assistant/questType"]));
            H((() => {
                a.dispatch("account/assistant/getQuestTypeList")
            }
            ));
            const r = se((function () {
                const e = i.value.find((e => e.id === Number(n.value)));
                n.value = "",
                    t("click", e)
            }
            ), 1e3, {
                trailing: !1
            });
            return (e, t) => {
                const a = m("el-tab-pane")
                    , o = m("el-tabs");
                return y(i).length ? (l(),
                    s("div", Si, [u(o, {
                        modelValue: n.value,
                        "onUpdate:modelValue": t[0] || (t[0] = e => n.value = e),
                        onTabChange: y(r)
                    }, {
                        default: T((() => [(l(!0),
                            s(E, null, A(y(i), ((e, t) => (l(),
                                L(a, {
                                    key: t,
                                    class: "category-tag",
                                    label: e.name,
                                    name: `${e.id}`
                                }, null, 8, ["label", "name"])))), 128))])),
                        _: 1
                    }, 8, ["modelValue", "onTabChange"])])) : p("", !0)
            }
        }
    }), [["__scopeId", "data-v-4dbb17d6"]])
    , Li = e => (v("data-v-c58e599c"),
        e = e(),
        h(),
        e)
    , Ri = {
        class: "assistant-panel"
    }
    , Pi = Li((() => d("div", {
        class: "assistant-title"
    }, "问题助手", -1)))
    , Di = Li((() => d("div", {
        class: "assistant-robot-text"
    }, "hi~我是小V，请问有什么可以帮您的吗？", -1)))
    , Ni = {
        class: "assistant-bd"
    }
    , Oi = {
        class: "assistant-tools"
    }
    , xi = {
        class: "assistant-quick-wrap"
    }
    , Mi = {
        key: 0,
        class: "assistant-quick-lenovo"
    }
    , Ui = ["onClick"]
    , $i = ["innerHTML"]
    , Bi = {
        key: 1,
        class: "assistant-input"
    }
    , Vi = {
        key: 2,
        class: "assistant-quick-navigation"
    }
    , Gi = ["href"]
    , qi = ["href"]
    , Hi = ["href"]
    , ji = g(a({
        name: "AssistantPanel",
        emits: ["close"],
        setup(e, { expose: t, emit: a }) {
            const n = S()
                , i = N()
                , c = o(!0)
                , g = o("")
                , v = o();
            w((() => n.getters["global/userAdvAuth"]));
            const h = w((() => n.getters["global/accountInfo"]))
                , f = w((() => n.getters["account/assistant/filter"]))
                , _ = w((() => n.getters["account/assistant/lenovoList"]))
                , b = w((() => {
                    const e = null == i ? void 0 : i.resolve({
                        path: "/account/feedback/detail"
                    });
                    return null == e ? void 0 : e.href
                }
                ))
                , I = () => {
                    a("close")
                }
                , k = async ({ id: e, name: t }) => {
                    n.commit("account/assistant/SET_ROBOT_LIST", {
                        questType: 3,
                        detail: {
                            id: e,
                            title: t
                        }
                    }),
                        await n.dispatch("account/assistant/getPageListByRank", {
                            questType: 1,
                            filter: {
                                ...re(f.value),
                                type: e
                            },
                            title: `${t}相关问题`
                        }).then((() => {
                            C()
                        }
                        ))
                }
                , C = () => {
                    const e = window.setTimeout((() => {
                        var t;
                        clearTimeout(e),
                            null == (t = v.value) || t.scrollToBottom()
                    }
                    ), 100)
                }
                , L = e => `${jn.ADS_SITE}/${e}`
                , R = e => {
                    Bt(`mkt_faq_quickEntrance${e}`)
                }
                , P = () => {
                    n.commit("account/assistant/SET_ROBOT_LENOVO", {
                        list: [],
                        title: ""
                    })
                }
                , D = () => {
                    c.value = !c.value,
                        c.value || (g.value = "",
                            n.commit("account/assistant/SET_ROBOT_LENOVO", {
                                list: [],
                                title: ""
                            }))
                }
                , O = e => {
                    "" !== e.trim() ? n.dispatch("account/assistant/contentLenovo", {
                        questType: 5,
                        title: `${e}`,
                        input: e
                    }) : n.commit("account/assistant/SET_ROBOT_LENOVO", {
                        list: [],
                        title: ""
                    })
                }
                , x = se((async function (e = "") {
                    const t = e || g.value;
                    "" !== t.trim() && (n.commit("account/assistant/SET_ROBOT_LIST", {
                        questType: 3,
                        detail: {
                            title: t
                        }
                    }),
                        await n.dispatch("account/assistant/sendMessage", {
                            questType: 5,
                            content: t,
                            title: `${t}`,
                            userId: h.value.uuid
                        }).then((() => {
                            C(),
                                g.value = "",
                                n.commit("account/assistant/SET_ROBOT_LENOVO", {
                                    list: [],
                                    title: ""
                                })
                        }
                        )))
                }
                ), 300, {
                    trailing: !1
                });
            return t({
                scrollToBottom: C
            }),
                (e, t) => {
                    const a = m("el-input")
                        , o = m("el-button");
                    return l(),
                        s("div", Ri, [d("div", {
                            class: "assistant-hd"
                        }, [d("div", {
                            class: "assistant-topbar"
                        }, [Pi, d("div", {
                            class: "assistant-manager"
                        }, [d("div", {
                            class: "manager-item manager-close",
                            onClick: I
                        })])]), Di]), d("div", Ni, [u(Ai, {
                            ref_key: "robotRef",
                            ref: v
                        }, null, 512)]), d("div", Oi, [u(Ci, {
                            onClick: k
                        }), d("div", xi, [c.value && "" !== g.value.trim() && 0 !== y(_).list.length ? (l(),
                            s("div", Mi, [d("div", {
                                class: "lenove-close",
                                onClick: P
                            }, "X"), d("ul", null, [(l(!0),
                                s(E, null, A(y(_).list, (e => {
                                    return l(),
                                        s("li", {
                                            key: e,
                                            onClick: t => y(x)(e)
                                        }, [d("p", {
                                            innerHTML: (t = e,
                                                a = y(_).title,
                                                t.replace(new RegExp(`(${a})`, "g"), `<span style='color: #415fff;'>${a}</span>`))
                                        }, null, 8, $i)], 8, Ui);
                                    var t, a
                                }
                                )), 128))])])) : p("", !0), d("div", {
                                    class: "assistant-quick-icon"
                                }, [d("div", {
                                    class: "assistant-quick-icon-show",
                                    onClick: D
                                })]), c.value ? (l(),
                                    s("div", Bi, [u(a, {
                                        modelValue: g.value,
                                        "onUpdate:modelValue": t[0] || (t[0] = e => g.value = e),
                                        class: "assistant-input-content",
                                        placeholder: "请输入您要咨询的问题",
                                        maxlength: "200",
                                        onInput: O,
                                        onKeyup: t[1] || (t[1] = ce((e => y(x)()), ["enter"]))
                                    }, null, 8, ["modelValue"]), u(o, {
                                        type: "primary",
                                        class: "assistant-input-send",
                                        round: "",
                                        disabled: "" === g.value.trim(),
                                        onClick: t[2] || (t[2] = e => y(x)())
                                    }, {
                                        default: T((() => [r(" 发送 ")])),
                                        _: 1
                                    }, 8, ["disabled"])])) : (l(),
                                        s("div", Vi, [d("div", {
                                            class: "quick-navigation-item",
                                            onClick: t[3] || (t[3] = F((e => R(1)), ["stop"]))
                                        }, [d("a", {
                                            href: L("help?id=10001"),
                                            target: "_blank"
                                        }, "帮助中心", 8, Gi)]), d("div", {
                                            class: "quick-navigation-item",
                                            onClick: t[4] || (t[4] = F((e => R(2)), ["stop"]))
                                        }, [d("a", {
                                            href: y(b),
                                            target: "_blank"
                                        }, "提交反馈", 8, qi)]), d("div", {
                                            class: "quick-navigation-item",
                                            onClick: t[5] || (t[5] = F((e => R(3)), ["stop"]))
                                        }, [d("a", {
                                            href: L("help?id=315"),
                                            target: "_blank"
                                        }, "投放指南", 8, Hi)])]))])])])
                }
        }
    }), [["__scopeId", "data-v-c58e599c"]])
    , Fi = {
        class: "assistant-tool"
    }
    , zi = {
        key: 0,
        class: "unread"
    }
    , Wi = g(a({
        name: "AssistantTool",
        setup(e) {
            const t = S()
                , a = x()
                , n = o(!1)
                , r = o(!1)
                , u = w((() => t.getters["account/assistant/unreadNumber"]))
                , g = w((() => t.getters["account/feedback/feedbackConfig"]));
            H((() => {
                t.dispatch("account/feedback/getFeedbackConfig").then((() => {
                    v(null == a ? void 0 : a.path)
                }
                ))
            }
            ));
            const v = async e => {
                const { router: a = [] } = (null == g ? void 0 : g.value) || {}
                    , o = a.some((t => null == e ? void 0 : e.startsWith(t)));
                n.value = o,
                    o && await t.dispatch("account/assistant/getUnreadNumber")
            }
                , h = () => {
                    r.value = !0,
                        Bt("mkt_faq_windowRasing")
                }
                , f = () => {
                    r.value = !1,
                        t.dispatch("account/assistant/getUnreadNumber"),
                        t.commit("account/assistant/RESET_ROBOT_LIST")
                }
                ;
            return i((() => null == a ? void 0 : a.path), (e => {
                n.value = !1,
                    r.value = !1;
                const { router: t = [] } = (null == g ? void 0 : g.value) || {};
                if (0 === t.length)
                    return !1;
                v(e)
            }
            ), {
                immediate: !0
            }),
                (e, t) => {
                    const a = m("el-tooltip");
                    return l(),
                        s("div", Fi, [r.value ? (l(),
                            L(ji, {
                                key: 0,
                                onClose: f
                            })) : p("", !0), r.value ? p("", !0) : (l(),
                                L(a, {
                                    key: 1,
                                    "popper-class": "root-app__popper-assistant",
                                    placement: "left",
                                    effect: "light",
                                    disabled: !y(u) || r.value,
                                    content: `您有${y(u)}条反馈已解决`
                                }, {
                                    default: T((() => [d("div", {
                                        class: ee(["root-app__robot", {
                                            "root-app__robot-msg": y(u) > 0
                                        }]),
                                        onClick: h
                                    }, [y(u) > 0 ? (l(),
                                        s("div", zi, c(y(u) > 999 ? "999+" : y(u)), 1)) : p("", !0)], 2)])),
                                    _: 1
                                }, 8, ["disabled", "content"]))])
                }
        }
    }), [["__scopeId", "data-v-1b0536a9"]])
    , Zi = de.buildProps({
        modelValue: {
            type: Number,
            default: 0
        },
        id: {
            type: String,
            default: void 0
        },
        lowThreshold: {
            type: Number,
            default: 2
        },
        highThreshold: {
            type: Number,
            default: 4
        },
        max: {
            type: Number,
            default: 5
        },
        colors: {
            type: de.definePropType([Array, Object]),
            default: () => de.mutable(["", "", ""])
        },
        voidColor: {
            type: String,
            default: ""
        },
        disabledVoidColor: {
            type: String,
            default: ""
        },
        icons: {
            type: de.definePropType([Array, Object]),
            default: () => [ue, ue, ue]
        },
        voidIcon: {
            type: de.iconPropType,
            default: () => pe
        },
        disabledVoidIcon: {
            type: de.iconPropType,
            default: () => ue
        },
        disabled: {
            type: Boolean
        },
        allowHalf: {
            type: Boolean
        },
        showText: {
            type: Boolean
        },
        showScore: {
            type: Boolean
        },
        textColor: {
            type: String,
            default: ""
        },
        texts: {
            type: de.definePropType(Array),
            default: () => de.mutable(["Extremely bad", "Disappointed", "Fair", "Satisfied", "Surprise"])
        },
        scoreTemplate: {
            type: String,
            default: "{value}"
        },
        size: {
            type: String,
            validator: de.isValidComponentSize
        },
        label: {
            type: String,
            default: void 0
        }
    })
    , Ki = ["id", "aria-label", "aria-labelledby", "aria-valuenow", "aria-valuetext", "aria-valuemax"]
    , Yi = ["onMousemove", "onClick"]
    , Ji = g(a({
        __name: "MktRate",
        props: Zi,
        emits: {
            [me]: e => de.isNumber(e),
            [ge]: e => de.isNumber(e),
            text: e => de.isBoolean(e)
        },
        setup(e, { expose: t, emit: a }) {
            const n = e;
            function r(e, t) {
                const a = e => de.isObject(e)
                    , o = Object.keys(t).map((e => +e)).filter((o => {
                        const n = t[o];
                        return !!a(n) && n.excluded ? e < o : e <= o
                    }
                    )).sort(((e, t) => e - t))
                    , n = t[o[0]];
                return a(n) && n.value || n
            }
            const d = ve(be, void 0)
                , g = ve(we, void 0)
                , v = he()
                , h = fe("rate")
                , { inputId: f, isLabeledByFormItem: _ } = ye(n, {
                    formItemContext: g
                })
                , b = o(n.modelValue)
                , I = o(-1)
                , k = o(!0)
                , S = o(n.textColor)
                , C = w((() => [h.b(), h.m(v.value)]))
                , R = w((() => n.disabled || (null == d ? void 0 : d.disabled)))
                , P = w((() => h.cssVarBlock({
                    "void-color": n.voidColor,
                    "disabled-void-color": n.disabledVoidColor,
                    "fill-color": x.value
                })))
                , D = w((() => {
                    let e = "";
                    return n.showScore ? e = n.scoreTemplate.replace(/\{\s*value\s*\}/, R.value ? `${n.modelValue}` : `${b.value}`) : n.showText && (e = n.texts[Math.ceil(b.value) - 1]),
                        e
                }
                ))
                , N = w((() => 100 * n.modelValue - 100 * Math.floor(n.modelValue)))
                , O = w((() => de.isArray(n.colors) ? {
                    [n.lowThreshold]: n.colors[0],
                    [n.highThreshold]: {
                        value: n.colors[1],
                        excluded: !0
                    },
                    [n.max]: n.colors[2]
                } : n.colors))
                , x = w((() => {
                    const e = r(b.value, O.value);
                    return de.isObject(e) ? "" : e
                }
                ))
                , M = w((() => {
                    let e = "";
                    return R.value ? e = `${N.value}%` : n.allowHalf && (e = "50%"),
                    {
                        color: x.value,
                        width: e
                    }
                }
                ))
                , U = w((() => {
                    let e = de.isArray(n.icons) ? [...n.icons] : {
                        ...n.icons
                    };
                    return e = _e(e),
                        de.isArray(e) ? {
                            [n.lowThreshold]: e[0],
                            [n.highThreshold]: {
                                value: e[1],
                                excluded: !0
                            },
                            [n.max]: e[2]
                        } : e
                }
                ))
                , B = w((() => r(n.modelValue, U.value)))
                , G = w((() => R.value ? de.isString(n.disabledVoidIcon) ? n.disabledVoidIcon : _e(n.disabledVoidIcon) : de.isString(n.voidIcon) ? n.voidIcon : _e(n.voidIcon)))
                , q = w((() => r(b.value, U.value)));
            function H(e) {
                const t = R.value && N.value > 0 && e - 1 < n.modelValue && e > n.modelValue
                    , a = n.allowHalf && k.value && e - .5 <= b.value && e > b.value;
                return t || a
            }
            function j(e) {
                if (R.value)
                    return;
                let t = b.value;
                const o = e.code;
                return o === Ie.up || o === Ie.right ? (n.allowHalf ? t += .5 : t += 1,
                    e.stopPropagation(),
                    e.preventDefault()) : o !== Ie.left && o !== Ie.down || (n.allowHalf ? t -= .5 : t -= 1,
                        e.stopPropagation(),
                        e.preventDefault()),
                    t = t < 0 ? 0 : t,
                    t = t > n.max ? n.max : t,
                    a(ge, t),
                    a("change", t),
                    t
            }
            function F(e, t) {
                if (!R.value) {
                    if (n.allowHalf) {
                        let a = t.target;
                        de.hasClass(a, h.e("item")) && (a = a.querySelector(`.${h.e("icon")}`)),
                            (0 === a.clientWidth || de.hasClass(a, h.e("decimal"))) && (a = a.parentNode),
                            k.value = 2 * t.offsetX <= a.clientWidth,
                            b.value = k.value ? e - .5 : e
                    } else
                        b.value = e;
                    I.value = e
                }
            }
            function z() {
                R.value || (n.allowHalf && (k.value = n.modelValue !== Math.floor(n.modelValue)),
                    b.value = n.modelValue,
                    I.value = -1)
            }
            return i((() => n.modelValue), (e => {
                b.value = e,
                    k.value = n.modelValue !== Math.floor(n.modelValue)
            }
            )),
                i((() => D.value), ((e, t) => {
                    a("text", !!e)
                }
                )),
                n.modelValue || a(ge, 0),
                t({
                    setCurrentValue: F,
                    resetCurrentValue: z
                }),
                (e, t) => {
                    var o;
                    const i = m("el-icon");
                    return l(),
                        s("div", {
                            id: y(f),
                            class: ee([y(C), y(h).is("disabled", y(R))]),
                            role: "slider",
                            "aria-label": y(_) ? void 0 : e.label || "rating",
                            "aria-labelledby": y(_) ? null == (o = y(g)) ? void 0 : o.labelId : void 0,
                            "aria-valuenow": b.value,
                            "aria-valuetext": y(D) || void 0,
                            "aria-valuemin": "0",
                            "aria-valuemax": e.max,
                            tabindex: "0",
                            style: V(y(P)),
                            onKeydown: j
                        }, [(l(!0),
                            s(E, null, A(e.max, ((e, t) => (l(),
                                s("span", {
                                    key: t,
                                    class: ee(y(h).e("item")),
                                    onMousemove: t => F(e, t),
                                    onMouseleave: z,
                                    onClick: t => {
                                        return o = e,
                                            void (R.value || (n.allowHalf && k.value ? (a(ge, b.value),
                                                n.modelValue !== b.value && a("change", b.value)) : (a(ge, o),
                                                    n.modelValue !== o && a("change", o))));
                                        var o
                                    }
                                }, [u(i, {
                                    class: ee([y(h).e("icon"), {
                                        hover: I.value === e
                                    }, y(h).is("active", e <= b.value)])
                                }, {
                                    default: T((() => [H(e) ? p("", !0) : (l(),
                                        s(E, {
                                            key: 0
                                        }, [$((l(),
                                            L(W(y(q)), null, null, 512)), [[Q, e <= b.value]]), $((l(),
                                                L(W(y(G)), null, null, 512)), [[Q, !(e <= b.value)]])], 64)), H(e) ? (l(),
                                                    L(i, {
                                                        key: 1,
                                                        style: V(y(M)),
                                                        class: ee([y(h).e("icon"), y(h).e("decimal")])
                                                    }, {
                                                        default: T((() => [(l(),
                                                            L(W(y(B))))])),
                                                        _: 1
                                                    }, 8, ["style", "class"])) : p("", !0)])),
                                    _: 2
                                }, 1032, ["class"])], 42, Yi)))), 128)), e.showText || e.showScore ? (l(),
                                    s("span", {
                                        key: 0,
                                        class: ee(y(h).e("text")),
                                        style: V({
                                            color: S.value
                                        })
                                    }, c(y(D)), 7)) : p("", !0)], 46, Ki)
                }
        }
    }), [["__scopeId", "data-v-78b8ca61"]])
    , Qi = {
        class: "satisfaction-rating-panel"
    }
    , Xi = {
        class: "rating-title"
    }
    , el = {
        class: "rating-score"
    }
    , tl = (e => (v("data-v-7b5abed6"),
        e = e(),
        h(),
        e))((() => d("p", {
            class: "rating-suggest-desc"
        }, " 您希望在投放流程中添加、完善或简化哪些功能，能有效帮助您更好地进行广告投放？ ", -1)))
    , al = {
        class: "rating-button-groups"
    }
    , ol = g(a({
        name: "SatisfactionRating",
        emits: ["close"],
        setup(e, { emit: t }) {
            const a = S()
                , n = o()
                , i = o({
                    score: 0,
                    comment: ""
                })
                , g = o(!0)
                , v = o(!1)
                , h = o(!1)
                , f = Te({
                    comment: [{
                        max: 300,
                        message: "建议内容不能超过300字",
                        trigger: ["change", "blur"]
                    }]
                })
                , _ = w((() => a.getters["global/adsSatisfactionData"]))
                , b = () => {
                    Qs.post(`${Gt}/advertise-satisfaction/nextTime`).then((() => {
                        k(30)
                    }
                    ))
                }
                , I = se((function () {
                    var e;
                    null == (e = n.value) || e.validate((e => {
                        if (!e)
                            return !1;
                        if (i.value.score < 1)
                            return g.value = !0,
                                v.value = !0,
                                C.warning("请打个分呗~"),
                                !1;
                        if (h.value)
                            return !1;
                        h.value = !0;
                        const { adType: t, mediaType: a, groupId: o, chargeType: n, advertisementId: l, placeType: s } = _.value || {};
                        var r;
                        (r = {
                            ...i.value,
                            adType: t,
                            mediaType: a,
                            groupId: o,
                            chargeType: n,
                            advertisementId: l,
                            placeType: s
                        },
                            Qs.post(`${Gt}/advertise-satisfaction/report`, r)).then((() => {
                                C.success("操作成功！"),
                                    k(90)
                            }
                            )).finally((() => {
                                h.value = !1
                            }
                            ))
                    }
                    ))
                }
                ), 3e3, {
                    trailing: !1
                })
                , k = (e = 30) => {
                    localStorage.setItem("satisfaction_rating", String(+new Date + 24 * e * 60 * 60 * 1e3)),
                        t("close")
                }
                , E = e => {
                    g.value = !e
                }
                ;
            return (e, t) => {
                const a = m("el-form-item")
                    , o = m("el-input")
                    , w = m("el-button")
                    , k = m("el-form");
                return l(),
                    s("div", Qi, [u(k, {
                        ref_key: "formRef",
                        ref: n,
                        model: i.value,
                        rules: f
                    }, {
                        default: T((() => [d("h2", Xi, " 您对本次广告创建【" + c(y(Rt)(y(_).advertisementName, 38)) + "】的满意度如何？ ", 1), u(a, {
                            prop: "score"
                        }, {
                            default: T((() => [d("div", el, [u(Ji, {
                                modelValue: i.value.score,
                                "onUpdate:modelValue": t[0] || (t[0] = e => i.value.score = e),
                                class: "rating-score-star",
                                texts: ["很不满意", "不满意", "仍需改善", "满意", "非常满意"],
                                "show-text": "",
                                "text-color": "#415FFF",
                                onText: E
                            }, null, 8, ["modelValue"]), g.value ? (l(),
                                s("p", {
                                    key: 0,
                                    class: ee(["rating-rate-tip", {
                                        "rating-rate-tip-warning": v.value
                                    }])
                                }, " 请打个分呗~ ", 2)) : p("", !0)])])),
                            _: 1
                        }), tl, u(a, {
                            prop: "comment"
                        }, {
                            default: T((() => [u(o, {
                                modelValue: i.value.comment,
                                "onUpdate:modelValue": t[1] || (t[1] = e => i.value.comment = e),
                                type: "textarea",
                                placeholder: "您的建议将用于营销平台的迭代方向，请提出您宝贵的真实意见，感谢！",
                                maxlength: "300",
                                "show-word-limit": "",
                                autosize: {
                                    minRows: 6,
                                    maxRows: 12
                                },
                                resize: "none"
                            }, null, 8, ["modelValue"])])),
                            _: 1
                        }), d("div", al, [u(w, {
                            type: "primary",
                            text: "",
                            class: "btn-next",
                            onClick: b
                        }, {
                            default: T((() => [r("下次再评价")])),
                            _: 1
                        }), u(w, {
                            type: "primary",
                            disabled: h.value,
                            size: "small",
                            onClick: y(I)
                        }, {
                            default: T((() => [r(" 确认提交 ")])),
                            _: 1
                        }, 8, ["disabled", "onClick"])])])),
                        _: 1
                    }, 8, ["model", "rules"])])
            }
        }
    }), [["__scopeId", "data-v-7b5abed6"]])
    , nl = {
        class: "satisfaction-rating"
    }
    , il = (e => (v("data-v-07d70b61"),
        e = e(),
        h(),
        e))((() => d("p", {
            class: "rating-tip"
        }, "小V察觉到您好像新建完广告，想邀请您给我们评个分~", -1)))
    , ll = g(a({
        name: "SatisfactionRatingEntry",
        setup(e) {
            const t = S()
                , a = o(!1)
                , i = o(!1)
                , c = w((() => t.getters["global/showSatisfactionRating"]));
            n((() => {
                v()
            }
            ));
            const g = () => {
                i.value = !1,
                    t.commit("global/SET_SATISFACTION_RATING", !1)
            }
                , v = () => {
                    P((() => {
                        const e = window.setTimeout((() => {
                            a.value = !0,
                                clearTimeout(e)
                        }
                        ), 1500)
                    }
                    ))
                }
                , h = () => {
                    i.value = !0,
                        a.value = !1
                }
                ;
            return (e, t) => {
                const o = m("el-button")
                    , n = m("el-popover");
                return l(),
                    s("div", nl, [i.value ? (l(),
                        L(ol, {
                            key: 0,
                            onClose: g
                        })) : p("", !0), u(n, {
                            ref: "satisfactionRating",
                            visible: a.value,
                            "onUpdate:visible": t[0] || (t[0] = e => a.value = e),
                            placement: "left",
                            width: "240",
                            trigger: "manual"
                        }, {
                            reference: T((() => [d("div", {
                                class: ee(["root-app__robot", {
                                    "root-app__robot-msg": y(c)
                                }])
                            }, null, 2)])),
                            default: T((() => [il, u(o, {
                                type: "primary",
                                size: "small",
                                onClick: h
                            }, {
                                default: T((() => [r("去打分")])),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["visible"])])
            }
        }
    }), [["__scopeId", "data-v-07d70b61"]])
    , sl = a({
        name: "MessageEntry",
        setup(e) {
            const { getters: t } = S()
                , a = w((() => t["global/showSatisfactionRating"]))
                , o = w((() => t["account/assistant/unreadNumber"]))
                , n = w((() => {
                    var e;
                    return (null == (e = [{
                        component: Wi,
                        auth: o.value > 0
                    }, {
                        component: ll,
                        auth: a.value
                    }].find((e => e.auth))) ? void 0 : e.component) || Wi
                }
                ));
            return (e, t) => (l(),
                s("div", {
                    class: "message-entry",
                    onClick: t[0] || (t[0] = F((() => { }
                    ), ["stop"]))
                }, [(l(),
                    L(W(y(n))))]))
        }
    })
    , rl = a({
        name: "NotificationEntry",
        setup(e) {
            const t = S()
                , a = N()
                , o = x()
                , r = ["/home", "/promotion/plan", "/promotion/group", "/promotion/advertisement", "/promotion/keyword", "/ads/add", "/ads/edit", "/eff/batch-add"]
                , c = w((() => t.getters["account/qualification/certificationInfo"]));
            B((() => {
                var e;
                try {
                    null == (e = ke) || e.closeAll()
                } catch (t) { }
            }
            )),
                n((() => {
                    document.addEventListener("visibilitychange", (async () => {
                        var e;
                        "visible" === document.visibilityState && (null == (e = ke) || e.closeAll(),
                            await d(),
                            await u())
                    }
                    ))
                }
                ));
            const d = async () => {
                const e = o.path;
                r.some((t => e.startsWith(t))) && await t.dispatch("account/qualification/queryCertification").catch((() => { }
                ))
            }
                , u = async () => {
                    const e = o.path;
                    ["/newhome"].some((t => e.startsWith(t)))
                }
                , p = async () => {
                    await ae.confirm("放弃认证需重新发起对公认证流程，确认放弃？", "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning"
                    }).then((async () => {
                        await Ln().then((async () => {
                            var e;
                            null == (e = ke) || e.closeAll(),
                                await t.dispatch("account/qualification/queryCertification").catch((() => { }
                                ))
                        }
                        ))
                    }
                    )).catch((() => { }
                    ))
                }
                ;
            return i((() => o.path), (async e => {
                var t;
                null == (t = ke) || t.closeAll(),
                    await d(),
                    await u()
            }
            ), {
                immediate: !0
            }),
                i((() => null == c ? void 0 : c.value), ((e, t) => {
                    const n = o.path
                        , { certificationExpirationDate: i, status: l } = e || {};
                    ([2, 4, 5].includes(+l) || 3 == +l && i && i < +new Date) && r.some((e => n.startsWith(e))) && (() => {
                        const { status: e } = (null == c ? void 0 : c.value) || {};
                        ke({
                            type: "warning",
                            dangerouslyUseHTMLString: !0,
                            message: Ee("div", {}, [Ee("p", {}, {
                                2: "系统已向您的对公账户打款，请尽快查看您的对公账户收款记录，并点击下方“验证打款”完成对公认证",
                                3: "您的行业资质对公认证已超过有效期，请重新认证",
                                4: "由于您超过72小时未进行验证打款，本次对公认证已过期，请重新发起",
                                5: "对公认证系统打款失败，请检查您所提交的对公账户信息是否正确，并重新提交认证"
                            }[e]), Ee("p", {
                                style: "margin-top: 10px;font-size: 14px; line-height: 20px; text-align: right"
                            }, [[3, 4, 5].includes(e) ? Ee("span", {
                                class: "root-app__notification-quit",
                                style: "color: #8c8c8c; cursor: pointer;",
                                onClick: () => {
                                    p()
                                }
                            }, "放弃认证") : null, Ee("span", {
                                class: "root-app__notification-link",
                                style: "color: #415fff; cursor: pointer;",
                                onClick: () => {
                                    const t = a.resolve({
                                        path: "/account/qualification",
                                        query: {
                                            status: e
                                        }
                                    });
                                    window.open(t.href, "_blank")
                                }
                            }, 2 === e ? "验证打款" : "重新认证")])]),
                            duration: 0,
                            offset: 50,
                            customClass: "root-app__notification-msg"
                        })
                    }
                    )()
                }
                ), {
                    deep: !0,
                    immediate: !0
                }),
                (e, t) => (l(),
                    s("div"))
        }
    })
    , cl = {
        class: "no-pass-list"
    }
    , dl = {
        class: "list-header"
    }
    , ul = {
        class: "header-info"
    }
    , pl = {
        class: "creative-info"
    }
    , ml = {
        key: 0,
        class: "go-modify"
    }
    , gl = ["innerHTML"]
    , vl = g(a({
        name: "NoPassList",
        setup(e) {
            const t = S()
                , a = N()
                , i = x()
                , g = o("")
                , v = o([])
                , h = o(null)
                , f = w((() => t.getters["global/noPassReasonInfo"]));
            n((async () => {
                var e, t, a, o, n, i, l;
                let s = {};
                if (f.value.isShowToModify) {
                    const e = await (e => Qs.get(`${Gt}/adudit/getAuditRecord`, {
                        params: e
                    }))({
                        auditRecordId: null == (t = f.value) ? void 0 : t.creativeInfo.auditRecordId,
                        auditRecordDbType: null == (a = f.value) ? void 0 : a.creativeInfo.auditRecordDbType
                    });
                    s = e || []
                } else
                    s = await (r = {
                        creativeId: null == (e = f.value) ? void 0 : e.creativeInfo.creativeId
                    },
                        Qs.get(`${Gt}/adudit/getCreativeLastestRecord`, {
                            params: r
                        })),
                        g.value = s.adName || "";
                var r;
                v.value = (null == s ? void 0 : s.elementRecords) || [],
                    g.value = (null == s ? void 0 : s.adName) ? s.adName : "",
                    h.value = (null == (n = null == (o = f.value) ? void 0 : o.creativeInfo) ? void 0 : n.creativeId) || (null == (l = null == (i = f.value) ? void 0 : i.creativeInfo) ? void 0 : l.advertisementId)
            }
            ));
            const _ = () => {
                t.commit("global/SET_NO_PASS", {
                    isShow: !1,
                    creativeInfo: {}
                })
            }
                ;
            return (e, t) => {
                const o = m("el-icon")
                    , n = m("el-button")
                    , b = m("el-table-column")
                    , w = m("el-table");
                return l(),
                    s("div", {
                        class: "no-pass-list-wrap",
                        onClick: _
                    }, [d("div", {
                        class: "no-pass-list",
                        onClick: t[1] || (t[1] = e => e.stopPropagation())
                    }, [d("div", cl, [d("div", dl, [d("div", ul, [d("div", {
                        class: "left-style",
                        onClick: _
                    }, [u(o, null, {
                        default: T((() => [u(y(Ae))])),
                        _: 1
                    })]), d("ul", pl, [d("li", null, "创意ID: " + c(h.value), 1), d("li", null, "所属广告: " + c(g.value), 1)])]), y(f).isShowToModify ? (l(),
                        s("div", ml, [u(n, {
                            type: "primary",
                            text: "",
                            size: "small",
                            onClick: t[0] || (t[0] = e => (() => {
                                const e = {};
                                if (["creativeId", "advertisementId"].forEach((t => {
                                    f.value.creativeInfo[t] && (e[t] = f.value.creativeInfo[t]);
                                    const { query: a } = i || {};
                                    if (e[t] && a[t] && e[t] === Number(a[t]))
                                        return location.reload(),
                                            !1
                                }
                                )),
                                    Object.keys(e).length > 0) {
                                    const t = {
                                        path: "/promotion/advertisement/advertisement",
                                        query: {
                                            check: !0,
                                            ...e
                                        }
                                    };
                                    a.push(t)
                                }
                            }
                            )())
                        }, {
                            default: T((() => [r("去修改 >")])),
                            _: 1
                        })])) : p("", !0)]), u(w, {
                            class: "element-table",
                            data: v.value,
                            border: "",
                            "header-cell-style": {
                                background: "#f5f5f5"
                            }
                        }, {
                            default: T((() => [u(b, {
                                label: "元素",
                                align: "left",
                                width: "100"
                            }, {
                                default: T((e => [r(c(y(st)[null == e ? void 0 : e.row.elementType]), 1)])),
                                _: 1
                            }), u(b, {
                                label: "审核结果",
                                align: "left"
                            }, {
                                default: T((e => [d("div", {
                                    class: "wang-editor-viewer",
                                    innerHTML: y(Va)(null == e ? void 0 : e.row.result)
                                }, null, 8, gl)])),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["data"])])])])
            }
        }
    }), [["__scopeId", "data-v-e5d631b9"]])
    , hl = Hn.map((e => {
        const t = ["build:dev", "build:test", "build:test2"].includes("build:prod")
            , a = "1" === localStorage.getItem(e.loadLocal);
        e.devLoading;
        const o = t && a ? e.devEntry : e.buildEntry;
        return {
            ...e,
            entry: o,
            container: `#${e.flag}`
        }
    }
    ));
class fl {
    constructor() {
        t(this, "db"),
            t(this, "store"),
            this.db = null,
            this.store = null
    }
    async init() {
        await this.getIndexDBTableObj("mkt_crash", "crash_info")
    }
    getItem() {
        return new Promise(((e, t) => {
            const a = this.store.get("crash");
            a.onsuccess = t => {
                e(t.target.result)
            }
                ,
                a.onerror = e => {
                    t(new Error("getItem 异常"))
                }
        }
        ))
    }
    setItem(e) {
        return new Promise(((t, a) => {
            const o = this.store.add({
                id: "crash",
                ...e
            });
            o.onerror = e => {
                a(new Error("setItem 异常"))
            }
                ,
                o.onsuccess = e => {
                    t(e.target.result)
                }
        }
        ))
    }
    deleteItem() {
        return new Promise(((e, t) => {
            const a = this.store.delete("crash");
            a.onerror = e => {
                t(new Error("deleteItem 异常"))
            }
                ,
                a.onsuccess = t => {
                    e("ok")
                }
        }
        ))
    }
    getIndexDBTableObj(e, t) {
        return new Promise(((a, o) => {
            let n, i;
            const l = indexedDB.open(e, 2);
            l.onerror = t => {
                o(new Error(`Failed to open ${e}`))
            }
                ,
                l.onupgradeneeded = e => {
                    n = e.target.result,
                        this.db = n,
                        n.objectStoreNames.contains(t) || n.createObjectStore(t, {
                            keyPath: "id"
                        })
                }
                ,
                l.onsuccess = async e => {
                    n = e.target.result,
                        this.db = n;
                    const o = n.transaction(t, "readwrite");
                    i = o.objectStore(t),
                        o.oncomplete = function (e) { }
                        ,
                        this.store = i,
                        a({
                            db: n,
                            store: i
                        })
                }
        }
        ))
    }
}
class yl {
    constructor() {
        t(this, "worker"),
            t(this, "heartbeatInterval"),
            t(this, "apiUrl"),
            this.worker = null,
            this.heartbeatInterval = null,
            this.init(),
            this.apiUrl = function () {
                var e;
                const t = {
                    test: "https://test-ad.vivo.com.cn/bpapi/buried/point/data",
                    pre: "https://buried-point-report-pre.vivo.com.cn/buried/point/data",
                    prod: "https://buried-point-report.vivo.com.cn/buried/point/data"
                }
                    , a = null == (e = window.location.host) ? void 0 : e.includes("pre-ad.vivo.com.cn");
                let o = "test";
                o = a ? "pre" : "prod";
                return t[o]
            }()
    }
    async init() {
        let e = new fl;
        await e.init();
        const t = await e.getItem();
        if (e = null,
            t) {
            Bt("mkt_web_crash_freeze_exec_slow", {
                message: "网页崩溃",
                ...t,
                page_url: _l()
            });
            let e = new fl;
            await e.init(),
                e.deleteItem(),
                e = null
        }
        "visible" === document.visibilityState && this.startWorker(),
            document.addEventListener("visibilitychange", this.handleVisibilityChange.bind(this))
    }
    handleVisibilityChange() {
        "visible" === document.visibilityState ? this.startWorker() : this.stopWorker()
    }
    startWorker() {
        "visible" === document.visibilityState && (this.worker || (this.worker = new Worker(URL.createObjectURL(new Blob(["\nlet lastHeartbeat = null;\nlet monitorInterval = null;\nlet lastParams = null\nlet apiUrl = ''\nlet workerDetectRecord = [] // worker 内部检测心跳记录\n\n/**\n * @description 崩溃信息管理\n */\nclass CrashStore {\n    // db: any;\n    // store: any;\n    constructor() {\n        this.db = null;\n        this.store = null;\n    }\n\n    async init() {\n        // 初始化 mkt_crash 数据库  crash_info 表\n        const req = await this.getIndexDBTableObj('mkt_crash', 'crash_info');\n    }\n\n    getItem() {\n        return new Promise((resolve, reject) => {\n            const req = this.store.get('crash'); // 查表数据\n            const startT = +new Date();\n            req.onsuccess = e => {\n                const endT = +new Date();\n                // console.log('==> getItem ok', e, e.target.result, (endT - startT) / 1000, '秒');\n                resolve(e.target.result);\n            };\n            req.onerror = e => {\n                // console.log('==> getItem 异常', e, e.target.error);\n                reject(new Error('getItem 异常'));\n            };\n        });\n    }\n\n    setItem(data) {\n        return new Promise((resolve, reject) => {\n            const startT = +new Date();\n            const req = this.store.add({\n                id: 'crash',\n                ...data\n            });\n            req.onerror = e => {\n                // console.log('add indexDb Error', e.target.error);\n                reject(new Error('setItem 异常'));\n            };\n            req.onsuccess = e => {\n                const endT = +new Date();\n                // console.log('==> setItem ok', e, e.target.result, (endT - startT) / 1000, '秒');\n                resolve(e.target.result);\n            };\n        });\n    }\n\n    deleteItem() {\n        return new Promise((resolve, reject) => {\n            const startT = +new Date();\n            const req = this.store.delete('crash');\n            req.onerror = e => {\n                // console.log('delete indexDb Error', e.target.error);\n                reject(new Error('deleteItem 异常'));\n            };\n            req.onsuccess = e => {\n                const endT = +new Date();\n                // console.log('==> deleteItem ok', (endT - startT) / 1000, '秒');\n                resolve('ok');\n            };\n        });\n    }\n\n    getIndexDBTableObj(dbName, tableName) {\n        return new Promise((resolve, reject) => {\n            let db, store;\n            // 打开一个 indexDB 数据库连接，数据库名称 dbName\n            const request = indexedDB.open(dbName, 2);\n            request.onerror = event => {\n                reject(new Error('Failed to open' + dbName));\n                // console.log('==> Failed to open slow_or_crash');\n            };\n            // 当试图打开一个尚未被创建的数据库，或者试图连接一个数据库还没被创立的版本时，\n            request.onupgradeneeded = (event) => {\n                db = event.target.result;\n                this.db = db\n                if (!db.objectStoreNames.contains(tableName)) {\n                    // 新增一张叫做 crash_info 的表格，主键是 id。\n                    db.createObjectStore(tableName, { keyPath: 'id' });\n                }\n            };\n            // 数据库打开/连接成功\n            request.onsuccess = async (event) => {\n                db = event.target.result; // 类型为 IDBDatabase\n                this.db = db\n                const transaction = db.transaction(tableName, 'readwrite'); // 事务\n                store = transaction.objectStore(tableName); // 对应的表\n                transaction.oncomplete = (event) => {\n                    // console.log('worker ===> 当前事务已完成，所有数据已提交');\n                    self.postMessage({ type: 'freezeOrCrash' });\n                    self.close(); // 关闭 worker\n                };\n                this.store = store\n                resolve({ db, store });\n            };\n        });\n    }\n}\n\n\n\nself.addEventListener('message', event => {\n    if (event.data.type === 'heartbeat') {\n        lastHeartbeat = event.data.timestamp;\n        lastParams = event.data.params\n        if (!apiUrl) {\n            apiUrl = event.data.apiUrl\n        }\n    }\n});\n\n// 检查 worker 检测中途是否发生了停顿，导致心跳间隔大，产生误报\nfunction checkWorkerHasPause(lb) {\n    // 如果只有 1 次检测记录，1s 就检测出卡顿崩溃了，异常场景\n    if (workerDetectRecord.length < 2) {\n        return true\n    }\n    // 如果 worker 内部数组第一位就 >= 4000, 就是异常数据\n    if ((workerDetectRecord[0] - lb) >= 4000) {\n        return true\n    }\n    // 检查 workerDetectRecord (最近 5 次检测的时间戳), 是否包含间隔 > 2s 的情况，正常是 1s\n    // [1760597834369,1760597835354,1760597836368,1760597837359,1760597838364]\n    const hasPause = workerDetectRecord.some((item, index) => {\n        if (index > 0 && (item - workerDetectRecord[index - 1]) > 2000) {\n            return true\n        } else {\n            return false\n        }\n    })\n    return hasPause\n}\n\nasync function startMonitoring() {\n    if (monitorInterval) return;\n    // console.log('worker.js 开始工作')\n\n    monitorInterval = setInterval(async () => {\n        // 首次心跳尚未到达\n        if (!lastHeartbeat) return;\n        const now = Date.now();\n        // 保留最近 5 次检测的时间戳\n        if (workerDetectRecord.length >= 5) {\n            workerDetectRecord.shift()\n        }\n        workerDetectRecord.push(now)\n\n        // 检测心跳延迟\n        const lb = lastHeartbeat // 缓存值，防止被下一个定时回调刷新成最新的值\n        const gap = now - lb\n        if (gap >= 4000) {\n            const lp = JSON.parse(JSON.stringify(lastParams))\n            const hasPause = checkWorkerHasPause(lb)\n            // console.log('worker 检测到崩溃-卡顿', gap, lp, JSON.stringify(workerDetectRecord), hasPause);\n            if (hasPause) {\n                // console.log('worker检测不连续, 误报，忽略')\n                return\n            }\n            // 如果 gap 值不对，不上报\n            if ((lb + gap) !== workerDetectRecord[workerDetectRecord.length - 1]) {\n                return\n            }\n            // self.postMessage({ type: 'freezeOrCrash' });\n            // const queryString = new URLSearchParams(lp).toString()\n            // fetch('http://127.0.0.1:3000/freeze' + '?' +queryString)\n            // fetch(apiUrl + '?' + queryString, { mode: 'no-cors' })\n            lp.except_detail.gap = gap\n            lp.except_detail.lastHeartbeat = lb\n            lp.except_detail.workerDetectRecord = workerDetectRecord\n            lp.except_detail = JSON.stringify(lp.except_detail)\n            clearInterval(monitorInterval);\n            // console.log('开始保存卡顿')\n            let crashStore = new CrashStore();\n            await crashStore.init(); // 初始化 indexDB 连接\n            await crashStore.setItem(JSON.parse(JSON.stringify(lp)))\n            lastHeartbeat = null\n            workerDetectRecord = []\n            // console.log('保存卡顿成功')\n        } else {\n            // console.log('worker 未检测到卡顿, js 阻塞', now - lb, 'ms', JSON.stringify(workerDetectRecord));\n        }\n    }, 1000);\n}\n\n// 启动监控\nstartMonitoring();\n"]))),
            this.heartbeatInterval = setInterval((() => {
                var e, t;
                const a = (location.pathname || "").includes("/marketing/new");
                this.worker.postMessage({
                    type: "heartbeat",
                    timestamp: Date.now(),
                    apiUrl: this.apiUrl,
                    params: {
                        project_id: "marketing-front",
                        buriedPointId: "mkt_web_crash_freeze_exec_slow",
                        userId: window.sessionStorage.getItem("adm-uid") || "",
                        ad_operate_page_url: _l(),
                        ad_operate_system: a ? "newMarketing" : "marketing",
                        ad_operate_generate_time: Ba(+new Date, "yyyy-MM-dd"),
                        except_detail: {
                            url: location.href,
                            network: (null == (e = null == navigator ? void 0 : navigator.connection) ? void 0 : e.effectiveType) || "unknown",
                            latestBehaviors: (null == (t = window.ADMONITOR) ? void 0 : t.getLatestBehaviors()) || [],
                            time: Ba(+new Date, "hh:mm:ss")
                        },
                        time: Date.now()
                    }
                })
            }
            ), 1e3),
            this.worker.onmessage = e => {
                "freezeOrCrash" === e.data.type && (this.stopWorker(),
                    setTimeout((async () => {
                        let e = new fl;
                        await e.init();
                        const t = await e.getItem();
                        if (e = null,
                            t) {
                            Bt("mkt_web_crash_freeze_exec_slow", {
                                message: "网页卡顿",
                                ...t,
                                page_url: _l()
                            });
                            let e = new fl;
                            await e.init(),
                                await e.deleteItem(),
                                e = null,
                                this.startWorker()
                        }
                    }
                    ), 0))
            }
        ))
    }
    stopWorker() {
        this.worker && (clearInterval(this.heartbeatInterval),
            this.worker.terminate(),
            this.worker = null,
            this.heartbeatInterval = null)
    }
}
function _l() {
    const e = location.pathname
        , t = [{
            pattern: "/marketing/promotion/group/",
            val: "/marketing/promotion/group/group"
        }, {
            pattern: "/marketing/promotion/advertisement/",
            val: "/marketing/promotion/advertisement/advertisement"
        }, {
            pattern: "/marketing/ads/edit/",
            val: "/marketing/ads/edit"
        }, {
            pattern: "/marketing/ads/add/",
            val: "/marketing/ads/add"
        }];
    for (const o of t)
        if (e.includes(o.pattern))
            return o.val;
    const a = [{
        pattern: "/marketing/promotion/",
        val: "/marketing/promotion/plan"
    }, {
        pattern: "/marketing/report/",
        val: "/marketing/report/advert"
    }, {
        pattern: "/marketing/newpromotion/",
        val: "/marketing/newpromotion/plan"
    }, {
        pattern: "/marketing/newreport/",
        val: "/marketing/newreport/advert"
    }];
    for (const o of a)
        if (e === o.pattern)
            return o.val;
    return e
}
let bl = !1;
const wl = {
    class: "popover-content"
}
    , Il = (e => (v("data-v-f2800bbd"),
        e = e(),
        h(),
        e))((() => d("h2", null, "可以告诉我们不调整的原因吗", -1)))
    , Tl = g(a({
        __name: "SurveyPopover",
        emits: ["submit"],
        setup(e, { emit: t }) {
            const a = o(null)
                , n = o({
                    reason: ""
                })
                , i = w((() => {
                    var e;
                    if ("其他原因" === a.value) {
                        const t = null == (e = n.value.reason) ? void 0 : e.length;
                        return !(t > 0 && t <= 50)
                    }
                    return !a.value
                }
                ))
                , c = o({
                    reason: [{
                        required: !0,
                        message: "请输入具体原因",
                        trigger: ["blur", "change"]
                    }, {
                        max: 50,
                        message: "可输入最多50字",
                        trigger: ["blur", "change"]
                    }]
                })
                , d = () => {
                    if (i.value)
                        C.warning("请选择具体原因");
                    else {
                        C.success("反馈成功~");
                        const e = a.value + n.value.reason || "";
                        t("submit", e)
                    }
                }
                ;
            return (e, t) => {
                const o = m("el-radio")
                    , g = m("el-radio-group")
                    , v = m("el-input")
                    , h = m("el-form-item")
                    , f = m("el-form")
                    , _ = m("el-button");
                return l(),
                    s("div", wl, [Il, u(g, {
                        modelValue: a.value,
                        "onUpdate:modelValue": t[0] || (t[0] = e => a.value = e),
                        class: "content-radio-group",
                        size: "small"
                    }, {
                        default: T((() => [u(o, {
                            value: 1,
                            label: "预算有限",
                            border: ""
                        }), u(o, {
                            value: 2,
                            label: "已达考核目标",
                            border: ""
                        }), u(o, {
                            value: 3,
                            label: "稍后自行调整",
                            border: ""
                        }), u(o, {
                            value: 4,
                            label: "其他原因",
                            border: ""
                        })])),
                        _: 1
                    }, 8, ["modelValue"]), "其他原因" === a.value ? (l(),
                        L(f, {
                            key: 0,
                            ref: "modelRef",
                            model: n.value,
                            rules: c.value,
                            "label-position": "left"
                        }, {
                            default: T((() => [u(h, {
                                label: "",
                                prop: "reason"
                            }, {
                                default: T((() => [u(v, {
                                    modelValue: n.value.reason,
                                    "onUpdate:modelValue": t[1] || (t[1] = e => n.value.reason = e),
                                    rows: 4,
                                    class: "input-textarea",
                                    type: "textarea",
                                    placeholder: "请输入具体原因，将有助于我们优化预算调整场景"
                                }, null, 8, ["modelValue"])])),
                                _: 1
                            })])),
                            _: 1
                        }, 8, ["model", "rules"])) : p("", !0), u(_, {
                            class: "submit-btn",
                            disabled: y(i),
                            type: "primary",
                            onClick: d
                        }, {
                            default: T((() => [r("提交反馈")])),
                            _: 1
                        }, 8, ["disabled"])])
            }
        }
    }), [["__scopeId", "data-v-f2800bbd"]])
    , kl = {
        class: "mkt-daily-budget-container"
    }
    , El = g(a({
        __name: "AccountBudget",
        emits: ["succ-update-budget"],
        setup(e, { expose: t, emit: a }) {
            const n = w((() => hr.getters["global/accountInfo"]))
                , i = {
                    id: 0,
                    userId: "",
                    executeResultStatus: 0
                }
                , r = Te(re(i))
                , c = o("1")
                , d = o(0)
                , p = w((() => {
                    var e;
                    return (null == (e = n.value) ? void 0 : e.dailyBudget) || 0
                }
                ))
                , g = w((() => 0 !== r.id && r.executeResultStatus <= 0))
                , v = o()
                , h = () => {
                    var e, t;
                    ((e = {}) => Qs.post(`${Gt}/ad/budgetPlan/accountLevel/query`, e))({
                        dailyBudgetLevelEnums: c.value,
                        userId: null == (e = n.value) ? void 0 : e.uuid,
                        operator: null == (t = n.value) ? void 0 : t.uuid
                    }).then((e => {
                        Object.assign(r, e || i)
                    }
                    ))
                }
                , f = async e => {
                    await Ht(e).then((async () => {
                        a("succ-update-budget", !0),
                            v.value.showEditBudgetDialog = !1,
                            await T(),
                            mr.config.globalProperties.$setGlobalState({
                                gsIsUpdateAccount: !0
                            })
                    }
                    ))
                }
                , _ = e => {
                    var t, a;
                    const o = g.value ? Xt : Qt;
                    let i = {
                        dailyBudgetLevelEnums: c.value,
                        userId: null == (t = n.value) ? void 0 : t.uuid,
                        operator: null == (a = n.value) ? void 0 : a.uuid,
                        dailyBudget: e.dailyBudget
                    };
                    g.value && (i = {
                        ...i,
                        id: r.id
                    }),
                        o(i).then((e => {
                            C.success("操作成功！"),
                                h(),
                                v.value.showReserveTaskDialog = !1
                        }
                        )).catch((e => { }
                        ))
                }
                , b = () => {
                    const { id: e, userId: t } = r;
                    Xt({
                        dailyBudgetLevelEnums: c.value,
                        userId: t,
                        operator: t,
                        id: e,
                        deleted: 1
                    }).then((() => {
                        C.success("操作成功！"),
                            Object.assign(r, i)
                    }
                    ))
                }
                , I = () => {
                    P((() => {
                        (v.value.showEditBudgetDialog || !1) && T()
                    }
                    ))
                }
                , T = async () => {
                    const e = await (t = {
                        budgetType: 1
                    },
                        Qs.post(`${Gt}/ad/budget/getOverageChangeTimes`, t));
                    var t;
                    d.value = e.overageChangeTimes
                }
                ;
            H((async () => {
                h(),
                    await T()
            }
            ));
            const k = (e, t, a) => A(e, t, a, !1)
                , E = (e, t, a) => A(e, t, a, !0)
                , A = async (e, t, a, o) => {
                    var i, l, s, r;
                    const c = (null == (i = n.value) ? void 0 : i.maxDailyBudget) || 1e7
                        , d = (null == (l = n.value) ? void 0 : l.minDailyBudget) || 1e3
                        , u = (null == (s = n.value) ? void 0 : s.minDailyBudgetThreshold) || 100;
                    if (!/^\d+(\.\d+)?$/.test(t))
                        return a(new Error("请输入合法数字"));
                    if (-1 !== t.toString().indexOf(".") && t.toString().split(".")[1].length > 2)
                        return a(new Error("仅支持小数点后两位"));
                    let m = 0;
                    var g;
                    o || (m = await (g = {
                        adBudgetLevel: 1,
                        bizId: null == (r = n.value) ? void 0 : r.uuid
                    },
                        Qs.post(`${Gt}/ad/budgetPlan/getMinAdDailyBudget`, g)));
                    const v = Math.max(d, m);
                    return parseInt(t) < v ? a(new Error(`当前调整预算不可低于${v}元`)) : parseInt(t) > c ? a(new Error(`每日预算不得大于${c}元`)) : (t = parseFloat(t),
                        -1 === p.value || t - p.value <= -u || t - p.value >= u ? void a() : a(new Error(`每日预算每次修改幅度不得低于${u}元`)))
                }
                ;
            return t({
                openBudgetDialog: () => {
                    v.value.showEditBudgetDialog = !0
                }
            }),
                (e, t) => {
                    const a = m("MktDailyBudget");
                    return l(),
                        s("div", kl, [u(a, {
                            ref_key: "mktDailyBudget",
                            ref: v,
                            "daily-budget": y(p),
                            "task-info": r,
                            "validate-func": k,
                            "validate-task-func": E,
                            "overage-change-times": d.value,
                            level: "1",
                            "hidden-task-icon": !0,
                            size: "small",
                            onConfirmEditBudget: f,
                            onConfirmEditTask: _,
                            onDeleteTask: b,
                            onClick: I
                        }, null, 8, ["daily-budget", "task-info", "overage-change-times"])])
                }
        }
    }), [["__scopeId", "data-v-0074a282"]])
    , Al = w((() => hr.getters["global/adConfigList"]))
    , Sl = e => (v("data-v-2d0a93d1"),
        e = e(),
        h(),
        e)
    , Cl = {
        class: "dialog-content"
    }
    , Ll = Sl((() => d("header", null, [d("p", null, "设置日限额最低值不得小于当前层级的最低阈值"), d("p", null, "当前层级最低阈值为Max（当前消耗+昨日消耗10%，当前消耗+200元）")], -1)))
    , Rl = {
        key: 0,
        class: "mode-type-content"
    }
    , Pl = Sl((() => d("span", null, "统一增加", -1)))
    , Dl = Sl((() => d("span", null, "% 预算", -1)))
    , Nl = Sl((() => d("div", {
        class: "tips-content"
    }, "按比例计算后将去除小数自动取整", -1)))
    , Ol = {
        key: 1,
        class: "mode-type-content"
    }
    , xl = Sl((() => d("span", null, "统一增加", -1)))
    , Ml = Sl((() => d("span", null, "元 预算", -1)))
    , Ul = {
        key: 0
    }
    , $l = {
        key: 1
    }
    , Bl = {
        class: "daily-budget-input-wrap"
    }
    , Vl = Sl((() => d("span", {
        class: "spear-span"
    }, "—>", -1)))
    , Gl = Sl((() => d("span", {
        class: "spear-span"
    }, "元", -1)))
    , ql = {
        key: 1
    }
    , Hl = Sl((() => d("span", {
        class: "spear-span"
    }, "元", -1)))
    , jl = {
        key: 1,
        class: "unlimited-span"
    }
    , Fl = {
        class: "dialog-footer"
    }
    , zl = g(a({
        __name: "SetBudget",
        props: {
            dialogVisible: {
                type: Boolean,
                default: !1
            },
            level: {
                default: 2
            },
            strategyId: {
                default: 1
            },
            bizIdList: {
                default: () => []
            }
        },
        emits: ["hide-dialog", "submit-success"],
        setup(e, { emit: t }) {
            const a = e
                , { dialogVisible: i, level: g, strategyId: v, bizIdList: h } = f(a)
                , _ = o({
                    ratio: "",
                    amount: ""
                })
                , b = o({})
                , I = o(1)
                , k = () => {
                    t("hide-dialog", D.value)
                }
                , A = o([])
                , S = o({})
                , R = w((() => A.value.map((e => ({
                    bizId: e.bizId,
                    dailyBudget: e.dailyBudgetEdit
                }))).filter((e => {
                    const t = Z.value[e.bizId] || {};
                    return 0 !== t.status && 0 !== t.retryFlag && e.dailyBudget
                }
                )) || []))
                , D = o(!1)
                , N = o([])
                , x = o()
                , M = async () => {
                    var e, a;
                    const o = Le.service({
                        target: ".root-app__batch-edit-daily-budget-dialog",
                        lock: !0,
                        text: "提交中.....",
                        background: "rgba(255, 255, 255, 0.6)"
                    });
                    await (null == (a = null == (e = x.value) ? void 0 : e.validate) ? void 0 : a.call(e, (async e => {
                        if (!e)
                            return o.close(),
                                C.warning("请检查填写项");
                        D.value = !1;
                        if (0 === A.value.filter((e => e.dailyBudgetEdit)).length)
                            return o.close(),
                                C.warning("日预算请至少填写一个");
                        if (0 === R.value.length)
                            return o.close(),
                                C.warning("待提交数据为空");
                        const a = {};
                        var n, i;
                        await (n = {
                            mode: 0,
                            adBudgetLevel: g.value,
                            editReqVoList: R.value
                        },
                            Qs.post(`${Gt}/ad/budgetPlan/batchEditDailyBudget`, n)).then((e => {
                                e.forEach((e => {
                                    a[e.bizId] = {
                                        status: e.status,
                                        retryFlag: e.retryFlag,
                                        msg: e.msg || ""
                                    }
                                }
                                )),
                                    t("submit-success", !1),
                                    D.value = !0,
                                    C.success("操作成功")
                            }
                            )).catch((e => {
                                const t = {
                                    status: -1,
                                    retryFlag: 1,
                                    msg: `失败：${(null == e ? void 0 : e.message) || "接口异常"}`
                                };
                                A.value.forEach((e => {
                                    a[e.bizId] = t
                                }
                                ))
                            }
                            )).finally((() => {
                                o.close()
                            }
                            )),
                            i = a,
                            A.value.forEach((e => {
                                i[e.bizId] && (Z.value[e.bizId] = i[e.bizId] || {},
                                    S.value[e.bizId] = {
                                        dailyBudgetEdit: e.dailyBudgetEdit
                                    })
                            }
                            ));
                        Bt("mkt_ad_budgetAdjust_success", {
                            ad_budget_level: {
                                2: "计划",
                                3: "组"
                            }[g.value],
                            strategy_id: v.value
                        })
                    }
                    )))
                }
                , { planValidate: U, groupValidate: $ } = {
                    planValidate: (e, t) => {
                        const a = e.minBudget || 0
                            , o = Math.max(Al.value.campaignDailyBudgetMin, a);
                        return e.dailyBudgetEdit < o ? t(new Error(`当前调整预算不可低于${o}元`)) : e.dailyBudgetEdit > Al.value.campaignDailyBudgetMax ? t(new Error(`当前调整预算不得大于${Al.value.campaignDailyBudgetMax}元`)) : -1 !== e.dailyBudget && e.dailyBudget !== e.dailyBudgetEdit && Math.abs(e.dailyBudgetEdit - e.dailyBudget) < Al.value.campaignDailyBudgetChangeThreshold ? t(new Error(`日预算每次修改幅度不得低于${Al.value.campaignDailyBudgetChangeThreshold}元`)) : void 0
                    }
                    ,
                    groupValidate: (e, t, a = []) => {
                        const o = e.minBudget || 0
                            , n = Math.max(Al.value.groupDailyBudgetMin, o);
                        if (e.dailyBudgetEdit < n)
                            return t(new Error(`当前调整预算不可低于${n}元`));
                        if (a.includes(e.bizId)) {
                            const a = 10 * ((null == e ? void 0 : e.ocpxPrice) || 0);
                            if (e.dailyBudgetEdit < a)
                                return t(new Error(`周期稳投日预算不得低于优化目标出价*10（${Number(a.toFixed(2))} 元）`));
                            if (-1 !== e.dailyBudget && e.dailyBudgetEdit < e.dailyBudget)
                                return t(new Error(`周期稳投开启中，日预算不能调低，不能低于 ${e.dailyBudget} 元`))
                        } else if (e.dailyBudgetEdit > Al.value.groupDailyBudgetMax)
                            return t(new Error(`当前调整预算不得大于${Al.value.groupDailyBudgetMax}元`));
                        return -1 !== e.dailyBudget && e.dailyBudget !== e.dailyBudgetEdit && Math.abs(e.dailyBudgetEdit - e.dailyBudget) < Al.value.groupDailyBudgetChangeThreshold ? t(new Error(`日预算每次修改幅度不得低于${Al.value.groupDailyBudgetChangeThreshold}元`)) : void 0
                    }
                }
                , B = o({})
                , V = async () => {
                    const e = re(h.value) || []
                        , t = {
                            adBudgetLevel: g.value,
                            bizIdList: e
                        }
                        , a = await (e => Qs.post(`${Gt}/ad/budgetPlan/batchGetMinAdDailyBudget`, e))(t) || [];
                    a.forEach((e => {
                        B.value[e.bizId] = e.minBudget
                    }
                    )),
                        A.value = A.value.map((e => (e.minBudget = B.value[e.bizId],
                            e)))
                }
                , G = () => {
                    _.value.ratio = "",
                        _.value.amount = ""
                }
                , q = (e, t) => {
                    A.value = A.value.map((a => {
                        let o = 0;
                        const n = re(a.dailyBudget);
                        o = 1 === e ? Re(1 + t / 100).times(n) : Re(n).plus(t);
                        const i = Z.value[a.bizId] || {
                            status: "",
                            retryFlag: "",
                            msg: ""
                        };
                        return 0 === i.status && 1 !== i.retryFlag || (a.dailyBudgetEdit = parseInt(o)),
                            a
                    }
                    ))
                }
                , H = e => {
                    q(1, e)
                }
                , j = e => {
                    q(2, e)
                }
                , z = async () => {
                    const e = await (t = {
                        adBudgetLevel: g.value,
                        bizIdList: h.value
                    },
                        Qs.post(`${Gt}/notice/budget/getAdBudgetAndSpent`, t));
                    var t;
                    A.value = e,
                        (() => {
                            const e = {
                                status: "",
                                retryFlag: "",
                                msg: ""
                            };
                            A.value.forEach((t => {
                                Z.value[t.bizId] = e
                            }
                            ))
                        }
                        )(),
                        V()
                }
                , W = async () => {
                    var e;
                    ((e = {}) => Qs.get(`${Gt}/ad/group/steady/list`, {
                        params: e
                    }))({
                        groupIdList: null == (e = h.value) ? void 0 : e.join(",")
                    }).then((e => {
                        N.value = e
                    }
                    ))
                }
                , Z = o({});
            return n((() => {
                P((() => {
                    z(),
                        3 === g.value && W()
                }
                ))
            }
            )),
                (e, t) => {
                    const a = m("el-radio-button")
                        , o = m("el-radio-group")
                        , n = m("el-input")
                        , v = m("mkt-icon-font")
                        , h = m("el-tooltip")
                        , f = m("el-form-item")
                        , w = m("el-table-column")
                        , S = m("el-checkbox")
                        , C = m("el-icon")
                        , R = m("el-table")
                        , P = m("el-form")
                        , D = m("el-button")
                        , B = m("el-dialog");
                    return l(),
                        L(B, {
                            modelValue: y(i),
                            "onUpdate:modelValue": t[3] || (t[3] = e => O(i) ? i.value = e : null),
                            title: "" + (2 === y(g) ? "计划日限额" : "广告组日限额"),
                            width: "1100px",
                            "append-to-body": !0,
                            "close-on-click-modal": !1,
                            class: "root-app__batch-edit-daily-budget-dialog",
                            onClose: k,
                            onSubmit: t[4] || (t[4] = F((() => { }
                            ), ["prevent"]))
                        }, {
                            footer: T((() => [d("div", Fl, [u(D, {
                                size: "small",
                                onClick: k
                            }, {
                                default: T((() => [r("取 消")])),
                                _: 1
                            }), u(D, {
                                type: "primary",
                                size: "small",
                                onClick: M
                            }, {
                                default: T((() => [r("确 定")])),
                                _: 1
                            })])])),
                            default: T((() => [d("div", Cl, [Ll, u(P, {
                                ref_key: "formRef",
                                ref: x,
                                "label-width": "120px",
                                model: _.value,
                                rules: b.value,
                                class: "form",
                                size: "default"
                            }, {
                                default: T((() => [d("div", null, [u(f, {
                                    label: "调整模式",
                                    prop: ""
                                }, {
                                    default: T((() => [u(o, {
                                        modelValue: I.value,
                                        "onUpdate:modelValue": t[0] || (t[0] = e => I.value = e),
                                        onChange: G
                                    }, {
                                        default: T((() => [u(a, {
                                            label: 1,
                                            value: 1
                                        }, {
                                            default: T((() => [r("按比例")])),
                                            _: 1
                                        }), u(a, {
                                            label: 2,
                                            value: 2
                                        }, {
                                            default: T((() => [r("按金额")])),
                                            _: 1
                                        })])),
                                        _: 1
                                    }, 8, ["modelValue"]), 1 === I.value ? (l(),
                                        s("div", Rl, [Pl, u(n, {
                                            modelValue: _.value.ratio,
                                            "onUpdate:modelValue": t[1] || (t[1] = e => _.value.ratio = e),
                                            modelModifiers: {
                                                number: !0
                                            },
                                            type: "number",
                                            text: "",
                                            min: 1,
                                            step: 1,
                                            style: {
                                                width: "200px"
                                            },
                                            placeholder: "请输入",
                                            onInput: H
                                        }, null, 8, ["modelValue"]), Dl, u(h, {
                                            effect: "dark",
                                            placement: "right",
                                            "popper-class": "tips-popper"
                                        }, {
                                            content: T((() => [Nl])),
                                            default: T((() => [u(v, {
                                                class: "tips-content-span",
                                                type: "help"
                                            })])),
                                            _: 1
                                        })])) : p("", !0), 2 === I.value ? (l(),
                                            s("div", Ol, [xl, u(n, {
                                                modelValue: _.value.amount,
                                                "onUpdate:modelValue": t[2] || (t[2] = e => _.value.amount = e),
                                                modelModifiers: {
                                                    number: !0
                                                },
                                                type: "number",
                                                text: "",
                                                min: 1,
                                                step: 1,
                                                style: {
                                                    width: "200px"
                                                },
                                                placeholder: "请输入",
                                                onInput: j
                                            }, null, 8, ["modelValue"]), Ml])) : p("", !0)])),
                                    _: 1
                                })]), d("div", null, [u(R, {
                                    data: A.value,
                                    border: "",
                                    "max-height": "450",
                                    "header-cell-style": {
                                        fontWeight: "bold",
                                        fontSize: "14px"
                                    },
                                    style: {
                                        width: "100%"
                                    }
                                }, {
                                    default: T((() => [u(w, {
                                        type: "index",
                                        label: "序号",
                                        width: "50"
                                    }), u(w, {
                                        "show-overflow-tooltip": "",
                                        prop: "bizName",
                                        label: (2 === y(g) ? "计划" : "广告组") + "名称",
                                        "min-width": "100"
                                    }, null, 8, ["label"]), u(w, {
                                        prop: "spent",
                                        label: "当前花费",
                                        "min-width": "60"
                                    }, {
                                        default: T((e => [r(c(null == e ? void 0 : e.row.spent) + " 元 ", 1), d("span", null, "（" + c(null == e ? void 0 : e.row.spentRate) + "%）", 1)])),
                                        _: 1
                                    }), 3 === y(g) ? (l(),
                                        L(w, {
                                            key: 0,
                                            prop: "spend",
                                            label: "当前成本",
                                            "min-width": "80"
                                        }, {
                                            default: T((e => [(null == e ? void 0 : e.row.cvType) ? (l(),
                                                s(E, {
                                                    key: 0
                                                }, [e.row.cvType ? (l(),
                                                    s("p", Ul, c(e.row.cvTypeName) + "： " + c(e.row.cpShallowCv) + "元 ", 1)) : p("", !0), e.row.secondCvType ? (l(),
                                                        s("p", $l, c(e.row.secondCvTypeName) + "： " + c(e.row.cpDeepCv) + "元 ", 1)) : p("", !0)], 64)) : (l(),
                                                            s(E, {
                                                                key: 1
                                                            }, [r("/")], 64))])),
                                            _: 1
                                        })) : p("", !0), u(w, {
                                            prop: "dailyBudget",
                                            label: "预算修改",
                                            "min-width": "200"
                                        }, {
                                            default: T((e => {
                                                var t, a, o, i;
                                                return [d("div", Bl, [d("span", null, c(null == e ? void 0 : e.row.dailyBudget), 1), Vl, (null == e ? void 0 : e.row) && !(null == e ? void 0 : e.row.checked) ? (l(),
                                                    s(E, {
                                                        key: 0
                                                    }, [0 !== (null == (t = Z.value[e.row.bizId]) ? void 0 : t.retryFlag) ? (l(),
                                                        L(f, {
                                                            key: `dailyBudget${e.row.bizId}`,
                                                            "label-width": "0",
                                                            prop: `dailyBudget${e.row.bizId}`,
                                                            rules: (i = e.row,
                                                            {
                                                                required: !1,
                                                                validator: (e, t, a) => i.dailyBudgetEdit || 0 === i.dailyBudgetEdit ? isNaN(i.dailyBudgetEdit) || !Number.isInteger(i.dailyBudgetEdit) ? a(new Error("日限额必须为整数")) : (2 === g.value ? U(i, a) : $(i, a, N.value),
                                                                    void a()) : a(),
                                                                trigger: ["change"]
                                                            })
                                                        }, {
                                                            default: T((() => [u(n, {
                                                                modelValue: e.row.dailyBudgetEdit,
                                                                "onUpdate:modelValue": t => e.row.dailyBudgetEdit = t,
                                                                modelModifiers: {
                                                                    number: !0,
                                                                    lazy: !0
                                                                },
                                                                type: "number",
                                                                text: "",
                                                                class: "day-input"
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue"]), Gl])),
                                                            _: 2
                                                        }, 1032, ["prop", "rules"])) : p("", !0), 0 === (null == (a = Z.value[e.row.bizId]) ? void 0 : a.retryFlag) ? (l(),
                                                            s("span", ql, [r(c(e.row.dailyBudgetEdit) + " ", 1), Hl])) : p("", !0)], 64)) : (l(),
                                                                s("span", jl, "不限")), (null == e ? void 0 : e.row) ? (l(),
                                                                    L(S, {
                                                                        key: 2,
                                                                        modelValue: e.row.checked,
                                                                        "onUpdate:modelValue": t => e.row.checked = t,
                                                                        class: "checkbox-budget",
                                                                        disabled: 0 === (null == (o = Z.value[e.row.bizId]) ? void 0 : o.status),
                                                                        label: "不限",
                                                                        onChange: () => {
                                                                            var t;
                                                                            (t = e.row).dailyBudgetEdit = (null == t ? void 0 : t.checked) ? -1 : ""
                                                                        }
                                                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])) : p("", !0)])]
                                            }
                                            )),
                                            _: 1
                                        }), u(w, {
                                            prop: "editStatus",
                                            "show-overflow-tooltip": "",
                                            "class-name": "status-wrap",
                                            label: "状态",
                                            width: "160"
                                        }, {
                                            default: T((e => {
                                                var t, a, o;
                                                return [0 === (null == (t = Z.value[null == e ? void 0 : e.row.bizId]) ? void 0 : t.status) ? (l(),
                                                    L(C, {
                                                        key: 0,
                                                        class: "status-success"
                                                    }, {
                                                        default: T((() => [u(y(Se))])),
                                                        _: 1
                                                    })) : p("", !0), -1 === (null == (a = Z.value[null == e ? void 0 : e.row.bizId]) ? void 0 : a.status) ? (l(),
                                                        L(C, {
                                                            key: 1,
                                                            class: "status-fail"
                                                        }, {
                                                            default: T((() => [u(y(Ce))])),
                                                            _: 1
                                                        })) : p("", !0), d("span", null, c((null == (o = Z.value[null == e ? void 0 : e.row.bizId]) ? void 0 : o.msg) || "待提交"), 1)]
                                            }
                                            )),
                                            _: 1
                                        })])),
                                    _: 1
                                }, 8, ["data"])])])),
                                _: 1
                            }, 8, ["model", "rules"])])])),
                            _: 1
                        }, 8, ["modelValue", "title"])
                }
        }
    }), [["__scopeId", "data-v-2d0a93d1"]])
    , Wl = e => (v("data-v-dcf62f93"),
        e = e(),
        h(),
        e)
    , Zl = {
        key: 0,
        class: "budget-adjust"
    }
    , Kl = {
        class: "budget-adjust-box"
    }
    , Yl = {
        key: 0,
        class: "content content-pack-up"
    }
    , Jl = {
        key: 1,
        class: "content content-unfold"
    }
    , Ql = Wl((() => d("h2", null, "预算撞线警示", -1)))
    , Xl = Wl((() => d("p", {
        class: "content-unfold-tip"
    }, "点击不同层级可进入预算管理页", -1)))
    , es = {
        class: "content-unfold-div"
    }
    , ts = Wl((() => d("p", null, "账号", -1)))
    , as = Wl((() => d("p", null, "计划", -1)))
    , os = Wl((() => d("p", null, "广告组", -1)))
    , ns = {
        key: 0,
        class: "data-time"
    }
    , is = g(a({
        __name: "Index",
        setup(e) {
            const t = w((() => hr.getters["global/accountInfo"]))
                , a = w((() => hr.getters["global/isUpdateBudgetNotice"]))
                , g = w((() => hr.getters["global/adConfigList"]))
                , v = w((() => {
                    const e = g.value.budgetNoticeShow || []
                        , { accountLevel: t, warnCampaignLevel: a, warnGroupLevel: o } = q.value;
                    if (!j.value)
                        return !1;
                    if (0 === (null == e ? void 0 : e.length))
                        return !1;
                    if (!t && !a && !o)
                        return !1;
                    return [...new Set([t, a, o])].some((t => e.includes(t)))
                }
                ))
                , h = o(!0)
                , f = o(!1)
                , _ = o(2)
                , b = e => {
                    h.value = e,
                        e ? (G.value && (f.value = !0),
                            B.value || function () {
                                const e = (new Date).toLocaleDateString()
                                    , a = new Date(`${e} 23:59:59`).getTime();
                                localStorage.setItem(`collapseState_${t.value.uuid}`, JSON.stringify(a))
                            }()) : Bt("mkt_ad_budgetAdjust_lookup", {
                                strategy_id: q.value.strategyId || 1
                            })
                }
                ;
            const I = {
                1: "#4664ff",
                2: "#ffcc00",
                3: "#ff0000"
            }
                , k = async e => {
                    var t;
                    Bt("mkt_ad_budgetAdjust_refuse", {
                        ad_budget_reason: e,
                        strategy_id: q.value.strategyId || 1
                    }),
                        f.value = !1,
                        await (t = {
                            bizId: 1
                        },
                            Qs.get(`${Gt}/notice/shield/add`, {
                                params: t
                            })),
                        A()
                }
                , A = async () => {
                    const e = await (t = {
                        bizId: 1
                    },
                        Qs.get(`${Gt}/notice/shield/query`, {
                            params: t
                        }));
                    var t;
                    const a = (new Date).getTime();
                    G.value = a > e
                }
                , S = o(!1)
                , R = o(!1)
                , D = o([])
                , N = o()
                , O = e => {
                    var t, a;
                    switch (e) {
                        case 1:
                            S.value = !0,
                                P((() => {
                                    N.value.openBudgetDialog()
                                }
                                ));
                            break;
                        case 2:
                            if (_.value = 2,
                                D.value = (null == (t = q.value) ? void 0 : t.warnCampaignList) || [],
                                !(D.value.length > 0))
                                return C.warning("暂无数据");
                            R.value = !0;
                            break;
                        case 3:
                            if (_.value = 3,
                                D.value = (null == (a = q.value) ? void 0 : a.warnGroupList) || [],
                                !(D.value.length > 0))
                                return C.warning("暂无数据");
                            R.value = !0
                    }
                    Bt("mkt_ad_budgetAdjust_warning", {
                        ad_budget_level: {
                            1: "账户",
                            2: "计划",
                            3: "组"
                        }[e],
                        strategy_id: q.value.strategyId || 1
                    })
                }
                , x = e => {
                    R.value = !1,
                        e && window.location.reload()
                }
                , U = e => {
                    H(),
                        e && window.location.reload()
                }
                , B = o(!1)
                , G = o(!1)
                , q = o({
                    accountSpentRate: null,
                    accountLevel: 1,
                    warnCampaignList: [],
                    warnCampaignLevel: 1,
                    warnGroupList: [],
                    warnGroupLevel: 1,
                    strategyId: 1,
                    dataTime: ""
                })
                , H = async () => {
                    try {
                        const e = await ((e = {}) => Qs.get(`${Gt}/notice/budget/query`, {
                            params: e
                        }))();
                        q.value = e || {}
                    } catch (e) { }
                }
                ;
            i((() => a.value), ((e, t) => {
                e && (H(),
                    hr.commit("global/SET_IS_UPDATE_BUDGET_NOTICE", !1))
            }
            ));
            const j = o(!1);
            return n((async () => {
                A(),
                    B.value = !!function () {
                        const e = `collapseState_${t.value.uuid}`
                            , a = localStorage.getItem(e);
                        if (a) {
                            const t = JSON.parse(a);
                            return (new Date).getTime() < t ? t : (localStorage.removeItem(e),
                                null)
                        }
                        return null
                    }(),
                    await H(),
                    h.value = !(() => {
                        const e = g.value.budgetNoticeUnfold || []
                            , { accountLevel: t, warnCampaignLevel: a, warnGroupLevel: o } = q.value;
                        return [...new Set([t, a, o])].some((t => e.includes(t)))
                    }
                    )(),
                    j.value = !0,
                    B.value && (h.value = !0),
                    setInterval((() => {
                        H()
                    }
                    ), 6e5)
            }
            )),
                M((() => { }
                )),
                (e, t) => {
                    const a = m("el-icon")
                        , o = m("el-popover")
                        , n = m("el-tooltip");
                    return l(),
                        s(E, null, [y(v) ? (l(),
                            s("div", Zl, [d("div", Kl, [u(o, {
                                visible: f.value,
                                placement: "left",
                                title: "",
                                width: 250
                            }, {
                                reference: T((() => [h.value ? (l(),
                                    L(a, {
                                        key: 0,
                                        class: "operate-icon",
                                        onClick: t[0] || (t[0] = e => b(!1))
                                    }, {
                                        default: T((() => [u(y(Pe))])),
                                        _: 1
                                    })) : (l(),
                                        L(a, {
                                            key: 1,
                                            class: "operate-icon",
                                            onClick: t[1] || (t[1] = e => b(!0))
                                        }, {
                                            default: T((() => [u(y(De))])),
                                            _: 1
                                        }))])),
                                default: T((() => [f.value ? (l(),
                                    L(Tl, {
                                        key: 0,
                                        onSubmit: k
                                    })) : p("", !0)])),
                                _: 1
                            }, 8, ["visible"]), h.value ? (l(),
                                s("p", Yl, [null !== q.value.accountSpentRate ? (l(),
                                    s(E, {
                                        key: 0
                                    }, [r(" 账号消耗 "), d("span", {
                                        style: V({
                                            color: I[q.value.accountLevel]
                                        })
                                    }, c(q.value.accountSpentRate) + "% ", 5)], 64)) : (l(),
                                        s(E, {
                                            key: 1
                                        }, [r("预算监控")], 64))])) : (l(),
                                            s("div", Jl, [Ql, Xl, d("div", es, [u(n, {
                                                effect: "dark",
                                                placement: "bottom",
                                                "popper-class": "tips-popper",
                                                content: "点击进入修改账号层级预算"
                                            }, {
                                                default: T((() => [d("nav", {
                                                    onClick: t[2] || (t[2] = e => O(1))
                                                }, [ts, d("p", {
                                                    style: V({
                                                        color: I[q.value.accountLevel]
                                                    })
                                                }, [null !== q.value.accountSpentRate ? (l(),
                                                    s(E, {
                                                        key: 0
                                                    }, [r(c(q.value.accountSpentRate) + "% ", 1)], 64)) : (l(),
                                                        s(E, {
                                                            key: 1
                                                        }, [r("不限")], 64))], 4)])])),
                                                _: 1
                                            }), u(n, {
                                                effect: "dark",
                                                placement: "bottom",
                                                "popper-class": "tips-popper",
                                                content: "点击进入修改计划层级预算"
                                            }, {
                                                default: T((() => {
                                                    var e;
                                                    return [d("nav", {
                                                        onClick: t[3] || (t[3] = e => O(2))
                                                    }, [as, d("p", {
                                                        style: V({
                                                            color: I[q.value.warnCampaignLevel]
                                                        })
                                                    }, c((null == (e = q.value.warnCampaignList) ? void 0 : e.length) || 0) + "个 ", 5)])]
                                                }
                                                )),
                                                _: 1
                                            }), u(n, {
                                                effect: "dark",
                                                placement: "bottom",
                                                "popper-class": "tips-popper",
                                                content: "点击进入修改广告组层级预算"
                                            }, {
                                                default: T((() => {
                                                    var e;
                                                    return [d("nav", {
                                                        onClick: t[4] || (t[4] = e => O(3))
                                                    }, [os, d("p", {
                                                        style: V({
                                                            color: I[q.value.warnGroupLevel]
                                                        })
                                                    }, c((null == (e = q.value.warnGroupList) ? void 0 : e.length) || 0) + "个 ", 5)])]
                                                }
                                                )),
                                                _: 1
                                            })]), q.value.dataTime ? (l(),
                                                s("p", ns, " 数据更新时间：" + c(q.value.dataTime), 1)) : p("", !0)]))])])) : p("", !0), S.value ? $((l(),
                                                    L(El, {
                                                        key: 1,
                                                        ref_key: "accountBudgetRef",
                                                        ref: N,
                                                        onSuccUpdateBudget: U
                                                    }, null, 512)), [[Q, 0]]) : p("", !0), R.value ? (l(),
                                                        L(zl, {
                                                            key: 2,
                                                            ref: "planBudgetRef",
                                                            "dialog-visible": R.value,
                                                            level: _.value,
                                                            "biz-id-list": D.value,
                                                            "strategy-id": q.value.strategyId,
                                                            onHideDialog: x,
                                                            onSubmitSuccess: U
                                                        }, null, 8, ["dialog-visible", "level", "biz-id-list", "strategy-id"])) : p("", !0)], 64)
                }
        }
    }), [["__scopeId", "data-v-dcf62f93"]])
    , ls = ["id"]
    , ss = {
        key: 1,
        class: "app-user-loading"
    }
    , rs = g(a({
        name: "App",
        setup(e) {
            const t = x()
                , { getUserWhitelistNew: a, getAdConfigListNew: g } = to()
                , v = o("")
                , h = Te({
                    freezeContent: Wo,
                    cancelContent: Ko
                })
                , f = o(!0)
                , _ = o("main-max-width")
                , { accountInfo: b, alertType: k, systemLoading: S, systemLoadingMsg: C, exportSrc: R, userGuideInfo: D, curGuideInfo: N, adsSatisfactionData: O, noPassReasonInfo: M, userAdvAuth: U } = Xs("global")
                , $ = w((() => k.value ? h[k.value] : null))
                , B = w((() => M.value.isShow))
                , V = () => {
                    var e;
                    const { path: a } = t || {};
                    let o = null;
                    for (const t in D.value) {
                        if (t === `/${qn}${a}`) {
                            o = null == (e = D.value[t]) ? void 0 : e[0];
                            break
                        }
                        o = null
                    }
                    return o
                }
                ;
            H((() => {
                Ca()
            }
            )),
                n((() => {
                    hr.dispatch("global/getSysErrConfig"),
                        hr.dispatch("global/getCustomColumnList"),
                        hr.dispatch("global/getAudienceCustomColumnList"),
                        hr.dispatch("global/accountInfo"),
                        a(),
                        g(),
                        hr.dispatch("global/getAdConfigList"),
                        hr.dispatch("global/getToastPushAuth"),
                        f.value = !1,
                        q(),
                        P((() => {
                            F()
                        }
                        )),
                        hr.dispatch("global/getIndustryListCertified"),
                        hr.dispatch("global/findNewIndustry"),
                        P((() => {
                            G()
                        }
                        )),
                        bl || (new yl,
                            bl = !0)
                }
                ));
            const G = I((function () {
                if (N.value) {
                    const e = `mkt_guide_${N.value.id}`;
                    if (localStorage.getItem(e)) {
                        const e = V();
                        hr.commit("global/SET_CUR_GUIDE_INFO", e)
                    }
                    no(N.value, t.path)
                } else {
                    const e = V();
                    hr.commit("global/SET_CUR_GUIDE_INFO", e),
                        no(N.value, t.path)
                }
            }
            ), 3e3, {
                leading: !1,
                trailing: !0
            })
                , q = async () => {
                    document.addEventListener("visibilitychange", (async function () {
                        const e = b.value.uuid;
                        if ("hidden" === document.visibilityState)
                            ;
                        else {
                            await hr.dispatch("global/accountInfo").then((() => {
                                var t;
                                e !== (null == (t = b.value) ? void 0 : t.uuid) && window.location.reload()
                            }
                            )),
                                await a(),
                                await hr.dispatch("global/getToastPushAuth");
                            const t = Ea.value;
                            Ca(),
                                Ea.value !== t && window.location.reload()
                        }
                    }
                    ))
                }
                , F = () => {
                    const e = window;
                    if (e.DETECT_BROWSER && ("iOS" === e.DETECT_BROWSER.os || "Android OS" === e.DETECT_BROWSER.os)) {
                        const e = document.querySelector(".app-main");
                        e && (e.style.minHeight = "100%")
                    }
                }
                , z = () => {
                    const e = new RegExp(`^/${qn}/promotion/(plan|group|advertisement|keyword|goods)`)
                        , t = new RegExp(`^/${qn}/newpromotion/(plan|advertisement|material)`);
                    return e.test(window.location.pathname) || t.test(window.location.pathname)
                }
                ;
            return i((() => null == t ? void 0 : t.path), ((e, a) => {
                P((() => {
                    _.value = z() ? "" : "main-max-width"
                }
                )),
                    v.value = `app-main-${String(null == t ? void 0 : t.name)}`,
                    window.scrollTo(0, 0),
                    oo.clearAllGuide(),
                    P((() => {
                        G()
                    }
                    )),
                    (async () => {
                        if (Ea.value)
                            return;
                        const { advertisementId: e } = O.value || {}
                            , t = Number(localStorage.getItem("satisfaction_rating")) || 0;
                        (!t || t - +new Date > 0) && e && await hr.dispatch("global/showAdsSatisfaction")
                    }
                    )()
            }
            ), {
                immediate: !0
            }),
                (e, t) => {
                    const a = m("router-view")
                        , o = m("el-icon")
                        , n = m("el-config-provider");
                    return l(),
                        L(n, {
                            namespace: "ep",
                            locale: y(Ne)
                        }, {
                            default: T((() => [y(S) || f.value ? p("", !0) : (l(),
                                s(E, {
                                    key: 0
                                }, [u(Bo), z() && !y(Ea) ? (l(),
                                    L(Xo, {
                                        key: 0
                                    })) : p("", !0), d("main", {
                                        ref: "appMain",
                                        class: ee([[_.value, v.value], "app-main root-app"])
                                    }, [u(a), (l(!0),
                                        s(E, null, A(y(hl), ((e, t) => (l(),
                                            s("div", {
                                                key: t,
                                                id: e.flag
                                            }, null, 8, ls)))), 128)), (l(),
                                                L(W(y($))))], 2), u(Fo)], 64)), 1 == y(S) || f.value ? (l(),
                                                    s("div", ss, [u(o, {
                                                        class: "icon-loading"
                                                    }, {
                                                        default: T((() => [u(y(j))])),
                                                        _: 1
                                                    }), r(" " + c(y(C)), 1)])) : p("", !0), u(on), u(ln), u(rn), y(Ea) ? p("", !0) : (l(),
                                                        L(sl, {
                                                            key: 2
                                                        })), u(rl), u(Z, {
                                                            name: "slide"
                                                        }, {
                                                            default: T((() => [y(B) ? (l(),
                                                                L(vl, {
                                                                    key: 0,
                                                                    ref: "noPassPage"
                                                                }, null, 512)) : p("", !0)])),
                                                            _: 1
                                                        }), y(b).uuid && !y(Ea) && y(U).budgetAlarmNotice ? (l(),
                                                            L(is, {
                                                                key: 3
                                                            })) : p("", !0)])),
                            _: 1
                        }, 8, ["locale"])
                }
        }
    }), [["__scopeId", "data-v-efeecd51"]])
    , cs = (e, t, a) => {
        a ? e.use(t, a || {}) : e.use(t)
    }
    , ds = e => t => new Promise(((a, o) => {
        window.setTimeout((() => {
            a(t)
        }
        ), e)
    }
    ))
    , us = [{
        path: "/account",
        name: "account",
        meta: {
            requiresAuth: !0,
            label: "账户中心"
        },
        component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.h))), __vite__mapDeps([0, 1, 2])),
        redirect: "account/information",
        children: [...[{
            path: "contact",
            name: "contact-information",
            meta: {
                requiresAuth: !0,
                label: "联系信息"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.I))), __vite__mapDeps([0, 1, 2]))
        }], ...[{
            path: "information",
            name: "account-information",
            meta: {
                requiresAuth: !0,
                label: "账号信息"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.a))), __vite__mapDeps([0, 1, 2]))
        }, {
            path: "information-edit",
            name: "account-information-edit",
            meta: {
                requiresAuth: !0,
                label: "修改账号信息"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.E))), __vite__mapDeps([0, 1, 2]))
        }], ...[{
            path: "qualification",
            name: "advertising-qualification",
            meta: {
                requiresAuth: !0,
                label: "广告资质"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.b))), __vite__mapDeps([0, 1, 2])),
            children: []
        }], ...[{
            path: "qualification-new",
            name: "advertising-qualification-new",
            meta: {
                requiresAuth: !0,
                label: "广告资质"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.c))), __vite__mapDeps([0, 1, 2])),
            children: []
        }], {
            path: "first-entry",
            name: "first-entry",
            meta: {
                requiresAuth: !0,
                label: "首次进入"
            },
            component: () => Ue((() => import("./step.j5ovt7i2.js").then((e => e.I))), __vite__mapDeps([3, 1, 4, 2])),
            redirect: "first-entry/step-1",
            children: [{
                path: "step-1",
                name: "step-1",
                meta: {
                    requiresAuth: !0,
                    label: "签署合作协议"
                },
                component: () => Ue((() => import("./step.j5ovt7i2.js").then((e => e.S))), __vite__mapDeps([3, 1, 4, 2]))
            }, {
                path: "step-2",
                name: "step-2",
                meta: {
                    requiresAuth: !0,
                    label: "补充财务和联系人信息"
                },
                component: () => Ue((() => import("./step.j5ovt7i2.js").then((e => e.a))), __vite__mapDeps([3, 1, 4, 2]))
            }, {
                path: "step-3",
                name: "step-3",
                meta: {
                    requiresAuth: !0,
                    label: "提交广告行业资质"
                },
                component: () => Ue((() => import("./step.j5ovt7i2.js").then((e => e.b))), __vite__mapDeps([3, 1, 4, 2]))
            }]
        }, ...[{
            path: "binding-record",
            name: "binding-record",
            meta: {
                requiresAuth: !0,
                label: "绑定记录"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.f))), __vite__mapDeps([0, 1, 2]))
        }], ...[{
            path: "cooperation-agreement",
            name: "cooperation-agreement",
            meta: {
                requiresAuth: !0,
                label: "vivo营销平台合作协议"
            },
            component: () => Ue((() => import("./agreement.bvl0g1rf.js").then((e => e.C))), __vite__mapDeps([4, 1]))
        }, {
            path: "cooperation-termination-agreement",
            name: "cooperation-termination-agreement",
            meta: {
                requiresAuth: !0,
                label: "vivo营销平台合作终止协议"
            },
            component: () => Ue((() => import("./agreement.bvl0g1rf.js").then((e => e.b))), __vite__mapDeps([4, 1]))
        }], ...[{
            path: "auth-manage",
            name: "auth-manage",
            meta: {
                requiresAuth: !0,
                label: "授权管理"
            },
            component: () => Ue((() => import("./auth-manage.b8ciuq95.js")), __vite__mapDeps([5, 1]))
        }], ...[{
            path: "standard",
            name: "standard",
            meta: {
                requiresAuth: !0,
                label: "资质规范"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.g))), __vite__mapDeps([0, 1, 2]))
        }], {
            path: "update-password",
            name: "update-password",
            meta: {
                requiresAuth: !0,
                label: "修改密码"
            },
            component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.d))), __vite__mapDeps([0, 1, 2])),
            redirect: "/account/update-password/step-u-1",
            children: [{
                path: "step-u-1",
                name: "update-password-step-1",
                meta: {
                    requiresAuth: !0,
                    label: "安全验证"
                },
                component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.S))), __vite__mapDeps([0, 1, 2]))
            }, {
                path: "step-u-2",
                name: "update-password-step-2",
                meta: {
                    requiresAuth: !0,
                    label: "修改密码"
                },
                component: () => Ue((() => import("./account.hnhad62x.js").then((e => e.e))), __vite__mapDeps([0, 1, 2]))
            }]
        }, {
            path: "feedback",
            name: "feedback",
            meta: {
                requiresAuth: !0,
                label: "我的反馈"
            },
            component: () => Ue((() => import("./feedback.igdco734.js").then((e => e.I))), __vite__mapDeps([6, 1])),
            redirect: "feedback/list",
            children: [{
                path: "list",
                name: "list",
                meta: {
                    requiresAuth: !0,
                    label: "我的反馈"
                },
                component: () => Ue((() => import("./feedback.igdco734.js").then((e => e.P))), __vite__mapDeps([6, 1]))
            }, {
                path: "detail",
                name: "detail",
                meta: {
                    requiresAuth: !0,
                    label: "我的反馈"
                },
                component: () => Ue((() => import("./feedback.igdco734.js").then((e => e.D))), __vite__mapDeps([6, 1]))
            }]
        }]
    }];
const ps = new class {
    constructor() {
        t(this, "taskList"),
            t(this, "isRunning", !1),
            t(this, "runningTaskCount", 0),
            t(this, "maxTask", 3),
            t(this, "lock", !1),
            this.taskList = []
    }
    async enqueue(e, t = 10) {
        await this.acquireLock();
        let a = !1;
        for (let o = 0; o < this.taskList.length; o++)
            if (t < this.taskList[o].priority) {
                this.taskList.splice(o, 0, {
                    task: e,
                    priority: t
                }),
                    a = !0;
                break
            }
        a || this.taskList.push({
            task: e,
            priority: t
        }),
            this.queueExecute(),
            this.releaseLock()
    }
    async dequeue() {
        await this.acquireLock();
        const e = this.taskList.shift().task;
        return this.releaseLock(),
            e
    }
    async queueExecute() {
        if (!this.isRunning) {
            for (this.isRunning = !0; !this.isEmpty();) {
                if (this.runningTaskCount < this.maxTask) {
                    const t = await this.dequeue();
                    try {
                        t().then((() => {
                            this.runningTaskCount--
                        }
                        ), (() => {
                            this.runningTaskCount--
                        }
                        ))
                    } catch (e) { }
                    this.runningTaskCount++
                }
                await new Promise((e => setTimeout(e, 50)))
            }
            this.isRunning = !1
        }
    }
    isEmpty() {
        return 0 === this.taskList.length
    }
    clear() {
        this.taskList = []
    }
    async acquireLock() {
        for (; this.lock;)
            await new Promise((e => setTimeout(e, 50)));
        this.lock = !0
    }
    releaseLock() {
        this.lock = !1
    }
}
    ;
function ms(e, t, a, o = !1) {
    if (t = t || {},
        !o && (t = function (e) {
            const t = Object.keys(e);
            t.forEach((t => {
                [void 0, null, ""].includes(e[t]) && (e[t] = "空")
            }
            )),
                t.length && (e.behavior_edit_source || (e.behavior_edit_source = "广告创编"));
            if (Object.prototype.hasOwnProperty.call(e, "behavior_before") && Object.prototype.hasOwnProperty.call(e, "behavior_after")) {
                const t = e.behavior_before
                    , a = e.behavior_after;
                if (gs(t) || gs(a) || 0 === Number(t))
                    e.behavior_range = "空";
                else {
                    let o = Math.floor((a - t) / t * 1e4) / 100;
                    [NaN].includes(a - t) ? o = "空" : o > 1e5 ? o = 1e5 : o < -1e5 && (o = -1e5),
                        e.behavior_range = o
                }
            }
            return e
        }(t),
            Object.prototype.hasOwnProperty.call(t, "behavior_before") && Object.prototype.hasOwnProperty.call(t, "behavior_after") && e.includes("_operate_") && (null == t ? void 0 : t.behavior_before) === (null == t ? void 0 : t.behavior_after) && "空" === (null == t ? void 0 : t.behavior_before)))
        return;
    (a = a || {}).timestamp = +new Date;
    ps.enqueue((() => Bt(e, t, a)), 11)
}
function gs(e) {
    return [!1, !0, "", null, void 0].includes(e) || Number.isNaN(Number(e))
}
const vs = ["aikefu.vivo.com.cn", "aikefu-gateway-pre.vmic.xyz", "sockjs-node/info"]
    , hs = e => {
        var t;
        const { retCodeWhiteList: a } = null == (t = hr.state.global) ? void 0 : t.sysErrConfig;
        return !Array.isArray(a) || a.includes(`${e}`)
    }
    , fs = e => {
        var t;
        const { retMsgBlackList: a } = null == (t = hr.state.global) ? void 0 : t.sysErrConfig;
        return !!Array.isArray(a) && a.some((t => e.includes(t)))
    }
    , ys = ["retcode", "Failed to fetch", "cancel", "HTTP Status 404", "Avoided redundant navigation", "Network Error", "定向包", "Request aborted", "502 Bad Gateway", "field"]
    , _s = ["您无权访问该接口", "服务异常，请稍后重试", "Network Error", "您没有查看此数据的权限", "没有该操作", "Failed to fetch", "(setting 'status')", "Request aborted", "接口繁忙", "uploading", "ResizeObserver loop", "操作失败", "定向包", "业务异常", "Failed to execute 'setSelectionRange' on 'HTMLInputElement'", "ethereum", "与现有日限额一致,无需修改", "人群包不可用", "为保证修改成功请适当上调并重试", "import.meta", "Failed to execute 'setItem' on 'Storage'", "Script error.", "您访问该接口次数超过安全限制", "Cannot read properties of null (reading 'focus')"]
    , bs = ["bcadd38766596f5a5509"]
    , ws = window;
class Is {
    static init() {
        var e, t, a;
        var o;
        null == (e = ws.ADMONITOR) || e.init({
            projectId: "marketing-front",
            app: mr,
            env: (null == (o = window.location.host) ? void 0 : o.includes("pre")) ? "pre" : "prod",
            url: {
                TRACK_URL: {
                    dev: "http://test-ad.vivo.com.cn/bpapi/buried_point_api_web_war/buried/point/data",
                    test: "http://test-ad.vivo.com.cn/bpapi/buried/point/data",
                    pre: "https://buried-point-report-pre.vivo.com.cn/buried/point/data",
                    prod: "https://buried-point-report.vivo.com.cn/buried/point/data"
                }
            },
            errorAnalysisId: "client_exception_catch_mkt",
            useId: "",
            xhrResErrorHandler: e => {
                if (t = e.responseURL,
                    vs.some((e => t.includes(e))))
                    return {
                        isReport: !1
                    };
                var t;
                try {
                    const t = JSON.parse(e.responseText)
                        , { retcode: a, message: o } = t || {};
                    return 0 !== a && hs(a) ? fs(o) ? {
                        isReport: !1
                    } : {
                        isReport: !0
                    } : {
                        isReport: !1
                    }
                } catch (a) {
                    return {
                        isReport: !1
                    }
                }
            }
            ,
            unhandledrejectionFilter: ys,
            jsErrorFilter: _s,
            userIdFilter: bs,
            latestBehaviorsCount: 5,
            isFilterReasonEmptyData: !0
        }),
            null == (a = null == (t = ws.ADMONITOR) ? void 0 : t.errorReportAnalysis) || a.injectPositionCodeToMessage(C)
    }
    static getPositionCode(e) {
        var t, a, o;
        const n = e.retcode
            , i = e.message;
        let l = "";
        return !1 === (null == (a = null == (t = hr.state.global) ? void 0 : t.sysErrConfig) ? void 0 : a.showCode) ? "" : ((!n || hs(n) && !fs(i)) && (l = (null == (o = ws.ADMONITOR) ? void 0 : o.getPositionCode()) || ""),
            l)
    }
    static setUserId(e) {
        var t, a;
        (null == (t = ws.ADMONITOR) ? void 0 : t.setUserId) && (null == (a = ws.ADMONITOR) || a.setUserId(e))
    }
    static async initDatabase() {
        var e;
        const t = null == (e = window.MktUtils) ? void 0 : e.indexedDBManager;
        try {
            const e = new t("marketing", 2, {
                user: {
                    keyPath: "userId",
                    indexes: [{
                        name: "userId",
                        keyPath: "userId",
                        options: {
                            unique: !0
                        }
                    }]
                },
                crash_info: {
                    keyPath: "id"
                }
            });
            return await e.init(),
                e
        } catch (a) {
            return {}
        }
    }
    static async operateAnalysisInit() {
        var e, t, a, o, n;
        const i = window.sessionStorage.getItem("adm-uid") || ""
            , l = ["/marketing/account/contact", "/marketing/account/information", "/marketing/account/information-edit", "/marketing/account/qualification", "/marketing/account/qualification-new", "/marketing/account/first-entry/step-1", "/marketing/account/first-entry/step-2", "/marketing/account/first-entry/step-3", "/marketing/account/binding-record", "/marketing/account/cooperation-agreement", "/marketing/account/cooperation-termination-agreement", "/marketing/account/standard", "/marketing/account/update-password/step-u-1", "/marketing/account/update-password/step-u-2", "/marketing/account/feedback/list", "/marketing/account/feedback/detail", "/marketing/home", "/marketing/promotion/plan", "/marketing/promotion/group/group", "/marketing/promotion/advertisement/advertisement", "/marketing/promotion/goods", "/marketing/promotion/keyword", "/marketing/promotion/auto-rule", "/marketing/promotion/auto-rule/manage", "/marketing/promotion/audience-package", "/marketing/promotion/operation-log", "/marketing/promotion/wordPackage/list", "/marketing/ads/add", "/marketing/ads/edit", "/marketing/report/advert", "/marketing/report/ad-product", "/marketing/report/audience-anas", "/marketing/finance/fund", "/marketing/finance/pay", "/marketing/finance/bill", "/marketing/finance/info", "/marketing/finance/record", "/marketing/property/share/audience-package", "/marketing/property/share/creativity", "/marketing/property/share/creativity", "/marketing/property/share/crowd-package", "/marketing/property/share/landing-page", "/marketing/property/list", "/marketing/property/deeplink-manage", "/marketing/property/debug-tool", "/marketing/property/monitor-manage", "/marketing/property/convert-manage", "/marketing/property/smart-subpackage", "/marketing/property/channel", "/marketing/property/channel/manage", "/marketing/property/goods-center", "/marketing/property/goods-center/goods-list", "/marketing/property/goods-center/goods-manage", "/marketing/property/event-manage", "/marketing/property/rta-manage", "/marketing/eff/batch-add", "/marketing/tools/list", "/marketing/tools/sdk-detect", "/marketing/tools/message-subscription", "/marketing/tools/toast-settings", "/marketing/tools/ad-clean", "/marketing/newhome", "/marketing/newpromotion/plan", "/marketing/newpromotion/advertisement", "/marketing/newads/add", "/marketing/newads/edit", "/marketing/newreport/advert", "/marketing/newreport/audience-anas", "/marketing/newreport/ad-product", "/marketing/newreport/material", "/marketing/newreport/spent", "/marketing/newfinance/fund", "/marketing/newfinance/pay", "/marketing/newfinance/bill", "/marketing/newfinance/info", "/marketing/newfinance/record", "/marketing/newproperty/list", "/marketing/newproperty/rta-manage", "/marketing/newproperty/deeplink-manage", "/marketing/newproperty/channel", "/marketing/newproperty/channel/manage", "/marketing/newproperty/goods-center", "/marketing/newproperty/goods-center/goods-list", "/marketing/newproperty/goods-center/goods-manage", "/marketing/newproperty/event-manage", "/marketing/newproperty/monitor-manage", "/marketing/newproperty/word-package/list", "/marketing/newproperty/audience-template", "/marketing/newproperty/promotion-url-manage", "/marketing/newtools/list", "/marketing/newtools/message-subscription", "/marketing/newtools/operation-log"];
        const s = (null == (e = window.MktUtils) ? void 0 : e.LocalDataStorage) || {};
        await async function (e, t) {
            const a = await new Promise(((t, a) => {
                const o = indexedDB.open(e);
                o.onerror = () => a(o.error),
                    o.onsuccess = () => {
                        const e = o.result.version;
                        o.result.close(),
                            t(e)
                    }
            }
            ));
            if (a > 2)
                return !1;
            await new Promise(((o, n) => {
                const i = indexedDB.open(e, a + 1);
                i.onerror = () => n(i.error),
                    i.onupgradeneeded = async () => {
                        const e = i.result
                            , a = i.transaction;
                        if (a)
                            for (const { storeName: o, keyPath: n } of t) {
                                if (!Array.from(e.objectStoreNames).includes(o))
                                    continue;
                                const t = a.objectStore(o)
                                    , i = [];
                                await new Promise(((e, a) => {
                                    const o = t.openCursor();
                                    o.onerror = () => a(o.error),
                                        o.onsuccess = () => {
                                            const t = o.result;
                                            if (!t)
                                                return void e();
                                            const a = t.value
                                                , l = (null == a ? void 0 : a[n]) ?? t.primaryKey;
                                            i.push({
                                                key: l,
                                                value: a
                                            }),
                                                t.continue()
                                        }
                                }
                                )),
                                    e.deleteObjectStore(o),
                                    e.createObjectStore(o, {
                                        autoIncrement: !1
                                    });
                                const l = a.objectStore(o);
                                await new Promise(((e, t) => {
                                    let a = 0;
                                    const o = () => {
                                        if (a >= i.length)
                                            return void e();
                                        const { key: n, value: s } = i[a++]
                                            , r = l.put(s, n);
                                        r.onerror = () => t(r.error),
                                            r.onsuccess = () => o()
                                    }
                                        ;
                                    o()
                                }
                                ))
                            }
                        else
                            n(new Error("Upgrade transaction is missing"))
                    }
                    ,
                    i.onsuccess = () => o()
            }
            ))
        }("marketing", [{
            storeName: "user",
            keyPath: "userId"
        }]);
        const r = null == (t = null == s ? void 0 : s.init) ? void 0 : t.call(s, {
            name: "marketing",
            storeName: "user"
        });
        null == (n = null == (o = null == (a = ws.ADMONITOR) ? void 0 : a.operateAnalysis) ? void 0 : o.init) || n.call(o, {
            routeList: l,
            callback: function ({ sum: e, url: t, generateTime: a, generateHours: o }) {
                const n = t.includes("/marketing/new");
                e && ms("mkt_ad_operate_page_data", {
                    ad_operate_generate_time: a,
                    ad_operate_generate_hours: o,
                    ad_operate_count_sum: e,
                    ad_operate_page_url: t,
                    ad_operate_system: n ? "newMarketing" : "marketing"
                }, {}, !0)
            },
            userId: i,
            validTime: 7,
            localDataStorage: r,
            dbStoreName: "user",
            dataKey: "marketingOperatePageData"
        })
    }
}
const Ts = "prompt_follow_on_save";
async function ks() {
    await new Promise((e => setTimeout(e, 3e3)));
    try {
        !function () {
            const e = hr.getters["global/accountInfo"]
                , t = D().format("YYYYMMDD");
            try {
                const o = localStorage.getItem(Ts);
                if (!o)
                    return void a();
                const n = JSON.parse(o) || {}
                    , i = n[e.name];
                if (!i)
                    return void a();
                const l = i.reminds || [];
                l.push(t),
                    i.reminds = l,
                    localStorage.setItem(Ts, JSON.stringify(n))
            } catch (o) {
                a()
            }
            function a() {
                const a = {
                    [e.name]: {
                        reminds: [t]
                    }
                };
                localStorage.setItem(Ts, JSON.stringify(a))
            }
        }(),
            await ae.confirm('\n            <p>\n                建议您使用 「<span style="font-weight: bold;color:#000;">重点关注</span>」 功能向系统表达哪些创意是您重点关注或近期会高优先级投放的。\n                系统在分配资源、召回排序等场景上会综合考虑该信息。\n            </p>\n            \n            <p>\n                您可以在 「推广列表 > 广告列表」 右侧查看和使用该功能。\n            </p>\n            ', "温馨提示", {
                confirmButtonText: "前往查看",
                showCancelButton: !1,
                dangerouslyUseHTMLString: !0,
                customClass: "root-app__prompt-follow-dialog",
                confirmButtonClass: "prompt-follow-confirm-btn",
                closeOnPressEscape: !1,
                closeOnClickModal: !1
            });
        const e = vr.resolve({
            path: "/promotion/advertisement/advertisement",
            query: {
                openCreativeFollow: "true"
            }
        });
        window.open(e.href, "_blank"),
            Bt("mkt_creative_audit_quota_goToViewCreativeFocusBtnClick")
    } catch (e) { }
}
const Es = {
    tryPromptFollowOnCreativeSave: async function () {
        const e = hr.getters["global/userAdvAuth"]
            , t = hr.getters["global/accountInfo"];
        if (e.auditQuota)
            try {
                const e = localStorage.getItem(Ts);
                if (!e)
                    return void ks();
                const a = (JSON.parse(e) || {})[t.name];
                if (!a)
                    return void ks();
                if (null == a ? void 0 : a.usedFollow)
                    return;
                const o = a.reminds || []
                    , n = o[o.length - 1]
                    , i = D().format("YYYYMMDD");
                if (o.length >= 3)
                    return;
                if (n === i)
                    return;
                ks()
            } catch (a) { }
    },
    saveCurrentUserUsedFollow: function () {
        const e = hr.getters["global/accountInfo"];
        try {
            const a = localStorage.getItem(Ts);
            if (!a)
                return void t();
            const o = JSON.parse(a) || {}
                , n = o[e.name];
            if (!n)
                return void t();
            (null == n ? void 0 : n.usedFollow) || (o[e.name] = {
                usedFollow: !0
            },
                localStorage.setItem(Ts, JSON.stringify(o)))
        } catch (a) {
            t()
        }
        function t() {
            const t = {
                [e.name]: {
                    usedFollow: !0
                }
            };
            localStorage.setItem(Ts, JSON.stringify(t))
        }
    }
}
    , As = {
        mainAppWindow: window,
        getPositionCode: Is.getPositionCode,
        Guidance: lo,
        microappsRouteWhitelist: [{
            route: "/ads/batch-add",
            name: "批量创建",
            whitelist: ["batchCreate"],
            relation: ""
        }, {
            route: "/property/channel",
            name: "渠道包管理",
            whitelist: ["channelPackageFeed", "channelPackageLeague", "channelPackageStore"],
            relation: "or"
        }, {
            route: "/property/smart-subpackage",
            name: "智能分包",
            whitelist: ["smartSubpackageAccount"],
            relation: ""
        }, {
            route: "/tools/toast-settings",
            name: "安装完成提醒设置",
            auth: "hasToastPushAuth",
            independentAuth: !0,
            relation: ""
        }, {
            route: "/property/debug-tool",
            name: "回传事件联调",
            whitelist: ["dataBackDebugTool"],
            relation: ""
        }, {
            route: "/property/rta-manage",
            name: "RTA管理",
            whitelist: ["rtaManagement"],
            relation: ""
        }, {
            route: "/newproperty/rta-manage",
            name: "RTA管理",
            whitelist: ["rtaManagement"],
            relation: ""
        }, {
            route: "/newproperty/channel",
            name: "渠道包管理",
            whitelist: ["channelPackage"],
            relation: "",
            isNewAuth: !0
        }],
        mktUtils: kt,
        queueSendTrack: ms,
        queueRequest: function (e, t) {
            ps.enqueue((() => e), t || 10)
        },
        generateCustomId: function () {
            return `${+new Date}${function (e) {
                const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
                let a = "";
                for (let o = 0; o < e; o++)
                    a += t.charAt(Math.floor(62 * Math.random()));
                return a
            }(3)}`
        },
        initDatabase: Is.initDatabase,
        creativeFollowEducateCore: Es
    }
    , Ss = a({
        name: "LoadMicroApps",
        setup: e => (H((() => { }
        )),
            n((() => {
                const e = window;
                if (!e.startedMicroAppModel) {
                    e.startedMicroAppModel = !0;
                    const t = re(hl)
                        , { userAdvAuthNew: a, adConfigListNew: o } = to();
                    ((e = {}, t = []) => {
                        if (0 !== t.length) {
                            const o = [];
                            t.forEach((t => {
                                const a = Object.assign(t.props || {}, {
                                    mainProps: {
                                        ...e
                                    }
                                });
                                o.push({
                                    name: t.name,
                                    entry: t.entry,
                                    container: t.container,
                                    activeRule: t.activeRule,
                                    props: a
                                })
                            }
                            ));
                            try {
                                $e(o)
                            } catch (a) { }
                            return !0
                        }
                        return !1
                    }
                    )({
                        gsAccountInfo: () => re(hr.getters["global/accountInfo"]),
                        gsUserAdvAuth: () => re(hr.getters["global/userAdvAuth"]),
                        gsAdConfig: () => re(hr.getters["global/adConfigList"]),
                        gsUserAdvAuthNew: () => re(a.value),
                        gsAdConfigNew: () => re(o.value),
                        mainAppUtils: As
                    }, t) && Be({
                        prefetch: !0,
                        sandbox: {
                            speedy: !0
                        }
                    })
                }
            }
            )),
            M((() => { }
            )),
            (e, t) => {
                const a = m("router-view");
                return l(),
                    L(a)
            }
        )
    })
    , Cs = [{
        path: "/",
        name: "root",
        meta: {
            requiresAuth: !1
        },
        redirect: "/home"
    }, ...[...us, ...hl.map((e => ({
        path: ["home", "newhome"].includes(e.flag) ? `/${e.flag}` : `/${e.flag}/:_(.*)`,
        name: e.flag,
        meta: {
            requiresAuth: !0,
            label: e.label
        },
        component: Ss
    })))], {
        path: "/:pathMatch(.*)*",
        name: "404",
        component: () => Ue((() => Promise.resolve().then((() => kr))), void 0)
    }]
    , Ls = {
        namespaced: !0,
        state: {
            view: {}
        },
        mutations: {
            VIEW(e, t) {
                e.view = t
            }
        },
        actions: {
            async view({ commit: e }) {
                e("VIEW", await pn() || {})
            },
            async update({ commit: e }, t) {
                await mn(t),
                    e("VIEW", t)
            }
        },
        getters: {
            view: e => e.view
        }
    }
    , Rs = {
        namespaced: !0,
        state: {
            secondCompanyName: ""
        },
        mutations: {
            SECOND_COMPANY_NAME(e, t) {
                e.secondCompanyName = t
            }
        },
        actions: {
            async accountInformationModification({ commit: e }, t) {
                await ((e = {}, t = {}) => Qs.post(`${cn}/account/update`, e, {
                    params: t
                }))(t),
                    vr.push({
                        name: "account-information"
                    }),
                    C({
                        message: "提交成功！请耐心等待审核，审核结果将在1-2个工作日内邮件通知您",
                        type: "success",
                        duration: 2e3
                    })
            },
            async fetchSecondCompanyName({ commit: e }) {
                e("SECOND_COMPANY_NAME", await Qs.get(`${cn}/account/agent/company/name`) || "")
            }
        },
        getters: {
            secondCompanyName: e => e.secondCompanyName
        }
    }
    , Ps = {
        update: async ({ dispatch: e, commit: t }, { data: a, router: o, route: n }) => {
            if (await ((e = {}, t = {}) => Qs.post(`${cn}/account/ad/qualification/save`, e, {
                params: t
            }))(a),
                await e("global/accountInfo", null, {
                    root: !0
                }),
                C({
                    message: "保存广告行业资质成功！",
                    type: "success"
                }),
                "advertising-qualification" === (null == n ? void 0 : n.name))
                return t("AUDIT_STATE", 0);
            null == o || o.push({
                path: "/"
            })
        }
        ,
        find: async ({ commit: e, getters: t }) => {
            const a = await Qs.get(`${cn}/account/ad/qualification/list`);
            e("AUDIT_STATE", a.auditState);
            const o = [];
            a.qualificationList.forEach((e => {
                const a = t.typeNewList.find((t => t.industryId === e.industry1)).childIndustry.find((t => t.industryId === e.industry2))
                    , { name: n, remark: i, qualification: l } = a || {};
                e.industryName = n;
                const s = i || l;
                e.fileUrl ? (e.images = e.fileUrl.split(","),
                    e.initimages = e.fileUrl.split(",")) : e.images = [],
                    e.remark = s && s.replace(/\n/g, "<br />"),
                    o.push(e)
            }
            )),
                e("TAB_LIST", o)
        }
        ,
        findNewType: async ({ commit: e }) => {
            const t = await qt();
            (!t || Array.isArray(t) && !t.length) && C.error("投放资质新行业获取数据失败，请联系商务！"),
                e("TYPE_NEW_LIST", t || [])
        }
        ,
        selectQualification: ({ commit: e, getters: t }, a = {}) => {
            e("UPDATE_TAB_CURRENT_INDEX", t.tabList.length);
            const o = t.tabList;
            o.push({
                fileUrl: "",
                images: [],
                industryType: a.typeId,
                industryName: a.name,
                remark: a.remark,
                industry1: a.industry1,
                industry2: a.industry2
            }),
                e("TAB_LIST", o),
                e("UPDATE_SELECT_TYPE_LIST")
        }
        ,
        deleteQualification: ({ commit: e, getters: t }, a) => {
            const o = t.tabList;
            o.splice(a, 1),
                e("TAB_LIST", o),
                window.setTimeout((() => {
                    e("UPDATE_TAB_CURRENT_INDEX", a - 1 >= 0 ? a - 1 : 0),
                        e("UPDATE_SELECT_TYPE_LIST")
                }
                ), 0)
        }
        ,
        async getHighRiskList({ commit: e }) {
            e("SET_HIGH_RISK", await _n())
        },
        async queryCertification({ commit: e }) {
            e("SET_CERTIFICATION", await An() ?? {})
        }
    }
    , Ds = {
        namespaced: !0,
        state: {
            typeNewList: [],
            auditState: null,
            tabList: [],
            selectTypeList: [],
            tabCurrentIndex: 0,
            highRiskList: [],
            certificationInfo: {}
        },
        mutations: {
            AUDIT_STATE(e, t) {
                e.auditState = t
            },
            TYPE_NEW_LIST(e, t) {
                e.typeNewList = Array.isArray(t) ? t.map((e => ({
                    ...e,
                    label: e.name,
                    value: e.industryId,
                    children: Array.isArray(e.childIndustry) ? e.childIndustry.map((e => ({
                        ...e,
                        label: e.name,
                        value: e.industryId
                    }))) : []
                }))) : []
            },
            TAB_LIST(e, t) {
                e.tabList = t
            },
            UPDATE_FILE_URL: (e, { industry2: t, fileUrl: a }) => e.tabList.map((e => (e.industry2 === t && (e.fileUrl = a),
                e))),
            UPDATE_SELECT_TYPE_LIST(e) {
                e.selectTypeList = e.typeNewList.map((t => ({
                    ...t,
                    children: t.children.map((t => ({
                        ...t,
                        disabled: !!e.tabList.find((e => e.industry2 === t.industryId))
                    })))
                })))
            },
            UPDATE_TAB_CURRENT_INDEX(e, t) {
                e.tabCurrentIndex = t
            },
            SET_HIGH_RISK(e, t) {
                e.highRiskList = t
            },
            SET_CERTIFICATION(e, t = {}) {
                e.certificationInfo = t
            }
        },
        actions: Ps,
        getters: {
            auditState: e => e.auditState,
            typeNewList: e => e.typeNewList,
            tabList: e => e.tabList,
            selectTypeList: e => e.selectTypeList,
            tabCurrentIndex: e => e.tabCurrentIndex,
            highRiskList: e => e.highRiskList,
            certificationInfo: e => e.certificationInfo
        }
    }
    , Ns = {
        typeNewList: [],
        pagination: {
            pageIndex: 1,
            pageSize: 10,
            total: 0
        },
        industryList: [],
        selectTypeList: [],
        requiredQualificationList: [],
        replenishQualificationDictList: [],
        qualificationInfo: {},
        highRiskList: [],
        certificationInfo: {},
        citeOptions: [],
        tableData: []
    }
    , Os = {
        find: async ({ commit: e, getters: t }, a) => {
            const { pageIndex: o, pageSize: n } = Ns.pagination
                , i = await (e => Qs.get(`${cn}/account/advertise/qualification/page`, {
                    params: e,
                    paramsSerializer: Ga
                }))({
                    pageIndex: o,
                    pageSize: n,
                    ...a
                });
            e("SET_LIST", i)
        }
        ,
        findIndustry: async ({ commit: e, getters: t }, a) => {
            const o = await (e => Qs.get(`${cn}/account/advertise/qualification/listCertifiedIndustry`, {
                params: e
            }))(a);
            e("SET_INDUSTRY_LIST", o || [])
        }
        ,
        findNewType: async ({ commit: e }) => {
            const t = await qt();
            (!t || Array.isArray(t) && !t.length) && C.error("投放资质新行业获取数据失败，请联系商务！"),
                e("TYPE_NEW_LIST", t || [])
        }
        ,
        getQualificationDictionaryList: async ({ commit: e }, { id: t, isAdd: a }) => {
            const o = await (n = {
                industry2List: [t]
            },
                Qs.get(`${cn}/account/advertise/qualification/dictionary/list`, {
                    params: n,
                    paramsSerializer: Ga
                }));
            var n;
            (!o || Array.isArray(o) && !o.length) && C.error("获取资质字典列表失败，请联系商务！"),
                e("SET_QUALIFICATION_LIST", {
                    res: (null == o ? void 0 : o[0]) || {},
                    isAdd: a
                })
        }
        ,
        getReferenceQualificationList: async ({ commit: e }, t) => {
            const a = await (e => Qs.get(`${cn}/account/advertise/qualification/reference`, {
                params: e
            }))(t);
            e("SET_CITE_OPTIONS", a || [])
        }
        ,
        getQualificationInfo: async ({ commit: e }, t) => {
            const a = await (o = {
                advertiseQualificationId: t
            },
                Qs.get(`${cn}/account/advertise/qualification/query`, {
                    params: o
                }));
            var o;
            (!a || Array.isArray(a) && !a.length) && C.error("获取对公认证账户信息失败，请联系商务！"),
                e("SET_QUALIFICATION_INFO", a || {})
        }
        ,
        async getHighRiskList({ commit: e }) {
            e("SET_HIGH_RISK", await _n())
        },
        async queryCertification({ commit: e }) {
            e("SET_CERTIFICATION", await An() ?? {})
        },
        async editQualification({ commit: e }, t) {
            var a;
            await (a = t,
                Qs.post(`${cn}/account/advertise/qualification/edit`, a))
        },
        async addQualification({ commit: e }, t) {
            var a;
            await (a = t,
                Qs.post(`${cn}/account/advertise/qualification/add`, a))
        },
        async del({ commit: e }, t) {
            var a;
            await (a = t,
                Qs.post(`${cn}/account/advertise/qualification/delete`, a))
        }
    }
    , xs = {
        namespaced: !0,
        modules: {
            contact: Ls,
            information: Rs,
            qualification: Ds,
            qualificationNew: {
                namespaced: !0,
                state: Ns,
                mutations: {
                    TYPE_NEW_LIST(e, t) {
                        e.typeNewList = Array.isArray(t) ? t.map((e => ({
                            ...e,
                            label: e.name,
                            value: e.industryId,
                            children: Array.isArray(e.childIndustry) ? e.childIndustry.map((e => ({
                                ...e,
                                label: e.name,
                                value: e.industryId
                            }))) : []
                        }))) : []
                    },
                    SET_LIST(e, t) {
                        t && t.list ? (e.tableData = t.list,
                            e.pagination.total = t.total) : (e.tableData = [],
                                e.pagination.total = 0)
                    },
                    SET_INDUSTRY_LIST(e, t) {
                        e.industryList = t
                    },
                    SET_QUALIFICATION_INFO(e, t) {
                        e.qualificationInfo = t
                    },
                    SET_QUALIFICATION_LIST(e, { res: t, isAdd: a }) {
                        const { qualificationList: o = {} } = t;
                        null == o || o.forEach((t => {
                            var o, n;
                            const i = t.qualificationDictList.every((e => !e.availableStatus));
                            if (!a || !i)
                                if (0 === t.qualificationType) {
                                    let i = [];
                                    if (a)
                                        i = t.qualificationDictList.filter((e => e.availableStatus));
                                    else if (null == (n = null == (o = e.qualificationInfo) ? void 0 : o.qualificationList) ? void 0 : n.length) {
                                        const a = e.qualificationInfo.qualificationList;
                                        if (!t.qualificationDictList.some((e => !!a.some((t => t.qualificationId === e.qualificationId)) || t.qualificationDictList.some((e => e.availableStatus)))))
                                            return;
                                        i = t.qualificationDictList
                                    }
                                    e.requiredQualificationList.push({
                                        qualificationId: "",
                                        qualificationFileUrl: "",
                                        qualificationDictList: i
                                    })
                                } else
                                    1 === t.qualificationType && (e.replenishQualificationDictList = t.qualificationDictList)
                        }
                        ))
                    },
                    RESET_REQUIRED_QUALIFICATION(e) {
                        e.requiredQualificationList = []
                    },
                    RESET_REPLENISH_QUALIFICATION(e) {
                        e.replenishQualificationDictList = []
                    },
                    UPDATE_SELECT_TYPE_LIST(e) {
                        e.selectTypeList = e.typeNewList.map((e => ({
                            ...e,
                            children: e.children.map((e => ({
                                ...e
                            })))
                        })))
                    },
                    SET_HIGH_RISK(e, t) {
                        e.highRiskList = t
                    },
                    SET_CERTIFICATION(e, t = {}) {
                        e.certificationInfo = t
                    },
                    SET_CITE_OPTIONS(e, t = []) {
                        e.citeOptions = t.map((e => ({
                            ...e,
                            productName: [2, 3].includes(e.productType) ? `${e.appCnName}(${e.productName})` : e.productName
                        })))
                    }
                },
                actions: Os,
                getters: {
                    typeNewList: e => e.typeNewList,
                    selectTypeList: e => e.selectTypeList,
                    highRiskList: e => e.highRiskList,
                    certificationInfo: e => e.certificationInfo,
                    tableData: e => e.tableData,
                    pagination: e => e.pagination,
                    industryList: e => e.industryList,
                    requiredQualificationList: e => e.requiredQualificationList,
                    replenishQualificationDictList: e => e.replenishQualificationDictList,
                    citeOptions: e => e.citeOptions,
                    qualificationInfo: e => e.qualificationInfo
                }
            },
            firstEntry: {
                namespaced: !0,
                state: {
                    financeInfo: {},
                    contactInfo: {}
                },
                mutations: {
                    FINANCE_INFO(e, t) {
                        e.financeInfo = t
                    },
                    CONTACT_INFO(e, t) {
                        e.contactInfo = t
                    }
                },
                actions: {
                    stepOne: async ({ dispatch: e, commit: t, rootGetters: a }) => {
                        await Qs.get(`${cn}/account/sign/protocol`),
                            await e("global/accountInfo", null, {
                                root: !0
                            });
                        t("global/TARGET", a["global/accountInfo"], {
                            root: !0
                        })
                    }
                    ,
                    saveContact: (e, { contactFormData: t }) => Promise.all([mn(t), gn()]),
                    saveFinanceAndContact: async (e, { financeFormData: t, contactFormData: a }) => (await ((e = {}, t = {}) => Qs.post(`${cn}/finance/completeNew`, e, {
                        params: t
                    }))(t),
                        e.commit("FINANCE_INFO", t),
                        Promise.all([mn(a), gn()])),
                    getFinanceInfo: async ({ commit: e }, t) => {
                        const a = await Qs.get(`${cn}/finance/fetchFinance`) || {};
                        a.updateAccount = (null == a ? void 0 : a.updateAccount) || 0,
                            e("FINANCE_INFO", a || {})
                    }
                    ,
                    getContactInfo: async ({ commit: e }) => {
                        e("CONTACT_INFO", await pn() || {})
                    }
                },
                getters: {
                    financeInfo: e => e.financeInfo,
                    contactInfo: e => e.contactInfo
                }
            },
            bindingRecord: {
                namespaced: !0,
                state: {
                    dataList: []
                },
                mutations: {
                    DATA_LIST(e, t) {
                        e.dataList = t
                    }
                },
                actions: {
                    async bindingRecordList({ commit: e }) {
                        e("DATA_LIST", await Qs.get(`${cn}/account/bind/log`) || [])
                    }
                },
                getters: {
                    dataList: e => e.dataList
                }
            },
            authManage: {
                namespaced: !0,
                modules: {
                    index: {
                        namespaced: !0,
                        state: {
                            tableData: [],
                            pagination: {
                                pageIndex: 1,
                                pageSize: 10,
                                total: 0
                            },
                            filter: {
                                sortColumn: "",
                                orderBy: 1
                            }
                        },
                        mutations: {
                            SET_LIST(e, t) {
                                t && t.list ? (e.tableData = t.list,
                                    e.pagination.total = t.total) : (e.tableData = [],
                                        e.pagination.total = 0)
                            }
                        },
                        actions: {
                            async getList({ commit: e, dispatch: t, state: a, getters: o, rootGetters: n, rootState: i }, l) {
                                const s = await (e => Qs.post(`${cn}/authorization/management/list`, e))({
                                    ...a.pagination,
                                    ...a.filter
                                });
                                e("SET_LIST", s)
                            }
                        },
                        getters: {
                            tableData: e => e.tableData,
                            pagination: e => e.pagination
                        }
                    }
                }
            },
            assistant: {
                namespaced: !0,
                state: {
                    unreadNumber: 0,
                    questType: [],
                    filter: re({
                        orderBy: 1,
                        pageIndex: 1,
                        pageSize: 5,
                        sortColumn: null,
                        type: null
                    }),
                    lenovoParam: {
                        brand: "web",
                        input: "",
                        platform: "web",
                        qtype: "suggestedQuestions",
                        top: 5,
                        project_id: 100137
                    },
                    sendMessageParam: {
                        question: "",
                        userId: "",
                        sessionId: "",
                        brand: "web",
                        platform: "web",
                        project_id: 100137
                    },
                    robotList: [],
                    lenovoList: {
                        list: [],
                        title: ""
                    }
                },
                mutations: {
                    SET_UNREAD_NUMBER(e, t) {
                        e.unreadNumber = t
                    },
                    SET_QUEST_CATEGORY(e, t) {
                        e.questType = t
                    },
                    SET_QUEST_LIST(e, { queryData: t, data: a }) {
                        const { questType: o, filter: n, title: i } = t || {}
                            , { list: l, total: s } = a || {};
                        e.robotList.push({
                            questType: o,
                            queryParams: n,
                            title: i,
                            list: l,
                            total: s,
                            type: n.type
                        })
                    },
                    UPDATE_QUEST_LIST(e, { index: t, data: a }) {
                        e.robotList = e.robotList.map(((e, o) => t === o ? {
                            ...e,
                            list: a.list,
                            total: a.total
                        } : e))
                    },
                    SET_ROBOT_LIST(e, { detail: t, questType: a }) {
                        e.robotList = [...e.robotList, {
                            ...t,
                            questType: a
                        }]
                    },
                    RESET_ROBOT_LIST(e) {
                        e.robotList = []
                    },
                    TEST_SET_ROBOT_LIST(e, t) {
                        e.robotList = t || []
                    },
                    SET_ROBOT_FEEDBACK_STATUS(e, { index: t, status: a }) {
                        e.robotList = e.robotList.map(((e, o) => t === o ? {
                            ...e,
                            status: a
                        } : e))
                    },
                    SET_ROBOT_LENOVO(e, t) {
                        e.lenovoList = {
                            list: t.list,
                            title: t.title
                        }
                    }
                },
                actions: {
                    async getUnreadNumber({ commit: e }, t) {
                        var a;
                        e("SET_UNREAD_NUMBER", await (a = t,
                            Qs.get(`${cn}/feedback/countUnRead`, {
                                params: a,
                                noToastError: !0
                            })) || 0)
                    },
                    async getQuestTypeList({ commit: e }, t) {
                        const a = await (e => Qs.post(`${cn}/faqAssit/type/get`, e))(t);
                        e("SET_QUEST_CATEGORY", a || [])
                    },
                    async getPageListByRank({ commit: e }, t) {
                        const { index: a = -1, filter: o } = t
                            , n = await (i = o,
                                Qs.post(`${cn}/faqAssit/quest/pageByRank`, i));
                        var i;
                        a > -1 ? e("UPDATE_QUEST_LIST", {
                            index: a,
                            data: n
                        }) : e("SET_QUEST_LIST", {
                            queryData: t,
                            data: n
                        })
                    },
                    async getListDetail({ commit: e }, { id: t, questType: a }) {
                        const o = await (n = {
                            id: t
                        },
                            Qs.get(`${cn}/faqAssit/quest/get`, {
                                params: n
                            }));
                        var n;
                        const { answer: i, title: l } = o || {};
                        e("SET_ROBOT_LIST", {
                            detail: {
                                ...o,
                                isQuestionConfigAtMktAdmin: !0,
                                answer: i,
                                title: l && l.split("\n") || [],
                                status: 0
                            },
                            questType: a
                        })
                    },
                    async contentLenovo({ state: e, commit: t }, { questType: a, title: o, input: n }) {
                        const i = re(e.lenovoParam);
                        i.input = n;
                        const l = await (e => Qs.post(_t, e))(i);
                        l && (l.title = o,
                            t("SET_ROBOT_LENOVO", {
                                list: l,
                                title: o
                            }))
                    },
                    async sendMessage({ state: e, commit: t }, { questType: a, content: o, title: n, userId: i }) {
                        const l = re(e.sendMessageParam);
                        l.question = o,
                            l.userId = i,
                            l.sessionId = i;
                        const s = await (e => Qs.post(ft, e))(l);
                        s && t("SET_ROBOT_LIST", {
                            detail: {
                                answer: s.content || "暂时无法回答您的问题，请联系商务或运营",
                                title: n
                            },
                            questType: a
                        })
                    }
                },
                getters: {
                    unreadNumber: e => e.unreadNumber,
                    questType: e => e.questType,
                    filter: e => e.filter,
                    robotList: e => e.robotList,
                    lenovoList: e => e.lenovoList
                }
            },
            feedback: {
                namespaced: !0,
                state: {
                    feedbackConfig: {
                        feedbackType: [],
                        fileNum: 5,
                        fileSize: 50,
                        fileType: [],
                        router: []
                    },
                    tableData: {
                        list: [],
                        total: 0
                    },
                    queryParams: {
                        pageIndex: 1,
                        pageSize: 10,
                        orderBy: 1,
                        sortColumn: "createTime"
                    }
                },
                mutations: {
                    SET_CONFIG(e, t) {
                        e.feedbackConfig = t
                    },
                    SET_LIST(e, { list: t = [], total: a = 0 }) {
                        e.tableData.list = t,
                            e.tableData.total = a
                    }
                },
                actions: {
                    async getFeedbackConfig({ commit: e }) {
                        e("SET_CONFIG", await ((e = {}) => Qs.get(`${cn}/feedback/getConfig`, {
                            params: e
                        }))() || {})
                    },
                    async getList({ commit: e }, t) {
                        const a = await (e => Qs.post(`${cn}/feedback/page`, e))(t);
                        e("SET_LIST", a || {})
                    }
                },
                getters: {
                    feedbackConfig: e => e.feedbackConfig,
                    tableData: e => e.tableData,
                    queryParams: e => e.queryParams
                }
            }
        }
    };
const Ms = (e, t, a) => {
    const o = Le.service({
        lock: !0,
        text: "导出中.....",
        background: "rgba(255, 255, 255, 0.6)"
    })
        , { method: n = "GET", data: i = null, params: l = null, headers: s = {} } = a || {}
        , r = {
            ...s
        };
    let c;
    c = "POST" === n.toUpperCase() ? Ve.post(e, i || {}, {
        params: l || void 0,
        headers: r,
        responseType: "blob"
    }) : Ve.get(e, {
        params: l || void 0,
        headers: r,
        responseType: "blob"
    }),
        c.then((async e => {
            const a = e.headers["content-disposition"];
            if (a) {
                const t = decodeURIComponent((null == a ? void 0 : a.split("filename=")[1]) || "file.txt");
                !function (e, t, a) {
                    const o = new Blob([e], {
                        type: e.type || "application/octet-stream"
                    })
                        , n = URL.createObjectURL(o)
                        , i = document.createElement("a");
                    i.style.display = "none",
                        i.href = n,
                        i.download = t,
                        document.body.appendChild(i),
                        i.click(),
                        setTimeout((() => {
                            document.body.removeChild(i),
                                URL.revokeObjectURL(n),
                                a()
                        }
                        ), 100)
                }(e.data, t, (() => {
                    o.close()
                }
                ))
            } else
                try {
                    const a = await async function (e) {
                        let t;
                        if (e.size,
                            t = "undefined" != typeof Response ? await new Response(e).json() : await new Promise(((t, a) => {
                                const o = new FileReader;
                                o.readAsText(e),
                                    o.onload = () => {
                                        try {
                                            t(JSON.parse(o.result))
                                        } catch (e) {
                                            a(new Error(`解析JSON失败: ${e.message}`))
                                        }
                                    }
                            }
                            )),
                            !t || "object" != typeof t)
                            throw new Error("无效的JSON结构");
                        return t
                    }(e.data);
                    0 === a.retcode ? (C.warning(a.data || a.message),
                        t()) : C({
                            type: "error",
                            message: a.message || "导出错误"
                        }),
                        setTimeout((() => {
                            o.close()
                        }
                        ), 500)
                } catch (n) {
                    C({
                        type: "error",
                        message: "接口响应错误，无法导出，请稍后重试"
                    })
                }
        }
        )).catch((e => {
            const t = {
                dangerouslyUseHTMLString: !0,
                message: `<p>${e.message || "接口异常，请联系管理员"}</p>`,
                positionCode: Is.getPositionCode(e),
                customClass: "root-app_message-error-tips"
            };
            C.error(t)
        }
        )).finally((() => {
            o.close()
        }
        ))
}
    , Us = {
        lastProtocol: !1,
        firstUpdateState: 0,
        auditState: 0,
        balance: 0,
        balanceState: 0,
        businessLicenseNo: "",
        businessLicenseScan: "",
        category: "",
        companyName: "",
        dailyBudget: 0,
        dailyBudgetState: 0,
        dailyExpend: 0,
        disAppstoreBalance: 0,
        disFeedBalance: 0,
        disLeagueBalance: 0,
        email: "",
        hasParent: 0,
        level: 0,
        name: "",
        organization: "",
        registerSource: 0,
        showBootPage: 0,
        status: 0,
        taxCertificate: "",
        type: 0,
        uuid: "",
        website: ""
    }
    , $s = Te({
        branchName: "vivo营销平台",
        alertShow: !1,
        alertType: "",
        alertTitle: "",
        systemLoading: 1,
        systemLoadingMsg: "页面加载中...",
        accountInfo: re(Us),
        userAdvAuth: {
            yiyezhineng: !1,
            jujinmao: !0,
            cpdClickMonitorUrl: !1,
            smartBidChart: !1,
            rtb: !1,
            dpa: !1,
            getUserWhitelist: !1
        },
        isInitUserAdvAuth: !1,
        adConfigList: {
            ocpcCustomAliveConversionPriceAdsNetMin: .3,
            ocpcCustomAliveConversionPriceVivoMin: .3,
            ocpcConversionFilterCycle: "",
            secondCvTypeCascade: "",
            intelligentExtensionMutexCvType: "",
            apkMaxSize: 0,
            adGroupBidChangeTime: 2,
            advertiserWordMaxCount: 20,
            appStoreOpenNorm: null,
            campaignDailyBudgetChangeThreshold: 100,
            campaignDailyBudgetChangeTime: 2,
            campaignDailyBudgetLessThanDaySpent: 200,
            campaignDailyBudgetMax: 1e7,
            campaignDailyBudgetMin: 200,
            cpcPriceAdsNetMin: .1,
            cpcPriceVivoMin: .3,
            cpdPriceAppMin: 1.5,
            cpdPriceGameMin: 3,
            cpmPriceAdsNetMin: 6,
            cpmPriceVivoMin: 6,
            groupDailyBudgetChangeThreshold: 100,
            groupDailyBudgetChangeTime: 2,
            groupDailyBudgetLessThanDaySpent: 200,
            groupDailyBudgetMax: 1e7,
            groupDailyBudgetMin: 200,
            ocpcConversionPriceAdsNetMin: .3,
            ocpcConversionPriceVivoMin: .3,
            ocpcDownloadConversionPriceAdsNetMin: .1,
            ocpcPriceAdsNetMin: .1,
            ocpcPriceVivoMin: .3,
            rtbRisePercentSwitch: 0,
            ocpc3PriceMin: 1,
            ocpc3PriceMax: 99,
            ocpcDownloadPromptSwitch: 0,
            industrySwitch: 0,
            cvType6ActiveValue: 0,
            recommendedWordMainSwitch: 0,
            suggestedBidSwitch: 0,
            wordBidTime: 0,
            queryGeneralSwitchMaxSize: 10,
            cpdClickMonitorUrlAlert: "",
            cpdClickMonitorUrlCheck: ""
        },
        messageListShow: !1,
        messageList: {
            list: [],
            total: 0
        },
        messageCount: "",
        messageListFilters: {
            pageIndex: 1,
            pageSize: 10,
            msgType: "",
            readFlag: "",
            excludeBizTypes: "207"
        },
        exportSrc: "",
        hasNewTask: !1,
        showTaskList: !1,
        taskList: [],
        copyTaskIdList: [],
        hasNewCopyTask: !1,
        taskCenterHandleIdList: [],
        queryInfo: [],
        noticed: !1,
        announcement: null,
        customColumnList: [],
        audienceCustomColumnList: [],
        appScrollbarRef: null,
        newIndustryList: [],
        userGuideInfo: "",
        curGuideInfo: "",
        sysErrConfig: {
            showCode: void 0,
            retCodeWhiteList: void 0,
            retMsgBlackList: void 0
        },
        hasToastPushAuth: !1,
        showSatisfactionRating: !1,
        adsSatisfactionData: {},
        hasPropertyAuth: !1,
        noPassReasonInfo: {
            isShow: !1,
            creativeInfo: {},
            isShowToModify: !0
        },
        listCertified: [],
        isUpdateBudgetNotice: !1
    })
    , Bs = {
        ABNORMAL_DIALOG(e, t) {
            e.alertShow = t.isShow,
                e.alertType = t.alertType,
                e.alertTitle = t.alertTitle
        },
        SEO_TITLE(e, t) {
            document.title = t ? `${e.branchName}-${t}` : `${e.branchName}`
        },
        ACCOUNT_INFO(e, t) {
            e.accountInfo = t,
                window.sessionStorage.setItem("adm-uid", (null == t ? void 0 : t.uuid) || ""),
                window.sessionStorage.setItem("adm-uname", (null == t ? void 0 : t.name) || ""),
                mr.config.globalProperties.$setGlobalState({
                    gsAccountInfo: t
                })
        },
        TARGET(e, t) {
            var a, o, n;
            if (e.alertShow)
                return;
            if (!t || !t.uuid)
                return null == (o = null == (a = mr.config.globalProperties) ? void 0 : a.$cookies) || o.remove(vt, {
                    domain: gt
                }),
                    void (0 === window.location.pathname.indexOf("/login") || (window.location.href = "/login"));
            const { $utils: i } = (null == (n = null == mr ? void 0 : mr.config) ? void 0 : n.globalProperties) || {};
            if (1 !== t.platform)
                switch (t.registerSource) {
                    case 1:
                        window.location.href = i.getURL("DEV_SITE");
                        break;
                    case 2:
                        window.location.href = i.getURL(3 === t.level ? "CPD_SITE" : "ID_SITE");
                        break;
                    case 3:
                        window.location.href = i.getURL(3 === t.level ? "E_SITE" : "ID_SITE");
                        break;
                    default:
                        window.location.href = i.getURL("ID_SITE")
                }
            else
                switch (t.status) {
                    case 0:
                        window.location.href = "/subject-qualification-add";
                        break;
                    case 1:
                    case 3:
                        window.location.href = "/subject-qualification-edit";
                        break;
                    case 2:
                    case 6:
                        if (!t.lastProtocol) {
                            vr.push({
                                name: "step-1"
                            });
                            break
                        }
                        if (1 === t.firstUpdateState || !(t.industry1 && t.industry2 || t.adIndustry1 && t.adIndustry2)) {
                            vr.push({
                                name: "step-2"
                            });
                            break
                        }
                        if (window.location.href.indexOf("step-1") > -1 || window.location.href.indexOf("step-2") > -1) {
                            vr.push({
                                path: "/"
                            });
                            break
                        }
                        if (window.location.href.indexOf("step-3") > -1 && t.auditState > -1) {
                            vr.push({
                                path: "/"
                            });
                            break
                        }
                }
        },
        USER_WHITELIST(e, t) {
            e.userAdvAuth = t,
                mr.config.globalProperties.$setGlobalState({
                    gsUserAdvAuth: t
                })
        },
        SET_AD_CONFIG_LIST(e, t) {
            e.adConfigList = t,
                mr.config.globalProperties.$setGlobalState({
                    gsAdConfig: t
                })
        },
        UPDATE_MESSAGE_LIST_STATE(e, t) {
            e.messageListShow = t
        },
        UPDATE_MESSAGE_COUNT(e, t) {
            e.messageCount = t
        },
        UPDATE_MESSAGE_LIST(e, t) {
            e.messageList.list = t.list || [],
                e.messageList.total = t.total || 0
        },
        UPDATE_MESSAGE_FILTERS(e, t) {
            e.messageListFilters = Object.assign({}, e.messageListFilters, t)
        },
        SET_SYSTEM_LOADING_RESULT(e, t) {
            e.systemLoading = 0 === t.systemLoading ? 0 : 1,
                e.systemLoadingMsg = t.systemLoadingMsg || e.systemLoadingMsg
        },
        SET_EXPORT_SRC(e, t) {
            e.exportSrc = t
        },
        UPDATE_DOWNLOAD_TASK_STATE(e, { key: t, flag: a }) {
            e[t] = a
        },
        UPDATE_COPY_TASK_STATE(e, { key: t, flag: a }) {
            e[t] = a
        },
        SET_TASK_LIST(e, { list: t, index: a }) {
            a >= 0 ? e.taskList[a] = t : e.taskList = t
        },
        SET_COPY_TASK_ID_LIST(e, t) {
            Array.isArray(t) ? e.copyTaskIdList = Array.from(new Set(t)) : e.copyTaskIdList = Array.from(new Set([...e.copyTaskIdList, t]))
        },
        SET_TASK_CENTER_HANDLE_ID_LIST(e, t) {
            Array.isArray(t) ? e.taskCenterHandleIdList = Array.from(new Set(t)) : e.taskCenterHandleIdList = Array.from(new Set([...e.taskCenterHandleIdList, t]))
        },
        SET_QUERY_INFO(e, t) {
            e.queryInfo = t
        },
        SET_NOTTICED(e, t) {
            e.noticed = t
        },
        SET_ANNOUNCEMENT(e, t) {
            e.announcement = t
        },
        SET_CUSTOM_COLUMN_LIST(e, t) {
            e.customColumnList = t
        },
        SET_AUDIENCE_CUSTOM_COLUMN_LIST(e, t) {
            e.audienceCustomColumnList = t
        },
        SET_APP_SCROLLBAL_REF(e, t) {
            e.appScrollbarRef = t
        },
        SET_USER_GUIDE_INFO(e, t) {
            e.userGuideInfo = t
        },
        SET_CUR_GUIDE_INFO(e, t) {
            e.curGuideInfo = t
        },
        SET_NEW_INDUSTRY(e, t) {
            e.newIndustryList = Array.isArray(t) ? t.map((e => ({
                ...e,
                label: e.name,
                value: e.industryId,
                children: Array.isArray(e.childIndustry) ? e.childIndustry.map((e => ({
                    ...e,
                    label: e.name,
                    value: e.industryId
                }))) : []
            }))) : []
        },
        SET_SYS_ERR_CONFIG(e, t) {
            Object.assign(e.sysErrConfig, {
                showCode: t.showCode,
                retMsgBlackList: t.retmsgBlackList,
                retCodeWhiteList: t.retcodeWhiteList
            })
        },
        SET_HAS_TOAST_PUSH_AUTH(e, t) {
            e.hasToastPushAuth = t
        },
        SET_HAS_PROPERTY_AUTH(e, t) {
            e.hasPropertyAuth = t
        },
        SET_SATISFACTION_RATING(e, t) {
            e.showSatisfactionRating = t
        },
        SET_ADS_SATISFACTION_DATA(e, t) {
            e.adsSatisfactionData = t
        },
        SET_NO_PASS(e, t) {
            Object.assign(e.noPassReasonInfo, t)
        },
        SET_INDUSTRY_LIST_CERTIFIED(e, t) {
            e.listCertified = t
        },
        SET_IS_UPDATE_BUDGET_NOTICE(e, t) {
            e.isUpdateBudgetNotice = t
        },
        SET_MESSAGE_LIST_FILTERS_INDEX(e, t) {
            e.messageListFilters.pageIndex = t
        }
    }
    , Vs = {
        accountInfo: async ({ commit: e, dispatch: t }) => {
            try {
                e("ACCOUNT_INFO", await ((e = {}) => Qs.get(`${Gt}/account/fetch`, {
                    params: e
                }))() || {}),
                    await t("getUserWhitelist"),
                    e("SET_SYSTEM_LOADING_RESULT", {
                        systemLoading: 0
                    }),
                    Is.setUserId(window.sessionStorage.getItem("adm-uid")),
                    null == Is || Is.operateAnalysisInit()
            } catch (a) {
                e("SET_SYSTEM_LOADING_RESULT", {
                    systemLoadingMsg: a.message || "接口返回异常，请联系管理员。"
                })
            }
        }
        ,
        logout: async ({ commit: e }) => {
            var t, a, o;
            await ((e = {}) => Qs.post(`${Gt}/account/logout`, e))();
            const n = re(Us);
            null == (o = null == (a = null == (t = null == mr ? void 0 : mr.config) ? void 0 : t.globalProperties) ? void 0 : a.$cookies) || o.remove(vt, {
                domain: gt
            }),
                e("ACCOUNT_INFO", n),
                e("TARGET", n),
                C.success("退出登录!")
        }
        ,
        updateBudget: async ({ dispatch: e }, t) => {
            await Ht(t),
                e("accountInfo")
        }
        ,
        getUserWhitelist: async ({ commit: e, state: t }, a = {}) => {
            const o = await ((e = {}) => Qs.get(`${Gt}/ad/whitelist/list`, {
                params: e
            }))({
                packageName: ""
            });
            t.isInitUserAdvAuth ? JSON.stringify(o) !== JSON.stringify(t.userAdvAuth) && window.location.reload() : (e("USER_WHITELIST", o),
                t.isInitUserAdvAuth = !0)
        }
        ,
        getAdConfigList: async ({ commit: e, state: t }) => {
            const a = await ((e = {}) => Qs.get(`${Gt}/ad/config/list`, {
                params: e
            }))();
            return e("SET_AD_CONFIG_LIST", a),
                a
        }
        ,
        getUnreadMsg: async ({ commit: e, state: t }) => {
            const a = {
                excludeBizTypes: "207"
            };
            Sa() && (a.isNewVersion = 1);
            const o = await (e => Qs.get(`${Gt}/msg/unread`, {
                params: e
            }))(a);
            let n = "";
            n = o.threshold && o.all ? o.all < o.threshold ? o.all : `${o.threshold}+` : o.all || "",
                e("UPDATE_MESSAGE_COUNT", n)
        }
        ,
        getMsgList: async ({ commit: e, getters: t }, a) => {
            const o = Object.assign({}, t.messageFilters);
            o.msgCategory = "2" === o.msgType || "3" === o.msgType ? 2 : o.msgType,
                Sa() && (o.isNewVersion = 1);
            const n = await (e => Qs.get(`${Gt}/msg/page`, {
                params: e
            }))(o);
            e("UPDATE_MESSAGE_LIST", n || {})
        }
        ,
        getMsgDetail: async ({ dispatch: e }, t) => {
            const a = await (e => Qs.get(`${Gt}/msg/read`, {
                params: e
            }))(t);
            return e("getUnreadMsg"),
                a
        }
        ,
        deleteMsg: async ({ dispatch: e }, t) => {
            await (e => Qs.get(`${Gt}/msg/del`, {
                params: e
            }))(t),
                e("getMsgList")
        }
        ,
        setExportSrc: ({ commit: e }, { exportSrc: t, exportData: a }) => {
            let o = {
                method: "GET",
                data: null,
                params: null,
                headers: {}
            };
            Ge(a) || (o = {
                method: "POST",
                data: a,
                params: null,
                headers: {}
            }),
                Ms(t, (() => {
                    e("UPDATE_DOWNLOAD_TASK_STATE", {
                        key: "hasNewTask",
                        flag: !0
                    })
                }
                ), o),
                e("SET_EXPORT_SRC", t)
        }
        ,
        async getTaskList({ commit: e }) {
            let t = [];
            t = Sa() ? await ((e = {}) => Qs.get(`${Gt}/v1/excel/export/listRecords`, {
                params: e
            }))() : await ((e = {}) => Qs.get(`${Gt}/excel/export/listRecords`, {
                params: e
            }))(),
                e("SET_TASK_LIST", {
                    list: t || []
                })
        },
        async addCopyTask({ commit: e }, t) {
            var a;
            e("SET_COPY_TASK_ID_LIST", await (a = t,
                Qs.post(`${Gt}/ad/copy/addCopyTask`, a)))
        },
        async getQueryNoticed({ commit: e, state: t }) {
            e("SET_NOTTICED", await ((e = {}) => Qs.get(`${Gt}/img/video/query/noticed`, {
                params: e
            }))())
        },
        async getQueryInfo({ commit: e, state: t }, a) {
            const o = await (e => Qs.get(`${Gt}/img/video/query/info`, {
                params: e
            }))(a);
            e("SET_QUERY_INFO", o)
        },
        async queryLatestAnnouncement({ commit: e }) {
            const t = await ((e = {}) => Qs.get(`${Gt}/announcement/queryLatestAnnouncement`, {
                params: e
            }))({
                pushSystem: Sa() ? 1 : 0
            });
            t && t.content && t.content.includes("\n") && (t.content = t.content.replaceAll(/\n/g, "<br />")),
                e("SET_ANNOUNCEMENT", t)
        },
        queryQualificationAnnouncement: async ({ commit: e }) => await Qs.get(`${Gt}/account/advertise/qualification/checkNotice`),
        async getCustomColumnList({ commit: e, state: t }) {
            const a = await Jt();
            Array.isArray(a) ? (a.forEach((e => {
                e.list.forEach((e => {
                    e.default = e.defaults
                }
                ))
            }
            )),
                e("SET_CUSTOM_COLUMN_LIST", a)) : e("SET_CUSTOM_COLUMN_LIST", [])
        },
        async getAudienceCustomColumnList({ commit: e, state: t }) {
            const a = await Jt({
                type: 2
            });
            Array.isArray(a) ? (a.forEach((e => {
                e.list.forEach((e => {
                    e.default = e.defaults
                }
                ))
            }
            )),
                e("SET_AUDIENCE_CUSTOM_COLUMN_LIST", a)) : e("SET_AUDIENCE_CUSTOM_COLUMN_LIST", [])
        },
        async getGuideBySiteCode({ commit: e, state: t }) {
            var a;
            e("SET_USER_GUIDE_INFO", await (a = {
                siteCode: "mkt-promotion"
            },
                Qs.get(`${Gt}/guide/getBySiteCode`, {
                    params: a
                })))
        },
        findNewIndustry: async ({ commit: e }) => {
            const t = await qt();
            Array.isArray(t) && !t.length && C.error("新行业获取数据失败，请联系商务！"),
                e("SET_NEW_INDUSTRY", t || [])
        }
        ,
        getIndustryListCertified: async ({ commit: e }) => {
            e("SET_INDUSTRY_LIST_CERTIFIED", await Qs.get(`${Gt}/account/ad/qualification/listCertified`) || [])
        }
        ,
        getSysErrConfig: async ({ commit: e }) => {
            e("SET_SYS_ERR_CONFIG", await ((e = {}) => Qs.get(`${Gt}/config/sysErr`, {
                params: e
            }))() || {})
        }
        ,
        getToastPushAuth: async ({ commit: e }) => {
            e("SET_HAS_TOAST_PUSH_AUTH", await ((e = {}) => Qs.get(`${Gt}/notification/config/checkAuthority`, {
                params: e
            }))())
        }
        ,
        async showAdsSatisfaction({ commit: e }) {
            const t = await Qs.get(`${Gt}/advertise-satisfaction/isShow`);
            return e("SET_SATISFACTION_RATING", t),
                t
        },
        getPropertyAuth: async ({ commit: e }) => {
            const t = await ((e = {}) => Qs.get(`${Gt}/ad/whitelist/agent/list`, {
                params: e
            }))();
            e("SET_HAS_PROPERTY_AUTH", null == t ? void 0 : t.assetsShare)
        }
    }
    , Gs = {
        account: xs,
        global: {
            namespaced: !0,
            state: $s,
            mutations: Bs,
            actions: Vs,
            getters: {
                accountInfo: e => e.accountInfo,
                userAdvAuth: e => e.userAdvAuth,
                adConfigList: e => e.adConfigList,
                messageListShow: e => e.messageListShow,
                messageCount: e => e.messageCount,
                messageList: e => e.messageList,
                messageFilters: e => e.messageListFilters,
                alertShow: e => e.alertShow,
                alertType: e => e.alertType,
                alertTitle: e => e.alertTitle,
                systemLoading: e => e.systemLoading,
                systemLoadingMsg: e => e.systemLoadingMsg,
                exportSrc: e => e.exportSrc,
                hasNewTask: e => e.hasNewTask,
                showTaskList: e => e.showTaskList,
                taskList: e => e.taskList,
                copyTaskIdList: e => e.copyTaskIdList,
                hasNewCopyTask: e => e.hasNewCopyTask,
                taskCenterHandleIdList: e => e.taskCenterHandleIdList,
                queryInfo: e => e.queryInfo,
                noticed: e => e.noticed,
                announcement: e => e.announcement,
                customColumnList: e => e.customColumnList,
                audienceCustomColumnList: e => e.audienceCustomColumnList,
                appScrollbarRef: e => e.appScrollbarRef,
                userGuideInfo: e => e.userGuideInfo,
                curGuideInfo: e => e.curGuideInfo,
                newIndustryList: e => e.newIndustryList,
                sysErrConfig: e => e.sysErrConfig,
                hasToastPushAuth: e => e.hasToastPushAuth,
                showSatisfactionRating: e => e.showSatisfactionRating,
                adsSatisfactionData: e => e.adsSatisfactionData,
                hasPropertyAuth: e => e.hasPropertyAuth,
                noPassReasonInfo: e => e.noPassReasonInfo,
                listCertified: e => e.listCertified,
                isUpdateBudgetNotice: e => e.isUpdateBudgetNotice
            }
        }
    };
qe.configure({
    showSpinner: !1
});
const qs = e => ("Error: Network Error" === e.toString() && Ys("断网啦！"),
    Promise.reject(e))
    , Hs = e => (function (e) {
        const t = Date.now();
        e.params ? e.params = Object.assign({}, e.params, {
            timestamp: t
        }) : e.params = {
            timestamp: t
        }
    }(e),
        e.validateStatus = e => !0,
        e)
    , js = (e, t) => {
        var a, o, n, i, l, s, r, c;
        if ((null == (a = t.config.url) ? void 0 : a.indexOf(ht)) > -1 || (null == (o = t.config.url) ? void 0 : o.indexOf(ft)) > -1)
            return e || {};
        if ((null == (n = t.config.url) ? void 0 : n.indexOf(yt)) > -1 || (null == (i = t.config.url) ? void 0 : i.indexOf(_t)) > -1)
            return e || [];
        if ([mt].includes(e.retcode))
            return Promise.reject(e);
        switch (e.retcode) {
            case 0:
                return void 0 !== e.data ? e.data : {};
            case 10025:
                return null == (s = null == (l = null == mr ? void 0 : mr.config.globalProperties) ? void 0 : l.$cookies) || s.remove(vt, {
                    domain: gt
                }),
                    window.location.href = "/login",
                    !1;
            case 10026:
                return null == (c = null == (r = null == mr ? void 0 : mr.config.globalProperties) ? void 0 : r.$cookies) || c.remove(vt, {
                    domain: gt
                }),
                    window.location.href = "/login",
                    !1;
            case 10027:
                return C.warning(e.message || "您没有营销平台登录权限，请联系商务处理。"),
                    Promise.reject(e);
            case 103:
                hr.commit("global/ABNORMAL_DIALOG", {
                    isShow: !0,
                    alertType: "freezeContent",
                    alertTitle: e.message
                });
                break;
            case 102:
                hr.commit("global/ABNORMAL_DIALOG", {
                    isShow: !0,
                    alertType: "cancelContent",
                    alertTitle: e.message
                });
                break;
            case 709:
                return !!e.data && e.data.map((t => ({
                    ...t,
                    failMsg: e.message,
                    status: 3
                })));
            default:
                if (!t.config.noToastError) {
                    const t = e.message || "接口异常，请联系管理员";
                    if (t.indexOf("<br>")) {
                        const a = t.split("<br>")
                            , o = {
                                dangerouslyUseHTMLString: !0,
                                message: `<p>${a.length > 5 ? a.splice(0, 5).join("</p><p>") : a.join("</p><p>")}</p>`,
                                positionCode: Is.getPositionCode(e),
                                customClass: "root-app_message-error-tips"
                            };
                        C.error(o)
                    } else
                        Ys(t)
                }
                return Promise.reject(e)
        }
    }
    , Fs = (e, t, a, o = {
        config: {}
    }) => {
        var n;
        0 === e.retcode ? t && t(e.data) : (a && a(e),
            null == (n = js(e, o)) || n.catch(console.log))
    }
    , zs = e => ("Error: Network Error" === e.toString() && Ys("断网啦！"),
        Promise.reject(e))
    , Ws = HTMLHeadElement.prototype.appendChild
    , Zs = ["/home", "/promotion", "/report", "/finance", "/tools"]
    , Ks = e => Zs.some((t => e.startsWith(t)));
function Ys(e) {
    ae({
        type: "error",
        title: "错误提示",
        message: e,
        cancelButtonText: "关闭"
    })
}
const Js = Object.freeze(Object.defineProperty({
    __proto__: null,
    ajaxRequestReject: qs,
    ajaxRequestResolve: Hs,
    ajaxResponseReject: zs,
    ajaxResponseResolve: js,
    ajaxUpload: Fs,
    routerAfterEach: (e, t) => {
        qe.done();
        try {
            !function (e, t) {
                if (e.path === t.path || e.path.endsWith("/"))
                    return;
                try {
                    const t = function (e) {
                        const t = [{
                            pattern: "/promotion/group/",
                            val: "/promotion/group/group"
                        }, {
                            pattern: "/promotion/advertisement/",
                            val: "/promotion/advertisement/advertisement"
                        }, {
                            pattern: "/ads/edit/",
                            val: "/ads/edit"
                        }, {
                            pattern: "/ads/add/",
                            val: "/ads/add"
                        }];
                        for (const a of t)
                            if (e.includes(a.pattern))
                                return a.val;
                        return e
                    }(e.path)
                        , a = {
                            page_url: t
                        };
                    let o = Sa();
                    !o || t.startsWith("/new") || t.startsWith("/account") || (o = !1),
                        Bt(o ? "mkt_new_page_exposure" : "mkt_page_exposure", a),
                        setTimeout((() => {
                            const e = hr.getters["global/userAdvAuth"];
                            (null == e ? void 0 : e.newVersionRight) && Bt("mkt_new_switch_version_btn_exposure", {
                                common_type: o ? "返回旧版" : "体验新版"
                            })
                        }
                        ), 1e3)
                } catch (a) { }
            }(e, t),
                ae.close()
        } catch (a) { }
    }
    ,
    routerBeforeEach: async (e, t, a) => {
        qe.start(),
            e.meta.requiresAuth,
            Ks(t.path) && !Ks(e.path) && (HTMLHeadElement.prototype.appendChild = Ws),
            /^\/account?/.test(e.path) && hr.commit("global/SEO_TITLE", e.meta.label);
        const o = Sa()
            , n = e.fullPath.startsWith("/new");
        let i = null;
        if (n && (await hr.dispatch("global/getUserWhitelist"),
            i = hr.getters["global/userAdvAuth"],
            !i.newVersionRight))
            return La("old"),
                void ae({
                    type: "warning",
                    message: "暂无新版权限，请联系商务处理",
                    cancelButtonText: "关闭",
                    closeOnClickModal: !1,
                    callback: () => {
                        location.replace(`//${location.host}/marketing/home`)
                    }
                });
        if (!Pa(e.fullPath) && (!n && o || n && !o)) {
            const t = Ra(n && !o ? "old" : "new", e.fullPath);
            return void a({
                path: t
            })
        }
        function l() {
            ae({
                type: "warning",
                message: "暂无当前页面权限，请联系商务处理",
                cancelButtonText: "关闭",
                closeOnClickModal: !1,
                callback: () => {
                    a({
                        path: t.path
                    }),
                        "/" !== t.path && location.reload()
                }
            })
        }
        if (Tt.map((e => e.route)).some((t => e.path.startsWith(t)))) {
            const t = Tt.find((t => e.path.startsWith(t.route)));
            if (null == t ? void 0 : t.isNewAuth) {
                const { getUserWhitelistNew: e, userAdvAuthNew: o } = to();
                return await e(),
                    o.value[t.whitelist[0]] ? void a() : l()
            }
            i || (await hr.dispatch("global/getUserWhitelist"),
                i = hr.getters["global/userAdvAuth"]);
            const o = ((e = "", t = {}) => Lt(e, t, Tt))(e.path, i);
            if (!o)
                return l();
            a()
        } else
            a()
    }
}, Symbol.toStringTag, {
    value: "Module"
}))
    , Qs = (() => {
        const e = Ve.create({
            headers: {
                "X-Requested-With": "XMLHttpRequest"
            },
            withCredentials: !1
        });
        return e.interceptors.request.use((e => Hs ? Hs(e) : e), (e => qs ? qs(e) : Promise.reject(e))),
            e.interceptors.response.use((e => js ? js(e.data, e) : e.data), (e => zs ? zs(e) : Promise.reject(e))),
            e
    }
    )()
    , Xs = e => {
        const t = S();
        return Object.fromEntries(Object.keys(t.getters).filter((t => 0 === t.indexOf(`${e}/`))).map((a => [a.split(`${e}/`)[1], w((() => t.getters[`${a}`]))])))
    }
    , er = {
        key: 0,
        src: "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='12'%20cy='12'%20r='12'%20fill='%23415FFF'%20fill-opacity='0.1'/%3e%3crect%20x='5.71387'%20y='11.9238'%20width='1.77778'%20height='7.11111'%20rx='0.888889'%20transform='rotate(-45%205.71387%2011.9238)'%20fill='%23415FFF'/%3e%3crect%20x='9.48535'%20y='15.6953'%20width='10.6667'%20height='1.77778'%20rx='0.888889'%20transform='rotate(-45%209.48535%2015.6953)'%20fill='%23415FFF'/%3e%3c/svg%3e"
    }
    , tr = {
        key: 1,
        class: "number"
    }
    , ar = [g(a({
        name: "GlobalNotice",
        props: {
            type: {
                type: String,
                default: ""
            },
            text: {
                type: Object,
                default: () => ({
                    start: "",
                    status: "",
                    end: ""
                })
            }
        },
        setup(e) {
            const t = e
                , { type: a, text: o } = f(t)
                , n = w((() => !!a.value && `notice-${a.value}`));
            return (e, t) => y(a) ? (l(),
                s("div", {
                    key: 0,
                    class: ee(["notice", y(n)])
                }, [d("p", null, [r(c(y(o).start) + " ", 1), d("span", null, c(y(o).status), 1), r(" " + c(y(o).end), 1)])], 2)) : p("", !0)
        }
    }), [["__scopeId", "data-v-fc00569b"]]), g(a({
        name: "StepsBar",
        props: {
            active: {
                type: Number,
                default: 0
            },
            width: {
                type: Number,
                default: 0
            }
        },
        emits: ["change"],
        setup(e, { expose: t, emit: a }) {
            const n = e
                , { active: r, width: c } = f(n)
                , d = o([]);
            return i((() => r.value), ((e, t) => {
                a("change", e, t)
            }
            )),
                t({
                    steps: d,
                    active: r
                }),
                (e, t) => (l(),
                    s("ul", {
                        class: "steps-bar",
                        style: V({
                            padding: y(c) ? `0 calc((100% - ${y(c)}px) / 2)` : "auto"
                        })
                    }, [ne(e.$slots, "default", {}, void 0, !0)], 4))
        }
    }), [["__scopeId", "data-v-b4e4bd59"]]), g(a({
        name: "StepBar",
        props: {
            title: {
                type: String,
                default: ""
            },
            stepIndex: {
                type: Number,
                default: -1
            },
            icon: {
                type: String,
                default: ""
            },
            description: {
                type: String,
                default: ""
            }
        },
        setup(e) {
            const t = e
                , a = K()
                , { title: n, stepIndex: i, icon: r, description: g } = f(t);
            o(-1);
            const v = w((() => {
                var e, t, o, l;
                const s = null == (t = null == (e = null == a ? void 0 : a.parent) ? void 0 : e.exposed) ? void 0 : t.steps.value
                    , r = null == (l = null == (o = null == a ? void 0 : a.parent) ? void 0 : o.exposed) ? void 0 : l.active.value
                    , c = s.indexOf(`${i.value}-${n.value}`);
                return r === c ? "select" : c < r ? "finish" : "disabled"
            }
            ))
                , h = w((() => {
                    var e, t;
                    return 100 / ((null == (t = null == (e = null == a ? void 0 : a.parent) ? void 0 : e.exposed) ? void 0 : t.steps.value) || []).length + "%"
                }
                ))
                , _ = w((() => {
                    var e, t;
                    return i.value < (null == (t = null == (e = null == a ? void 0 : a.parent) ? void 0 : e.exposed) ? void 0 : t.steps.value.length) && i.value > 0
                }
                ));
            return H((() => {
                var e, t;
                null == (t = null == (e = null == a ? void 0 : a.parent) ? void 0 : e.exposed) || t.steps.value.push(`${i.value}-${n.value}`)
            }
            )),
                B((() => {
                    var e, t;
                    const o = null == (t = null == (e = null == a ? void 0 : a.parent) ? void 0 : e.exposed) ? void 0 : t.steps.value
                        , l = o.indexOf(`${i.value}-${n.value}`);
                    l >= 0 && o.splice(l, 1)
                }
                )),
                (e, t) => {
                    const a = m("el-icon");
                    return l(),
                        s("li", {
                            class: ee(["step-bar", y(v)]),
                            style: V({
                                width: y(h)
                            })
                        }, ["finish" === y(v) ? (l(),
                            s("img", er)) : (l(),
                                s("i", tr, c(y(i) + 1), 1)), d("span", null, c(y(n)), 1), y(_) ? (l(),
                                    L(a, {
                                        key: 2,
                                        size: 22
                                    }, {
                                        default: T((() => [u(y(je))])),
                                        _: 1
                                    })) : p("", !0)], 6)
                }
        }
    }), [["__scopeId", "data-v-428e3577"]])]
    , or = [{
        cookies: e => {
            e.use({
                install: e => {
                    e.config.globalProperties.$cookies = Fe
                }
            })
        }
        ,
        name: "cookies"
    }, {
        sendTrack: e => {
            e.use({
                install: e => {
                    e.config.globalProperties.$sendTrack = Bt
                }
            })
        }
        ,
        name: "sendTrack"
    }]
    , nr = e => {
        let t = 0
            , a = e;
        for (; a;)
            t += a.offsetTop,
                a = a.offsetParent;
        return t
    }
    , ir = (e, t) => {
        const a = ((e, t) => {
            let a;
            if (!e || !t)
                return "";
            let o = Ke(t);
            "float" === o && (o = "cssFloat");
            try {
                const t = e.style[o];
                if (t)
                    return t;
                const n = null == (a = document.defaultView) ? void 0 : a.getComputedStyle(e, "");
                return n ? n[o] : ""
            } catch (n) {
                return e.style[o]
            }
        }
        )(e, {
            undefined: "overflow",
            true: "overflow-y",
            false: "overflow-x"
        }[String(t)]);
        return ["scroll", "auto", "overlay"].some((e => a.includes(e)))
    }
    , lr = "ElInfiniteScroll"
    , sr = {
        delay: {
            type: Number,
            default: 200
        },
        distance: {
            type: Number,
            default: 0
        },
        disabled: {
            type: Boolean,
            default: !1
        },
        immediate: {
            type: Boolean,
            default: !0
        }
    }
    , rr = (e, t) => Object.entries(sr).reduce(((a, [o, n]) => {
        let i, l;
        const { type: s, default: r } = n
            , c = e.getAttribute(`infinite-scroll-${o}`);
        let d = null != (l = null != (i = null == t ? void 0 : t[c]) ? i : c) ? l : r;
        return d = "false" !== d && d,
            d = s(d),
            a[o] = Number.isNaN(d) ? r : d,
            a
    }
    ), {})
    , cr = e => {
        const { observer: t } = e[lr] || {};
        t && (t.disconnect(),
            delete e[lr].observer)
    }
    , dr = (e, t) => {
        const { container: a, containerEl: o, instance: n, observer: i, lastScrollTop: l } = e[lr]
            , { disabled: s, distance: r } = rr(e, n) || {}
            , { clientHeight: c, scrollHeight: d, scrollTop: u } = o
            , p = u - l;
        if (e[lr].lastScrollTop = u,
            i || s || p < 0)
            return;
        let m = !1;
        if (a === e)
            m = d - (c + u) <= r;
        else {
            const { clientTop: t, scrollHeight: a } = e
                , n = ((e, t) => Math.abs(nr(e) - nr(t)))(e, o);
            m = u + c >= n + t + a - r
        }
        m && t.call(n)
    }
    ;
function ur(e, t) {
    const { containerEl: a, instance: o } = e[lr] || {}
        , { disabled: n } = rr(e, o) || {};
    n || 0 === a.clientHeight || (a.scrollHeight <= a.clientHeight ? t.call(o) : cr(e))
}
const pr = {
    async mounted(e, t) {
        const { instance: a, value: o } = t;
        if (!Ze(o))
            throw new Error("[ElInfiniteScroll]: 'v-infinite-scroll' binding value must be a function");
        await P();
        const { delay: n, immediate: i } = rr(e, a) || {}
            , l = ((e, t) => {
                let a = e;
                for (; a;) {
                    if ([window, document, document.documentElement].includes(a))
                        return window;
                    if (ir(a, t))
                        return a;
                    a = a.parentNode
                }
                return a
            }
            )(e, !0)
            , s = l === window ? document.documentElement : l
            , r = se(dr.bind(null, e, o), n);
        if (l) {
            if (e[lr] = {
                instance: a,
                container: l,
                containerEl: s,
                delay: n,
                cb: o,
                onScroll: r,
                lastScrollTop: s.scrollTop
            },
                i) {
                const t = new MutationObserver(se(ur.bind(null, e, o), 50));
                e[lr].observer = t,
                    t.observe(e, {
                        childList: !0,
                        subtree: !0
                    }),
                    ur(e, o)
            }
            l.addEventListener("scroll", r)
        }
    },
    unmounted(e) {
        const { container: t, onScroll: a } = e[lr] || {};
        null == t || t.removeEventListener("scroll", a),
            cr(e)
    },
    async updated(e) {
        e[lr] || await P();
        const { containerEl: t, cb: a, observer: o } = e[lr] || {};
        (null == t ? void 0 : t.clientHeight) && o && ur(e, a)
    }
}
    , mr = Ye(rs);
var gr;
((e, t) => {
    t = t || {},
        e.use({
            install() {
                const a = {
                    getURL: (o = t.urls || jn,
                        e => !!o && (o[e] ? o[e] : void 0)),
                    delayAJAX: ds
                };
                var o;
                e.config.globalProperties.$utils = a
            }
        })
}
)(gr = mr, {
    urls: jn,
    baseURL: "",
    interceptors: Js
}),
    (e => {
        e.use({
            install(e, t) {
                const { xssOptions: a = {} } = t || {};
                G.options = a,
                    e.config.globalProperties.$xss = G
            }
        })
    }
    )(gr);
const vr = (e => {
    const { interceptors: t, routes: a } = e
        , o = Oe({
            history: xe(`${qn}`),
            routes: a
        });
    return o.beforeEach(((e, a, o) => {
        t.routerBeforeEach ? t.routerBeforeEach(e, a, o) : o()
    }
    )),
        o.afterEach(((e, a) => {
            t.routerAfterEach && t.routerAfterEach(e, a)
        }
        )),
        o
}
)({
    routes: Cs,
    interceptors: Js
})
    , hr = (e => {
        const { modules: t } = e;
        return Me({
            state: {},
            actions: {},
            mutations: {},
            getters: {},
            modules: t
        })
    }
    )({
        modules: Gs
    })
    , fr = Je();
cs(mr, fr),
    cs(mr, vr),
    cs(mr, hr),
    cs(mr, Qe, {
        preLoad: 1.3,
        attempt: 1
    }),
    cs(mr, He),
    (e => {
        e.directive("InfiniteScrollCustom", pr)
    }
    )(mr),
    ((e, t) => {
        t.forEach((t => {
            const a = t.name || t.__name;
            e.component(a, t)
        }
        ))
    }
    )(mr, ar),
    ((e, t) => {
        t.forEach((t => {
            e.use(t[t.name], t.options || {})
        }
        ))
    }
    )(mr, or),
    (e => {
        const t = ze({
            gsAccountInfo: {},
            gsUserAdvAuth: {},
            gsAdConfig: {},
            gsUserAdvAuthNew: {},
            gsAdConfigNew: {},
            gsIsUpdateAccount: !1,
            gsUpdateTaskCenter: {},
            gsAccountDialog: {},
            gsExportSrc: "",
            gsExportData: {},
            gsShowAdNoPassInfo: {},
            gsAdsSatisfactionData: null,
            gsAdsBehaviorEvent: null,
            gsAdsIsUpdateBudgetNotice: !1
        });
        t.onGlobalStateChange((async (t, a) => {
            var o, n, i;
            t.gsIsUpdateAccount !== a.gsIsUpdateAccount && !0 === t.gsIsUpdateAccount && (hr.dispatch("global/accountInfo"),
                e.config.globalProperties.$setGlobalState({
                    gsIsUpdateAccount: !1
                })),
                !We(t.gsUpdateTaskCenter, a.gsUpdateTaskCenter) && t.gsUpdateTaskCenter.action && ("addCopyTask" === t.gsUpdateTaskCenter.action && (await hr.dispatch("global/addCopyTask", t.gsUpdateTaskCenter.params || {}),
                    null == (n = (o = t.gsUpdateTaskCenter).callback) || n.call(o)),
                    e.config.globalProperties.$setGlobalState({
                        gsUpdateTaskCenter: {}
                    })),
                t.gsAccountDialog.isShow && t.gsAccountDialog.isShow !== a.gsAccountDialog.isShow && !0 === t.gsAccountDialog.isShow && hr.commit("global/ABNORMAL_DIALOG", {
                    isShow: t.gsAccountDialog.isShow,
                    alertType: t.gsAccountDialog.alertType,
                    alertTitle: t.gsAccountDialog.alertTitle
                }),
                (t.gsExportSrc !== a.gsExportSrc && t.gsExportSrc || !We(t.gsExportData, a.gsExportData) && !Ge(t.gsExportData)) && (hr.dispatch("global/setExportSrc", {
                    exportSrc: t.gsExportSrc,
                    exportData: null == t ? void 0 : t.gsExportData
                }),
                    e.config.globalProperties.$setGlobalState({
                        gsExportSrc: ""
                    }),
                    e.config.globalProperties.$setGlobalState({
                        gsExportData: ""
                    })),
                !0 === (null == (i = t.gsShowAdNoPassInfo) ? void 0 : i.isShow) && t.gsShowAdNoPassInfo.isShow !== a.gsShowAdNoPassInfo.isShow && (hr.commit("global/SET_NO_PASS", t.gsShowAdNoPassInfo),
                    e.config.globalProperties.$setGlobalState({
                        gsShowAdNoPassInfo: {}
                    })),
                t.gsAdsSatisfactionData !== a.gsAdsSatisfactionData && t.gsAdsSatisfactionData && (hr.commit("global/SET_ADS_SATISFACTION_DATA", t.gsAdsSatisfactionData),
                    e.config.globalProperties.$setGlobalState({
                        gsAdsSatisfactionData: null
                    })),
                t.gsAdsIsUpdateBudgetNotice !== a.gsAdsIsUpdateBudgetNotice && t.gsAdsIsUpdateBudgetNotice && (hr.commit("global/SET_IS_UPDATE_BUDGET_NOTICE", !0),
                    e.config.globalProperties.$setGlobalState({
                        gsAdsIsUpdateBudgetNotice: !1
                    }))
        }
        )),
            e.config.globalProperties.$onGlobalStateChange = t.onGlobalStateChange,
            e.config.globalProperties.$setGlobalState = t.setGlobalState
    }
    )(mr),
    mr.mount("#app"),
    null == Is || Is.init();
const yr = e => (v("data-v-a511c93a"),
    e = e(),
    h(),
    e)
    , _r = {
        class: "page page-error"
    }
    , br = yr((() => d("img", {
        src: "/marketing/static/img/404.nzxlailg.png"
    }, null, -1)))
    , wr = yr((() => d("h2", null, "当前页面无法访问", -1)))
    , Ir = yr((() => d("p", null, "可能原因：您输入了错误的网页地址、原网址已经删除或下线", -1)))
    , Tr = g(a({
        name: "PageNotFound",
        setup(e) {
            const t = N()
                , a = () => {
                    t.push({
                        path: "/"
                    })
                }
                ;
            return (e, t) => {
                const o = m("el-icon")
                    , n = m("el-button");
                return l(),
                    s("div", _r, [br, wr, Ir, u(n, {
                        type: "primary",
                        class: "banner-btn",
                        onClick: a
                    }, {
                        default: T((() => [r(" 回到首页 "), u(o, null, {
                            default: T((() => [u(y(je))])),
                            _: 1
                        })])),
                        _: 1
                    })])
            }
        }
    }), [["__scopeId", "data-v-a511c93a"]])
    , kr = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Tr
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export { Mn as A, Un as B, Dt as C, Tn as D, In as E, bn as F, wn as G, Va as H, xt as I, vn as J, rt as U, Nn as a, Kt as b, Pn as c, Fs as d, Rn as e, En as f, kn as g, Sn as h, Cn as i, Ba as j, Ln as k, hn as l, kt as m, fn as n, $t as o, yn as p, un as q, Ea as r, Bt as s, dn as t, Dn as u, On as v, xn as w, $n as x, Bn as y, Ut as z };
