"use strict";
!function () {
    var i = this && this.__spreadArrays || function () {
        for (var i = 0, e = 0, o = arguments.length; e < o; e++)
            i += arguments[e].length;
        var n = Array(i)
            , t = 0;
        for (e = 0; e < o; e++)
            for (var a = arguments[e], r = 0, s = a.length; r < s; r++,
                t++)
                n[t] = a[r];
        return n
    }
        , e = function (i, e, o) {
            this.name = i,
                this.version = e,
                this.os = o
        }
        , o = function () {
            this.bot = !0,
                this.name = "bot",
                this.version = null,
                this.os = null
        }
        , n = [["aol", /AOLShield\/([0-9\._]+)/], ["edge", /Edge\/([0-9\._]+)/], ["yandexbrowser", /YaBrowser\/([0-9\._]+)/], ["vivaldi", /Vivaldi\/([0-9\.]+)/], ["kakaotalk", /KAKAOTALK\s([0-9\.]+)/], ["samsung", /SamsungBrowser\/([0-9\.]+)/], ["silk", /\bSilk\/([0-9._-]+)\b/], ["miui", /MiuiBrowser\/([0-9\.]+)$/], ["beaker", /BeakerBrowser\/([0-9\.]+)/], ["edge-chromium", /Edg\/([0-9\.]+)/], ["chromium-webview", /(?!Chrom.*OPR)wv\).*Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/], ["chrome", /(?!Chrom.*OPR)Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/], ["phantomjs", /PhantomJS\/([0-9\.]+)(:?\s|$)/], ["crios", /CriOS\/([0-9\.]+)(:?\s|$)/], ["firefox", /Firefox\/([0-9\.]+)(?:\s|$)/], ["fxios", /FxiOS\/([0-9\.]+)/], ["opera-mini", /Opera Mini.*Version\/([0-9\.]+)/], ["opera", /Opera\/([0-9\.]+)(?:\s|$)/], ["opera", /OPR\/([0-9\.]+)(:?\s|$)/], ["ie", /Trident\/7\.0.*rv\:([0-9\.]+).*\).*Gecko$/], ["ie", /MSIE\s([0-9\.]+);.*Trident\/[4-7].0/], ["ie", /MSIE\s(7\.0)/], ["bb10", /BB10;\sTouch.*Version\/([0-9\.]+)/], ["android", /Android\s([0-9\.]+)/], ["ios", /Version\/([0-9\._]+).*Mobile.*Safari.*/], ["safari", /Version\/([0-9\._]+).*Safari/], ["facebook", /FBAV\/([0-9\.]+)/], ["instagram", /Instagram\s([0-9\.]+)/], ["ios-webview", /AppleWebKit\/([0-9\.]+).*Mobile/], ["ios-webview", /AppleWebKit\/([0-9\.]+).*Gecko\)$/], ["searchbot", /alexa|bot|crawl(er|ing)|facebookexternalhit|feedburner|google web preview|nagios|postrank|pingdom|slurp|spider|yahoo!|yandex/]]
        , t = [["iOS", /iP(hone|od|ad)/], ["Android OS", /Android/], ["BlackBerry OS", /BlackBerry|BB10/], ["Windows Mobile", /IEMobile/], ["Amazon OS", /Kindle/], ["Windows 3.11", /Win16/], ["Windows 95", /(Windows 95)|(Win95)|(Windows_95)/], ["Windows 98", /(Windows 98)|(Win98)/], ["Windows 2000", /(Windows NT 5.0)|(Windows 2000)/], ["Windows XP", /(Windows NT 5.1)|(Windows XP)/], ["Windows Server 2003", /(Windows NT 5.2)/], ["Windows Vista", /(Windows NT 6.0)/], ["Windows 7", /(Windows NT 6.1)/], ["Windows 8", /(Windows NT 6.2)/], ["Windows 8.1", /(Windows NT 6.3)/], ["Windows 10", /(Windows NT 10.0)/], ["Windows ME", /Windows ME/], ["Open BSD", /OpenBSD/], ["Sun OS", /SunOS/], ["Chrome OS", /CrOS/], ["Linux", /(Linux)|(X11)/], ["Mac OS", /(Mac_PowerPC)|(Macintosh)/], ["QNX", /QNX/], ["BeOS", /BeOS/], ["OS/2", /OS\/2/], ["Search Bot", /(nuhk)|(Googlebot)|(Yammybot)|(Openbot)|(Slurp)|(MSNBot)|(Ask Jeeves\/Teoma)|(ia_archiver)/]];
    function a(a) {
        for (var r = !1, s = 0; s < n.length; s++) {
            var l = n[s]
                , d = l[0]
                , p = l[1].exec(a);
            if (r = !!p && [d, p])
                break
        }
        var h = "" !== a && r;
        if (!h)
            return null;
        var c = h[0]
            , g = h[1];
        if ("searchbot" === c)
            return new o;
        var m = g[1] && g[1].split(/[._]/).slice(0, 3);
        return m ? m.length < 3 && (m = i(m, function (i) {
            for (var e = [], o = 0; o < i; o++)
                e.push("0");
            return e
        }(3 - m.length))) : m = [],
            new e(c, m.join("."), function (i) {
                for (var e = 0, o = t.length; e < o; e++) {
                    var n = t[e]
                        , a = n[0];
                    if (n[1].test(i))
                        return a
                }
                return null
            }(a))
    }
    var r = navigator.userAgent;
    if (r.indexOf("compatible") > -1 && r.indexOf("MSIE") > -1 && (new RegExp("MSIE (\\d+\\.\\d+);").test(r),
        parseFloat(RegExp.$1) < 9))
        return void document.write('<div>\x3c!--XT:结束:kill-ie--\x3e<style>html{color:#000;background:#fff;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}body{margin:0;padding:0;font:12px/1.5 tahoma,arial,"Hiragino Sans GB","Microsoft Yahei","\\5b8b\\4f53";min-width:1000px}*{margin:0;padding:0}ul{list-style:none}h1,h2,h3,h4,h5,h6{font-size:100%;font-weight:500}a,a:link,a:hover,a:active{color:#000}a:hover{text-decoration:none;border-bottom:1px solid#000}ins,a{text-decoration:none}.clearfix:after{visibility:hidden;display:block;font-size:0;content:" ";clear:both;height:0}.clearfix{zoom:1}.special-header{width:990px;height:60px;margin:0 auto;line-height:60px}.vivo-logo{float:left;background:url(https://apph5wsdl.vivo.com.cn/appstore/pc/adassets/vivo-logo.png) 0 0 no-repeat;background-size:120px;margin-top:8px;margin-left:40px;margin-right:60px;width:182px;height:50px}.vivo-logo:hover{border:none}ul.menu-list{float:right}ul.menu-list li{display:inline-block;zoom:1;*display:inline;margin-left:10px}span.username{padding-left:10px}.market-header{position:absolute;left:0;top:0;width:100%;padding:0 0px;height:60px;line-height:60px;background:#24292e;z-index:9}.special-main{width:100%;height:630px;text-align:center;min-width:990px}.special-content{padding-top:137px}.special-main h1{font-size:46px;margin-bottom:10px}.special-main p{font-size:25px}ul.special-list li{display:inline-block;zoom:1;*display:inline;width:281px;font-size:18px;line-height:32px;margin-top:92px}ul.special-list li.first{border-right:1px solid#ebe3dd}a.download-link{display:inline-block;zoom:1;*display:inline;padding-top:60px;position:relative}a.download-link:hover{border-bottom:none;color:#08c}.chrome {position: absolute;background: url(https://apph5wsdl.vivo.com.cn/appstore/pc/adassets/chrome.png) center top no-repeat;}div.special-footer{margin:0 auto;padding-top:31px;text-align:center;font-size:12px}ul.footer-list{margin-bottom:10px}ul.footer-list li{display:inline-block;zoom:1;*display:inline;padding:0 7px 0 2px}ul.footer-list li.first{padding-left:0}.copyright,.copyright a,.copyright a:hover{color:#000!important}.server{color:#FFF}</style><div class="market-header"><div class="vivo-logo"></div></div><div class="special-main"><div class="special-content"><h1>浏览器版本太低</h1><p>vivo营销平台暂不支持IE7、IE8，请使用Chrome浏览器访问。</p><ul class="special-list"><li><a class="download-link chrome"style="BACKGROUND-IMAGE:url(https://apph5wsdl.vivo.com.cn/appstore/pc/adassets/chrome.png)" href="http://www.google.cn/chrome/browser/desktop/index.html"title="chrome浏览器最新版">chrome浏览器最新版</a></li></ul></div></div><div class="special-footer"><div class="market-footer">Copyright © 2011-' + (new Date).getFullYear() + ' 广东天宸网络科技有限公司 版权所有 保留一切权利 <a data-v-56ca6a5f=""target="_blank"href="https://beian.miit.gov.cn/">粤ICP备14052990号</a> <a data-v-56ca6a5f=""target="_blank"href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=44190002004246">粤公网安备 44190002004246号</a></div><style>.market-footer{position:fixed;bottom:0px;font-size:12px;width:100%;color:#BFBFBF;text-align:center;height:60px;line-height:60px;background:#EDEEF2;left:0px;}.market-footer a{color:#BFBFBF;}</style></div></div>');
    if (window.DETECT_BROWSER = function (i) {
        return i ? a(i) : "undefined" != typeof navigator ? a(navigator.userAgent) : void 0
    }(),
        window.DETECT_BROWSER && ("Android OS" === window.DETECT_BROWSER.os || "iOS" === window.DETECT_BROWSER.os)) {
        var s = document.documentElement
            , l = document.createElement("meta");
        l.name = "viewport",
            l.content = "width=1440,initial-scale=1.0",
            s.firstElementChild.appendChild(l)
    }
}();
