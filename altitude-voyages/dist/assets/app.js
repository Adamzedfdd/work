(()=>{function Ri(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function jd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var Fn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},xs={duration:.5,overwrite:!1,delay:0},fu,fn,Te,jn=1e8,xe=1/jn,eu=Math.PI*2,e0=eu/4,n0=0,$d=Math.sqrt,i0=Math.cos,r0=Math.sin,Je=function(t){return typeof t=="string"},Ue=function(t){return typeof t=="function"},Ii=function(t){return typeof t=="number"},Wa=function(t){return typeof t>"u"},Mi=function(t){return typeof t=="object"},Ln=function(t){return t!==!1},du=function(){return typeof window<"u"},Ua=function(t){return Ue(t)||Je(t)},tp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},dn=Array.isArray,nu=/(?:-?\.?\d|\.)+/gi,pu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ir=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,qc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Au=/[+-]=-?[.\d]+/,ep=/[^,'"\[\]\s]+/gi,s0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,yi,iu,mu,Hn={},ka={},np,ip=function(t){return(ka=Dr(t,Hn))&&pn},Xa=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ro=function(t,e){return!e&&console.warn(t)},rp=function(t,e){return t&&(Hn[t]=e)&&ka&&(ka[t]=e)||Hn},Do=function(){return 0},o0={suppressEvents:!0,isStart:!0,kill:!1},Na={suppressEvents:!0,kill:!1},a0={suppressEvents:!0},gu={},nr=[],ru={},sp,Dn={},Jc={},Wd=30,Oa=[],vu="",_u=function(t){var e=t[0],n,i;if(Mi(e)||Ue(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Oa.length;i--&&!Oa[i].targetTest(e););n=Oa[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new wu(t[i],n)))||t.splice(i,1);return t},ir=function(t){return t._gsap||_u($n(t))[0]._gsap},xu=function(t,e,n){return(n=t[e])&&Ue(n)?t[e]():Wa(n)&&t.getAttribute&&t.getAttribute(e)||n},xn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ne=function(t){return Math.round(t*1e5)/1e5||0},en=function(t){return Math.round(t*1e7)/1e7||0},Lr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},l0=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ha=function(){var t=nr.length,e=nr.slice(0),n,i;for(ru={},nr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},op=function(t,e,n,i){nr.length&&!fn&&Ha(),t.render(e,n,i||fn&&e<0&&(t._initted||t._startAt)),nr.length&&!fn&&Ha()},ap=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(ep).length<2?e:Je(t)?t.trim():t},lp=function(t){return t},ti=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},c0=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Dr=function(t,e){for(var n in e)t[n]=e[n];return t},Xd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Mi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Qa=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},To=function(t){var e=t.parent||Pe,n=t.keyframes?c0(dn(t.keyframes)):ti;if(Ln(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},u0=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},cp=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ya=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},rr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Br=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},h0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},su=function(t,e,n,i){return t._startAt&&(fn?t._startAt.revert(Na):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},f0=function r(t){return!t||t._ts&&r(t.parent)},Yd=function(t){return t._repeat?ys(t._tTime,t=t.duration()+t._rDelay)*t:0},ys=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Ga=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},qa=function(t){return t._end=en(t._start+(t._tDur/Math.abs(t._ts||t._rts||xe)||0))},Ja=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=en(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),qa(t),n._dirty||Br(n,t)),t},up=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ga(t.rawTime(),e),(!e._dur||Fo(0,e.totalDuration(),n)-e._tTime>xe)&&e.render(n,!0)),Br(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-xe}},wi=function(t,e,n,i){return e.parent&&rr(e),e._start=en((Ii(n)?n:n||t!==Pe?Zn(t,n,e):t._time)+e._delay),e._end=en(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),cp(t,e,"_first","_last",t._sort?"_start":0),ou(e)||(t._recent=e),i||up(t,e),t._ts<0&&Ja(t,t._tTime),t},hp=function(t,e){return(Hn.ScrollTrigger||Xa("scrollTrigger",e))&&Hn.ScrollTrigger.create(e,t)},fp=function(t,e,n,i,s){if(Su(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!fn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&sp!==In.frame)return nr.push(t),t._lazy=[s,i],1},d0=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},ou=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},p0=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&d0(t)&&!(!t._initted&&ou(t))||(t._ts<0||t._dp._ts<0)&&!ou(t))?0:1,a=t._rDelay,l=0,c,u,f;if(a&&t._repeat&&(l=Fo(0,t._tDur,e),u=ys(l,a),t._yoyo&&u&1&&(o=1-o),u!==ys(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||fn||i||t._zTime===xe||!e&&t._zTime){if(!t._initted&&fp(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?xe:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&su(t,e,n,!0),t._onUpdate&&!n&&kn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&kn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&rr(t,1),!n&&!fn&&(kn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},A0=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ws=function(t,e,n,i){var s=t._repeat,o=en(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:en(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Ja(t,t._tTime=t._tDur*a),t.parent&&qa(t),n||Br(t.parent,t),t},qd=function(t){return t instanceof ln?Br(t):ws(t,t._dur)},m0={_start:0,endTime:Do,totalDuration:Do},Zn=function r(t,e,n){var i=t.labels,s=t._recent||m0,o=t.duration()>=jn?s.endTime(!1):t._dur,a,l,c;return Je(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(dn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Bo=function(t,e,n){var i=Ii(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ln(l.vars.inherit)&&l.parent;o.immediateRender=Ln(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Qe(e[0],o,e[s+1])},sr=function(t,e){return t||t===0?e(t):e},Fo=function(t,e,n){return n<t?t:n>e?e:n},cn=function(t,e){return!Je(t)||!(e=s0.exec(t))?"":e[1]},g0=function(t,e,n){return sr(n,function(i){return Fo(t,e,i)})},au=[].slice,dp=function(t,e){return t&&Mi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Mi(t[0]))&&!t.nodeType&&t!==yi},v0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Je(i)&&!e||dp(i,1)?(s=n).push.apply(s,$n(i)):n.push(i)})||n},$n=function(t,e,n){return Te&&!e&&Te.selector?Te.selector(t):Je(t)&&!n&&(iu||!Ms())?au.call((e||mu).querySelectorAll(t),0):dn(t)?v0(t,n):dp(t)?au.call(t,0):t?[t]:[]},lu=function(t){return t=$n(t)[0]||Ro("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return $n(e,n.querySelectorAll?n:n===t?Ro("Invalid scope")||mu.createElement("div"):t)}},pp=function(t){return t.sort(function(){return .5-Math.random()})},Ap=function(t){if(Ue(t))return t;var e=Mi(t)?t:{each:t},n=Pr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,f=i;return Je(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(d,h,A){var g=(A||e).length,p=o[g],m,M,_,x,B,E,y,P,U;if(!p){if(U=e.grid==="auto"?0:(e.grid||[1,jn])[1],!U){for(y=-jn;y<(y=A[U++].getBoundingClientRect().left)&&U<g;);U<g&&U--}for(p=o[g]=[],m=l?Math.min(U,g)*u-.5:i%U,M=U===jn?0:l?g*f/U-.5:i/U|0,y=0,P=jn,E=0;E<g;E++)_=E%U-m,x=M-(E/U|0),p[E]=B=c?Math.abs(c==="y"?x:_):$d(_*_+x*x),B>y&&(y=B),B<P&&(P=B);i==="random"&&pp(p),p.max=y-P,p.min=P,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(U>g?g-1:c?c==="y"?g/U:U:Math.max(U,g/U))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=cn(e.amount||e.each)||0,n=n&&g<0?Ep(n):n}return g=(p[d]-p.min)/p.max||0,en(p.b+(n?n(g):g)*p.v)+p.u}},cu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=en(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ii(n)?0:cn(n))}},mp=function(t,e){var n=dn(t),i,s;return!n&&Mi(t)&&(i=n=t.radius||jn,t.values?(t=$n(t.values),(s=!Ii(t[0]))&&(i*=i)):t=cu(t.increment)),sr(e,n?Ue(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=jn,u=0,f=t.length,d,h;f--;)s?(d=t[f].x-a,h=t[f].y-l,d=d*d+h*h):d=Math.abs(t[f]-a),d<c&&(c=d,u=f);return u=!i||c<=i?t[u]:o,s||u===o||Ii(o)?u:u+cn(o)}:cu(t))},gp=function(t,e,n,i){return sr(dn(t)?!e:n===!0?!!(n=0):!i,function(){return dn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},_0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},x0=function(t,e){return function(n){return t(parseFloat(n))+(e||cn(n))}},y0=function(t,e,n){return _p(t,e,0,1,n)},vp=function(t,e,n){return sr(n,function(i){return t[~~e(i)]})},w0=function r(t,e,n){var i=e-t;return dn(t)?vp(t,r(0,t.length),e):sr(n,function(s){return(i+(s-t)%i)%i+t})},M0=function r(t,e,n){var i=e-t,s=i*2;return dn(t)?vp(t,r(0,t.length-1),e):sr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Es=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?ep:nu),n+=t.substr(e,i-e)+gp(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},_p=function(t,e,n,i,s){var o=e-t,a=i-n;return sr(s,function(l){return n+((l-t)/o*a||0)})},E0=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=Je(t),a={},l,c,u,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(dn(t)&&!dn(e)){for(u=[],f=t.length,d=f-2,c=1;c<f;c++)u.push(r(t[c-1],t[c]));f--,s=function(A){A*=f;var g=Math.min(d,~~A);return u[g](A-g)},n=e}else i||(t=Dr(dn(t)?[]:{},t));if(!u){for(l in e)Mu.call(a,t,l,"get",e[l]);s=function(A){return Tu(A,a)||(o?t.p:t)}}}return sr(n,s)},Jd=function(t,e,n){var i=t.labels,s=jn,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},kn=function(t,e,n){var i=t.vars,s=i[e],o=Te,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&nr.length&&Ha(),a&&(Te=a),u=l?s.apply(c,l):s.call(c),Te=o,u},bo=function(t){return rr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!fn),t.progress()<1&&kn(t,"onInterrupt"),t},_s,xp=[],yp=function(t){if(t)if(t=!t.name&&t.default||t,du()||t.headless){var e=t.name,n=Ue(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Do,render:Tu,add:Mu,kill:k0,modifier:z0,rawVars:0},o={targetTest:0,get:0,getSetter:Ka,aliases:{},register:0};if(Ms(),t!==i){if(Dn[e])return;ti(i,ti(Qa(t,s),o)),Dr(i.prototype,Dr(s,Qa(t,o))),Dn[i.prop=e]=i,t.targetTest&&(Oa.push(i),gu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}rp(e,i),t.register&&t.register(pn,i,yn)}else xp.push(t)},ve=255,Co={aqua:[0,ve,ve],lime:[0,ve,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ve],navy:[0,0,128],white:[ve,ve,ve],olive:[128,128,0],yellow:[ve,ve,0],orange:[ve,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ve,0,0],pink:[ve,192,203],cyan:[0,ve,ve],transparent:[ve,ve,ve,0]},Kc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ve+.5|0},wp=function(t,e,n){var i=t?Ii(t)?[t>>16,t>>8&ve,t&ve]:0:Co.black,s,o,a,l,c,u,f,d,h,A;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Co[t])i=Co[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ve,i&ve,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ve,t&ve]}else if(t.substr(0,3)==="hsl"){if(i=A=t.match(nu),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Kc(l+1/3,s,o),i[1]=Kc(l,s,o),i[2]=Kc(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(pu),n&&i.length<4&&(i[3]=1),i}else i=t.match(nu)||Co.transparent;i=i.map(Number)}return e&&!A&&(s=i[0]/ve,o=i[1]/ve,a=i[2]/ve,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Mp=function(t){var e=[],n=[],i=-1;return t.split(Di).forEach(function(s){var o=s.match(Ir)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Kd=function(t,e,n){var i="",s=(t+i).match(Di),o=e?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return t;if(s=s.map(function(d){return(d=wp(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Mp(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Di,"1").split(Ir),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Di),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Di=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Co)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),S0=/hsl[a]?\(/,yu=function(t){var e=t.join(" "),n;if(Di.lastIndex=0,Di.test(e))return n=S0.test(e),t[1]=Kd(t[1],n),t[0]=Kd(t[0],n,Mp(t[1])),!0},Io,In=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,A=function g(p){var m=r()-i,M=p===!0,_,x,B,E;if((m>t||m<0)&&(n+=m-e),i+=m,B=i-n,_=B-o,(_>0||M)&&(E=++f.frame,d=B-f.time*1e3,f.time=B=B/1e3,o+=_+(_>=s?4:s-_),x=1),M||(l=c(g)),x)for(h=0;h<a.length;h++)a[h](B,d,E,p)};return f={time:0,frame:0,tick:function(){A(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){np&&(!iu&&du()&&(yi=iu=window,mu=yi.document||{},Hn.gsap=pn,(yi.gsapVersions||(yi.gsapVersions=[])).push(pn.version),ip(ka||yi.GreenSockGlobals||!yi.gsap&&yi||{}),xp.forEach(yp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},Io=1,A(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Io=0,c=Do},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,m,M){var _=m?function(x,B,E,y){p(x,B,E,y),f.remove(_)}:p;return f.remove(p),a[M?"unshift":"push"](_),Ms(),_},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&h>=m&&h--},_listeners:a},f}(),Ms=function(){return!Io&&In.wake()},le={},b0=/^[\d.\-M][\d.\-,\s]/,C0=/["']/g,T0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(C0,"").trim():+c,i=l.substr(a+1).trim();return e},B0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},P0=function(t){var e=(t+"").split("("),n=le[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[T0(e[1])]:B0(t).split(",").map(ap)):le._CE&&b0.test(t)?le._CE("",t):n},Ep=function(t){return function(e){return 1-t(1-e)}},Sp=function r(t,e){for(var n=t._first,i;n;)n instanceof ln?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Pr=function(t,e){return t&&(Ue(t)?t:le[t]||P0(t))||e},Fr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return xn(t,function(a){le[a]=Hn[a]=s,le[o=a.toLowerCase()]=n;for(var l in s)le[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=le[a+"."+l]=s[l]}),s},bp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Zc=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/eu*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*r0((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:bp(a);return s=eu/s,l.config=function(c,u){return r(t,c,u)},l},jc=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:bp(n);return i.config=function(s){return r(t,s)},i};xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Fr(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});le.Linear.easeNone=le.none=le.Linear.easeIn;Fr("Elastic",Zc("in"),Zc("out"),Zc());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Fr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Fr("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Fr("Circ",function(r){return-($d(1-r*r)-1)});Fr("Sine",function(r){return r===1?1:-i0(r*e0)+1});Fr("Back",jc("in"),jc("out"),jc());le.SteppedEase=le.steps=Hn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-xe;return function(a){return((i*Fo(0,o,a)|0)+s)*n}}};xs.ease=le["quad.out"];xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return vu+=r+","+r+"Params,"});var wu=function(t,e){this.id=n0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:xu,this.set=e?e.getSetter:Ka},Lo=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ws(this,+e.duration,1,1),this.data=e.data,Te&&(this._ctx=Te,Te.data.push(this)),Io||In.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ws(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Ms(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Ja(this,n),!s._dp||s.parent||up(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&wi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===xe||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),op(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Yd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Yd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ys(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-xe?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ga(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-xe?0:this._rts,this.totalTime(Fo(-Math.abs(this._delay),this._tDur,s),i!==!1),qa(this),h0(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ms(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==xe&&(this._tTime-=xe)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&wi(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ln(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ga(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=a0);var i=fn;return fn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),fn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,qd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,qd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Zn(this,n),Ln(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ln(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-xe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-xe)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Ue(n)?n:lp,a=function(){var c=i.then;i.then=null,Ue(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){bo(this)},r}();ti(Lo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xe,_prom:0,_ps:!1,_rts:1});var ln=function(r){jd(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ln(n.sortChildren),Pe&&wi(n.parent||Pe,Ri(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&hp(Ri(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Bo(0,arguments,this),this},e.from=function(i,s,o){return Bo(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Bo(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,To(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Qe(i,s,Zn(this,o),1),this},e.call=function(i,s,o){return wi(this,Qe.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Qe(i,o,Zn(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,To(o).immediateRender=Ln(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,To(a).immediateRender=Ln(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:en(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,h,A,g,p,m,M,_,x,B,E,y;if(this!==Pe&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,_=this._ts,m=!_,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(d=en(u%p),u===l?(g=this._repeat,d=c):(g=~~(u/p),g&&g===u/p&&(d=c,g--),d>c&&(d=c)),B=ys(this._tTime,p),!a&&this._tTime&&B!==g&&this._tTime-B*p-this._dur<=0&&(B=g),E&&g&1&&(d=c-d,y=1),g!==B&&!this._lock){var P=E&&B&1,U=P===(E&&g&1);if(g<B&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(y?0:en(g*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&kn(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,U&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Sp(this,y)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=A0(this,en(a),en(d)),M&&(u-=d-(d=M._start))),this._tTime=u,this._time=d,this._act=!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!g&&(kn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(h=this._first;h;){if(A=h._next,(h._act||d>=h._start)&&h._ts&&M!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!m){M=0,A&&(u+=this._zTime=-xe);break}}h=A}else{h=this._last;for(var v=i<0?i:d;h;){if(A=h._prev,(h._act||v<=h._end)&&h._ts&&M!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(v-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(v-h._start)*h._ts,s,o||fn&&(h._initted||h._startAt)),d!==this._time||!this._ts&&!m){M=0,A&&(u+=this._zTime=v?-xe:xe);break}}h=A}}if(M&&!s&&(this.pause(),M.render(d>=a?0:-xe)._zTime=d>=a?1:-1,this._ts))return this._start=x,qa(this),this.render(i,s,o);this._onUpdate&&!s&&kn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&rr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(kn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Ii(s)||(s=Zn(this,s,i)),!(i instanceof Lo)){if(dn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Je(i))return this.addLabel(i,s);if(Ue(i))i=Qe.delayedCall(0,i);else return this}return this!==i?wi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-jn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Qe?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return Je(i)?this.removeLabel(i):Ue(i)?this.killTweensOf(i):(Ya(this,i),i===this._recent&&(this._recent=this._last),Br(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=en(In.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Zn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Qe.delayedCall(0,s||Do,o);return a.data="isPause",this._hasPause=1,wi(this,a,Zn(this,i))},e.removePause=function(i){var s=this._first;for(i=Zn(this,i);s;)s._start===i&&s.data==="isPause"&&rr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)er!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=$n(i),l=this._first,c=Ii(s),u;l;)l instanceof Qe?l0(l._targets,a)&&(c?(!er||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Zn(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,A=Qe.to(o,ti({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||xe,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());A._dur!==p&&ws(A,p,0,1).render(A._time,!0,!0),h=1}u&&u.apply(A,f||[])}},s));return d?A.render(0):A},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ti({startAt:{time:Zn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Jd(this,Zn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Jd(this,Zn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+xe)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Br(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Br(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=jn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,wi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ws(o,o===Pe&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Pe._ts&&(op(Pe,Ga(i,Pe)),sp=In.frame),In.frame>=Wd){Wd+=Fn.autoSleep||120;var s=Pe._first;if((!s||!s._ts)&&Fn.autoSleep&&In._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||In.sleep()}}},t}(Lo);ti(ln.prototype,{_lock:0,_hasPause:0,_forcing:0});var R0=function(t,e,n,i,s,o,a){var l=new yn(this._pt,t,e,0,1,Cu,null,s),c=0,u=0,f,d,h,A,g,p,m,M;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Es(i)),o&&(M=[n,i],o(M,t,e),n=M[0],i=M[1]),d=n.match(qc)||[];f=qc.exec(i);)A=f[0],g=i.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),A!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:A.charAt(1)==="="?Lr(p,A)-p:parseFloat(A)-p,m:h&&h<4?Math.round:0},c=qc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Au.test(i)||m)&&(l.e=0),this._pt=l,l},Mu=function(t,e,n,i,s,o,a,l,c,u){Ue(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:Ue(f)?c?t[e.indexOf("set")||!Ue(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,h=Ue(f)?c?U0:Bp:bu,A;if(Je(i)&&(~i.indexOf("random(")&&(i=Es(i)),i.charAt(1)==="="&&(A=Lr(d,i)+(cn(d)||0),(A||A===0)&&(i=A))),!u||d!==i||uu)return!isNaN(d*i)&&i!==""?(A=new yn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?O0:Pp,0,h),c&&(A.fp=c),a&&A.modifier(a,this,t),this._pt=A):(!f&&!(e in t)&&Xa(e,i),R0.call(this,t,e,d,i,h,l||Fn.stringFilter,c))},D0=function(t,e,n,i,s){if(Ue(t)&&(t=Po(t,s,e,n,i)),!Mi(t)||t.style&&t.nodeType||dn(t)||tp(t))return Je(t)?Po(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Po(t[a],s,e,n,i);return o},Eu=function(t,e,n,i,s,o){var a,l,c,u;if(Dn[t]&&(a=new Dn[t]).init(s,a.rawVars?e[t]:D0(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new yn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==_s))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},er,uu,Su=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,d=i.keyframes,h=i.autoRevert,A=t._dur,g=t._startAt,p=t._targets,m=t.parent,M=m&&m.data==="nested"?m.vars.targets:p,_=t._overwrite==="auto"&&!fu,x=t.timeline,B,E,y,P,U,v,w,I,C,L,z,F,H;if(x&&(!d||!s)&&(s="none"),t._ease=Pr(s,xs.ease),t._yEase=f?Ep(Pr(f===!0?s:f,xs.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(I=p[0]?ir(p[0]).harness:0,F=I&&i[I.prop],B=Qa(i,gu),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!h?g.render(-1,!0):g.revert(u&&A?Na:o0),g._lazy=0),o){if(rr(t._startAt=Qe.set(p,ti({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&Ln(l),startAt:null,delay:0,onUpdate:c&&function(){return kn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(fn||!a&&!h)&&t._startAt.revert(Na),a&&A&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&A&&!g){if(e&&(a=!1),y=ti({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Ln(l),immediateRender:a,stagger:0,parent:m},B),F&&(y[I.prop]=F),rr(t._startAt=Qe.set(p,y)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(fn?t._startAt.revert(Na):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,xe,xe);else if(!e)return}for(t._pt=t._ptCache=0,l=A&&Ln(l)||l&&!A,E=0;E<p.length;E++){if(U=p[E],w=U._gsap||_u(p)[E]._gsap,t._ptLookup[E]=L={},ru[w.id]&&nr.length&&Ha(),z=M===p?E:M.indexOf(U),I&&(C=new I).init(U,F||B,t,z,M)!==!1&&(t._pt=P=new yn(t._pt,U,C.name,0,1,C.render,C,0,C.priority),C._props.forEach(function(O){L[O]=P}),C.priority&&(v=1)),!I||F)for(y in B)Dn[y]&&(C=Eu(y,B,t,z,U,M))?C.priority&&(v=1):L[y]=P=Mu.call(t,U,y,"get",B[y],z,M,0,i.stringFilter);t._op&&t._op[E]&&t.kill(U,t._op[E]),_&&t._pt&&(er=t,Pe.killTweensOf(U,L,t.globalTime(e)),H=!t.parent,er=0),t._pt&&l&&(ru[w.id]=1)}v&&Bu(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,d&&e<=0&&x.render(jn,!0,!0)},I0=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,d,h;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,h=t._targets.length;h--;){if(u=d[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return uu=1,t.vars[e]="+=0",Su(t,a),uu=0,l?Ro(e+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Ne(n)+cn(f.e)),f.b&&(f.b=u.s+cn(f.b))},L0=function(t,e){var n=t[0]?ir(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Dr({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},F0=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(dn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Po=function(t,e,n,i,s){return Ue(t)?t.call(e,n,i,s):Je(t)&&~t.indexOf("random(")?Es(t):t},Cp=vu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Tp={};xn(Cp+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Tp[r]=1});var Qe=function(r){jd(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:To(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,A=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,M=i.parent||Pe,_=(dn(n)||tp(n)?Ii(n[0]):"length"in i)?[n]:$n(n),x,B,E,y,P,U,v,w;if(a._targets=_.length?_u(_):Ro("GSAP target "+n+" not found. https://gsap.com",!Fn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,A||d||Ua(c)||Ua(u)){if(i=a.vars,x=a.timeline=new ln({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:_}),x.kill(),x.parent=x._dp=Ri(a),x._start=0,d||Ua(c)||Ua(u)){if(y=_.length,v=d&&Ap(d),Mi(d))for(P in d)~Cp.indexOf(P)&&(w||(w={}),w[P]=d[P]);for(B=0;B<y;B++)E=Qa(i,Tp),E.stagger=0,m&&(E.yoyoEase=m),w&&Dr(E,w),U=_[B],E.duration=+Po(c,Ri(a),B,U,_),E.delay=(+Po(u,Ri(a),B,U,_)||0)-a._delay,!d&&y===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),x.to(U,E,v?v(B,U,_):0),x._ease=le.none;x.duration()?c=u=0:a.timeline=0}else if(A){To(ti(x.vars.defaults,{ease:"none"})),x._ease=Pr(A.ease||i.ease||"none");var I=0,C,L,z;if(dn(A))A.forEach(function(F){return x.to(_,F,">")}),x.duration();else{E={};for(P in A)P==="ease"||P==="easeEach"||F0(P,A[P],E,A.easeEach);for(P in E)for(C=E[P].sort(function(F,H){return F.t-H.t}),I=0,B=0;B<C.length;B++)L=C[B],z={ease:L.e,duration:(L.t-(B?C[B-1].t:0))/100*c},z[P]=L.v,x.to(_,z,I),I+=z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return h===!0&&!fu&&(er=Ri(a),Pe.killTweensOf(_),er=0),wi(M,Ri(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!A&&a._start===en(M._time)&&Ln(f)&&f0(Ri(a))&&M.data!=="nested")&&(a._tTime=-xe,a.render(Math.max(0,-u)||0)),p&&hp(Ri(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-xe&&!u?l:i<xe?0:i,d,h,A,g,p,m,M,_,x;if(!c)p0(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=f,_=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=en(f%g),f===l?(A=this._repeat,d=c):(A=~~(f/g),A&&A===en(f/g)&&(d=c,A--),d>c&&(d=c)),m=this._yoyo&&A&1,m&&(x=this._yEase,d=c-d),p=ys(this._tTime,g),d===a&&!o&&this._initted&&A===p)return this._tTime=f,this;A!==p&&(_&&this._yEase&&Sp(_,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(en(g*A),!0).invalidate()._lock=0))}if(!this._initted){if(fp(this,u?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&A!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(x||this._ease)(d/c),this._from&&(this.ratio=M=1-M),d&&!a&&!s&&!A&&(kn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(M,h.d),h=h._next;_&&_.render(i<0?i:_._dur*_._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&su(this,i,s,o),kn(this,"onUpdate")),this._repeat&&A!==p&&this.vars.onRepeat&&!s&&this.parent&&kn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&su(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&rr(this,1),!s&&!(u&&!a)&&(f||a||m)&&(kn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Io||In.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Su(this,c),u=this._ease(c/this._dur),I0(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Ja(this,0),this.parent||cp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?bo(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,er&&er.vars.overwrite!==!0)._first||bo(this),this.parent&&o!==this.timeline.totalDuration()&&ws(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?$n(i):a,c=this._ptLookup,u=this._pt,f,d,h,A,g,p,m;if((!s||s==="all")&&u0(a,l))return s==="all"&&(this._pt=0),bo(this);for(f=this._op=this._op||[],s!=="all"&&(Je(s)&&(g={},xn(s,function(M){return g[M]=1}),s=g),s=L0(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(f[m]=s,A=d,h={}):(h=f[m]=f[m]||{},A=s);for(g in A)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Ya(this,p,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&bo(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Bo(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Bo(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Pe.killTweensOf(i,s,o)},t}(Lo);ti(Qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});xn("staggerTo,staggerFrom,staggerFromTo",function(r){Qe[r]=function(){var t=new ln,e=au.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var bu=function(t,e,n){return t[e]=n},Bp=function(t,e,n){return t[e](n)},U0=function(t,e,n,i){return t[e](i.fp,n)},N0=function(t,e,n){return t.setAttribute(e,n)},Ka=function(t,e){return Ue(t[e])?Bp:Wa(t[e])&&t.setAttribute?N0:bu},Pp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},O0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Cu=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Tu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},z0=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},k0=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ya(this,e,"_pt"):e.dep||(n=1),e=i;return!n},H0=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Bu=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},yn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Pp,this.d=l||this,this.set=c||bu,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=H0,this.m=n,this.mt=s,this.tween=i},r}();xn(vu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return gu[r]=1});Hn.TweenMax=Hn.TweenLite=Qe;Hn.TimelineLite=Hn.TimelineMax=ln;Pe=new ln({sortChildren:!1,defaults:xs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Fn.stringFilter=yu;var Rr=[],za={},Q0=[],Zd=0,G0=0,$c=function(t){return(za[t]||Q0).map(function(e){return e()})},hu=function(){var t=Date.now(),e=[];t-Zd>2&&($c("matchMediaInit"),Rr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=yi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),$c("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Zd=t,$c("matchMedia"))},Rp=function(){function r(e,n){this.selector=n&&lu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=G0++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ue(n)&&(s=i,i=n,n=Ue);var o=this,a=function(){var c=Te,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=lu(s)),Te=o,f=i.apply(o,arguments),Ue(f)&&o._r.push(f),Te=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Ue?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Te;Te=null,n(this),Te=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Qe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof ln?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Qe)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Rr.length;o--;)Rr[o].id===this.id&&Rr.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),V0=function(){function r(e){this.contexts=[],this.scope=e,Te&&Te.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Mi(n)||(n={matches:n});var o=new Rp(0,s||this.scope),a=o.conditions={},l,c,u;Te&&!o.selector&&(o.selector=Te.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=yi.matchMedia(n[c]),l&&(Rr.indexOf(o)<0&&Rr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(hu):l.addEventListener("change",hu)));return u&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Va={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return yp(i)})},timeline:function(t){return new ln(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,n,i){Je(t)&&(t=$n(t)[0]);var s=ir(t||{}).get,o=n?lp:ap;return n==="native"&&(n=""),t&&(e?o((Dn[e]&&Dn[e].get||s)(t,e,n,i)):function(a,l,c){return o((Dn[a]&&Dn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=$n(t),t.length>1){var i=t.map(function(u){return pn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}t=t[0]||{};var o=Dn[e],a=ir(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var f=new o;_s._pt=0,f.init(t,n?u+n:u,_s,0,[t]),f.render(1,f),_s._pt&&Tu(1,_s)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=pn.to(t,Dr((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Pr(t.ease,xs.ease)),Xd(xs,t||{})},config:function(t){return Xd(Fn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Dn[a]&&!Hn[a]&&Ro(e+" effect requires "+a+" plugin.")}),Jc[e]=function(a,l,c){return n($n(a),ti(l||{},s),c)},o&&(ln.prototype[e]=function(a,l,c){return this.add(Jc[e](a,Mi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){le[t]=Pr(e)},parseEase:function(t,e){return arguments.length?Pr(t,e):le},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new ln(t),i,s;for(n.smoothChildTiming=Ln(t.smoothChildTiming),Pe.remove(n),n._dp=0,n._time=n._tTime=Pe._time,i=Pe._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Qe&&i.vars.onComplete===i._targets[0]))&&wi(n,i,i._start-i._delay),i=s;return wi(Pe,n,0),n},context:function(t,e){return t?new Rp(t,e):Te},matchMedia:function(t){return new V0(t)},matchMediaRefresh:function(){return Rr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||hu()},addEventListener:function(t,e){var n=za[t]||(za[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=za[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:w0,wrapYoyo:M0,distribute:Ap,random:gp,snap:mp,normalize:y0,getUnit:cn,clamp:g0,splitColor:wp,toArray:$n,selector:lu,mapRange:_p,pipe:_0,unitize:x0,interpolate:E0,shuffle:pp},install:ip,effects:Jc,ticker:In,updateRoot:ln.updateRoot,plugins:Dn,globalTimeline:Pe,core:{PropTween:yn,globals:rp,Tween:Qe,Timeline:ln,Animation:Lo,getCache:ir,_removeLinkedListItem:Ya,reverting:function(){return fn},context:function(t){return t&&Te&&(Te.data.push(t),t._ctx=Te),Te},suppressOverwrites:function(t){return fu=t}}};xn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Va[r]=Qe[r]});In.add(ln.updateRoot);_s=Va.to({},{duration:0});var W0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},X0=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=W0(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},tu=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Je(s)&&(l={},xn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}X0(a,s)}}}},pn=Va.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)fn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},tu("roundProps",cu),tu("modifiers"),tu("snap",mp))||Va;Qe.version=ln.version=pn.version="3.12.5";np=1;du()&&Ms();var Y0=le.Power0,q0=le.Power1,J0=le.Power2,K0=le.Power3,Z0=le.Power4,j0=le.Linear,$0=le.Quad,tv=le.Cubic,ev=le.Quart,nv=le.Quint,iv=le.Strong,rv=le.Elastic,sv=le.Back,ov=le.SteppedEase,av=le.Bounce,lv=le.Sine,cv=le.Expo,uv=le.Circ;var Dp,or,bs,Uu,zr,hv,Ip,Nu,fv=function(){return typeof window<"u"},Fi={},Or=180/Math.PI,Cs=Math.PI/180,Ss=Math.atan2,Lp=1e8,Ou=/([A-Z])/g,dv=/(left|right|width|margin|padding|x)/i,pv=/[\s,\(]\S/,Ei={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Du=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Av=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},mv=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},gv=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Hp=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Qp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},vv=function(t,e,n){return t.style[e]=n},_v=function(t,e,n){return t.style.setProperty(e,n)},xv=function(t,e,n){return t._gsap[e]=n},yv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},wv=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Mv=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Re="transform",Un=Re+"Origin",Ev=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Fi&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ei[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Li(i,a)}):this.tfm[t]=o.x?o[t]:Li(i,t),t===Un&&(this.tfm.zOrigin=o.zOrigin);else return Ei.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Re)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Un,e,"")),t=Re}(s||e)&&this.props.push(t,e,s[t])},Gp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Sv=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Ou,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Nu(),(!s||!s.isStart)&&!n[Re]&&(Gp(n),i.zOrigin&&n[Un]&&(n[Un]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Vp=function(t,e){var n={target:t,props:[],revert:Sv,save:Ev};return t._gsap||pn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},Wp,Iu=function(t,e){var n=or.createElementNS?or.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):or.createElement(t);return n&&n.style?n:or.createElement(t)},Si=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Ou,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Ts(e)||e,1)||""},Fp="O,Moz,ms,Ms,Webkit".split(","),Ts=function(t,e,n){var i=e||zr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Fp[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Fp[o]:"")+t},Lu=function(){fv()&&window.document&&(Dp=window,or=Dp.document,bs=or.documentElement,zr=Iu("div")||{style:{}},hv=Iu("div"),Re=Ts(Re),Un=Re+"Origin",zr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Wp=!!Ts("perspective"),Nu=pn.core.reverting,Uu=1)},Pu=function r(t){var e=Iu("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(bs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),bs.removeChild(e),this.style.cssText=s,o},Up=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Xp=function(t){var e;try{e=t.getBBox()}catch{e=Pu.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Pu||(e=Pu.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Up(t,["x","cx","x1"])||0,y:+Up(t,["y","cy","y1"])||0,width:0,height:0}:e},Yp=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Xp(t))},kr=function(t,e){if(e){var n=t.style,i;e in Fi&&e!==Un&&(e=Re),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Ou,"-$1").toLowerCase())):n.removeAttribute(e)}},ar=function(t,e,n,i,s,o){var a=new yn(t._pt,e,n,0,1,o?Qp:Hp);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Np={deg:1,rad:1,turn:1},bv={grid:1,flex:1},lr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=zr.style,l=dv.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",h=i==="%",A,g,p,m;if(i===o||!s||Np[i]||Np[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),m=t.getCTM&&Yp(t),(h||o==="%")&&(Fi[e]||~e.indexOf("adius")))return A=m?t.getBBox()[l?"width":"height"]:t[u],Ne(h?s/A*f:s/100*A);if(a[l?"width":"height"]=f+(d?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===or||!g.appendChild)&&(g=or.body),p=g._gsap,p&&h&&p.width&&l&&p.time===In.time&&!p.uncache)return Ne(s/p.width*f);if(h&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=f+i,A=t[u],M?t.style[e]=M:kr(t,e)}else(h||o==="%")&&!bv[Si(g,"display")]&&(a.position=Si(t,"position")),g===t&&(a.position="static"),g.appendChild(zr),A=zr[u],g.removeChild(zr),a.position="absolute";return l&&h&&(p=ir(g),p.time=In.time,p.width=g[u]),Ne(d?A*s/f:A&&s?f/A*s:0)},Li=function(t,e,n,i){var s;return Uu||Lu(),e in Ei&&e!=="transform"&&(e=Ei[e],~e.indexOf(",")&&(e=e.split(",")[0])),Fi[e]&&e!=="transform"?(s=Oo(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:ja(Si(t,Un))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Za[e]&&Za[e](t,e,n)||Si(t,e)||xu(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?lr(t,e,s,n)+n:s},Cv=function(t,e,n,i){if(!n||n==="none"){var s=Ts(e,t,1),o=s&&Si(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Si(t,"borderTopColor"))}var a=new yn(this._pt,t.style,e,0,1,Cu),l=0,c=0,u,f,d,h,A,g,p,m,M,_,x,B;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Si(t,e)||i,g?t.style[e]=g:kr(t,e)),u=[n,i],yu(u),n=u[0],i=u[1],d=n.match(Ir)||[],B=i.match(Ir)||[],B.length){for(;f=Ir.exec(i);)p=f[0],M=i.substring(l,f.index),A?A=(A+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(A=1),p!==(g=d[c++]||"")&&(h=parseFloat(g)||0,x=g.substr((h+"").length),p.charAt(1)==="="&&(p=Lr(h,p)+x),m=parseFloat(p),_=p.substr((m+"").length),l=Ir.lastIndex-_.length,_||(_=_||Fn.units[e]||x,l===i.length&&(i+=_,a.e+=_)),x!==_&&(h=lr(t,e,g,_)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:h,c:m-h,m:A&&A<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Qp:Hp;return Au.test(i)&&(a.e=0),this._pt=a,a},Op={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Tv=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Op[n]||n,e[1]=Op[i]||i,e.join(" ")},Bv=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Fi[a]&&(l=1,a=a==="transformOrigin"?Un:Re),kr(n,a);l&&(kr(n,Re),o&&(o.svg&&n.removeAttribute("transform"),Oo(n,1),o.uncache=1,Gp(i)))}},Za={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new yn(t._pt,e,n,0,0,Bv);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},No=[1,0,0,1,0,0],qp={},Jp=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},zp=function(t){var e=Si(t,Re);return Jp(e)?No:e.substr(7).match(pu).map(Ne)},zu=function(t,e){var n=t._gsap||ir(t),i=t.style,s=zp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?No:s):(s===No&&!t.offsetParent&&t!==bs&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,bs.appendChild(t)),s=zp(t),l?i.display=l:kr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):bs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Fu=function(t,e,n,i,s,o){var a=t._gsap,l=s||zu(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],A=l[1],g=l[2],p=l[3],m=l[4],M=l[5],_=e.split(" "),x=parseFloat(_[0])||0,B=parseFloat(_[1])||0,E,y,P,U;n?l!==No&&(y=h*p-A*g)&&(P=x*(p/y)+B*(-g/y)+(g*M-p*m)/y,U=x*(-A/y)+B*(h/y)-(h*M-A*m)/y,x=P,B=U):(E=Xp(t),x=E.x+(~_[0].indexOf("%")?x/100*E.width:x),B=E.y+(~(_[1]||_[0]).indexOf("%")?B/100*E.height:B)),i||i!==!1&&a.smooth?(m=x-c,M=B-u,a.xOffset=f+(m*h+M*g)-m,a.yOffset=d+(m*A+M*p)-M):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=B,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Un]="0px 0px",o&&(ar(o,a,"xOrigin",c,x),ar(o,a,"yOrigin",u,B),ar(o,a,"xOffset",f,a.xOffset),ar(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+B)},Oo=function(t,e){var n=t._gsap||new wu(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Si(t,Un)||"0",u,f,d,h,A,g,p,m,M,_,x,B,E,y,P,U,v,w,I,C,L,z,F,H,O,K,R,$,bt,Ct,q,tt;return u=f=d=g=p=m=M=_=x=0,h=A=1,n.svg=!!(t.getCTM&&Yp(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Re]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Re]!=="none"?l[Re]:"")),i.scale=i.rotate=i.translate="none"),y=zu(t,n.svg),n.svg&&(n.uncache?(O=t.getBBox(),c=n.xOrigin-O.x+"px "+(n.yOrigin-O.y)+"px",H=""):H=!e&&t.getAttribute("data-svg-origin"),Fu(t,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,y)),B=n.xOrigin||0,E=n.yOrigin||0,y!==No&&(w=y[0],I=y[1],C=y[2],L=y[3],u=z=y[4],f=F=y[5],y.length===6?(h=Math.sqrt(w*w+I*I),A=Math.sqrt(L*L+C*C),g=w||I?Ss(I,w)*Or:0,M=C||L?Ss(C,L)*Or+g:0,M&&(A*=Math.abs(Math.cos(M*Cs))),n.svg&&(u-=B-(B*w+E*C),f-=E-(B*I+E*L))):(tt=y[6],Ct=y[7],R=y[8],$=y[9],bt=y[10],q=y[11],u=y[12],f=y[13],d=y[14],P=Ss(tt,bt),p=P*Or,P&&(U=Math.cos(-P),v=Math.sin(-P),H=z*U+R*v,O=F*U+$*v,K=tt*U+bt*v,R=z*-v+R*U,$=F*-v+$*U,bt=tt*-v+bt*U,q=Ct*-v+q*U,z=H,F=O,tt=K),P=Ss(-C,bt),m=P*Or,P&&(U=Math.cos(-P),v=Math.sin(-P),H=w*U-R*v,O=I*U-$*v,K=C*U-bt*v,q=L*v+q*U,w=H,I=O,C=K),P=Ss(I,w),g=P*Or,P&&(U=Math.cos(P),v=Math.sin(P),H=w*U+I*v,O=z*U+F*v,I=I*U-w*v,F=F*U-z*v,w=H,z=O),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),h=Ne(Math.sqrt(w*w+I*I+C*C)),A=Ne(Math.sqrt(F*F+tt*tt)),P=Ss(z,F),M=Math.abs(P)>2e-4?P*Or:0,x=q?1/(q<0?-q:q):0),n.svg&&(H=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Jp(Si(t,Re)),H&&t.setAttribute("transform",H))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(h*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(A*=-1,M+=M<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ne(h),n.scaleY=Ne(A),n.rotation=Ne(g)+a,n.rotationX=Ne(p)+a,n.rotationY=Ne(m)+a,n.skewX=M+a,n.skewY=_+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Un]=ja(c)),n.xOffset=n.yOffset=0,n.force3D=Fn.force3D,n.renderTransform=n.svg?Rv:Wp?Kp:Pv,n.uncache=0,n},ja=function(t){return(t=t.split(" "))[0]+" "+t[1]},Ru=function(t,e,n){var i=cn(e);return Ne(parseFloat(e)+parseFloat(lr(t,"x",n+"px",i)))+i},Pv=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Kp(t,e)},Ur="0deg",Uo="0px",Nr=") ",Kp=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,A=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,M=n.target,_=n.zOrigin,x="",B=m==="auto"&&t&&t!==1||m===!0;if(_&&(f!==Ur||u!==Ur)){var E=parseFloat(u)*Cs,y=Math.sin(E),P=Math.cos(E),U;E=parseFloat(f)*Cs,U=Math.cos(E),o=Ru(M,o,y*U*-_),a=Ru(M,a,-Math.sin(E)*-_),l=Ru(M,l,P*U*-_+_)}p!==Uo&&(x+="perspective("+p+Nr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(B||o!==Uo||a!==Uo||l!==Uo)&&(x+=l!==Uo||B?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Nr),c!==Ur&&(x+="rotate("+c+Nr),u!==Ur&&(x+="rotateY("+u+Nr),f!==Ur&&(x+="rotateX("+f+Nr),(d!==Ur||h!==Ur)&&(x+="skew("+d+", "+h+Nr),(A!==1||g!==1)&&(x+="scale("+A+", "+g+Nr),M.style[Re]=x||"translate(0, 0)"},Rv=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,A=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,M=n.forceCSS,_=parseFloat(o),x=parseFloat(a),B,E,y,P,U;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Cs,c*=Cs,B=Math.cos(l)*f,E=Math.sin(l)*f,y=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=Cs,U=Math.tan(c-u),U=Math.sqrt(1+U*U),y*=U,P*=U,u&&(U=Math.tan(u),U=Math.sqrt(1+U*U),B*=U,E*=U)),B=Ne(B),E=Ne(E),y=Ne(y),P=Ne(P)):(B=f,P=d,E=y=0),(_&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(_=lr(h,"x",o,"px"),x=lr(h,"y",a,"px")),(A||g||p||m)&&(_=Ne(_+A-(A*B+g*y)+p),x=Ne(x+g-(A*E+g*P)+m)),(i||s)&&(U=h.getBBox(),_=Ne(_+i/100*U.width),x=Ne(x+s/100*U.height)),U="matrix("+B+","+E+","+y+","+P+","+_+","+x+")",h.setAttribute("transform",U),M&&(h.style[Re]=U)},Dv=function(t,e,n,i,s){var o=360,a=Je(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Or:1),c=l-i,u=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Lp)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Lp)%o-~~(c/o)*o)),t._pt=d=new yn(t._pt,e,n,i,c,Av),d.e=u,d.u="deg",t._props.push(n),d},kp=function(t,e){for(var n in e)t[n]=e[n];return t},Iv=function(t,e,n){var i=kp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,A;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Re]=e,a=Oo(n,1),kr(n,Re),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Re],o[Re]=e,a=Oo(n,1),o[Re]=c);for(l in Fi)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=cn(c),A=cn(u),f=h!==A?lr(n,l,c,A):parseFloat(c),d=parseFloat(u),t._pt=new yn(t._pt,a,l,f,d-f,Du),t._pt.u=A||0,t._props.push(l));kp(a,i)};xn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Za[t>1?"border"+r:r]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(A){return Li(a,A,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(A,g){return h[A]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,h,f)}});var ku={name:"css",register:Lu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,f,d,h,A,g,p,m,M,_,x,B,E,y,P;Uu||Lu(),this.styles=this.styles||Vp(t),P=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(Dn[g]&&Eu(g,e,n,i,t,s)))){if(h=typeof u,A=Za[g],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Es(u)),A)A(this,t,g,u,n)&&(y=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",Di.lastIndex=0,Di.test(c)||(p=cn(c),m=cn(u)),m?p!==m&&(c=lr(t,g,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),P.push(g,0,a[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Je(c)&&~c.indexOf("random(")&&(c=Es(c)),cn(c+"")||c==="auto"||(c+=Fn.units[g]||cn(Li(t,g))||""),(c+"").charAt(1)==="="&&(c=Li(t,g))):c=Li(t,g),d=parseFloat(c),M=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),f=parseFloat(u),g in Ei&&(g==="autoAlpha"&&(d===1&&Li(t,"visibility")==="hidden"&&f&&(d=0),P.push("visibility",0,a.visibility),ar(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=Ei[g],~g.indexOf(",")&&(g=g.split(",")[0]))),_=g in Fi,_){if(this.styles.save(g),x||(B=t._gsap,B.renderTransform&&!e.parseTransform||Oo(t,e.parseTransform),E=e.smoothOrigin!==!1&&B.smooth,x=this._pt=new yn(this._pt,a,Re,0,1,B.renderTransform,B,0,-1),x.dep=1),g==="scale")this._pt=new yn(this._pt,B,"scaleY",B.scaleY,(M?Lr(B.scaleY,M+f):f)-B.scaleY||0,Du),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){P.push(Un,0,a[Un]),u=Tv(u),B.svg?Fu(t,u,0,E,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==B.zOrigin&&ar(this,B,"zOrigin",B.zOrigin,m),ar(this,a,g,ja(c),ja(u)));continue}else if(g==="svgOrigin"){Fu(t,u,1,E,0,this);continue}else if(g in qp){Dv(this,B,g,d,M?Lr(d,M+u):u);continue}else if(g==="smoothOrigin"){ar(this,B,"smooth",B.smooth,u);continue}else if(g==="force3D"){B[g]=u;continue}else if(g==="transform"){Iv(this,u,t);continue}}else g in a||(g=Ts(g)||g);if(_||(f||f===0)&&(d||d===0)&&!pv.test(u)&&g in a)p=(c+"").substr((d+"").length),f||(f=0),m=cn(u)||(g in Fn.units?Fn.units[g]:p),p!==m&&(d=lr(t,g,c,m)),this._pt=new yn(this._pt,_?B:a,g,d,(M?Lr(d,M+f):f)-d,!_&&(m==="px"||g==="zIndex")&&e.autoRound!==!1?gv:Du),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=mv);else if(g in a)Cv.call(this,t,g,c,M?M+u:u);else if(g in t)this.add(t,g,c||t[g],M?M+u:u,i,s);else if(g!=="parseTransform"){Xa(g,u);continue}_||(g in a?P.push(g,0,a[g]):P.push(g,1,c||t[g])),o.push(g)}}y&&Bu(this)},render:function(t,e){if(e.tween._time||!Nu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Li,aliases:Ei,getSetter:function(t,e,n){var i=Ei[e];return i&&i.indexOf(",")<0&&(e=i),e in Fi&&e!==Un&&(t._gsap.x||Li(t,"x"))?n&&Ip===n?e==="scale"?yv:xv:(Ip=n||{})&&(e==="scale"?wv:Mv):t.style&&!Wa(t.style[e])?vv:~e.indexOf("-")?_v:Ka(t,e)},core:{_removeProperty:kr,_getMatrix:zu}};pn.utils.checkPrefix=Ts;pn.core.getStyleSaver=Vp;(function(r,t,e,n){var i=xn(r+","+t+","+e,function(s){Fi[s]=1});xn(t,function(s){Fn.units[s]="deg",qp[s]=1}),Ei[i[13]]=r+","+t,xn(n,function(s){var o=s.split(":");Ei[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Fn.units[r]="px"});pn.registerPlugin(ku);var Kt=pn.registerPlugin(ku)||pn,dS=Kt.core.Tween;function Zp(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Lv(r,t,e){return t&&Zp(r.prototype,t),e&&Zp(r,e),r}var un,el,Fv,Qn,cr,ur,Ps,$p,Hr,ko,tA,Ui,ui,eA,nA=function(){return un||typeof window<"u"&&(un=window.gsap)&&un.registerPlugin&&un},iA=1,Bs=[],ee=[],hi=[],Ho=Date.now,Hu=function(t,e){return e},Uv=function(){var t=ko.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ee),i.push.apply(i,hi),ee=n,hi=i,Hu=function(o,a){return e[o](a)}},Oi=function(t,e){return~hi.indexOf(t)&&hi[hi.indexOf(t)+1][e]},Qo=function(t){return!!~tA.indexOf(t)},Mn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},wn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},$a="scrollLeft",tl="scrollTop",Qu=function(){return Ui&&Ui.isPressed||ee.cache++},nl=function(t,e){var n=function i(s){if(s||s===0){iA&&(Qn.history.scrollRestoration="manual");var o=Ui&&Ui.isPressed;s=i.v=Math.round(s)||(Ui&&Ui.iOS?1:0),t(s),i.cacheID=ee.cache,o&&Hu("ss",s)}else(e||ee.cache!==i.cacheID||Hu("ref"))&&(i.cacheID=ee.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},An={s:$a,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:nl(function(r){return arguments.length?Qn.scrollTo(r,We.sc()):Qn.pageXOffset||cr[$a]||ur[$a]||Ps[$a]||0})},We={s:tl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:An,sc:nl(function(r){return arguments.length?Qn.scrollTo(An.sc(),r):Qn.pageYOffset||cr[tl]||ur[tl]||Ps[tl]||0})},En=function(t,e){return(e&&e._ctx&&e._ctx.selector||un.utils.toArray)(t)[0]||(typeof t=="string"&&un.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ni=function(t,e){var n=e.s,i=e.sc;Qo(t)&&(t=cr.scrollingElement||ur);var s=ee.indexOf(t),o=i===We.sc?1:2;!~s&&(s=ee.push(t)-1),ee[s+o]||Mn(t,"scroll",Qu);var a=ee[s+o],l=a||(ee[s+o]=nl(Oi(t,n),!0)||(Qo(t)?i:nl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=un.getProperty(t,"scrollBehavior")==="smooth"),l},il=function(t,e,n){var i=t,s=t,o=Ho(),a=o,l=e||50,c=Math.max(500,l*3),u=function(A,g){var p=Ho();g||p-o>l?(s=i,i=A,a=o,o=p):n?i+=A:i=s+(A-s)/(p-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(A){var g=a,p=s,m=Ho();return(A||A===0)&&A!==i&&u(A),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-g)*1e3};return{update:u,reset:f,getVelocity:d}},zo=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},jp=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},rA=function(){ko=un.core.globals().ScrollTrigger,ko&&ko.core&&Uv()},sA=function(t){return un=t||nA(),!el&&un&&typeof document<"u"&&document.body&&(Qn=window,cr=document,ur=cr.documentElement,Ps=cr.body,tA=[Qn,cr,ur,Ps],Fv=un.utils.clamp,eA=un.core.context||function(){},Hr="onpointerenter"in Ps?"pointer":"mouse",$p=Oe.isTouch=Qn.matchMedia&&Qn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Qn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ui=Oe.eventTypes=("ontouchstart"in ur?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ur?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return iA=0},500),rA(),el=1),el};An.op=We;ee.cache=0;var Oe=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){el||sA(un)||console.warn("Please gsap.registerPlugin(Observer)"),ko||rA();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,A=n.wheelSpeed,g=n.event,p=n.onDragStart,m=n.onDragEnd,M=n.onDrag,_=n.onPress,x=n.onRelease,B=n.onRight,E=n.onLeft,y=n.onUp,P=n.onDown,U=n.onChangeX,v=n.onChangeY,w=n.onChange,I=n.onToggleX,C=n.onToggleY,L=n.onHover,z=n.onHoverEnd,F=n.onMove,H=n.ignoreCheck,O=n.isNormalizer,K=n.onGestureStart,R=n.onGestureEnd,$=n.onWheel,bt=n.onEnable,Ct=n.onDisable,q=n.onClick,tt=n.scrollSpeed,dt=n.capture,ot=n.allowClicks,Tt=n.lockAxis,Et=n.onLockAxis;this.target=a=En(a)||ur,this.vars=n,h&&(h=un.utils.toArray(h)),i=i||1e-9,s=s||0,A=A||1,tt=tt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Qn.getComputedStyle(Ps).lineHeight)||22);var Nt,lt,J,T,it,rt,et,N=this,pt=0,ut=0,D=n.passive||!u,S=Ni(a,An),W=Ni(a,We),nt=S(),at=W(),j=~o.indexOf("touch")&&!~o.indexOf("pointer")&&ui[0]==="pointerdown",Rt=Qo(a),ft=a.ownerDocument||cr,_t=[0,0,0],Wt=[0,0,0],ht=0,Bt=function(){return ht=Ho()},Dt=function(Lt,ue){return(N.event=Lt)&&h&&~h.indexOf(Lt.target)||ue&&j&&Lt.pointerType!=="touch"||H&&H(Lt,ue)},Ht=function(){N._vx.reset(),N._vy.reset(),lt.pause(),f&&f(N)},Pt=function(){var Lt=N.deltaX=jp(_t),ue=N.deltaY=jp(Wt),yt=Math.abs(Lt)>=i,Qt=Math.abs(ue)>=i;w&&(yt||Qt)&&w(N,Lt,ue,_t,Wt),yt&&(B&&N.deltaX>0&&B(N),E&&N.deltaX<0&&E(N),U&&U(N),I&&N.deltaX<0!=pt<0&&I(N),pt=N.deltaX,_t[0]=_t[1]=_t[2]=0),Qt&&(P&&N.deltaY>0&&P(N),y&&N.deltaY<0&&y(N),v&&v(N),C&&N.deltaY<0!=ut<0&&C(N),ut=N.deltaY,Wt[0]=Wt[1]=Wt[2]=0),(T||J)&&(F&&F(N),J&&(M(N),J=!1),T=!1),rt&&!(rt=!1)&&Et&&Et(N),it&&($(N),it=!1),Nt=0},qt=function(Lt,ue,yt){_t[yt]+=Lt,Wt[yt]+=ue,N._vx.update(Lt),N._vy.update(ue),c?Nt||(Nt=requestAnimationFrame(Pt)):Pt()},Vt=function(Lt,ue){Tt&&!et&&(N.axis=et=Math.abs(Lt)>Math.abs(ue)?"x":"y",rt=!0),et!=="y"&&(_t[2]+=Lt,N._vx.update(Lt,!0)),et!=="x"&&(Wt[2]+=ue,N._vy.update(ue,!0)),c?Nt||(Nt=requestAnimationFrame(Pt)):Pt()},oe=function(Lt){if(!Dt(Lt,1)){Lt=zo(Lt,u);var ue=Lt.clientX,yt=Lt.clientY,Qt=ue-N.x,zt=yt-N.y,Xt=N.isDragging;N.x=ue,N.y=yt,(Xt||Math.abs(N.startX-ue)>=s||Math.abs(N.startY-yt)>=s)&&(M&&(J=!0),Xt||(N.isDragging=!0),Vt(Qt,zt),Xt||p&&p(N))}},k=N.onPress=function(Ot){Dt(Ot,1)||Ot&&Ot.button||(N.axis=et=null,lt.pause(),N.isPressed=!0,Ot=zo(Ot),pt=ut=0,N.startX=N.x=Ot.clientX,N.startY=N.y=Ot.clientY,N._vx.reset(),N._vy.reset(),Mn(O?a:ft,ui[1],oe,D,!0),N.deltaX=N.deltaY=0,_&&_(N))},ct=N.onRelease=function(Ot){if(!Dt(Ot,1)){wn(O?a:ft,ui[1],oe,!0);var Lt=!isNaN(N.y-N.startY),ue=N.isDragging,yt=ue&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),Qt=zo(Ot);!yt&&Lt&&(N._vx.reset(),N._vy.reset(),u&&ot&&un.delayedCall(.08,function(){if(Ho()-ht>300&&!Ot.defaultPrevented){if(Ot.target.click)Ot.target.click();else if(ft.createEvent){var zt=ft.createEvent("MouseEvents");zt.initMouseEvent("click",!0,!0,Qn,1,Qt.screenX,Qt.screenY,Qt.clientX,Qt.clientY,!1,!1,!1,!1,0,null),Ot.target.dispatchEvent(zt)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,f&&ue&&!O&&lt.restart(!0),m&&ue&&m(N),x&&x(N,yt)}},Z=function(Lt){return Lt.touches&&Lt.touches.length>1&&(N.isGesturing=!0)&&K(Lt,N.isDragging)},st=function(){return(N.isGesturing=!1)||R(N)},mt=function(Lt){if(!Dt(Lt)){var ue=S(),yt=W();qt((ue-nt)*tt,(yt-at)*tt,1),nt=ue,at=yt,f&&lt.restart(!0)}},gt=function(Lt){if(!Dt(Lt)){Lt=zo(Lt,u),$&&(it=!0);var ue=(Lt.deltaMode===1?l:Lt.deltaMode===2?Qn.innerHeight:1)*A;qt(Lt.deltaX*ue,Lt.deltaY*ue,0),f&&!O&&lt.restart(!0)}},Jt=function(Lt){if(!Dt(Lt)){var ue=Lt.clientX,yt=Lt.clientY,Qt=ue-N.x,zt=yt-N.y;N.x=ue,N.y=yt,T=!0,f&&lt.restart(!0),(Qt||zt)&&Vt(Qt,zt)}},me=function(Lt){N.event=Lt,L(N)},be=function(Lt){N.event=Lt,z(N)},ie=function(Lt){return Dt(Lt)||zo(Lt,u)&&q(N)};lt=N._dc=un.delayedCall(d||.25,Ht).pause(),N.deltaX=N.deltaY=0,N._vx=il(0,50,!0),N._vy=il(0,50,!0),N.scrollX=S,N.scrollY=W,N.isDragging=N.isGesturing=N.isPressed=!1,eA(this),N.enable=function(Ot){return N.isEnabled||(Mn(Rt?ft:a,"scroll",Qu),o.indexOf("scroll")>=0&&Mn(Rt?ft:a,"scroll",mt,D,dt),o.indexOf("wheel")>=0&&Mn(a,"wheel",gt,D,dt),(o.indexOf("touch")>=0&&$p||o.indexOf("pointer")>=0)&&(Mn(a,ui[0],k,D,dt),Mn(ft,ui[2],ct),Mn(ft,ui[3],ct),ot&&Mn(a,"click",Bt,!0,!0),q&&Mn(a,"click",ie),K&&Mn(ft,"gesturestart",Z),R&&Mn(ft,"gestureend",st),L&&Mn(a,Hr+"enter",me),z&&Mn(a,Hr+"leave",be),F&&Mn(a,Hr+"move",Jt)),N.isEnabled=!0,Ot&&Ot.type&&k(Ot),bt&&bt(N)),N},N.disable=function(){N.isEnabled&&(Bs.filter(function(Ot){return Ot!==N&&Qo(Ot.target)}).length||wn(Rt?ft:a,"scroll",Qu),N.isPressed&&(N._vx.reset(),N._vy.reset(),wn(O?a:ft,ui[1],oe,!0)),wn(Rt?ft:a,"scroll",mt,dt),wn(a,"wheel",gt,dt),wn(a,ui[0],k,dt),wn(ft,ui[2],ct),wn(ft,ui[3],ct),wn(a,"click",Bt,!0),wn(a,"click",ie),wn(ft,"gesturestart",Z),wn(ft,"gestureend",st),wn(a,Hr+"enter",me),wn(a,Hr+"leave",be),wn(a,Hr+"move",Jt),N.isEnabled=N.isPressed=N.isDragging=!1,Ct&&Ct(N))},N.kill=N.revert=function(){N.disable();var Ot=Bs.indexOf(N);Ot>=0&&Bs.splice(Ot,1),Ui===N&&(Ui=0)},Bs.push(N),O&&Qo(a)&&(Ui=N),N.enable(g)},Lv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Oe.version="3.12.5";Oe.create=function(r){return new Oe(r)};Oe.register=sA;Oe.getAll=function(){return Bs.slice()};Oe.getById=function(r){return Bs.filter(function(t){return t.vars.id===r})[0]};nA()&&un.registerPlugin(Oe);var It,Is,ce,De,fi,Me,MA,_l,ea,Jo,Vo,rl,mn,Ml,Ku,bn,oA,aA,Ls,EA,Gu,SA,Sn,Zu,bA,CA,hr,ju,ih,Fs,rh,xl,$u,Vu,sl=1,gn=Date.now,Wu=gn(),ii=0,Wo=0,lA=function(t,e,n){var i=Vn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},cA=function(t,e){return e&&(!Vn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Nv=function r(){return Wo&&requestAnimationFrame(r)},uA=function(){return Ml=1},hA=function(){return Ml=0},bi=function(t){return t},Xo=function(t){return Math.round(t*1e5)/1e5||0},TA=function(){return typeof window<"u"},BA=function(){return It||TA()&&(It=window.gsap)&&It.registerPlugin&&It},Yr=function(t){return!!~MA.indexOf(t)},PA=function(t){return(t==="Height"?rh:ce["inner"+t])||fi["client"+t]||Me["client"+t]},RA=function(t){return Oi(t,"getBoundingClientRect")||(Yr(t)?function(){return vl.width=ce.innerWidth,vl.height=rh,vl}:function(){return zi(t)})},Ov=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Oi(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?PA(s):t["client"+s])||0}},zv=function(t,e){return!e||~hi.indexOf(t)?RA(t):function(){return vl}},Ci=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Oi(t,n))?o()-RA(t)()[s]:Yr(t)?(fi[n]||Me[n])-PA(i):t[n]-t["offset"+i])},ol=function(t,e){for(var n=0;n<Ls.length;n+=3)(!e||~e.indexOf(Ls[n+1]))&&t(Ls[n],Ls[n+1],Ls[n+2])},Vn=function(t){return typeof t=="string"},Tn=function(t){return typeof t=="function"},Yo=function(t){return typeof t=="number"},Qr=function(t){return typeof t=="object"},Go=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Xu=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Rs=Math.abs,DA="left",IA="top",sh="right",oh="bottom",Vr="width",Wr="height",Ko="Right",Zo="Left",jo="Top",$o="Bottom",Xe="padding",ei="margin",Ns="Width",ah="Height",Ke="px",ni=function(t){return ce.getComputedStyle(t)},kv=function(t){var e=ni(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},fA=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zi=function(t,e){var n=e&&ni(t)[Ku]!=="matrix(1, 0, 0, 1, 0, 0)"&&It.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},yl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},LA=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Hv=function(t){return function(e){return It.utils.snap(LA(t),e)}},lh=function(t){var e=It.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Qv=function(t){return function(e,n){return lh(LA(t))(e,n.direction)}},al=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},rn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},nn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},ll=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},dA={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},cl={toggleActions:"play",anticipatePin:0},wl={top:0,left:0,center:.5,bottom:1,right:1},pl=function(t,e){if(Vn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in wl?wl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},ul=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,A=De.createElement("div"),g=Yr(n)||Oi(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=g?Me:n,M=t.indexOf("start")!==-1,_=M?c:u,x="border-color:"+_+";font-size:"+f+";color:"+_+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(x+=(i===We?sh:oh)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),A._isStart=M,A.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),A.style.cssText=x,A.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(A,m.children[0]):m.appendChild(A),A._offset=A["offset"+i.op.d2],Al(A,0,i,M),A},Al=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ns]=1,s["border"+a+Ns]=0,s[n.p]=e+"px",It.set(t,s)},ne=[],th={},na,pA=function(){return gn()-ii>34&&(na||(na=requestAnimationFrame(ki)))},Ds=function(){(!Sn||!Sn.isPressed||Sn.startX>Me.clientWidth)&&(ee.cache++,Sn?na||(na=requestAnimationFrame(ki)):ki(),ii||Jr("scrollStart"),ii=gn())},Yu=function(){CA=ce.innerWidth,bA=ce.innerHeight},qo=function(){ee.cache++,!mn&&!SA&&!De.fullscreenElement&&!De.webkitFullscreenElement&&(!Zu||CA!==ce.innerWidth||Math.abs(ce.innerHeight-bA)>ce.innerHeight*.25)&&_l.restart(!0)},qr={},Gv=[],FA=function r(){return nn(Yt,"scrollEnd",r)||Gr(!0)},Jr=function(t){return qr[t]&&qr[t].map(function(e){return e()})||Gv},Gn=[],UA=function(t){for(var e=0;e<Gn.length;e+=5)(!t||Gn[e+4]&&Gn[e+4].query===t)&&(Gn[e].style.cssText=Gn[e+1],Gn[e].getBBox&&Gn[e].setAttribute("transform",Gn[e+2]||""),Gn[e+3].uncache=1)},ch=function(t,e){var n;for(bn=0;bn<ne.length;bn++)n=ne[bn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));xl=!0,e&&UA(e),e||Jr("revert")},NA=function(t,e){ee.cache++,(e||!Cn)&&ee.forEach(function(n){return Tn(n)&&n.cacheID++&&(n.rec=0)}),Vn(t)&&(ce.history.scrollRestoration=ih=t)},Cn,Xr=0,AA,Vv=function(){if(AA!==Xr){var t=AA=Xr;requestAnimationFrame(function(){return t===Xr&&Gr(!0)})}},OA=function(){Me.appendChild(Fs),rh=!Sn&&Fs.offsetHeight||ce.innerHeight,Me.removeChild(Fs)},mA=function(t){return ea(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Gr=function(t,e){if(ii&&!t&&!xl){rn(Yt,"scrollEnd",FA);return}OA(),Cn=Yt.isRefreshing=!0,ee.forEach(function(i){return Tn(i)&&++i.cacheID&&(i.rec=i())});var n=Jr("refreshInit");EA&&Yt.sort(),e||ch(),ee.forEach(function(i){Tn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ne.slice(0).forEach(function(i){return i.refresh()}),xl=!1,ne.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),$u=1,mA(!0),ne.forEach(function(i){var s=Ci(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),mA(!1),$u=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ee.forEach(function(i){Tn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),NA(ih,1),_l.pause(),Xr++,Cn=2,ki(2),ne.forEach(function(i){return Tn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Cn=Yt.isRefreshing=!1,Jr("refresh")},eh=0,ml=1,ta,ki=function(t){if(t===2||!Cn&&!xl){Yt.isUpdating=!0,ta&&ta.update(0);var e=ne.length,n=gn(),i=n-Wu>=50,s=e&&ne[0].scroll();if(ml=eh>s?-1:1,Cn||(eh=s),i&&(ii&&!Ml&&n-ii>200&&(ii=0,Jr("scrollEnd")),Vo=Wu,Wu=n),ml<0){for(bn=e;bn-- >0;)ne[bn]&&ne[bn].update(0,i);ml=1}else for(bn=0;bn<e;bn++)ne[bn]&&ne[bn].update(0,i);Yt.isUpdating=!1}na=0},nh=[DA,IA,oh,sh,ei+$o,ei+Ko,ei+jo,ei+Zo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],gl=nh.concat([Vr,Wr,"boxSizing","max"+Ns,"max"+ah,"position",ei,Xe,Xe+jo,Xe+Ko,Xe+$o,Xe+Zo]),Wv=function(t,e,n){Us(n);var i=t._gsap;if(i.spacerIsNative)Us(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},qu=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=nh.length,o=e.style,a=t.style,l;s--;)l=nh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[oh]=a[sh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Vr]=yl(t,An)+Ke,o[Wr]=yl(t,We)+Ke,o[Xe]=a[ei]=a[IA]=a[DA]="0",Us(i),a[Vr]=a["max"+Ns]=n[Vr],a[Wr]=a["max"+ah]=n[Wr],a[Xe]=n[Xe],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Xv=/([A-Z])/g,Us=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||It.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Xv,"-$1").toLowerCase())}},hl=function(t){for(var e=gl.length,n=t.style,i=[],s=0;s<e;s++)i.push(gl[s],n[gl[s]]);return i.t=t,i},Yv=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},vl={left:0,top:0},gA=function(t,e,n,i,s,o,a,l,c,u,f,d,h,A){Tn(t)&&(t=t(l)),Vn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?pl("0"+t.substr(3),n):0));var g=h?h.time():0,p,m,M;if(h&&h.seek(0),isNaN(t)||(t=+t),Yo(t))h&&(t=It.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,t)),a&&Al(a,n,i,!0);else{Tn(e)&&(e=e(l));var _=(t||"0").split(" "),x,B,E,y;M=En(e,l)||Me,x=zi(M)||{},(!x||!x.left&&!x.top)&&ni(M).display==="none"&&(y=M.style.display,M.style.display="block",x=zi(M),y?M.style.display=y:M.style.removeProperty("display")),B=pl(_[0],x[i.d]),E=pl(_[1]||"0",n),t=x[i.p]-c[i.p]-u+B+s-E,a&&Al(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(A&&(l[A]=t||-.001,t<0&&(t=0)),o){var P=t+n,U=o._isStart;p="scroll"+i.d2,Al(o,P,i,U&&P>20||!U&&(f?Math.max(Me[p],fi[p]):o.parentNode[p])<=P+1),f&&(c=zi(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Ke))}return h&&M&&(p=zi(M),h.seek(d),m=zi(M),h._caScrollDist=p[i.p]-m[i.p],t=t/h._caScrollDist*d),h&&h.seek(g),h?t:Math.round(t)},qv=/(webkit|moz|length|cssText|inset)/i,vA=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Me){t._stOrig=s.cssText,a=ni(t);for(o in a)!+o&&!qv.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;It.core.getCache(t).uncache=1,e.appendChild(t)}},zA=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},fl=function(t,e,n){var i={};i[e.p]="+="+n,It.set(t,i)},_A=function(t,e){var n=Ni(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,A={};c=c||n();var g=zA(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=A,A[i]=function(){return g(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ee.cache++,o.tween&&ki()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=It.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},rn(t,"wheel",n.wheelHandler),Yt.isTouch&&rn(t,"touchmove",n.wheelHandler),s},Yt=function(){function r(e,n){Is||r.register(It)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ju(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Wo){this.update=this.refresh=this.kill=bi;return}n=fA(Vn(n)||Yo(n)||n.nodeType?{trigger:n}:n,cl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,A=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,M=s.onSnapComplete,_=s.once,x=s.snap,B=s.pinReparent,E=s.pinSpacer,y=s.containerAnimation,P=s.fastScrollEnd,U=s.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?An:We,w=!f&&f!==0,I=En(n.scroller||ce),C=It.core.getCache(I),L=Yr(I),z=("pinType"in n?n.pinType:Oi(I,"pinType")||L&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=w&&n.toggleActions.split(" "),O="markers"in n?n.markers:cl.markers,K=L?0:parseFloat(ni(I)["border"+v.p2+Ns])||0,R=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(R)},bt=Ov(I,L,v),Ct=zv(I,L),q=0,tt=0,dt=0,ot=Ni(I,v),Tt,Et,Nt,lt,J,T,it,rt,et,N,pt,ut,D,S,W,nt,at,j,Rt,ft,_t,Wt,ht,Bt,Dt,Ht,Pt,qt,Vt,oe,k,ct,Z,st,mt,gt,Jt,me,be;if(R._startClamp=R._endClamp=!1,R._dir=v,p*=45,R.scroller=I,R.scroll=y?y.time.bind(y):ot,lt=ot(),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(EA=1,n.refreshPriority===-9999&&(ta=R)),C.tweenScroll=C.tweenScroll||{top:_A(I,We),left:_A(I,An)},R.tweenTo=Tt=C.tweenScroll[v.p],R.scrubDuration=function(yt){Z=Yo(yt)&&yt,Z?ct?ct.duration(yt):ct=It.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Z,paused:!0,onComplete:function(){return m&&m(R)}}):(ct&&ct.progress(1).kill(),ct=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(f),oe=0,l||(l=i.vars.id)),x&&((!Qr(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Me.style&&It.set(L?[Me,fi]:I,{scrollBehavior:"auto"}),ee.forEach(function(yt){return Tn(yt)&&yt.target===(L?De.scrollingElement||fi:I)&&(yt.smooth=!1)}),Nt=Tn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Hv(i):x.snapTo==="labelsDirectional"?Qv(i):x.directional!==!1?function(yt,Qt){return lh(x.snapTo)(yt,gn()-tt<500?0:Qt.direction)}:It.utils.snap(x.snapTo),st=x.duration||{min:.1,max:2},st=Qr(st)?Jo(st.min,st.max):Jo(st,st),mt=It.delayedCall(x.delay||Z/2||.1,function(){var yt=ot(),Qt=gn()-tt<500,zt=Tt.tween;if((Qt||Math.abs(R.getVelocity())<10)&&!zt&&!Ml&&q!==yt){var Xt=(yt-T)/S,ze=i&&!w?i.totalProgress():Xt,jt=Qt?0:(ze-k)/(gn()-Vo)*1e3||0,Ce=It.utils.clamp(-Xt,1-Xt,Rs(jt/2)*jt/.185),ke=Xt+(x.inertia===!1?0:Ce),ye,ge,de=x,On=de.onStart,we=de.onInterrupt,b=de.onComplete;if(ye=Nt(ke,R),Yo(ye)||(ye=ke),ge=Math.round(T+ye*S),yt<=it&&yt>=T&&ge!==yt){if(zt&&!zt._initted&&zt.data<=Rs(ge-yt))return;x.inertia===!1&&(Ce=ye-Xt),Tt(ge,{duration:st(Rs(Math.max(Rs(ke-ze),Rs(ye-ze))*.185/jt/.05||0)),ease:x.ease||"power3",data:Rs(ge-yt),onInterrupt:function(){return mt.restart(!0)&&we&&we(R)},onComplete:function(){R.update(),q=ot(),i&&(ct?ct.resetTo("totalProgress",ye,i._tTime/i._tDur):i.progress(ye)),oe=k=i&&!w?i.totalProgress():R.progress,M&&M(R),b&&b(R)}},yt,Ce*S,ge-yt-Ce*S),On&&On(R,Tt.tween)}}else R.isActive&&q!==yt&&mt.restart(!0)}).pause()),l&&(th[l]=R),d=R.trigger=En(d||h!==!0&&h),be=d&&d._gsap&&d._gsap.stRevert,be&&(be=be(R)),h=h===!0?d:En(h),Vn(a)&&(a={targets:d,className:a}),h&&(A===!1||A===ei||(A=!A&&h.parentNode&&h.parentNode.style&&ni(h.parentNode).display==="flex"?!1:Xe),R.pin=h,Et=It.core.getCache(h),Et.spacer?W=Et.pinState:(E&&(E=En(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Et.spacerIsNative=!!E,E&&(Et.spacerState=hl(E))),Et.spacer=j=E||De.createElement("div"),j.classList.add("pin-spacer"),l&&j.classList.add("pin-spacer-"+l),Et.pinState=W=hl(h)),n.force3D!==!1&&It.set(h,{force3D:!0}),R.spacer=j=Et.spacer,Vt=ni(h),Bt=Vt[A+v.os2],ft=It.getProperty(h),_t=It.quickSetter(h,v.a,Ke),qu(h,j,Vt),at=hl(h)),O){ut=Qr(O)?fA(O,dA):dA,N=ul("scroller-start",l,I,v,ut,0),pt=ul("scroller-end",l,I,v,ut,0,N),Rt=N["offset"+v.op.d2];var ie=En(Oi(I,"content")||I);rt=this.markerStart=ul("start",l,ie,v,ut,Rt,0,y),et=this.markerEnd=ul("end",l,ie,v,ut,Rt,0,y),y&&(me=It.quickSetter([rt,et],v.a,Ke)),!z&&!(hi.length&&Oi(I,"fixedMarkers")===!0)&&(kv(L?Me:I),It.set([N,pt],{force3D:!0}),Ht=It.quickSetter(N,v.a,Ke),qt=It.quickSetter(pt,v.a,Ke))}if(y){var Ot=y.vars.onUpdate,Lt=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){R.update(0,0,1),Ot&&Ot.apply(y,Lt||[])})}if(R.previous=function(){return ne[ne.indexOf(R)-1]},R.next=function(){return ne[ne.indexOf(R)+1]},R.revert=function(yt,Qt){if(!Qt)return R.kill(!0);var zt=yt!==!1||!R.enabled,Xt=mn;zt!==R.isReverted&&(zt&&(gt=Math.max(ot(),R.scroll.rec||0),dt=R.progress,Jt=i&&i.progress()),rt&&[rt,et,N,pt].forEach(function(ze){return ze.style.display=zt?"none":"block"}),zt&&(mn=R,R.update(zt)),h&&(!B||!R.isActive)&&(zt?Wv(h,j,W):qu(h,j,ni(h),Dt)),zt||R.update(zt),mn=Xt,R.isReverted=zt)},R.refresh=function(yt,Qt,zt,Xt){if(!((mn||!R.enabled)&&!Qt)){if(h&&yt&&ii){rn(r,"scrollEnd",FA);return}!Cn&&$&&$(R),mn=R,Tt.tween&&!zt&&(Tt.tween.kill(),Tt.tween=0),ct&&ct.pause(),g&&i&&i.revert({kill:!1}).invalidate(),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var ze=bt(),jt=Ct(),Ce=y?y.duration():Ci(I,v),ke=S<=.01,ye=0,ge=Xt||0,de=Qr(zt)?zt.end:n.end,On=n.endTrigger||d,we=Qr(zt)?zt.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),b=R.pinnedContainer=n.pinnedContainer&&En(n.pinnedContainer,R),G=d&&Math.max(0,ne.indexOf(R))||0,X=G,Y,Q,At,St,xt,vt,Ut,Gt,Ft,ae,re,pe,tn;for(O&&Qr(zt)&&(pe=It.getProperty(N,v.p),tn=It.getProperty(pt,v.p));X--;)vt=ne[X],vt.end||vt.refresh(0,1)||(mn=R),Ut=vt.pin,Ut&&(Ut===d||Ut===h||Ut===b)&&!vt.isReverted&&(ae||(ae=[]),ae.unshift(vt),vt.revert(!0,!0)),vt!==ne[X]&&(G--,X--);for(Tn(we)&&(we=we(R)),we=lA(we,"start",R),T=gA(we,d,ze,v,ot(),rt,N,R,jt,K,z,Ce,y,R._startClamp&&"_startClamp")||(h?-.001:0),Tn(de)&&(de=de(R)),Vn(de)&&!de.indexOf("+=")&&(~de.indexOf(" ")?de=(Vn(we)?we.split(" ")[0]:"")+de:(ye=pl(de.substr(2),ze),de=Vn(we)?we:(y?It.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,T):T)+ye,On=d)),de=lA(de,"end",R),it=Math.max(T,gA(de||(On?"100% 0":Ce),On,ze,v,ot()+ye,et,pt,R,jt,K,z,Ce,y,R._endClamp&&"_endClamp"))||-.001,ye=0,X=G;X--;)vt=ne[X],Ut=vt.pin,Ut&&vt.start-vt._pinPush<=T&&!y&&vt.end>0&&(Y=vt.end-(R._startClamp?Math.max(0,vt.start):vt.start),(Ut===d&&vt.start-vt._pinPush<T||Ut===b)&&isNaN(we)&&(ye+=Y*(1-vt.progress)),Ut===h&&(ge+=Y));if(T+=ye,it+=ye,R._startClamp&&(R._startClamp+=ye),R._endClamp&&!Cn&&(R._endClamp=it||-.001,it=Math.min(it,Ci(I,v))),S=it-T||(T-=.01)&&.001,ke&&(dt=It.utils.clamp(0,1,It.utils.normalize(T,it,gt))),R._pinPush=ge,rt&&ye&&(Y={},Y[v.a]="+="+ye,b&&(Y[v.p]="-="+ot()),It.set([rt,et],Y)),h&&!($u&&R.end>=Ci(I,v)))Y=ni(h),St=v===We,At=ot(),Wt=parseFloat(ft(v.a))+ge,!Ce&&it>1&&(re=(L?De.scrollingElement||fi:I).style,re={style:re,value:re["overflow"+v.a.toUpperCase()]},L&&ni(Me)["overflow"+v.a.toUpperCase()]!=="scroll"&&(re.style["overflow"+v.a.toUpperCase()]="scroll")),qu(h,j,Y),at=hl(h),Q=zi(h,!0),Gt=z&&Ni(I,St?An:We)(),A?(Dt=[A+v.os2,S+ge+Ke],Dt.t=j,X=A===Xe?yl(h,v)+S+ge:0,X&&(Dt.push(v.d,X+Ke),j.style.flexBasis!=="auto"&&(j.style.flexBasis=X+Ke)),Us(Dt),b&&ne.forEach(function(se){se.pin===b&&se.vars.pinSpacing!==!1&&(se._subPinOffset=!0)}),z&&ot(gt)):(X=yl(h,v),X&&j.style.flexBasis!=="auto"&&(j.style.flexBasis=X+Ke)),z&&(xt={top:Q.top+(St?At-T:Gt)+Ke,left:Q.left+(St?Gt:At-T)+Ke,boxSizing:"border-box",position:"fixed"},xt[Vr]=xt["max"+Ns]=Math.ceil(Q.width)+Ke,xt[Wr]=xt["max"+ah]=Math.ceil(Q.height)+Ke,xt[ei]=xt[ei+jo]=xt[ei+Ko]=xt[ei+$o]=xt[ei+Zo]="0",xt[Xe]=Y[Xe],xt[Xe+jo]=Y[Xe+jo],xt[Xe+Ko]=Y[Xe+Ko],xt[Xe+$o]=Y[Xe+$o],xt[Xe+Zo]=Y[Xe+Zo],nt=Yv(W,xt,B),Cn&&ot(0)),i?(Ft=i._initted,Gu(1),i.render(i.duration(),!0,!0),ht=ft(v.a)-Wt+S+ge,Pt=Math.abs(S-ht)>1,z&&Pt&&nt.splice(nt.length-2,2),i.render(0,!0,!0),Ft||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Gu(0)):ht=S,re&&(re.value?re.style["overflow"+v.a.toUpperCase()]=re.value:re.style.removeProperty("overflow-"+v.a));else if(d&&ot()&&!y)for(Q=d.parentNode;Q&&Q!==Me;)Q._pinOffset&&(T-=Q._pinOffset,it-=Q._pinOffset),Q=Q.parentNode;ae&&ae.forEach(function(se){return se.revert(!1,!0)}),R.start=T,R.end=it,lt=J=Cn?gt:ot(),!y&&!Cn&&(lt<gt&&ot(gt),R.scroll.rec=0),R.revert(!1,!0),tt=gn(),mt&&(q=-1,mt.restart(!0)),mn=0,i&&w&&(i._initted||Jt)&&i.progress()!==Jt&&i.progress(Jt||0,!0).render(i.time(),!0,!0),(ke||dt!==R.progress||y||g)&&(i&&!w&&i.totalProgress(y&&T<-.001&&!dt?It.utils.normalize(T,it,0):dt,!0),R.progress=ke||(lt-T)/S===dt?0:dt),h&&A&&(j._pinOffset=Math.round(R.progress*ht)),ct&&ct.invalidate(),isNaN(pe)||(pe-=It.getProperty(N,v.p),tn-=It.getProperty(pt,v.p),fl(N,v,pe),fl(rt,v,pe-(Xt||0)),fl(pt,v,tn),fl(et,v,tn-(Xt||0))),ke&&!Cn&&R.update(),u&&!Cn&&!D&&(D=!0,u(R),D=!1)}},R.getVelocity=function(){return(ot()-J)/(gn()-Vo)*1e3||0},R.endAnimation=function(){Go(R.callbackAnimation),i&&(ct?ct.progress(1):i.paused()?w||Go(i,R.direction<0,1):Go(i,i.reversed()))},R.labelToScroll=function(yt){return i&&i.labels&&(T||R.refresh()||T)+i.labels[yt]/i.duration()*S||0},R.getTrailing=function(yt){var Qt=ne.indexOf(R),zt=R.direction>0?ne.slice(0,Qt).reverse():ne.slice(Qt+1);return(Vn(yt)?zt.filter(function(Xt){return Xt.vars.preventOverlaps===yt}):zt).filter(function(Xt){return R.direction>0?Xt.end<=T:Xt.start>=it})},R.update=function(yt,Qt,zt){if(!(y&&!zt&&!yt)){var Xt=Cn===!0?gt:R.scroll(),ze=yt?0:(Xt-T)/S,jt=ze<0?0:ze>1?1:ze||0,Ce=R.progress,ke,ye,ge,de,On,we,b,G;if(Qt&&(J=lt,lt=y?ot():Xt,x&&(k=oe,oe=i&&!w?i.totalProgress():jt)),p&&h&&!mn&&!sl&&ii&&(!jt&&T<Xt+(Xt-J)/(gn()-Vo)*p?jt=1e-4:jt===1&&it>Xt+(Xt-J)/(gn()-Vo)*p&&(jt=.9999)),jt!==Ce&&R.enabled){if(ke=R.isActive=!!jt&&jt<1,ye=!!Ce&&Ce<1,we=ke!==ye,On=we||!!jt!=!!Ce,R.direction=jt>Ce?1:-1,R.progress=jt,On&&!mn&&(ge=jt&&!Ce?0:jt===1?1:Ce===1?2:3,w&&(de=!we&&H[ge+1]!=="none"&&H[ge+1]||H[ge],G=i&&(de==="complete"||de==="reset"||de in i))),U&&(we||G)&&(G||f||!i)&&(Tn(U)?U(R):R.getTrailing(U).forEach(function(At){return At.endAnimation()})),w||(ct&&!mn&&!sl?(ct._dp._time-ct._start!==ct._time&&ct.render(ct._dp._time-ct._start),ct.resetTo?ct.resetTo("totalProgress",jt,i._tTime/i._tDur):(ct.vars.totalProgress=jt,ct.invalidate().restart())):i&&i.totalProgress(jt,!!(mn&&(tt||yt)))),h){if(yt&&A&&(j.style[A+v.os2]=Bt),!z)_t(Xo(Wt+ht*jt));else if(On){if(b=!yt&&jt>Ce&&it+1>Xt&&Xt+1>=Ci(I,v),B)if(!yt&&(ke||b)){var X=zi(h,!0),Y=Xt-T;vA(h,Me,X.top+(v===We?Y:0)+Ke,X.left+(v===We?0:Y)+Ke)}else vA(h,j);Us(ke||b?nt:at),Pt&&jt<1&&ke||_t(Wt+(jt===1&&!b?ht:0))}}x&&!Tt.tween&&!mn&&!sl&&mt.restart(!0),a&&(we||_&&jt&&(jt<1||!Vu))&&ea(a.targets).forEach(function(At){return At.classList[ke||_?"add":"remove"](a.className)}),o&&!w&&!yt&&o(R),On&&!mn?(w&&(G&&(de==="complete"?i.pause().totalProgress(1):de==="reset"?i.restart(!0).pause():de==="restart"?i.restart(!0):i[de]()),o&&o(R)),(we||!Vu)&&(c&&we&&Xu(R,c),F[ge]&&Xu(R,F[ge]),_&&(jt===1?R.kill(!1,1):F[ge]=0),we||(ge=jt===1?1:3,F[ge]&&Xu(R,F[ge]))),P&&!ke&&Math.abs(R.getVelocity())>(Yo(P)?P:2500)&&(Go(R.callbackAnimation),ct?ct.progress(1):Go(i,de==="reverse"?1:!jt,1))):w&&o&&!mn&&o(R)}if(qt){var Q=y?Xt/y.duration()*(y._caScrollDist||0):Xt;Ht(Q+(N._isFlipped?1:0)),qt(Q)}me&&me(-Xt/y.duration()*(y._caScrollDist||0))}},R.enable=function(yt,Qt){R.enabled||(R.enabled=!0,rn(I,"resize",qo),L||rn(I,"scroll",Ds),$&&rn(r,"refreshInit",$),yt!==!1&&(R.progress=dt=0,lt=J=q=ot()),Qt!==!1&&R.refresh())},R.getTween=function(yt){return yt&&Tt?Tt.tween:ct},R.setPositions=function(yt,Qt,zt,Xt){if(y){var ze=y.scrollTrigger,jt=y.duration(),Ce=ze.end-ze.start;yt=ze.start+Ce*yt/jt,Qt=ze.start+Ce*Qt/jt}R.refresh(!1,!1,{start:cA(yt,zt&&!!R._startClamp),end:cA(Qt,zt&&!!R._endClamp)},Xt),R.update()},R.adjustPinSpacing=function(yt){if(Dt&&yt){var Qt=Dt.indexOf(v.d)+1;Dt[Qt]=parseFloat(Dt[Qt])+yt+Ke,Dt[1]=parseFloat(Dt[1])+yt+Ke,Us(Dt)}},R.disable=function(yt,Qt){if(R.enabled&&(yt!==!1&&R.revert(!0,!0),R.enabled=R.isActive=!1,Qt||ct&&ct.pause(),gt=0,Et&&(Et.uncache=1),$&&nn(r,"refreshInit",$),mt&&(mt.pause(),Tt.tween&&Tt.tween.kill()&&(Tt.tween=0)),!L)){for(var zt=ne.length;zt--;)if(ne[zt].scroller===I&&ne[zt]!==R)return;nn(I,"resize",qo),L||nn(I,"scroll",Ds)}},R.kill=function(yt,Qt){R.disable(yt,Qt),ct&&!Qt&&ct.kill(),l&&delete th[l];var zt=ne.indexOf(R);zt>=0&&ne.splice(zt,1),zt===bn&&ml>0&&bn--,zt=0,ne.forEach(function(Xt){return Xt.scroller===R.scroller&&(zt=1)}),zt||Cn||(R.scroll.rec=0),i&&(i.scrollTrigger=null,yt&&i.revert({kill:!1}),Qt||i.kill()),rt&&[rt,et,N,pt].forEach(function(Xt){return Xt.parentNode&&Xt.parentNode.removeChild(Xt)}),ta===R&&(ta=0),h&&(Et&&(Et.uncache=1),zt=0,ne.forEach(function(Xt){return Xt.pin===h&&zt++}),zt||(Et.spacer=0)),n.onKill&&n.onKill(R)},ne.push(R),R.enable(!1,!1),be&&be(R),i&&i.add&&!S){var ue=R.update;R.update=function(){R.update=ue,T||it||R.refresh()},It.delayedCall(.01,R.update),S=.01,T=it=0}else R.refresh();h&&Vv()},r.register=function(n){return Is||(It=n||BA(),TA()&&window.document&&r.enable(),Is=Wo),Is},r.defaults=function(n){if(n)for(var i in n)cl[i]=n[i];return cl},r.disable=function(n,i){Wo=0,ne.forEach(function(o){return o[i?"kill":"disable"](n)}),nn(ce,"wheel",Ds),nn(De,"scroll",Ds),clearInterval(rl),nn(De,"touchcancel",bi),nn(Me,"touchstart",bi),al(nn,De,"pointerdown,touchstart,mousedown",uA),al(nn,De,"pointerup,touchend,mouseup",hA),_l.kill(),ol(nn);for(var s=0;s<ee.length;s+=3)ll(nn,ee[s],ee[s+1]),ll(nn,ee[s],ee[s+2])},r.enable=function(){if(ce=window,De=document,fi=De.documentElement,Me=De.body,It&&(ea=It.utils.toArray,Jo=It.utils.clamp,ju=It.core.context||bi,Gu=It.core.suppressOverwrites||bi,ih=ce.history.scrollRestoration||"auto",eh=ce.pageYOffset,It.core.globals("ScrollTrigger",r),Me)){Wo=1,Fs=document.createElement("div"),Fs.style.height="100vh",Fs.style.position="absolute",OA(),Nv(),Oe.register(It),r.isTouch=Oe.isTouch,hr=Oe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Zu=Oe.isTouch===1,rn(ce,"wheel",Ds),MA=[ce,De,fi,Me],It.matchMedia?(r.matchMedia=function(l){var c=It.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},It.addEventListener("matchMediaInit",function(){return ch()}),It.addEventListener("matchMediaRevert",function(){return UA()}),It.addEventListener("matchMedia",function(){Gr(0,1),Jr("matchMedia")}),It.matchMedia("(orientation: portrait)",function(){return Yu(),Yu})):console.warn("Requires GSAP 3.11.0 or later"),Yu(),rn(De,"scroll",Ds);var n=Me.style,i=n.borderTopStyle,s=It.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=zi(Me),We.m=Math.round(o.top+We.sc())||0,An.m=Math.round(o.left+An.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),rl=setInterval(pA,250),It.delayedCall(.5,function(){return sl=0}),rn(De,"touchcancel",bi),rn(Me,"touchstart",bi),al(rn,De,"pointerdown,touchstart,mousedown",uA),al(rn,De,"pointerup,touchend,mouseup",hA),Ku=It.utils.checkPrefix("transform"),gl.push(Ku),Is=gn(),_l=It.delayedCall(.2,Gr).pause(),Ls=[De,"visibilitychange",function(){var l=ce.innerWidth,c=ce.innerHeight;De.hidden?(oA=l,aA=c):(oA!==l||aA!==c)&&qo()},De,"DOMContentLoaded",Gr,ce,"load",Gr,ce,"resize",qo],ol(rn),ne.forEach(function(l){return l.enable(0,1)}),a=0;a<ee.length;a+=3)ll(nn,ee[a],ee[a+1]),ll(nn,ee[a],ee[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Vu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(rl)||(rl=i)&&setInterval(pA,i),"ignoreMobileResize"in n&&(Zu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ol(nn)||ol(rn,n.autoRefreshEvents||"none"),SA=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=En(n),o=ee.indexOf(s),a=Yr(s);~o&&ee.splice(o,a?6:2),i&&(a?hi.unshift(ce,i,Me,i,fi,i):hi.unshift(s,i))},r.clearMatchMedia=function(n){ne.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Vn(n)?En(n):n).getBoundingClientRect(),a=o[s?Vr:Wr]*i||0;return s?o.right-a>0&&o.left+a<ce.innerWidth:o.bottom-a>0&&o.top+a<ce.innerHeight},r.positionInViewport=function(n,i,s){Vn(n)&&(n=En(n));var o=n.getBoundingClientRect(),a=o[s?Vr:Wr],l=i==null?a/2:i in wl?wl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ce.innerWidth:(o.top+l)/ce.innerHeight},r.killAll=function(n){if(ne.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=qr.killAll||[];qr={},i.forEach(function(s){return s()})}},r}();Yt.version="3.12.5";Yt.saveStyles=function(r){return r?ea(r).forEach(function(t){if(t&&t.style){var e=Gn.indexOf(t);e>=0&&Gn.splice(e,5),Gn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),It.core.getCache(t),ju())}}):Gn};Yt.revert=function(r,t){return ch(!r,t)};Yt.create=function(r,t){return new Yt(r,t)};Yt.refresh=function(r){return r?qo():(Is||Yt.register())&&Gr(!0)};Yt.update=function(r){return++ee.cache&&ki(r===!0?2:0)};Yt.clearScrollMemory=NA;Yt.maxScroll=function(r,t){return Ci(r,t?An:We)};Yt.getScrollFunc=function(r,t){return Ni(En(r),t?An:We)};Yt.getById=function(r){return th[r]};Yt.getAll=function(){return ne.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Yt.isScrolling=function(){return!!ii};Yt.snapDirectional=lh;Yt.addEventListener=function(r,t){var e=qr[r]||(qr[r]=[]);~e.indexOf(t)||e.push(t)};Yt.removeEventListener=function(r,t){var e=qr[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Yt.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var f=[],d=[],h=It.delayedCall(i,function(){u(f,d),f=[],d=[]}).pause();return function(A){f.length||h.restart(!0),f.push(A.trigger),d.push(A),s<=f.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Tn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Tn(s)&&(s=s(),rn(Yt,"refresh",function(){return s=t.batchMax()})),ea(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Yt.create(c))}),e};var xA=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Ju=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Oe.isTouch?" pinch-zoom":""):"none",t===fi&&r(Me,e)},dl={auto:1,scroll:1},Jv=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||It.core.getCache(s),a=gn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Me&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(dl[(l=ni(s)).overflowY]||dl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Yr(s)&&(dl[(l=ni(s)).overflowY]||dl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},kA=function(t,e,n,i){return Oe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Jv,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&rn(De,Oe.eventTypes[0],wA,!1,!0)},onDisable:function(){return nn(De,Oe.eventTypes[0],wA,!0)}})},Kv=/(input|label|select|textarea)/i,yA,wA=function(t){var e=Kv.test(t.target.tagName);(e||yA)&&(t._gsapAllow=!0,yA=e)},Zv=function(t){Qr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=En(t.target)||fi,u=It.core.globals().ScrollSmoother,f=u&&u.get(),d=hr&&(t.content&&En(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),h=Ni(c,We),A=Ni(c,An),g=1,p=(Oe.isTouch&&ce.visualViewport?ce.visualViewport.scale*ce.visualViewport.width:ce.outerWidth)/ce.innerWidth,m=0,M=Tn(i)?function(){return i(a)}:function(){return i||2.8},_,x,B=kA(c,t.type,!0,s),E=function(){return x=!1},y=bi,P=bi,U=function(){l=Ci(c,We),P=Jo(hr?1:0,l),n&&(y=Jo(0,Ci(c,An))),_=Xr},v=function(){d._gsap.y=Xo(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},w=function(){if(x){requestAnimationFrame(E);var O=Xo(a.deltaY/2),K=P(h.v-O);if(d&&K!==h.v+h.offset){h.offset=K-h.v;var R=Xo((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",d._gsap.y=R+"px",h.cacheID=ee.cache,ki()}return!0}h.offset&&v(),x=!0},I,C,L,z,F=function(){U(),I.isActive()&&I.vars.scrollY>l&&(h()>l?I.progress(1)&&h(l):I.resetTo("scrollY",l))};return d&&It.set(d,{y:"+=0"}),t.ignoreCheck=function(H){return hr&&H.type==="touchmove"&&w(H)||g>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},t.onPress=function(){x=!1;var H=g;g=Xo((ce.visualViewport&&ce.visualViewport.scale||1)/p),I.pause(),H!==g&&Ju(c,g>1.01?!0:n?!1:"x"),C=A(),L=h(),U(),_=Xr},t.onRelease=t.onGestureStart=function(H,O){if(h.offset&&v(),!O)z.restart(!0);else{ee.cache++;var K=M(),R,$;n&&(R=A(),$=R+K*.05*-H.velocityX/.227,K*=xA(A,R,$,Ci(c,An)),I.vars.scrollX=y($)),R=h(),$=R+K*.05*-H.velocityY/.227,K*=xA(h,R,$,Ci(c,We)),I.vars.scrollY=P($),I.invalidate().duration(K).play(.01),(hr&&I.vars.scrollY>=l||R>=l-1)&&It.to({},{onUpdate:F,duration:K})}o&&o(H)},t.onWheel=function(){I._ts&&I.pause(),gn()-m>1e3&&(_=0,m=gn())},t.onChange=function(H,O,K,R,$){if(Xr!==_&&U(),O&&n&&A(y(R[2]===O?C+(H.startX-H.x):A()+O-R[1])),K){h.offset&&v();var bt=$[2]===K,Ct=bt?L+H.startY-H.y:h()+K-$[1],q=P(Ct);bt&&Ct!==q&&(L+=q-Ct),h(q)}(K||O)&&ki()},t.onEnable=function(){Ju(c,n?!1:"x"),Yt.addEventListener("refresh",F),rn(ce,"resize",F),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=A.smooth=!1),B.enable()},t.onDisable=function(){Ju(c,!0),nn(ce,"resize",F),Yt.removeEventListener("refresh",F),B.kill()},t.lockAxis=t.lockAxis!==!1,a=new Oe(t),a.iOS=hr,hr&&!h()&&h(1),hr&&It.ticker.add(bi),z=a._dc,I=It.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:zA(h,h(),function(){return I.pause()})},onUpdate:ki,onComplete:z.vars.onComplete}),a};Yt.sort=function(r){return ne.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};Yt.observe=function(r){return new Oe(r)};Yt.normalizeScroll=function(r){if(typeof r>"u")return Sn;if(r===!0&&Sn)return Sn.enable();if(r===!1){Sn&&Sn.kill(),Sn=r;return}var t=r instanceof Oe?r:Zv(r);return Sn&&Sn.target===t.target&&Sn.kill(),Yr(t.target)&&(Sn=t),t};Yt.core={_getVelocityProp:il,_inputObserver:kA,_scrollers:ee,_proxies:hi,bridge:{ss:function(){ii||Jr("scrollStart"),ii=gn()},ref:function(){return mn}}};BA()&&It.registerPlugin(Yt);function QA(r,t,e){return Math.max(r,Math.min(t,e))}var uh=class{constructor(){this.isRunning=!1,this.value=0,this.from=0,this.to=0,this.currentTime=0}advance(t){var e;if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=t;let i=QA(0,this.currentTime/this.duration,1);n=i>=1;let s=n?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=function(s,o,a,l){return function(u,f,d){return(1-d)*u+d*f}(s,o,1-Math.exp(-a*l))}(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),(e=this.onUpdate)===null||e===void 0||e.call(this,this.value,n)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:n,duration:i,easing:s,onStart:o,onUpdate:a}){this.from=this.value=t,this.to=e,this.lerp=n,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,o?.(),this.onUpdate=a}},hh=class{constructor(t,e,{autoResize:n=!0,debounce:i=250}={}){this.wrapper=t,this.content=e,this.width=0,this.height=0,this.scrollHeight=0,this.scrollWidth=0,this.resize=()=>{this.onWrapperResize(),this.onContentResize()},this.onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)},this.onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)},n&&(this.debouncedResize=function(o,a){let l;return function(...c){let u=this;clearTimeout(l),l=setTimeout(()=>{l=void 0,o.apply(u,c)},a)}}(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,e;(t=this.wrapperResizeObserver)===null||t===void 0||t.disconnect(),(e=this.contentResizeObserver)===null||e===void 0||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},El=class{constructor(){this.events={}}emit(t,...e){var n;let i=this.events[t]||[];for(let s=0,o=i.length;s<o;s++)(n=i[s])===null||n===void 0||n.call(i,...e)}on(t,e){var n;return!((n=this.events[t])===null||n===void 0)&&n.push(e)||(this.events[t]=[e]),()=>{var i;this.events[t]=(i=this.events[t])===null||i===void 0?void 0:i.filter(s=>e!==s)}}off(t,e){var n;this.events[t]=(n=this.events[t])===null||n===void 0?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}},HA=100/6,fr={passive:!1},fh=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,this.touchStart={x:0,y:0},this.lastDelta={x:0,y:0},this.window={width:0,height:0},this.emitter=new El,this.onTouchStart=n=>{let{clientX:i,clientY:s}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})},this.onTouchMove=n=>{let{clientX:i,clientY:s}=n.targetTouches?n.targetTouches[0]:n,o=-(i-this.touchStart.x)*this.options.touchMultiplier,a=-(s-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:o,y:a},this.emitter.emit("scroll",{deltaX:o,deltaY:a,event:n})},this.onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})},this.onWheel=n=>{let{deltaX:i,deltaY:s,deltaMode:o}=n;i*=o===1?HA:o===2?this.window.width:1,s*=o===1?HA:o===2?this.window.height:1,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})},this.onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}},window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,fr),this.element.addEventListener("touchstart",this.onTouchStart,fr),this.element.addEventListener("touchmove",this.onTouchMove,fr),this.element.addEventListener("touchend",this.onTouchEnd,fr)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,fr),this.element.removeEventListener("touchstart",this.onTouchStart,fr),this.element.removeEventListener("touchmove",this.onTouchMove,fr),this.element.removeEventListener("touchend",this.onTouchEnd,fr)}},Sl=class{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaMultiplier:a=35,duration:l,easing:c=x=>Math.min(1,1.001-Math.pow(2,-10*x)),lerp:u=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:h="vertical",touchMultiplier:A=1,wheelMultiplier:g=1,autoResize:p=!0,prevent:m,virtualScroll:M,__experimental__naiveDimensions:_=!1}={}){this._isScrolling=!1,this._isStopped=!1,this._isLocked=!1,this._preventNextNativeScrollEvent=!1,this._resetVelocityTimeout=null,this.time=0,this.userData={},this.lastVelocity=0,this.velocity=0,this.direction=0,this.animate=new uh,this.emitter=new El,this.onPointerDown=x=>{x.button===1&&this.reset()},this.onVirtualScroll=x=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(x)===!1)return;let{deltaX:B,deltaY:E,event:y}=x;if(this.emitter.emit("virtual-scroll",{deltaX:B,deltaY:E,event:y}),y.ctrlKey)return;let P=y.type.includes("touch"),U=y.type.includes("wheel");if(this.isTouching=y.type==="touchstart"||y.type==="touchmove",this.options.syncTouch&&P&&y.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();let v=B===0&&E===0,w=this.options.gestureOrientation==="vertical"&&E===0||this.options.gestureOrientation==="horizontal"&&B===0;if(v||w)return;let I=y.composedPath();I=I.slice(0,I.indexOf(this.rootElement));let C=this.options.prevent;if(I.find(H=>{var O,K,R,$,bt;return H instanceof HTMLElement&&(typeof C=="function"&&C?.(H)||((O=H.hasAttribute)===null||O===void 0?void 0:O.call(H,"data-lenis-prevent"))||P&&((K=H.hasAttribute)===null||K===void 0?void 0:K.call(H,"data-lenis-prevent-touch"))||U&&((R=H.hasAttribute)===null||R===void 0?void 0:R.call(H,"data-lenis-prevent-wheel"))||(($=H.classList)===null||$===void 0?void 0:$.contains("lenis"))&&!(!((bt=H.classList)===null||bt===void 0)&&bt.contains("lenis-stopped")))}))return;if(this.isStopped||this.isLocked)return void y.preventDefault();if(!(this.options.syncTouch&&P||this.options.smoothWheel&&U))return this.isScrolling="native",void this.animate.stop();y.preventDefault();let L=E;this.options.gestureOrientation==="both"?L=Math.abs(E)>Math.abs(B)?E:B:this.options.gestureOrientation==="horizontal"&&(L=B);let z=P&&this.options.syncTouch,F=P&&y.type==="touchend"&&Math.abs(L)>5;F&&(L=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+L,Object.assign({programmatic:!1},z?{lerp:F?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling==="native"){let x=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-x,this.direction=Math.sign(this.animatedScroll-x),this.isScrolling="native",this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}},window.lenisVersion="1.1.13",t&&t!==document.documentElement&&t!==document.body||(t=window),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaMultiplier:a,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:h,orientation:d,touchMultiplier:A,wheelMultiplier:g,autoResize:p,prevent:m,virtualScroll:M,__experimental__naiveDimensions:_},this.dimensions=new hh(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new fh(n,{touchMultiplier:A,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName()}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}setScroll(t){this.isHorizontal?this.rootElement.scrollLeft=t:this.rootElement.scrollTop=t}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(t){let e=t-(this.time||t);this.time=t,this.animate.advance(.001*e)}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,duration:s=this.options.duration,easing:o=this.options.easing,lerp:a=this.options.lerp,onStart:l,onComplete:c,force:u=!1,programmatic:f=!0,userData:d}={}){if(!this.isStopped&&!this.isLocked||u){if(typeof t=="string"&&["top","left","start"].includes(t))t=0;else if(typeof t=="string"&&["bottom","right","end"].includes(t))t=this.limit;else{let h;if(typeof t=="string"?h=document.querySelector(t):t instanceof HTMLElement&&t?.nodeType&&(h=t),h){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?g.left:g.top}let A=h.getBoundingClientRect();t=(this.isHorizontal?A.left:A.top)+this.animatedScroll}}if(typeof t=="number"){if(t+=e,t=Math.round(t),this.options.infinite?f&&(this.targetScroll=this.animatedScroll=this.scroll):t=QA(0,t,this.limit),t===this.targetScroll)return l?.(this),void(c==null||c(this));if(this.userData=d??{},n)return this.animatedScroll=this.targetScroll=t,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),void(this.userData={});f||(this.targetScroll=t),this.animate.fromTo(this.animatedScroll,t,{duration:s,easing:o,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(h,A)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),f&&(this.targetScroll=h),A||this.emit(),A&&(this.reset(),this.emit(),c?.(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?function(e,n){return(e%n+n)%n}(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let t="lenis";return this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var gd="169";var jv=0,GA=1,$v=2;var Km=1,t_=2,Xi=3,yr=0,on=1,Yn=2,_r=0,eo=1,oi=2,VA=3,WA=4,e_=5,is=100,n_=101,i_=102,r_=103,s_=104,o_=200,a_=201,l_=202,c_=203,Xh=204,Yh=205,u_=206,h_=207,f_=208,d_=209,p_=210,A_=211,m_=212,g_=213,v_=214,qh=0,Jh=1,Kh=2,so=3,Zh=4,jh=5,$h=6,tf=7,Zm=0,__=1,x_=2,xr=0,y_=1,w_=2,M_=3,Ca=4,E_=5,S_=6,b_=7;var jm=300,oo=301,ao=302,ef=303,nf=304,Fc=306,rf=1e3,os=1001,sf=1002,si=1003,C_=1004;var bl=1005;var mi=1006,dh=1007;var as=1008;var Ki=1009,$m=1010,tg=1011,ma=1012,vd=1013,ls=1014,qi=1015,Ta=1016,_d=1017,xd=1018,lo=1020,eg=35902,ng=1021,ig=1022,gi=1023,rg=1024,sg=1025,no=1026,co=1027,og=1028,yd=1029,ag=1030,wd=1031;var Md=1033,ec=33776,nc=33777,ic=33778,rc=33779,of=35840,af=35841,lf=35842,cf=35843,uf=36196,hf=37492,ff=37496,df=37808,pf=37809,Af=37810,mf=37811,gf=37812,vf=37813,_f=37814,xf=37815,yf=37816,wf=37817,Mf=37818,Ef=37819,Sf=37820,bf=37821,sc=36492,Cf=36494,Tf=36495,lg=36283,Bf=36284,Pf=36285,Rf=36286;var ac=2300,Df=2301,ph=2302,XA=2400,YA=2401,qA=2402;var T_=3200,B_=3201;var P_=0,R_=1,Bi="",Nn="srgb",br="srgb-linear",Ed="display-p3",Uc="display-p3-linear",lc="linear",Ee="srgb",cc="rec709",uc="p3";var Os=7680;var JA=519,D_=512,I_=513,L_=514,cg=515,F_=516,U_=517,N_=518,O_=519,KA=35044;var ZA="300 es",Ji=2e3,hc=2001,wr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jA=1234567,ua=Math.PI/180,ga=180/Math.PI;function As(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function hn(r,t,e){return Math.max(t,Math.min(e,r))}function Sd(r,t){return(r%t+t)%t}function z_(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function k_(r,t,e){return r!==t?(e-r)/(t-r):0}function ha(r,t,e){return(1-e)*r+e*t}function H_(r,t,e,n){return ha(r,t,1-Math.exp(-e*n))}function Q_(r,t=1){return t-Math.abs(Sd(r,t*2)-t)}function G_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function V_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function W_(r,t){return r+Math.floor(Math.random()*(t-r+1))}function X_(r,t){return r+Math.random()*(t-r)}function Y_(r){return r*(.5-Math.random())}function q_(r){r!==void 0&&(jA=r);let t=jA+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function J_(r){return r*ua}function K_(r){return r*ga}function Z_(r){return(r&r-1)===0&&r!==0}function j_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function $_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function tx(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),h=s((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*A,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*A,a*c);break;case"ZYZ":r.set(l*A,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function js(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ba={DEG2RAD:ua,RAD2DEG:ga,generateUUID:As,clamp:hn,euclideanModulo:Sd,mapLinear:z_,inverseLerp:k_,lerp:ha,damp:H_,pingpong:Q_,smoothstep:G_,smootherstep:V_,randInt:W_,randFloat:X_,randFloatSpread:Y_,seededRandom:q_,degToRad:J_,radToDeg:K_,isPowerOfTwo:Z_,ceilPowerOfTwo:j_,floorPowerOfTwo:$_,setQuaternionFromProperEuler:tx,normalize:Bn,denormalize:js},Mt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],A=n[8],g=i[0],p=i[3],m=i[6],M=i[1],_=i[4],x=i[7],B=i[2],E=i[5],y=i[8];return s[0]=o*g+a*M+l*B,s[3]=o*p+a*_+l*E,s[6]=o*m+a*x+l*y,s[1]=c*g+u*M+f*B,s[4]=c*p+u*_+f*E,s[7]=c*m+u*x+f*y,s[2]=d*g+h*M+A*B,s[5]=d*p+h*_+A*E,s[8]=d*m+h*x+A*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,A=e*f+n*d+i*h;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=f*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new te;function ug(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function fc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ex(){let r=fc("canvas");return r.style.display="block",r}var $A={};function oc(r){r in $A||($A[r]=!0,console.warn(r))}function nx(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ix(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rx(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var tm=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),em=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ia={[br]:{transfer:lc,primaries:cc,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[Nn]:{transfer:Ee,primaries:cc,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Uc]:{transfer:lc,primaries:uc,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(em),fromReference:r=>r.applyMatrix3(tm)},[Ed]:{transfer:Ee,primaries:uc,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(em),fromReference:r=>r.applyMatrix3(tm).convertLinearToSRGB()}},sx=new Set([br,Uc]),fe={enabled:!0,_workingColorSpace:br,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!sx.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=ia[t].toReference,i=ia[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return ia[r].primaries},getTransfer:function(r){return r===Bi?lc:ia[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(ia[t].luminanceCoefficients)}};function io(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mh(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var zs,If=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=fc("canvas")),zs.width=t.width,zs.height=t.height;let n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=io(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(io(e[n]/255)*255):e[n]=io(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ox=0,dc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(gh(i[o].image)):s.push(gh(i[o]))}else s=gh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function gh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?If.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ax=0,qn=class r extends wr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=os,i=os,s=mi,o=as,a=gi,l=Ki,c=r.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=As(),this.name="",this.source=new dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rf:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case sf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rf:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case sf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=jm;qn.DEFAULT_ANISOTROPY=1;var Ie=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],A=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(A-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(A+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(h+1)/2,B=(m+1)/2,E=(u+d)/4,y=(f+g)/4,P=(A+p)/4;return _>x&&_>B?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=y/n):x>B?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=P/i):B<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(B),n=y/s,i=P/s),this.set(n,i,s,e),this}let M=Math.sqrt((p-A)*(p-A)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-A)/M,this.y=(f-g)/M,this.z=(d-u)/M,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lf=class extends wr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new qn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new dc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends Lf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pc=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],h=s[o+1],A=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=A,t[e+3]=g;return}if(f!==g||l!==d||c!==h||u!==A){let p=1-a,m=l*d+c*h+u*A+f*g,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let B=Math.sqrt(_),E=Math.atan2(B,m*M);p=Math.sin(p*E)/B,a=Math.sin(a*E)/B}let x=a*M;if(l=l*p+d*x,c=c*p+h*x,u=u*p+A*x,f=f*p+g*x,p===1-a){let B=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=B,c*=B,u*=B,f*=B}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],A=s[o+3];return t[e]=a*A+u*f+l*h-c*d,t[e+1]=l*A+u*d+c*f-a*h,t[e+2]=c*A+u*h+a*d-l*f,t[e+3]=u*A-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),d=l(n/2),h=l(i/2),A=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*A,this._y=c*h*f-d*u*A,this._z=c*u*A+d*h*f,this._w=c*u*f-d*h*A;break;case"YXZ":this._x=d*u*f+c*h*A,this._y=c*h*f-d*u*A,this._z=c*u*A-d*h*f,this._w=c*u*f+d*h*A;break;case"ZXY":this._x=d*u*f-c*h*A,this._y=c*h*f+d*u*A,this._z=c*u*A+d*h*f,this._w=c*u*f-d*h*A;break;case"ZYX":this._x=d*u*f-c*h*A,this._y=c*h*f+d*u*A,this._z=c*u*A-d*h*f,this._w=c*u*f+d*h*A;break;case"YZX":this._x=d*u*f+c*h*A,this._y=c*h*f+d*u*A,this._z=c*u*A-d*h*f,this._w=c*u*f-d*h*A;break;case"XZY":this._x=d*u*f-c*h*A,this._y=c*h*f-d*u*A,this._z=c*u*A+d*h*f,this._w=c*u*f+d*h*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new V,nm=new Mr,cs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cl.copy(n.boundingBox)),Cl.applyMatrix4(t.matrixWorld),this.union(Cl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Tl.subVectors(this.max,ra),ks.subVectors(t.a,ra),Hs.subVectors(t.b,ra),Qs.subVectors(t.c,ra),dr.subVectors(Hs,ks),pr.subVectors(Qs,Hs),Kr.subVectors(ks,Qs);let e=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-Kr.z,Kr.y,dr.z,0,-dr.x,pr.z,0,-pr.x,Kr.z,0,-Kr.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-Kr.y,Kr.x,0];return!_h(e,ks,Hs,Qs,Tl)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,ks,Hs,Qs,Tl))?!1:(Bl.crossVectors(dr,pr),e=[Bl.x,Bl.y,Bl.z],_h(e,ks,Hs,Qs,Tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hi=[new V,new V,new V,new V,new V,new V,new V,new V],di=new V,Cl=new cs,ks=new V,Hs=new V,Qs=new V,dr=new V,pr=new V,Kr=new V,ra=new V,Tl=new V,Bl=new V,Zr=new V;function _h(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Zr.fromArray(r,s);let a=i.x*Math.abs(Zr.x)+i.y*Math.abs(Zr.y)+i.z*Math.abs(Zr.z),l=t.dot(Zr),c=e.dot(Zr),u=n.dot(Zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var lx=new cs,sa=new V,xh=new V,us=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(xh)),this.expandByPoint(sa.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new V,yh=new V,Pl=new V,Ar=new V,wh=new V,Rl=new V,Mh=new V,uo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yh.copy(t).add(e).multiplyScalar(.5),Pl.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(yh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Pl),a=Ar.dot(this.direction),l=-Ar.dot(Pl),c=Ar.lengthSq(),u=Math.abs(1-o*o),f,d,h,A;if(u>0)if(f=o*l-a,d=o*a-l,A=s*u,f>=0)if(d>=-A)if(d<=A){let g=1/u;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-A?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=A?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(yh).addScaledVector(Pl,d),h}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,s){wh.subVectors(e,t),Rl.subVectors(n,t),Mh.crossVectors(wh,Rl);let o=this.direction.dot(Mh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,t);let l=a*this.direction.dot(Rl.crossVectors(Ar,Rl));if(l<0)return null;let c=a*this.direction.dot(wh.cross(Ar));if(c<0||l+c>o)return null;let u=-a*Ar.dot(Mh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(t,e,n,i,s,o,a,l,c,u,f,d,h,A,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,f,d,h,A,g,p)}set(t,e,n,i,s,o,a,l,c,u,f,d,h,A,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=A,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Gs.setFromMatrixColumn(t,0).length(),s=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,h=o*f,A=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+A*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=A+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,A=c*u,g=c*f;e[0]=d+g*a,e[4]=A*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-A,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,A=c*u,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=A+h*a,e[1]=h+A*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,A=a*u,g=a*f;e[0]=l*u,e[4]=A*c-h,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=h*c-A,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,A=a*l,g=a*c;e[0]=l*u,e[4]=g-d*f,e[8]=A*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+A,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*l,h=o*c,A=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+g,e[5]=o*u,e[9]=h*f-A,e[2]=A*f-h,e[6]=a*u,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,ux)}lookAt(t,e,n){let i=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),mr.crossVectors(n,Wn),mr.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),mr.crossVectors(n,Wn)),mr.normalize(),Dl.crossVectors(Wn,mr),i[0]=mr.x,i[4]=Dl.x,i[8]=Wn.x,i[1]=mr.y,i[5]=Dl.y,i[9]=Wn.y,i[2]=mr.z,i[6]=Dl.z,i[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],A=n[2],g=n[6],p=n[10],m=n[14],M=n[3],_=n[7],x=n[11],B=n[15],E=i[0],y=i[4],P=i[8],U=i[12],v=i[1],w=i[5],I=i[9],C=i[13],L=i[2],z=i[6],F=i[10],H=i[14],O=i[3],K=i[7],R=i[11],$=i[15];return s[0]=o*E+a*v+l*L+c*O,s[4]=o*y+a*w+l*z+c*K,s[8]=o*P+a*I+l*F+c*R,s[12]=o*U+a*C+l*H+c*$,s[1]=u*E+f*v+d*L+h*O,s[5]=u*y+f*w+d*z+h*K,s[9]=u*P+f*I+d*F+h*R,s[13]=u*U+f*C+d*H+h*$,s[2]=A*E+g*v+p*L+m*O,s[6]=A*y+g*w+p*z+m*K,s[10]=A*P+g*I+p*F+m*R,s[14]=A*U+g*C+p*H+m*$,s[3]=M*E+_*v+x*L+B*O,s[7]=M*y+_*w+x*z+B*K,s[11]=M*P+_*I+x*F+B*R,s[15]=M*U+_*C+x*H+B*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],A=t[3],g=t[7],p=t[11],m=t[15];return A*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*h-n*l*h)+g*(+e*l*h-e*c*d+s*o*d-i*o*h+i*c*u-s*l*u)+p*(+e*c*f-e*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+m*(-i*a*u-e*l*f+e*a*d+i*o*f-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],A=t[12],g=t[13],p=t[14],m=t[15],M=f*p*c-g*d*c+g*l*h-a*p*h-f*l*m+a*d*m,_=A*d*c-u*p*c-A*l*h+o*p*h+u*l*m-o*d*m,x=u*g*c-A*f*c+A*a*h-o*g*h-u*a*m+o*f*m,B=A*f*l-u*g*l-A*a*d+o*g*d+u*a*p-o*f*p,E=e*M+n*_+i*x+s*B;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/E;return t[0]=M*y,t[1]=(g*d*s-f*p*s-g*i*h+n*p*h+f*i*m-n*d*m)*y,t[2]=(a*p*s-g*l*s+g*i*c-n*p*c-a*i*m+n*l*m)*y,t[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*h-n*l*h)*y,t[4]=_*y,t[5]=(u*p*s-A*d*s+A*i*h-e*p*h-u*i*m+e*d*m)*y,t[6]=(A*l*s-o*p*s-A*i*c+e*p*c+o*i*m-e*l*m)*y,t[7]=(o*d*s-u*l*s+u*i*c-e*d*c-o*i*h+e*l*h)*y,t[8]=x*y,t[9]=(A*f*s-u*g*s-A*n*h+e*g*h+u*n*m-e*f*m)*y,t[10]=(o*g*s-A*a*s+A*n*c-e*g*c-o*n*m+e*a*m)*y,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*h-e*a*h)*y,t[12]=B*y,t[13]=(u*g*i-A*f*i+A*n*d-e*g*d-u*n*p+e*f*p)*y,t[14]=(A*a*i-o*g*i-A*n*l+e*g*l+o*n*p-e*a*p)*y,t[15]=(o*f*i-u*a*i+u*n*l-e*f*l-o*n*d+e*a*d)*y,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,A=s*f,g=o*u,p=o*f,m=a*f,M=l*c,_=l*u,x=l*f,B=n.x,E=n.y,y=n.z;return i[0]=(1-(g+m))*B,i[1]=(h+x)*B,i[2]=(A-_)*B,i[3]=0,i[4]=(h-x)*E,i[5]=(1-(d+m))*E,i[6]=(p+M)*E,i[7]=0,i[8]=(A+_)*y,i[9]=(p-M)*y,i[10]=(1-(d+g))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],pi.copy(this);let c=1/s,u=1/o,f=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Ji){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),h,A;if(a===Ji)h=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(a===hc)h=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ji){let l=this.elements,c=1/(e-t),u=1/(n-i),f=1/(o-s),d=(e+t)*c,h=(n+i)*u,A,g;if(a===Ji)A=(o+s)*f,g=-2*f;else if(a===hc)A=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=g,l[14]=-A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new V,pi=new Fe,cx=new V(0,0,0),ux=new V(1,1,1),mr=new V,Dl=new V,Wn=new V,im=new Fe,rm=new Mr,ji=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(im,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,sm=new V,Vs=new Mr,Gi=new Fe,Il=new V,oa=new V,fx=new V,dx=new Mr,om=new V(1,0,0),am=new V(0,1,0),lm=new V(0,0,1),cm={type:"added"},px={type:"removed"},Ws={type:"childadded",child:null},Eh={type:"childremoved",child:null},Jn=class r extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,e=new ji,n=new Mr,i=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new te}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(om,t)}rotateY(t){return this.rotateOnAxis(am,t)}rotateZ(t){return this.rotateOnAxis(lm,t)}translateOnAxis(t,e){return sm.copy(t).applyQuaternion(this.quaternion),this.position.add(sm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(om,t)}translateY(t){return this.translateOnAxis(am,t)}translateZ(t){return this.translateOnAxis(lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Il.copy(t):Il.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(oa,Il,this.up):Gi.lookAt(Il,oa,this.up),this.quaternion.setFromRotationMatrix(Gi),i&&(Gi.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cm),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cm),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Jn.DEFAULT_UP=new V(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new V,Vi=new V,Sh=new V,Wi=new V,Xs=new V,Ys=new V,um=new V,bh=new V,Ch=new V,Th=new V,Bh=new Ie,Ph=new Ie,Rh=new Ie,rs=class r{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ai.subVectors(t,e),i.cross(Ai);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ai.subVectors(i,e),Vi.subVectors(n,e),Sh.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(Vi),l=Ai.dot(Sh),c=Vi.dot(Vi),u=Vi.dot(Sh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,A=(o*u-a*l)*d;return s.set(1-h-A,A,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Bh.setScalar(0),Ph.setScalar(0),Rh.setScalar(0),Bh.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Bh,s.x),o.addScaledVector(Ph,s.y),o.addScaledVector(Rh,s.z),o}static isFrontFacing(t,e,n,i){return Ai.subVectors(n,e),Vi.subVectors(t,e),Ai.cross(Vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),Ai.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Xs.subVectors(i,n),Ys.subVectors(s,n),bh.subVectors(t,n);let l=Xs.dot(bh),c=Ys.dot(bh);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,i);let u=Xs.dot(Ch),f=Ys.dot(Ch);if(u>=0&&f<=u)return e.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Xs,o);Th.subVectors(t,s);let h=Xs.dot(Th),A=Ys.dot(Th);if(A>=0&&h<=A)return e.copy(s);let g=h*c-l*A;if(g<=0&&c>=0&&A<=0)return a=c/(c-A),e.copy(n).addScaledVector(Ys,a);let p=u*A-h*f;if(p<=0&&f-u>=0&&h-A>=0)return um.subVectors(s,i),a=(f-u)/(f-u+(h-A)),e.copy(i).addScaledVector(um,a);let m=1/(p+g+d);return o=g*m,a=d*m,e.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Dh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=Sd(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Dh(o,s,t+1/3),this.g=Dh(o,s,t),this.b=Dh(o,s,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=hg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}copyLinearToSRGB(t){return this.r=mh(t.r),this.g=mh(t.g),this.b=mh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return fe.fromWorkingColorSpace(_n.copy(this),t),Math.round(hn(_n.r*255,0,255))*65536+Math.round(hn(_n.g*255,0,255))*256+Math.round(hn(_n.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(_n.copy(this),e);let n=_n.r,i=_n.g,s=_n.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Nn){fe.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,i=_n.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gr),this.setHSL(gr.h+t,gr.s+e,gr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gr),t.getHSL(Ll);let n=ha(gr.h,Ll.h,e),i=ha(gr.s,Ll.s,e),s=ha(gr.l,Ll.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Zt;Zt.NAMES=hg;var Ax=0,Er=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=As(),this.name="",this.type="Material",this.blending=eo,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=Yh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=JA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(n.blending=this.blending),this.side!==yr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xh&&(n.blendSrc=this.blendSrc),this.blendDst!==Yh&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==JA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$i=class extends Er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Zm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new V,Fl=new Mt,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=KA,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fl.fromBufferAttribute(this,e),Fl.applyMatrix3(t),this.setXY(e,Fl.x,Fl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=js(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=js(e,this.array)),e}setX(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=js(e,this.array)),e}setY(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=js(e,this.array)),e}setW(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array),i=Bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array),i=Bn(i,this.array),s=Bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==KA&&(t.usage=this.usage),t}};var Ac=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mc=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},mx=0,ri=new Fe,Ih=new Jn,qs=new V,Xn=new cs,aa=new cs,sn=new V,Ve=class r extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ug(t)?mc:Ac)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Xn.min,aa.min),Xn.expandByPoint(sn),sn.addVectors(Xn.max,aa.max),Xn.expandByPoint(sn)):(Xn.expandByPoint(aa.min),Xn.expandByPoint(aa.max))}Xn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),sn.add(qs)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let c=new V,u=new V,f=new V,d=new Mt,h=new Mt,A=new Mt,g=new V,p=new V;function m(P,U,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,v),d.fromBufferAttribute(s,P),h.fromBufferAttribute(s,U),A.fromBufferAttribute(s,v),u.sub(c),f.sub(c),h.sub(d),A.sub(d);let w=1/(h.x*A.y-A.x*h.y);isFinite(w)&&(g.copy(u).multiplyScalar(A.y).addScaledVector(f,-h.y).multiplyScalar(w),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-A.x).multiplyScalar(w),a[P].add(g),a[U].add(g),a[v].add(g),l[P].add(p),l[U].add(p),l[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,U=M.length;P<U;++P){let v=M[P],w=v.start,I=v.count;for(let C=w,L=w+I;C<L;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new V,x=new V,B=new V,E=new V;function y(P){B.fromBufferAttribute(i,P),E.copy(B);let U=a[P];_.copy(U),_.sub(B.multiplyScalar(B.dot(U))).normalize(),x.crossVectors(E,U);let w=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,w)}for(let P=0,U=M.length;P<U;++P){let v=M[P],w=v.start,I=v.count;for(let C=w,L=w+I;C<L;C+=3)y(t.getX(C+0)),y(t.getX(C+1)),y(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let d=0,h=t.count;d<h;d+=3){let A=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,A),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,A=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let m=0;m<u;m++)d[A++]=c[h++]}return new Se(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hm=new Fe,jr=new uo,Ul=new us,fm=new V,Nl=new V,Ol=new V,zl=new V,Lh=new V,kl=new V,dm=new V,Hl=new V,_e=class extends Jn{constructor(t=new Ve,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Lh.fromBufferAttribute(f,t),o?kl.addScaledVector(Lh,u):kl.addScaledVector(Lh.sub(e),u))}e.add(kl)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(s),jr.copy(t.ray).recast(t.near),!(Ul.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ul,fm)===null||jr.origin.distanceToSquared(fm)>(t.far-t.near)**2))&&(hm.copy(s).invert(),jr.copy(t.ray).applyMatrix4(hm),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jr)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let p=d[A],m=o[p.materialIndex],M=Math.max(p.start,h.start),_=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=M,B=_;x<B;x+=3){let E=a.getX(x),y=a.getX(x+1),P=a.getX(x+2);i=Ql(this,m,t,n,c,u,f,E,y,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let A=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let p=A,m=g;p<m;p+=3){let M=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);i=Ql(this,o,t,n,c,u,f,M,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let p=d[A],m=o[p.materialIndex],M=Math.max(p.start,h.start),_=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=M,B=_;x<B;x+=3){let E=x,y=x+1,P=x+2;i=Ql(this,m,t,n,c,u,f,E,y,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let A=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=A,m=g;p<m;p+=3){let M=p,_=p+1,x=p+2;i=Ql(this,o,t,n,c,u,f,M,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function gx(r,t,e,n,i,s,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===yr,a),l===null)return null;Hl.copy(a),Hl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Hl);return c<e.near||c>e.far?null:{distance:c,point:Hl.clone(),object:r}}function Ql(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Nl),r.getVertexPosition(l,Ol),r.getVertexPosition(c,zl);let u=gx(r,t,e,n,Nl,Ol,zl,dm);if(u){let f=new V;rs.getBarycoord(dm,Nl,Ol,zl,f),i&&(u.uv=rs.getInterpolatedAttribute(i,a,l,c,f,new Mt)),s&&(u.uv1=rs.getInterpolatedAttribute(s,a,l,c,f,new Mt)),o&&(u.normal=rs.getInterpolatedAttribute(o,a,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};rs.getNormal(Nl,Ol,zl,d.normal),u.face=d,u.barycoord=f}return u}var _a=class r extends Ve{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;A("z","y","x",-1,-1,n,e,t,o,s,0),A("z","y","x",1,-1,n,e,-t,o,s,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,s,4),A("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(f,2));function A(g,p,m,M,_,x,B,E,y,P,U){let v=x/y,w=B/P,I=x/2,C=B/2,L=E/2,z=y+1,F=P+1,H=0,O=0,K=new V;for(let R=0;R<F;R++){let $=R*w-C;for(let bt=0;bt<z;bt++){let Ct=bt*v-I;K[g]=Ct*M,K[p]=$*_,K[m]=L,c.push(K.x,K.y,K.z),K[g]=0,K[p]=0,K[m]=E>0?1:-1,u.push(K.x,K.y,K.z),f.push(bt/y),f.push(1-R/P),H+=1}}for(let R=0;R<P;R++)for(let $=0;$<y;$++){let bt=d+$+z*R,Ct=d+$+z*(R+1),q=d+($+1)+z*(R+1),tt=d+($+1)+z*R;l.push(bt,Ct,tt),l.push(Ct,q,tt),O+=6}a.addGroup(h,O,U),h+=O,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ho(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pn(r){let t={};for(let e=0;e<r.length;e++){let n=ho(r[e]);for(let i in n)t[i]=n[i]}return t}function vx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function fg(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var _x={clone:ho,merge:Pn},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=vx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gc=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new V,pm=new Mt,Am=new Mt,Ze=class extends gc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vr.x,vr.y).multiplyScalar(-t/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-t/vr.z)}getViewSize(t,e){return this.getViewBounds(t,pm,Am),e.subVectors(Am,pm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Ks=1,Uf=class extends Jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(Js,Ks,t,e);i.layers=this.layers,this.add(i);let s=new Ze(Js,Ks,t,e);s.layers=this.layers,this.add(s);let o=new Ze(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new Ze(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},vc=class extends qn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:oo,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nf=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new _a(5,5,5),s=new Ae({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:_r});s.uniforms.tEquirect.value=e;let o=new _e(i,s),a=e.minFilter;return e.minFilter===as&&(e.minFilter=mi),new Uf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Fh=new V,wx=new V,Mx=new te,Yi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fh.subVectors(n,e).cross(wx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mx.getNormalMatrix(t),i=this.coplanarPoint(Fh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new us,Gl=new V,_c=class{constructor(t=new Yi,e=new Yi,n=new Yi,i=new Yi,s=new Yi,o=new Yi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ji){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],d=i[7],h=i[8],A=i[9],g=i[10],p=i[11],m=i[12],M=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,p-h,x-m).normalize(),n[1].setComponents(l+s,d+c,p+h,x+m).normalize(),n[2].setComponents(l+o,d+u,p+A,x+M).normalize(),n[3].setComponents(l-o,d-u,p-A,x-M).normalize(),n[4].setComponents(l-a,d-f,p-g,x-_).normalize(),e===Ji)n[5].setComponents(l+a,d+f,p+g,x+_).normalize();else if(e===hc)n[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(t){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(t.matrixWorld),this.intersectsSphere($r)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Gl.x=i.normal.x>0?t.max.x:t.min.x,Gl.y=i.normal.y>0?t.max.y:t.min.y,Gl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dg(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ex(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((h,A)=>h.start-A.start);let d=0;for(let h=1;h<f.length;h++){let A=f[d],g=f[h];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,A=f.length;h<A;h++){let g=f[h];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var vi=class r extends Ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,d=e/l,h=[],A=[],g=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let _=0;_<c;_++){let x=_*f-s;A.push(x,-M,0),g.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let _=M+c*m,x=M+c*(m+1),B=M+1+c*(m+1),E=M+1+c*m;h.push(_,x,E),h.push(x,B,E)}this.setIndex(h),this.setAttribute("position",new Ge(A,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ox=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,My=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ey=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ly=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ew=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ow=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,aw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Aw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_w=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Iw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ow=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ww=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$w=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:Sx,alphahash_pars_fragment:bx,alphamap_fragment:Cx,alphamap_pars_fragment:Tx,alphatest_fragment:Bx,alphatest_pars_fragment:Px,aomap_fragment:Rx,aomap_pars_fragment:Dx,batching_pars_vertex:Ix,batching_vertex:Lx,begin_vertex:Fx,beginnormal_vertex:Ux,bsdfs:Nx,iridescence_fragment:Ox,bumpmap_pars_fragment:zx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Qx,clipping_planes_vertex:Gx,color_fragment:Vx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:Yx,common:qx,cube_uv_reflection_fragment:Jx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Zx,displacementmap_vertex:jx,emissivemap_fragment:$x,emissivemap_pars_fragment:ty,colorspace_fragment:ey,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:ry,envmap_pars_fragment:sy,envmap_pars_vertex:oy,envmap_physical_pars_fragment:gy,envmap_vertex:ay,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:uy,fog_pars_fragment:hy,gradientmap_pars_fragment:fy,lightmap_pars_fragment:dy,lights_lambert_fragment:py,lights_lambert_pars_fragment:Ay,lights_pars_begin:my,lights_toon_fragment:vy,lights_toon_pars_fragment:_y,lights_phong_fragment:xy,lights_phong_pars_fragment:yy,lights_physical_fragment:wy,lights_physical_pars_fragment:My,lights_fragment_begin:Ey,lights_fragment_maps:Sy,lights_fragment_end:by,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:Ty,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:Py,map_fragment:Ry,map_pars_fragment:Dy,map_particle_fragment:Iy,map_particle_pars_fragment:Ly,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Ny,morphcolor_vertex:Oy,morphnormal_vertex:zy,morphtarget_pars_vertex:ky,morphtarget_vertex:Hy,normal_fragment_begin:Qy,normal_fragment_maps:Gy,normal_pars_fragment:Vy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:Yy,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:Zy,opaque_fragment:jy,packing:$y,premultiplied_alpha_fragment:tw,project_vertex:ew,dithering_fragment:nw,dithering_pars_fragment:iw,roughnessmap_fragment:rw,roughnessmap_pars_fragment:sw,shadowmap_pars_fragment:ow,shadowmap_pars_vertex:aw,shadowmap_vertex:lw,shadowmask_pars_fragment:cw,skinbase_vertex:uw,skinning_pars_vertex:hw,skinning_vertex:fw,skinnormal_vertex:dw,specularmap_fragment:pw,specularmap_pars_fragment:Aw,tonemapping_fragment:mw,tonemapping_pars_fragment:gw,transmission_fragment:vw,transmission_pars_fragment:_w,uv_pars_fragment:xw,uv_pars_vertex:yw,uv_vertex:ww,worldpos_vertex:Mw,background_vert:Ew,background_frag:Sw,backgroundCube_vert:bw,backgroundCube_frag:Cw,cube_vert:Tw,cube_frag:Bw,depth_vert:Pw,depth_frag:Rw,distanceRGBA_vert:Dw,distanceRGBA_frag:Iw,equirect_vert:Lw,equirect_frag:Fw,linedashed_vert:Uw,linedashed_frag:Nw,meshbasic_vert:Ow,meshbasic_frag:zw,meshlambert_vert:kw,meshlambert_frag:Hw,meshmatcap_vert:Qw,meshmatcap_frag:Gw,meshnormal_vert:Vw,meshnormal_frag:Ww,meshphong_vert:Xw,meshphong_frag:Yw,meshphysical_vert:qw,meshphysical_frag:Jw,meshtoon_vert:Kw,meshtoon_frag:Zw,points_vert:jw,points_frag:$w,shadow_vert:tM,shadow_frag:eM,sprite_vert:nM,sprite_frag:iM},wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ti={basic:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Pn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Pn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Pn([wt.points,wt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Pn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Pn([wt.common,wt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Pn([wt.sprite,wt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Pn([wt.common,wt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Pn([wt.lights,wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ti.physical={uniforms:Pn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Vl={r:0,b:0,g:0},ts=new ji,rM=new Fe;function sM(r,t,e,n,i,s,o){let a=new Zt(0),l=s===!0?0:1,c,u,f=null,d=0,h=null;function A(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1,x=A(M);x===null?m(a,l):x&&x.isColor&&(m(x,1),_=!0);let B=r.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(M,_){let x=A(_);x&&(x.isCubeTexture||x.mapping===Fc)?(u===void 0&&(u=new _e(new _a(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ho(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(ts)),u.material.toneMapped=fe.getTransfer(x.colorSpace)!==Ee,(f!==x||d!==x.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=x,d=x.version,h=r.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new _e(new vi(2,2),new Ae({name:"BackgroundMaterial",uniforms:ho(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=fe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,h=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(Vl,fg(r)),n.buffers.color.setClear(Vl.r,Vl.g,Vl.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:g,addToRenderList:p}}function oM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(v,w,I,C,L){let z=!1,F=f(C,I,w);s!==F&&(s=F,c(s.object)),z=h(v,C,I,L),z&&A(v,C,I,L),L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(v,w,I,C),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function u(v){return r.deleteVertexArray(v)}function f(v,w,I){let C=I.wireframe===!0,L=n[v.id];L===void 0&&(L={},n[v.id]=L);let z=L[w.id];z===void 0&&(z={},L[w.id]=z);let F=z[C];return F===void 0&&(F=d(l()),z[C]=F),F}function d(v){let w=[],I=[],C=[];for(let L=0;L<e;L++)w[L]=0,I[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:C,object:v,attributes:{},index:null}}function h(v,w,I,C){let L=s.attributes,z=w.attributes,F=0,H=I.getAttributes();for(let O in H)if(H[O].location>=0){let R=L[O],$=z[O];if($===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),R===void 0||R.attribute!==$||$&&R.data!==$.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function A(v,w,I,C){let L={},z=w.attributes,F=0,H=I.getAttributes();for(let O in H)if(H[O].location>=0){let R=z[O];R===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(R=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(R=v.instanceColor));let $={};$.attribute=R,R&&R.data&&($.data=R.data),L[O]=$,F++}s.attributes=L,s.attributesNum=F,s.index=C}function g(){let v=s.newAttributes;for(let w=0,I=v.length;w<I;w++)v[w]=0}function p(v){m(v,0)}function m(v,w){let I=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;I[v]=1,C[v]===0&&(r.enableVertexAttribArray(v),C[v]=1),L[v]!==w&&(r.vertexAttribDivisor(v,w),L[v]=w)}function M(){let v=s.newAttributes,w=s.enabledAttributes;for(let I=0,C=w.length;I<C;I++)w[I]!==v[I]&&(r.disableVertexAttribArray(I),w[I]=0)}function _(v,w,I,C,L,z,F){F===!0?r.vertexAttribIPointer(v,w,I,L,z):r.vertexAttribPointer(v,w,I,C,L,z)}function x(v,w,I,C){g();let L=C.attributes,z=I.getAttributes(),F=w.defaultAttributeValues;for(let H in z){let O=z[H];if(O.location>=0){let K=L[H];if(K===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let R=K.normalized,$=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let Ct=bt.buffer,q=bt.type,tt=bt.bytesPerElement,dt=q===r.INT||q===r.UNSIGNED_INT||K.gpuType===vd;if(K.isInterleavedBufferAttribute){let ot=K.data,Tt=ot.stride,Et=K.offset;if(ot.isInstancedInterleavedBuffer){for(let Nt=0;Nt<O.locationSize;Nt++)m(O.location+Nt,ot.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<O.locationSize;Nt++)p(O.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let Nt=0;Nt<O.locationSize;Nt++)_(O.location+Nt,$/O.locationSize,q,R,Tt*tt,(Et+$/O.locationSize*Nt)*tt,dt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<O.locationSize;ot++)m(O.location+ot,K.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<O.locationSize;ot++)p(O.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let ot=0;ot<O.locationSize;ot++)_(O.location+ot,$/O.locationSize,q,R,$*tt,$/O.locationSize*ot*tt,dt)}}else if(F!==void 0){let R=F[H];if(R!==void 0)switch(R.length){case 2:r.vertexAttrib2fv(O.location,R);break;case 3:r.vertexAttrib3fv(O.location,R);break;case 4:r.vertexAttrib4fv(O.location,R);break;default:r.vertexAttrib1fv(O.location,R)}}}}M()}function B(){P();for(let v in n){let w=n[v];for(let I in w){let C=w[I];for(let L in C)u(C[L].object),delete C[L];delete w[I]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let I in w){let C=w[I];for(let L in C)u(C[L].object),delete C[L];delete w[I]}delete n[v.id]}function y(v){for(let w in n){let I=n[w];if(I[v.id]===void 0)continue;let C=I[v.id];for(let L in C)u(C[L].object),delete C[L];delete I[v.id]}}function P(){U(),o=!0,s!==i&&(s=i,c(s.object))}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:U,dispose:B,releaseStatesOfGeometry:E,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function aM(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let A=0;A<f;A++)h+=u[A];e.update(h,n,1)}function l(c,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let A=0;A<c.length;A++)o(c[A],u[A],d[A]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let A=0;for(let g=0;g<f;g++)A+=u[g];for(let g=0;g<d.length;g++)e.update(A,n,d[g])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==gi&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let P=y===Ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ki&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==qi&&!P)}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let y=t.get("EXT_clip_control");y.clipControlEXT(y.LOWER_LEFT_EXT,y.ZERO_TO_ONE_EXT)}let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),B=A>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:B,maxSamples:E}}function cM(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Yi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let A=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=r.get(f);if(!i||A===null||A.length===0||s&&!p)s?u(null):c();else{let M=s?0:n,_=M*4,x=m.clippingState||null;l.value=x,x=u(A,d,_,h);for(let B=0;B!==_;++B)x[B]=e[B];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,A){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,A!==!0||p===null){let m=h+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=h;_!==g;++_,x+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function uM(r){let t=new WeakMap;function e(o,a){return a===ef?o.mapping=oo:a===nf&&(o.mapping=ao),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ef||a===nf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Of=class extends gc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,mm=[.125,.215,.35,.446,.526,.582],ss=20,Uh=new Of,gm=new Zt,Nh=null,Oh=0,zh=0,kh=!1,ns=(1+Math.sqrt(5))/2,Zs=1/ns,vm=[new V(-ns,Zs,0),new V(ns,Zs,0),new V(-Zs,0,ns),new V(Zs,0,ns),new V(0,ns,-Zs),new V(0,ns,Zs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nh,Oh,zh),this._renderer.xr.enabled=kh,t.scissorTest=!1,Wl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oo||t.mapping===ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Ta,format:gi,colorSpace:br,depthBuffer:!1},i=_m(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(s)),this._blurMaterial=fM(s,t,e)}return i}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Uh)}_sceneToCubeUV(t,e,n,i){let a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(gm),u.toneMapping=xr,u.autoClear=!1;let h=new $i({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),A=new _e(new _a,h),g=!1,p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,g=!0):(h.color.copy(gm),g=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Wl(i,M*_,m>2?_:0,_,_),u.setRenderTarget(i),g&&u.render(A,a),u.render(t,a)}A.geometry.dispose(),A.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===oo||t.mapping===ao;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Wl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vm[(i-s-1)%vm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new _e(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,A=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*ss-1),g=s/A,p=isFinite(s)?1+Math.floor(u*g):ss;p>ss&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);let m=[],M=0;for(let y=0;y<ss;++y){let P=y/g,U=Math.exp(-P*P/2);m.push(U),y===0?M+=U:y<p&&(M+=2*U)}for(let y=0;y<m.length;y++)m[y]=m[y]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=A,d.mipInt.value=_-n;let x=this._sizeLods[i],B=3*x*(i>_-$s?i-_+$s:0),E=4*(this._cubeSize-x);Wl(e,B,E,3*x,2*x),l.setRenderTarget(e),l.render(f,Uh)}};function hM(r){let t=[],e=[],n=[],i=r,s=r-$s+1+mm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-$s?l=mm[o-r+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,A=6,g=3,p=2,m=1,M=new Float32Array(g*A*h),_=new Float32Array(p*A*h),x=new Float32Array(m*A*h);for(let E=0;E<h;E++){let y=E%3*2/3-1,P=E>2?0:-1,U=[y,P,0,y+2/3,P,0,y+2/3,P+1,0,y,P,0,y+2/3,P+1,0,y,P+1,0];M.set(U,g*A*E),_.set(d,p*A*E);let v=[E,E,E,E,E,E];x.set(v,m*A*E)}let B=new Ve;B.setAttribute("position",new Se(M,g)),B.setAttribute("uv",new Se(_,p)),B.setAttribute("faceIndex",new Se(x,m)),t.push(B),i>$s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _m(r,t,e){let n=new Zi(r,t,e);return n.texture.mapping=Fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wl(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function fM(r,t,e){let n=new Float32Array(ss),i=new V(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function xm(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function ym(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function bd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ef||l===nf,u=l===oo||l===ao;if(c||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xc(r)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new xc(r)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pM(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&oc("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function AM(r,t,e,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let A in d.attributes)t.remove(d.attributes[A]);for(let A in d.morphAttributes){let g=d.morphAttributes[A];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}d.removeEventListener("dispose",o),delete i[d.id];let h=s.get(d);h&&(t.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let A in d)t.update(d[A],r.ARRAY_BUFFER);let h=f.morphAttributes;for(let A in h){let g=h[A];for(let p=0,m=g.length;p<m;p++)t.update(g[p],r.ARRAY_BUFFER)}}function c(f){let d=[],h=f.index,A=f.attributes.position,g=0;if(h!==null){let M=h.array;g=h.version;for(let _=0,x=M.length;_<x;_+=3){let B=M[_+0],E=M[_+1],y=M[_+2];d.push(B,E,E,y,y,B)}}else if(A!==void 0){let M=A.array;g=A.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let B=_+0,E=_+1,y=_+2;d.push(B,E,E,y,y,B)}}else return;let p=new(ug(d)?mc:Ac)(d,1);p.version=g;let m=s.get(f);m&&t.remove(m),s.set(f,p)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function mM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,A){A!==0&&(r.drawElementsInstanced(n,h,s,d*o,A),e.update(h,n,A))}function u(d,h,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,A);let p=0;for(let m=0;m<A;m++)p+=h[m];e.update(p,n,1)}function f(d,h,A,g){if(A===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,h[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,g,0,A);let m=0;for(let M=0;M<A;M++)m+=h[M];for(let M=0;M<g.length;M++)e.update(m,n,g[M])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function gM(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function vM(r,t,e){let n=new WeakMap,i=new Ie;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let U=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;h===!0&&(_=1),A===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,B=1;x>t.maxTextureSize&&(B=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*B*4*f),y=new pc(E,x,B,f);y.type=qi,y.needsUpdate=!0;let P=_*4;for(let v=0;v<f;v++){let w=p[v],I=m[v],C=M[v],L=x*B*4*v;for(let z=0;z<w.count;z++){let F=z*P;h===!0&&(i.fromBufferAttribute(w,z),E[L+F+0]=i.x,E[L+F+1]=i.y,E[L+F+2]=i.z,E[L+F+3]=0),A===!0&&(i.fromBufferAttribute(I,z),E[L+F+4]=i.x,E[L+F+5]=i.y,E[L+F+6]=i.z,E[L+F+7]=0),g===!0&&(i.fromBufferAttribute(C,z),E[L+F+8]=i.x,E[L+F+9]=i.y,E[L+F+10]=i.z,E[L+F+11]=C.itemSize===4?i.w:1)}}d={count:f,texture:y,size:new Mt(x,B)},n.set(a,d),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let A=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",A),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _M(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var yc=class extends qn{constructor(t,e,n,i,s,o,a,l,c,u=no){if(u!==no&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===no&&(n=ls),n===void 0&&u===co&&(n=lo),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pg=new qn,wm=new yc(1,1),Ag=new pc,mg=new Ff,gg=new vc,Mm=[],Em=[],Sm=new Float32Array(16),bm=new Float32Array(9),Cm=new Float32Array(4);function go(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Mm[i];if(s===void 0&&(s=new Float32Array(i),Mm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function je(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function $e(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Nc(r,t){let e=Em[t];e===void 0&&(e=new Int32Array(t),Em[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function xM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function yM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2fv(this.addr,t),$e(e,t)}}function wM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;r.uniform3fv(this.addr,t),$e(e,t)}}function MM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4fv(this.addr,t),$e(e,t)}}function EM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;Cm.set(n),r.uniformMatrix2fv(this.addr,!1,Cm),$e(e,n)}}function SM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;bm.set(n),r.uniformMatrix3fv(this.addr,!1,bm),$e(e,n)}}function bM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;Sm.set(n),r.uniformMatrix4fv(this.addr,!1,Sm),$e(e,n)}}function CM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function TM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2iv(this.addr,t),$e(e,t)}}function BM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3iv(this.addr,t),$e(e,t)}}function PM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4iv(this.addr,t),$e(e,t)}}function RM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function DM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2uiv(this.addr,t),$e(e,t)}}function IM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3uiv(this.addr,t),$e(e,t)}}function LM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4uiv(this.addr,t),$e(e,t)}}function FM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(wm.compareFunction=cg,s=wm):s=pg,e.setTexture2D(t||s,i)}function UM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mg,i)}function NM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gg,i)}function OM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ag,i)}function zM(r){switch(r){case 5126:return xM;case 35664:return yM;case 35665:return wM;case 35666:return MM;case 35674:return EM;case 35675:return SM;case 35676:return bM;case 5124:case 35670:return CM;case 35667:case 35671:return TM;case 35668:case 35672:return BM;case 35669:case 35673:return PM;case 5125:return RM;case 36294:return DM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return OM}}function kM(r,t){r.uniform1fv(this.addr,t)}function HM(r,t){let e=go(t,this.size,2);r.uniform2fv(this.addr,e)}function QM(r,t){let e=go(t,this.size,3);r.uniform3fv(this.addr,e)}function GM(r,t){let e=go(t,this.size,4);r.uniform4fv(this.addr,e)}function VM(r,t){let e=go(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function WM(r,t){let e=go(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function XM(r,t){let e=go(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function YM(r,t){r.uniform1iv(this.addr,t)}function qM(r,t){r.uniform2iv(this.addr,t)}function JM(r,t){r.uniform3iv(this.addr,t)}function KM(r,t){r.uniform4iv(this.addr,t)}function ZM(r,t){r.uniform1uiv(this.addr,t)}function jM(r,t){r.uniform2uiv(this.addr,t)}function $M(r,t){r.uniform3uiv(this.addr,t)}function tE(r,t){r.uniform4uiv(this.addr,t)}function eE(r,t,e){let n=this.cache,i=t.length,s=Nc(e,i);je(n,s)||(r.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||pg,s[o])}function nE(r,t,e){let n=this.cache,i=t.length,s=Nc(e,i);je(n,s)||(r.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||mg,s[o])}function iE(r,t,e){let n=this.cache,i=t.length,s=Nc(e,i);je(n,s)||(r.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gg,s[o])}function rE(r,t,e){let n=this.cache,i=t.length,s=Nc(e,i);je(n,s)||(r.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ag,s[o])}function sE(r){switch(r){case 5126:return kM;case 35664:return HM;case 35665:return QM;case 35666:return GM;case 35674:return VM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return YM;case 35667:case 35671:return qM;case 35668:case 35672:return JM;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return jM;case 36295:return $M;case 36296:return tE;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return nE;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return rE}}var zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zM(e.type)}},kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sE(e.type)}},Hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Tm(r,t){r.seq.push(t),r.map[t.id]=t}function oE(r,t,e){let n=r.name,i=n.length;for(Hh.lastIndex=0;;){let s=Hh.exec(n),o=Hh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Tm(e,c===void 0?new zf(a,r,t):new kf(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Hf(a),Tm(e,f)),e=f}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);oE(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Bm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var aE=37297,lE=0;function cE(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function uE(r){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(r),n;switch(t===e?n="":t===uc&&e===cc?n="LinearDisplayP3ToLinearSRGB":t===cc&&e===uc&&(n="LinearSRGBToLinearDisplayP3"),r){case br:case Uc:return[n,"LinearTransferOETF"];case Nn:case Ed:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Pm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+cE(r.getShaderSource(t),o)}else return i}function hE(r,t){let e=uE(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fE(r,t){let e;switch(t){case y_:e="Linear";break;case w_:e="Reinhard";break;case M_:e="Cineon";break;case Ca:e="ACESFilmic";break;case S_:e="AgX";break;case b_:e="Neutral";break;case E_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new V;function dE(){fe.getLuminanceCoefficients(Xl);let r=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function AE(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mE(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ca(r){return r!==""}function Rm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(r){return r.replace(gE,_E)}var vE=new Map;function _E(r,t){let e=$t[t];if(e===void 0){let n=vE.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qf(e)}var xE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(r){return r.replace(xE,yE)}function yE(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lm(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wE(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Km?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===t_?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function ME(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case oo:case ao:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function EE(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ao:t="ENVMAP_MODE_REFRACTION";break}return t}function SE(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Zm:t="ENVMAP_BLENDING_MULTIPLY";break;case __:t="ENVMAP_BLENDING_MIX";break;case x_:t="ENVMAP_BLENDING_ADD";break}return t}function bE(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function CE(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wE(e),c=ME(e),u=EE(e),f=SE(e),d=bE(e),h=pE(e),A=AE(s),g=i.createProgram(),p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ca).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(p=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xr?"#define TONE_MAPPING":"",e.toneMapping!==xr?$t.tonemapping_pars_fragment:"",e.toneMapping!==xr?fE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,hE("linearToOutputTexel",e.outputColorSpace),dE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=Qf(o),o=Rm(o,e),o=Dm(o,e),a=Qf(a),a=Rm(a,e),a=Dm(a,e),o=Im(o),a=Im(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ZA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ZA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+p+o,x=M+m+a,B=Bm(i,i.VERTEX_SHADER,_),E=Bm(i,i.FRAGMENT_SHADER,x);i.attachShader(g,B),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function y(w){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(g).trim(),C=i.getShaderInfoLog(B).trim(),L=i.getShaderInfoLog(E).trim(),z=!0,F=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,B,E);else{let H=Pm(i,B,"vertex"),O=Pm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+H+`
`+O)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(C===""||L==="")&&(F=!1);F&&(w.diagnostics={runnable:z,programLog:I,vertexShader:{log:C,prefix:p},fragmentShader:{log:L,prefix:m}})}i.deleteShader(B),i.deleteShader(E),P=new ro(i,g),U=mE(i,g)}let P;this.getUniforms=function(){return P===void 0&&y(this),P};let U;this.getAttributes=function(){return U===void 0&&y(this),U};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,aE)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=E,this}var TE=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vf(t),e.set(t,n)),n}},Vf=class{constructor(t){this.id=TE++,this.code=t,this.usedTimes=0}};function BE(r,t,e,n,i,s,o){let a=new va,l=new Gf,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,h=i.vertexTextures,A=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,I,C,L){let z=C.fog,F=L.geometry,H=v.isMeshStandardMaterial?C.environment:null,O=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),K=O&&O.mapping===Fc?O.image.height:null,R=g[v.type];v.precision!==null&&(A=i.getMaxPrecision(v.precision),A!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",A,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,bt=$!==void 0?$.length:0,Ct=0;F.morphAttributes.position!==void 0&&(Ct=1),F.morphAttributes.normal!==void 0&&(Ct=2),F.morphAttributes.color!==void 0&&(Ct=3);let q,tt,dt,ot;if(R){let Ot=Ti[R];q=Ot.vertexShader,tt=Ot.fragmentShader}else q=v.vertexShader,tt=v.fragmentShader,l.update(v),dt=l.getVertexShaderID(v),ot=l.getFragmentShaderID(v);let Tt=r.getRenderTarget(),Et=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,lt=!!v.map,J=!!v.matcap,T=!!O,it=!!v.aoMap,rt=!!v.lightMap,et=!!v.bumpMap,N=!!v.normalMap,pt=!!v.displacementMap,ut=!!v.emissiveMap,D=!!v.metalnessMap,S=!!v.roughnessMap,W=v.anisotropy>0,nt=v.clearcoat>0,at=v.dispersion>0,j=v.iridescence>0,Rt=v.sheen>0,ft=v.transmission>0,_t=W&&!!v.anisotropyMap,Wt=nt&&!!v.clearcoatMap,ht=nt&&!!v.clearcoatNormalMap,Bt=nt&&!!v.clearcoatRoughnessMap,Dt=j&&!!v.iridescenceMap,Ht=j&&!!v.iridescenceThicknessMap,Pt=Rt&&!!v.sheenColorMap,qt=Rt&&!!v.sheenRoughnessMap,Vt=!!v.specularMap,oe=!!v.specularColorMap,k=!!v.specularIntensityMap,ct=ft&&!!v.transmissionMap,Z=ft&&!!v.thicknessMap,st=!!v.gradientMap,mt=!!v.alphaMap,gt=v.alphaTest>0,Jt=!!v.alphaHash,me=!!v.extensions,be=xr;v.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(be=r.toneMapping);let ie={shaderID:R,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:tt,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:A,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:Et,instancingColor:Et&&L.instanceColor!==null,instancingMorph:Et&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Tt===null?r.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:br,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:J,envMap:T,envMapMode:T&&O.mapping,envMapCubeUVHeight:K,aoMap:it,lightMap:rt,bumpMap:et,normalMap:N,displacementMap:h&&pt,emissiveMap:ut,normalMapObjectSpace:N&&v.normalMapType===R_,normalMapTangentSpace:N&&v.normalMapType===P_,metalnessMap:D,roughnessMap:S,anisotropy:W,anisotropyMap:_t,clearcoat:nt,clearcoatMap:Wt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Bt,dispersion:at,iridescence:j,iridescenceMap:Dt,iridescenceThicknessMap:Ht,sheen:Rt,sheenColorMap:Pt,sheenRoughnessMap:qt,specularMap:Vt,specularColorMap:oe,specularIntensityMap:k,transmission:ft,transmissionMap:ct,thicknessMap:Z,gradientMap:st,opaque:v.transparent===!1&&v.blending===eo&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:gt,alphaHash:Jt,combine:v.combine,mapUv:lt&&p(v.map.channel),aoMapUv:it&&p(v.aoMap.channel),lightMapUv:rt&&p(v.lightMap.channel),bumpMapUv:et&&p(v.bumpMap.channel),normalMapUv:N&&p(v.normalMap.channel),displacementMapUv:pt&&p(v.displacementMap.channel),emissiveMapUv:ut&&p(v.emissiveMap.channel),metalnessMapUv:D&&p(v.metalnessMap.channel),roughnessMapUv:S&&p(v.roughnessMap.channel),anisotropyMapUv:_t&&p(v.anisotropyMap.channel),clearcoatMapUv:Wt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:qt&&p(v.sheenRoughnessMap.channel),specularMapUv:Vt&&p(v.specularMap.channel),specularColorMapUv:oe&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:ct&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:mt&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(N||W),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(lt||mt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ct,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:be,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yn,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function M(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(_(w,v),x(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function x(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),v.push(a.mask)}function B(v){let w=g[v.type],I;if(w){let C=Ti[w];I=_x.clone(C.uniforms)}else I=v.uniforms;return I}function E(v,w){let I;for(let C=0,L=u.length;C<L;C++){let z=u[C];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new CE(r,w,v,s),u.push(I)),I}function y(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function P(v){l.remove(v)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:B,acquireProgram:E,releaseProgram:y,releaseShaderCache:P,programs:u,dispose:U}}function PE(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function RE(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Fm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Um(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,h,A,g,p){let m=r[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:A,renderOrder:f.renderOrder,z:g,group:p},r[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=A,m.renderOrder=f.renderOrder,m.z=g,m.group=p),t++,m}function a(f,d,h,A,g,p){let m=o(f,d,h,A,g,p);h.transmission>0?n.push(m):h.transparent===!0?i.push(m):e.push(m)}function l(f,d,h,A,g,p){let m=o(f,d,h,A,g,p);h.transmission>0?n.unshift(m):h.transparent===!0?i.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||RE),n.length>1&&n.sort(d||Fm),i.length>1&&i.sort(d||Fm)}function u(){for(let f=t,d=r.length;f<d;f++){let h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function DE(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Um,r.set(n,[o])):i>=s.length?(o=new Um,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function IE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Zt};break;case"SpotLight":e={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=e,e}}}function LE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var FE=0;function UE(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function NE(r){let t=new IE,e=LE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,s=new Fe,o=new Fe;function a(c){let u=0,f=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,A=0,g=0,p=0,m=0,M=0,_=0,x=0,B=0,E=0,y=0;c.sort(UE);for(let U=0,v=c.length;U<v;U++){let w=c[U],I=w.color,C=w.intensity,L=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=I.r*C,f+=I.g*C,d+=I.b*C;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],C);y++}else if(w.isDirectionalLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,O=e.get(w);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=w.shadow.matrix,M++}n.directional[h]=F,h++}else if(w.isSpotLight){let F=t.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(I).multiplyScalar(C),F.distance=L,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[g]=F;let H=w.shadow;if(w.map&&(n.spotLightMap[B]=w.map,B++,H.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[g]=H.matrix,w.castShadow){let O=e.get(w);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=z,x++}g++}else if(w.isRectAreaLight){let F=t.get(w);F.color.copy(I).multiplyScalar(C),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=F,p++}else if(w.isPointLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let H=w.shadow,O=e.get(w);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[A]=O,n.pointShadowMap[A]=z,n.pointShadowMatrix[A]=w.shadow.matrix,_++}n.point[A]=F,A++}else if(w.isHemisphereLight){let F=t.get(w);F.skyColor.copy(w.color).multiplyScalar(C),F.groundColor.copy(w.groundColor).multiplyScalar(C),n.hemi[m]=F,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==h||P.pointLength!==A||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==B||P.numLightProbes!==y)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=p,n.point.length=A,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+B-E,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=y,P.directionalLength=h,P.pointLength=A,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=B,P.numLightProbes=y,n.version=FE++)}function l(c,u){let f=0,d=0,h=0,A=0,g=0,p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let _=c[m];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(_.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(_.isRectAreaLight){let x=n.rectArea[A];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),A++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Nm(r){let t=new NE(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function OE(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Nm(r),t.set(i,[a])):s>=o.length?(a=new Nm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wf=class extends Er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xf=class extends Er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function HE(r,t,e){let n=new _c,i=new Mt,s=new Mt,o=new Ie,a=new Wf({depthPacking:B_}),l=new Xf,c={},u=e.maxTextureSize,f={[yr]:on,[on]:yr,[Yn]:Yn},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:zE,fragmentShader:kE}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let A=new Ve;A.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _e(A,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Km;let m=this.type;this.render=function(E,y,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let U=r.getRenderTarget(),v=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),I=r.state;I.setBlending(_r),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==Xi&&this.type===Xi,L=m===Xi&&this.type!==Xi;for(let z=0,F=E.length;z<F;z++){let H=E[z],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let K=O.getFrameExtents();if(i.multiply(K),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/K.x),i.x=s.x*K.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/K.y),i.y=s.y*K.y,O.mapSize.y=s.y)),O.map===null||C===!0||L===!0){let $=this.type!==Xi?{minFilter:si,magFilter:si}:{};O.map!==null&&O.map.dispose(),O.map=new Zi(i.x,i.y,$),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let R=O.getViewportCount();for(let $=0;$<R;$++){let bt=O.getViewport($);o.set(s.x*bt.x,s.y*bt.y,s.x*bt.z,s.y*bt.w),I.viewport(o),O.updateMatrices(H,$),n=O.getFrustum(),x(y,P,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&M(O,P),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(U,v,w)};function M(E,y){let P=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(y,null,P,d,g,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(y,null,P,h,g,null)}function _(E,y,P,U){let v=null,w=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?l:a,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let I=v.uuid,C=y.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let z=L[C];z===void 0&&(z=v.clone(),L[C]=z,y.addEventListener("dispose",B)),v=z}if(v.visible=y.visible,v.wireframe=y.wireframe,U===Xi?v.side=y.shadowSide!==null?y.shadowSide:y.side:v.side=y.shadowSide!==null?y.shadowSide:f[y.side],v.alphaMap=y.alphaMap,v.alphaTest=y.alphaTest,v.map=y.map,v.clipShadows=y.clipShadows,v.clippingPlanes=y.clippingPlanes,v.clipIntersection=y.clipIntersection,v.displacementMap=y.displacementMap,v.displacementScale=y.displacementScale,v.displacementBias=y.displacementBias,v.wireframeLinewidth=y.wireframeLinewidth,v.linewidth=y.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=r.properties.get(v);I.light=P}return v}function x(E,y,P,U,v){if(E.visible===!1)return;if(E.layers.test(y.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Xi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let C=t.update(E),L=E.material;if(Array.isArray(L)){let z=C.groups;for(let F=0,H=z.length;F<H;F++){let O=z[F],K=L[O.materialIndex];if(K&&K.visible){let R=_(E,K,U,v);E.onBeforeShadow(r,E,y,P,C,R,O),r.renderBufferDirect(P,null,C,R,E,O),E.onAfterShadow(r,E,y,P,C,R,O)}}}else if(L.visible){let z=_(E,L,U,v);E.onBeforeShadow(r,E,y,P,C,z,null),r.renderBufferDirect(P,null,C,z,E,null),E.onAfterShadow(r,E,y,P,C,z,null)}}let I=E.children;for(let C=0,L=I.length;C<L;C++)x(I[C],y,P,U,v)}function B(E){E.target.removeEventListener("dispose",B);for(let P in c){let U=c[P],v=E.target.uuid;v in U&&(U[v].dispose(),delete U[v])}}}var QE={[qh]:Jh,[Kh]:$h,[Zh]:tf,[so]:jh,[Jh]:qh,[$h]:Kh,[tf]:Zh,[jh]:so};function GE(r){function t(){let k=!1,ct=new Ie,Z=null,st=new Ie(0,0,0,0);return{setMask:function(mt){Z!==mt&&!k&&(r.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){k=mt},setClear:function(mt,gt,Jt,me,be){be===!0&&(mt*=me,gt*=me,Jt*=me),ct.set(mt,gt,Jt,me),st.equals(ct)===!1&&(r.clearColor(mt,gt,Jt,me),st.copy(ct))},reset:function(){k=!1,Z=null,st.set(-1,0,0,0)}}}function e(){let k=!1,ct=!1,Z=null,st=null,mt=null;return{setReversed:function(gt){ct=gt},setTest:function(gt){gt?dt(r.DEPTH_TEST):ot(r.DEPTH_TEST)},setMask:function(gt){Z!==gt&&!k&&(r.depthMask(gt),Z=gt)},setFunc:function(gt){if(ct&&(gt=QE[gt]),st!==gt){switch(gt){case qh:r.depthFunc(r.NEVER);break;case Jh:r.depthFunc(r.ALWAYS);break;case Kh:r.depthFunc(r.LESS);break;case so:r.depthFunc(r.LEQUAL);break;case Zh:r.depthFunc(r.EQUAL);break;case jh:r.depthFunc(r.GEQUAL);break;case $h:r.depthFunc(r.GREATER);break;case tf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=gt}},setLocked:function(gt){k=gt},setClear:function(gt){mt!==gt&&(r.clearDepth(gt),mt=gt)},reset:function(){k=!1,Z=null,st=null,mt=null}}}function n(){let k=!1,ct=null,Z=null,st=null,mt=null,gt=null,Jt=null,me=null,be=null;return{setTest:function(ie){k||(ie?dt(r.STENCIL_TEST):ot(r.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!k&&(r.stencilMask(ie),ct=ie)},setFunc:function(ie,Ot,Lt){(Z!==ie||st!==Ot||mt!==Lt)&&(r.stencilFunc(ie,Ot,Lt),Z=ie,st=Ot,mt=Lt)},setOp:function(ie,Ot,Lt){(gt!==ie||Jt!==Ot||me!==Lt)&&(r.stencilOp(ie,Ot,Lt),gt=ie,Jt=Ot,me=Lt)},setLocked:function(ie){k=ie},setClear:function(ie){be!==ie&&(r.clearStencil(ie),be=ie)},reset:function(){k=!1,ct=null,Z=null,st=null,mt=null,gt=null,Jt=null,me=null,be=null}}}let i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],h=null,A=!1,g=null,p=null,m=null,M=null,_=null,x=null,B=null,E=new Zt(0,0,0),y=0,P=!1,U=null,v=null,w=null,I=null,C=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,F=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=F>=1):H.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=F>=2);let O=null,K={},R=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),bt=new Ie().fromArray(R),Ct=new Ie().fromArray($);function q(k,ct,Z,st){let mt=new Uint8Array(4),gt=r.createTexture();r.bindTexture(k,gt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Jt=0;Jt<Z;Jt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ct+Jt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return gt}let tt={};tt[r.TEXTURE_2D]=q(r.TEXTURE_2D,r.TEXTURE_2D,1),tt[r.TEXTURE_CUBE_MAP]=q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[r.TEXTURE_2D_ARRAY]=q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),tt[r.TEXTURE_3D]=q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),dt(r.DEPTH_TEST),s.setFunc(so),rt(!1),et(GA),dt(r.CULL_FACE),T(_r);function dt(k){c[k]!==!0&&(r.enable(k),c[k]=!0)}function ot(k){c[k]!==!1&&(r.disable(k),c[k]=!1)}function Tt(k,ct){return u[k]!==ct?(r.bindFramebuffer(k,ct),u[k]=ct,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ct),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Et(k,ct){let Z=d,st=!1;if(k){Z=f.get(ct),Z===void 0&&(Z=[],f.set(ct,Z));let mt=k.textures;if(Z.length!==mt.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let gt=0,Jt=mt.length;gt<Jt;gt++)Z[gt]=r.COLOR_ATTACHMENT0+gt;Z.length=mt.length,st=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,st=!0);st&&r.drawBuffers(Z)}function Nt(k){return h!==k?(r.useProgram(k),h=k,!0):!1}let lt={[is]:r.FUNC_ADD,[n_]:r.FUNC_SUBTRACT,[i_]:r.FUNC_REVERSE_SUBTRACT};lt[r_]=r.MIN,lt[s_]=r.MAX;let J={[o_]:r.ZERO,[a_]:r.ONE,[l_]:r.SRC_COLOR,[Xh]:r.SRC_ALPHA,[p_]:r.SRC_ALPHA_SATURATE,[f_]:r.DST_COLOR,[u_]:r.DST_ALPHA,[c_]:r.ONE_MINUS_SRC_COLOR,[Yh]:r.ONE_MINUS_SRC_ALPHA,[d_]:r.ONE_MINUS_DST_COLOR,[h_]:r.ONE_MINUS_DST_ALPHA,[A_]:r.CONSTANT_COLOR,[m_]:r.ONE_MINUS_CONSTANT_COLOR,[g_]:r.CONSTANT_ALPHA,[v_]:r.ONE_MINUS_CONSTANT_ALPHA};function T(k,ct,Z,st,mt,gt,Jt,me,be,ie){if(k===_r){A===!0&&(ot(r.BLEND),A=!1);return}if(A===!1&&(dt(r.BLEND),A=!0),k!==e_){if(k!==g||ie!==P){if((p!==is||_!==is)&&(r.blendEquation(r.FUNC_ADD),p=is,_=is),ie)switch(k){case eo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oi:r.blendFunc(r.ONE,r.ONE);break;case VA:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case WA:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case VA:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case WA:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}m=null,M=null,x=null,B=null,E.set(0,0,0),y=0,g=k,P=ie}return}mt=mt||ct,gt=gt||Z,Jt=Jt||st,(ct!==p||mt!==_)&&(r.blendEquationSeparate(lt[ct],lt[mt]),p=ct,_=mt),(Z!==m||st!==M||gt!==x||Jt!==B)&&(r.blendFuncSeparate(J[Z],J[st],J[gt],J[Jt]),m=Z,M=st,x=gt,B=Jt),(me.equals(E)===!1||be!==y)&&(r.blendColor(me.r,me.g,me.b,be),E.copy(me),y=be),g=k,P=!1}function it(k,ct){k.side===Yn?ot(r.CULL_FACE):dt(r.CULL_FACE);let Z=k.side===on;ct&&(Z=!Z),rt(Z),k.blending===eo&&k.transparent===!1?T(_r):T(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),i.setMask(k.colorWrite);let st=k.stencilWrite;o.setTest(st),st&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(r.SAMPLE_ALPHA_TO_COVERAGE):ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){U!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),U=k)}function et(k){k!==jv?(dt(r.CULL_FACE),k!==v&&(k===GA?r.cullFace(r.BACK):k===$v?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ot(r.CULL_FACE),v=k}function N(k){k!==w&&(z&&r.lineWidth(k),w=k)}function pt(k,ct,Z){k?(dt(r.POLYGON_OFFSET_FILL),(I!==ct||C!==Z)&&(r.polygonOffset(ct,Z),I=ct,C=Z)):ot(r.POLYGON_OFFSET_FILL)}function ut(k){k?dt(r.SCISSOR_TEST):ot(r.SCISSOR_TEST)}function D(k){k===void 0&&(k=r.TEXTURE0+L-1),O!==k&&(r.activeTexture(k),O=k)}function S(k,ct,Z){Z===void 0&&(O===null?Z=r.TEXTURE0+L-1:Z=O);let st=K[Z];st===void 0&&(st={type:void 0,texture:void 0},K[Z]=st),(st.type!==k||st.texture!==ct)&&(O!==Z&&(r.activeTexture(Z),O=Z),r.bindTexture(k,ct||tt[k]),st.type=k,st.texture=ct)}function W(){let k=K[O];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(k){bt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),bt.copy(k))}function Pt(k){Ct.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Ct.copy(k))}function qt(k,ct){let Z=l.get(ct);Z===void 0&&(Z=new WeakMap,l.set(ct,Z));let st=Z.get(k);st===void 0&&(st=r.getUniformBlockIndex(ct,k.name),Z.set(k,st))}function Vt(k,ct){let st=l.get(ct).get(k);a.get(ct)!==st&&(r.uniformBlockBinding(ct,st,k.__bindingPointIndex),a.set(ct,st))}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},O=null,K={},u={},f=new WeakMap,d=[],h=null,A=!1,g=null,p=null,m=null,M=null,_=null,x=null,B=null,E=new Zt(0,0,0),y=0,P=!1,U=null,v=null,w=null,I=null,C=null,bt.set(0,0,r.canvas.width,r.canvas.height),Ct.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:dt,disable:ot,bindFramebuffer:Tt,drawBuffers:Et,useProgram:Nt,setBlending:T,setMaterial:it,setFlipSided:rt,setCullFace:et,setLineWidth:N,setPolygonOffset:pt,setScissorTest:ut,activeTexture:D,bindTexture:S,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:Bt,texImage3D:Dt,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:Wt,texStorage3D:ht,texSubImage2D:j,texSubImage3D:Rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:Ht,viewport:Pt,reset:oe}}function Om(r,t,e,n){let i=VE(n);switch(e){case ng:return r*t;case rg:return r*t;case sg:return r*t*2;case og:return r*t/i.components*i.byteLength;case yd:return r*t/i.components*i.byteLength;case ag:return r*t*2/i.components*i.byteLength;case wd:return r*t*2/i.components*i.byteLength;case ig:return r*t*3/i.components*i.byteLength;case gi:return r*t*4/i.components*i.byteLength;case Md:return r*t*4/i.components*i.byteLength;case ec:case nc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ic:case rc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case af:case cf:return Math.max(r,16)*Math.max(t,8)/4;case of:case lf:return Math.max(r,8)*Math.max(t,8)/2;case uf:case hf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ff:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case df:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pf:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Af:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case mf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case gf:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case vf:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case _f:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case xf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case yf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ef:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case bf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case sc:case Cf:case Tf:return Math.ceil(r/4)*Math.ceil(t/4)*16;case lg:case Bf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Pf:case Rf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function VE(r){switch(r){case Ki:case $m:return{byteLength:1,components:1};case ma:case tg:case Ta:return{byteLength:2,components:1};case _d:case xd:return{byteLength:2,components:4};case ls:case vd:case qi:return{byteLength:4,components:1};case eg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function WE(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(D,S){return h?new OffscreenCanvas(D,S):fc("canvas")}function g(D,S,W){let nt=1,at=ut(D);if((at.width>W||at.height>W)&&(nt=W/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(nt*at.width),Rt=Math.floor(nt*at.height);f===void 0&&(f=A(j,Rt));let ft=S?A(j,Rt):f;return ft.width=j,ft.height=Rt,ft.getContext("2d").drawImage(D,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+j+"x"+Rt+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function p(D){return D.generateMipmaps&&D.minFilter!==si&&D.minFilter!==mi}function m(D){r.generateMipmap(D)}function M(D,S,W,nt,at=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=S;if(S===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8)),S===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),S===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8)),S===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),S===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),S===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),S===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),S===r.RGBA){let Rt=at?lc:fe.getTransfer(nt);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=Rt===Ee?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(D,S){let W;return D?S===null||S===ls||S===lo?W=r.DEPTH24_STENCIL8:S===qi?W=r.DEPTH32F_STENCIL8:S===ma&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ls||S===lo?W=r.DEPTH_COMPONENT24:S===qi?W=r.DEPTH_COMPONENT32F:S===ma&&(W=r.DEPTH_COMPONENT16),W}function x(D,S){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==mi?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function B(D){let S=D.target;S.removeEventListener("dispose",B),y(S),S.isVideoTexture&&u.delete(S)}function E(D){let S=D.target;S.removeEventListener("dispose",E),U(S)}function y(D){let S=n.get(D);if(S.__webglInit===void 0)return;let W=D.source,nt=d.get(W);if(nt){let at=nt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&P(D),Object.keys(nt).length===0&&d.delete(W)}n.remove(D)}function P(D){let S=n.get(D);r.deleteTexture(S.__webglTexture);let W=D.source,nt=d.get(W);delete nt[S.__cacheKey],o.memory.textures--}function U(D){let S=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let at=0;at<S.__webglFramebuffer[nt].length;at++)r.deleteFramebuffer(S.__webglFramebuffer[nt][at]);else r.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[nt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=D.textures;for(let nt=0,at=W.length;nt<at;nt++){let j=n.get(W[nt]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[nt])}n.remove(D)}let v=0;function w(){v=0}function I(){let D=v;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),v+=1,D}function C(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function L(D,S){let W=n.get(D);if(D.isVideoTexture&&N(D),D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){let nt=D.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(W,D,S);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+S)}function z(D,S){let W=n.get(D);if(D.version>0&&W.__version!==D.version){Ct(W,D,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+S)}function F(D,S){let W=n.get(D);if(D.version>0&&W.__version!==D.version){Ct(W,D,S);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+S)}function H(D,S){let W=n.get(D);if(D.version>0&&W.__version!==D.version){q(W,D,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+S)}let O={[rf]:r.REPEAT,[os]:r.CLAMP_TO_EDGE,[sf]:r.MIRRORED_REPEAT},K={[si]:r.NEAREST,[C_]:r.NEAREST_MIPMAP_NEAREST,[bl]:r.NEAREST_MIPMAP_LINEAR,[mi]:r.LINEAR,[dh]:r.LINEAR_MIPMAP_NEAREST,[as]:r.LINEAR_MIPMAP_LINEAR},R={[D_]:r.NEVER,[O_]:r.ALWAYS,[I_]:r.LESS,[cg]:r.LEQUAL,[L_]:r.EQUAL,[N_]:r.GEQUAL,[F_]:r.GREATER,[U_]:r.NOTEQUAL};function $(D,S){if(S.type===qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mi||S.magFilter===dh||S.magFilter===bl||S.magFilter===as||S.minFilter===mi||S.minFilter===dh||S.minFilter===bl||S.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,O[S.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,O[S.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,O[S.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,K[S.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,R[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==bl&&S.minFilter!==as||S.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function bt(D,S){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",B));let nt=S.source,at=d.get(nt);at===void 0&&(at={},d.set(nt,at));let j=C(S);if(j!==D.__cacheKey){at[j]===void 0&&(at[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[j].usedTimes++;let Rt=at[D.__cacheKey];Rt!==void 0&&(at[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&P(S)),D.__cacheKey=j,D.__webglTexture=at[j].texture}return W}function Ct(D,S,W){let nt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=r.TEXTURE_3D);let at=bt(D,S),j=S.source;e.bindTexture(nt,D.__webglTexture,r.TEXTURE0+W);let Rt=n.get(j);if(j.version!==Rt.__version||at===!0){e.activeTexture(r.TEXTURE0+W);let ft=fe.getPrimaries(fe.workingColorSpace),_t=S.colorSpace===Bi?null:fe.getPrimaries(S.colorSpace),Wt=S.colorSpace===Bi||ft===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ht=g(S.image,!1,i.maxTextureSize);ht=pt(S,ht);let Bt=s.convert(S.format,S.colorSpace),Dt=s.convert(S.type),Ht=M(S.internalFormat,Bt,Dt,S.colorSpace,S.isVideoTexture);$(nt,S);let Pt,qt=S.mipmaps,Vt=S.isVideoTexture!==!0,oe=Rt.__version===void 0||at===!0,k=j.dataReady,ct=x(S,ht);if(S.isDepthTexture)Ht=_(S.format===co,S.type),oe&&(Vt?e.texStorage2D(r.TEXTURE_2D,1,Ht,ht.width,ht.height):e.texImage2D(r.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Bt,Dt,null));else if(S.isDataTexture)if(qt.length>0){Vt&&oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ht,qt[0].width,qt[0].height);for(let Z=0,st=qt.length;Z<st;Z++)Pt=qt[Z],Vt?k&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Bt,Dt,Pt.data):e.texImage2D(r.TEXTURE_2D,Z,Ht,Pt.width,Pt.height,0,Bt,Dt,Pt.data);S.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ht,ht.width,ht.height),k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht.width,ht.height,Bt,Dt,ht.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Bt,Dt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ht,qt[0].width,qt[0].height,ht.depth);for(let Z=0,st=qt.length;Z<st;Z++)if(Pt=qt[Z],S.format!==gi)if(Bt!==null)if(Vt){if(k)if(S.layerUpdates.size>0){let mt=Om(Pt.width,Pt.height,S.format,S.type);for(let gt of S.layerUpdates){let Jt=Pt.data.subarray(gt*mt/Pt.data.BYTES_PER_ELEMENT,(gt+1)*mt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,gt,Pt.width,Pt.height,1,Bt,Jt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ht.depth,Bt,Pt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,Ht,Pt.width,Pt.height,ht.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?k&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ht.depth,Bt,Dt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,Ht,Pt.width,Pt.height,ht.depth,0,Bt,Dt,Pt.data)}else{Vt&&oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ht,qt[0].width,qt[0].height);for(let Z=0,st=qt.length;Z<st;Z++)Pt=qt[Z],S.format!==gi?Bt!==null?Vt?k&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Bt,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?k&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Bt,Dt,Pt.data):e.texImage2D(r.TEXTURE_2D,Z,Ht,Pt.width,Pt.height,0,Bt,Dt,Pt.data)}else if(S.isDataArrayTexture)if(Vt){if(oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ht,ht.width,ht.height,ht.depth),k)if(S.layerUpdates.size>0){let Z=Om(ht.width,ht.height,S.format,S.type);for(let st of S.layerUpdates){let mt=ht.data.subarray(st*Z/ht.data.BYTES_PER_ELEMENT,(st+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,st,ht.width,ht.height,1,Bt,Dt,mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Bt,Dt,ht.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,ht.width,ht.height,ht.depth,0,Bt,Dt,ht.data);else if(S.isData3DTexture)Vt?(oe&&e.texStorage3D(r.TEXTURE_3D,ct,Ht,ht.width,ht.height,ht.depth),k&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Bt,Dt,ht.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,ht.width,ht.height,ht.depth,0,Bt,Dt,ht.data);else if(S.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(r.TEXTURE_2D,ct,Ht,ht.width,ht.height);else{let Z=ht.width,st=ht.height;for(let mt=0;mt<ct;mt++)e.texImage2D(r.TEXTURE_2D,mt,Ht,Z,st,0,Bt,Dt,null),Z>>=1,st>>=1}}else if(qt.length>0){if(Vt&&oe){let Z=ut(qt[0]);e.texStorage2D(r.TEXTURE_2D,ct,Ht,Z.width,Z.height)}for(let Z=0,st=qt.length;Z<st;Z++)Pt=qt[Z],Vt?k&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Bt,Dt,Pt):e.texImage2D(r.TEXTURE_2D,Z,Ht,Bt,Dt,Pt);S.generateMipmaps=!1}else if(Vt){if(oe){let Z=ut(ht);e.texStorage2D(r.TEXTURE_2D,ct,Ht,Z.width,Z.height)}k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Bt,Dt,ht)}else e.texImage2D(r.TEXTURE_2D,0,Ht,Bt,Dt,ht);p(S)&&m(nt),Rt.__version=j.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function q(D,S,W){if(S.image.length!==6)return;let nt=bt(D,S),at=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+W);let j=n.get(at);if(at.version!==j.__version||nt===!0){e.activeTexture(r.TEXTURE0+W);let Rt=fe.getPrimaries(fe.workingColorSpace),ft=S.colorSpace===Bi?null:fe.getPrimaries(S.colorSpace),_t=S.colorSpace===Bi||Rt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,Bt=[];for(let st=0;st<6;st++)!Wt&&!ht?Bt[st]=g(S.image[st],!0,i.maxCubemapSize):Bt[st]=ht?S.image[st].image:S.image[st],Bt[st]=pt(S,Bt[st]);let Dt=Bt[0],Ht=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),qt=M(S.internalFormat,Ht,Pt,S.colorSpace),Vt=S.isVideoTexture!==!0,oe=j.__version===void 0||nt===!0,k=at.dataReady,ct=x(S,Dt);$(r.TEXTURE_CUBE_MAP,S);let Z;if(Wt){Vt&&oe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,qt,Dt.width,Dt.height);for(let st=0;st<6;st++){Z=Bt[st].mipmaps;for(let mt=0;mt<Z.length;mt++){let gt=Z[mt];S.format!==gi?Ht!==null?Vt?k&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt,0,0,gt.width,gt.height,Ht,gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt,qt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt,0,0,gt.width,gt.height,Ht,Pt,gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt,qt,gt.width,gt.height,0,Ht,Pt,gt.data)}}}else{if(Z=S.mipmaps,Vt&&oe){Z.length>0&&ct++;let st=ut(Bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,qt,st.width,st.height)}for(let st=0;st<6;st++)if(ht){Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt[st].width,Bt[st].height,Ht,Pt,Bt[st].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,Bt[st].width,Bt[st].height,0,Ht,Pt,Bt[st].data);for(let mt=0;mt<Z.length;mt++){let Jt=Z[mt].image[st].image;Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt+1,0,0,Jt.width,Jt.height,Ht,Pt,Jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt+1,qt,Jt.width,Jt.height,0,Ht,Pt,Jt.data)}}else{Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ht,Pt,Bt[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,Ht,Pt,Bt[st]);for(let mt=0;mt<Z.length;mt++){let gt=Z[mt];Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt+1,0,0,Ht,Pt,gt.image[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt+1,qt,Ht,Pt,gt.image[st])}}}p(S)&&m(r.TEXTURE_CUBE_MAP),j.__version=at.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function tt(D,S,W,nt,at,j){let Rt=s.convert(W.format,W.colorSpace),ft=s.convert(W.type),_t=M(W.internalFormat,Rt,ft,W.colorSpace);if(!n.get(S).__hasExternalTextures){let ht=Math.max(1,S.width>>j),Bt=Math.max(1,S.height>>j);at===r.TEXTURE_3D||at===r.TEXTURE_2D_ARRAY?e.texImage3D(at,j,_t,ht,Bt,S.depth,0,Rt,ft,null):e.texImage2D(at,j,_t,ht,Bt,0,Rt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,at,n.get(W).__webglTexture,0,rt(S)):(at===r.TEXTURE_2D||at>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,at,n.get(W).__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(D,S,W){if(r.bindRenderbuffer(r.RENDERBUFFER,D),S.depthBuffer){let nt=S.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,j=_(S.stencilBuffer,at),Rt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=rt(S);et(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,j,S.width,S.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,D)}else{let nt=S.textures;for(let at=0;at<nt.length;at++){let j=nt[at],Rt=s.convert(j.format,j.colorSpace),ft=s.convert(j.type),_t=M(j.internalFormat,Rt,ft,j.colorSpace),Wt=rt(S);W&&et(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,_t,S.width,S.height):et(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Wt,_t,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,_t,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ot(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let nt=n.get(S.depthTexture).__webglTexture,at=rt(S);if(S.depthTexture.format===no)et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(S.depthTexture.format===co)et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(D){let S=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let nt=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=nt}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ot(S.__webglFramebuffer,D)}else if(W){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=r.createRenderbuffer(),dt(S.__webglDepthbuffer[nt],D,!1);else{let at=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),dt(S.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,at)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Et(D,S,W){let nt=n.get(D);S!==void 0&&tt(nt.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Tt(D)}function Nt(D){let S=D.texture,W=n.get(D),nt=n.get(S);D.addEventListener("dispose",E);let at=D.textures,j=D.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=S.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let _t=0;_t<S.mipmaps.length;_t++)W.__webglFramebuffer[ft][_t]=r.createFramebuffer()}else W.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)W.__webglFramebuffer[ft]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let ft=0,_t=at.length;ft<_t;ft++){let Wt=n.get(at[ft]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&et(D)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){let _t=at[ft];W.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);let Wt=s.convert(_t.format,_t.colorSpace),ht=s.convert(_t.type),Bt=M(_t.internalFormat,Wt,ht,_t.colorSpace,D.isXRRenderTarget===!0),Dt=rt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,Bt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),$(r.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)tt(W.__webglFramebuffer[ft][_t],D,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else tt(W.__webglFramebuffer[ft],D,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(S)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ft=0,_t=at.length;ft<_t;ft++){let Wt=at[ft],ht=n.get(Wt);e.bindTexture(r.TEXTURE_2D,ht.__webglTexture),$(r.TEXTURE_2D,Wt),tt(W.__webglFramebuffer,D,Wt,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,0),p(Wt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),$(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)tt(W.__webglFramebuffer[_t],D,S,r.COLOR_ATTACHMENT0,ft,_t);else tt(W.__webglFramebuffer,D,S,r.COLOR_ATTACHMENT0,ft,0);p(S)&&m(ft),e.unbindTexture()}D.depthBuffer&&Tt(D)}function lt(D){let S=D.textures;for(let W=0,nt=S.length;W<nt;W++){let at=S[W];if(p(at)){let j=D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Rt=n.get(at).__webglTexture;e.bindTexture(j,Rt),m(j),e.unbindTexture()}}}let J=[],T=[];function it(D){if(D.samples>0){if(et(D)===!1){let S=D.textures,W=D.width,nt=D.height,at=r.COLOR_BUFFER_BIT,j=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(D),ft=S.length>1;if(ft)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let Wt=n.get(S[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Wt,0)}r.blitFramebuffer(0,0,W,nt,0,0,W,nt,at,r.NEAREST),l===!0&&(J.length=0,T.length=0,J.push(r.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.resolveDepthBuffer===!1&&(J.push(j),T.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,T)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let Wt=n.get(S[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,Wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let S=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function rt(D){return Math.min(i.maxSamples,D.samples)}function et(D){let S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function N(D){let S=o.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function pt(D,S){let W=D.colorSpace,nt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==br&&W!==Bi&&(fe.getTransfer(W)===Ee?(nt!==gi||at!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=F,this.setTextureCube=H,this.rebindTextures=Et,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=et}function XE(r,t){function e(n,i=Bi){let s,o=fe.getTransfer(i);if(n===Ki)return r.UNSIGNED_BYTE;if(n===_d)return r.UNSIGNED_SHORT_4_4_4_4;if(n===xd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===eg)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===$m)return r.BYTE;if(n===tg)return r.SHORT;if(n===ma)return r.UNSIGNED_SHORT;if(n===vd)return r.INT;if(n===ls)return r.UNSIGNED_INT;if(n===qi)return r.FLOAT;if(n===Ta)return r.HALF_FLOAT;if(n===ng)return r.ALPHA;if(n===ig)return r.RGB;if(n===gi)return r.RGBA;if(n===rg)return r.LUMINANCE;if(n===sg)return r.LUMINANCE_ALPHA;if(n===no)return r.DEPTH_COMPONENT;if(n===co)return r.DEPTH_STENCIL;if(n===og)return r.RED;if(n===yd)return r.RED_INTEGER;if(n===ag)return r.RG;if(n===wd)return r.RG_INTEGER;if(n===Md)return r.RGBA_INTEGER;if(n===ec||n===nc||n===ic||n===rc)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===of||n===af||n===lf||n===cf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===of)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===af)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===hf||n===ff)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uf||n===hf)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ff)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===df||n===pf||n===Af||n===mf||n===gf||n===vf||n===_f||n===xf||n===yf||n===wf||n===Mf||n===Ef||n===Sf||n===bf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===df)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Af)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ef)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bf)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===Cf||n===Tf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===sc)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lg||n===Bf||n===Pf||n===Rf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Yf=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rn=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},YE={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,A=.005;c.inputState.pinching&&d>h+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YE)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new qn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:qE,fragmentShader:JE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends wr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,A=null,g=new qf,p=e.getContextAttributes(),m=null,M=null,_=[],x=[],B=new Mt,E=null,y=new Ze;y.layers.enable(1),y.viewport=new Ie;let P=new Ze;P.layers.enable(2),P.viewport=new Ie;let U=[y,P],v=new Yf;v.layers.enable(1),v.layers.enable(2);let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=_[q];return tt===void 0&&(tt=new fa,_[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=_[q];return tt===void 0&&(tt=new fa,_[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=_[q];return tt===void 0&&(tt=new fa,_[q]=tt),tt.getHandSpace()};function C(q){let tt=x.indexOf(q.inputSource);if(tt===-1)return;let dt=_[tt];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",z);for(let q=0;q<_.length;q++){let tt=x[q];tt!==null&&(x[q]=null,_[q].disconnect(tt))}w=null,I=null,g.reset(),t.setRenderTarget(m),h=null,d=null,f=null,i=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",L),i.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(B),i.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Zi(h.framebufferWidth,h.framebufferHeight,{format:gi,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,dt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?co:no,dt=p.stencil?lo:ls);let Tt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Zi(d.textureWidth,d.textureHeight,{format:gi,type:Ki,depthTexture:new yc(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(q){for(let tt=0;tt<q.removed.length;tt++){let dt=q.removed[tt],ot=x.indexOf(dt);ot>=0&&(x[ot]=null,_[ot].disconnect(dt))}for(let tt=0;tt<q.added.length;tt++){let dt=q.added[tt],ot=x.indexOf(dt);if(ot===-1){for(let Et=0;Et<_.length;Et++)if(Et>=x.length){x.push(dt),ot=Et;break}else if(x[Et]===null){x[Et]=dt,ot=Et;break}if(ot===-1)break}let Tt=_[ot];Tt&&Tt.connect(dt)}}let F=new V,H=new V;function O(q,tt,dt){F.setFromMatrixPosition(tt.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);let ot=F.distanceTo(H),Tt=tt.projectionMatrix.elements,Et=dt.projectionMatrix.elements,Nt=Tt[14]/(Tt[10]-1),lt=Tt[14]/(Tt[10]+1),J=(Tt[9]+1)/Tt[5],T=(Tt[9]-1)/Tt[5],it=(Tt[8]-1)/Tt[0],rt=(Et[8]+1)/Et[0],et=Nt*it,N=Nt*rt,pt=ot/(-it+rt),ut=pt*-it;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Tt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let D=Nt+pt,S=lt+pt,W=et-ut,nt=N+(ot-ut),at=J*lt/S*D,j=T*lt/S*D;q.projectionMatrix.makePerspective(W,nt,at,j,D,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,dt=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),v.near=P.near=y.near=tt,v.far=P.far=y.far=dt,(w!==v.near||I!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,I=v.far);let ot=q.parent,Tt=v.cameras;K(v,ot);for(let Et=0;Et<Tt.length;Et++)K(Tt[Et],ot);Tt.length===2?O(v,y,P):v.projectionMatrix.copy(y.projectionMatrix),R(q,v,ot)};function R(q,tt,dt){dt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ga*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let $=null;function bt(q,tt){if(u=tt.getViewerPose(c||o),A=tt,u!==null){let dt=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let ot=!1;dt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let Et=0;Et<dt.length;Et++){let Nt=dt[Et],lt=null;if(h!==null)lt=h.getViewport(Nt);else{let T=f.getViewSubImage(d,Nt);lt=T.viewport,Et===0&&(t.setRenderTargetTextures(M,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(M))}let J=U[Et];J===void 0&&(J=new Ze,J.layers.enable(Et),J.viewport=new Ie,U[Et]=J),J.matrix.fromArray(Nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(lt.x,lt.y,lt.width,lt.height),Et===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(J)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Et=f.getDepthInformation(dt[0]);Et&&Et.isValid&&Et.texture&&g.init(t,Et,i.renderState)}}for(let dt=0;dt<_.length;dt++){let ot=x[dt],Tt=_[dt];ot!==null&&Tt!==void 0&&Tt.update(ot,tt,c||o)}$&&$(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),A=null}let Ct=new dg;Ct.setAnimationLoop(bt),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},es=new ji,KE=new Fe;function ZE(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,fg(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),A(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,x=M.envMapRotation;_&&(p.envMap.value=_,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),p.envMapRotation.value.setFromMatrix4(KE.makeRotationFromEuler(es)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jE(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=i[M.id];x===void 0&&(A(M),x=u(M),i[M.id]=x,M.addEventListener("dispose",p));let B=_.program;n.updateUBOMapping(M,B);let E=t.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function u(M){let _=f();M.__bindingPointIndex=_;let x=r.createBuffer(),B=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,B,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=i[M.id],x=M.uniforms,B=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,y=x.length;E<y;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let U=0,v=P.length;U<v;U++){let w=P[U];if(h(w,E,U,B)===!0){let I=w.__offset,C=Array.isArray(w.value)?w.value:[w.value],L=0;for(let z=0;z<C.length;z++){let F=C[z],H=g(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,I+L,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,L),L+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,_,x,B){let E=M.value,y=_+"_"+x;if(B[y]===void 0)return typeof E=="number"||typeof E=="boolean"?B[y]=E:B[y]=E.clone(),!0;{let P=B[y];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return B[y]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function A(M){let _=M.uniforms,x=0,B=16;for(let y=0,P=_.length;y<P;y++){let U=Array.isArray(_[y])?_[y]:[_[y]];for(let v=0,w=U.length;v<w;v++){let I=U[v],C=Array.isArray(I.value)?I.value:[I.value];for(let L=0,z=C.length;L<z;L++){let F=C[L],H=g(F),O=x%B,K=O%H.boundary,R=O+K;x+=K,R!==0&&B-R<H.storage&&(x+=B-R),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=H.storage}}}let E=x%B;return E>0&&(x+=B-E),M.__size=x,M.__cache={},this}function g(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(let M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var fo=class{constructor(t={}){let{canvas:e=ex(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let h=new Uint32Array(4),A=new Int32Array(4),g=null,p=null,m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=xr,this.toneMappingExposure=1;let _=this,x=!1,B=0,E=0,y=null,P=-1,U=null,v=new Ie,w=new Ie,I=null,C=new Zt(0),L=0,z=e.width,F=e.height,H=1,O=null,K=null,R=new Ie(0,0,z,F),$=new Ie(0,0,z,F),bt=!1,Ct=new _c,q=!1,tt=!1,dt=new Fe,ot=new Fe,Tt=new V,Et=new Ie,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function J(){return y===null?H:1}let T=n;function it(b,G){return e.getContext(b,G)}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gd}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),T===null){let G="webgl2";if(T=it(G,b),T===null)throw it(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let rt,et,N,pt,ut,D,S,W,nt,at,j,Rt,ft,_t,Wt,ht,Bt,Dt,Ht,Pt,qt,Vt,oe,k;function ct(){rt=new pM(T),rt.init(),Vt=new XE(T,rt),et=new lM(T,rt,t,Vt),N=new GE(T),et.reverseDepthBuffer&&N.buffers.depth.setReversed(!0),pt=new gM(T),ut=new PE,D=new WE(T,rt,N,ut,et,Vt,pt),S=new uM(_),W=new dM(_),nt=new Ex(T),oe=new oM(T,nt),at=new AM(T,nt,pt,oe),j=new _M(T,at,nt,pt),Ht=new vM(T,et,D),ht=new cM(ut),Rt=new BE(_,S,W,rt,et,oe,ht),ft=new ZE(_,ut),_t=new DE,Wt=new OE(rt),Dt=new sM(_,S,W,N,j,d,l),Bt=new HE(_,j,et),k=new jE(T,pt,et,N),Pt=new aM(T,rt,pt),qt=new mM(T,rt,pt),pt.programs=Rt.programs,_.capabilities=et,_.extensions=rt,_.properties=ut,_.renderLists=_t,_.shadowMap=Bt,_.state=N,_.info=pt}ct();let Z=new Jf(_,T);this.xr=Z,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(z,F,!1))},this.getSize=function(b){return b.set(z,F)},this.setSize=function(b,G,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,F=G,e.width=Math.floor(b*H),e.height=Math.floor(G*H),X===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(z*H,F*H).floor()},this.setDrawingBufferSize=function(b,G,X){z=b,F=G,H=X,e.width=Math.floor(b*X),e.height=Math.floor(G*X),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(R)},this.setViewport=function(b,G,X,Y){b.isVector4?R.set(b.x,b.y,b.z,b.w):R.set(b,G,X,Y),N.viewport(v.copy(R).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,G,X,Y){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,G,X,Y),N.scissor(w.copy($).multiplyScalar(H).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(b){N.setScissorTest(bt=b)},this.setOpaqueSort=function(b){O=b},this.setTransparentSort=function(b){K=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,G=!0,X=!0){let Y=0;if(b){let Q=!1;if(y!==null){let At=y.texture.format;Q=At===Md||At===wd||At===yd}if(Q){let At=y.texture.type,St=At===Ki||At===ls||At===ma||At===lo||At===_d||At===xd,xt=Dt.getClearColor(),vt=Dt.getClearAlpha(),Ut=xt.r,Gt=xt.g,Ft=xt.b;St?(h[0]=Ut,h[1]=Gt,h[2]=Ft,h[3]=vt,T.clearBufferuiv(T.COLOR,0,h)):(A[0]=Ut,A[1]=Gt,A[2]=Ft,A[3]=vt,T.clearBufferiv(T.COLOR,0,A))}else Y|=T.COLOR_BUFFER_BIT}G&&(Y|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(Y|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),_t.dispose(),Wt.dispose(),ut.dispose(),S.dispose(),W.dispose(),j.dispose(),oe.dispose(),k.dispose(),Rt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ue),Z.removeEventListener("sessionend",yt),Qt.stop()};function st(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let b=pt.autoReset,G=Bt.enabled,X=Bt.autoUpdate,Y=Bt.needsUpdate,Q=Bt.type;ct(),pt.autoReset=b,Bt.enabled=G,Bt.autoUpdate=X,Bt.needsUpdate=Y,Bt.type=Q}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Jt(b){let G=b.target;G.removeEventListener("dispose",Jt),me(G)}function me(b){be(b),ut.remove(b)}function be(b){let G=ut.get(b).programs;G!==void 0&&(G.forEach(function(X){Rt.releaseProgram(X)}),b.isShaderMaterial&&Rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,X,Y,Q,At){G===null&&(G=Nt);let St=Q.isMesh&&Q.matrixWorld.determinant()<0,xt=de(b,G,X,Y,Q);N.setMaterial(Y,St);let vt=X.index,Ut=1;if(Y.wireframe===!0){if(vt=at.getWireframeAttribute(X),vt===void 0)return;Ut=2}let Gt=X.drawRange,Ft=X.attributes.position,ae=Gt.start*Ut,re=(Gt.start+Gt.count)*Ut;At!==null&&(ae=Math.max(ae,At.start*Ut),re=Math.min(re,(At.start+At.count)*Ut)),vt!==null?(ae=Math.max(ae,0),re=Math.min(re,vt.count)):Ft!=null&&(ae=Math.max(ae,0),re=Math.min(re,Ft.count));let pe=re-ae;if(pe<0||pe===1/0)return;oe.setup(Q,Y,xt,X,vt);let tn,se=Pt;if(vt!==null&&(tn=nt.get(vt),se=qt,se.setIndex(tn)),Q.isMesh)Y.wireframe===!0?(N.setLineWidth(Y.wireframeLinewidth*J()),se.setMode(T.LINES)):se.setMode(T.TRIANGLES);else if(Q.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),N.setLineWidth(kt*J()),Q.isLineSegments?se.setMode(T.LINES):Q.isLineLoop?se.setMode(T.LINE_LOOP):se.setMode(T.LINE_STRIP)}else Q.isPoints?se.setMode(T.POINTS):Q.isSprite&&se.setMode(T.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let kt=Q._multiDrawStarts,an=Q._multiDrawCounts,he=Q._multiDrawCount,ci=vt?nt.get(vt).bytesPerElement:1,vs=ut.get(Y).currentProgram.getUniforms();for(let zn=0;zn<he;zn++)vs.setValue(T,"_gl_DrawID",zn),se.render(kt[zn]/ci,an[zn])}else if(Q.isInstancedMesh)se.renderInstances(ae,pe,Q.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,an=Math.min(X.instanceCount,kt);se.renderInstances(ae,pe,an)}else se.render(ae,pe)};function ie(b,G,X){b.transparent===!0&&b.side===Yn&&b.forceSinglePass===!1?(b.side=on,b.needsUpdate=!0,ke(b,G,X),b.side=yr,b.needsUpdate=!0,ke(b,G,X),b.side=Yn):ke(b,G,X)}this.compile=function(b,G,X=null){X===null&&(X=b),p=Wt.get(X),p.init(G),M.push(p),X.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),b!==X&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let Y=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let At=Q.material;if(At)if(Array.isArray(At))for(let St=0;St<At.length;St++){let xt=At[St];ie(xt,X,Q),Y.add(xt)}else ie(At,X,Q),Y.add(At)}),M.pop(),p=null,Y},this.compileAsync=function(b,G,X=null){let Y=this.compile(b,G,X);return new Promise(Q=>{function At(){if(Y.forEach(function(St){ut.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){Q(b);return}setTimeout(At,10)}rt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ot=null;function Lt(b){Ot&&Ot(b)}function ue(){Qt.stop()}function yt(){Qt.start()}let Qt=new dg;Qt.setAnimationLoop(Lt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(b){Ot=b,Z.setAnimationLoop(b),b===null?Qt.stop():Qt.start()},Z.addEventListener("sessionstart",ue),Z.addEventListener("sessionend",yt),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(G),G=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,G,y),p=Wt.get(b,M.length),p.init(G),M.push(p),ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ct.setFromProjectionMatrix(ot),tt=this.localClippingEnabled,q=ht.init(this.clippingPlanes,tt),g=_t.get(b,m.length),g.init(),m.push(g),Z.enabled===!0&&Z.isPresenting===!0){let At=_.xr.getDepthSensingMesh();At!==null&&zt(At,G,-1/0,_.sortObjects)}zt(b,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(O,K),lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,lt&&Dt.addToRenderList(g,b),this.info.render.frame++,q===!0&&ht.beginShadows();let X=p.state.shadowsArray;Bt.render(X,b,G),q===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,Q=g.transmissive;if(p.setupLights(),G.isArrayCamera){let At=G.cameras;if(Q.length>0)for(let St=0,xt=At.length;St<xt;St++){let vt=At[St];ze(Y,Q,b,vt)}lt&&Dt.render(b);for(let St=0,xt=At.length;St<xt;St++){let vt=At[St];Xt(g,b,vt,vt.viewport)}}else Q.length>0&&ze(Y,Q,b,G),lt&&Dt.render(b),Xt(g,b,G);y!==null&&(D.updateMultisampleRenderTarget(y),D.updateRenderTargetMipmap(y)),b.isScene===!0&&b.onAfterRender(_,b,G),oe.resetDefaultState(),P=-1,U=null,M.pop(),M.length>0?(p=M[M.length-1],q===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function zt(b,G,X,Y){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ct.intersectsSprite(b)){Y&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let St=j.update(b),xt=b.material;xt.visible&&g.push(b,St,xt,X,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ct.intersectsObject(b))){let St=j.update(b),xt=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Et.copy(St.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(xt)){let vt=St.groups;for(let Ut=0,Gt=vt.length;Ut<Gt;Ut++){let Ft=vt[Ut],ae=xt[Ft.materialIndex];ae&&ae.visible&&g.push(b,St,ae,X,Et.z,Ft)}}else xt.visible&&g.push(b,St,xt,X,Et.z,null)}}let At=b.children;for(let St=0,xt=At.length;St<xt;St++)zt(At[St],G,X,Y)}function Xt(b,G,X,Y){let Q=b.opaque,At=b.transmissive,St=b.transparent;p.setupLightsView(X),q===!0&&ht.setGlobalState(_.clippingPlanes,X),Y&&N.viewport(v.copy(Y)),Q.length>0&&jt(Q,G,X),At.length>0&&jt(At,G,X),St.length>0&&jt(St,G,X),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function ze(b,G,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Zi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ta:Ki,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let At=p.state.transmissionRenderTarget[Y.id],St=Y.viewport||v;At.setSize(St.z,St.w);let xt=_.getRenderTarget();_.setRenderTarget(At),_.getClearColor(C),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),lt&&Dt.render(X);let vt=_.toneMapping;_.toneMapping=xr;let Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),q===!0&&ht.setGlobalState(_.clippingPlanes,Y),jt(b,X,Y),D.updateMultisampleRenderTarget(At),D.updateRenderTargetMipmap(At),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ft=0,ae=G.length;Ft<ae;Ft++){let re=G[Ft],pe=re.object,tn=re.geometry,se=re.material,kt=re.group;if(se.side===Yn&&pe.layers.test(Y.layers)){let an=se.side;se.side=on,se.needsUpdate=!0,Ce(pe,X,Y,tn,se,kt),se.side=an,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(D.updateMultisampleRenderTarget(At),D.updateRenderTargetMipmap(At))}_.setRenderTarget(xt),_.setClearColor(C,L),Ut!==void 0&&(Y.viewport=Ut),_.toneMapping=vt}function jt(b,G,X){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,At=b.length;Q<At;Q++){let St=b[Q],xt=St.object,vt=St.geometry,Ut=Y===null?St.material:Y,Gt=St.group;xt.layers.test(X.layers)&&Ce(xt,G,X,vt,Ut,Gt)}}function Ce(b,G,X,Y,Q,At){b.onBeforeRender(_,G,X,Y,Q,At),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(_,G,X,Y,b,At),Q.transparent===!0&&Q.side===Yn&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,_.renderBufferDirect(X,G,Y,Q,b,At),Q.side=yr,Q.needsUpdate=!0,_.renderBufferDirect(X,G,Y,Q,b,At),Q.side=Yn):_.renderBufferDirect(X,G,Y,Q,b,At),b.onAfterRender(_,G,X,Y,Q,At)}function ke(b,G,X){G.isScene!==!0&&(G=Nt);let Y=ut.get(b),Q=p.state.lights,At=p.state.shadowsArray,St=Q.state.version,xt=Rt.getParameters(b,Q.state,At,G,X),vt=Rt.getProgramCacheKey(xt),Ut=Y.programs;Y.environment=b.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(b.isMeshStandardMaterial?W:S).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Jt),Ut=new Map,Y.programs=Ut);let Gt=Ut.get(vt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===St)return ge(b,xt),Gt}else xt.uniforms=Rt.getUniforms(b),b.onBeforeCompile(xt,_),Gt=Rt.acquireProgram(xt,vt),Ut.set(vt,Gt),Y.uniforms=xt.uniforms;let Ft=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=ht.uniform),ge(b,xt),Y.needsLights=we(b),Y.lightsStateVersion=St,Y.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.lightProbe.value=Q.state.probe,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.directionalShadowMap.value=Q.state.directionalShadowMap,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotShadowMap.value=Q.state.spotShadowMap,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMap.value=Q.state.pointShadowMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function ye(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=ro.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function ge(b,G){let X=ut.get(b);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function de(b,G,X,Y,Q){G.isScene!==!0&&(G=Nt),D.resetTextureUnits();let At=G.fog,St=Y.isMeshStandardMaterial?G.environment:null,xt=y===null?_.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:br,vt=(Y.isMeshStandardMaterial?W:S).get(Y.envMap||St),Ut=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,pe=xr;Y.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(pe=_.toneMapping);let tn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=tn!==void 0?tn.length:0,kt=ut.get(Y),an=p.state.lights;if(q===!0&&(tt===!0||b!==U)){let Kn=b===U&&Y.id===P;ht.setState(Y,b,Kn)}let he=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==an.state.version||kt.outputColorSpace!==xt||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==vt||Y.fog===!0&&kt.fog!==At||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==Ut||kt.vertexTangents!==Gt||kt.morphTargets!==Ft||kt.morphNormals!==ae||kt.morphColors!==re||kt.toneMapping!==pe||kt.morphTargetsCount!==se)&&(he=!0):(he=!0,kt.__version=Y.version);let ci=kt.currentProgram;he===!0&&(ci=ke(Y,G,Q));let vs=!1,zn=!1,Wc=!1,He=ci.getUniforms(),tr=kt.uniforms;if(N.useProgram(ci.program)&&(vs=!0,zn=!0,Wc=!0),Y.id!==P&&(P=Y.id,zn=!0),vs||U!==b){et.reverseDepthBuffer?(dt.copy(b.projectionMatrix),ix(dt),rx(dt),He.setValue(T,"projectionMatrix",dt)):He.setValue(T,"projectionMatrix",b.projectionMatrix),He.setValue(T,"viewMatrix",b.matrixWorldInverse);let Kn=He.map.cameraPosition;Kn!==void 0&&Kn.setValue(T,Tt.setFromMatrixPosition(b.matrixWorld)),et.logarithmicDepthBuffer&&He.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&He.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),U!==b&&(U=b,zn=!0,Wc=!0)}if(Q.isSkinnedMesh){He.setOptional(T,Q,"bindMatrix"),He.setOptional(T,Q,"bindMatrixInverse");let Kn=Q.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),He.setValue(T,"boneTexture",Kn.boneTexture,D))}Q.isBatchedMesh&&(He.setOptional(T,Q,"batchingTexture"),He.setValue(T,"batchingTexture",Q._matricesTexture,D),He.setOptional(T,Q,"batchingIdTexture"),He.setValue(T,"batchingIdTexture",Q._indirectTexture,D),He.setOptional(T,Q,"batchingColorTexture"),Q._colorsTexture!==null&&He.setValue(T,"batchingColorTexture",Q._colorsTexture,D));let Xc=X.morphAttributes;if((Xc.position!==void 0||Xc.normal!==void 0||Xc.color!==void 0)&&Ht.update(Q,X,ci),(zn||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,He.setValue(T,"receiveShadow",Q.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(tr.envMap.value=vt,tr.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(tr.envMapIntensity.value=G.environmentIntensity),zn&&(He.setValue(T,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&On(tr,Wc),At&&Y.fog===!0&&ft.refreshFogUniforms(tr,At),ft.refreshMaterialUniforms(tr,Y,H,F,p.state.transmissionRenderTarget[b.id]),ro.upload(T,ye(kt),tr,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ro.upload(T,ye(kt),tr,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&He.setValue(T,"center",Q.center),He.setValue(T,"modelViewMatrix",Q.modelViewMatrix),He.setValue(T,"normalMatrix",Q.normalMatrix),He.setValue(T,"modelMatrix",Q.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Kn=Y.uniformsGroups;for(let Yc=0,t0=Kn.length;Yc<t0;Yc++){let Vd=Kn[Yc];k.update(Vd,ci),k.bind(Vd,ci)}}return ci}function On(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function we(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(b,G,X){ut.get(b.texture).__webglTexture=G,ut.get(b.depthTexture).__webglTexture=X;let Y=ut.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let X=ut.get(b);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,X=0){y=b,B=G,E=X;let Y=!0,Q=null,At=!1,St=!1;if(b){let vt=ut.get(b);if(vt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(T.FRAMEBUFFER,null),Y=!1;else if(vt.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(vt.__hasExternalTextures)D.rebindTextures(b,ut.get(b.texture).__webglTexture,ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(vt.__boundDepthTexture!==Ft){if(Ft!==null&&ut.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}let Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(St=!0);let Gt=ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?Q=Gt[G][X]:Q=Gt[G],At=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?Q=ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?Q=Gt[X]:Q=Gt,v.copy(b.viewport),w.copy(b.scissor),I=b.scissorTest}else v.copy(R).multiplyScalar(H).floor(),w.copy($).multiplyScalar(H).floor(),I=bt;if(N.bindFramebuffer(T.FRAMEBUFFER,Q)&&Y&&N.drawBuffers(b,Q),N.viewport(v),N.scissor(w),N.setScissorTest(I),At){let vt=ut.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+G,vt.__webglTexture,X)}else if(St){let vt=ut.get(b.texture),Ut=G||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,vt.__webglTexture,X||0,Ut)}P=-1},this.readRenderTargetPixels=function(b,G,X,Y,Q,At,St){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),xt){N.bindFramebuffer(T.FRAMEBUFFER,xt);try{let vt=b.texture,Ut=vt.format,Gt=vt.type;if(!et.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-Y&&X>=0&&X<=b.height-Q&&T.readPixels(G,X,Y,Q,Vt.convert(Ut),Vt.convert(Gt),At)}finally{let vt=y!==null?ut.get(y).__webglFramebuffer:null;N.bindFramebuffer(T.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(b,G,X,Y,Q,At,St){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),xt){let vt=b.texture,Ut=vt.format,Gt=vt.type;if(!et.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-Y&&X>=0&&X<=b.height-Q){N.bindFramebuffer(T.FRAMEBUFFER,xt);let Ft=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ft),T.bufferData(T.PIXEL_PACK_BUFFER,At.byteLength,T.STREAM_READ),T.readPixels(G,X,Y,Q,Vt.convert(Ut),Vt.convert(Gt),0);let ae=y!==null?ut.get(y).__webglFramebuffer:null;N.bindFramebuffer(T.FRAMEBUFFER,ae);let re=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await nx(T,re,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ft),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,At),T.deleteBuffer(Ft),T.deleteSync(re),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,X=0){b.isTexture!==!0&&(oc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let Y=Math.pow(2,-X),Q=Math.floor(b.image.width*Y),At=Math.floor(b.image.height*Y),St=G!==null?G.x:0,xt=G!==null?G.y:0;D.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,X,0,0,St,xt,Q,At),N.unbindTexture()},this.copyTextureToTexture=function(b,G,X=null,Y=null,Q=0){b.isTexture!==!0&&(oc("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],G=arguments[2],Q=arguments[3]||0,X=null);let At,St,xt,vt,Ut,Gt;X!==null?(At=X.max.x-X.min.x,St=X.max.y-X.min.y,xt=X.min.x,vt=X.min.y):(At=b.image.width,St=b.image.height,xt=0,vt=0),Y!==null?(Ut=Y.x,Gt=Y.y):(Ut=0,Gt=0);let Ft=Vt.convert(G.format),ae=Vt.convert(G.type);D.setTexture2D(G,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,G.unpackAlignment);let re=T.getParameter(T.UNPACK_ROW_LENGTH),pe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),tn=T.getParameter(T.UNPACK_SKIP_PIXELS),se=T.getParameter(T.UNPACK_SKIP_ROWS),kt=T.getParameter(T.UNPACK_SKIP_IMAGES),an=b.isCompressedTexture?b.mipmaps[Q]:b.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,an.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,an.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,xt),T.pixelStorei(T.UNPACK_SKIP_ROWS,vt),b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Q,Ut,Gt,At,St,Ft,ae,an.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Q,Ut,Gt,an.width,an.height,Ft,an.data):T.texSubImage2D(T.TEXTURE_2D,Q,Ut,Gt,At,St,Ft,ae,an),T.pixelStorei(T.UNPACK_ROW_LENGTH,re),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,pe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,tn),T.pixelStorei(T.UNPACK_SKIP_ROWS,se),T.pixelStorei(T.UNPACK_SKIP_IMAGES,kt),Q===0&&G.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),N.unbindTexture()},this.copyTextureToTexture3D=function(b,G,X=null,Y=null,Q=0){b.isTexture!==!0&&(oc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],G=arguments[3],Q=arguments[4]||0);let At,St,xt,vt,Ut,Gt,Ft,ae,re,pe=b.isCompressedTexture?b.mipmaps[Q]:b.image;X!==null?(At=X.max.x-X.min.x,St=X.max.y-X.min.y,xt=X.max.z-X.min.z,vt=X.min.x,Ut=X.min.y,Gt=X.min.z):(At=pe.width,St=pe.height,xt=pe.depth,vt=0,Ut=0,Gt=0),Y!==null?(Ft=Y.x,ae=Y.y,re=Y.z):(Ft=0,ae=0,re=0);let tn=Vt.convert(G.format),se=Vt.convert(G.type),kt;if(G.isData3DTexture)D.setTexture3D(G,0),kt=T.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)D.setTexture2DArray(G,0),kt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,G.unpackAlignment);let an=T.getParameter(T.UNPACK_ROW_LENGTH),he=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ci=T.getParameter(T.UNPACK_SKIP_PIXELS),vs=T.getParameter(T.UNPACK_SKIP_ROWS),zn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,pe.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,pe.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,vt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ut),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Gt),b.isDataTexture||b.isData3DTexture?T.texSubImage3D(kt,Q,Ft,ae,re,At,St,xt,tn,se,pe.data):G.isCompressedArrayTexture?T.compressedTexSubImage3D(kt,Q,Ft,ae,re,At,St,xt,tn,pe.data):T.texSubImage3D(kt,Q,Ft,ae,re,At,St,xt,tn,se,pe),T.pixelStorei(T.UNPACK_ROW_LENGTH,an),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,he),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ci),T.pixelStorei(T.UNPACK_SKIP_ROWS,vs),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zn),Q===0&&G.generateMipmaps&&T.generateMipmap(kt),N.unbindTexture()},this.initRenderTarget=function(b){ut.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),N.unbindTexture()},this.resetState=function(){B=0,E=0,y=null,N.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ed?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===Uc?"display-p3":"srgb"}};var Sr=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Kf=class extends Er{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wc=new V,Mc=new V,zm=new Fe,la=new uo,Yl=new us,Qh=new V,km=new V,po=class extends Jn{constructor(t=new Ve,e=new Kf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)wc.fromBufferAttribute(e,i-1),Mc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wc.distanceTo(Mc);t.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(i),Yl.radius+=s,t.ray.intersectsSphere(Yl)===!1)return;zm.copy(i).invert(),la.copy(t.ray).applyMatrix4(zm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let g=h,p=A-1;g<p;g+=c){let m=u.getX(g),M=u.getX(g+1),_=ql(this,t,la,l,m,M);_&&e.push(_)}if(this.isLineLoop){let g=u.getX(A-1),p=u.getX(h),m=ql(this,t,la,l,g,p);m&&e.push(m)}}else{let h=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let g=h,p=A-1;g<p;g+=c){let m=ql(this,t,la,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=ql(this,t,la,l,A-1,h);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ql(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(wc.fromBufferAttribute(o,i),Mc.fromBufferAttribute(o,s),e.distanceSqToSegment(wc,Mc,Qh,km)>n)return;Qh.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Qh);if(!(l<t.near||l>t.far))return{distance:l,point:km.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Zf=class extends Er{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hm=new Fe,jf=new uo,Jl=new us,Kl=new V,hs=class extends Jn{constructor(t=new Ve,e=new Zf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jl.copy(n.boundingSphere),Jl.applyMatrix4(i),Jl.radius+=s,t.ray.intersectsSphere(Jl)===!1)return;Hm.copy(i).invert(),jf.copy(t.ray).applyMatrix4(Hm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let A=d,g=h;A<g;A++){let p=c.getX(A);Kl.fromBufferAttribute(f,p),Qm(Kl,p,l,i,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let A=d,g=h;A<g;A++)Kl.fromBufferAttribute(f,A),Qm(Kl,A,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qm(r,t,e,n,i,s,o){let a=jf.distanceSqToPoint(r);if(a<e){let l=new V;jf.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ec=class extends qn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Mt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,i=[],s=[],o=[],a=new V,l=new Fe;for(let h=0;h<=t;h++){let A=h/t;i[h]=this.getTangentAt(A,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos(hn(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,A))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(hn(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let A=1;A<=t;A++)s[A].applyMatrix4(l.makeRotationAxis(i[A],h*A)),o[A].crossVectors(i[A],s[A])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xa=class extends ai{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$f=class extends xa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Zl=new V,Gh=new Cd,Vh=new Cd,Wh=new Cd,td=class extends ai{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Zl.subVectors(i[0],i[1]).add(i[0]),c=Zl);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Zl.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);g<1e-4&&(g=1),A<1e-4&&(A=g),p<1e-4&&(p=g),Gh.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,A,g,p),Vh.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,A,g,p),Wh.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,A,g,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Vh.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Wh.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Gh.calc(l),Vh.calc(l),Wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gm(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function $E(r,t){let e=1-r;return e*e*t}function t1(r,t){return 2*(1-r)*r*t}function e1(r,t){return r*r*t}function da(r,t,e,n){return $E(r,t)+t1(r,e)+e1(r,n)}function n1(r,t){let e=1-r;return e*e*e*t}function i1(r,t){let e=1-r;return 3*e*e*r*t}function r1(r,t){return 3*(1-r)*r*r*t}function s1(r,t){return r*r*r*t}function pa(r,t,e,n,i){return n1(r,t)+i1(r,e)+r1(r,n)+s1(r,i)}var Sc=class extends ai{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(t,i.x,s.x,o.x,a.x),pa(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ed=class extends ai{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(t,i.x,s.x,o.x,a.x),pa(t,i.y,s.y,o.y,a.y),pa(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends ai{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nd=class extends ai{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends ai{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(da(t,i.x,s.x,o.x),da(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ai{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(da(t,i.x,s.x,o.x),da(t,i.y,s.y,o.y),da(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Gm(a,l.x,c.x,u.x,f.x),Gm(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}},id=Object.freeze({__proto__:null,ArcCurve:$f,CatmullRomCurve3:td,CubicBezierCurve:Sc,CubicBezierCurve3:ed,EllipseCurve:xa,LineCurve:bc,LineCurve3:nd,QuadraticBezierCurve:Cc,QuadraticBezierCurve3:ya,SplineCurve:Tc}),wa=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new id[i.type]().fromJSON(i))}return this}},Bc=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bc(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Cc(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Sc(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i),new Mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Tc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new xa(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Pc=class r extends Ve{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],d=[],h=[],A=0,g=[],p=n/2,m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ge(f,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(h,2));function M(){let x=new V,B=new V,E=0,y=(e-t)/n;for(let P=0;P<=s;P++){let U=[],v=P/s,w=v*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,L=C*l+a,z=Math.sin(L),F=Math.cos(L);B.x=w*z,B.y=-v*n+p,B.z=w*F,f.push(B.x,B.y,B.z),x.set(z,y,F).normalize(),d.push(x.x,x.y,x.z),h.push(C,1-v),U.push(A++)}g.push(U)}for(let P=0;P<i;P++)for(let U=0;U<s;U++){let v=g[U][P],w=g[U+1][P],I=g[U+1][P+1],C=g[U][P+1];t>0&&(u.push(v,w,C),E+=3),e>0&&(u.push(w,I,C),E+=3)}c.addGroup(m,E,0),m+=E}function _(x){let B=A,E=new Mt,y=new V,P=0,U=x===!0?t:e,v=x===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,p*v,0),d.push(0,v,0),h.push(.5,.5),A++;let w=A;for(let I=0;I<=i;I++){let L=I/i*l+a,z=Math.cos(L),F=Math.sin(L);y.x=U*F,y.y=p*v,y.z=U*z,f.push(y.x,y.y,y.z),d.push(0,v,0),E.x=z*.5+.5,E.y=F*.5*v+.5,h.push(E.x,E.y),A++}for(let I=0;I<i;I++){let C=B+I,L=w+I;x===!0?u.push(L,L+1,C):u.push(L+1,L,C),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ma=class extends Bc{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Bc().fromJSON(i))}return this}},o1={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=vg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,h;if(n&&(s=h1(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let A=e;A<i;A+=e)f=r[A],d=r[A+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Ea(s,o,e,a,l,h,0),o}};function vg(r,t,e,n,i){let s,o;if(i===w1(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Vm(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Vm(s,r[s],r[s+1],o);return o&&Oc(o,o.next)&&(ba(o),o=o.next),o}function fs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Oc(e,e.next)||Le(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ea(r,t,e,n,i,s,o){if(!r)return;!o&&s&&m1(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?l1(r,n,i,s):a1(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ba(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=c1(fs(r),t,e),Ea(r,t,e,n,i,s,2)):o===2&&u1(r,t,e,n,i,s):Ea(fs(r),t,e,n,i,s,1);break}}}function a1(r){let t=r.prev,e=r,n=r.next;if(Le(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c,A=n.next;for(;A!==t;){if(A.x>=u&&A.x<=d&&A.y>=f&&A.y<=h&&to(i,a,s,l,o,c,A.x,A.y)&&Le(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function l1(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Le(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,d=o.y,h=a<l?a<c?a:c:l<c?l:c,A=u<f?u<d?u:d:f<d?f:d,g=a>l?a>c?a:c:l>c?l:c,p=u>f?u>d?u:d:f>d?f:d,m=rd(h,A,t,e,n),M=rd(g,p,t,e,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=M;){if(_.x>=h&&_.x<=g&&_.y>=A&&_.y<=p&&_!==i&&_!==o&&to(a,u,l,f,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=h&&x.x<=g&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&to(a,u,l,f,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=h&&_.x<=g&&_.y>=A&&_.y<=p&&_!==i&&_!==o&&to(a,u,l,f,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=h&&x.x<=g&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&to(a,u,l,f,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function c1(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Oc(i,s)&&_g(i,n,n.next,s)&&Sa(i,s)&&Sa(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ba(n),ba(n.next),n=r=s),n=n.next}while(n!==r);return fs(n)}function u1(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_1(o,a)){let l=xg(o,a);o=fs(o,o.next),l=fs(l,l.next),Ea(o,t,e,n,i,s,0),Ea(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function h1(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=vg(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(v1(c));for(i.sort(f1),s=0;s<i.length;s++)e=d1(i[s],e);return e}function f1(r,t){return r.x-t.x}function d1(r,t){let e=p1(r,t);if(!e)return t;let n=xg(e,r);return fs(n,n.next),fs(e,e.next)}function p1(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,f;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&to(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Sa(e,r)&&(f<u||f===u&&(e.x>i.x||e.x===i.x&&A1(i,e)))&&(i=e,u=f)),e=e.next;while(e!==a);return i}function A1(r,t){return Le(r.prev,r,t.prev)<0&&Le(t.next,r,r.next)<0}function m1(r,t,e,n){let i=r;do i.z===0&&(i.z=rd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,g1(i)}function g1(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function rd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function v1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function to(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function _1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!x1(r,t)&&(Sa(r,t)&&Sa(t,r)&&y1(r,t)&&(Le(r.prev,r,t.prev)||Le(r,t.prev,t))||Oc(r,t)&&Le(r.prev,r,r.next)>0&&Le(t.prev,t,t.next)>0)}function Le(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Oc(r,t){return r.x===t.x&&r.y===t.y}function _g(r,t,e,n){let i=$l(Le(r,t,e)),s=$l(Le(r,t,n)),o=$l(Le(e,n,r)),a=$l(Le(e,n,t));return!!(i!==s&&o!==a||i===0&&jl(r,e,t)||s===0&&jl(r,n,t)||o===0&&jl(e,r,n)||a===0&&jl(e,t,n))}function jl(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function $l(r){return r>0?1:r<0?-1:0}function x1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&_g(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Sa(r,t){return Le(r.prev,r,r.next)<0?Le(r,t,r.next)>=0&&Le(r,r.prev,t)>=0:Le(r,t,r.prev)<0||Le(r,r.next,t)<0}function y1(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function xg(r,t){let e=new sd(r.i,r.x,r.y),n=new sd(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Vm(r,t,e,n){let i=new sd(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ba(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function sd(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Aa=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Wm(t),Xm(n,t);let o=t.length;e.forEach(Wm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Xm(n,e[l]);let a=o1.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Wm(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Xm(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Rc=class r extends Ve{constructor(t=new Ma([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ge(i,3)),this.setAttribute("uv",new Ge(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:h-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:M1,_,x=!1,B,E,y,P;m&&(_=m.getSpacedPoints(u),x=!0,d=!1,B=m.computeFrenetFrames(u,!1),E=new V,y=new V,P=new V),d||(p=0,h=0,A=0,g=0);let U=a.extractPoints(c),v=U.shape,w=U.holes;if(!Aa.isClockWise(v)){v=v.reverse();for(let J=0,T=w.length;J<T;J++){let it=w[J];Aa.isClockWise(it)&&(w[J]=it.reverse())}}let C=Aa.triangulateShape(v,w),L=v;for(let J=0,T=w.length;J<T;J++){let it=w[J];v=v.concat(it)}function z(J,T,it){return T||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(T,it)}let F=v.length,H=C.length;function O(J,T,it){let rt,et,N,pt=J.x-T.x,ut=J.y-T.y,D=it.x-J.x,S=it.y-J.y,W=pt*pt+ut*ut,nt=pt*S-ut*D;if(Math.abs(nt)>Number.EPSILON){let at=Math.sqrt(W),j=Math.sqrt(D*D+S*S),Rt=T.x-ut/at,ft=T.y+pt/at,_t=it.x-S/j,Wt=it.y+D/j,ht=((_t-Rt)*S-(Wt-ft)*D)/(pt*S-ut*D);rt=Rt+pt*ht-J.x,et=ft+ut*ht-J.y;let Bt=rt*rt+et*et;if(Bt<=2)return new Mt(rt,et);N=Math.sqrt(Bt/2)}else{let at=!1;pt>Number.EPSILON?D>Number.EPSILON&&(at=!0):pt<-Number.EPSILON?D<-Number.EPSILON&&(at=!0):Math.sign(ut)===Math.sign(S)&&(at=!0),at?(rt=-ut,et=pt,N=Math.sqrt(W)):(rt=pt,et=ut,N=Math.sqrt(W/2))}return new Mt(rt/N,et/N)}let K=[];for(let J=0,T=L.length,it=T-1,rt=J+1;J<T;J++,it++,rt++)it===T&&(it=0),rt===T&&(rt=0),K[J]=O(L[J],L[it],L[rt]);let R=[],$,bt=K.concat();for(let J=0,T=w.length;J<T;J++){let it=w[J];$=[];for(let rt=0,et=it.length,N=et-1,pt=rt+1;rt<et;rt++,N++,pt++)N===et&&(N=0),pt===et&&(pt=0),$[rt]=O(it[rt],it[N],it[pt]);R.push($),bt=bt.concat($)}for(let J=0;J<p;J++){let T=J/p,it=h*Math.cos(T*Math.PI/2),rt=A*Math.sin(T*Math.PI/2)+g;for(let et=0,N=L.length;et<N;et++){let pt=z(L[et],K[et],rt);ot(pt.x,pt.y,-it)}for(let et=0,N=w.length;et<N;et++){let pt=w[et];$=R[et];for(let ut=0,D=pt.length;ut<D;ut++){let S=z(pt[ut],$[ut],rt);ot(S.x,S.y,-it)}}}let Ct=A+g;for(let J=0;J<F;J++){let T=d?z(v[J],bt[J],Ct):v[J];x?(y.copy(B.normals[0]).multiplyScalar(T.x),E.copy(B.binormals[0]).multiplyScalar(T.y),P.copy(_[0]).add(y).add(E),ot(P.x,P.y,P.z)):ot(T.x,T.y,0)}for(let J=1;J<=u;J++)for(let T=0;T<F;T++){let it=d?z(v[T],bt[T],Ct):v[T];x?(y.copy(B.normals[J]).multiplyScalar(it.x),E.copy(B.binormals[J]).multiplyScalar(it.y),P.copy(_[J]).add(y).add(E),ot(P.x,P.y,P.z)):ot(it.x,it.y,f/u*J)}for(let J=p-1;J>=0;J--){let T=J/p,it=h*Math.cos(T*Math.PI/2),rt=A*Math.sin(T*Math.PI/2)+g;for(let et=0,N=L.length;et<N;et++){let pt=z(L[et],K[et],rt);ot(pt.x,pt.y,f+it)}for(let et=0,N=w.length;et<N;et++){let pt=w[et];$=R[et];for(let ut=0,D=pt.length;ut<D;ut++){let S=z(pt[ut],$[ut],rt);x?ot(S.x,S.y+_[u-1].y,_[u-1].x+it):ot(S.x,S.y,f+it)}}}q(),tt();function q(){let J=i.length/3;if(d){let T=0,it=F*T;for(let rt=0;rt<H;rt++){let et=C[rt];Tt(et[2]+it,et[1]+it,et[0]+it)}T=u+p*2,it=F*T;for(let rt=0;rt<H;rt++){let et=C[rt];Tt(et[0]+it,et[1]+it,et[2]+it)}}else{for(let T=0;T<H;T++){let it=C[T];Tt(it[2],it[1],it[0])}for(let T=0;T<H;T++){let it=C[T];Tt(it[0]+F*u,it[1]+F*u,it[2]+F*u)}}n.addGroup(J,i.length/3-J,0)}function tt(){let J=i.length/3,T=0;dt(L,T),T+=L.length;for(let it=0,rt=w.length;it<rt;it++){let et=w[it];dt(et,T),T+=et.length}n.addGroup(J,i.length/3-J,1)}function dt(J,T){let it=J.length;for(;--it>=0;){let rt=it,et=it-1;et<0&&(et=J.length-1);for(let N=0,pt=u+p*2;N<pt;N++){let ut=F*N,D=F*(N+1),S=T+rt+ut,W=T+et+ut,nt=T+et+D,at=T+rt+D;Et(S,W,nt,at)}}}function ot(J,T,it){l.push(J),l.push(T),l.push(it)}function Tt(J,T,it){Nt(J),Nt(T),Nt(it);let rt=i.length/3,et=M.generateTopUV(n,i,rt-3,rt-2,rt-1);lt(et[0]),lt(et[1]),lt(et[2])}function Et(J,T,it,rt){Nt(J),Nt(T),Nt(rt),Nt(T),Nt(it),Nt(rt);let et=i.length/3,N=M.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);lt(N[0]),lt(N[1]),lt(N[3]),lt(N[1]),lt(N[2]),lt(N[3])}function Nt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function lt(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E1(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new id[i.type]().fromJSON(i)),new r(n,t.options)}},M1={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Mt(s,o),new Mt(a,l),new Mt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[i*3],h=t[i*3+1],A=t[i*3+2],g=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-f),new Mt(d,1-A),new Mt(g,1-m)]:[new Mt(a,1-l),new Mt(u,1-f),new Mt(h,1-A),new Mt(p,1-m)]}};function E1(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dc=class r extends Ve{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],f=t,d=(e-t)/i,h=new V,A=new Mt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){let m=s+p/n*o;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),A.x=(h.x/e+1)/2,A.y=(h.y/e+1)/2,u.push(A.x,A.y)}f+=d}for(let g=0;g<i;g++){let p=g*(n+1);for(let m=0;m<n;m++){let M=m+p,_=M,x=M+n+1,B=M+n+2,E=M+1;a.push(_,x,E),a.push(x,B,E)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pi=class r extends Ve{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new V,d=new V,h=[],A=[],g=[],p=[];for(let m=0;m<=n;m++){let M=[],_=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let B=0;B<=e;B++){let E=B/e;f.x=-t*Math.cos(i+E*s)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(i+E*s)*Math.sin(o+_*a),A.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(E+x,1-_),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=u[m][M+1],x=u[m][M],B=u[m+1][M],E=u[m+1][M+1];(m!==0||o>0)&&h.push(_,x,E),(m!==n-1||l<Math.PI)&&h.push(x,B,E)}this.setIndex(h),this.setAttribute("position",new Ge(A,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function tc(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function S1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ao=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},od=class extends Ao{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:XA,endingEnd:XA}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case YA:s=t,a=2*e-n;break;case qA:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case YA:o=t,l=2*n-e;break;case qA:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,A=(n-e)/(i-e),g=A*A,p=g*A,m=-d*p+2*d*g-d*A,M=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*A+1,_=(-1-h)*p+(1.5+h)*g+.5*A,x=h*p-h*g;for(let B=0;B!==a;++B)s[B]=m*o[u+B]+M*o[c+B]+_*o[l+B]+x*o[f+B];return s}},ad=class extends Ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},ld=class extends Ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_i=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tc(e,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tc(t.times,Array),values:tc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ad(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new od(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ac:e=this.InterpolantFactoryMethodDiscrete;break;case Df:e=this.InterpolantFactoryMethodLinear;break;case ph:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ac;case this.InterpolantFactoryMethodLinear:return Df;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&S1(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ph,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let A=0;A!==n;++A){let g=e[f+A];if(g!==e[d+A]||g!==e[h+A]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Df;var ds=class extends _i{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ac;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends _i{};cd.prototype.ValueTypeName="color";var ud=class extends _i{};ud.prototype.ValueTypeName="number";var hd=class extends Ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Mr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ic=class extends _i{InterpolantFactoryMethodLinear(t){return new hd(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends _i{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ac;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends _i{};fd.prototype.ValueTypeName="vector";var dd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],A=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return A}return null}}},b1=new dd,pd=class{constructor(t){this.manager=t!==void 0?t:b1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pd.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ym(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ym();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ym(){return performance.now()}var Td="\\[\\]\\.:\\/",C1=new RegExp("["+Td+"]","g"),Bd="[^"+Td+"]",T1="[^"+Td.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",Bd),P1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),I1=new RegExp("^"+B1+P1+R1+D1+"$"),L1=["material","materials","bones","map"],Ad=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);L1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ad;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _S=new Float32Array(1);var qm=new Fe,Lc=class{constructor(t,e,n=0,i=1/0){this.ray=new uo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qm),this}intersectObject(t,e=!0,n=[]){return md(t,this,n,e),n.sort(Jm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)md(t[i],this,n,e);return n.sort(Jm),n}};function Jm(r,t){return r.distance-t.distance}function md(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)md(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gd);var vo=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm3(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 3; i++) { s += a * snoise(p); p = p * 2.02 + 17.1; a *= 0.5; } return s; }
float fbm5(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * snoise(p); p = p * 2.03 + 31.7; a *= 0.5; } return s; }
float ridged(vec2 p) { float s = 0.0, a = 0.55, prev = 1.0; for (int i = 0; i < 5; i++) { float n = 1.0 - abs(snoise(p)); n *= n; s += n * a * prev; prev = n; p = p * 2.07 + 11.3; a *= 0.5; } return s; }
// ridged with distance level-of-detail: far terrain keeps only the broad octaves (no aliasing spikes)
float ridgedL(vec2 p, float d) { float s = 0.0, a = 0.55, prev = 1.0; for (int i = 0; i < 5; i++) { float w = clamp(d * 4.0 - float(i) + 2.0, 0.0, 1.0); float sn = snoise(p); float n = 1.0 - sqrt(sn * sn + 0.012); n *= n; s += n * a * prev * w; prev = mix(prev, n, w); p = p * 2.07 + 11.3; a *= 0.5; } return s; }
`;var Rd={land:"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JwE7AycB6f8nAQQEJwGyACcBvwInARz8JwF7ASYBiAMmATYAJgFDAiYBUQQmAaD7JgH/ACYBDAMmAbr/JgHHASYB1QMmAYMAJgGQAiYBnQQlAez7JQFLASUBWQMlAQcAJQEUAiUBIQQlAc8AJQHdAiUBOfwlAZgBJQGlAyUBUwAlAWECJAFuBCQBvfskARwBJAEpAyQB1/8kAfIDJAGgACQBrQIkAboEJAEK/CQBaQEkAXYDJAEkACQB0vwjATECIwE+BCMBjvsjAe0AIwH6AiMBtQEjAcMDIwFxACMBfgIjAYsEIwHa+yMBOQEjAUcDIwH1/yIBAgIiAQ8EIgG9ACIBywIiASf8IgGGASIBkwMiAUEAIgFPAiIBXAQiAav7IgEKASIBFwMhAcX/IQHTASEB4AMhAY4AIQGbAiEBqAQhAff7IQFXASEBZAMhARIAIQEfAiEBLAQhAdsAIAHoAiABRPwgAaMBIAGwAyABXwAgAWwCIAF5BCAByPsgAScBIAE0AyAB4/8gAf0DHwGrAB8BuAIfARX8HwF0AR8BgQMfAS8AHwE8Ah8BSgQfAfgAHwEFAx8Bs/8fAcABHwHOAx4BfAAeAYkCHgGWBB4B5fseAUQBHgFSAx4BAAAeAQ0CHgEaBB4ByAAeAdYCHgEy/B4BkQEdAZ4DHQFMAB0BWgIdAWcEHQG2+x0BFQEdASIDHQHQ/x0B3gEdAesDHQGZAB0BpgIdAbQEHQED/BwBYgEcAW8DHAEdABwBy/wcASoCHAE4BBwB5gAcAfMCHAGuARwBvAMcAWoAHAF3AhsBhAQbAdP7GwEyARsBQAMbAe7/GwEIBBsBtgAbAcQCGwEg/BsBfwEbAYwDGwE6ABsBSAIaAVUEGgEDARoBEAMaAb7/GgHMARoB2QMaAYcAGgGUAhoBoQQaAfH7GgFQARoBXQMaAQsAGQEYAhkBJQQZAdQAGQHhAhkBnAEZAaoDGQFYABkBZQIZAXIEGQHB+xkBIAEZAS4DGQHc/xgB9gMYAaQAGAGyAhgBDvwYAW0BGAF6AxgBKAAYAdb8GAE2AhgBQwQYAZL7GAHxABgB/gIXAaz/FwG6ARcBxwMXAXUAFwGCAhcBjwQXAd77FwE+ARcBSwMXAfn/FwEGAhcBEwQXAcIAFgHPAhYBK/wWAYoBFgGXAxYBRgAWAVMCFgFgBBYBr/sWAQ4BFgEbAxYByv8WAdcBFgHkAxYBkgAVAZ8CFQGtBBUB/PsVAWgDFQEWABUBxPwVASMCFQExBBUB3wAVAewCFQGnARUBtQMUAWMAFAFwAhQBfQQUAcz7FAErARQBOQMUAef/FAEBBBQBrwAUAb0CFAEZ/BQBeAETAYUDEwEzABMBQQITAU4EEwH8ABMBCQMTAbf/EwHFARMB0gMTAYAAEwGNAhMBmwQTAer7EwFJARIBVgMSAQQAEgERAhIBHwQSAc0AEgHaAhIBlQESAaMDEgFRABIBXgISAWsEEgG6+xEBGQERAScDEQHV/xEB4gERAe8DEQGdABEBqwIRAQf8EQFmAREBcwMRASEAEQHQ/BEBLwIRATwEEAGL+xAB6gAQAfcCEAGzARABwAMQAW4AEAF7AhABiAQQAdj7EAE3ARABRAMQAfL/DwEMBA8BuwAPAcgCDwEk/A8BgwEPAZEDDwE/AA8BTAIPAVkEDwEHAQ8BFQMPAcP/DwHQAQ4B3QMOAYsADgGZAg4BpgQOAfX7DgFhAw4BDwAOAR0CDgEqBA4B2AAOAeUCDQGhAQ0BrgMNAVwADQFpAg0BdgQNAcX7DQElAQ0BMgMNAeD/DQHtAQ0B+gMNAakADQG2AgwBEvwMAXEBDAF+AwwBLQAMAdv8DAFHBAwBlvsMAfUADAECAwwBsf8MAb4BDAHLAwwBeQAMAYYCCwGUBAsB4/sLAUIBCwFPAwsB/f8LARgECwHGAAsB0wILAS/8CwGOAQsBnAMLAUoACwFXAgoBZAQKARIBCgEgAwoBzv8KAdsBCgHoAwoBlgAKAaQCCgGxBAoBAPwKAWwDCgEaAAkBNQQJAeMACQHwAgkBrAEJAbkDCQFnAAkBdAIJAYIECQHR+wkBMAEJAT0DCQHr/wgBBgQIAbQACAHBAggBHfwIAXwBCAGKAwgBOAAIAUUCCAFSBAgBofsIAQABCAEOAwcBvP8HAckBBwHWAwcBhAAHAZICBwGfBAcB7vsHAU0BBwFaAwcBCAAHASMEBwHRAAcB3gIGAZoBBgGnAwYBVQAGAWICBgFvBAYBv/sGAR4BBgErAwYB2f8GAeYBBgHzAwYBogAFAa8CBQEL/AUBeAMFASYABQHU/AUBMwIFAUAEBQHuAAUB/AIFAar/BQG3AQUBxAMFAXIABAGAAgQBjQQEAdz7BAE7AQQBSAMEAfb/BAERBAQBvwAEAcwCBAEo/AQBiAEEAZUDBAFDAAMBUAIDAV0EAwEMAQMBGQMDAcf/AwHUAQMB4QMDAZAAAwGdAgMBqgQDAfn7AwFlAwIBFAACAS4EAgHcAAIB6QICAZj/AgGlAQIBsgMCAWAAAgFtAgIBewQCAcr7AgEpAQIBNgMBAeT/AQHxAQEB/wMBAa0AAQG6AgEBFvwBAXUBAQGDAwEBMQABAUsEAQH5AAABBwMAAbX/AAHCAQABzwMAAX0AAAGLAgABmAQAAef7AAFGAQABUwMAAQEAAAEcBAABygD/ANcC/wCTAf8AoAP/AE4A/wBbAv8AaQT/ABcB/wAkA/8A0v//AN8B/wDtA/8AmwD+AKgC/gAE/P4AcQP+AB8A/gAsAv4AOQT+AOcA/gD1Av4Ao//+ALAB/gC9A/0AawD9AHkC/QCGBP0A1fv9ADQB/QBBA/0A7//9AP0B/QAKBP0AuAD9AMUC/QAi/P0AgQH9AI4D/AA8APwAVgT8AKb7/AAFAfwAEgP8AMD//ADNAfwA2gP8AIkA/ACjBPwA8vv8AFEB+wBfA/sADQD7ACcE+wDVAPsA4wL7AJH/+wCeAfsAqwP7AFkA+wB0BPsAIgH6AC8D+gDd//oA6wH6APgD+gCmAPoAswL6AMAE+gAP/PoAfAP6ACoA+gBEBPoA8wD5AAAD+QCu//kAuwH5AMgD+QB3APkAkQT5AOD7+QA/AfkATAP5APv/+QAVBPkAwwD4ANAC+AAt/PgAjAH4AJkD+ABHAPgA9fz4AGIE+AAQAfgAHQP4AMv/+ADYAfgA5gP3AJQA9wChAvcA/fv3AFwB9wBqA/cAGAD3ACUC9wAyBPcA4AD3AO4C9wCc//cAqQH3ALYD9gBkAPYAfwT2AM779gAtAfYAOgP2AOj/9gD2AfYAAwT2ALEA9gC+AvYAG/z2AHoB9gCHA/UANQD1AFAE9QD+APUACwP1ALn/9QDGAfUA1AP1AIIA9QCcBPUA6/v1AEoB9ABYA/QABgD0ACAE9ADOAPQA3AL0AIr/9ACXAfQApAP0AFIA9ABtBPQAGwHzACgD8wDW//MA5AHzAPED8wCfAPMArALzALkE8wAJ/PMAdQPzACMA8wAwAvMAPQTzAOwA8gD5AvIAp//yALQB8gDBA/IAcADyAIoE8gDZ+/IAOAHyAEYD8gD0//IAAQLyAA4E8gC8APEAygLxACb88QCFAfEAkgPxAEAA8QBbBPEAqvvxAAkB8QAWA/EAxP/xANIB8QDfA/EAjQDwAPb78ABWAfAAYwPwABEA8AAeAvAAKwTwANoA8ADnAvAAlf/wAKIB8ACvA+8AXgDvAHgE7wAmAe8AMwPvAOL/7wDvAe8A/APvAKoA7wC3Au8AFPzvAIAD7gAuAO4AOwLuAEkE7gD3AO4ABAPuALL/7gC/Ae4AzQPuAHsA7gCVBO4A5PvuAEMB7gBRA+0A///tAAwC7QAZBO0AxwDtANUC7QCQAe0AnQPtAEsA7QBmBO0AtfvtABQB7QAhA+wAz//sAN0B7ADqA+wAmADsALME7AAC/OwAYQHsAG4D7AAcAOwAKQLsADcE7ADlAOwA8gLrAKD/6wCtAesAuwPrAGkA6wCDBOsAMQHrAD8D6wDt/+sA+gHrAAcE6wC1AOoAwwLqAB/86gCLA+oAOQDqAEcC6gBUBOoAAgHqAA8D6gC9/+oAywHqANgD6gCGAOkA8PvpAE8B6QBcA+kACgDpABcC6QAkBOkA0wDpAOAC6QCO/+kAmwHpAKkD6QBXAOgAcQToAB8B6AAtA+gA2//oAOgB6AD1A+gAowDoAA386AB5A+gAJwDnADUC5wBCBOcA8ADnAP0C5wCr/+cAuQHnAMYD5wB0AOcA3fvnAD0B5wBKA+cA+P/mAAUC5gASBOYAwQDmAM4C5gAq/OYAiQHmAJYD5gBFAOYAXwTmAA0B5gAaA+YAyf/lANYB5QDjA+UAkQDlAPv75QBaAeUAZwPlABUA5QDD/OUAIgLlADAE5QDeAOUA6wLlAJn/5ACmAeQAtAPkAGIA5AB8BOQAKgHkADgD5ADm/+QA8wHkAAAE5ACuAOQAvALjABj84wCEA+MAMgDjAOH84wBAAuMATQTjAPsA4wAIA+MAtv/jAMQB4wDRA+MAfwDiAOn74gBIAeIAVQPiAAMA4gAQAuIAHgTiAMwA4gDZAuIAh//iAJQB4gCiA+IAUADhAGoE4QAYAeEAJgPhANT/4QDhAeEA7gPhAJwA4QC3BOEABvzhAGUB4QByA+EAIADhAM/84QAuAuAAOwTgAOkA4AD2AuAApP/gALIB4AC/A+AAbQDgADYB4ABDA+AA8f/gAP4B3wALBN8AugDfAMcC3wAj/N8APgDfAOz83wBLAt8AWATfAAYB3wAUA98Awv/fAM8B3gDcA94AigDeAPT73gBTAd4AYAPeAA4A3gC8/N4AHALeACkE3gDXAN4A5ALeAJL/3gCgAd0ArQPdAFsA3QAkAd0AMQPdAN//3QDsAd0A+QPdAKgA3QC1At0AEfzdAHAB3AB9A9wALADcADkC3ABGBNwA9ADcAAED3ACw/9wAvQHcAMoD3AB4ANwA4vvcAEEB2wBOA9sA/P/bAAkC2wAXBNsAxQDbANIC2wCA/9sALvzbAI0B2wCbA9sASQDbAPf82wBjBNsAEQHaAB8D2gDN/9oA2gHaAOcD2gCVANoA//vaAF4B2gBrA9oAGQDaACcC2gA0BNoA4gDZAO8C2QCd/9kAqwHZALgD2QBmANkALwHZADwD2QDq/9kA9wHZAAUE2QCzANgAwALYABz82AA3ANgARALYAFEE2AD/ANgADQPYALv/2ADIAdgA1QPYAIMA1wDt+9cATAHXAFkD1wAHANcAFQLXACIE1wDQANcA3QLXAIv/1wCZAdcApgPXAFQA1gAdAdYAKgPWANj/1gDlAdYA8gPWAKEA1gAK/NYAaQHWACUA1QAyAtUA7QDVAPsC1QCp/9UAtgHVAMMD1QBxANUAOgHVAEcD1QD1/9QAAwLUABAE1AC+ANQAywLUAHn/1AAn/NQAQgDUAPD81AALAdQAGAPUAMb/0wDTAdMA4APTAI8A0wD4+9MAVwHTAGQD0wATANMAIALTAC0E0wDbANMA6ALTAJf/0gCkAdIAsQPSAF8A0gAoAdIANQPSAOP/0gCR/NIA8AHSAP4D0gCsANIAZ//SABX80QAwANEAPQLRAEoE0QD4ANEABgPRALT/0QDBAdEAzgPRAHwA0QDm+9EARQHQAFID0AAAANAADgLQABsE0ADJANAAhP/QADP80ACSAdAAnwPQAE0A0AD7/NAAFgHPACMDzwDR/88Af/zPAN4BzwDsA88AmgDPAAP8zwBiAc8AHgDPACsCzwDmAM4A9ALOAKL/zgCvAc4AvAPOAGoAzgAzAc4AQAPOAO7/zgD8Ac4ACQTOALcAzQBy/80AIfzNADsAzQBIAs0ABAHNABEDzQC//80AzAHNANkDzQCIAMwA8fvMAFABzABeA8wADADMABkCzAAmBMwA1ADMAOICzACQ/8wAnQHMAKoDzABYAMsABv3LACEBywAuA8sA3P/LAIr8ywDqAcsA9wPLAKUAywBg/8sADvzLAG4BywApAMoANgLKAPIAygD/AsoArf/KALoBygDHA8oAdgDKAD4BygBLA8oA+v/JAAcCyQAUBMkAwgDJAH7/yQAs/MkARgDJAA8ByQAcA8kAyv/JAHj8yQDXAcgA5QPIAJMAyAD8+8gAWwHIABcAyAAkAsgA3wDIAO0CyACb/8gAqAHHALUDxwBjAMcAEv3HACwBxwA5A8cA5//HAPUBxwACBMcAsADHAGv/xwAa/MYANADGAE8ExgD9AMYACgPGALj/xgDFAcYA0wPGAIEAxgAv/cYA6vvGAEkBxQBXA8UABQDFABICxQAfBMUAzQDFANsCxQCJ/8UAN/zFAFEAxQAaAcQAJwPEANX/xACE/MQA4wHEAPADxACeAMQACPzEAGcBxAAiAMQALwLEAOsAwwD4AsMApv/DALMBwwDAA8MAbwDDADcBwwBFA8MA8//DAAACwwANBMMAuwDCAHf/wgAl/MIAPwDCAAgBwgAVA8IAw//CANEBwgDeA8IAjADCADr9wQD1+8EAVQHBABAAwQAdAsEA2QDBAOYCwQCU/8EAoQHBAK4DwQBdAMAAJQHAADIDwADh/8AAj/zAAO4BwAD7A8AAqQDAAGX/wAAT/MAAcgHAAC0AwAA6Ar8ASAS/APYAvwADA78Asf+/AL4BvwDMA78AegC/AEIBvwD+/78ACwK+ABgEvgDGAL4Agv++ADD8vgBKAL4AEwG+ACADvgDO/74Affy+ANwBvgDpA70AlwC9AEX9vQAB/L0AYAG9ABsAvQAoAr0A5AC9APECvQCf/70ArAG9ALoDvABoALwAMAG8AD4DvADs/7wA+QG8AAYEvAC0ALwAcP+8AB78uwA4ALsAAQG7AA4DuwC8/7sAa/y7AMoBuwDXA7sAhQC7ADP9uwBOAbsACQC6ABYCugAjBLoA0gC6AN8CugCN/7oAO/y6AFYAugAeAboALAO6ANr/uQCI/LkA5wG5APQDuQCiALkAUP25AAz8uQBrAbkAJgC5ADQCuQBBBLkA7wC5APwCuQCq/7gAuAG4AMUDuABzALgAIf24ADwBuAD3/7gABAK4ABEEuADAALgAbv24AHv/uAAp/LcARAC3APL8twAMAbcAGQO3AMj/twB2/LcA1QG3AOIDtwCQALcAPv23APr7twBZAbYAFAC2ACECtgDdALYA6gK2AJj/tgBG/LYApQG2ALMDtgBhALYAKQG1ADcDtQDl/7UA8gG1AP8DtQCtALUAaf+1ABf8tQB2AbUAMQC1APoAtAAHA7QAtf+0AGT8tADDAbQA0AO0AH4AtABHAbQAAgC0AA8CtAAdBLQAywCzAIb/swA0/LMATwCzAP38swAXAbMAJQOzANP/swCB/LMA4AGzAO0DswCbALIAtgSyAGQBsgAfALIA6ACyAPUCsgCj/7IAUvyyALEBsgC+A7IAbACxADUBsQDw/7EA/QGxAAoEsQC5ALEAdP+xACL8sQCBAbEAPQCwAAUBsAATA7AAwf+wAG/8sADOAbAA2wOwAIkAsABSAbAADQCwABsCsAAoBK8A1gCvAOMCrwCR/68AP/yvAFoArwAjAa8AMAOvAN7/rwCM/K8A6wGvAPgDrgCnAK4AYv+uAMEErgAQ/K4AbwGuACsArgDzAK4AAAOuAK//rgBd/K4AvAGuAMkDrgB3AK0AQAGtAPv/rQAIAq0AFgStAMQArQB//60ALfytAEgArAAQAawAHgOsAMz/rAB6/KwA2QGsAOYDrACUAKwAXQGsABgAqwAmAqsA4QCrAO4CqwCc/6sAS/yrAKoBqwC3A6sAZQCrAC4BqwDp/6sA9gGqAAQEqgCyAKoAbf+qABv8qgB6AaoANgCqAP4AqgAMA6oAuv+qAGj8qgDHAakA1AOpAIIAqQBLAakABgCpABQCqQAhBKkAzwCpAIr/qQA5/KgAUwCoABwBqAApA6gA1/+oAIX8qADkAagA8QOoAKAAqAC6BKgAaAGnACQApwDsAKcA+gKnAKj/pwBW/KcAtQGnAMIDpwBwAKcAOQGmAPT/pgACAqYADwSmAL0ApgB4/6YAJvymAIYBpgBBAKYACgGmABcDpgDF/6UAc/ylANIBpQDfA6UAjgClAFYBpQASAKUALASlANoApQDnAqUAlv+kAET8pACwA6QAXgCkACcBpADi/6QA7wGkAP0DpACrAKQAZv+kAMUEpABzAaMALwCjAPcAowAFA6MAs/+jAGH8owDAAaMAewCjAEQBogD//6IAGgSiAMgAogCD/6IAMvyiAEwAogAVAaEAIgOhAND/oQB+/KEA3QGhAOsDoQCZAKEAswShAGEBoQAdAKEANwShAOUAoQDzAqAAof+gAK4BoAC7A6AAaQCgADIBoADt/6AA+wGgAAgEoAC2AJ8Acf+fAH8BnwA6AJ8AAwGfABADnwC+/58AbPyfAMsBnwDYA58AhwCeAE8BngALAJ4AJQSeANMAngCP/54APfyeAFcAnQAgAZ0A2/+dAIn8nQDpAZ0A9gOdAKQAnQBf/50AvgSdAG0BnQAoAJ0A8QCcAP4CnACs/5wAuQGcAHUAnAA9AZwA+f+cAKf8nAAGApwAEwScAMEAmwB9/5sAigGbAEUAmwAOAZsAGwObAMn/mwB3/JsA1gGbAOQDmwCSAJoAWgGaABYAmgAwBJoA3gCaAOwCmgCa/5oAYgCZACsBmQDm/5kAlfyZAPQBmQABBJkArwCZAGr/mQB4AZkAMwCYAPwAmAAJA5gAt/+YAGX8mADEAZgA0gOYAIAAmABIAZgABACYALL8mAAeBJcAzACXAIj/lwBQAJcAGQGXANT/lwCD/JcA4gGXAO8DlwCdAJYAWP+WALcElgBmAZYAIQCWADsElgDqAJYA9wKWAKX/lgCyAZYAbgCVADYBlQDy/5UAoPyVAAwElQC6AJUAdv+VAIMBlQA+AJQABwGUABQDlADC/5QAcPyUANABlADdA5QAiwCUAFQBlAAPAJQAvfyTACkEkwDYAJMAk/+TAFwAkwAkAZMA4P+TAI78kwDtAZMA+gOSAKgAkgBk/5IAcQGSACwAkgD1AJIAAgOSALD/kgC9AZEAeQCRAEEBkQD9/5EAq/yRABcEkQDFAJEAgf+RAI4BkQBJAJAAEgGQAB8DkADN/5AAfPyQANsBkADoA5AAlgCQAF8BkAAaAI8ANQSPAOMAjwDwAo8Anv+PAGcAjwAvAY8A6/+PAJn8jgAFBI4AswCOAG//jgB8AY4ANwCOAAABjgANA44Au/+OAMkBjQDWA40AhACNAE0BjQAIAI0AtvyNACIEjQDRAI0AjP+NAJkBjABVAIwAHQGMANn/jACH/IwA5gGMAPMDjAChAIwAXf+MALwEjABqAYwAJQCLAEAEiwDuAIsA+wKLAKn/iwC3AYsAcgCLADsBiwD2/4sApPyKABAEigC/AIoAev+KAIcBigBDAIoACwGKABgDigDH/4oA1AGJAOEDiQCPAIkAWAGJABMAiQAuBIkA3ACJAJf/iABgAIgAKAGIAOT/iACS/IgA/gOIAKwAiABo/4gAxwSIAHUBhwAwAIcA+QCHAAYDhwC0/4cAwgGHAH0AhwBGAYcAAQCGAK/8hgAcBIYAygCGAIX/hgCSAYYATgCGABYBhgDS/4UAmgCFALUEhQBjAYUAHgCFADkEhQDnAIUA9AKFAKL/hABrAIQANAGEAO//hACd/IQACQSEALgAhABz/4QA0gSEAIABgwA8AIMABAGDABEDgwDA/4MA2gODAIgAgwBRAYIADACCALr8ggAnBIIA1QCCAJD/ggCeAYIAWQCCACIBggDd/4EA9wOBAKYAgQBh/4EAbgGBACoAgQBEBIEA8gCBAP8CgQCu/4EAuwGAAHYAgAA/AYAA+v+AAKj8gAAVBIAAwwCAAH7/gACLAX8ARwB/AA8BfwAdA38Ay/9/AOUDfwCTAH8AXAF+ABcAfgAyBH4A4AB+AJv/fgCpAX4AZAB+AC0BfgDo/30AAwR9ALEAfQBs/30AeQF9ADUAfQD9AH0ACwN9ALn/fACBAHwASgF8AAUAfAC0/HwAIAR8AM4AfACJ/3wAlwF7AFIAewAbAXsA1v97AJ8AewBa/3sAZwF6ACMAegA9BHoA6wB6APgCegCn/3oAbwB6ADgBeQDz/3kAofx5AA4EeQC8AHkAd/95AIUBeQBAAHkACQF5ABYDeQDE/3gA3gN4AI0AeABVAXgAEQB4ACsEeADZAHgAlf94AKIBdwBdAHcAJgF3AOH/dwCqAHcAZf93AHIBdgAuAHYA9gB2AAQDdgCy/3YAegB2AEMBdQD+/3UArfx1ABkEdQDHAHUAgv91AOIEdQCQAXUASwB1ABQBdQDP/3QAmAB0AEb9dABgAXQAHAB0ADYEdADkAHQAoP9zAK0BcwBoAHMAMQFzAOz/cwD6AXMABwRzALUAcwBw/3MAfgFyADkAcgACAXIADwNyAL3/cgCGAHIATgFxAAoAcQC4/HEAJARxANIAcQCO/3EAmwFxAFYAcQAfAXEA2v9wAOgBcACjAHAAUf1wAGwBcAAnAHAA8ABwAP0CcACr/28AdABvACL9bwA8AW8A+P9vABIEbwDAAG8AfP9vAIkBbgBEAG4ADQFuABoDbgDI/24A4wNuAJEAbgA//W4AqwRuAFkBbQAVAG0ALwRtAN0AbQCZ/20ApgFtAGEAbQAqAW0A5f9sAPMBbACuAGwAyQRsAHcBbAAyAGwA+wBsAAgDbAC2/2sAfwBrAC39awBHAWsAAwBrALH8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",ma:"XwHf/1wBzf9aAev/WAHY/1UBxv9TAeT/UAHS/04B7/9NAb//SwHd/0oBrf9IAcv/RgHo/0UBuf9EAdb/QgGm/0EBxP8/AeH/PgGy/zwBz/87AaD/OQG9/zcB2v82Aav/NQHI/zIBtv8vAaT/LQHB/yoBr/8oAZ3/IwGo/yABlv8cAaH/GQGP/xUBmv8SAYj/EAGl/w4Bk/8LAYH/CQGe/wYBjP8EAXr//wCF//0Ac//4AH//9gBs//EAeP/vAGb/7QCD/+oAcf/oAF//5gB8/+QAav/fAHX/3QBj/9gAbv/WAFz/"};var _o={lat:34.02,lon:-6.84},Ra=Math.PI/180;function Pa(r,t,e=1){let n=r*Ra,i=t*Ra;return new V(Math.cos(n)*Math.cos(i)*e,Math.sin(n)*e,-Math.cos(n)*Math.sin(i)*e)}function yg(r){let t=atob(r),e=new ArrayBuffer(t.length),n=new Uint8Array(e);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new Int16Array(e)}var U1=r=>Math.atan2(Math.sin(r),Math.cos(r));function wg(r,{lowPower:t=!1}={}){let e=new Sr,n=new Ze(32,1,.1,100);n.position.set(0,0,3.4);let i=new Rn,s=new Rn;i.add(s),e.add(i);let o={value:0},a={value:0},l={value:r.getPixelRatio()},c=new _e(new Pi(1,96,64),new Ae({uniforms:{uAlpha:o},transparent:!0,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){
        float f = 1.0 - max(dot(vN, vV), 0.0);
        float light = clamp(dot(vN, normalize(vec3(-0.6, 0.5, 0.8))) * 0.5 + 0.5, 0.0, 1.0);
        vec3 c = mix(vec3(0.016, 0.03, 0.07), vec3(0.05, 0.1, 0.2), light);
        c += vec3(0.95, 0.66, 0.38) * pow(f, 3.2) * 0.55 + vec3(0.3, 0.5, 1.0) * pow(f, 6.0) * 0.4;
        gl_FragColor = vec4(c, uAlpha);
      }`}));s.add(c);let u=new _e(new Pi(1.18,64,32),new Ae({uniforms:{uAlpha:o},transparent:!0,side:on,blending:oi,depthWrite:!1,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){ float i = pow(max(0.0, 0.62 + dot(vN, vV)), 3.0); gl_FragColor = vec4(mix(vec3(0.35,0.55,1.0), vec3(0.98,0.7,0.42), 0.35) * i * 1.4, i * uAlpha); }`}));i.add(u);{let C=yg(Rd.land),L=yg(Rd.ma),z=C.length/2+L.length/2,F=new Float32Array(z*3),H=new Float32Array(z),O=0,K=($,bt)=>{for(let Ct=0;Ct<$.length;Ct+=2){let q=Pa($[Ct]/10,$[Ct+1]/10,1.004);F.set([q.x,q.y,q.z],O*3),H[O++]=bt}};K(C,0),K(L,1);let R=new Ve;R.setAttribute("position",new Se(F,3)),R.setAttribute("kind",new Se(H,1)),s.add(new hs(R,new Ae({uniforms:{uAlpha:o,uPR:l,uTime:a},transparent:!0,depthWrite:!1,vertexShader:`attribute float kind; uniform float uPR, uTime; varying float vK; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 2.2, 0.0, 1.0); vK = kind;
          gl_PointSize = (kind > 0.5 ? 3.6 + sin(uTime * 2.0) * 0.4 : 2.1) * uPR * (3.4 / -mv.z); }`,fragmentShader:`uniform float uAlpha; varying float vK; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float a = 1.0 - smoothstep(0.3, 0.5, d);
          vec3 c = vK > 0.5 ? vec3(1.0, 0.72, 0.38) : vec3(0.86, 0.84, 0.8);
          gl_FragColor = vec4(c, a * uAlpha * vF * (vK > 0.5 ? 1.0 : 0.55)); }`})))}let f=C=>new Ae({uniforms:{uAlpha:o,uTime:a,uActive:{value:0},uPhase:{value:Math.random()},uColor:{value:new Zt(C)}},transparent:!0,depthWrite:!1,blending:oi,vertexShader:"attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uAlpha, uTime, uActive, uPhase; uniform vec3 uColor; varying float vT;
      void main(){ float head = fract(uTime * (0.22 + uActive * 0.18) + uPhase);
        float d = head - vT; float tail = d >= 0.0 ? exp(-d * 9.0) : 0.0;
        float a = 0.12 + uActive * 0.35 + tail * (0.9 + uActive);
        gl_FragColor = vec4(uColor * (1.0 + uActive * 0.4), a * uAlpha * smoothstep(0.0, 0.04, vT)); }`}),d=new Rn;s.add(d);let h=[],A=[];function g(C){h=C,d.clear(),A=[];let L=Pa(_o.lat,_o.lon,1);C.forEach(K=>{let R=Pa(K.lat,K.lon,1),$=L.angleTo(R);if($>.02){let Ct=new Float32Array(240),q=new Float32Array(80);for(let ot=0;ot<80;ot++){let Tt=ot/79,Et=new V().copy(L).lerp(R,Tt).normalize(),Nt=Math.sin($),lt=Math.sin((1-Tt)*$)/Nt,J=Math.sin(Tt*$)/Nt;Et.copy(L).multiplyScalar(lt).add(R.clone().multiplyScalar(J)),Et.multiplyScalar(1.006+Math.sin(Math.PI*Tt)*(.04+$*.085)),Ct.set([Et.x,Et.y,Et.z],ot*3),q[ot]=Tt}let tt=new Ve;tt.setAttribute("position",new Se(Ct,3)),tt.setAttribute("t",new Se(q,1));let dt=new po(tt,f(K.ma?"#ffbe7a":"#f3dcc0"));dt.userData.id=K.id,d.add(dt),A.push(dt)}});let z=C.concat([{id:"rabat",lat:_o.lat,lon:_o.lon,home:!0}]),F=new Float32Array(z.length*3),H=new Float32Array(z.length);z.forEach((K,R)=>{let $=Pa(K.lat,K.lon,1.012);F.set([$.x,$.y,$.z],R*3),H[R]=K.home?1:0});let O=new Ve;O.setAttribute("position",new Se(F,3)),O.setAttribute("home",new Se(H,1)),d.add(new hs(O,new Ae({uniforms:{uAlpha:o,uPR:l,uTime:a},transparent:!0,depthWrite:!1,blending:oi,vertexShader:`attribute float home; uniform float uPR, uTime; varying float vH; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; vH = home;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 3.0, 0.0, 1.0);
          gl_PointSize = (home > 0.5 ? 26.0 : 16.0) * uPR * (3.4 / -mv.z); }`,fragmentShader:`uniform float uAlpha, uTime; varying float vH; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float core = 1.0 - smoothstep(0.12, 0.26, d);
          float ring = fract(uTime * 0.6 + vH * 0.5); float r = (1.0 - smoothstep(0.0, 0.08, abs(d - ring))) * (1.0 - ring);
          vec3 c = vH > 0.5 ? vec3(1.0, 0.6, 0.32) : vec3(1.0, 0.86, 0.66);
          gl_FragColor = vec4(c, (core + r * 0.9) * uAlpha * vF); }`})))}let p={x:.35,y:-Math.PI/2+6.84*Ra,vx:0,vy:0},m=null,M=!1,_=null,x=!1;s.rotation.order="XYZ";function B(C,L){m={x:C*Ra*.85,y:-Math.PI/2-L*Ra}}function E(C){let L=0,z=0;C.addEventListener("pointerdown",H=>{H.target.closest("button, a, input")||(M=!0,m=null,L=H.clientX,z=H.clientY,C.setPointerCapture(H.pointerId),C.classList.add("grabbing"))}),C.addEventListener("pointermove",H=>{if(!M)return;let O=H.clientX-L,K=H.clientY-z;L=H.clientX,z=H.clientY,p.vy=O*.005,p.vx=K*.004,p.y+=p.vy,p.x=Math.max(-.9,Math.min(.9,p.x+p.vx))});let F=()=>{M=!1,C.classList.remove("grabbing")};C.addEventListener("pointerup",F),C.addEventListener("pointercancel",F)}let y=new V,P=new V;function U(C,L){y.copy(Pa(C,L,1.02)).applyMatrix4(s.matrixWorld);let z=y.clone().sub(i.position).normalize();P.copy(n.position).sub(y).normalize();let F=z.dot(P);return y.project(n),{x:(y.x*.5+.5)*v,y:(-y.y*.5+.5)*w,facing:F}}let v=1,w=1,I=3.4;return{setDestinations:g,focusOn:B,attach:E,project:U,setActive(C){_=C,A.forEach(L=>{L.material.uniforms.uActive.value=L.userData.id===C?1:0})},resize(C,L){v=C,w=L,x=C<900,n.aspect=C/L,n.fov=x?44:32,n.updateProjectionMatrix(),l.value=r.getPixelRatio()},render(C,L,z,F,H,O,K=0){o.value=x&&O>.5?z*(1-O*.55):z,a.value=L,O>.5&&!M&&B(_o.lat,_o.lon),m?(p.y+=U1(m.y-p.y)*(1-Math.exp(-C*2.6)),p.x+=(m.x-p.x)*(1-Math.exp(-C*2.6))):M||(p.y+=C*.045+p.vy,p.vy*=.94,p.vx*=.9),s.rotation.set(p.x,p.y,0),i.position.x=x?0:F,i.position.y=x&&O>.5?-1.9:K,I+=((x?H+.9:H)-I)*(1-Math.exp(-C*3)),n.position.z=I,u.scale.setScalar(1),r.render(e,n)},get activeId(){return _}}}var Dd=r=>new Zt(r),xo=[{y:46,pitch:-3,zenith:"#1a2650",horizon:"#f39a58",sun:"#ffc489",sunElev:2.5,sunAz:8,glow:1,fog:16e-5,dunes:1,mount:0,cloud:0,stars:0,space:0,speed:26},{y:150,pitch:-6,zenith:"#1d2c5a",horizon:"#ef9d62",sun:"#ffc995",sunElev:4,sunAz:18,glow:1,fog:15e-5,dunes:1,mount:0,cloud:0,stars:0,space:0,speed:34},{y:420,pitch:-9,zenith:"#203568",horizon:"#e3a273",sun:"#ffd2a6",sunElev:7,sunAz:24,glow:.9,fog:12e-5,dunes:1,mount:.12,cloud:0,stars:0,space:0,speed:48},{y:1320,pitch:-15,zenith:"#1b3a72",horizon:"#b9b2b0",sun:"#ffe9cf",sunElev:11,sunAz:20,glow:.7,fog:9e-5,dunes:0,mount:1,cloud:0,stars:0,space:0,speed:60},{y:2500,pitch:-7,zenith:"#08214f",horizon:"#7f95b9",sun:"#ffe1b8",sunElev:8,sunAz:16,glow:.75,fog:5e-5,dunes:0,mount:1,cloud:1,stars:0,space:0,speed:80},{y:3300,pitch:2,zenith:"#060b26",horizon:"#b8583a",sun:"#ff9e66",sunElev:-1.5,sunAz:14,glow:1.1,fog:5e-5,dunes:0,mount:1,cloud:1,stars:.85,space:0,speed:70},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,stars:1,space:1,speed:40},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,stars:1,space:1,speed:40},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,stars:1,space:1,speed:40}].map(r=>({...r,zenith:Dd(r.zenith),horizon:Dd(r.horizon),sun:Dd(r.sun)})),Mg=[...Array(6).fill({a:0,x:0,y:-.3,z:6.5,focus:0}),{a:1,x:0,y:-.3,z:4.7,focus:0},{a:1,x:0,y:-.3,z:4.7,focus:0},{a:1,x:1.25,y:-.95,z:5.2,focus:1}],N1=r=>r*r*(3-2*r);function Eg(r,{lowPower:t=!1,reducedMotion:e=!1}={}){let n=new fo({canvas:r,antialias:!t,powerPreference:"high-performance",alpha:!1}),i=t?1.25:1.75;n.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),n.outputColorSpace=Nn,n.toneMapping=Ca,n.toneMappingExposure=1.05,n.autoClear=!1;let s=new Sr,o=new Ze(52,1,1,4e4);o.position.set(0,46,0);let a={uTime:{value:0},uOffset:{value:new Mt(0,0)},uSunDir:{value:new V(0,.05,-1).normalize()},uZenith:{value:xo[0].zenith.clone()},uHorizon:{value:xo[0].horizon.clone()},uSunColor:{value:xo[0].sun.clone()},uGlow:{value:1},uFog:{value:16e-5},uDunes:{value:1},uMount:{value:0},uCloud:{value:0},uStars:{value:0},uSpace:{value:0}},l=new _e(new Pi(3e4,48,24),new Ae({side:on,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
        uniform vec3 uZenith, uHorizon, uSunColor, uSunDir; uniform float uGlow;
        varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.42));
          col = mix(col, uHorizon * 0.82, smoothstep(0.0, 0.25, -h));
          float s = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * (pow(s, 1400.0) * 6.0 + pow(s, 16.0) * 0.32 * uGlow + pow(s, 3.0) * 0.14 * uGlow);
          col += uSunColor * 0.16 * uGlow * exp(-abs(h) * 14.0) * (0.5 + 0.5 * s);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));l.renderOrder=-10,s.add(l);let c=t?260:420,u=14e3,f=new vi(2,2,c,c);f.rotateX(-Math.PI/2);{let O=f.attributes.position;for(let K=0;K<O.count;K++){let R=O.getX(K),$=O.getZ(K);O.setX(K,Math.sign(R)*R*R*u),O.setZ(K,Math.sign($)*$*$*u)}f.computeBoundingSphere(),f.boundingSphere.radius=u*2}let d=new _e(f,new Ae({uniforms:a,vertexShader:`
      ${vo}
      uniform vec2 uOffset; uniform float uDunes, uMount;
      varying vec3 vWorld; varying vec3 vN; varying float vH; varying float vM;
      float dunes(vec2 p){
        vec2 q = p * 0.0024;
        float w = fbm3(q * 1.2) * 2.4;
        float r = 1.0 - abs(sin(q.x * 8.0 + q.y * 2.6 + w));
        r = r * r * (3.0 - 2.0 * r);
        float big = fbm3(q * 0.33) * 0.5 + 0.5;
        return (r * 30.0 + fbm3(q * 3.3) * 7.0) * (0.45 + big);
      }
      float mweight(vec2 local){ return max(1.0 - smoothstep(-7000.0, -2600.0, local.y), uMount); }
      float height(vec2 local){
        vec2 p = local + uOffset;
        float m = mweight(local);
        float h = dunes(p) * uDunes * (1.0 - m * 0.85);
        if (m > 0.001) {
          // far range (seen from the dunes): broad and soft; full Atlas detail only once we are among the peaks
          float lod = 1.0 - smoothstep(900.0, 4200.0, length(vec3(local.x, cameraPosition.y, local.y)));
          float t = smoothstep(0.05, 0.95, uMount), mh = 0.0;
          if (t < 0.999) mh += (1.0 - t) * pow(ridgedL(p * 0.00026, 0.0), 1.5) * 1050.0;
          if (t > 0.001) mh += t * pow(ridgedL(p * 0.00034, lod), 1.35) * 1150.0;
          h += mh * m - 60.0 * m;
        }
        return h;
      }
      void main(){
        vec2 local = position.xz;
        float e = 2.5 + length(local) * 0.006;
        float h = height(local);
        float hx = height(local + vec2(e, 0.0));
        float hz = height(local + vec2(0.0, e));
        vN = normalize(vec3(h - hx, e, h - hz));
        vH = h; vM = mweight(local);
        vec4 wp = modelMatrix * vec4(local.x, h, local.y, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${vo}
      uniform vec3 uSunDir, uSunColor, uZenith, uHorizon; uniform float uFog, uGlow; uniform vec2 uOffset;
      varying vec3 vWorld; varying vec3 vN; varying float vH; varying float vM;
      void main(){
        vec3 n = normalize(vN);
        vec3 L = normalize(uSunDir);
        float ndl = dot(n, L);
        float wrap = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);
        float slope = 1.0 - n.y;
        vec2 wp = vWorld.xz + uOffset;
        float grain = snoise(wp * 0.09) * 0.04 + snoise(wp * 0.6) * 0.025;
        vec3 sandLit = vec3(0.98, 0.63, 0.33), sandShade = vec3(0.42, 0.17, 0.12);
        vec3 sand = mix(sandShade, sandLit, pow(wrap, 1.25)) + grain;
        vec3 rock = mix(vec3(0.22, 0.15, 0.14), vec3(0.66, 0.47, 0.36), pow(wrap, 1.1)) + grain * 0.6;
        float rockAmt = clamp(vM * 1.4 - 0.15 + slope * 0.5, 0.0, 1.0);
        vec3 col = mix(sand, rock, rockAmt);
        float snowLine = 455.0 + snoise(wp * 0.004) * 80.0;
        float snow = smoothstep(snowLine, snowLine + 150.0, vH) * (1.0 - smoothstep(0.42, 0.78, slope)) * vM;
        col = mix(col, vec3(0.94, 0.93, 0.95) * (0.35 + 0.75 * wrap), snow);
        vec3 light = uSunColor * (0.35 + 0.95 * wrap) + uZenith * 0.25;
        col *= light;
        float dist = length(vWorld - cameraPosition);
        float fog = 1.0 - exp(-pow(dist * uFog, 1.5));
        vec3 V = normalize(vWorld - cameraPosition);
        float sunAmt = pow(max(dot(V, L), 0.0), 6.0);
        vec3 fogCol = mix(uHorizon, uSunColor, sunAmt * 0.45 * uGlow);
        col = mix(col, fogCol, fog);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));d.frustumCulled=!1,s.add(d);let h=1900,A=new _e(new vi(6e4,6e4,1,1).rotateX(-Math.PI/2),new Ae({uniforms:a,transparent:!0,depthWrite:!1,side:Yn,vertexShader:"varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`
      ${vo}
      uniform float uTime, uCloud, uGlow; uniform vec2 uOffset; uniform vec3 uSunDir, uSunColor, uHorizon, uZenith;
      varying vec3 vWorld;
      void main(){
        if (uCloud < 0.002) discard;
        vec2 p = (vWorld.xz + uOffset * 0.85) * 0.00042 + vec2(uTime * 0.004, 0.0);
        float d = fbm5(p) * 0.5 + 0.5;
        float d2 = fbm3(p * 3.1 + 4.0) * 0.5 + 0.5;
        float dens = smoothstep(0.34, 0.62, d * 0.8 + d2 * 0.25);
        vec3 L = normalize(uSunDir);
        float lit = clamp(d2 * 1.15 - 0.1 + L.y * 0.6, 0.0, 1.0);
        vec3 shade = mix(uZenith * 0.7 + vec3(0.18, 0.2, 0.26), uHorizon * 0.6, 0.35);
        vec3 col = mix(shade, mix(vec3(0.86, 0.88, 0.94), uSunColor, 0.6 * uGlow), lit * 0.92);
        float dist = length(vWorld - cameraPosition);
        float far = 1.0 - exp(-dist * 0.00009);
        vec3 V = normalize(vWorld - cameraPosition);
        col = mix(col, mix(uHorizon, uSunColor, pow(max(dot(V, L), 0.0), 5.0) * 0.6 * uGlow), far * 0.85);
        gl_FragColor = vec4(col, dens * uCloud * (1.0 - far * 0.25));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));A.position.y=h,A.renderOrder=2,A.frustumCulled=!1,s.add(A);let g=new _e(new vi(2,2),new Ae({uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uSpace; varying vec2 vUv; void main(){ vec3 c = mix(vec3(0.01,0.016,0.04), vec3(0.03,0.05,0.11), vUv.y*0.6 + 0.2*(1.0-distance(vUv, vec2(0.5)))); gl_FragColor = vec4(c, uSpace); }"}));g.frustumCulled=!1,g.renderOrder=5,s.add(g);let p=new Ve;{let O=t?1400:2600,K=new Float32Array(O*3),R=new Float32Array(O);for(let $=0;$<O;$++){let bt=Math.random()*2-1,Ct=Math.random()*Math.PI*2,q=Math.sqrt(1-bt*bt);K.set([q*Math.cos(Ct)*2e4,Math.abs(bt)*2e4,q*Math.sin(Ct)*2e4],$*3),R[$]=Math.random()}p.setAttribute("position",new Se(K,3)),p.setAttribute("seed",new Se(R,1))}let m=new hs(p,new Ae({uniforms:{...a,uPR:{value:n.getPixelRatio()}},transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,vertexShader:`attribute float seed; uniform float uTime, uPR; varying float vA; varying float vY;
      void main(){ vY = position.y / 20000.0; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.8 + pow(seed, 6.0) * 2.6) * uPR; vA = 0.45 + 0.55 * sin(uTime * (0.6 + seed * 2.0) + seed * 40.0); }`,fragmentShader:"uniform float uStars; varying float vA; varying float vY; void main(){ float d = length(gl_PointCoord - 0.5); float a = 1.0 - smoothstep(0.0, 0.5, d); gl_FragColor = vec4(vec3(0.92,0.94,1.0), a * vA * uStars * smoothstep(0.02, 0.2, vY)); }"}));m.renderOrder=6,m.frustumCulled=!1,s.add(m);let M=wg(n,{lowPower:t}),_=0,x=0,B=1,E=1,y={x:0,y:0,sx:0,sy:0},P={zenith:new Zt,horizon:new Zt,sun:new Zt};function U(O){let K=Math.max(0,Math.min(xo.length-2,Math.floor(O))),R=N1(Math.max(0,Math.min(1,O-K))),$=xo[K],bt=xo[K+1],Ct=ot=>$[ot]+(bt[ot]-$[ot])*R;P.zenith.copy($.zenith).lerp(bt.zenith,R),P.horizon.copy($.horizon).lerp(bt.horizon,R),P.sun.copy($.sun).lerp(bt.sun,R);let q=Mg[K],tt=Mg[K+1],dt=ot=>q[ot]+(tt[ot]-q[ot])*R;return{y:Ct("y"),pitch:Ct("pitch"),sunElev:Ct("sunElev"),sunAz:Ct("sunAz"),glow:Ct("glow"),fog:Ct("fog"),dunes:Ct("dunes"),mount:Ct("mount"),cloud:Ct("cloud"),stars:Ct("stars"),space:Ct("space"),speed:Ct("speed"),ga:dt("a"),gx:dt("x"),gz:dt("z"),gf:dt("focus"),gy:dt("y")}}function v(){B=window.innerWidth,E=window.innerHeight,n.setSize(B,E,!1),o.aspect=B/E,o.fov=B<700?64:52,o.updateProjectionMatrix(),M.resize(B,E)}v();let w=new mo,I=0,C=!0,L=0,z=0,F=null;function H(){if(L=requestAnimationFrame(H),!C)return;let O=Math.min(w.getDelta(),.05),K=w.elapsedTime;a.uTime.value=K,x+=(_-x)*(1-Math.exp(-O*3.2));let R=U(x);I+=O*(e?0:R.speed),a.uOffset.value.set(Math.sin(K*.03)*120,-I),y.sx+=(y.x-y.sx)*(1-Math.exp(-O*2.5)),y.sy+=(y.y-y.sy)*(1-Math.exp(-O*2.5));let $=e?0:Math.sin(K*.6)*2.5;o.position.set(y.sx*-18,R.y+$,0);let bt=Ba.degToRad(R.pitch+y.sy*-2.2),Ct=Ba.degToRad(y.sx*-3.5);o.rotation.set(bt,Ct,y.sx*-.012,"YXZ");let q=Ba.degToRad(R.sunElev),tt=Ba.degToRad(R.sunAz);a.uSunDir.value.set(Math.sin(tt)*Math.cos(q),Math.sin(q),-Math.cos(tt)*Math.cos(q)),a.uZenith.value.copy(P.zenith),a.uHorizon.value.copy(P.horizon),a.uSunColor.value.copy(P.sun),a.uGlow.value=R.glow,a.uFog.value=R.fog,a.uDunes.value=R.dunes,a.uMount.value=R.mount,a.uCloud.value=R.cloud,a.uStars.value=R.stars,a.uSpace.value=R.space,l.position.copy(o.position),m.position.copy(o.position),d.visible=R.space<.999,A.visible=R.cloud>.002&&R.space<.999,n.clear(),n.render(s,o),R.ga>.002&&(n.clearDepth(),M.render(O,K,R.ga,R.gx,R.gz,R.gf,R.gy)),F&&F(R,x),O>.034?z++:z=Math.max(0,z-1),z>90&&i>1&&(i=Math.max(1,i-.35),n.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),v(),z=0)}return{renderer:n,globe:M,start(){w.start(),H()},setStage(O){_=O},getStage:()=>x,jump(O){_=O,x=O},setPointer(O,K){y.x=O,y.y=K},resize:v,onFrame(O){F=O},pause(O){C=!O,O||w.getDelta()},renderOnce(){H(),cancelAnimationFrame(L)}}}var Id=()=>window.matchMedia("(hover: hover) and (pointer: fine)").matches;function Sg(){let r=document.querySelector(".cursor");if(!r||!Id())return;let t={x:innerWidth/2,y:innerHeight/2},e={...t};window.addEventListener("pointermove",n=>{t.x=n.clientX,t.y=n.clientY,r.classList.contains("live")||(r.classList.add("live"),e.x=t.x,e.y=t.y);let i=n.target instanceof Element?n.target:null,s=!!i?.closest("a, button, label, select, input, textarea, .tilt"),o=!s&&!!i?.closest(".map3d, .ring-stage, .globe-stage");r.classList.toggle("hover",s),r.classList.toggle("drag",o)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>r.classList.remove("live")),Kt.ticker.add(()=>{e.x+=(t.x-e.x)*.22,e.y+=(t.y-e.y)*.22,r.style.transform=`translate3d(${e.x}px, ${e.y}px, 0)`})}function bg(r=document){Id()&&r.querySelectorAll(".magnetic").forEach(t=>{let e=Kt.quickTo(t,"x",{duration:.5,ease:"power3.out"}),n=Kt.quickTo(t,"y",{duration:.5,ease:"power3.out"});t.addEventListener("pointermove",i=>{let s=t.getBoundingClientRect();e((i.clientX-s.left-s.width/2)*.28),n((i.clientY-s.top-s.height/2)*.38)}),t.addEventListener("pointerleave",()=>{e(0),n(0)})})}function Cg(r=document){Id()&&r.querySelectorAll(".tilt").forEach(t=>{let e=t.classList.contains("pass")?7:5,n=Kt.quickTo(t,"rotationX",{duration:.6,ease:"power3.out"}),i=Kt.quickTo(t,"rotationY",{duration:.6,ease:"power3.out"});Kt.set(t,{transformPerspective:1e3}),t.addEventListener("pointermove",s=>{let o=t.getBoundingClientRect(),a=(s.clientX-o.left)/o.width,l=(s.clientY-o.top)/o.height;i((a-.5)*e*2),n((.5-l)*e*1.6),t.style.setProperty("--mx",`${a*100}%`),t.style.setProperty("--my",`${l*100}%`),t.style.setProperty("--shine",`${120-a*140}%`)}),t.addEventListener("pointerleave",()=>{n(0),i(0)})})}function Ld(r,t="wd"){let e=[],n=i=>{[...i.childNodes].forEach(s=>{if(s.nodeType===3){let o=document.createDocumentFragment();s.textContent.split(/(\s+)/).forEach(a=>{if(!a)return;if(/^\s+$/.test(a)){o.append(document.createTextNode(a));return}let l=document.createElement("span");l.className=t;let c=document.createElement("span");c.textContent=a,l.append(c),o.append(l),e.push(c)}),s.replaceWith(o)}else s.nodeType===1&&n(s)})};return n(r),e}function Tg(){let r=null,t,e,n,i,s=!1;function o(){let a=window.AudioContext||window.webkitAudioContext;if(!a)return!1;r=new a;let l=r.sampleRate*6,c=r.createBuffer(2,l,r.sampleRate);for(let p=0;p<2;p++){let m=c.getChannelData(p),M=0;for(let _=0;_<l;_++)M=(M+.02*(Math.random()*2-1))/1.02,m[_]=M*3.2}let u=r.createBufferSource();u.buffer=c,u.loop=!0,e=r.createBiquadFilter(),e.type="lowpass",e.frequency.value=420,e.Q.value=.8,n=r.createGain(),n.gain.value=.7;let f=r.createOscillator();f.frequency.value=.07;let d=r.createGain();d.gain.value=220,f.connect(d).connect(e.frequency);let h=r.createOscillator();h.frequency.value=.045;let A=r.createGain();A.gain.value=.25,h.connect(A).connect(n.gain),t=r.createGain(),t.gain.value=0,u.connect(e).connect(n).connect(t),i=r.createGain(),i.gain.value=.05;let g=r.createBiquadFilter();return g.type="lowpass",g.frequency.value=600,[[110,-4],[110,5],[164.8,0],[220,3]].forEach(([p,m])=>{let M=r.createOscillator();M.type="sine",M.frequency.value=p,M.detune.value=m,M.connect(g),M.start()}),g.connect(i).connect(t),t.connect(r.destination),u.start(),f.start(),h.start(),!0}return{toggle(){if(!r&&!o())return!1;s=!s;let a=r.currentTime;return s&&r.resume(),t.gain.cancelScheduledValues(a),t.gain.setValueAtTime(t.gain.value,a),t.gain.linearRampToValueAtTime(s?.55:0,a+(s?1.6:.6)),s},setStage(a){if(!r||!s)return;let l=r.currentTime;e.frequency.setTargetAtTime(300+Math.min(a,5)*120,l,.5),n.gain.setTargetAtTime(a>5.5?.15:.7,l,.8),i.gain.setTargetAtTime(a>5.5?.11:.05,l,.8)},get on(){return s}}}var yo=[{id:"rabat",name:"Rabat",lat:34.02,lon:-6.84,nights:1,tag:"Notre port d\u2019attache",season:"Toute l\u2019ann\xE9e",text:"Capitale lumineuse au bord de l\u2019oc\xE9an. C\u2019est ici, \xE0 l\u2019Agdal, que nous composons vos voyages depuis 1997.",exp:["La kasbah des Oudayas au lever du jour","Tour Hassan et mausol\xE9e Mohammed V","D\xEEner face \xE0 l\u2019Atlantique"]},{id:"tanger",name:"Tanger",lat:35.76,lon:-5.83,nights:2,tag:"Le d\xE9troit des deux mers",season:"Avril \u2013 octobre",text:"L\xE0 o\xF9 l\u2019Atlantique rencontre la M\xE9diterran\xE9e : m\xE9dina blanche, caf\xE9s mythiques et l\u2019Europe \xE0 l\u2019horizon.",exp:["Cap Spartel et grottes d\u2019Hercule","Th\xE9 \xE0 la menthe au caf\xE9 Hafa","Kasbah et galeries d\u2019art"]},{id:"chefchaouen",name:"Chefchaouen",lat:35.17,lon:-5.27,nights:1,tag:"La perle bleue du Rif",season:"Mars \u2013 novembre",text:"Ruelles peintes de bleu, montagnes du Rif et artisanat : la ville la plus photog\xE9nique du Royaume.",exp:["Balade photo dans la m\xE9dina bleue","Randonn\xE9e vers la cascade d\u2019Akchour","Atelier de tissage local"]},{id:"fes",name:"F\xE8s",lat:34.03,lon:-5,nights:2,tag:"La m\xE9dina mill\xE9naire",season:"Toute l\u2019ann\xE9e",text:"F\xE8s el-Bali, plus grande m\xE9dina pi\xE9tonne au monde, class\xE9e \xE0 l\u2019UNESCO, et ses artisans d\u2019exception.",exp:["Tanneries Chouara depuis les terrasses","Visite priv\xE9e avec un guide historien","D\xEEner dans un palais-riad"]},{id:"casablanca",name:"Casablanca",lat:33.57,lon:-7.59,nights:1,tag:"Art d\xE9co et oc\xE9an",season:"Toute l\u2019ann\xE9e",text:"Le c\u0153ur \xE9conomique du pays : la mosqu\xE9e Hassan II sur l\u2019oc\xE9an, la corniche et les fa\xE7ades art d\xE9co.",exp:["Mosqu\xE9e Hassan II","Architecture art d\xE9co du centre-ville","Coucher de soleil sur la corniche"]},{id:"essaouira",name:"Essaouira",lat:31.51,lon:-9.77,nights:2,tag:"Vents, remparts et gnaoua",season:"Mai \u2013 octobre",text:"Remparts face \xE0 l\u2019oc\xE9an, port bleu, aliz\xE9s et musique gnaoua : la douceur de la c\xF4te atlantique.",exp:["Port de p\xEAche et d\xE9gustation au comptoir","Kitesurf ou balade \xE0 cheval sur la plage","Ateliers de thuya"]},{id:"marrakech",name:"Marrakech",lat:31.63,lon:-8,nights:3,tag:"La ville ocre",season:"Octobre \u2013 mai",text:"Riads confidentiels, jardins, souks et tables d\u2019exception, au pied des sommets enneig\xE9s de l\u2019Atlas.",exp:["Jardin Majorelle avant l\u2019ouverture","Souks avec un guide priv\xE9","D\xEEner dans la palmeraie"]},{id:"atlas",name:"Haut Atlas",lat:31.13,lon:-7.92,nights:2,tag:"Toubkal, 4 167 m",season:"Avril \u2013 octobre",text:"Villages berb\xE8res, vall\xE9es en terrasses et le Toubkal, plus haut sommet d\u2019Afrique du Nord.",exp:["Randonn\xE9e guid\xE9e depuis Imlil","D\xE9jeuner chez l\u2019habitant","Nuit en lodge de montagne"]},{id:"ouarzazate",name:"Ouarzazate",lat:30.92,lon:-6.89,nights:1,tag:"La porte du d\xE9sert",season:"Octobre \u2013 avril",text:"Kasbahs de terre, studios de cin\xE9ma et le ksar d\u2019A\xEFt-Ben-Haddou, class\xE9 au patrimoine mondial.",exp:["Ksar d\u2019A\xEFt-Ben-Haddou","Route des mille kasbahs","Vall\xE9e du Dr\xE2a et ses palmeraies"]},{id:"merzouga",name:"Merzouga",lat:31.1,lon:-4.01,nights:2,tag:"Nuit sous les \xE9toiles",season:"Octobre \u2013 avril",text:"Les dunes dor\xE9es de l\u2019Erg Chebbi : dromadaires au coucher du soleil et campement priv\xE9 sous la Voie lact\xE9e.",exp:["Bivouac de luxe au pied des dunes","Lever de soleil depuis la grande dune","D\xEEner berb\xE8re et musique autour du feu"]},{id:"agadir",name:"Agadir",lat:30.43,lon:-9.6,nights:3,tag:"Trois cents jours de soleil",season:"Toute l\u2019ann\xE9e",text:"Grande baie de sable fin, golfs, surf \xE0 Taghazout et vall\xE9e du Paradis \xE0 quelques minutes.",exp:["Surf \xE0 Taghazout","Vall\xE9e du Paradis","Coucher de soleil depuis l\u2019Oufella"]},{id:"dakhla",name:"Dakhla",lat:23.68,lon:-15.96,nights:3,tag:"Le lagon du Sud",season:"Toute l\u2019ann\xE9e",text:"Une lagune turquoise entre d\xE9sert et oc\xE9an, paradis du kitesurf, et terrain de notre \xE9v\xE9nement Dakhla 2020.",exp:["Kitesurf dans la lagune","Dune blanche \xE0 mar\xE9e basse","Hu\xEEtres de la baie au coucher du soleil"]}],wo=[{id:"paris",name:"Paris",region:"Europe",lat:48.86,lon:2.35,kind:"City break",text:"Capitales europ\xE9ennes, h\xF4tels de charme et visites priv\xE9es, en train ou en avion."},{id:"istanbul",name:"Istanbul",region:"Europe \xB7 Asie",lat:41.01,lon:28.98,kind:"Culture",text:"Entre deux continents : Sainte-Sophie, croisi\xE8re sur le Bosphore et grand bazar."},{id:"mecque",name:"La Mecque",region:"Arabie saoudite",lat:21.42,lon:39.83,kind:"Omra",text:"Omra individuelle ou en groupe : vols, visas, h\xE9bergement proche du Haram et accompagnement."},{id:"dubai",name:"Duba\xEF",region:"\xC9mirats",lat:25.2,lon:55.27,kind:"Shopping & d\xE9sert",text:"Skyline futuriste, safari dans le d\xE9sert, plages et adresses shopping iconiques."},{id:"maldives",name:"Maldives",region:"Oc\xE9an Indien",lat:3.2,lon:73.22,kind:"Lune de miel",text:"Villas sur pilotis, lagon turquoise et d\xEEners les pieds dans le sable."},{id:"santorin",name:"Santorin",region:"Gr\xE8ce",lat:36.39,lon:25.46,kind:"Romantique",text:"D\xF4mes bleus, caldeira et couchers de soleil parmi les plus beaux d\u2019Europe."},{id:"bali",name:"Bali",region:"Indon\xE9sie",lat:-8.34,lon:115.09,kind:"Bien-\xEAtre",text:"Temples, rizi\xE8res d\u2019Ubud, spas et plages : le voyage qui ressource."},{id:"newyork",name:"New York",region:"\xC9tats-Unis",lat:40.71,lon:-74,kind:"City break",text:"Rooftops, mus\xE9es et Broadway : la ville qui ne dort jamais, \xE0 un vol direct de Casablanca."},{id:"dakar",name:"Dakar",region:"S\xE9n\xE9gal",lat:14.72,lon:-17.47,kind:"Affaires & d\xE9l\xE9gations",text:"Voyages d\u2019affaires, d\xE9l\xE9gations et congr\xE8s en Afrique de l\u2019Ouest, logistique comprise."}],Bg=[["RBA","Rabat","Rabat-Sal\xE9",34.05,-6.75],["CMN","Casablanca","Mohammed V",33.37,-7.59],["RAK","Marrakech","M\xE9nara",31.61,-8.04],["TNG","Tanger","Ibn Battouta",35.73,-5.92],["FEZ","F\xE8s","F\xE8s-Sa\xEFss",33.93,-4.98],["AGA","Agadir","Al Massira",30.33,-9.41],["OUD","Oujda","Angads",34.79,-1.92],["NDR","Nador","El Aroui",34.99,-3.03]],Pg=[["CDG","Paris","France",49.01,2.55],["ORY","Paris Orly","France",48.73,2.36],["LHR","Londres","Royaume-Uni",51.47,-.45],["MAD","Madrid","Espagne",40.49,-3.57],["BCN","Barcelone","Espagne",41.3,2.08],["LIS","Lisbonne","Portugal",38.77,-9.13],["FCO","Rome","Italie",41.8,12.25],["BRU","Bruxelles","Belgique",50.9,4.48],["AMS","Amsterdam","Pays-Bas",52.31,4.76],["FRA","Francfort","Allemagne",50.04,8.56],["GVA","Gen\xE8ve","Suisse",46.24,6.11],["IST","Istanbul","Turquie",41.26,28.74],["JTR","Santorin","Gr\xE8ce",36.4,25.48],["ATH","Ath\xE8nes","Gr\xE8ce",37.94,23.94],["CAI","Le Caire","\xC9gypte",30.12,31.41],["JED","Djeddah","Arabie saoudite",21.68,39.16],["MED","M\xE9dine","Arabie saoudite",24.55,39.7],["DXB","Duba\xEF","\xC9mirats",25.25,55.36],["DOH","Doha","Qatar",25.27,51.61],["MLE","Mal\xE9","Maldives",4.19,73.53],["DPS","Bali","Indon\xE9sie",-8.75,115.17],["BKK","Bangkok","Tha\xEFlande",13.69,100.75],["NRT","Tokyo","Japon",35.77,140.39],["DSS","Dakar","S\xE9n\xE9gal",14.67,-17.07],["ABJ","Abidjan","C\xF4te d\u2019Ivoire",5.26,-3.93],["JNB","Johannesburg","Afrique du Sud",-26.14,28.24],["JFK","New York","\xC9tats-Unis",40.64,-73.78],["YUL","Montr\xE9al","Canada",45.47,-73.74],["MIA","Miami","\xC9tats-Unis",25.79,-80.29],["RAK","Marrakech","Maroc",31.61,-8.04],["AGA","Agadir","Maroc",30.33,-9.41],["VIL","Dakhla","Maroc",23.72,-15.93],["ERH","Errachidia (Merzouga)","Maroc",31.95,-4.4],["OZZ","Ouarzazate","Maroc",30.94,-6.91],["TNG","Tanger","Maroc",35.73,-5.92],["FEZ","F\xE8s","Maroc",33.93,-4.98]],Da=[["COP 22","institutionnel","cop-22"],["World Economic Forum","institutionnel","world-economic-forum"],["Clinton Global Initiative","institutionnel","clinton"],["Louis Vuitton","luxe","lv"],["Rallye A\xEFcha des Gazelles","sport","aicha"],["MedCop Climat","institutionnel","medcop-clima"],["Amadeus","luxe","amadeus"],["Festival Twiza","public","twiza-17-08-2014-2"],["Women\u2019s Forum 2010","institutionnel","womens2010"],["Gala","luxe","2"],["FIIAPP","corporate","fiiapp"],["Dakhla 2020","public","dakhla20"],["Bertelsmann Stiftung","institutionnel","berthelsmann-2"],["Akhir Saa","luxe","akhir-saa"],["Saad Lamjarred en concert","public","saad"],["ARLEM","corporate","arlem"],["Clinton Foundation","institutionnel","clinton1"],["Soir\xE9e de luxe","luxe","1"],["Union des Jeunes Parlementaires Africains","institutionnel","union-des-jeunes-parlementaires-africains"],["Dii \xB7 Desert Energy","corporate","dii"],["Rallye A\xEFcha des Gazelles 2009","sport","rallye-aicha-2009"],["Cocktail premium","luxe","5"],["Twiza 2020","public","twiza20"],["PAM","institutionnel","pam"],["R\xE9ception priv\xE9e","luxe","3"],["Dar Nacher 2014","public","dar-nacher-2014"],["MAEC \xB7 CEN-SAD","institutionnel","maec-cen-sad"],["\xC9v\xE9nement corporate","corporate","phf-1154"],["\xC9v\xE9nement VIP","luxe","4"],["Rencontre 2013","institutionnel","rencontre2013"]].map(([r,t,e])=>({title:r,cat:t,img:`images/portfolio/${e}.webp`})),zc={institutionnel:"Institutionnel",corporate:"Corporate",public:"Grand public",luxe:"Luxe",sport:"Sportif"},Rg={phone:"+212 537 77 84 00",tel:"+212537778400",email:"altitude@altitudevoyages.ma",address:"M6, R\xE9sidence Rif, avenue de France, Agdal, Rabat 10106",maps:"https://www.google.com/maps/search/?api=1&query=Altitude+Voyages+Avenue+de+France+Agdal+Rabat"};function ms(r,t){let n=Math.PI/180,i=(t.lat-r.lat)*n,s=(t.lon-r.lon)*n,o=Math.sin(i/2)**2+Math.cos(r.lat*n)*Math.cos(t.lat*n)*Math.sin(s/2)**2;return 2*6371*Math.asin(Math.sqrt(o))}var gs=r=>Math.round(r).toLocaleString("fr-FR").replace(/ /g," ");function Mo(r){let t=Math.floor(r),e=Math.round((r-t)*60/5)*5;return e===60?`${t+1} h`:e?`${t} h ${String(e).padStart(2,"0")}`:`${t} h`}function Dg({scrollTo:r}){let t=document.getElementById("contact-form"),e=f=>t.querySelector(`[name="${f}"]`),n=[...t.querySelectorAll(".tab")],i=t.querySelector(".f-extra"),s=t.querySelector(".sent"),o=s.querySelector("[data-mail]"),a=s.querySelector("[data-copy]"),l=n[0].dataset.type,c="";function u(f){l=f,n.forEach(d=>{let h=d.dataset.type===f;d.classList.toggle("on",h),d.setAttribute("aria-selected",String(h))}),i.hidden=f!=="\xC9v\xE9nement"}return n.forEach(f=>f.addEventListener("click",()=>u(f.dataset.type))),t.addEventListener("submit",f=>{if(f.preventDefault(),!t.reportValidity())return;let d=g=>(e(g)?.value||"").trim(),h=[`Type de projet : ${l}`,`Nom : ${d("name")}`];d("phone")&&h.push(`T\xE9l\xE9phone : ${d("phone")}`),h.push(`E-mail : ${d("email")}`),l==="\xC9v\xE9nement"&&(d("guests")&&h.push(`Nombre d'invit\xE9s : ${d("guests")}`),d("city")&&h.push(`Ville ou lieu : ${d("city")}`)),h.push("",d("message")),c=h.join(`
`);let A=`Demande \xB7 ${l} \xB7 ${d("name")}`;o.href=`mailto:${Rg.email}?subject=${encodeURIComponent(A)}&body=${encodeURIComponent(c)}`,a.textContent="Copier",s.hidden=!1,Kt.fromTo(s,{opacity:0,y:12},{opacity:1,y:0,duration:.6,ease:"power3.out"})}),a.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c)}catch{let f=document.createElement("textarea");f.value=c,document.body.append(f),f.select();try{document.execCommand("copy")}catch{}f.remove()}a.textContent="Copi\xE9 \u2713"}),{prefill(f,d){u(f);let h=e("message");h.value=d,s.hidden=!0,r("#contact",()=>{e("name").focus({preventScroll:!0}),Kt.fromTo(h,{boxShadow:"0 0 0 0 rgba(239,187,118,0.7)"},{boxShadow:"0 0 0 14px rgba(239,187,118,0)",duration:1.2,ease:"power2.out"})})}}}var Fd=[[-17,21.42],[-16.93,21.9],[-16.79,22.16],[-16.68,22.27],[-16.52,22.33],[-16.36,22.59],[-16.3,22.83],[-16.2,22.95],[-16.17,23.03],[-16.21,23.1],[-16.11,23.23],[-16,23.43],[-15.94,23.55],[-15.81,23.75],[-15.79,23.79],[-15.8,23.84],[-15.86,23.8],[-15.91,23.73],[-15.98,23.67],[-15.95,23.74],[-15.9,23.84],[-15.78,23.95],[-15.59,24.07],[-15.19,24.48],[-15.04,24.55],[-14.91,24.72],[-14.86,24.87],[-14.84,25.22],[-14.79,25.4],[-14.71,25.55],[-14.6,25.81],[-14.52,25.93],[-14.47,26.16],[-14.41,26.25],[-14.31,26.3],[-14.17,26.42],[-13.95,26.49],[-13.7,26.64],[-13.58,26.74],[-13.49,26.87],[-13.41,27.15],[-13.26,27.43],[-13.18,27.65],[-13.04,27.77],[-12.95,27.91],[-12.79,27.98],[-12.47,28.01],[-11.99,28.13],[-11.55,28.31],[-11.43,28.38],[-11.3,28.53],[-11.08,28.71],[-10.67,28.94],[-10.49,29.06],[-10.2,29.38],[-10.01,29.64],[-9.85,29.81],[-9.74,29.96],[-9.67,30.11],[-9.62,30.35],[-9.65,30.45],[-9.77,30.6],[-9.86,30.64],[-9.88,30.72],[-9.83,30.85],[-9.83,31.07],[-9.81,31.42],[-9.68,31.71],[-9.35,32.09],[-9.29,32.24],[-9.25,32.49],[-9.25,32.57],[-8.84,32.92],[-8.6,33.19],[-8.51,33.25],[-8.3,33.37],[-7.56,33.64],[-7.14,33.83],[-6.9,33.97],[-6.76,34.13],[-6.35,34.78],[-5.96,35.68],[-5.92,35.79],[-5.75,35.82],[-5.62,35.83],[-5.52,35.86],[-5.4,35.93],[-5.28,35.9],[-5.34,35.86],[-5.34,35.74],[-5.25,35.61],[-5.11,35.47],[-4.84,35.28],[-4.63,35.21],[-4.33,35.16],[-3.98,35.24],[-3.79,35.24],[-3.69,35.28],[-3.59,35.23],[-3.39,35.21],[-3.21,35.24],[-3.06,35.32],[-2.97,35.41],[-2.96,35.36],[-2.95,35.31],[-2.87,35.17],[-2.84,35.13],[-2.73,35.14],[-2.64,35.11],[-2.42,35.12],[-2.22,35.1],[-2.19,35.03],[-2.13,34.97],[-1.92,34.84],[-1.79,34.75],[-1.83,34.65],[-1.85,34.61],[-1.82,34.56],[-1.74,34.5],[-1.75,34.43],[-1.79,34.37],[-1.71,34.18],[-1.69,33.99],[-1.72,33.86],[-1.72,33.78],[-1.7,33.72],[-1.63,33.57],[-1.68,33.32],[-1.63,33.18],[-1.55,33.07],[-1.51,32.88],[-1.45,32.79],[-1.35,32.7],[-1.3,32.68],[-1.19,32.61],[-1.11,32.55],[-1.06,32.47],[-1.16,32.4],[-1.24,32.34],[-1.26,32.27],[-1.23,32.17],[-1.23,32.11],[-1.28,32.09],[-1.48,32.09],[-1.64,32.1],[-1.82,32.1],[-2.07,32.11],[-2.23,32.12],[-2.45,32.13],[-2.52,32.13],[-2.72,32.1],[-2.86,32.08],[-2.93,32.04],[-2.96,31.96],[-2.99,31.87],[-3.02,31.83],[-3.44,31.71],[-3.61,31.69],[-3.7,31.7],[-3.77,31.69],[-3.83,31.66],[-3.85,31.62],[-3.85,31.57],[-3.84,31.51],[-3.8,31.44],[-3.79,31.36],[-3.81,31.31],[-3.82,31.26],[-3.83,31.2],[-3.77,31.16],[-3.73,31.14],[-3.67,31.11],[-3.62,31.07],[-3.63,31],[-3.67,30.96],[-3.86,30.93],[-3.99,30.91],[-4.15,30.81],[-4.32,30.7],[-4.53,30.63],[-4.62,30.6],[-4.78,30.55],[-4.97,30.47],[-5.06,30.33],[-5.18,30.17],[-5.29,30.06],[-5.45,29.96],[-5.59,29.92],[-5.78,29.87],[-6,29.83],[-6.17,29.82],[-6.22,29.81],[-6.36,29.81],[-6.43,29.82],[-6.48,29.82],[-6.51,29.78],[-6.51,29.73],[-6.52,29.66],[-6.56,29.6],[-6.6,29.58],[-6.64,29.57],[-6.76,29.58],[-6.86,29.6],[-7.09,29.63],[-7.14,29.62],[-7.23,29.58],[-7.35,29.5],[-7.43,29.42],[-7.49,29.39],[-7.62,29.38],[-7.68,29.35],[-7.94,29.17],[-8,29.13],[-8.26,28.98],[-8.34,28.93],[-8.4,28.88],[-8.56,28.77],[-8.66,28.72],[-8.69,28.62],[-8.69,28.47],[-8.69,28.32],[-8.69,28.11],[-8.69,27.9],[-8.69,27.66],[-8.69,27.49],[-8.69,27.29],[-8.68,27.12],[-8.68,26.92],[-8.68,26.72],[-8.68,26.5],[-8.68,26.27],[-8.68,26.11],[-8.68,26],[-8.89,26],[-9.07,26],[-9.26,26],[-9.44,26],[-9.63,26],[-9.82,26],[-10,26],[-10.19,26],[-10.38,26],[-10.56,26],[-10.75,26],[-10.94,26],[-11.12,26],[-11.31,26],[-11.49,26],[-11.68,26],[-11.87,26],[-12.02,26],[-12.02,25.88],[-12.02,25.74],[-12.02,25.6],[-12.02,25.47],[-12.02,25.33],[-12.02,25.2],[-12.02,25.06],[-12.02,24.92],[-12.02,24.79],[-12.02,24.65],[-12.02,24.51],[-12.02,24.38],[-12.02,24.24],[-12.02,24.11],[-12.02,23.97],[-12.02,23.83],[-12.02,23.7],[-12.02,23.58],[-12.02,23.47],[-12.08,23.43],[-12.23,23.38],[-12.37,23.32],[-12.56,23.29],[-12.62,23.27],[-12.74,23.19],[-12.9,23.09],[-13.03,23],[-13.12,22.88],[-13.15,22.82],[-13.17,22.75],[-13.16,22.69],[-13.11,22.56],[-13.1,22.5],[-13.09,22.38],[-13.08,22.26],[-13.07,22.13],[-13.06,22],[-13.05,21.86],[-13.04,21.71],[-13.03,21.57],[-13.03,21.47],[-13.02,21.33],[-13.17,21.33],[-13.4,21.33],[-13.62,21.33],[-13.85,21.33],[-14.09,21.33],[-14.32,21.33],[-14.54,21.33],[-14.77,21.33],[-15,21.33],[-15.23,21.33],[-15.46,21.33],[-15.69,21.33],[-15.92,21.33],[-16.15,21.33],[-16.38,21.33],[-16.61,21.33],[-16.84,21.33],[-16.97,21.33],[-17,21.14],[-17.04,21.01],[-17.06,20.9],[-17.05,20.81],[-17.1,20.86],[-17.01,21.38],[-17,21.42]];var Ig=-9.08,Ud=28.37,Lg=Math.cos(Ud*Math.PI/180),Ia=(r,t)=>[(r-Ig)*Lg,-(t-Ud)],Cr=17.5,Eo=[[-9.75,30.65,-8.6,31,.7,.5],[-8.6,31,-7.4,31.25,.8,.55],[-7.4,31.25,-6,31.75,.78,.55],[-6,31.75,-4.3,32.35,.68,.55],[-4.3,32.35,-2.6,32.6,.5,.5],[-7.92,31.06,-7.92,31.06,.5,.3],[-6.45,31.5,-6.45,31.5,.32,.35],[-6,32.7,-4.9,33.3,.48,.5],[-4.9,33.3,-3.9,34,.45,.45],[-5.8,35.25,-4.8,35.05,.42,.32],[-4.8,35.05,-3.7,35,.36,.3],[-9.7,29.5,-8.2,29.9,.32,.5],[-8.2,29.9,-6.4,30.45,.34,.5],[-5.6,31.2,-5,31.3,.2,.35],[-4.02,31.1,-3.95,31.2,.12,.25],[-2.5,33.6,-1.6,34.1,.28,.45]].map(([r,t,e,n,i,s])=>{let o=Ia(r,t),a=Ia(e,n);return{a:o,b:a,h:i,w:s}});function z1(r,t){let e=0;for(let n of Eo){let i=n.b[0]-n.a[0],s=n.b[1]-n.a[1],o=r-n.a[0],a=t-n.a[1],l=Math.max(0,Math.min(1,(o*i+a*s)/Math.max(i*i+s*s,1e-5))),c=Math.hypot(o-i*l,a-s*l),u=n.h*Math.exp(-((c/n.w)**2));e=e+u-e*u}return e}function Fg(r,{lowPower:t=!1}={}){let e=document.createElement("canvas");e.className="map-canvas",r.prepend(e);let n=new fo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.25:1.75)),n.outputColorSpace=Nn,n.toneMapping=Ca;let i=new Sr,s=new Ze(30,1,.1,200),o=new Rn;i.add(o);let a=1024,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,a,a),c.filter="blur(2px)",c.fillStyle="#fff",c.beginPath(),Fd.forEach(([lt,J],T)=>{let[it,rt]=Ia(lt,J),et=(it/Cr+.5)*a,N=(rt/Cr+.5)*a;T?c.lineTo(et,N):c.moveTo(et,N)}),c.closePath(),c.fill();let u=new Ec(l);u.colorSpace=Bi;let f={uMask:{value:u},uH:{value:0},uTime:{value:0},uSeg:{value:Eo.map(lt=>new Ie(lt.a[0],lt.a[1],lt.b[0],lt.b[1]))},uSegP:{value:Eo.map(lt=>new Mt(lt.h,lt.w))}},d=`
    uniform vec4 uSeg[${Eo.length}]; uniform vec2 uSegP[${Eo.length}];
    float segd(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
    float relief(vec2 p){ float s = 0.0; for (int i = 0; i < ${Eo.length}; i++){ float d = segd(p, uSeg[i].xy, uSeg[i].zw) / uSegP[i].y; float v = uSegP[i].x * exp(-d * d); s = s + v - s * v; } return s; }`,h=t?220:340,A=new _e(new vi(Cr,Cr,h,h).rotateX(-Math.PI/2),new Ae({uniforms:f,vertexShader:`
      ${vo}
      ${d}
      uniform sampler2D uMask; uniform float uH;
      varying float vH; varying vec3 vN; varying vec2 vUv; varying vec2 vP;
      float height(vec2 p){
        vec2 uv = vec2(p.x / ${Cr.toFixed(2)} + 0.5, 0.5 - p.y / ${Cr.toFixed(2)});
        float m = texture2D(uMask, uv).r;
        float r = relief(p);
        float h = r + (fbm3(p * 1.6) * 0.5 + 0.5) * 0.05 * (0.35 + r) + abs(sin(p.x * 3.1 + p.y * 1.3 + fbm3(p * 0.7) * 2.0)) * 0.025 * smoothstep(-1.0, 4.0, p.y);
        return h * smoothstep(0.35, 0.75, m) * uH;
      }
      void main(){
        vec2 p = position.xz; vP = p; vUv = uv;
        float e = 0.06;
        float h = height(p), hx = height(p + vec2(e, 0.0)), hz = height(p + vec2(0.0, e));
        vN = normalize(vec3(h - hx, e, h - hz)); vH = h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, h, p.y, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMask; uniform float uH, uTime;
      varying float vH; varying vec3 vN; varying vec2 vUv; varying vec2 vP;
      float gridLine(float v, float w){ float f = abs(fract(v) - 0.5); return 1.0 - smoothstep(0.5 - w, 0.5, f); }
      void main(){
        float m = texture2D(uMask, vUv).r;
        if (m < 0.5) discard;
        vec3 n = normalize(vN);
        vec3 L = normalize(vec3(-0.55, 0.75, 0.35));
        float dif = clamp(dot(n, L) * 0.75 + 0.42, 0.0, 1.25);
        vec3 north = vec3(0.47, 0.46, 0.29), mid = vec3(0.78, 0.5, 0.29), south = vec3(0.95, 0.72, 0.45);
        vec3 col = mix(north, mid, smoothstep(-6.0, -2.5, vP.y));
        col = mix(col, south, smoothstep(-1.5, 3.0, vP.y));
        float hh = vH / max(uH, 0.001);
        col = mix(col, vec3(0.5, 0.34, 0.27), smoothstep(0.3, 0.7, hh));
        float snowN = sin(vP.x * 9.0 + sin(vP.y * 7.0)) * 0.03;
        col = mix(col, vec3(0.93, 0.93, 0.95), smoothstep(0.92 + snowN, 0.98 + snowN, hh) * smoothstep(0.3, 0.75, n.y));
        col *= dif;
        float c = vH * 16.0;
        float d = min(fract(c), 1.0 - fract(c));
        float contour = 1.0 - smoothstep(0.0, fwidth(c) * 1.1, d);
        col = mix(col, col * 0.62, contour * 0.45 * smoothstep(0.02, 0.08, vH));
        float lon = vP.x / ${Lg.toFixed(4)} + ${Ig.toFixed(2)}, lat = -vP.y + ${Ud.toFixed(2)};
        float gl = max(1.0 - smoothstep(0.0, fwidth(lon) * 1.2, min(fract(lon * 0.5), 1.0 - fract(lon * 0.5)) * 2.0),
                       1.0 - smoothstep(0.0, fwidth(lat) * 1.2, min(fract(lat * 0.5), 1.0 - fract(lat * 0.5)) * 2.0));
        col += vec3(1.0, 0.85, 0.6) * gl * 0.08;
        float edge = 1.0 - smoothstep(0.5, 0.6, m);
        col = mix(col, vec3(1.0, 0.82, 0.55), edge * 0.85);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.add(A);let g=.55;{let lt=new Ma;Fd.forEach(([rt,et],N)=>{let[pt,ut]=Ia(rt,et);N?lt.lineTo(pt,-ut):lt.moveTo(pt,-ut)});let J=new Rc(lt,{depth:g,bevelEnabled:!1,curveSegments:1});J.rotateX(-Math.PI/2),J.translate(0,-g-.02,0);let T=new Ae({vertexShader:"varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying float vY; void main(){ float t = clamp((vY + ${g.toFixed(3)}) / ${g.toFixed(3)}, 0.0, 1.0);
        vec3 c = mix(vec3(0.05, 0.08, 0.17), vec3(0.62, 0.42, 0.26), pow(t, 2.2)); c += vec3(1.0, 0.8, 0.5) * smoothstep(0.9, 1.0, t) * 0.7; gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),it=new $i({color:660008});o.add(new _e(J,[it,T]))}let p=new _e(new vi(60,60).rotateX(-Math.PI/2),new Ae({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; varying vec2 vUv; void main(){ vP = position.xz; vUv = vec2(position.x / ${Cr.toFixed(2)} + 0.5, 0.5 - position.z / ${Cr.toFixed(2)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform sampler2D uMask; uniform float uTime; varying vec2 vP; varying vec2 vUv;
      void main(){
        vec2 g = vP * 2.2; vec2 f = abs(fract(g) - 0.5);
        float dotA = 1.0 - smoothstep(0.06, 0.12, length(f));
        float fade = 1.0 - smoothstep(4.0, 17.0, length(vP));
        float wave = 0.6 + 0.4 * sin(length(vP) * 1.6 - uTime * 1.2);
        float inside = (vUv.x > 0.0 && vUv.x < 1.0 && vUv.y > 0.0 && vUv.y < 1.0) ? texture2D(uMask, vUv).r : 0.0;
        vec3 c = vec3(0.62, 0.74, 1.0);
        float a = dotA * fade * 0.22 * wave * (1.0 - inside);
        gl_FragColor = vec4(c, a);
      }`}));p.position.y=-g-.02,o.add(p);let m=new Rn;o.add(m);let M=new Ae({uniforms:{uColor:{value:new Zt("#ffc07a")},uTime:f.uTime},transparent:!0,depthWrite:!1,blending:oi,side:Yn,vertexShader:"varying float vY; void main(){ vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying float vY; void main(){ gl_FragColor = vec4(uColor, pow(1.0 - vY, 2.2) * 0.85); }"}),_=new Map;function x(lt){m.clear(),_.clear(),lt.forEach(J=>{let[T,it]=Ia(J.lon,J.lat),rt=z1(T,it)+.04,et=new Rn;et.position.set(T,rt,it);let N=new _e(new Pc(.018,.018,1,10,1,!0).translate(0,.5,0),M.clone());N.material.uniforms.uTime=f.uTime,N.scale.y=.8;let pt=new _e(new Pi(.07,16,12),new $i({color:J.id==="rabat"?"#ff9a5a":"#ffe2b8"})),ut=new _e(new Dc(.12,.15,40).rotateX(-Math.PI/2),new $i({color:"#ffd29a",transparent:!0,depthWrite:!1,blending:oi}));ut.position.y=.01,et.add(N,pt,ut),m.add(et),_.set(J.id,{c:J,grp:et,beam:N,head:pt,ring:ut,base:rt,scale:.8,phase:Math.random()*6})})}let B=new Rn;o.add(B);let E=new _e(new Pi(.09,16,12),new $i({color:"#fff4e6"}));E.visible=!1,o.add(E);let y=null,P=0;function U(lt){B.clear(),y=null;let J=lt.map(pt=>_.get(pt)).filter(Boolean).map(pt=>pt.grp.position.clone());if(E.visible=J.length>1,J.length<2)return;let T=new wa;for(let pt=0;pt<J.length-1;pt++){let ut=J[pt],D=J[pt+1],S=ut.distanceTo(D),W=ut.clone().add(D).multiplyScalar(.5);W.y+=.35+S*.18,T.add(new ya(ut,W,D))}let it=T.getSpacedPoints(Math.max(60,J.length*50)),rt=new Float32Array(it.length*3),et=new Float32Array(it.length);it.forEach((pt,ut)=>{rt.set([pt.x,pt.y,pt.z],ut*3),et[ut]=ut/(it.length-1)});let N=new Ve;N.setAttribute("position",new Se(rt,3)),N.setAttribute("t",new Se(et,1)),P=T.getLength(),B.add(new po(N,new Ae({uniforms:{uTime:f.uTime,uLen:{value:P}},transparent:!0,depthWrite:!1,blending:oi,vertexShader:"attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform float uTime, uLen; varying float vT; void main(){ float dash = step(0.5, fract(vT * uLen * 2.2 - uTime * 1.4)); gl_FragColor = vec4(vec3(1.0, 0.62, 0.34), 0.35 + dash * 0.65); }"}))),y=T}let v={x:2.7,z:-4.3},w={az:.5,pol:.82,dist:15,taz:.5,tpol:.82,baseAz:.5,tx:v.x,tz:v.z,ttx:v.x,ttz:v.z},I=!1,C=1,L=1;function z(){let lt=r.getBoundingClientRect();C=Math.max(1,lt.width),L=Math.max(1,lt.height),I=C<700,n.setSize(C,L,!1),s.aspect=C/L,s.updateProjectionMatrix();let J=C/L;o.rotation.y=0,I?(w.baseAz=-.95,w.tpol=.62,w.dist=20.5):(w.baseAz=.5,w.tpol=.82,w.dist=Math.max(13,18.5/Math.min(J,1.45))),w.taz=w.az=w.baseAz}let F=null;r.addEventListener("pointerdown",lt=>{lt.target.closest("button")||(F={x:lt.clientX,y:lt.clientY,az:w.taz,pol:w.tpol},r.setPointerCapture(lt.pointerId),r.classList.add("grabbing"))}),r.addEventListener("pointermove",lt=>{F&&(F.moved=Math.max(F.moved||0,Math.hypot(lt.clientX-F.x,lt.clientY-F.y)),w.taz=Math.max(w.baseAz-.9,Math.min(w.baseAz+.9,F.az-(lt.clientX-F.x)*.005)),w.tpol=Math.max(.4,Math.min(1.15,F.pol-(lt.clientY-F.y)*.004)))});let H=new Lc,O=new Mt,K=null,R=lt=>{let J=F;if(F=null,r.classList.remove("grabbing"),!J||(J.moved||0)>6||lt.type!=="pointerup"||!K)return;let T=r.getBoundingClientRect();O.set((lt.clientX-T.left)/T.width*2-1,-((lt.clientY-T.top)/T.height)*2+1),H.setFromCamera(O,s);let it=null,rt=1/0;_.forEach((et,N)=>{let pt=et.grp.getWorldPosition(new V),ut=H.ray.distanceToPoint(pt);ut<.45&&ut<rt&&(rt=ut,it=N)}),it&&K(it)};r.addEventListener("pointerup",R),r.addEventListener("pointercancel",R);let $=null,bt=[],Ct=!1,q=!1,tt=0,dt=new V,ot=new mo,Tt=null;function Et(){if(requestAnimationFrame(Et),!Ct){ot.getDelta();return}let lt=Math.min(ot.getDelta(),.05),J=ot.elapsedTime;f.uTime.value=J,q&&tt<1&&(tt=Math.min(1,tt+lt*.55)),f.uH.value=1.35*(1-Math.pow(1-tt,3));let T=1-Math.exp(-lt*4);w.az+=(w.taz+(F?0:Math.sin(J*.15)*.04)-w.az)*T,w.pol+=(w.tpol-w.pol)*T,w.tx+=(w.ttx-w.tx)*T,w.tz+=(w.ttz-w.tz)*T;let it=new V(w.tx,0,w.tz).applyAxisAngle(new V(0,1,0),o.rotation.y);if(s.position.set(it.x+Math.sin(w.az)*Math.sin(w.pol)*w.dist,Math.cos(w.pol)*w.dist,it.z+Math.cos(w.az)*Math.sin(w.pol)*w.dist),s.lookAt(it.x,.2,it.z),_.forEach((rt,et)=>{let N=et===$,pt=bt.includes(et),ut=N?1.9:pt?1.3:.75;rt.scale+=(ut-rt.scale)*T,rt.beam.scale.y=rt.scale*Math.min(1,tt*1.5),rt.grp.position.y=rt.base*f.uH.value+.04;let D=(J*.7+rt.phase)%1;rt.ring.scale.setScalar(1+D*(N?3:1.6)),rt.ring.material.opacity=(1-D)*(N?1:.55),rt.head.scale.setScalar(N?1.5:1)}),y&&E.visible){let rt=J*.06*(10/Math.max(P,4))%1;E.position.copy(y.getPointAt(rt))}n.render(i,s),Tt&&Tt()}function Nt(lt){let J=_.get(lt);return J?(dt.copy(J.grp.position),dt.y+=.12,dt.applyMatrix4(o.matrixWorld).project(s),{x:(dt.x*.5+.5)*C,y:(-dt.y*.5+.5)*L,z:dt.z}):null}return z(),Et(),{setCities:x,setRoute:U,project:Nt,resize:z,onFrame(lt){Tt=lt},onPick(lt){K=lt},select(lt){$=lt;let J=_.get(lt);J&&(w.ttx=v.x+(J.grp.position.x-v.x)*.35,w.ttz=v.z+(J.grp.position.z-v.z)*.35)},setCircuit(lt){bt=lt.slice(),U(lt)},setVisible(lt){Ct=lt,lt&&(q=!0)}}}var Ug=["rabat","marrakech","fes","merzouga","casablanca","tanger","agadir","essaouira","ouarzazate","chefchaouen","atlas","dakhla"],k1=["rabat","fes","merzouga","ouarzazate","marrakech"],Ng=1.25,H1=68;function Og({lowPower:r,prefill:t}){let e=document.getElementById("map3d"),n=document.querySelector(".city"),i=e.querySelector(".map-labels"),s=document.querySelector(".circuit-steps"),o=document.querySelector(".circuit-count"),a=document.querySelector(".c-km"),l=document.querySelector(".c-h"),c=document.querySelector(".c-n"),u=Object.fromEntries(yo.map(E=>[E.id,E])),f=u.rabat,d=null;try{d=Fg(e,{lowPower:r})}catch(E){console.warn("Carte 3D indisponible",E),e.classList.add("no-3d")}d?.setCities(yo),d?.onPick(E=>_(E));let h=new Map;yo.forEach(E=>{let y=document.createElement("button");y.type="button",y.className="mlabel",y.innerHTML=`<i>+</i><span class="n">${E.name}</span>`,y.setAttribute("aria-label",`${E.name} : afficher l'\xE9tape`),y.addEventListener("click",()=>_(E.id)),i.append(y),h.set(E.id,{el:y,i:y.querySelector("i"),w:0,compact:!1,x:-999,y:-999})});let A=()=>h.forEach(E=>{E.el.classList.remove("compact"),E.w=E.el.offsetWidth||90,E.compact=!1});document.fonts?.ready.then(A),window.addEventListener("resize",()=>{d?.resize(),A()}),A();let g=null,p=[],m="D\xE9couverte";d?.onFrame(()=>{let E=[];[...Ug].sort((P,U)=>M(U)-M(P)).forEach(P=>{let U=h.get(P),v=d.project(P);if(!v)return;let w=Math.round(v.x),I=Math.round(v.y),C={l:w-U.w/2-4,r:w+U.w/2+4,t:I-44,b:I-8},z=E.some(F=>!(C.r<F.l||C.l>F.r||C.b<F.t||C.t>F.b))&&P!==g;z!==U.compact&&(U.compact=z,U.el.classList.toggle("compact",z)),z||E.push(C),(w!==U.x||I!==U.y)&&(U.x=w,U.y=I,U.el.style.transform=`translate3d(${w}px, ${I}px, 0) translate(-50%, -130%)`)})});let M=E=>(E===g?3:p.includes(E)?2:1)*100-Ug.indexOf(E);new IntersectionObserver(([E])=>d?.setVisible(E.isIntersecting),{rootMargin:"150px"}).observe(e);function _(E){g=E;let y=u[E];d?.select(E),h.forEach((v,w)=>v.el.classList.toggle("on",w===E));let P=p.includes(E),U=E==="rabat"?"Point de d\xE9part":`${gs(ms(f,y)*Ng)} km`;n.innerHTML=`
      <span class="city-k">\xC9tape \xB7 ${String(yo.indexOf(y)+1).padStart(2,"0")} / ${yo.length}</span>
      <h3>${y.name}</h3>
      <p class="city-tag">${y.tag}</p>
      <p>${y.text}</p>
      <ul>${y.exp.map(v=>`<li>${v}</li>`).join("")}</ul>
      <div class="city-facts">
        <div><small>S\xE9jour</small><b>${y.nights} nuit${y.nights>1?"s":""}</b></div>
        <div><small>Saison</small><b>${y.season}</b></div>
        <div><small>Depuis Rabat</small><b>${U}</b></div>
      </div>
      <button type="button" class="btn ${P?"btn-glass":"btn-sand"} btn-block city-add">${P?"Retirer du circuit":"+ Ajouter au circuit"}</button>`,n.querySelector(".city-add").addEventListener("click",()=>x(E)),Kt.fromTo(n.children,{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.04,ease:"power3.out"})}function x(E){p=p.includes(E)?p.filter(y=>y!==E):[...p,E],B(),E===g&&_(E)}function B(){if(d?.setCircuit(p),h.forEach((P,U)=>{let v=p.indexOf(U);P.el.classList.toggle("in",v>=0),P.i.textContent=v>=0?v+1:"+"}),o.textContent=`${p.length} \xE9tape${p.length>1?"s":""}`,!p.length){s.innerHTML='<li class="empty">Ajoutez des \xE9tapes depuis la carte pour tracer votre route.</li>',a.textContent=l.textContent=c.textContent="\u2014";return}s.innerHTML=p.map(P=>`<li>${u[P].name}<button type="button" data-rm="${P}" aria-label="Retirer ${u[P].name}">\xD7</button></li>`).join("");let E=0;for(let P=1;P<p.length;P++)E+=ms(u[p[P-1]],u[p[P]])*Ng;let y=p.reduce((P,U)=>P+u[U].nights,0);a.textContent=p.length>1?`${gs(E)} km`:"\u2014",l.textContent=p.length>1?Mo(E/H1):"\u2014",c.textContent=`${y+1} jours`}return s.addEventListener("click",E=>{let y=E.target.closest("[data-rm]");y&&x(y.dataset.rm)}),document.querySelectorAll(".circuit-style .pill").forEach(E=>E.addEventListener("click",()=>{m=E.dataset.style,document.querySelectorAll(".circuit-style .pill").forEach(y=>y.classList.toggle("on",y===E))})),document.querySelector('[data-act="circuit-clear"]').addEventListener("click",()=>{p=[],B(),g&&_(g)}),document.querySelector('[data-act="circuit-classic"]').addEventListener("click",()=>{p=k1.slice(),B(),_("merzouga")}),document.querySelector('[data-act="circuit-quote"]').addEventListener("click",()=>{let E=p.length?p.map(P=>u[P].name).join(" \u2192 "):"\xE0 composer avec vous",y=p.length>1?` (environ ${a.textContent} de route, ${c.textContent})`:"";t("Voyage sur-mesure",`Bonjour, je souhaite un circuit \xAB ${m} \xBB au Maroc : ${E}${y}.
Dates souhait\xE9es : 
Nombre de voyageurs : 
Merci de me proposer un programme et un devis.`)}),_("rabat"),B(),{resize:()=>d?.resize()}}var La=r=>r.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim(),kc=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,zg=(r,t)=>{let e=new Date(r);return e.setDate(e.getDate()+t),e},kg=r=>r?new Date(`${r}T12:00`).toLocaleDateString("fr-FR",{day:"2-digit",month:"short"}):"",Hg=r=>r?new Date(`${r}T12:00`).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"";function Q1(r){let t=2166136261;for(let e=0;e<r.length;e++)t^=r.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Qg({prefill:r}){let t=document.getElementById("ticket"),e=document.getElementById("pass"),n=I=>e.querySelector(I),i=new Map;Bg.forEach(([I,C,L,z,F])=>i.set(I,{code:I,city:C,sub:`${L} \xB7 Maroc`,lat:z,lon:F,ma:!0})),Pg.forEach(([I,C,L,z,F])=>{i.has(I)||i.set(I,{code:I,city:C,sub:L,lat:z,lon:F,ma:L==="Maroc"})});let s=[...i.values()],o=t.querySelector('[name="from"]'),a=(I,C)=>`<optgroup label="${I}">${C.map(L=>`<option value="${L.code}">${L.city} \xB7 ${L.code}</option>`).join("")}</optgroup>`;o.innerHTML=a("Maroc",s.filter(I=>I.ma))+a("International",s.filter(I=>!I.ma)),o.value="RBA";let l=i.get("RBA"),c=i.get("CDG"),u=1,f=t.querySelector('[name="to"]'),d=document.getElementById("t-sugg"),h=t.querySelector('[name="out"]'),A=t.querySelector('[name="back"]'),g=new Date;h.min=A.min=kc(g),h.value=kc(zg(g,21)),A.value=kc(zg(g,28));let p=[],m=0;function M(){let I=La(f.value);p=s.filter(C=>C.code!==l.code&&(!I||La(C.city).includes(I)||La(C.sub).includes(I)||C.code.toLowerCase()===I)).slice(0,7),m=0,d.innerHTML=p.map((C,L)=>`<li role="option" data-code="${C.code}" class="${L===m?"on":""}"><div>${C.city}<br><span>${C.sub}</span></div><b>${C.code}</b></li>`).join(""),d.hidden=!p.length}function _(I){I&&(c=I,f.value=I.city,d.hidden=!0,E(!0))}f.addEventListener("focus",()=>{f.select(),M()}),f.addEventListener("input",M),f.addEventListener("keydown",I=>{d.hidden||(I.key==="ArrowDown"||I.key==="ArrowUp"?(I.preventDefault(),m=(m+(I.key==="ArrowDown"?1:-1)+p.length)%p.length,[...d.children].forEach((C,L)=>C.classList.toggle("on",L===m))):I.key==="Enter"?(I.preventDefault(),_(p[m])):I.key==="Escape"&&(d.hidden=!0))}),d.addEventListener("pointerdown",I=>{let C=I.target.closest("li");C&&(I.preventDefault(),_(i.get(C.dataset.code)))}),f.addEventListener("blur",()=>{setTimeout(()=>{d.hidden=!0;let I=La(f.value),C=s.find(L=>La(L.city)===I||L.code.toLowerCase()===I);C&&C.code!==c.code?_(C):f.value=c.city},120)}),o.addEventListener("change",()=>{l=i.get(o.value),l.code===c.code&&_(s.find(I=>I.code==="CDG")),E(!0)}),t.querySelector(".t-swap").addEventListener("click",()=>{[l,c]=[c,l],o.value=l.code,f.value=c.city,E(!0)}),h.addEventListener("change",()=>{A.min=h.value||kc(g),A.value&&A.value<h.value&&(A.value=""),E()}),A.addEventListener("change",()=>E()),t.querySelectorAll("[data-step]").forEach(I=>I.addEventListener("click",()=>{u=Math.max(1,Math.min(9,u+Number(I.dataset.step))),t.querySelector('output[name="pax"]').textContent=u,E()})),t.querySelectorAll('[name="cabin"]').forEach(I=>I.addEventListener("change",()=>E()));let x=()=>t.querySelector('[name="cabin"]:checked').value,B=n(".barcode");function E(I=!1){n(".p-from").textContent=l.code,n(".p-from-city").textContent=l.city,n(".p-to").textContent=c.code,n(".p-to-city").textContent=c.city,n(".p-cabin").textContent=x(),n(".p-out").textContent=kg(h.value)||"\u2014",n(".p-back").textContent=A.value?kg(A.value):"Aller simple",n(".p-pax").textContent=u;let C=ms(l,c);n(".p-km").textContent=`${gs(C)} km`,n(".p-time").textContent=`\u2248 ${Mo(C/820+.5)}`;let L=Q1(`${l.code}${c.code}${h.value}${A.value}${u}${x()}`);n(".p-ref").textContent=`ALT-${1e3+L%9e3}`;let z=0,F=L||1,H="";for(;z<198;){F=F*1103515245+12345>>>0;let O=1+(F>>>16)%3,K=1+(F>>>8)%3;H+=`<rect x="${z}" y="0" width="${O}" height="40" />`,z+=O+K}B.innerHTML=H,e.classList.remove("stamped"),I&&Kt.fromTo(e.querySelectorAll(".pass-route b"),{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.5,stagger:.06,ease:"back.out(2)"})}E();let y=n(".pass-path path"),P=n(".pass-plane"),U=y.getTotalLength(),v=!1,w=I=>{if(!v)return;let C=y.getPointAtLength(I/1e3*.16%1*U);P.setAttribute("cx",C.x.toFixed(1)),P.setAttribute("cy",C.y.toFixed(1)),requestAnimationFrame(w)};new IntersectionObserver(([I])=>{let C=v;v=I.isIntersecting,v&&!C&&requestAnimationFrame(w)}).observe(e),t.addEventListener("submit",I=>{if(I.preventDefault(),!t.reportValidity())return;e.offsetWidth,e.classList.add("stamped");let C=`${u} passager${u>1?"s":""}`,L=`Bonjour, je souhaite r\xE9server un billet ${l.city} (${l.code}) \u2192 ${c.city} (${c.code}).
Aller : ${Hg(h.value)}
${A.value?`Retour : ${Hg(A.value)}`:"Aller simple"}
${C}, classe ${x()}.
Merci de me proposer les meilleures options.`;setTimeout(()=>r("Billetterie",L),1100)})}function Gg({reducedMotion:r,lenis:t}){let e=document.getElementById("ring"),n=e.querySelector(".ring"),i=document.querySelector(".ring-title"),s=document.querySelector(".ring-cat"),o=document.querySelector(".lightbox"),a={rot:0},l=[],c=[],u=0,f=0,d=0,h=300,A=-1,g=!1,p=0,m=C=>((C+180)%360+360)%360-180;function M(){h=Math.round(Math.max(210,Math.min(360,innerWidth*(innerWidth<700?.62:.24)))),e.style.setProperty("--cw",`${h}px`),d=(h/2+(innerWidth<700?14:26))/Math.tan(Math.PI/u),c.forEach((C,L)=>{C.style.transform=`rotateY(${L*f}deg) translateZ(${d}px)`})}function _(C){let L=C==="all"?Da:Da.filter(z=>z.cat===C);for(l=L.slice();l.length<12;)l=l.concat(L);n.innerHTML="",c=l.map((z,F)=>{let H=document.createElement("button");return H.type="button",H.className="card3d",H.dataset.i=F,H.setAttribute("aria-label",`${z.title}, ${zc[z.cat]} : agrandir`),H.innerHTML=`<img src="${z.img}" alt="" decoding="async" draggable="false"><span>${z.title}</span>`,n.append(H),H}),u=l.length,f=360/u,a.rot=0,A=-1,M(),x(),Kt.fromTo(c,{opacity:0},{opacity:1,duration:.8,stagger:.015})}function x(){n.style.transform=`translateZ(${-d}px) rotateY(${-a.rot}deg)`,c.forEach((L,z)=>{let F=Math.abs(m(z*f-a.rot)),H=F>95?0:Math.pow(Math.max(0,Math.cos(F*Math.PI/180)),.7);L.style.opacity=H.toFixed(3),L.style.visibility=H<.01?"hidden":"visible",L.style.filter=`brightness(${(.45+.55*H).toFixed(3)})`});let C=(Math.round(a.rot/f)%u+u)%u;if(C!==A){A=C;let L=l[C];i.textContent=L.title,s.textContent=zc[L.cat],Kt.fromTo([i,s],{opacity:.2,y:6},{opacity:1,y:0,duration:.45,ease:"power2.out",overwrite:!0})}}let B=(C,L=1.1)=>Kt.to(a,{rot:Math.round(C/f)*f,duration:L,ease:"power3.out",onUpdate:x,overwrite:!0}),E=C=>{p=performance.now(),B(Math.round(a.rot/f)*f+C*f,.9)},y=null;e.addEventListener("pointerdown",C=>{C.target.closest(".ring-nav")||C.button>0||(Kt.killTweensOf(a),y={x:C.clientX,y:C.clientY,rot:a.rot,lx:C.clientX,v:0,moved:0,card:C.target.closest(".card3d"),id:C.pointerId,captured:!1})}),e.addEventListener("pointermove",C=>{if(!y)return;let L=C.clientX-y.x;y.moved=Math.max(y.moved,Math.abs(L)),!y.captured&&y.moved>6&&(e.setPointerCapture(y.id),y.captured=!0);let z=f/(h*.9);a.rot=y.rot-L*z,y.v=-(C.clientX-y.lx)*z,y.lx=C.clientX,x()});let P=C=>{if(!y)return;let L=y;if(y=null,p=performance.now(),C.type==="pointercancel"){B(a.rot);return}if(L.moved<6){L.card?w(Number(L.card.dataset.i)):B(a.rot);return}B(a.rot+L.v*14)};e.addEventListener("pointerup",P),e.addEventListener("pointercancel",P),e.addEventListener("click",C=>{C.target.closest(".card3d")&&C.detail===0&&w(Number(C.target.closest(".card3d").dataset.i))}),e.querySelector(".prev").addEventListener("click",()=>E(-1)),e.querySelector(".next").addEventListener("click",()=>E(1)),e.addEventListener("keydown",C=>{C.key==="ArrowLeft"&&(C.preventDefault(),E(-1)),C.key==="ArrowRight"&&(C.preventDefault(),E(1)),C.key==="Enter"&&C.target===e&&w(A)}),new IntersectionObserver(([C])=>{g=C.isIntersecting},{threshold:.3}).observe(e),r||setInterval(()=>{g&&!y&&o.hidden&&performance.now()-p>4500&&!Kt.isTweening(a)&&B(a.rot+f,1.4)},3200),document.querySelectorAll(".filters .pill").forEach(C=>C.addEventListener("click",()=>{document.querySelectorAll(".filters .pill").forEach(L=>L.classList.toggle("on",L===C)),p=performance.now(),Kt.to(c,{opacity:0,duration:.25,onComplete:()=>_(C.dataset.cat)})}));let U=o.querySelector("img"),v=o.querySelector("figcaption");function w(C){let L=l[C];if(!L)return;U.src=L.img,U.alt=L.title,v.innerHTML="",v.append(document.createTextNode(L.title));let z=document.createElement("small");z.textContent=zc[L.cat],v.append(z),o.hidden=!1,t?.stop(),Kt.fromTo(o,{opacity:0},{opacity:1,duration:.35}),Kt.fromTo(o.querySelector("figure"),{scale:.92,y:20},{scale:1,y:0,duration:.6,ease:"expo.out"}),o.querySelector(".lb-close").focus()}function I(){Kt.to(o,{opacity:0,duration:.25,onComplete:()=>{o.hidden=!0,t?.start(),e.focus({preventScroll:!0})}})}o.addEventListener("click",C=>{(C.target===o||C.target.closest(".lb-close"))&&I()}),document.addEventListener("keydown",C=>{C.key==="Escape"&&!o.hidden&&I()}),window.addEventListener("resize",()=>{M(),x()}),_("all")}var Vg={lat:34.02,lon:-6.84};function Wg({world:r,prefill:t}){let e=r.globe,n=document.getElementById("globe-stage"),i=n.querySelector(".globe-labels"),s=document.querySelector(".dest"),o=document.querySelector(".dest-bar");e.setDestinations(wo),e.attach(n);let a=wo.map(h=>{let A=document.createElement("button");return A.type="button",A.className="glabel",A.textContent=h.name,A.addEventListener("click",()=>f(h.id)),i.append(A),{d:h,el:A,o:-1}}),l=document.createElement("span");l.className="glabel home",l.textContent="Rabat \xB7 Altitude",i.append(l),a.push({d:Vg,el:l,o:-1}),o.innerHTML=wo.map(h=>`<button type="button" class="pill" data-id="${h.id}">${h.name}</button>`).join(""),o.addEventListener("click",h=>{let A=h.target.closest("[data-id]");A&&f(A.dataset.id)});function c(){s.innerHTML=`
      <span class="dest-k">Depuis Rabat \xB7 5 continents</span>
      <h3>O\xF9 allons-nous ?</h3>
      <p>Voyages d'agr\xE9ment, Omra, voyages d'affaires et d\xE9l\xE9gations : choisissez une destination sur le globe, ou faites-le tourner.</p>
      <div class="dest-facts"><div><b>${wo.length}</b><small>Destinations phares</small></div><div><b>1997</b><small>Depuis</small></div><div><b>24/7</b><small>Suivi de dossier</small></div></div>`}let u=null;function f(h){let A=wo.find(p=>p.id===h);if(!A)return;u=h,e.focusOn(A.lat,A.lon),e.setActive(h),a.forEach(p=>p.el.classList.toggle("on",p.d.id===h)),o.querySelectorAll(".pill").forEach(p=>p.classList.toggle("on",p.dataset.id===h));let g=ms(Vg,A);s.innerHTML=`
      <span class="dest-k">${A.region} \xB7 ${A.kind}</span>
      <h3>${A.name}</h3>
      <p>${A.text}</p>
      <div class="dest-facts"><div><b>${gs(g)} km</b><small>Depuis Rabat</small></div><div><b>\u2248 ${Mo(g/820+.5)}</b><small>De vol, hors escale</small></div></div>
      <button type="button" class="btn btn-sand btn-sm dest-go">Demander ce voyage \u2192</button>`,s.querySelector(".dest-go").addEventListener("click",()=>t("Voyage sur-mesure",`Bonjour, je souhaite organiser un voyage \xE0 destination de ${A.name} (${A.kind.toLowerCase()}) au d\xE9part du Maroc.
Dates souhait\xE9es : 
Nombre de voyageurs : 
Merci de me faire une proposition.`)),Kt.fromTo(s.children,{opacity:0,y:12},{opacity:1,y:0,duration:.55,stagger:.04,ease:"power3.out"})}c();let d=!0;return function(A){let g=A.ga>.02;if(g!==d&&(d=g,i.style.display=g?"":"none"),!g)return;let p=n.getBoundingClientRect();p.bottom<0||p.top>innerHeight||a.forEach(m=>{let M=e.project(m.d.lat,m.d.lon),_=Math.max(0,Math.min(1,(M.facing-.08)/.25))*A.ga,x=Math.round(_*20)/20;x!==m.o&&(m.o=x,m.el.style.opacity=x,m.el.style.pointerEvents=x>.3?"auto":"none"),m.el.style.transform=`translate3d(${(M.x-p.left).toFixed(1)}px, ${(M.y-p.top).toFixed(1)}px, 0) translate(-50%, -150%)`})}}Kt.registerPlugin(Yt);"scrollRestoration"in history&&(history.scrollRestoration="manual");var Vc=r=>window.matchMedia(r).matches,Qd=Vc("(prefers-reduced-motion: reduce)"),G1=Vc("(max-width: 900px)"),qg=G1||Vc("(pointer: coarse)")||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,qe=(r,t=document)=>t.querySelector(r),Tr=(r,t=document)=>[...t.querySelectorAll(r)],Hc=(()=>{let r=qe(".loader-bar span"),t=qe(".loader-pct"),e=0,n=0,i=!1,s,o=new Promise(c=>{s=c}),a=performance.now(),l=()=>{let c=Math.min(1,(performance.now()-a)/1400);if(n+=(Math.min(e,c)-n)*.12,e>=1&&c>=1&&n>.985&&(n=1),r.style.width=`${n*100}%`,t.textContent=`${Math.round(n*100)} %`,n>=1&&!i){i=!0,s();return}i||requestAnimationFrame(l)};return requestAnimationFrame(l),setTimeout(()=>{e=1},8e3),{add:c=>{e=Math.min(1,e+c)},finished:o}})(),xi=null;Qd||(xi=new Sl({lerp:.085,wheelMultiplier:.9,touchMultiplier:1.4}),xi.on("scroll",Yt.update),Kt.ticker.add(r=>xi.raf(r*1e3)),Kt.ticker.lagSmoothing(0),xi.stop());function kd(r,t){let e=typeof r=="string"?qe(r):r;e&&(j1(),xi?xi.scrollTo(e,{duration:1.8,easing:n=>1-Math.pow(1-n,4),onComplete:t}):(e.scrollIntoView({behavior:"auto"}),t?.()))}document.addEventListener("click",r=>{let t=r.target.closest('a[href^="#"]');if(!t)return;let e=t.getAttribute("href");e.length<2||(r.preventDefault(),kd(e))});var li=null;try{li=Eg(qe("#world"),{lowPower:qg,reducedMotion:Qd})}catch(r){console.warn("WebGL indisponible",r),document.body.classList.add("no-webgl")}var Gd=Tr("main > .sec"),Nd=Gd.map(r=>Number(r.dataset.alt)||0),So=[];function Od(){let r=innerHeight,t=document.documentElement.scrollHeight-r;So=Gd.map(e=>{let n=e.getBoundingClientRect(),i=n.top+scrollY,s=i+n.height,o=i+r*.5,a=s-r*.5;return o>a&&(o=a=(i+s)/2),a=Math.min(a,t+r*.5),o=Math.min(o,a),[o,a]})}function Jg(r){let t=r+innerHeight*.5;if(t<=So[0][1])return 0;for(let e=0;e<So.length;e++){let[n,i]=So[e];if(t>=n&&t<=i)return e;let s=So[e+1];if(s&&t>i&&t<s[0])return e+(t-i)/(s[0]-i)}return So.length-1}var V1=qe(".alti"),W1=qe(".alti-val"),X1=qe(".alti-fill"),Y1=qe(".alti-place"),q1=qe(".alti-coord"),J1=Math.log(35786001);function K1(r){let t=Math.max(0,Math.min(Nd.length-2,Math.floor(r))),e=r-t,n=Math.log(Nd[t]+1),i=Math.log(Nd[t+1]+1);return Math.exp(n+(i-n)*Math.min(1,Math.max(0,e)))-1}var Z1=r=>(r>=1e5?`${Math.round(r/1e3).toLocaleString("fr-FR")} km`:`${Math.round(r).toLocaleString("fr-FR")} m`).replace(/[  ]/g,"\u2009"),Xg=-1;function Kg(r){let t=K1(r);W1.textContent=Z1(t),X1.style.height=`${Math.log(t+1)/J1*100}%`;let e=Math.round(r);if(e!==Xg){Xg=e;let n=Gd[e];Y1.textContent=n.dataset.place,q1.textContent=n.dataset.coord,Tr(".nav-links a").forEach(i=>i.classList.toggle("on",i.getAttribute("href")===`#${n.id}`))}}var Qc=qe("#nav"),Hd=qe(".burger"),Fa=qe("#menu");function j1(){Fa.hidden||(Fa.hidden=!0,Hd.setAttribute("aria-expanded","false"),xi?.start())}Hd.addEventListener("click",()=>{let r=Fa.hidden;Fa.hidden=!r,Hd.setAttribute("aria-expanded",String(r)),r?(xi?.stop(),Kt.from(Tr("#menu nav a"),{y:30,opacity:0,stagger:.05,duration:.6,ease:"power3.out"})):xi?.start()});var $1=qe("#partenaires"),zd=0,Zg=!1,jg=!1,Yg=!1;function $g(){let r=Zg||jg;r!==Yg&&(Yg=r,li?.pause(r))}function Gc(){let r=scrollY;Qc.classList.toggle("scrolled",r>40),Qc.classList.toggle("hide",r>700&&r>zd+2&&Fa.hidden),r<zd-2&&Qc.classList.remove("hide"),zd=r;let t=$1.getBoundingClientRect();Qc.classList.toggle("light",t.top<40&&t.bottom>40),V1.classList.toggle("light",t.top<innerHeight/2&&t.bottom>innerHeight/2),Zg=t.top<=0&&t.bottom>=innerHeight,$g();let e=Jg(r);li?.setStage(e),li||Kg(e)}function tS(){let r=Kt.timeline({paused:!0,delay:.1});r.fromTo(".hero-title .line > span",{yPercent:110,y:0},{yPercent:0,duration:1.5,stagger:.12,ease:"expo.out"}).to(".hero .reveal",{opacity:1,y:0,duration:1.1,stagger:.1,ease:"power3.out"},.35).add(()=>qe(".hero-title").classList.add("done"),1.9).from(".hero-foot",{opacity:0,duration:1},.8).from(".nav",{opacity:0,y:-20,duration:1,ease:"power3.out",clearProps:"transform,opacity"},.2).from(".alti",{opacity:0,duration:1.2,ease:"power2.out",clearProps:"opacity"},.5),Tr(".sec:not(.hero) .h2").forEach(i=>{let s=Ld(i);Kt.set(s,{yPercent:110}),Yt.create({trigger:i,start:"top 88%",once:!0,onEnter:()=>Kt.to(s,{yPercent:0,duration:1.2,stagger:.045,ease:"expo.out",onComplete:()=>i.classList.add("done")})})});let t=qe(".manifesto"),e=Ld(t,"w");Kt.to(e.map(i=>i.parentNode),{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:t,start:"top 78%",end:"bottom 42%",scrub:.6}});let n=Tr(".sec:not(.hero) .eyebrow, .sec:not(.hero) .lead, .stat, .values-title, .values-list li, .ticks li, .coords li, .billet-widget, .circuit, .contact-form, .maroc-stage, .filters");return Kt.set(n,{opacity:0,y:36}),Yt.batch(n,{start:"top 90%",once:!0,onEnter:i=>Kt.to(i,{opacity:1,y:0,duration:1.1,stagger:.07,ease:"power3.out",overwrite:!0})}),Tr("[data-count]").forEach(i=>{let s=Number(i.dataset.count),o=i.hasAttribute("data-raw"),a=i.dataset.suffix||"",l={v:o?s-60:0},c=u=>(o?String(Math.round(u)):Math.round(u).toLocaleString("fr-FR").replace(/[  ]/g,"\u2009"))+a;i.textContent=c(l.v),Yt.create({trigger:i,start:"top 92%",once:!0,onEnter:()=>Kt.to(l,{v:s,duration:2.2,ease:"power3.out",onUpdate:()=>{i.textContent=c(l.v)}})})}),r}function eS(){let r=qe(".services-track"),t=qe(".services-progress span"),e=Tr(".svc");Yt.create({trigger:"#services",start:"top 70%",once:!0,onEnter:()=>e.forEach((i,s)=>setTimeout(()=>i.classList.add("in"),s*160))}),Kt.matchMedia().add("(min-width: 901px)",()=>{let i=()=>Math.max(0,r.scrollWidth-innerWidth);Kt.to(r,{x:()=>-i(),ease:"none",scrollTrigger:{trigger:".services-pin",start:"top top",end:()=>`+=${i()}`,pin:!0,scrub:.8,invalidateOnRefresh:!0,anticipatePin:1,onUpdate:s=>{t.style.width=`${s.progress*100}%`}}})})}function nS(){let r=Array.from({length:61},(e,n)=>String(n+1).padStart(2,"0")),t=[r.slice(0,31),r.slice(31)];Tr(".marquee-row").forEach((e,n)=>{let i=t[n].map(s=>`<div class="logo"><img src="images/partners/${s}.webp" alt="Logo partenaire" loading="lazy" decoding="async"></div>`).join("");e.innerHTML=i+i.replace(/alt="Logo partenaire"/g,'alt="" aria-hidden="true"')})}function iS(){let r=qe(".sound"),t=Tg();return r.addEventListener("click",()=>{let e=t.toggle();r.setAttribute("aria-pressed",String(e)),r.setAttribute("aria-label",e?"Couper l'ambiance sonore":"Activer l'ambiance sonore"),r.querySelector("span").textContent=e?"Son on":"Son"}),t}function rS(){li&&(window.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&li.setPointer(r.clientX/innerWidth*2-1,r.clientY/innerHeight*2-1)},{passive:!0}),window.DeviceOrientationEvent&&Vc("(pointer: coarse)")&&window.addEventListener("deviceorientation",r=>{r.gamma!=null&&li.setPointer(Math.max(-1,Math.min(1,r.gamma/30)),Math.max(-1,Math.min(1,(r.beta-45)/30)))},{passive:!0}))}async function sS(){window.scrollTo(0,0),Sg(),nS();let t=Dg({scrollTo:kd}).prefill;Og({lowPower:qg,prefill:t}),Qg({prefill:t}),Gg({reducedMotion:Qd,lenis:xi});let e=iS();rS();let n=qe(".cloud-pass");if(li){let o=Wg({world:li,prefill:t});li.onFrame((a,l)=>{Kg(l),o(a),n.style.opacity=(Math.max(0,1-Math.abs(l-3.55)/.2)*.7).toFixed(3),e.setStage(l)}),li.start()}(document.fonts?.ready||Promise.resolve()).then(()=>Hc.add(.4)),requestAnimationFrame(()=>requestAnimationFrame(()=>Hc.add(.4)));let i=Da.slice(0,4).map(o=>new Promise(a=>{let l=new Image;l.onload=l.onerror=a,l.src=o.img}));Promise.all(i).then(()=>Hc.add(.2)),eS();let s=tS();bg(),Cg(),Yt.addEventListener("refresh",()=>{Od(),Gc()}),window.addEventListener("scroll",Gc,{passive:!0}),window.addEventListener("resize",()=>{Od(),Gc()}),document.addEventListener("visibilitychange",()=>{jg=document.hidden,$g()}),await Hc.finished,document.body.classList.remove("is-loading"),s.play(),xi?.start(),Yt.refresh(),Od(),Gc(),li?.jump(Jg(scrollY)),location.hash.length>1&&qe(location.hash)&&setTimeout(()=>kd(location.hash),400)}sS();})();
