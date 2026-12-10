(()=>{function Di(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function np(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var Un={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ys={duration:.5,overwrite:!1,delay:0},gu,pn,Be,ei=1e8,xe=1/ei,ou=Math.PI*2,c0=ou/4,u0=0,ip=Math.sqrt,h0=Math.cos,f0=Math.sin,Ke=function(t){return typeof t=="string"},ze=function(t){return typeof t=="function"},Li=function(t){return typeof t=="number"},Ya=function(t){return typeof t>"u"},Mi=function(t){return typeof t=="object"},Fn=function(t){return t!==!1},vu=function(){return typeof window<"u"},Oa=function(t){return ze(t)||Ke(t)},rp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,au=/(?:-?\.?\d|\.)+/gi,_u=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,$c=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,xu=/[+-]=-?[.\d]+/,sp=/[^,'"\[\]\s]+/gi,d0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,De,yi,lu,yu,Gn={},Qa={},op,ap=function(t){return(Qa=Lr(t,Gn))&&mn},qa=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Io=function(t,e){return!e&&console.warn(t)},lp=function(t,e){return t&&(Gn[t]=e)&&Qa&&(Qa[t]=e)||Gn},Lo=function(){return 0},p0={suppressEvents:!0,isStart:!0,kill:!1},za={suppressEvents:!0,kill:!1},A0={suppressEvents:!0},wu={},rr=[],cu={},cp,In={},tu={},Jd=30,ka=[],Mu="",Eu=function(t){var e=t[0],n,i;if(Mi(e)||ze(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=ka.length;i--&&!ka[i].targetTest(e););n=ka[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Cu(t[i],n)))||t.splice(i,1);return t},sr=function(t){return t._gsap||Eu(ni(t))[0]._gsap},Su=function(t,e,n){return(n=t[e])&&ze(n)?t[e]():Ya(n)&&t.getAttribute&&t.getAttribute(e)||n},wn=function(t,e){return(t=t.split(",")).forEach(e)||t},ke=function(t){return Math.round(t*1e5)/1e5||0},nn=function(t){return Math.round(t*1e7)/1e7||0},Ur=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},m0=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ga=function(){var t=rr.length,e=rr.slice(0),n,i;for(cu={},rr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},up=function(t,e,n,i){rr.length&&!pn&&Ga(),t.render(e,n,i||pn&&e<0&&(t._initted||t._startAt)),rr.length&&!pn&&Ga()},hp=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(sp).length<2?e:Ke(t)?t.trim():t},fp=function(t){return t},ii=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},g0=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Lr=function(t,e){for(var n in e)t[n]=e[n];return t},Kd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Mi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Va=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Po=function(t){var e=t.parent||De,n=t.keyframes?g0(An(t.keyframes)):ii;if(Fn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},v0=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},dp=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ja=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},or=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Rr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},_0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},uu=function(t,e,n,i){return t._startAt&&(pn?t._startAt.revert(za):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},x0=function r(t){return!t||t._ts&&r(t.parent)},Zd=function(t){return t._repeat?ws(t._tTime,t=t.duration()+t._rDelay)*t:0},ws=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Wa=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ka=function(t){return t._end=nn(t._start+(t._tDur/Math.abs(t._ts||t._rts||xe)||0))},Za=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=nn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ka(t),n._dirty||Rr(n,t)),t},pp=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Wa(t.rawTime(),e),(!e._dur||No(0,e.totalDuration(),n)-e._tTime>xe)&&e.render(n,!0)),Rr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-xe}},wi=function(t,e,n,i){return e.parent&&or(e),e._start=nn((Li(n)?n:n||t!==De?ti(t,n,e):t._time)+e._delay),e._end=nn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),dp(t,e,"_first","_last",t._sort?"_start":0),hu(e)||(t._recent=e),i||pp(t,e),t._ts<0&&Za(t,t._tTime),t},Ap=function(t,e){return(Gn.ScrollTrigger||qa("scrollTrigger",e))&&Gn.ScrollTrigger.create(e,t)},mp=function(t,e,n,i,s){if(Pu(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!pn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&cp!==Ln.frame)return rr.push(t),t._lazy=[s,i],1},y0=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},hu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},w0=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&y0(t)&&!(!t._initted&&hu(t))||(t._ts<0||t._dp._ts<0)&&!hu(t))?0:1,a=t._rDelay,l=0,c,u,h;if(a&&t._repeat&&(l=No(0,t._tDur,e),u=ws(l,a),t._yoyo&&u&1&&(o=1-o),u!==ws(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||pn||i||t._zTime===xe||!e&&t._zTime){if(!t._initted&&mp(t,e,i,n,l))return;for(h=t._zTime,t._zTime=e||(n?xe:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&uu(t,e,n,!0),t._onUpdate&&!n&&Qn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Qn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&or(t,1),!n&&!pn&&(Qn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},M0=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ms=function(t,e,n,i){var s=t._repeat,o=nn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:nn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Za(t,t._tTime=t._tDur*a),t.parent&&Ka(t),n||Rr(t.parent,t),t},jd=function(t){return t instanceof cn?Rr(t):Ms(t,t._dur)},E0={_start:0,endTime:Lo,totalDuration:Lo},ti=function r(t,e,n){var i=t.labels,s=t._recent||E0,o=t.duration()>=ei?s.endTime(!1):t._dur,a,l,c;return Ke(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Ro=function(t,e,n){var i=Li(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Fn(l.vars.inherit)&&l.parent;o.immediateRender=Fn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new We(e[0],o,e[s+1])},ar=function(t,e){return t||t===0?e(t):e},No=function(t,e,n){return n<t?t:n>e?e:n},un=function(t,e){return!Ke(t)||!(e=d0.exec(t))?"":e[1]},S0=function(t,e,n){return ar(n,function(i){return No(t,e,i)})},fu=[].slice,gp=function(t,e){return t&&Mi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Mi(t[0]))&&!t.nodeType&&t!==yi},b0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Ke(i)&&!e||gp(i,1)?(s=n).push.apply(s,ni(i)):n.push(i)})||n},ni=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):Ke(t)&&!n&&(lu||!Es())?fu.call((e||yu).querySelectorAll(t),0):An(t)?b0(t,n):gp(t)?fu.call(t,0):t?[t]:[]},du=function(t){return t=ni(t)[0]||Io("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return ni(e,n.querySelectorAll?n:n===t?Io("Invalid scope")||yu.createElement("div"):t)}},vp=function(t){return t.sort(function(){return .5-Math.random()})},_p=function(t){if(ze(t))return t;var e=Mi(t)?t:{each:t},n=Dr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,h=i;return Ke(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,A){var g=(A||e).length,p=o[g],m,M,_,x,B,E,w,R,N;if(!p){if(N=e.grid==="auto"?0:(e.grid||[1,ei])[1],!N){for(w=-ei;w<(w=A[N++].getBoundingClientRect().left)&&N<g;);N<g&&N--}for(p=o[g]=[],m=l?Math.min(N,g)*u-.5:i%N,M=N===ei?0:l?g*h/N-.5:i/N|0,w=0,R=ei,E=0;E<g;E++)_=E%N-m,x=M-(E/N|0),p[E]=B=c?Math.abs(c==="y"?x:_):ip(_*_+x*x),B>w&&(w=B),B<R&&(R=B);i==="random"&&vp(p),p.max=w-R,p.min=R,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(N>g?g-1:c?c==="y"?g/N:N:Math.max(N,g/N))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=un(e.amount||e.each)||0,n=n&&g<0?Tp(n):n}return g=(p[d]-p.min)/p.max||0,nn(p.b+(n?n(g):g)*p.v)+p.u}},pu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=nn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Li(n)?0:un(n))}},xp=function(t,e){var n=An(t),i,s;return!n&&Mi(t)&&(i=n=t.radius||ei,t.values?(t=ni(t.values),(s=!Li(t[0]))&&(i*=i)):t=pu(t.increment)),ar(e,n?ze(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ei,u=0,h=t.length,d,f;h--;)s?(d=t[h].x-a,f=t[h].y-l,d=d*d+f*f):d=Math.abs(t[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?t[u]:o,s||u===o||Li(o)?u:u+un(o)}:pu(t))},yp=function(t,e,n,i){return ar(An(t)?!e:n===!0?!!(n=0):!i,function(){return An(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},C0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},T0=function(t,e){return function(n){return t(parseFloat(n))+(e||un(n))}},B0=function(t,e,n){return Mp(t,e,0,1,n)},wp=function(t,e,n){return ar(n,function(i){return t[~~e(i)]})},P0=function r(t,e,n){var i=e-t;return An(t)?wp(t,r(0,t.length),e):ar(n,function(s){return(i+(s-t)%i)%i+t})},R0=function r(t,e,n){var i=e-t,s=i*2;return An(t)?wp(t,r(0,t.length-1),e):ar(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Ss=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?sp:au),n+=t.substr(e,i-e)+yp(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Mp=function(t,e,n,i,s){var o=e-t,a=i-n;return ar(s,function(l){return n+((l-t)/o*a||0)})},D0=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=Ke(t),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(An(t)&&!An(e)){for(u=[],h=t.length,d=h-2,c=1;c<h;c++)u.push(r(t[c-1],t[c]));h--,s=function(A){A*=h;var g=Math.min(d,~~A);return u[g](A-g)},n=e}else i||(t=Lr(An(t)?[]:{},t));if(!u){for(l in e)Tu.call(a,t,l,"get",e[l]);s=function(A){return Iu(A,a)||(o?t.p:t)}}}return ar(n,s)},$d=function(t,e,n){var i=t.labels,s=ei,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Qn=function(t,e,n){var i=t.vars,s=i[e],o=Be,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&rr.length&&Ga(),a&&(Be=a),u=l?s.apply(c,l):s.call(c),Be=o,u},To=function(t){return or(t),t.scrollTrigger&&t.scrollTrigger.kill(!!pn),t.progress()<1&&Qn(t,"onInterrupt"),t},xs,Ep=[],Sp=function(t){if(t)if(t=!t.name&&t.default||t,vu()||t.headless){var e=t.name,n=ze(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Lo,render:Iu,add:Tu,kill:q0,modifier:Y0,rawVars:0},o={targetTest:0,get:0,getSetter:ja,aliases:{},register:0};if(Es(),t!==i){if(In[e])return;ii(i,ii(Va(t,s),o)),Lr(i.prototype,Lr(s,Va(t,o))),In[i.prop=e]=i,t.targetTest&&(ka.push(i),wu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}lp(e,i),t.register&&t.register(mn,i,Mn)}else Ep.push(t)},_e=255,Bo={aqua:[0,_e,_e],lime:[0,_e,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,_e],navy:[0,0,128],white:[_e,_e,_e],olive:[128,128,0],yellow:[_e,_e,0],orange:[_e,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[_e,0,0],pink:[_e,192,203],cyan:[0,_e,_e],transparent:[_e,_e,_e,0]},eu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*_e+.5|0},bp=function(t,e,n){var i=t?Li(t)?[t>>16,t>>8&_e,t&_e]:0:Bo.black,s,o,a,l,c,u,h,d,f,A;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Bo[t])i=Bo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&_e,i&_e,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&_e,t&_e]}else if(t.substr(0,3)==="hsl"){if(i=A=t.match(au),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=eu(l+1/3,s,o),i[1]=eu(l,s,o),i[2]=eu(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(_u),n&&i.length<4&&(i[3]=1),i}else i=t.match(au)||Bo.transparent;i=i.map(Number)}return e&&!A&&(s=i[0]/_e,o=i[1]/_e,a=i[2]/_e,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Cp=function(t){var e=[],n=[],i=-1;return t.split(Ii).forEach(function(s){var o=s.match(Fr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},tp=function(t,e,n){var i="",s=(t+i).match(Ii),o=e?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return t;if(s=s.map(function(d){return(d=bp(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Cp(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Ii,"1").split(Fr),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Ii),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Ii=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Bo)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),I0=/hsl[a]?\(/,bu=function(t){var e=t.join(" "),n;if(Ii.lastIndex=0,Ii.test(e))return n=I0.test(e),t[1]=tp(t[1],n),t[0]=tp(t[0],n,Cp(t[1])),!0},Fo,Ln=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,A=function g(p){var m=r()-i,M=p===!0,_,x,B,E;if((m>t||m<0)&&(n+=m-e),i+=m,B=i-n,_=B-o,(_>0||M)&&(E=++h.frame,d=B-h.time*1e3,h.time=B=B/1e3,o+=_+(_>=s?4:s-_),x=1),M||(l=c(g)),x)for(f=0;f<a.length;f++)a[f](B,d,E,p)};return h={time:0,frame:0,tick:function(){A(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){op&&(!lu&&vu()&&(yi=lu=window,yu=yi.document||{},Gn.gsap=mn,(yi.gsapVersions||(yi.gsapVersions=[])).push(mn.version),ap(Qa||yi.GreenSockGlobals||!yi.gsap&&yi||{}),Ep.forEach(Sp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Fo=1,A(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Fo=0,c=Lo},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,M){var _=m?function(x,B,E,w){p(x,B,E,w),h.remove(_)}:p;return h.remove(p),a[M?"unshift":"push"](_),Es(),_},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},h}(),Es=function(){return!Fo&&Ln.wake()},le={},L0=/^[\d.\-M][\d.\-,\s]/,F0=/["']/g,U0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(F0,"").trim():+c,i=l.substr(a+1).trim();return e},N0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},O0=function(t){var e=(t+"").split("("),n=le[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[U0(e[1])]:N0(t).split(",").map(hp)):le._CE&&L0.test(t)?le._CE("",t):n},Tp=function(t){return function(e){return 1-t(1-e)}},Bp=function r(t,e){for(var n=t._first,i;n;)n instanceof cn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Dr=function(t,e){return t&&(ze(t)?t:le[t]||O0(t))||e},Nr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return wn(t,function(a){le[a]=Gn[a]=s,le[o=a.toLowerCase()]=n;for(var l in s)le[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=le[a+"."+l]=s[l]}),s},Pp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},nu=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/ou*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*f0((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Pp(a);return s=ou/s,l.config=function(c,u){return r(t,c,u)},l},iu=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Pp(n);return i.config=function(s){return r(t,s)},i};wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Nr(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});le.Linear.easeNone=le.none=le.Linear.easeIn;Nr("Elastic",nu("in"),nu("out"),nu());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Nr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Nr("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Nr("Circ",function(r){return-(ip(1-r*r)-1)});Nr("Sine",function(r){return r===1?1:-h0(r*c0)+1});Nr("Back",iu("in"),iu("out"),iu());le.SteppedEase=le.steps=Gn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-xe;return function(a){return((i*No(0,o,a)|0)+s)*n}}};ys.ease=le["quad.out"];wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Mu+=r+","+r+"Params,"});var Cu=function(t,e){this.id=u0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Su,this.set=e?e.getSetter:ja},Uo=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ms(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),Fo||Ln.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ms(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Es(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Za(this,n),!s._dp||s.parent||pp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&wi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===xe||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),up(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Zd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Zd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ws(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-xe?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Wa(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-xe?0:this._rts,this.totalTime(No(-Math.abs(this._delay),this._tDur,s),i!==!1),Ka(this),_0(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Es(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==xe&&(this._tTime-=xe)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&wi(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Fn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wa(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=A0);var i=pn;return pn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),pn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,jd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,jd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ti(this,n),Fn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Fn(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-xe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-xe)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=ze(n)?n:fp,a=function(){var c=i.then;i.then=null,ze(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){To(this)},r}();ii(Uo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xe,_prom:0,_ps:!1,_rts:1});var cn=function(r){np(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Fn(n.sortChildren),De&&wi(n.parent||De,Di(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Ap(Di(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Ro(0,arguments,this),this},e.from=function(i,s,o){return Ro(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Ro(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Po(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new We(i,s,ti(this,o),1),this},e.call=function(i,s,o){return wi(this,We.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new We(i,o,ti(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Po(o).immediateRender=Fn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,Po(a).immediateRender=Fn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:nn(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,A,g,p,m,M,_,x,B,E,w;if(this!==De&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,_=this._ts,m=!_,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(d=nn(u%p),u===l?(g=this._repeat,d=c):(g=~~(u/p),g&&g===u/p&&(d=c,g--),d>c&&(d=c)),B=ws(this._tTime,p),!a&&this._tTime&&B!==g&&this._tTime-B*p-this._dur<=0&&(B=g),E&&g&1&&(d=c-d,w=1),g!==B&&!this._lock){var R=E&&B&1,N=R===(E&&g&1);if(g<B&&(R=!R),a=R?0:u%c?c:u,this._lock=1,this.render(a||(w?0:nn(g*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Qn(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,N&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Bp(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=M0(this,nn(a),nn(d)),M&&(u-=d-(d=M._start))),this._tTime=u,this._time=d,this._act=!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!g&&(Qn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(A=f._next,(f._act||d>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!m){M=0,A&&(u+=this._zTime=-xe);break}}f=A}else{f=this._last;for(var v=i<0?i:d;f;){if(A=f._prev,(f._act||v<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(v-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(v-f._start)*f._ts,s,o||pn&&(f._initted||f._startAt)),d!==this._time||!this._ts&&!m){M=0,A&&(u+=this._zTime=v?-xe:xe);break}}f=A}}if(M&&!s&&(this.pause(),M.render(d>=a?0:-xe)._zTime=d>=a?1:-1,this._ts))return this._start=x,Ka(this),this.render(i,s,o);this._onUpdate&&!s&&Qn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&or(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Qn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Li(s)||(s=ti(this,s,i)),!(i instanceof Uo)){if(An(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Ke(i))return this.addLabel(i,s);if(ze(i))i=We.delayedCall(0,i);else return this}return this!==i?wi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof We?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return Ke(i)?this.removeLabel(i):ze(i)?this.killTweensOf(i):(Ja(this,i),i===this._recent&&(this._recent=this._last),Rr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(Ln.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=ti(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=We.delayedCall(0,s||Lo,o);return a.data="isPause",this._hasPause=1,wi(this,a,ti(this,i))},e.removePause=function(i){var s=this._first;for(i=ti(this,i);s;)s._start===i&&s.data==="isPause"&&or(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ir!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=ni(i),l=this._first,c=Li(s),u;l;)l instanceof We?m0(l._targets,a)&&(c?(!ir||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=ti(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,A=We.to(o,ii({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||xe,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());A._dur!==p&&Ms(A,p,0,1).render(A._time,!0,!0),f=1}u&&u.apply(A,h||[])}},s));return d?A.render(0):A},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ii({startAt:{time:ti(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),$d(this,ti(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),$d(this,ti(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+xe)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Rr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Rr(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=ei,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,wi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Ms(o,o===De&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(De._ts&&(up(De,Wa(i,De)),cp=Ln.frame),Ln.frame>=Jd){Jd+=Un.autoSleep||120;var s=De._first;if((!s||!s._ts)&&Un.autoSleep&&Ln._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ln.sleep()}}},t}(Uo);ii(cn.prototype,{_lock:0,_hasPause:0,_forcing:0});var z0=function(t,e,n,i,s,o,a){var l=new Mn(this._pt,t,e,0,1,Du,null,s),c=0,u=0,h,d,f,A,g,p,m,M;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Ss(i)),o&&(M=[n,i],o(M,t,e),n=M[0],i=M[1]),d=n.match($c)||[];h=$c.exec(i);)A=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),A!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:A.charAt(1)==="="?Ur(p,A)-p:parseFloat(A)-p,m:f&&f<4?Math.round:0},c=$c.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(xu.test(i)||m)&&(l.e=0),this._pt=l,l},Tu=function(t,e,n,i,s,o,a,l,c,u){ze(i)&&(i=i(s||0,t,o));var h=t[e],d=n!=="get"?n:ze(h)?c?t[e.indexOf("set")||!ze(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,f=ze(h)?c?V0:Ip:Ru,A;if(Ke(i)&&(~i.indexOf("random(")&&(i=Ss(i)),i.charAt(1)==="="&&(A=Ur(d,i)+(un(d)||0),(A||A===0)&&(i=A))),!u||d!==i||Au)return!isNaN(d*i)&&i!==""?(A=new Mn(this._pt,t,e,+d||0,i-(d||0),typeof h=="boolean"?X0:Lp,0,f),c&&(A.fp=c),a&&A.modifier(a,this,t),this._pt=A):(!h&&!(e in t)&&qa(e,i),z0.call(this,t,e,d,i,f,l||Un.stringFilter,c))},k0=function(t,e,n,i,s){if(ze(t)&&(t=Do(t,s,e,n,i)),!Mi(t)||t.style&&t.nodeType||An(t)||rp(t))return Ke(t)?Do(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Do(t[a],s,e,n,i);return o},Bu=function(t,e,n,i,s,o){var a,l,c,u;if(In[t]&&(a=new In[t]).init(s,a.rawVars?e[t]:k0(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Mn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==xs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ir,Au,Pu=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,A=t._dur,g=t._startAt,p=t._targets,m=t.parent,M=m&&m.data==="nested"?m.vars.targets:p,_=t._overwrite==="auto"&&!gu,x=t.timeline,B,E,w,R,N,v,y,D,T,I,O,U,H;if(x&&(!d||!s)&&(s="none"),t._ease=Dr(s,ys.ease),t._yEase=h?Tp(Dr(h===!0?s:h,ys.ease)):0,h&&t._yoyo&&!t._repeat&&(h=t._yEase,t._yEase=t._ease,t._ease=h),t._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(D=p[0]?sr(p[0]).harness:0,U=D&&i[D.prop],B=Va(i,wu),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&A?za:p0),g._lazy=0),o){if(or(t._startAt=We.set(p,ii({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&Fn(l),startAt:null,delay:0,onUpdate:c&&function(){return Qn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(pn||!a&&!f)&&t._startAt.revert(za),a&&A&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&A&&!g){if(e&&(a=!1),w=ii({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Fn(l),immediateRender:a,stagger:0,parent:m},B),U&&(w[D.prop]=U),or(t._startAt=We.set(p,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(pn?t._startAt.revert(za):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,xe,xe);else if(!e)return}for(t._pt=t._ptCache=0,l=A&&Fn(l)||l&&!A,E=0;E<p.length;E++){if(N=p[E],y=N._gsap||Eu(p)[E]._gsap,t._ptLookup[E]=I={},cu[y.id]&&rr.length&&Ga(),O=M===p?E:M.indexOf(N),D&&(T=new D).init(N,U||B,t,O,M)!==!1&&(t._pt=R=new Mn(t._pt,N,T.name,0,1,T.render,T,0,T.priority),T._props.forEach(function(G){I[G]=R}),T.priority&&(v=1)),!D||U)for(w in B)In[w]&&(T=Bu(w,B,t,O,N,M))?T.priority&&(v=1):I[w]=R=Tu.call(t,N,w,"get",B[w],O,M,0,i.stringFilter);t._op&&t._op[E]&&t.kill(N,t._op[E]),_&&t._pt&&(ir=t,De.killTweensOf(N,I,t.globalTime(e)),H=!t.parent,ir=0),t._pt&&l&&(cu[y.id]=1)}v&&Lu(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,d&&e<=0&&x.render(ei,!0,!0)},H0=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,h,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(u=d[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Au=1,t.vars[e]="+=0",Pu(t,a),Au=0,l?Io(e+" not eligible for reset"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=ke(n)+un(h.e)),h.b&&(h.b=u.s+un(h.b))},Q0=function(t,e){var n=t[0]?sr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Lr({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},G0=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(An(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Do=function(t,e,n,i,s){return ze(t)?t.call(e,n,i,s):Ke(t)&&~t.indexOf("random(")?Ss(t):t},Rp=Mu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Dp={};wn(Rp+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Dp[r]=1});var We=function(r){np(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Po(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,A=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,M=i.parent||De,_=(An(n)||rp(n)?Li(n[0]):"length"in i)?[n]:ni(n),x,B,E,w,R,N,v,y;if(a._targets=_.length?Eu(_):Io("GSAP target "+n+" not found. https://gsap.com",!Un.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,A||d||Oa(c)||Oa(u)){if(i=a.vars,x=a.timeline=new cn({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:_}),x.kill(),x.parent=x._dp=Di(a),x._start=0,d||Oa(c)||Oa(u)){if(w=_.length,v=d&&_p(d),Mi(d))for(R in d)~Rp.indexOf(R)&&(y||(y={}),y[R]=d[R]);for(B=0;B<w;B++)E=Va(i,Dp),E.stagger=0,m&&(E.yoyoEase=m),y&&Lr(E,y),N=_[B],E.duration=+Do(c,Di(a),B,N,_),E.delay=(+Do(u,Di(a),B,N,_)||0)-a._delay,!d&&w===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),x.to(N,E,v?v(B,N,_):0),x._ease=le.none;x.duration()?c=u=0:a.timeline=0}else if(A){Po(ii(x.vars.defaults,{ease:"none"})),x._ease=Dr(A.ease||i.ease||"none");var D=0,T,I,O;if(An(A))A.forEach(function(U){return x.to(_,U,">")}),x.duration();else{E={};for(R in A)R==="ease"||R==="easeEach"||G0(R,A[R],E,A.easeEach);for(R in E)for(T=E[R].sort(function(U,H){return U.t-H.t}),D=0,B=0;B<T.length;B++)I=T[B],O={ease:I.e,duration:(I.t-(B?T[B-1].t:0))/100*c},O[R]=I.v,x.to(_,O,D),D+=O.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!gu&&(ir=Di(a),De.killTweensOf(_),ir=0),wi(M,Di(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!A&&a._start===nn(M._time)&&Fn(h)&&x0(Di(a))&&M.data!=="nested")&&(a._tTime=-xe,a.render(Math.max(0,-u)||0)),p&&Ap(Di(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-xe&&!u?l:i<xe?0:i,d,f,A,g,p,m,M,_,x;if(!c)w0(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=h,_=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=nn(h%g),h===l?(A=this._repeat,d=c):(A=~~(h/g),A&&A===nn(h/g)&&(d=c,A--),d>c&&(d=c)),m=this._yoyo&&A&1,m&&(x=this._yEase,d=c-d),p=ws(this._tTime,g),d===a&&!o&&this._initted&&A===p)return this._tTime=h,this;A!==p&&(_&&this._yEase&&Bp(_,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(nn(g*A),!0).invalidate()._lock=0))}if(!this._initted){if(mp(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&A!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(x||this._ease)(d/c),this._from&&(this.ratio=M=1-M),d&&!a&&!s&&!A&&(Qn(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;_&&_.render(i<0?i:_._dur*_._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&uu(this,i,s,o),Qn(this,"onUpdate")),this._repeat&&A!==p&&this.vars.onRepeat&&!s&&this.parent&&Qn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&uu(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&or(this,1),!s&&!(u&&!a)&&(h||a||m)&&(Qn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Fo||Ln.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Pu(this,c),u=this._ease(c/this._dur),H0(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Za(this,0),this.parent||dp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?To(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ir&&ir.vars.overwrite!==!0)._first||To(this),this.parent&&o!==this.timeline.totalDuration()&&Ms(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?ni(i):a,c=this._ptLookup,u=this._pt,h,d,f,A,g,p,m;if((!s||s==="all")&&v0(a,l))return s==="all"&&(this._pt=0),To(this);for(h=this._op=this._op||[],s!=="all"&&(Ke(s)&&(g={},wn(s,function(M){return g[M]=1}),s=g),s=Q0(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(h[m]=s,A=d,f={}):(f=h[m]=h[m]||{},A=s);for(g in A)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Ja(this,p,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&To(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Ro(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Ro(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return De.killTweensOf(i,s,o)},t}(Uo);ii(We.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});wn("staggerTo,staggerFrom,staggerFromTo",function(r){We[r]=function(){var t=new cn,e=fu.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Ru=function(t,e,n){return t[e]=n},Ip=function(t,e,n){return t[e](n)},V0=function(t,e,n,i){return t[e](i.fp,n)},W0=function(t,e,n){return t.setAttribute(e,n)},ja=function(t,e){return ze(t[e])?Ip:Ya(t[e])&&t.setAttribute?W0:Ru},Lp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},X0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Du=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Iu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Y0=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},q0=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ja(this,e,"_pt"):e.dep||(n=1),e=i;return!n},J0=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Lu=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Mn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Lp,this.d=l||this,this.set=c||Ru,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=J0,this.m=n,this.mt=s,this.tween=i},r}();wn(Mu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return wu[r]=1});Gn.TweenMax=Gn.TweenLite=We;Gn.TimelineLite=Gn.TimelineMax=cn;De=new cn({sortChildren:!1,defaults:ys,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Un.stringFilter=bu;var Ir=[],Ha={},K0=[],ep=0,Z0=0,ru=function(t){return(Ha[t]||K0).map(function(e){return e()})},mu=function(){var t=Date.now(),e=[];t-ep>2&&(ru("matchMediaInit"),Ir.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=yi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),ru("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ep=t,ru("matchMedia"))},Fp=function(){function r(e,n){this.selector=n&&du(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Z0++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){ze(n)&&(s=i,i=n,n=ze);var o=this,a=function(){var c=Be,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=du(s)),Be=o,h=i.apply(o,arguments),ze(h)&&o._r.push(h),Be=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===ze?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Be;Be=null,n(this),Be=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof We&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof cn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof We)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ir.length;o--;)Ir[o].id===this.id&&Ir.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),j0=function(){function r(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Mi(n)||(n={matches:n});var o=new Fp(0,s||this.scope),a=o.conditions={},l,c,u;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=yi.matchMedia(n[c]),l&&(Ir.indexOf(o)<0&&Ir.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(mu):l.addEventListener("change",mu)));return u&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Xa={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Sp(i)})},timeline:function(t){return new cn(t)},getTweensOf:function(t,e){return De.getTweensOf(t,e)},getProperty:function(t,e,n,i){Ke(t)&&(t=ni(t)[0]);var s=sr(t||{}).get,o=n?fp:hp;return n==="native"&&(n=""),t&&(e?o((In[e]&&In[e].get||s)(t,e,n,i)):function(a,l,c){return o((In[a]&&In[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=ni(t),t.length>1){var i=t.map(function(u){return mn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}t=t[0]||{};var o=In[e],a=sr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var h=new o;xs._pt=0,h.init(t,n?u+n:u,xs,0,[t]),h.render(1,h),xs._pt&&Iu(1,xs)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=mn.to(t,Lr((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return De.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Dr(t.ease,ys.ease)),Kd(ys,t||{})},config:function(t){return Kd(Un,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!In[a]&&!Gn[a]&&Io(e+" effect requires "+a+" plugin.")}),tu[e]=function(a,l,c){return n(ni(a),ii(l||{},s),c)},o&&(cn.prototype[e]=function(a,l,c){return this.add(tu[e](a,Mi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){le[t]=Dr(e)},parseEase:function(t,e){return arguments.length?Dr(t,e):le},getById:function(t){return De.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new cn(t),i,s;for(n.smoothChildTiming=Fn(t.smoothChildTiming),De.remove(n),n._dp=0,n._time=n._tTime=De._time,i=De._first;i;)s=i._next,(e||!(!i._dur&&i instanceof We&&i.vars.onComplete===i._targets[0]))&&wi(n,i,i._start-i._delay),i=s;return wi(De,n,0),n},context:function(t,e){return t?new Fp(t,e):Be},matchMedia:function(t){return new j0(t)},matchMediaRefresh:function(){return Ir.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||mu()},addEventListener:function(t,e){var n=Ha[t]||(Ha[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ha[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:P0,wrapYoyo:R0,distribute:_p,random:yp,snap:xp,normalize:B0,getUnit:un,clamp:S0,splitColor:bp,toArray:ni,selector:du,mapRange:Mp,pipe:C0,unitize:T0,interpolate:D0,shuffle:vp},install:ap,effects:tu,ticker:Ln,updateRoot:cn.updateRoot,plugins:In,globalTimeline:De,core:{PropTween:Mn,globals:lp,Tween:We,Timeline:cn,Animation:Uo,getCache:sr,_removeLinkedListItem:Ja,reverting:function(){return pn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return gu=t}}};wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Xa[r]=We[r]});Ln.add(cn.updateRoot);xs=Xa.to({},{duration:0});var $0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},tv=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=$0(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},su=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Ke(s)&&(l={},wn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}tv(a,s)}}}},mn=Xa.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)pn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},su("roundProps",pu),su("modifiers"),su("snap",xp))||Xa;We.version=cn.version=mn.version="3.12.5";op=1;vu()&&Es();var ev=le.Power0,nv=le.Power1,iv=le.Power2,rv=le.Power3,sv=le.Power4,ov=le.Linear,av=le.Quad,lv=le.Cubic,cv=le.Quart,uv=le.Quint,hv=le.Strong,fv=le.Elastic,dv=le.Back,pv=le.SteppedEase,Av=le.Bounce,mv=le.Sine,gv=le.Expo,vv=le.Circ;var Up,lr,Cs,Hu,Hr,_v,Np,Qu,xv=function(){return typeof window<"u"},Ui={},kr=180/Math.PI,Ts=Math.PI/180,bs=Math.atan2,Op=1e8,Gu=/([A-Z])/g,yv=/(left|right|width|margin|padding|x)/i,wv=/[\s,\(]\S/,Ei={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Nu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Mv=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ev=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Sv=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Wp=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Xp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},bv=function(t,e,n){return t.style[e]=n},Cv=function(t,e,n){return t.style.setProperty(e,n)},Tv=function(t,e,n){return t._gsap[e]=n},Bv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Pv=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Rv=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ie="transform",Nn=Ie+"Origin",Dv=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Ui&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ei[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Fi(i,a)}):this.tfm[t]=o.x?o[t]:Fi(i,t),t===Nn&&(this.tfm.zOrigin=o.zOrigin);else return Ei.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ie)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Nn,e,"")),t=Ie}(s||e)&&this.props.push(t,e,s[t])},Yp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Iv=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Gu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Qu(),(!s||!s.isStart)&&!n[Ie]&&(Yp(n),i.zOrigin&&n[Nn]&&(n[Nn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qp=function(t,e){var n={target:t,props:[],revert:Iv,save:Dv};return t._gsap||mn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},Jp,Ou=function(t,e){var n=lr.createElementNS?lr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):lr.createElement(t);return n&&n.style?n:lr.createElement(t)},Si=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Gu,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Bs(e)||e,1)||""},zp="O,Moz,ms,Ms,Webkit".split(","),Bs=function(t,e,n){var i=e||Hr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(zp[o]+t in s););return o<0?null:(o===3?"ms":o>=0?zp[o]:"")+t},zu=function(){xv()&&window.document&&(Up=window,lr=Up.document,Cs=lr.documentElement,Hr=Ou("div")||{style:{}},_v=Ou("div"),Ie=Bs(Ie),Nn=Ie+"Origin",Hr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Jp=!!Bs("perspective"),Qu=mn.core.reverting,Hu=1)},Fu=function r(t){var e=Ou("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(Cs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),Cs.removeChild(e),this.style.cssText=s,o},kp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Kp=function(t){var e;try{e=t.getBBox()}catch{e=Fu.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Fu||(e=Fu.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+kp(t,["x","cx","x1"])||0,y:+kp(t,["y","cy","y1"])||0,width:0,height:0}:e},Zp=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Kp(t))},Qr=function(t,e){if(e){var n=t.style,i;e in Ui&&e!==Nn&&(e=Ie),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Gu,"-$1").toLowerCase())):n.removeAttribute(e)}},cr=function(t,e,n,i,s,o){var a=new Mn(t._pt,e,n,0,1,o?Xp:Wp);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Hp={deg:1,rad:1,turn:1},Lv={grid:1,flex:1},ur=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Hr.style,l=yv.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",A,g,p,m;if(i===o||!s||Hp[i]||Hp[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),m=t.getCTM&&Zp(t),(f||o==="%")&&(Ui[e]||~e.indexOf("adius")))return A=m?t.getBBox()[l?"width":"height"]:t[u],ke(f?s/A*h:s/100*A);if(a[l?"width":"height"]=h+(d?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===lr||!g.appendChild)&&(g=lr.body),p=g._gsap,p&&f&&p.width&&l&&p.time===Ln.time&&!p.uncache)return ke(s/p.width*h);if(f&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=h+i,A=t[u],M?t.style[e]=M:Qr(t,e)}else(f||o==="%")&&!Lv[Si(g,"display")]&&(a.position=Si(t,"position")),g===t&&(a.position="static"),g.appendChild(Hr),A=Hr[u],g.removeChild(Hr),a.position="absolute";return l&&f&&(p=sr(g),p.time=Ln.time,p.width=g[u]),ke(d?A*s/h:A&&s?h/A*s:0)},Fi=function(t,e,n,i){var s;return Hu||zu(),e in Ei&&e!=="transform"&&(e=Ei[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ui[e]&&e!=="transform"?(s=ko(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:tl(Si(t,Nn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=$a[e]&&$a[e](t,e,n)||Si(t,e)||Su(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ur(t,e,s,n)+n:s},Fv=function(t,e,n,i){if(!n||n==="none"){var s=Bs(e,t,1),o=s&&Si(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Si(t,"borderTopColor"))}var a=new Mn(this._pt,t.style,e,0,1,Du),l=0,c=0,u,h,d,f,A,g,p,m,M,_,x,B;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Si(t,e)||i,g?t.style[e]=g:Qr(t,e)),u=[n,i],bu(u),n=u[0],i=u[1],d=n.match(Fr)||[],B=i.match(Fr)||[],B.length){for(;h=Fr.exec(i);)p=h[0],M=i.substring(l,h.index),A?A=(A+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(A=1),p!==(g=d[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),p.charAt(1)==="="&&(p=Ur(f,p)+x),m=parseFloat(p),_=p.substr((m+"").length),l=Fr.lastIndex-_.length,_||(_=_||Un.units[e]||x,l===i.length&&(i+=_,a.e+=_)),x!==_&&(f=ur(t,e,g,_)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:m-f,m:A&&A<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Xp:Wp;return xu.test(i)&&(a.e=0),this._pt=a,a},Qp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Uv=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Qp[n]||n,e[1]=Qp[i]||i,e.join(" ")},Nv=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ui[a]&&(l=1,a=a==="transformOrigin"?Nn:Ie),Qr(n,a);l&&(Qr(n,Ie),o&&(o.svg&&n.removeAttribute("transform"),ko(n,1),o.uncache=1,Yp(i)))}},$a={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Mn(t._pt,e,n,0,0,Nv);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},zo=[1,0,0,1,0,0],jp={},$p=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Gp=function(t){var e=Si(t,Ie);return $p(e)?zo:e.substr(7).match(_u).map(ke)},Vu=function(t,e){var n=t._gsap||sr(t),i=t.style,s=Gp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?zo:s):(s===zo&&!t.offsetParent&&t!==Cs&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,Cs.appendChild(t)),s=Gp(t),l?i.display=l:Qr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Cs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ku=function(t,e,n,i,s,o){var a=t._gsap,l=s||Vu(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],A=l[1],g=l[2],p=l[3],m=l[4],M=l[5],_=e.split(" "),x=parseFloat(_[0])||0,B=parseFloat(_[1])||0,E,w,R,N;n?l!==zo&&(w=f*p-A*g)&&(R=x*(p/w)+B*(-g/w)+(g*M-p*m)/w,N=x*(-A/w)+B*(f/w)-(f*M-A*m)/w,x=R,B=N):(E=Kp(t),x=E.x+(~_[0].indexOf("%")?x/100*E.width:x),B=E.y+(~(_[1]||_[0]).indexOf("%")?B/100*E.height:B)),i||i!==!1&&a.smooth?(m=x-c,M=B-u,a.xOffset=h+(m*f+M*g)-m,a.yOffset=d+(m*A+M*p)-M):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=B,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Nn]="0px 0px",o&&(cr(o,a,"xOrigin",c,x),cr(o,a,"yOrigin",u,B),cr(o,a,"xOffset",h,a.xOffset),cr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+B)},ko=function(t,e){var n=t._gsap||new Cu(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Si(t,Nn)||"0",u,h,d,f,A,g,p,m,M,_,x,B,E,w,R,N,v,y,D,T,I,O,U,H,G,rt,L,at,Rt,Lt,Z,J;return u=h=d=g=p=m=M=_=x=0,f=A=1,n.svg=!!(t.getCTM&&Zp(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ie]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ie]!=="none"?l[Ie]:"")),i.scale=i.rotate=i.translate="none"),w=Vu(t,n.svg),n.svg&&(n.uncache?(G=t.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",H=""):H=!e&&t.getAttribute("data-svg-origin"),ku(t,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,w)),B=n.xOrigin||0,E=n.yOrigin||0,w!==zo&&(y=w[0],D=w[1],T=w[2],I=w[3],u=O=w[4],h=U=w[5],w.length===6?(f=Math.sqrt(y*y+D*D),A=Math.sqrt(I*I+T*T),g=y||D?bs(D,y)*kr:0,M=T||I?bs(T,I)*kr+g:0,M&&(A*=Math.abs(Math.cos(M*Ts))),n.svg&&(u-=B-(B*y+E*T),h-=E-(B*D+E*I))):(J=w[6],Lt=w[7],L=w[8],at=w[9],Rt=w[10],Z=w[11],u=w[12],h=w[13],d=w[14],R=bs(J,Rt),p=R*kr,R&&(N=Math.cos(-R),v=Math.sin(-R),H=O*N+L*v,G=U*N+at*v,rt=J*N+Rt*v,L=O*-v+L*N,at=U*-v+at*N,Rt=J*-v+Rt*N,Z=Lt*-v+Z*N,O=H,U=G,J=rt),R=bs(-T,Rt),m=R*kr,R&&(N=Math.cos(-R),v=Math.sin(-R),H=y*N-L*v,G=D*N-at*v,rt=T*N-Rt*v,Z=I*v+Z*N,y=H,D=G,T=rt),R=bs(D,y),g=R*kr,R&&(N=Math.cos(R),v=Math.sin(R),H=y*N+D*v,G=O*N+U*v,D=D*N-y*v,U=U*N-O*v,y=H,O=G),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),f=ke(Math.sqrt(y*y+D*D+T*T)),A=ke(Math.sqrt(U*U+J*J)),R=bs(O,U),M=Math.abs(R)>2e-4?R*kr:0,x=Z?1/(Z<0?-Z:Z):0),n.svg&&(H=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!$p(Si(t,Ie)),H&&t.setAttribute("transform",H))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(A*=-1,M+=M<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=ke(f),n.scaleY=ke(A),n.rotation=ke(g)+a,n.rotationX=ke(p)+a,n.rotationY=ke(m)+a,n.skewX=M+a,n.skewY=_+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Nn]=tl(c)),n.xOffset=n.yOffset=0,n.force3D=Un.force3D,n.renderTransform=n.svg?zv:Jp?tA:Ov,n.uncache=0,n},tl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Uu=function(t,e,n){var i=un(e);return ke(parseFloat(e)+parseFloat(ur(t,"x",n+"px",i)))+i},Ov=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,tA(t,e)},Or="0deg",Oo="0px",zr=") ",tA=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,A=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,M=n.target,_=n.zOrigin,x="",B=m==="auto"&&t&&t!==1||m===!0;if(_&&(h!==Or||u!==Or)){var E=parseFloat(u)*Ts,w=Math.sin(E),R=Math.cos(E),N;E=parseFloat(h)*Ts,N=Math.cos(E),o=Uu(M,o,w*N*-_),a=Uu(M,a,-Math.sin(E)*-_),l=Uu(M,l,R*N*-_+_)}p!==Oo&&(x+="perspective("+p+zr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(B||o!==Oo||a!==Oo||l!==Oo)&&(x+=l!==Oo||B?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+zr),c!==Or&&(x+="rotate("+c+zr),u!==Or&&(x+="rotateY("+u+zr),h!==Or&&(x+="rotateX("+h+zr),(d!==Or||f!==Or)&&(x+="skew("+d+", "+f+zr),(A!==1||g!==1)&&(x+="scale("+A+", "+g+zr),M.style[Ie]=x||"translate(0, 0)"},zv=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,A=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,M=n.forceCSS,_=parseFloat(o),x=parseFloat(a),B,E,w,R,N;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ts,c*=Ts,B=Math.cos(l)*h,E=Math.sin(l)*h,w=Math.sin(l-c)*-d,R=Math.cos(l-c)*d,c&&(u*=Ts,N=Math.tan(c-u),N=Math.sqrt(1+N*N),w*=N,R*=N,u&&(N=Math.tan(u),N=Math.sqrt(1+N*N),B*=N,E*=N)),B=ke(B),E=ke(E),w=ke(w),R=ke(R)):(B=h,R=d,E=w=0),(_&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(_=ur(f,"x",o,"px"),x=ur(f,"y",a,"px")),(A||g||p||m)&&(_=ke(_+A-(A*B+g*w)+p),x=ke(x+g-(A*E+g*R)+m)),(i||s)&&(N=f.getBBox(),_=ke(_+i/100*N.width),x=ke(x+s/100*N.height)),N="matrix("+B+","+E+","+w+","+R+","+_+","+x+")",f.setAttribute("transform",N),M&&(f.style[Ie]=N)},kv=function(t,e,n,i,s){var o=360,a=Ke(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?kr:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*Op)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Op)%o-~~(c/o)*o)),t._pt=d=new Mn(t._pt,e,n,i,c,Mv),d.e=u,d.u="deg",t._props.push(n),d},Vp=function(t,e){for(var n in e)t[n]=e[n];return t},Hv=function(t,e,n){var i=Vp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,A;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ie]=e,a=ko(n,1),Qr(n,Ie),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ie],o[Ie]=e,a=ko(n,1),o[Ie]=c);for(l in Ui)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=un(c),A=un(u),h=f!==A?ur(n,l,c,A):parseFloat(c),d=parseFloat(u),t._pt=new Mn(t._pt,a,l,h,d-h,Nu),t._pt.u=A||0,t._props.push(l));Vp(a,i)};wn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});$a[t>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(A){return Fi(a,A,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(A,g){return f[A]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var Wu={name:"css",register:zu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,h,d,f,A,g,p,m,M,_,x,B,E,w,R;Hu||zu(),this.styles=this.styles||qp(t),R=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(In[g]&&Bu(g,e,n,i,t,s)))){if(f=typeof u,A=$a[g],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ss(u)),A)A(this,t,g,u,n)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",Ii.lastIndex=0,Ii.test(c)||(p=un(c),m=un(u)),m?p!==m&&(c=ur(t,g,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),R.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Ke(c)&&~c.indexOf("random(")&&(c=Ss(c)),un(c+"")||c==="auto"||(c+=Un.units[g]||un(Fi(t,g))||""),(c+"").charAt(1)==="="&&(c=Fi(t,g))):c=Fi(t,g),d=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),h=parseFloat(u),g in Ei&&(g==="autoAlpha"&&(d===1&&Fi(t,"visibility")==="hidden"&&h&&(d=0),R.push("visibility",0,a.visibility),cr(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Ei[g],~g.indexOf(",")&&(g=g.split(",")[0]))),_=g in Ui,_){if(this.styles.save(g),x||(B=t._gsap,B.renderTransform&&!e.parseTransform||ko(t,e.parseTransform),E=e.smoothOrigin!==!1&&B.smooth,x=this._pt=new Mn(this._pt,a,Ie,0,1,B.renderTransform,B,0,-1),x.dep=1),g==="scale")this._pt=new Mn(this._pt,B,"scaleY",B.scaleY,(M?Ur(B.scaleY,M+h):h)-B.scaleY||0,Nu),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(Nn,0,a[Nn]),u=Uv(u),B.svg?ku(t,u,0,E,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==B.zOrigin&&cr(this,B,"zOrigin",B.zOrigin,m),cr(this,a,g,tl(c),tl(u)));continue}else if(g==="svgOrigin"){ku(t,u,1,E,0,this);continue}else if(g in jp){kv(this,B,g,d,M?Ur(d,M+u):u);continue}else if(g==="smoothOrigin"){cr(this,B,"smooth",B.smooth,u);continue}else if(g==="force3D"){B[g]=u;continue}else if(g==="transform"){Hv(this,u,t);continue}}else g in a||(g=Bs(g)||g);if(_||(h||h===0)&&(d||d===0)&&!wv.test(u)&&g in a)p=(c+"").substr((d+"").length),h||(h=0),m=un(u)||(g in Un.units?Un.units[g]:p),p!==m&&(d=ur(t,g,c,m)),this._pt=new Mn(this._pt,_?B:a,g,d,(M?Ur(d,M+h):h)-d,!_&&(m==="px"||g==="zIndex")&&e.autoRound!==!1?Sv:Nu),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=Ev);else if(g in a)Fv.call(this,t,g,c,M?M+u:u);else if(g in t)this.add(t,g,c||t[g],M?M+u:u,i,s);else if(g!=="parseTransform"){qa(g,u);continue}_||(g in a?R.push(g,0,a[g]):R.push(g,1,c||t[g])),o.push(g)}}w&&Lu(this)},render:function(t,e){if(e.tween._time||!Qu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Fi,aliases:Ei,getSetter:function(t,e,n){var i=Ei[e];return i&&i.indexOf(",")<0&&(e=i),e in Ui&&e!==Nn&&(t._gsap.x||Fi(t,"x"))?n&&Np===n?e==="scale"?Bv:Tv:(Np=n||{})&&(e==="scale"?Pv:Rv):t.style&&!Ya(t.style[e])?bv:~e.indexOf("-")?Cv:ja(t,e)},core:{_removeProperty:Qr,_getMatrix:Vu}};mn.utils.checkPrefix=Bs;mn.core.getStyleSaver=qp;(function(r,t,e,n){var i=wn(r+","+t+","+e,function(s){Ui[s]=1});wn(t,function(s){Un.units[s]="deg",jp[s]=1}),Ei[i[13]]=r+","+t,wn(n,function(s){var o=s.split(":");Ei[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Un.units[r]="px"});mn.registerPlugin(Wu);var Yt=mn.registerPlugin(Wu)||mn,ES=Yt.core.Tween;function eA(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Qv(r,t,e){return t&&eA(r.prototype,t),e&&eA(r,e),r}var hn,il,Gv,Vn,hr,fr,Rs,iA,Gr,Qo,rA,Ni,hi,sA,oA=function(){return hn||typeof window<"u"&&(hn=window.gsap)&&hn.registerPlugin&&hn},aA=1,Ps=[],ee=[],fi=[],Go=Date.now,Xu=function(t,e){return e},Vv=function(){var t=Qo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ee),i.push.apply(i,fi),ee=n,fi=i,Xu=function(o,a){return e[o](a)}},zi=function(t,e){return~fi.indexOf(t)&&fi[fi.indexOf(t)+1][e]},Vo=function(t){return!!~rA.indexOf(t)},Sn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},En=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},el="scrollLeft",nl="scrollTop",Yu=function(){return Ni&&Ni.isPressed||ee.cache++},rl=function(t,e){var n=function i(s){if(s||s===0){aA&&(Vn.history.scrollRestoration="manual");var o=Ni&&Ni.isPressed;s=i.v=Math.round(s)||(Ni&&Ni.iOS?1:0),t(s),i.cacheID=ee.cache,o&&Xu("ss",s)}else(e||ee.cache!==i.cacheID||Xu("ref"))&&(i.cacheID=ee.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},gn={s:el,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:rl(function(r){return arguments.length?Vn.scrollTo(r,Xe.sc()):Vn.pageXOffset||hr[el]||fr[el]||Rs[el]||0})},Xe={s:nl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:gn,sc:rl(function(r){return arguments.length?Vn.scrollTo(gn.sc(),r):Vn.pageYOffset||hr[nl]||fr[nl]||Rs[nl]||0})},bn=function(t,e){return(e&&e._ctx&&e._ctx.selector||hn.utils.toArray)(t)[0]||(typeof t=="string"&&hn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Oi=function(t,e){var n=e.s,i=e.sc;Vo(t)&&(t=hr.scrollingElement||fr);var s=ee.indexOf(t),o=i===Xe.sc?1:2;!~s&&(s=ee.push(t)-1),ee[s+o]||Sn(t,"scroll",Yu);var a=ee[s+o],l=a||(ee[s+o]=rl(zi(t,n),!0)||(Vo(t)?i:rl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=hn.getProperty(t,"scrollBehavior")==="smooth"),l},sl=function(t,e,n){var i=t,s=t,o=Go(),a=o,l=e||50,c=Math.max(500,l*3),u=function(A,g){var p=Go();g||p-o>l?(s=i,i=A,a=o,o=p):n?i+=A:i=s+(A-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(A){var g=a,p=s,m=Go();return(A||A===0)&&A!==i&&u(A),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},Ho=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},nA=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},lA=function(){Qo=hn.core.globals().ScrollTrigger,Qo&&Qo.core&&Vv()},cA=function(t){return hn=t||oA(),!il&&hn&&typeof document<"u"&&document.body&&(Vn=window,hr=document,fr=hr.documentElement,Rs=hr.body,rA=[Vn,hr,fr,Rs],Gv=hn.utils.clamp,sA=hn.core.context||function(){},Gr="onpointerenter"in Rs?"pointer":"mouse",iA=He.isTouch=Vn.matchMedia&&Vn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,hi=He.eventTypes=("ontouchstart"in fr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in fr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return aA=0},500),lA(),il=1),il};gn.op=Xe;ee.cache=0;var He=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){il||cA(hn)||console.warn("Please gsap.registerPlugin(Observer)"),Qo||lA();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,A=n.wheelSpeed,g=n.event,p=n.onDragStart,m=n.onDragEnd,M=n.onDrag,_=n.onPress,x=n.onRelease,B=n.onRight,E=n.onLeft,w=n.onUp,R=n.onDown,N=n.onChangeX,v=n.onChangeY,y=n.onChange,D=n.onToggleX,T=n.onToggleY,I=n.onHover,O=n.onHoverEnd,U=n.onMove,H=n.ignoreCheck,G=n.isNormalizer,rt=n.onGestureStart,L=n.onGestureEnd,at=n.onWheel,Rt=n.onEnable,Lt=n.onDisable,Z=n.onClick,J=n.scrollSpeed,ct=n.capture,K=n.allowClicks,ut=n.lockAxis,gt=n.onLockAxis;this.target=a=bn(a)||fr,this.vars=n,f&&(f=hn.utils.toArray(f)),i=i||1e-9,s=s||0,A=A||1,J=J||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Vn.getComputedStyle(Rs).lineHeight)||22);var vt,st,Y,b,$,nt,et,F=this,ft=0,dt=0,P=n.passive||!u,S=Oi(a,gn),W=Oi(a,Xe),it=S(),ot=W(),j=~o.indexOf("touch")&&!~o.indexOf("pointer")&&hi[0]==="pointerdown",yt=Vo(a),pt=a.ownerDocument||hr,Et=[0,0,0],Wt=[0,0,0],At=0,Bt=function(){return At=Go()},Dt=function(Ft,ue){return(F.event=Ft)&&f&&~f.indexOf(Ft.target)||ue&&j&&Ft.pointerType!=="touch"||H&&H(Ft,ue)},Ht=function(){F._vx.reset(),F._vy.reset(),st.pause(),h&&h(F)},Pt=function(){var Ft=F.deltaX=nA(Et),ue=F.deltaY=nA(Wt),bt=Math.abs(Ft)>=i,Qt=Math.abs(ue)>=i;y&&(bt||Qt)&&y(F,Ft,ue,Et,Wt),bt&&(B&&F.deltaX>0&&B(F),E&&F.deltaX<0&&E(F),N&&N(F),D&&F.deltaX<0!=ft<0&&D(F),ft=F.deltaX,Et[0]=Et[1]=Et[2]=0),Qt&&(R&&F.deltaY>0&&R(F),w&&F.deltaY<0&&w(F),v&&v(F),T&&F.deltaY<0!=dt<0&&T(F),dt=F.deltaY,Wt[0]=Wt[1]=Wt[2]=0),(b||Y)&&(U&&U(F),Y&&(M(F),Y=!1),b=!1),nt&&!(nt=!1)&&gt&&gt(F),$&&(at(F),$=!1),vt=0},Kt=function(Ft,ue,bt){Et[bt]+=Ft,Wt[bt]+=ue,F._vx.update(Ft),F._vy.update(ue),c?vt||(vt=requestAnimationFrame(Pt)):Pt()},Vt=function(Ft,ue){ut&&!et&&(F.axis=et=Math.abs(Ft)>Math.abs(ue)?"x":"y",nt=!0),et!=="y"&&(Et[2]+=Ft,F._vx.update(Ft,!0)),et!=="x"&&(Wt[2]+=ue,F._vy.update(ue,!0)),c?vt||(vt=requestAnimationFrame(Pt)):Pt()},oe=function(Ft){if(!Dt(Ft,1)){Ft=Ho(Ft,u);var ue=Ft.clientX,bt=Ft.clientY,Qt=ue-F.x,zt=bt-F.y,Xt=F.isDragging;F.x=ue,F.y=bt,(Xt||Math.abs(F.startX-ue)>=s||Math.abs(F.startY-bt)>=s)&&(M&&(Y=!0),Xt||(F.isDragging=!0),Vt(Qt,zt),Xt||p&&p(F))}},k=F.onPress=function(Ot){Dt(Ot,1)||Ot&&Ot.button||(F.axis=et=null,st.pause(),F.isPressed=!0,Ot=Ho(Ot),ft=dt=0,F.startX=F.x=Ot.clientX,F.startY=F.y=Ot.clientY,F._vx.reset(),F._vy.reset(),Sn(G?a:pt,hi[1],oe,P,!0),F.deltaX=F.deltaY=0,_&&_(F))},ht=F.onRelease=function(Ot){if(!Dt(Ot,1)){En(G?a:pt,hi[1],oe,!0);var Ft=!isNaN(F.y-F.startY),ue=F.isDragging,bt=ue&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),Qt=Ho(Ot);!bt&&Ft&&(F._vx.reset(),F._vy.reset(),u&&K&&hn.delayedCall(.08,function(){if(Go()-At>300&&!Ot.defaultPrevented){if(Ot.target.click)Ot.target.click();else if(pt.createEvent){var zt=pt.createEvent("MouseEvents");zt.initMouseEvent("click",!0,!0,Vn,1,Qt.screenX,Qt.screenY,Qt.clientX,Qt.clientY,!1,!1,!1,!1,0,null),Ot.target.dispatchEvent(zt)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,h&&ue&&!G&&st.restart(!0),m&&ue&&m(F),x&&x(F,bt)}},tt=function(Ft){return Ft.touches&&Ft.touches.length>1&&(F.isGesturing=!0)&&rt(Ft,F.isDragging)},lt=function(){return(F.isGesturing=!1)||L(F)},_t=function(Ft){if(!Dt(Ft)){var ue=S(),bt=W();Kt((ue-it)*J,(bt-ot)*J,1),it=ue,ot=bt,h&&st.restart(!0)}},wt=function(Ft){if(!Dt(Ft)){Ft=Ho(Ft,u),at&&($=!0);var ue=(Ft.deltaMode===1?l:Ft.deltaMode===2?Vn.innerHeight:1)*A;Kt(Ft.deltaX*ue,Ft.deltaY*ue,0),h&&!G&&st.restart(!0)}},Zt=function(Ft){if(!Dt(Ft)){var ue=Ft.clientX,bt=Ft.clientY,Qt=ue-F.x,zt=bt-F.y;F.x=ue,F.y=bt,b=!0,h&&st.restart(!0),(Qt||zt)&&Vt(Qt,zt)}},ge=function(Ft){F.event=Ft,I(F)},Ce=function(Ft){F.event=Ft,O(F)},ie=function(Ft){return Dt(Ft)||Ho(Ft,u)&&Z(F)};st=F._dc=hn.delayedCall(d||.25,Ht).pause(),F.deltaX=F.deltaY=0,F._vx=sl(0,50,!0),F._vy=sl(0,50,!0),F.scrollX=S,F.scrollY=W,F.isDragging=F.isGesturing=F.isPressed=!1,sA(this),F.enable=function(Ot){return F.isEnabled||(Sn(yt?pt:a,"scroll",Yu),o.indexOf("scroll")>=0&&Sn(yt?pt:a,"scroll",_t,P,ct),o.indexOf("wheel")>=0&&Sn(a,"wheel",wt,P,ct),(o.indexOf("touch")>=0&&iA||o.indexOf("pointer")>=0)&&(Sn(a,hi[0],k,P,ct),Sn(pt,hi[2],ht),Sn(pt,hi[3],ht),K&&Sn(a,"click",Bt,!0,!0),Z&&Sn(a,"click",ie),rt&&Sn(pt,"gesturestart",tt),L&&Sn(pt,"gestureend",lt),I&&Sn(a,Gr+"enter",ge),O&&Sn(a,Gr+"leave",Ce),U&&Sn(a,Gr+"move",Zt)),F.isEnabled=!0,Ot&&Ot.type&&k(Ot),Rt&&Rt(F)),F},F.disable=function(){F.isEnabled&&(Ps.filter(function(Ot){return Ot!==F&&Vo(Ot.target)}).length||En(yt?pt:a,"scroll",Yu),F.isPressed&&(F._vx.reset(),F._vy.reset(),En(G?a:pt,hi[1],oe,!0)),En(yt?pt:a,"scroll",_t,ct),En(a,"wheel",wt,ct),En(a,hi[0],k,ct),En(pt,hi[2],ht),En(pt,hi[3],ht),En(a,"click",Bt,!0),En(a,"click",ie),En(pt,"gesturestart",tt),En(pt,"gestureend",lt),En(a,Gr+"enter",ge),En(a,Gr+"leave",Ce),En(a,Gr+"move",Zt),F.isEnabled=F.isPressed=F.isDragging=!1,Lt&&Lt(F))},F.kill=F.revert=function(){F.disable();var Ot=Ps.indexOf(F);Ot>=0&&Ps.splice(Ot,1),Ni===F&&(Ni=0)},Ps.push(F),G&&Vo(a)&&(Ni=F),F.enable(g)},Qv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();He.version="3.12.5";He.create=function(r){return new He(r)};He.register=cA;He.getAll=function(){return Ps.slice()};He.getById=function(r){return Ps.filter(function(t){return t.vars.id===r})[0]};oA()&&hn.registerPlugin(He);var It,Ls,ce,Le,di,Ee,CA,yl,ia,Zo,Xo,ol,vn,Sl,eh,Tn,uA,hA,Fs,TA,qu,BA,Cn,nh,PA,RA,dr,ih,lh,Us,ch,wl,rh,Ju,al=1,_n=Date.now,Ku=_n(),oi=0,Yo=0,fA=function(t,e,n){var i=Xn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},dA=function(t,e){return e&&(!Xn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Wv=function r(){return Yo&&requestAnimationFrame(r)},pA=function(){return Sl=1},AA=function(){return Sl=0},bi=function(t){return t},qo=function(t){return Math.round(t*1e5)/1e5||0},DA=function(){return typeof window<"u"},IA=function(){return It||DA()&&(It=window.gsap)&&It.registerPlugin&&It},Jr=function(t){return!!~CA.indexOf(t)},LA=function(t){return(t==="Height"?ch:ce["inner"+t])||di["client"+t]||Ee["client"+t]},FA=function(t){return zi(t,"getBoundingClientRect")||(Jr(t)?function(){return xl.width=ce.innerWidth,xl.height=ch,xl}:function(){return ki(t)})},Xv=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=zi(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?LA(s):t["client"+s])||0}},Yv=function(t,e){return!e||~fi.indexOf(t)?FA(t):function(){return xl}},Ci=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=zi(t,n))?o()-FA(t)()[s]:Jr(t)?(di[n]||Ee[n])-LA(i):t[n]-t["offset"+i])},ll=function(t,e){for(var n=0;n<Fs.length;n+=3)(!e||~e.indexOf(Fs[n+1]))&&t(Fs[n],Fs[n+1],Fs[n+2])},Xn=function(t){return typeof t=="string"},Pn=function(t){return typeof t=="function"},Jo=function(t){return typeof t=="number"},Vr=function(t){return typeof t=="object"},Wo=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Zu=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Ds=Math.abs,UA="left",NA="top",uh="right",hh="bottom",Xr="width",Yr="height",jo="Right",$o="Left",ta="Top",ea="Bottom",Ye="padding",ri="margin",Os="Width",fh="Height",Ze="px",si=function(t){return ce.getComputedStyle(t)},qv=function(t){var e=si(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},mA=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ki=function(t,e){var n=e&&si(t)[eh]!=="matrix(1, 0, 0, 1, 0, 0)"&&It.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ml=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},OA=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Jv=function(t){return function(e){return It.utils.snap(OA(t),e)}},dh=function(t){var e=It.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Kv=function(t){return function(e,n){return dh(OA(t))(e,n.direction)}},cl=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},sn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},rn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},ul=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},gA={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},hl={toggleActions:"play",anticipatePin:0},El={top:0,left:0,center:.5,bottom:1,right:1},ml=function(t,e){if(Xn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in El?El[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},fl=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,A=Le.createElement("div"),g=Jr(n)||zi(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=g?Ee:n,M=t.indexOf("start")!==-1,_=M?c:u,x="border-color:"+_+";font-size:"+h+";color:"+_+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(x+=(i===Xe?uh:hh)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),A._isStart=M,A.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),A.style.cssText=x,A.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(A,m.children[0]):m.appendChild(A),A._offset=A["offset"+i.op.d2],gl(A,0,i,M),A},gl=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Os]=1,s["border"+a+Os]=0,s[n.p]=e+"px",It.set(t,s)},ne=[],sh={},ra,vA=function(){return _n()-oi>34&&(ra||(ra=requestAnimationFrame(Hi)))},Is=function(){(!Cn||!Cn.isPressed||Cn.startX>Ee.clientWidth)&&(ee.cache++,Cn?ra||(ra=requestAnimationFrame(Hi)):Hi(),oi||Zr("scrollStart"),oi=_n())},ju=function(){RA=ce.innerWidth,PA=ce.innerHeight},Ko=function(){ee.cache++,!vn&&!BA&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!nh||RA!==ce.innerWidth||Math.abs(ce.innerHeight-PA)>ce.innerHeight*.25)&&yl.restart(!0)},Kr={},Zv=[],zA=function r(){return rn(Jt,"scrollEnd",r)||Wr(!0)},Zr=function(t){return Kr[t]&&Kr[t].map(function(e){return e()})||Zv},Wn=[],kA=function(t){for(var e=0;e<Wn.length;e+=5)(!t||Wn[e+4]&&Wn[e+4].query===t)&&(Wn[e].style.cssText=Wn[e+1],Wn[e].getBBox&&Wn[e].setAttribute("transform",Wn[e+2]||""),Wn[e+3].uncache=1)},ph=function(t,e){var n;for(Tn=0;Tn<ne.length;Tn++)n=ne[Tn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));wl=!0,e&&kA(e),e||Zr("revert")},HA=function(t,e){ee.cache++,(e||!Bn)&&ee.forEach(function(n){return Pn(n)&&n.cacheID++&&(n.rec=0)}),Xn(t)&&(ce.history.scrollRestoration=lh=t)},Bn,qr=0,_A,jv=function(){if(_A!==qr){var t=_A=qr;requestAnimationFrame(function(){return t===qr&&Wr(!0)})}},QA=function(){Ee.appendChild(Us),ch=!Cn&&Us.offsetHeight||ce.innerHeight,Ee.removeChild(Us)},xA=function(t){return ia(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Wr=function(t,e){if(oi&&!t&&!wl){sn(Jt,"scrollEnd",zA);return}QA(),Bn=Jt.isRefreshing=!0,ee.forEach(function(i){return Pn(i)&&++i.cacheID&&(i.rec=i())});var n=Zr("refreshInit");TA&&Jt.sort(),e||ph(),ee.forEach(function(i){Pn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ne.slice(0).forEach(function(i){return i.refresh()}),wl=!1,ne.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),rh=1,xA(!0),ne.forEach(function(i){var s=Ci(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),xA(!1),rh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ee.forEach(function(i){Pn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),HA(lh,1),yl.pause(),qr++,Bn=2,Hi(2),ne.forEach(function(i){return Pn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Bn=Jt.isRefreshing=!1,Zr("refresh")},oh=0,vl=1,na,Hi=function(t){if(t===2||!Bn&&!wl){Jt.isUpdating=!0,na&&na.update(0);var e=ne.length,n=_n(),i=n-Ku>=50,s=e&&ne[0].scroll();if(vl=oh>s?-1:1,Bn||(oh=s),i&&(oi&&!Sl&&n-oi>200&&(oi=0,Zr("scrollEnd")),Xo=Ku,Ku=n),vl<0){for(Tn=e;Tn-- >0;)ne[Tn]&&ne[Tn].update(0,i);vl=1}else for(Tn=0;Tn<e;Tn++)ne[Tn]&&ne[Tn].update(0,i);Jt.isUpdating=!1}ra=0},ah=[UA,NA,hh,uh,ri+ea,ri+jo,ri+ta,ri+$o,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],_l=ah.concat([Xr,Yr,"boxSizing","max"+Os,"max"+fh,"position",ri,Ye,Ye+ta,Ye+jo,Ye+ea,Ye+$o]),$v=function(t,e,n){Ns(n);var i=t._gsap;if(i.spacerIsNative)Ns(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},$u=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=ah.length,o=e.style,a=t.style,l;s--;)l=ah[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[hh]=a[uh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Xr]=Ml(t,gn)+Ze,o[Yr]=Ml(t,Xe)+Ze,o[Ye]=a[ri]=a[NA]=a[UA]="0",Ns(i),a[Xr]=a["max"+Os]=n[Xr],a[Yr]=a["max"+fh]=n[Yr],a[Ye]=n[Ye],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},t_=/([A-Z])/g,Ns=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||It.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(t_,"-$1").toLowerCase())}},dl=function(t){for(var e=_l.length,n=t.style,i=[],s=0;s<e;s++)i.push(_l[s],n[_l[s]]);return i.t=t,i},e_=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},xl={left:0,top:0},yA=function(t,e,n,i,s,o,a,l,c,u,h,d,f,A){Pn(t)&&(t=t(l)),Xn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?ml("0"+t.substr(3),n):0));var g=f?f.time():0,p,m,M;if(f&&f.seek(0),isNaN(t)||(t=+t),Jo(t))f&&(t=It.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&gl(a,n,i,!0);else{Pn(e)&&(e=e(l));var _=(t||"0").split(" "),x,B,E,w;M=bn(e,l)||Ee,x=ki(M)||{},(!x||!x.left&&!x.top)&&si(M).display==="none"&&(w=M.style.display,M.style.display="block",x=ki(M),w?M.style.display=w:M.style.removeProperty("display")),B=ml(_[0],x[i.d]),E=ml(_[1]||"0",n),t=x[i.p]-c[i.p]-u+B+s-E,a&&gl(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(A&&(l[A]=t||-.001,t<0&&(t=0)),o){var R=t+n,N=o._isStart;p="scroll"+i.d2,gl(o,R,i,N&&R>20||!N&&(h?Math.max(Ee[p],di[p]):o.parentNode[p])<=R+1),h&&(c=ki(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Ze))}return f&&M&&(p=ki(M),f.seek(d),m=ki(M),f._caScrollDist=p[i.p]-m[i.p],t=t/f._caScrollDist*d),f&&f.seek(g),f?t:Math.round(t)},n_=/(webkit|moz|length|cssText|inset)/i,wA=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ee){t._stOrig=s.cssText,a=si(t);for(o in a)!+o&&!n_.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;It.core.getCache(t).uncache=1,e.appendChild(t)}},GA=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},pl=function(t,e,n){var i={};i[e.p]="+="+n,It.set(t,i)},MA=function(t,e){var n=Oi(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,A={};c=c||n();var g=GA(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=A,A[i]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){ee.cache++,o.tween&&Hi()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=It.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},sn(t,"wheel",n.wheelHandler),Jt.isTouch&&sn(t,"touchmove",n.wheelHandler),s},Jt=function(){function r(e,n){Ls||r.register(It)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ih(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Yo){this.update=this.refresh=this.kill=bi;return}n=mA(Xn(n)||Jo(n)||n.nodeType?{trigger:n}:n,hl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,A=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,M=s.onSnapComplete,_=s.once,x=s.snap,B=s.pinReparent,E=s.pinSpacer,w=s.containerAnimation,R=s.fastScrollEnd,N=s.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?gn:Xe,y=!h&&h!==0,D=bn(n.scroller||ce),T=It.core.getCache(D),I=Jr(D),O=("pinType"in n?n.pinType:zi(D,"pinType")||I&&"fixed")==="fixed",U=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=y&&n.toggleActions.split(" "),G="markers"in n?n.markers:hl.markers,rt=I?0:parseFloat(si(D)["border"+v.p2+Os])||0,L=this,at=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Rt=Xv(D,I,v),Lt=Yv(D,I),Z=0,J=0,ct=0,K=Oi(D,v),ut,gt,vt,st,Y,b,$,nt,et,F,ft,dt,P,S,W,it,ot,j,yt,pt,Et,Wt,At,Bt,Dt,Ht,Pt,Kt,Vt,oe,k,ht,tt,lt,_t,wt,Zt,ge,Ce;if(L._startClamp=L._endClamp=!1,L._dir=v,p*=45,L.scroller=D,L.scroll=w?w.time.bind(w):K,st=K(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(TA=1,n.refreshPriority===-9999&&(na=L)),T.tweenScroll=T.tweenScroll||{top:MA(D,Xe),left:MA(D,gn)},L.tweenTo=ut=T.tweenScroll[v.p],L.scrubDuration=function(bt){tt=Jo(bt)&&bt,tt?ht?ht.duration(bt):ht=It.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:tt,paused:!0,onComplete:function(){return m&&m(L)}}):(ht&&ht.progress(1).kill(),ht=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(h),oe=0,l||(l=i.vars.id)),x&&((!Vr(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Ee.style&&It.set(I?[Ee,di]:D,{scrollBehavior:"auto"}),ee.forEach(function(bt){return Pn(bt)&&bt.target===(I?Le.scrollingElement||di:D)&&(bt.smooth=!1)}),vt=Pn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Jv(i):x.snapTo==="labelsDirectional"?Kv(i):x.directional!==!1?function(bt,Qt){return dh(x.snapTo)(bt,_n()-J<500?0:Qt.direction)}:It.utils.snap(x.snapTo),lt=x.duration||{min:.1,max:2},lt=Vr(lt)?Zo(lt.min,lt.max):Zo(lt,lt),_t=It.delayedCall(x.delay||tt/2||.1,function(){var bt=K(),Qt=_n()-J<500,zt=ut.tween;if((Qt||Math.abs(L.getVelocity())<10)&&!zt&&!Sl&&Z!==bt){var Xt=(bt-b)/S,Qe=i&&!y?i.totalProgress():Xt,jt=Qt?0:(Qe-k)/(_n()-Xo)*1e3||0,Te=It.utils.clamp(-Xt,1-Xt,Ds(jt/2)*jt/.185),Ge=Xt+(x.inertia===!1?0:Te),we,ve,Ae=x,kn=Ae.onStart,Me=Ae.onInterrupt,C=Ae.onComplete;if(we=vt(Ge,L),Jo(we)||(we=Ge),ve=Math.round(b+we*S),bt<=$&&bt>=b&&ve!==bt){if(zt&&!zt._initted&&zt.data<=Ds(ve-bt))return;x.inertia===!1&&(Te=we-Xt),ut(ve,{duration:lt(Ds(Math.max(Ds(Ge-Qe),Ds(we-Qe))*.185/jt/.05||0)),ease:x.ease||"power3",data:Ds(ve-bt),onInterrupt:function(){return _t.restart(!0)&&Me&&Me(L)},onComplete:function(){L.update(),Z=K(),i&&(ht?ht.resetTo("totalProgress",we,i._tTime/i._tDur):i.progress(we)),oe=k=i&&!y?i.totalProgress():L.progress,M&&M(L),C&&C(L)}},bt,Te*S,ve-bt-Te*S),kn&&kn(L,ut.tween)}}else L.isActive&&Z!==bt&&_t.restart(!0)}).pause()),l&&(sh[l]=L),d=L.trigger=bn(d||f!==!0&&f),Ce=d&&d._gsap&&d._gsap.stRevert,Ce&&(Ce=Ce(L)),f=f===!0?d:bn(f),Xn(a)&&(a={targets:d,className:a}),f&&(A===!1||A===ri||(A=!A&&f.parentNode&&f.parentNode.style&&si(f.parentNode).display==="flex"?!1:Ye),L.pin=f,gt=It.core.getCache(f),gt.spacer?W=gt.pinState:(E&&(E=bn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),gt.spacerIsNative=!!E,E&&(gt.spacerState=dl(E))),gt.spacer=j=E||Le.createElement("div"),j.classList.add("pin-spacer"),l&&j.classList.add("pin-spacer-"+l),gt.pinState=W=dl(f)),n.force3D!==!1&&It.set(f,{force3D:!0}),L.spacer=j=gt.spacer,Vt=si(f),Bt=Vt[A+v.os2],pt=It.getProperty(f),Et=It.quickSetter(f,v.a,Ze),$u(f,j,Vt),ot=dl(f)),G){dt=Vr(G)?mA(G,gA):gA,F=fl("scroller-start",l,D,v,dt,0),ft=fl("scroller-end",l,D,v,dt,0,F),yt=F["offset"+v.op.d2];var ie=bn(zi(D,"content")||D);nt=this.markerStart=fl("start",l,ie,v,dt,yt,0,w),et=this.markerEnd=fl("end",l,ie,v,dt,yt,0,w),w&&(ge=It.quickSetter([nt,et],v.a,Ze)),!O&&!(fi.length&&zi(D,"fixedMarkers")===!0)&&(qv(I?Ee:D),It.set([F,ft],{force3D:!0}),Ht=It.quickSetter(F,v.a,Ze),Kt=It.quickSetter(ft,v.a,Ze))}if(w){var Ot=w.vars.onUpdate,Ft=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){L.update(0,0,1),Ot&&Ot.apply(w,Ft||[])})}if(L.previous=function(){return ne[ne.indexOf(L)-1]},L.next=function(){return ne[ne.indexOf(L)+1]},L.revert=function(bt,Qt){if(!Qt)return L.kill(!0);var zt=bt!==!1||!L.enabled,Xt=vn;zt!==L.isReverted&&(zt&&(wt=Math.max(K(),L.scroll.rec||0),ct=L.progress,Zt=i&&i.progress()),nt&&[nt,et,F,ft].forEach(function(Qe){return Qe.style.display=zt?"none":"block"}),zt&&(vn=L,L.update(zt)),f&&(!B||!L.isActive)&&(zt?$v(f,j,W):$u(f,j,si(f),Dt)),zt||L.update(zt),vn=Xt,L.isReverted=zt)},L.refresh=function(bt,Qt,zt,Xt){if(!((vn||!L.enabled)&&!Qt)){if(f&&bt&&oi){sn(r,"scrollEnd",zA);return}!Bn&&at&&at(L),vn=L,ut.tween&&!zt&&(ut.tween.kill(),ut.tween=0),ht&&ht.pause(),g&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Qe=Rt(),jt=Lt(),Te=w?w.duration():Ci(D,v),Ge=S<=.01,we=0,ve=Xt||0,Ae=Vr(zt)?zt.end:n.end,kn=n.endTrigger||d,Me=Vr(zt)?zt.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),C=L.pinnedContainer=n.pinnedContainer&&bn(n.pinnedContainer,L),V=d&&Math.max(0,ne.indexOf(L))||0,X=V,q,Q,mt,Tt,St,Mt,Nt,Gt,Ut,ae,re,me,en;for(G&&Vr(zt)&&(me=It.getProperty(F,v.p),en=It.getProperty(ft,v.p));X--;)Mt=ne[X],Mt.end||Mt.refresh(0,1)||(vn=L),Nt=Mt.pin,Nt&&(Nt===d||Nt===f||Nt===C)&&!Mt.isReverted&&(ae||(ae=[]),ae.unshift(Mt),Mt.revert(!0,!0)),Mt!==ne[X]&&(V--,X--);for(Pn(Me)&&(Me=Me(L)),Me=fA(Me,"start",L),b=yA(Me,d,Qe,v,K(),nt,F,L,jt,rt,O,Te,w,L._startClamp&&"_startClamp")||(f?-.001:0),Pn(Ae)&&(Ae=Ae(L)),Xn(Ae)&&!Ae.indexOf("+=")&&(~Ae.indexOf(" ")?Ae=(Xn(Me)?Me.split(" ")[0]:"")+Ae:(we=ml(Ae.substr(2),Qe),Ae=Xn(Me)?Me:(w?It.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,b):b)+we,kn=d)),Ae=fA(Ae,"end",L),$=Math.max(b,yA(Ae||(kn?"100% 0":Te),kn,Qe,v,K()+we,et,ft,L,jt,rt,O,Te,w,L._endClamp&&"_endClamp"))||-.001,we=0,X=V;X--;)Mt=ne[X],Nt=Mt.pin,Nt&&Mt.start-Mt._pinPush<=b&&!w&&Mt.end>0&&(q=Mt.end-(L._startClamp?Math.max(0,Mt.start):Mt.start),(Nt===d&&Mt.start-Mt._pinPush<b||Nt===C)&&isNaN(Me)&&(we+=q*(1-Mt.progress)),Nt===f&&(ve+=q));if(b+=we,$+=we,L._startClamp&&(L._startClamp+=we),L._endClamp&&!Bn&&(L._endClamp=$||-.001,$=Math.min($,Ci(D,v))),S=$-b||(b-=.01)&&.001,Ge&&(ct=It.utils.clamp(0,1,It.utils.normalize(b,$,wt))),L._pinPush=ve,nt&&we&&(q={},q[v.a]="+="+we,C&&(q[v.p]="-="+K()),It.set([nt,et],q)),f&&!(rh&&L.end>=Ci(D,v)))q=si(f),Tt=v===Xe,mt=K(),Wt=parseFloat(pt(v.a))+ve,!Te&&$>1&&(re=(I?Le.scrollingElement||di:D).style,re={style:re,value:re["overflow"+v.a.toUpperCase()]},I&&si(Ee)["overflow"+v.a.toUpperCase()]!=="scroll"&&(re.style["overflow"+v.a.toUpperCase()]="scroll")),$u(f,j,q),ot=dl(f),Q=ki(f,!0),Gt=O&&Oi(D,Tt?gn:Xe)(),A?(Dt=[A+v.os2,S+ve+Ze],Dt.t=j,X=A===Ye?Ml(f,v)+S+ve:0,X&&(Dt.push(v.d,X+Ze),j.style.flexBasis!=="auto"&&(j.style.flexBasis=X+Ze)),Ns(Dt),C&&ne.forEach(function(se){se.pin===C&&se.vars.pinSpacing!==!1&&(se._subPinOffset=!0)}),O&&K(wt)):(X=Ml(f,v),X&&j.style.flexBasis!=="auto"&&(j.style.flexBasis=X+Ze)),O&&(St={top:Q.top+(Tt?mt-b:Gt)+Ze,left:Q.left+(Tt?Gt:mt-b)+Ze,boxSizing:"border-box",position:"fixed"},St[Xr]=St["max"+Os]=Math.ceil(Q.width)+Ze,St[Yr]=St["max"+fh]=Math.ceil(Q.height)+Ze,St[ri]=St[ri+ta]=St[ri+jo]=St[ri+ea]=St[ri+$o]="0",St[Ye]=q[Ye],St[Ye+ta]=q[Ye+ta],St[Ye+jo]=q[Ye+jo],St[Ye+ea]=q[Ye+ea],St[Ye+$o]=q[Ye+$o],it=e_(W,St,B),Bn&&K(0)),i?(Ut=i._initted,qu(1),i.render(i.duration(),!0,!0),At=pt(v.a)-Wt+S+ve,Pt=Math.abs(S-At)>1,O&&Pt&&it.splice(it.length-2,2),i.render(0,!0,!0),Ut||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),qu(0)):At=S,re&&(re.value?re.style["overflow"+v.a.toUpperCase()]=re.value:re.style.removeProperty("overflow-"+v.a));else if(d&&K()&&!w)for(Q=d.parentNode;Q&&Q!==Ee;)Q._pinOffset&&(b-=Q._pinOffset,$-=Q._pinOffset),Q=Q.parentNode;ae&&ae.forEach(function(se){return se.revert(!1,!0)}),L.start=b,L.end=$,st=Y=Bn?wt:K(),!w&&!Bn&&(st<wt&&K(wt),L.scroll.rec=0),L.revert(!1,!0),J=_n(),_t&&(Z=-1,_t.restart(!0)),vn=0,i&&y&&(i._initted||Zt)&&i.progress()!==Zt&&i.progress(Zt||0,!0).render(i.time(),!0,!0),(Ge||ct!==L.progress||w||g)&&(i&&!y&&i.totalProgress(w&&b<-.001&&!ct?It.utils.normalize(b,$,0):ct,!0),L.progress=Ge||(st-b)/S===ct?0:ct),f&&A&&(j._pinOffset=Math.round(L.progress*At)),ht&&ht.invalidate(),isNaN(me)||(me-=It.getProperty(F,v.p),en-=It.getProperty(ft,v.p),pl(F,v,me),pl(nt,v,me-(Xt||0)),pl(ft,v,en),pl(et,v,en-(Xt||0))),Ge&&!Bn&&L.update(),u&&!Bn&&!P&&(P=!0,u(L),P=!1)}},L.getVelocity=function(){return(K()-Y)/(_n()-Xo)*1e3||0},L.endAnimation=function(){Wo(L.callbackAnimation),i&&(ht?ht.progress(1):i.paused()?y||Wo(i,L.direction<0,1):Wo(i,i.reversed()))},L.labelToScroll=function(bt){return i&&i.labels&&(b||L.refresh()||b)+i.labels[bt]/i.duration()*S||0},L.getTrailing=function(bt){var Qt=ne.indexOf(L),zt=L.direction>0?ne.slice(0,Qt).reverse():ne.slice(Qt+1);return(Xn(bt)?zt.filter(function(Xt){return Xt.vars.preventOverlaps===bt}):zt).filter(function(Xt){return L.direction>0?Xt.end<=b:Xt.start>=$})},L.update=function(bt,Qt,zt){if(!(w&&!zt&&!bt)){var Xt=Bn===!0?wt:L.scroll(),Qe=bt?0:(Xt-b)/S,jt=Qe<0?0:Qe>1?1:Qe||0,Te=L.progress,Ge,we,ve,Ae,kn,Me,C,V;if(Qt&&(Y=st,st=w?K():Xt,x&&(k=oe,oe=i&&!y?i.totalProgress():jt)),p&&f&&!vn&&!al&&oi&&(!jt&&b<Xt+(Xt-Y)/(_n()-Xo)*p?jt=1e-4:jt===1&&$>Xt+(Xt-Y)/(_n()-Xo)*p&&(jt=.9999)),jt!==Te&&L.enabled){if(Ge=L.isActive=!!jt&&jt<1,we=!!Te&&Te<1,Me=Ge!==we,kn=Me||!!jt!=!!Te,L.direction=jt>Te?1:-1,L.progress=jt,kn&&!vn&&(ve=jt&&!Te?0:jt===1?1:Te===1?2:3,y&&(Ae=!Me&&H[ve+1]!=="none"&&H[ve+1]||H[ve],V=i&&(Ae==="complete"||Ae==="reset"||Ae in i))),N&&(Me||V)&&(V||h||!i)&&(Pn(N)?N(L):L.getTrailing(N).forEach(function(mt){return mt.endAnimation()})),y||(ht&&!vn&&!al?(ht._dp._time-ht._start!==ht._time&&ht.render(ht._dp._time-ht._start),ht.resetTo?ht.resetTo("totalProgress",jt,i._tTime/i._tDur):(ht.vars.totalProgress=jt,ht.invalidate().restart())):i&&i.totalProgress(jt,!!(vn&&(J||bt)))),f){if(bt&&A&&(j.style[A+v.os2]=Bt),!O)Et(qo(Wt+At*jt));else if(kn){if(C=!bt&&jt>Te&&$+1>Xt&&Xt+1>=Ci(D,v),B)if(!bt&&(Ge||C)){var X=ki(f,!0),q=Xt-b;wA(f,Ee,X.top+(v===Xe?q:0)+Ze,X.left+(v===Xe?0:q)+Ze)}else wA(f,j);Ns(Ge||C?it:ot),Pt&&jt<1&&Ge||Et(Wt+(jt===1&&!C?At:0))}}x&&!ut.tween&&!vn&&!al&&_t.restart(!0),a&&(Me||_&&jt&&(jt<1||!Ju))&&ia(a.targets).forEach(function(mt){return mt.classList[Ge||_?"add":"remove"](a.className)}),o&&!y&&!bt&&o(L),kn&&!vn?(y&&(V&&(Ae==="complete"?i.pause().totalProgress(1):Ae==="reset"?i.restart(!0).pause():Ae==="restart"?i.restart(!0):i[Ae]()),o&&o(L)),(Me||!Ju)&&(c&&Me&&Zu(L,c),U[ve]&&Zu(L,U[ve]),_&&(jt===1?L.kill(!1,1):U[ve]=0),Me||(ve=jt===1?1:3,U[ve]&&Zu(L,U[ve]))),R&&!Ge&&Math.abs(L.getVelocity())>(Jo(R)?R:2500)&&(Wo(L.callbackAnimation),ht?ht.progress(1):Wo(i,Ae==="reverse"?1:!jt,1))):y&&o&&!vn&&o(L)}if(Kt){var Q=w?Xt/w.duration()*(w._caScrollDist||0):Xt;Ht(Q+(F._isFlipped?1:0)),Kt(Q)}ge&&ge(-Xt/w.duration()*(w._caScrollDist||0))}},L.enable=function(bt,Qt){L.enabled||(L.enabled=!0,sn(D,"resize",Ko),I||sn(D,"scroll",Is),at&&sn(r,"refreshInit",at),bt!==!1&&(L.progress=ct=0,st=Y=Z=K()),Qt!==!1&&L.refresh())},L.getTween=function(bt){return bt&&ut?ut.tween:ht},L.setPositions=function(bt,Qt,zt,Xt){if(w){var Qe=w.scrollTrigger,jt=w.duration(),Te=Qe.end-Qe.start;bt=Qe.start+Te*bt/jt,Qt=Qe.start+Te*Qt/jt}L.refresh(!1,!1,{start:dA(bt,zt&&!!L._startClamp),end:dA(Qt,zt&&!!L._endClamp)},Xt),L.update()},L.adjustPinSpacing=function(bt){if(Dt&&bt){var Qt=Dt.indexOf(v.d)+1;Dt[Qt]=parseFloat(Dt[Qt])+bt+Ze,Dt[1]=parseFloat(Dt[1])+bt+Ze,Ns(Dt)}},L.disable=function(bt,Qt){if(L.enabled&&(bt!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,Qt||ht&&ht.pause(),wt=0,gt&&(gt.uncache=1),at&&rn(r,"refreshInit",at),_t&&(_t.pause(),ut.tween&&ut.tween.kill()&&(ut.tween=0)),!I)){for(var zt=ne.length;zt--;)if(ne[zt].scroller===D&&ne[zt]!==L)return;rn(D,"resize",Ko),I||rn(D,"scroll",Is)}},L.kill=function(bt,Qt){L.disable(bt,Qt),ht&&!Qt&&ht.kill(),l&&delete sh[l];var zt=ne.indexOf(L);zt>=0&&ne.splice(zt,1),zt===Tn&&vl>0&&Tn--,zt=0,ne.forEach(function(Xt){return Xt.scroller===L.scroller&&(zt=1)}),zt||Bn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,bt&&i.revert({kill:!1}),Qt||i.kill()),nt&&[nt,et,F,ft].forEach(function(Xt){return Xt.parentNode&&Xt.parentNode.removeChild(Xt)}),na===L&&(na=0),f&&(gt&&(gt.uncache=1),zt=0,ne.forEach(function(Xt){return Xt.pin===f&&zt++}),zt||(gt.spacer=0)),n.onKill&&n.onKill(L)},ne.push(L),L.enable(!1,!1),Ce&&Ce(L),i&&i.add&&!S){var ue=L.update;L.update=function(){L.update=ue,b||$||L.refresh()},It.delayedCall(.01,L.update),S=.01,b=$=0}else L.refresh();f&&jv()},r.register=function(n){return Ls||(It=n||IA(),DA()&&window.document&&r.enable(),Ls=Yo),Ls},r.defaults=function(n){if(n)for(var i in n)hl[i]=n[i];return hl},r.disable=function(n,i){Yo=0,ne.forEach(function(o){return o[i?"kill":"disable"](n)}),rn(ce,"wheel",Is),rn(Le,"scroll",Is),clearInterval(ol),rn(Le,"touchcancel",bi),rn(Ee,"touchstart",bi),cl(rn,Le,"pointerdown,touchstart,mousedown",pA),cl(rn,Le,"pointerup,touchend,mouseup",AA),yl.kill(),ll(rn);for(var s=0;s<ee.length;s+=3)ul(rn,ee[s],ee[s+1]),ul(rn,ee[s],ee[s+2])},r.enable=function(){if(ce=window,Le=document,di=Le.documentElement,Ee=Le.body,It&&(ia=It.utils.toArray,Zo=It.utils.clamp,ih=It.core.context||bi,qu=It.core.suppressOverwrites||bi,lh=ce.history.scrollRestoration||"auto",oh=ce.pageYOffset,It.core.globals("ScrollTrigger",r),Ee)){Yo=1,Us=document.createElement("div"),Us.style.height="100vh",Us.style.position="absolute",QA(),Wv(),He.register(It),r.isTouch=He.isTouch,dr=He.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),nh=He.isTouch===1,sn(ce,"wheel",Is),CA=[ce,Le,di,Ee],It.matchMedia?(r.matchMedia=function(l){var c=It.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},It.addEventListener("matchMediaInit",function(){return ph()}),It.addEventListener("matchMediaRevert",function(){return kA()}),It.addEventListener("matchMedia",function(){Wr(0,1),Zr("matchMedia")}),It.matchMedia("(orientation: portrait)",function(){return ju(),ju})):console.warn("Requires GSAP 3.11.0 or later"),ju(),sn(Le,"scroll",Is);var n=Ee.style,i=n.borderTopStyle,s=It.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=ki(Ee),Xe.m=Math.round(o.top+Xe.sc())||0,gn.m=Math.round(o.left+gn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),ol=setInterval(vA,250),It.delayedCall(.5,function(){return al=0}),sn(Le,"touchcancel",bi),sn(Ee,"touchstart",bi),cl(sn,Le,"pointerdown,touchstart,mousedown",pA),cl(sn,Le,"pointerup,touchend,mouseup",AA),eh=It.utils.checkPrefix("transform"),_l.push(eh),Ls=_n(),yl=It.delayedCall(.2,Wr).pause(),Fs=[Le,"visibilitychange",function(){var l=ce.innerWidth,c=ce.innerHeight;Le.hidden?(uA=l,hA=c):(uA!==l||hA!==c)&&Ko()},Le,"DOMContentLoaded",Wr,ce,"load",Wr,ce,"resize",Ko],ll(sn),ne.forEach(function(l){return l.enable(0,1)}),a=0;a<ee.length;a+=3)ul(rn,ee[a],ee[a+1]),ul(rn,ee[a],ee[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Ju=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ol)||(ol=i)&&setInterval(vA,i),"ignoreMobileResize"in n&&(nh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ll(rn)||ll(sn,n.autoRefreshEvents||"none"),BA=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=bn(n),o=ee.indexOf(s),a=Jr(s);~o&&ee.splice(o,a?6:2),i&&(a?fi.unshift(ce,i,Ee,i,di,i):fi.unshift(s,i))},r.clearMatchMedia=function(n){ne.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Xn(n)?bn(n):n).getBoundingClientRect(),a=o[s?Xr:Yr]*i||0;return s?o.right-a>0&&o.left+a<ce.innerWidth:o.bottom-a>0&&o.top+a<ce.innerHeight},r.positionInViewport=function(n,i,s){Xn(n)&&(n=bn(n));var o=n.getBoundingClientRect(),a=o[s?Xr:Yr],l=i==null?a/2:i in El?El[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ce.innerWidth:(o.top+l)/ce.innerHeight},r.killAll=function(n){if(ne.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Kr.killAll||[];Kr={},i.forEach(function(s){return s()})}},r}();Jt.version="3.12.5";Jt.saveStyles=function(r){return r?ia(r).forEach(function(t){if(t&&t.style){var e=Wn.indexOf(t);e>=0&&Wn.splice(e,5),Wn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),It.core.getCache(t),ih())}}):Wn};Jt.revert=function(r,t){return ph(!r,t)};Jt.create=function(r,t){return new Jt(r,t)};Jt.refresh=function(r){return r?Ko():(Ls||Jt.register())&&Wr(!0)};Jt.update=function(r){return++ee.cache&&Hi(r===!0?2:0)};Jt.clearScrollMemory=HA;Jt.maxScroll=function(r,t){return Ci(r,t?gn:Xe)};Jt.getScrollFunc=function(r,t){return Oi(bn(r),t?gn:Xe)};Jt.getById=function(r){return sh[r]};Jt.getAll=function(){return ne.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Jt.isScrolling=function(){return!!oi};Jt.snapDirectional=dh;Jt.addEventListener=function(r,t){var e=Kr[r]||(Kr[r]=[]);~e.indexOf(t)||e.push(t)};Jt.removeEventListener=function(r,t){var e=Kr[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Jt.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var h=[],d=[],f=It.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(A){h.length||f.restart(!0),h.push(A.trigger),d.push(A),s<=h.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Pn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Pn(s)&&(s=s(),sn(Jt,"refresh",function(){return s=t.batchMax()})),ia(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Jt.create(c))}),e};var EA=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},th=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(He.isTouch?" pinch-zoom":""):"none",t===di&&r(Ee,e)},Al={auto:1,scroll:1},i_=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||It.core.getCache(s),a=_n(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ee&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Al[(l=si(s)).overflowY]||Al[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Jr(s)&&(Al[(l=si(s)).overflowY]||Al[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},VA=function(t,e,n,i){return He.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&i_,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&sn(Le,He.eventTypes[0],bA,!1,!0)},onDisable:function(){return rn(Le,He.eventTypes[0],bA,!0)}})},r_=/(input|label|select|textarea)/i,SA,bA=function(t){var e=r_.test(t.target.tagName);(e||SA)&&(t._gsapAllow=!0,SA=e)},s_=function(t){Vr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=bn(t.target)||di,u=It.core.globals().ScrollSmoother,h=u&&u.get(),d=dr&&(t.content&&bn(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),f=Oi(c,Xe),A=Oi(c,gn),g=1,p=(He.isTouch&&ce.visualViewport?ce.visualViewport.scale*ce.visualViewport.width:ce.outerWidth)/ce.innerWidth,m=0,M=Pn(i)?function(){return i(a)}:function(){return i||2.8},_,x,B=VA(c,t.type,!0,s),E=function(){return x=!1},w=bi,R=bi,N=function(){l=Ci(c,Xe),R=Zo(dr?1:0,l),n&&(w=Zo(0,Ci(c,gn))),_=qr},v=function(){d._gsap.y=qo(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},y=function(){if(x){requestAnimationFrame(E);var G=qo(a.deltaY/2),rt=R(f.v-G);if(d&&rt!==f.v+f.offset){f.offset=rt-f.v;var L=qo((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=ee.cache,Hi()}return!0}f.offset&&v(),x=!0},D,T,I,O,U=function(){N(),D.isActive()&&D.vars.scrollY>l&&(f()>l?D.progress(1)&&f(l):D.resetTo("scrollY",l))};return d&&It.set(d,{y:"+=0"}),t.ignoreCheck=function(H){return dr&&H.type==="touchmove"&&y(H)||g>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},t.onPress=function(){x=!1;var H=g;g=qo((ce.visualViewport&&ce.visualViewport.scale||1)/p),D.pause(),H!==g&&th(c,g>1.01?!0:n?!1:"x"),T=A(),I=f(),N(),_=qr},t.onRelease=t.onGestureStart=function(H,G){if(f.offset&&v(),!G)O.restart(!0);else{ee.cache++;var rt=M(),L,at;n&&(L=A(),at=L+rt*.05*-H.velocityX/.227,rt*=EA(A,L,at,Ci(c,gn)),D.vars.scrollX=w(at)),L=f(),at=L+rt*.05*-H.velocityY/.227,rt*=EA(f,L,at,Ci(c,Xe)),D.vars.scrollY=R(at),D.invalidate().duration(rt).play(.01),(dr&&D.vars.scrollY>=l||L>=l-1)&&It.to({},{onUpdate:U,duration:rt})}o&&o(H)},t.onWheel=function(){D._ts&&D.pause(),_n()-m>1e3&&(_=0,m=_n())},t.onChange=function(H,G,rt,L,at){if(qr!==_&&N(),G&&n&&A(w(L[2]===G?T+(H.startX-H.x):A()+G-L[1])),rt){f.offset&&v();var Rt=at[2]===rt,Lt=Rt?I+H.startY-H.y:f()+rt-at[1],Z=R(Lt);Rt&&Lt!==Z&&(I+=Z-Lt),f(Z)}(rt||G)&&Hi()},t.onEnable=function(){th(c,n?!1:"x"),Jt.addEventListener("refresh",U),sn(ce,"resize",U),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=A.smooth=!1),B.enable()},t.onDisable=function(){th(c,!0),rn(ce,"resize",U),Jt.removeEventListener("refresh",U),B.kill()},t.lockAxis=t.lockAxis!==!1,a=new He(t),a.iOS=dr,dr&&!f()&&f(1),dr&&It.ticker.add(bi),O=a._dc,D=It.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:GA(f,f(),function(){return D.pause()})},onUpdate:Hi,onComplete:O.vars.onComplete}),a};Jt.sort=function(r){return ne.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};Jt.observe=function(r){return new He(r)};Jt.normalizeScroll=function(r){if(typeof r>"u")return Cn;if(r===!0&&Cn)return Cn.enable();if(r===!1){Cn&&Cn.kill(),Cn=r;return}var t=r instanceof He?r:s_(r);return Cn&&Cn.target===t.target&&Cn.kill(),Jr(t.target)&&(Cn=t),t};Jt.core={_getVelocityProp:sl,_inputObserver:VA,_scrollers:ee,_proxies:fi,bridge:{ss:function(){oi||Zr("scrollStart"),oi=_n()},ref:function(){return vn}}};IA()&&It.registerPlugin(Jt);function XA(r,t,e){return Math.max(r,Math.min(t,e))}var Ah=class{constructor(){this.isRunning=!1,this.value=0,this.from=0,this.to=0,this.currentTime=0}advance(t){var e;if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=t;let i=XA(0,this.currentTime/this.duration,1);n=i>=1;let s=n?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=function(s,o,a,l){return function(u,h,d){return(1-d)*u+d*h}(s,o,1-Math.exp(-a*l))}(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),(e=this.onUpdate)===null||e===void 0||e.call(this,this.value,n)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:n,duration:i,easing:s,onStart:o,onUpdate:a}){this.from=this.value=t,this.to=e,this.lerp=n,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,o?.(),this.onUpdate=a}},mh=class{constructor(t,e,{autoResize:n=!0,debounce:i=250}={}){this.wrapper=t,this.content=e,this.width=0,this.height=0,this.scrollHeight=0,this.scrollWidth=0,this.resize=()=>{this.onWrapperResize(),this.onContentResize()},this.onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)},this.onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)},n&&(this.debouncedResize=function(o,a){let l;return function(...c){let u=this;clearTimeout(l),l=setTimeout(()=>{l=void 0,o.apply(u,c)},a)}}(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,e;(t=this.wrapperResizeObserver)===null||t===void 0||t.disconnect(),(e=this.contentResizeObserver)===null||e===void 0||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},bl=class{constructor(){this.events={}}emit(t,...e){var n;let i=this.events[t]||[];for(let s=0,o=i.length;s<o;s++)(n=i[s])===null||n===void 0||n.call(i,...e)}on(t,e){var n;return!((n=this.events[t])===null||n===void 0)&&n.push(e)||(this.events[t]=[e]),()=>{var i;this.events[t]=(i=this.events[t])===null||i===void 0?void 0:i.filter(s=>e!==s)}}off(t,e){var n;this.events[t]=(n=this.events[t])===null||n===void 0?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}},WA=100/6,pr={passive:!1},gh=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,this.touchStart={x:0,y:0},this.lastDelta={x:0,y:0},this.window={width:0,height:0},this.emitter=new bl,this.onTouchStart=n=>{let{clientX:i,clientY:s}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})},this.onTouchMove=n=>{let{clientX:i,clientY:s}=n.targetTouches?n.targetTouches[0]:n,o=-(i-this.touchStart.x)*this.options.touchMultiplier,a=-(s-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:o,y:a},this.emitter.emit("scroll",{deltaX:o,deltaY:a,event:n})},this.onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})},this.onWheel=n=>{let{deltaX:i,deltaY:s,deltaMode:o}=n;i*=o===1?WA:o===2?this.window.width:1,s*=o===1?WA:o===2?this.window.height:1,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})},this.onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}},window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,pr),this.element.addEventListener("touchstart",this.onTouchStart,pr),this.element.addEventListener("touchmove",this.onTouchMove,pr),this.element.addEventListener("touchend",this.onTouchEnd,pr)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,pr),this.element.removeEventListener("touchstart",this.onTouchStart,pr),this.element.removeEventListener("touchmove",this.onTouchMove,pr),this.element.removeEventListener("touchend",this.onTouchEnd,pr)}},Cl=class{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaMultiplier:a=35,duration:l,easing:c=x=>Math.min(1,1.001-Math.pow(2,-10*x)),lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f="vertical",touchMultiplier:A=1,wheelMultiplier:g=1,autoResize:p=!0,prevent:m,virtualScroll:M,__experimental__naiveDimensions:_=!1}={}){this._isScrolling=!1,this._isStopped=!1,this._isLocked=!1,this._preventNextNativeScrollEvent=!1,this._resetVelocityTimeout=null,this.time=0,this.userData={},this.lastVelocity=0,this.velocity=0,this.direction=0,this.animate=new Ah,this.emitter=new bl,this.onPointerDown=x=>{x.button===1&&this.reset()},this.onVirtualScroll=x=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(x)===!1)return;let{deltaX:B,deltaY:E,event:w}=x;if(this.emitter.emit("virtual-scroll",{deltaX:B,deltaY:E,event:w}),w.ctrlKey)return;let R=w.type.includes("touch"),N=w.type.includes("wheel");if(this.isTouching=w.type==="touchstart"||w.type==="touchmove",this.options.syncTouch&&R&&w.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();let v=B===0&&E===0,y=this.options.gestureOrientation==="vertical"&&E===0||this.options.gestureOrientation==="horizontal"&&B===0;if(v||y)return;let D=w.composedPath();D=D.slice(0,D.indexOf(this.rootElement));let T=this.options.prevent;if(D.find(H=>{var G,rt,L,at,Rt;return H instanceof HTMLElement&&(typeof T=="function"&&T?.(H)||((G=H.hasAttribute)===null||G===void 0?void 0:G.call(H,"data-lenis-prevent"))||R&&((rt=H.hasAttribute)===null||rt===void 0?void 0:rt.call(H,"data-lenis-prevent-touch"))||N&&((L=H.hasAttribute)===null||L===void 0?void 0:L.call(H,"data-lenis-prevent-wheel"))||((at=H.classList)===null||at===void 0?void 0:at.contains("lenis"))&&!(!((Rt=H.classList)===null||Rt===void 0)&&Rt.contains("lenis-stopped")))}))return;if(this.isStopped||this.isLocked)return void w.preventDefault();if(!(this.options.syncTouch&&R||this.options.smoothWheel&&N))return this.isScrolling="native",void this.animate.stop();w.preventDefault();let I=E;this.options.gestureOrientation==="both"?I=Math.abs(E)>Math.abs(B)?E:B:this.options.gestureOrientation==="horizontal"&&(I=B);let O=R&&this.options.syncTouch,U=R&&w.type==="touchend"&&Math.abs(I)>5;U&&(I=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+I,Object.assign({programmatic:!1},O?{lerp:U?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling==="native"){let x=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-x,this.direction=Math.sign(this.animatedScroll-x),this.isScrolling="native",this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}},window.lenisVersion="1.1.13",t&&t!==document.documentElement&&t!==document.body||(t=window),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaMultiplier:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:A,wheelMultiplier:g,autoResize:p,prevent:m,virtualScroll:M,__experimental__naiveDimensions:_},this.dimensions=new mh(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new gh(n,{touchMultiplier:A,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName()}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}setScroll(t){this.isHorizontal?this.rootElement.scrollLeft=t:this.rootElement.scrollTop=t}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(t){let e=t-(this.time||t);this.time=t,this.animate.advance(.001*e)}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,duration:s=this.options.duration,easing:o=this.options.easing,lerp:a=this.options.lerp,onStart:l,onComplete:c,force:u=!1,programmatic:h=!0,userData:d}={}){if(!this.isStopped&&!this.isLocked||u){if(typeof t=="string"&&["top","left","start"].includes(t))t=0;else if(typeof t=="string"&&["bottom","right","end"].includes(t))t=this.limit;else{let f;if(typeof t=="string"?f=document.querySelector(t):t instanceof HTMLElement&&t?.nodeType&&(f=t),f){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?g.left:g.top}let A=f.getBoundingClientRect();t=(this.isHorizontal?A.left:A.top)+this.animatedScroll}}if(typeof t=="number"){if(t+=e,t=Math.round(t),this.options.infinite?h&&(this.targetScroll=this.animatedScroll=this.scroll):t=XA(0,t,this.limit),t===this.targetScroll)return l?.(this),void(c==null||c(this));if(this.userData=d??{},n)return this.animatedScroll=this.targetScroll=t,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),void(this.userData={});h||(this.targetScroll=t),this.animate.fromTo(this.animatedScroll,t,{duration:s,easing:o,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(f,A)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=f-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=f,this.setScroll(this.scroll),h&&(this.targetScroll=f),A||this.emit(),A&&(this.reset(),this.emit(),c?.(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?function(e,n){return(e%n+n)%n}(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let t="lenis";return this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var wd="169";var o_=0,YA=1,a_=2;var tg=1,l_=2,Yi=3,Mr=0,an=1,zn=2,yr=0,no=1,Jn=2,qA=3,JA=4,c_=5,ss=100,u_=101,h_=102,f_=103,d_=104,p_=200,A_=201,m_=202,g_=203,Zh=204,jh=205,v_=206,__=207,x_=208,y_=209,w_=210,M_=211,E_=212,S_=213,b_=214,$h=0,tf=1,ef=2,oo=3,nf=4,rf=5,sf=6,of=7,eg=0,C_=1,T_=2,wr=0,B_=1,P_=2,R_=3,Ba=4,D_=5,I_=6,L_=7;var ng=300,ao=301,lo=302,af=303,lf=304,Uc=306,cf=1e3,ls=1001,uf=1002,li=1003,F_=1004;var Tl=1005;var gi=1006,vh=1007;var cs=1008;var Zi=1009,ig=1010,rg=1011,va=1012,Md=1013,us=1014,Ji=1015,Pa=1016,Ed=1017,Sd=1018,co=1020,sg=35902,og=1021,ag=1022,vi=1023,lg=1024,cg=1025,io=1026,uo=1027,ug=1028,bd=1029,hg=1030,Cd=1031;var Td=1033,ic=33776,rc=33777,sc=33778,oc=33779,hf=35840,ff=35841,df=35842,pf=35843,Af=36196,mf=37492,gf=37496,vf=37808,_f=37809,xf=37810,yf=37811,wf=37812,Mf=37813,Ef=37814,Sf=37815,bf=37816,Cf=37817,Tf=37818,Bf=37819,Pf=37820,Rf=37821,ac=36492,Df=36494,If=36495,fg=36283,Lf=36284,Ff=36285,Uf=36286;var cc=2300,Nf=2301,_h=2302,KA=2400,ZA=2401,jA=2402;var U_=3200,N_=3201;var O_=0,z_=1,Bi="",On="srgb",Tr="srgb-linear",Bd="display-p3",Nc="display-p3-linear",uc="linear",Se="srgb",hc="rec709",fc="p3";var zs=7680;var $A=519,k_=512,H_=513,Q_=514,dg=515,G_=516,V_=517,W_=518,X_=519,tm=35044;var em="300 es",Ki=2e3,dc=2001,Er=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nm=1234567,fa=Math.PI/180,_a=180/Math.PI;function ms(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function fn(r,t,e){return Math.max(t,Math.min(e,r))}function Pd(r,t){return(r%t+t)%t}function Y_(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function q_(r,t,e){return r!==t?(e-r)/(t-r):0}function da(r,t,e){return(1-e)*r+e*t}function J_(r,t,e,n){return da(r,t,1-Math.exp(-e*n))}function K_(r,t=1){return t-Math.abs(Pd(r,t*2)-t)}function Z_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function j_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function $_(r,t){return r+Math.floor(Math.random()*(t-r+1))}function tx(r,t){return r+Math.random()*(t-r)}function ex(r){return r*(.5-Math.random())}function nx(r){r!==void 0&&(nm=r);let t=nm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ix(r){return r*fa}function rx(r){return r*_a}function sx(r){return(r&r-1)===0&&r!==0}function ox(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ax(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function lx(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*A,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*A,a*c);break;case"ZYZ":r.set(l*A,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $s(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ra={DEG2RAD:fa,RAD2DEG:_a,generateUUID:ms,clamp:fn,euclideanModulo:Pd,mapLinear:Y_,inverseLerp:q_,lerp:da,damp:J_,pingpong:K_,smoothstep:Z_,smootherstep:j_,randInt:$_,randFloat:tx,randFloatSpread:ex,seededRandom:nx,degToRad:ix,radToDeg:rx,isPowerOfTwo:sx,ceilPowerOfTwo:ox,floorPowerOfTwo:ax,setQuaternionFromProperEuler:lx,normalize:Rn,denormalize:$s},xt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],A=n[8],g=i[0],p=i[3],m=i[6],M=i[1],_=i[4],x=i[7],B=i[2],E=i[5],w=i[8];return s[0]=o*g+a*M+l*B,s[3]=o*p+a*_+l*E,s[6]=o*m+a*x+l*w,s[1]=c*g+u*M+h*B,s[4]=c*p+u*_+h*E,s[7]=c*m+u*x+h*w,s[2]=d*g+f*M+A*B,s[5]=d*p+f*_+A*E,s[8]=d*m+f*x+A*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,A=e*h+n*d+i*f;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=h*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xh.makeScale(t,e)),this}rotate(t){return this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new te;function pg(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function pc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cx(){let r=pc("canvas");return r.style.display="block",r}var im={};function lc(r){r in im||(im[r]=!0,console.warn(r))}function ux(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hx(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fx(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var rm=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sm=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sa={[Tr]:{transfer:uc,primaries:hc,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[On]:{transfer:Se,primaries:hc,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Nc]:{transfer:uc,primaries:fc,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(sm),fromReference:r=>r.applyMatrix3(rm)},[Bd]:{transfer:Se,primaries:fc,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(sm),fromReference:r=>r.applyMatrix3(rm).convertLinearToSRGB()}},dx=new Set([Tr,Nc]),de={enabled:!0,_workingColorSpace:Tr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!dx.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=sa[t].toReference,i=sa[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return sa[r].primaries},getTransfer:function(r){return r===Bi?uc:sa[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(sa[t].luminanceCoefficients)}};function ro(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yh(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ks,Of=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=pc("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ro(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ro(e[n]/255)*255):e[n]=ro(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},px=0,Ac=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(wh(i[o].image)):s.push(wh(i[o]))}else s=wh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function wh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Of.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ax=0,Kn=class r extends Er{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ls,i=ls,s=gi,o=cs,a=vi,l=Zi,c=r.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=ms(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ng)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cf:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case uf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cf:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case uf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=ng;Kn.DEFAULT_ANISOTROPY=1;var Fe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],A=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(A-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(A+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(f+1)/2,B=(m+1)/2,E=(u+d)/4,w=(h+g)/4,R=(A+p)/4;return _>x&&_>B?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=w/n):x>B?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=R/i):B<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(B),n=w/s,i=R/s),this.set(n,i,s,e),this}let M=Math.sqrt((p-A)*(p-A)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-A)/M,this.y=(h-g)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends Er{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Kn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ac(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mc=class extends Kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kf=class extends Kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],A=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=A,t[e+3]=g;return}if(h!==g||l!==d||c!==f||u!==A){let p=1-a,m=l*d+c*f+u*A+h*g,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let B=Math.sqrt(_),E=Math.atan2(B,m*M);p=Math.sin(p*E)/B,a=Math.sin(a*E)/B}let x=a*M;if(l=l*p+d*x,c=c*p+f*x,u=u*p+A*x,h=h*p+g*x,p===1-a){let B=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=B,c*=B,u*=B,h*=B}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],A=s[o+3];return t[e]=a*A+u*h+l*f-c*d,t[e+1]=l*A+u*d+c*h-a*f,t[e+2]=c*A+u*f+a*d-l*h,t[e+3]=u*A-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),A=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*A,this._y=c*f*h-d*u*A,this._z=c*u*A+d*f*h,this._w=c*u*h-d*f*A;break;case"YXZ":this._x=d*u*h+c*f*A,this._y=c*f*h-d*u*A,this._z=c*u*A-d*f*h,this._w=c*u*h+d*f*A;break;case"ZXY":this._x=d*u*h-c*f*A,this._y=c*f*h+d*u*A,this._z=c*u*A+d*f*h,this._w=c*u*h-d*f*A;break;case"ZYX":this._x=d*u*h-c*f*A,this._y=c*f*h+d*u*A,this._z=c*u*A-d*f*h,this._w=c*u*h+d*f*A;break;case"YZX":this._x=d*u*h+c*f*A,this._y=c*f*h+d*u*A,this._z=c*u*A-d*f*h,this._w=c*u*h-d*f*A;break;case"XZY":this._x=d*u*h-c*f*A,this._y=c*f*h-d*u*A,this._z=c*u*A+d*f*h,this._w=c*u*h+d*f*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new z,om=new Sr,hs=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bl.copy(n.boundingBox)),Bl.applyMatrix4(t.matrixWorld),this.union(Bl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Pl.subVectors(this.max,oa),Hs.subVectors(t.a,oa),Qs.subVectors(t.b,oa),Gs.subVectors(t.c,oa),Ar.subVectors(Qs,Hs),mr.subVectors(Gs,Qs),jr.subVectors(Hs,Gs);let e=[0,-Ar.z,Ar.y,0,-mr.z,mr.y,0,-jr.z,jr.y,Ar.z,0,-Ar.x,mr.z,0,-mr.x,jr.z,0,-jr.x,-Ar.y,Ar.x,0,-mr.y,mr.x,0,-jr.y,jr.x,0];return!Eh(e,Hs,Qs,Gs,Pl)||(e=[1,0,0,0,1,0,0,0,1],!Eh(e,Hs,Qs,Gs,Pl))?!1:(Rl.crossVectors(Ar,mr),e=[Rl.x,Rl.y,Rl.z],Eh(e,Hs,Qs,Gs,Pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qi=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,Bl=new hs,Hs=new z,Qs=new z,Gs=new z,Ar=new z,mr=new z,jr=new z,oa=new z,Pl=new z,Rl=new z,$r=new z;function Eh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){$r.fromArray(r,s);let a=i.x*Math.abs($r.x)+i.y*Math.abs($r.y)+i.z*Math.abs($r.z),l=t.dot($r),c=e.dot($r),u=n.dot($r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mx=new hs,aa=new z,Sh=new z,fs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Sh)),this.expandByPoint(aa.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gi=new z,bh=new z,Dl=new z,gr=new z,Ch=new z,Il=new z,Th=new z,ho=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){bh.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(bh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=gr.dot(this.direction),l=-gr.dot(Dl),c=gr.lengthSq(),u=Math.abs(1-o*o),h,d,f,A;if(u>0)if(h=o*l-a,d=o*a-l,A=s*u,h>=0)if(d>=-A)if(d<=A){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-A?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=A?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(bh).addScaledVector(Dl,d),f}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,i,s){Ch.subVectors(e,t),Il.subVectors(n,t),Th.crossVectors(Ch,Il);let o=this.direction.dot(Th),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,t);let l=a*this.direction.dot(Il.crossVectors(gr,Il));if(l<0)return null;let c=a*this.direction.dot(Ch.cross(gr));if(c<0||l+c>o)return null;let u=-a*gr.dot(Th);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class r{constructor(t,e,n,i,s,o,a,l,c,u,h,d,f,A,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,d,f,A,g,p)}set(t,e,n,i,s,o,a,l,c,u,h,d,f,A,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=A,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),s=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,f=o*h,A=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+A*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=A+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,A=c*u,g=c*h;e[0]=d+g*a,e[4]=A*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-A,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,A=c*u,g=c*h;e[0]=d-g*a,e[4]=-o*h,e[8]=A+f*a,e[1]=f+A*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,A=a*u,g=a*h;e[0]=l*u,e[4]=A*c-f,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=f*c-A,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,A=a*l,g=a*c;e[0]=l*u,e[4]=g-d*h,e[8]=A*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+A,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*l,f=o*c,A=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+g,e[5]=o*u,e[9]=f*h-A,e[2]=A*h-f,e[6]=a*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gx,t,vx)}lookAt(t,e,n){let i=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vr.crossVectors(n,Yn),vr.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vr.crossVectors(n,Yn)),vr.normalize(),Ll.crossVectors(Yn,vr),i[0]=vr.x,i[4]=Ll.x,i[8]=Yn.x,i[1]=vr.y,i[5]=Ll.y,i[9]=Yn.y,i[2]=vr.z,i[6]=Ll.z,i[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],A=n[2],g=n[6],p=n[10],m=n[14],M=n[3],_=n[7],x=n[11],B=n[15],E=i[0],w=i[4],R=i[8],N=i[12],v=i[1],y=i[5],D=i[9],T=i[13],I=i[2],O=i[6],U=i[10],H=i[14],G=i[3],rt=i[7],L=i[11],at=i[15];return s[0]=o*E+a*v+l*I+c*G,s[4]=o*w+a*y+l*O+c*rt,s[8]=o*R+a*D+l*U+c*L,s[12]=o*N+a*T+l*H+c*at,s[1]=u*E+h*v+d*I+f*G,s[5]=u*w+h*y+d*O+f*rt,s[9]=u*R+h*D+d*U+f*L,s[13]=u*N+h*T+d*H+f*at,s[2]=A*E+g*v+p*I+m*G,s[6]=A*w+g*y+p*O+m*rt,s[10]=A*R+g*D+p*U+m*L,s[14]=A*N+g*T+p*H+m*at,s[3]=M*E+_*v+x*I+B*G,s[7]=M*w+_*y+x*O+B*rt,s[11]=M*R+_*D+x*U+B*L,s[15]=M*N+_*T+x*H+B*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],A=t[3],g=t[7],p=t[11],m=t[15];return A*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+p*(+e*c*h-e*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],A=t[12],g=t[13],p=t[14],m=t[15],M=h*p*c-g*d*c+g*l*f-a*p*f-h*l*m+a*d*m,_=A*d*c-u*p*c-A*l*f+o*p*f+u*l*m-o*d*m,x=u*g*c-A*h*c+A*a*f-o*g*f-u*a*m+o*h*m,B=A*h*l-u*g*l-A*a*d+o*g*d+u*a*p-o*h*p,E=e*M+n*_+i*x+s*B;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=M*w,t[1]=(g*d*s-h*p*s-g*i*f+n*p*f+h*i*m-n*d*m)*w,t[2]=(a*p*s-g*l*s+g*i*c-n*p*c-a*i*m+n*l*m)*w,t[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*w,t[4]=_*w,t[5]=(u*p*s-A*d*s+A*i*f-e*p*f-u*i*m+e*d*m)*w,t[6]=(A*l*s-o*p*s-A*i*c+e*p*c+o*i*m-e*l*m)*w,t[7]=(o*d*s-u*l*s+u*i*c-e*d*c-o*i*f+e*l*f)*w,t[8]=x*w,t[9]=(A*h*s-u*g*s-A*n*f+e*g*f+u*n*m-e*h*m)*w,t[10]=(o*g*s-A*a*s+A*n*c-e*g*c-o*n*m+e*a*m)*w,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*f-e*a*f)*w,t[12]=B*w,t[13]=(u*g*i-A*h*i+A*n*d-e*g*d-u*n*p+e*h*p)*w,t[14]=(A*a*i-o*g*i-A*n*l+e*g*l+o*n*p-e*a*p)*w,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,A=s*h,g=o*u,p=o*h,m=a*h,M=l*c,_=l*u,x=l*h,B=n.x,E=n.y,w=n.z;return i[0]=(1-(g+m))*B,i[1]=(f+x)*B,i[2]=(A-_)*B,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+m))*E,i[6]=(p+M)*E,i[7]=0,i[8]=(A+_)*w,i[9]=(p-M)*w,i[10]=(1-(d+g))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Vs.set(i[0],i[1],i[2]).length(),o=Vs.set(i[4],i[5],i[6]).length(),a=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ai.copy(this);let c=1/s,u=1/o,h=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,e.setFromRotationMatrix(Ai),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Ki){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),f,A;if(a===Ki)f=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(a===dc)f=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ki){let l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-s),d=(e+t)*c,f=(n+i)*u,A,g;if(a===Ki)A=(o+s)*h,g=-2*h;else if(a===dc)A=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new z,Ai=new Ne,gx=new z(0,0,0),vx=new z(1,1,1),vr=new z,Ll=new z,Yn=new z,am=new Ne,lm=new Sr,$i=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return am.makeRotationFromQuaternion(t),this.setFromRotationMatrix(am,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lm.setFromEuler(this),this.setFromQuaternion(lm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_x=0,cm=new z,Ws=new Sr,Vi=new Ne,Fl=new z,la=new z,xx=new z,yx=new Sr,um=new z(1,0,0),hm=new z(0,1,0),fm=new z(0,0,1),dm={type:"added"},wx={type:"removed"},Xs={type:"childadded",child:null},Bh={type:"childremoved",child:null},Zn=class r extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new z,e=new $i,n=new Sr,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new te}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(um,t)}rotateY(t){return this.rotateOnAxis(hm,t)}rotateZ(t){return this.rotateOnAxis(fm,t)}translateOnAxis(t,e){return cm.copy(t).applyQuaternion(this.quaternion),this.position.add(cm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(um,t)}translateY(t){return this.translateOnAxis(hm,t)}translateZ(t){return this.translateOnAxis(fm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fl.copy(t):Fl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(la,Fl,this.up):Vi.lookAt(Fl,la,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(Vi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dm),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wx),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dm),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,xx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,yx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Zn.DEFAULT_UP=new z(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new z,Wi=new z,Ph=new z,Xi=new z,Ys=new z,qs=new z,pm=new z,Rh=new z,Dh=new z,Ih=new z,Lh=new Fe,Fh=new Fe,Uh=new Fe,os=class r{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mi.subVectors(i,e),Wi.subVectors(n,e),Ph.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Wi),l=mi.dot(Ph),c=Wi.dot(Wi),u=Wi.dot(Ph),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,A=(o*u-a*l)*d;return s.set(1-f-A,A,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Lh.setScalar(0),Fh.setScalar(0),Uh.setScalar(0),Lh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Lh,s.x),o.addScaledVector(Fh,s.y),o.addScaledVector(Uh,s.z),o}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),Wi.subVectors(t,e),mi.cross(Wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ys.subVectors(i,n),qs.subVectors(s,n),Rh.subVectors(t,n);let l=Ys.dot(Rh),c=qs.dot(Rh);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,i);let u=Ys.dot(Dh),h=qs.dot(Dh);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ys,o);Ih.subVectors(t,s);let f=Ys.dot(Ih),A=qs.dot(Ih);if(A>=0&&f<=A)return e.copy(s);let g=f*c-l*A;if(g<=0&&c>=0&&A<=0)return a=c/(c-A),e.copy(n).addScaledVector(qs,a);let p=u*A-f*h;if(p<=0&&h-u>=0&&f-A>=0)return pm.subVectors(s,i),a=(h-u)/(h-u+(f-A)),e.copy(i).addScaledVector(pm,a);let m=1/(p+g+d);return o=g*m,a=d*m,e.copy(n).addScaledVector(Ys,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Nh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=Pd(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Nh(o,s,t+1/3),this.g=Nh(o,s,t),this.b=Nh(o,s,t-1/3)}return de.toWorkingColorSpace(this,i),this}setStyle(t,e=On){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=Ag[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}copyLinearToSRGB(t){return this.r=yh(t.r),this.g=yh(t.g),this.b=yh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return de.fromWorkingColorSpace(yn.copy(this),t),Math.round(fn(yn.r*255,0,255))*65536+Math.round(fn(yn.g*255,0,255))*256+Math.round(fn(yn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,s=yn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=On){de.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_r),this.setHSL(_r.h+t,_r.s+e,_r.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_r),t.getHSL(Ul);let n=da(_r.h,Ul.h,e),i=da(_r.s,Ul.s,e),s=da(_r.l,Ul.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new qt;qt.NAMES=Ag;var Mx=0,br=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=no,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=jh,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$A,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==Mr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zh&&(n.blendSrc=this.blendSrc),this.blendDst!==jh&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$A&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tr=class extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=eg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new z,Nl=new xt,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tm,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nl.fromBufferAttribute(this,e),Nl.applyMatrix3(t),this.setXY(e,Nl.x,Nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$s(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$s(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$s(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),i=Rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),i=Rn(i,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tm&&(t.usage=this.usage),t}};var gc=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vc=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ex=0,ai=new Ne,Oh=new Zn,Js=new z,qn=new hs,ca=new hs,on=new z,Oe=class r extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?vc:gc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ye(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(qn.min,ca.min),qn.expandByPoint(on),on.addVectors(qn.max,ca.max),qn.expandByPoint(on)):(qn.expandByPoint(ca.min),qn.expandByPoint(ca.max))}qn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)on.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(on));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),on.add(Js)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new z,l[R]=new z;let c=new z,u=new z,h=new z,d=new xt,f=new xt,A=new xt,g=new z,p=new z;function m(R,N,v){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,N),A.fromBufferAttribute(s,v),u.sub(c),h.sub(c),f.sub(d),A.sub(d);let y=1/(f.x*A.y-A.x*f.y);isFinite(y)&&(g.copy(u).multiplyScalar(A.y).addScaledVector(h,-f.y).multiplyScalar(y),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-A.x).multiplyScalar(y),a[R].add(g),a[N].add(g),a[v].add(g),l[R].add(p),l[N].add(p),l[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,N=M.length;R<N;++R){let v=M[R],y=v.start,D=v.count;for(let T=y,I=y+D;T<I;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let _=new z,x=new z,B=new z,E=new z;function w(R){B.fromBufferAttribute(i,R),E.copy(B);let N=a[R];_.copy(N),_.sub(B.multiplyScalar(B.dot(N))).normalize(),x.crossVectors(E,N);let y=x.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,y)}for(let R=0,N=M.length;R<N;++R){let v=M[R],y=v.start,D=v.count;for(let T=y,I=y+D;T<I;T+=3)w(t.getX(T+0)),w(t.getX(T+1)),w(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let A=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,A),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,A=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let m=0;m<u;m++)d[A++]=c[f++]}return new be(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Am=new Ne,ts=new ho,Ol=new fs,mm=new z,zl=new z,kl=new z,Hl=new z,zh=new z,Ql=new z,gm=new z,Gl=new z,pe=class extends Zn{constructor(t=new Oe,e=new tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Ql.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(zh.fromBufferAttribute(h,t),o?Ql.addScaledVector(zh,u):Ql.addScaledVector(zh.sub(e),u))}e.add(Ql)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),ts.copy(t.ray).recast(t.near),!(Ol.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ol,mm)===null||ts.origin.distanceToSquared(mm)>(t.far-t.near)**2))&&(Am.copy(s).invert(),ts.copy(t.ray).applyMatrix4(Am),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let p=d[A],m=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,B=_;x<B;x+=3){let E=a.getX(x),w=a.getX(x+1),R=a.getX(x+2);i=Vl(this,m,t,n,c,u,h,E,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let A=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=A,m=g;p<m;p+=3){let M=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);i=Vl(this,o,t,n,c,u,h,M,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let p=d[A],m=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,B=_;x<B;x+=3){let E=x,w=x+1,R=x+2;i=Vl(this,m,t,n,c,u,h,E,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let A=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=A,m=g;p<m;p+=3){let M=p,_=p+1,x=p+2;i=Vl(this,o,t,n,c,u,h,M,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Sx(r,t,e,n,i,s,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Mr,a),l===null)return null;Gl.copy(a),Gl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Gl);return c<e.near||c>e.far?null:{distance:c,point:Gl.clone(),object:r}}function Vl(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,zl),r.getVertexPosition(l,kl),r.getVertexPosition(c,Hl);let u=Sx(r,t,e,n,zl,kl,Hl,gm);if(u){let h=new z;os.getBarycoord(gm,zl,kl,Hl,h),i&&(u.uv=os.getInterpolatedAttribute(i,a,l,c,h,new xt)),s&&(u.uv1=os.getInterpolatedAttribute(s,a,l,c,h,new xt)),o&&(u.normal=os.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};os.getNormal(zl,kl,Hl,d.normal),u.face=d,u.barycoord=h}return u}var ya=class r extends Oe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;A("z","y","x",-1,-1,n,e,t,o,s,0),A("z","y","x",1,-1,n,e,-t,o,s,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,s,4),A("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(h,2));function A(g,p,m,M,_,x,B,E,w,R,N){let v=x/w,y=B/R,D=x/2,T=B/2,I=E/2,O=w+1,U=R+1,H=0,G=0,rt=new z;for(let L=0;L<U;L++){let at=L*y-T;for(let Rt=0;Rt<O;Rt++){let Lt=Rt*v-D;rt[g]=Lt*M,rt[p]=at*_,rt[m]=I,c.push(rt.x,rt.y,rt.z),rt[g]=0,rt[p]=0,rt[m]=E>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Rt/w),h.push(1-L/R),H+=1}}for(let L=0;L<R;L++)for(let at=0;at<w;at++){let Rt=d+at+O*L,Lt=d+at+O*(L+1),Z=d+(at+1)+O*(L+1),J=d+(at+1)+O*L;l.push(Rt,Lt,J),l.push(Lt,Z,J),G+=6}a.addGroup(f,G,N),f+=G,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Dn(r){let t={};for(let e=0;e<r.length;e++){let n=fo(r[e]);for(let i in n)t[i]=n[i]}return t}function bx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function mg(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Cx={clone:fo,merge:Dn},Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fo(t.uniforms),this.uniformsGroups=bx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},po=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new z,vm=new xt,_m=new xt,je=class extends po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xr.x,xr.y).multiplyScalar(-t/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-t/xr.z)}getViewSize(t,e){return this.getViewBounds(t,vm,_m),e.subVectors(_m,vm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Zs=1,Hf=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(Ks,Zs,t,e);i.layers=this.layers,this.add(i);let s=new je(Ks,Zs,t,e);s.layers=this.layers,this.add(s);let o=new je(Ks,Zs,t,e);o.layers=this.layers,this.add(o);let a=new je(Ks,Zs,t,e);a.layers=this.layers,this.add(a);let l=new je(Ks,Zs,t,e);l.layers=this.layers,this.add(l);let c=new je(Ks,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},_c=class extends Kn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ao,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qf=class extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _c(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ya(5,5,5),s=new he({name:"CubemapFromEquirect",uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:yr});s.uniforms.tEquirect.value=e;let o=new pe(i,s),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=gi),new Hf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},kh=new z,Px=new z,Rx=new te,qi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kh.subVectors(n,e).cross(Px.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rx.getNormalMatrix(t),i=this.coplanarPoint(kh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new fs,Wl=new z,xc=class{constructor(t=new qi,e=new qi,n=new qi,i=new qi,s=new qi,o=new qi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ki){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],A=i[9],g=i[10],p=i[11],m=i[12],M=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,p-f,x-m).normalize(),n[1].setComponents(l+s,d+c,p+f,x+m).normalize(),n[2].setComponents(l+o,d+u,p+A,x+M).normalize(),n[3].setComponents(l-o,d-u,p-A,x-M).normalize(),n[4].setComponents(l-a,d-h,p-g,x-_).normalize(),e===Ki)n[5].setComponents(l+a,d+h,p+g,x+_).normalize();else if(e===dc)n[5].setComponents(a,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Wl.x=i.normal.x>0?t.max.x:t.min.x,Wl.y=i.normal.y>0?t.max.y:t.min.y,Wl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gg(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Dx(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,A)=>f.start-A.start);let d=0;for(let f=1;f<h.length;f++){let A=h[d],g=h[f];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,A=h.length;f<A;f++){let g=h[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var jn=class r extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],A=[],g=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let _=0;_<c;_++){let x=_*h-s;A.push(x,-M,0),g.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let _=M+c*m,x=M+c*(m+1),B=M+1+c*(m+1),E=M+1+c*m;f.push(_,x,E),f.push(x,B,E)}this.setIndex(f),this.setAttribute("position",new ye(A,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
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
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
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
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,Yx=`#ifdef USE_BUMPMAP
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`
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
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,by=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Py=`PhysicalMaterial material;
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
#endif`,Ry=`struct PhysicalMaterial {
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
}`,Dy=`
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qy=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ew=`#ifdef USE_NORMALMAP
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
#endif`,nw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ow=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Aw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gw=`float getShadowMask() {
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
}`,vw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_w=`#ifdef USE_SKINNING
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
#endif`,xw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yw=`#ifdef USE_SKINNING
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
#endif`,ww=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ew=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bw=`#ifdef USE_TRANSMISSION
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
#endif`,Cw=`#ifdef USE_TRANSMISSION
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iw=`uniform sampler2D t2D;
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
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`#include <common>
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
}`,zw=`#if DEPTH_PACKING == 3200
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
}`,kw=`#define DISTANCE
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
}`,Hw=`#define DISTANCE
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vw=`uniform float scale;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Xw=`#include <common>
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
}`,Yw=`uniform vec3 diffuse;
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
}`,qw=`#define LAMBERT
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
}`,Jw=`#define LAMBERT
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
}`,Kw=`#define MATCAP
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
}`,Zw=`#define MATCAP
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
}`,jw=`#define NORMAL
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
}`,$w=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,sM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ix,alphahash_pars_fragment:Lx,alphamap_fragment:Fx,alphamap_pars_fragment:Ux,alphatest_fragment:Nx,alphatest_pars_fragment:Ox,aomap_fragment:zx,aomap_pars_fragment:kx,batching_pars_vertex:Hx,batching_vertex:Qx,begin_vertex:Gx,beginnormal_vertex:Vx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:qx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:Zx,color_fragment:jx,color_pars_fragment:$x,color_pars_vertex:ty,color_vertex:ey,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:ry,displacementmap_pars_vertex:sy,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:hy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Sy,envmap_vertex:Ay,fog_vertex:my,fog_pars_vertex:gy,fog_fragment:vy,fog_pars_fragment:_y,gradientmap_pars_fragment:xy,lightmap_pars_fragment:yy,lights_lambert_fragment:wy,lights_lambert_pars_fragment:My,lights_pars_begin:Ey,lights_toon_fragment:by,lights_toon_pars_fragment:Cy,lights_phong_fragment:Ty,lights_phong_pars_fragment:By,lights_physical_fragment:Py,lights_physical_pars_fragment:Ry,lights_fragment_begin:Dy,lights_fragment_maps:Iy,lights_fragment_end:Ly,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Oy,map_fragment:zy,map_pars_fragment:ky,map_particle_fragment:Hy,map_particle_pars_fragment:Qy,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Wy,morphcolor_vertex:Xy,morphnormal_vertex:Yy,morphtarget_pars_vertex:qy,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:Zy,normal_pars_fragment:jy,normal_pars_vertex:$y,normal_vertex:tw,normalmap_pars_fragment:ew,clearcoat_normal_fragment_begin:nw,clearcoat_normal_fragment_maps:iw,clearcoat_pars_fragment:rw,iridescence_pars_fragment:sw,opaque_fragment:ow,packing:aw,premultiplied_alpha_fragment:lw,project_vertex:cw,dithering_fragment:uw,dithering_pars_fragment:hw,roughnessmap_fragment:fw,roughnessmap_pars_fragment:dw,shadowmap_pars_fragment:pw,shadowmap_pars_vertex:Aw,shadowmap_vertex:mw,shadowmask_pars_fragment:gw,skinbase_vertex:vw,skinning_pars_vertex:_w,skinning_vertex:xw,skinnormal_vertex:yw,specularmap_fragment:ww,specularmap_pars_fragment:Mw,tonemapping_fragment:Ew,tonemapping_pars_fragment:Sw,transmission_fragment:bw,transmission_pars_fragment:Cw,uv_pars_fragment:Tw,uv_pars_vertex:Bw,uv_vertex:Pw,worldpos_vertex:Rw,background_vert:Dw,background_frag:Iw,backgroundCube_vert:Lw,backgroundCube_frag:Fw,cube_vert:Uw,cube_frag:Nw,depth_vert:Ow,depth_frag:zw,distanceRGBA_vert:kw,distanceRGBA_frag:Hw,equirect_vert:Qw,equirect_frag:Gw,linedashed_vert:Vw,linedashed_frag:Ww,meshbasic_vert:Xw,meshbasic_frag:Yw,meshlambert_vert:qw,meshlambert_frag:Jw,meshmatcap_vert:Kw,meshmatcap_frag:Zw,meshnormal_vert:jw,meshnormal_frag:$w,meshphong_vert:tM,meshphong_frag:eM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:rM,meshtoon_frag:sM,points_vert:oM,points_frag:aM,shadow_vert:lM,shadow_frag:cM,sprite_vert:uM,sprite_frag:hM},Ct={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ti={basic:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Dn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Dn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Dn([Ct.points,Ct.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Dn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Dn([Ct.common,Ct.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Dn([Ct.sprite,Ct.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Dn([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Dn([Ct.lights,Ct.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ti.physical={uniforms:Dn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Xl={r:0,b:0,g:0},ns=new $i,fM=new Ne;function dM(r,t,e,n,i,s,o){let a=new qt(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function A(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1,x=A(M);x===null?m(a,l):x&&x.isColor&&(m(x,1),_=!0);let B=r.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(M,_){let x=A(_);x&&(x.isCubeTexture||x.mapping===Uc)?(u===void 0&&(u=new pe(new ya(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:fo(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ns.copy(_.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(ns)),u.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,(h!==x||d!==x.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pe(new jn(2,2),new he({name:"BackgroundMaterial",uniforms:fo(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(Xl,mg(r)),n.buffers.color.setClear(Xl.r,Xl.g,Xl.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:g,addToRenderList:p}}function pM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(v,y,D,T,I){let O=!1,U=h(T,D,y);s!==U&&(s=U,c(s.object)),O=f(v,T,D,I),O&&A(v,T,D,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(v,y,D,T),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function u(v){return r.deleteVertexArray(v)}function h(v,y,D){let T=D.wireframe===!0,I=n[v.id];I===void 0&&(I={},n[v.id]=I);let O=I[y.id];O===void 0&&(O={},I[y.id]=O);let U=O[T];return U===void 0&&(U=d(l()),O[T]=U),U}function d(v){let y=[],D=[],T=[];for(let I=0;I<e;I++)y[I]=0,D[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:D,attributeDivisors:T,object:v,attributes:{},index:null}}function f(v,y,D,T){let I=s.attributes,O=y.attributes,U=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let L=I[G],at=O[G];if(at===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),L===void 0||L.attribute!==at||at&&L.data!==at.data)return!0;U++}return s.attributesNum!==U||s.index!==T}function A(v,y,D,T){let I={},O=y.attributes,U=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let L=O[G];L===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(L=v.instanceColor));let at={};at.attribute=L,L&&L.data&&(at.data=L.data),I[G]=at,U++}s.attributes=I,s.attributesNum=U,s.index=T}function g(){let v=s.newAttributes;for(let y=0,D=v.length;y<D;y++)v[y]=0}function p(v){m(v,0)}function m(v,y){let D=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;D[v]=1,T[v]===0&&(r.enableVertexAttribArray(v),T[v]=1),I[v]!==y&&(r.vertexAttribDivisor(v,y),I[v]=y)}function M(){let v=s.newAttributes,y=s.enabledAttributes;for(let D=0,T=y.length;D<T;D++)y[D]!==v[D]&&(r.disableVertexAttribArray(D),y[D]=0)}function _(v,y,D,T,I,O,U){U===!0?r.vertexAttribIPointer(v,y,D,I,O):r.vertexAttribPointer(v,y,D,T,I,O)}function x(v,y,D,T){g();let I=T.attributes,O=D.getAttributes(),U=y.defaultAttributeValues;for(let H in O){let G=O[H];if(G.location>=0){let rt=I[H];if(rt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),rt!==void 0){let L=rt.normalized,at=rt.itemSize,Rt=t.get(rt);if(Rt===void 0)continue;let Lt=Rt.buffer,Z=Rt.type,J=Rt.bytesPerElement,ct=Z===r.INT||Z===r.UNSIGNED_INT||rt.gpuType===Md;if(rt.isInterleavedBufferAttribute){let K=rt.data,ut=K.stride,gt=rt.offset;if(K.isInstancedInterleavedBuffer){for(let vt=0;vt<G.locationSize;vt++)m(G.location+vt,K.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<G.locationSize;vt++)p(G.location+vt);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let vt=0;vt<G.locationSize;vt++)_(G.location+vt,at/G.locationSize,Z,L,ut*J,(gt+at/G.locationSize*vt)*J,ct)}else{if(rt.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)m(G.location+K,rt.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let K=0;K<G.locationSize;K++)p(G.location+K);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let K=0;K<G.locationSize;K++)_(G.location+K,at/G.locationSize,Z,L,at*J,at/G.locationSize*K*J,ct)}}else if(U!==void 0){let L=U[H];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(G.location,L);break;case 3:r.vertexAttrib3fv(G.location,L);break;case 4:r.vertexAttrib4fv(G.location,L);break;default:r.vertexAttrib1fv(G.location,L)}}}}M()}function B(){R();for(let v in n){let y=n[v];for(let D in y){let T=y[D];for(let I in T)u(T[I].object),delete T[I];delete y[D]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let y=n[v.id];for(let D in y){let T=y[D];for(let I in T)u(T[I].object),delete T[I];delete y[D]}delete n[v.id]}function w(v){for(let y in n){let D=n[y];if(D[v.id]===void 0)continue;let T=D[v.id];for(let I in T)u(T[I].object),delete T[I];delete D[v.id]}}function R(){N(),o=!0,s!==i&&(s=i,c(s.object))}function N(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:N,dispose:B,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function AM(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let A=0;A<h;A++)f+=u[A];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let A=0;A<c.length;A++)o(c[A],u[A],d[A]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let A=0;for(let g=0;g<h;g++)A+=u[g];for(let g=0;g<d.length;g++)e.update(A,n,d[g])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==vi&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Zi&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ji&&!R)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),B=A>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:B,maxSamples:E}}function gM(r){let t=this,e=null,n=0,i=!1,s=!1,o=new qi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let A=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||A===null||A.length===0||s&&!p)s?u(null):c();else{let M=s?0:n,_=M*4,x=m.clippingState||null;l.value=x,x=u(A,d,_,f);for(let B=0;B!==_;++B)x[B]=e[B];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,A){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,A!==!0||p===null){let m=f+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=f;_!==g;++_,x+=4)o.copy(h[_]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function vM(r){let t=new WeakMap;function e(o,a){return a===af?o.mapping=ao:a===lf&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===af||a===lf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Gf=class extends po{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},to=4,xm=[.125,.215,.35,.446,.526,.582],as=20,Hh=new Gf,ym=new qt,Qh=null,Gh=0,Vh=0,Wh=!1,rs=(1+Math.sqrt(5))/2,js=1/rs,wm=[new z(-rs,js,0),new z(rs,js,0),new z(-js,0,rs),new z(js,0,rs),new z(0,rs,-js),new z(0,rs,js),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qh,Gh,Vh),this._renderer.xr.enabled=Wh,t.scissorTest=!1,Yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ao||t.mapping===lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Pa,format:vi,colorSpace:Tr,depthBuffer:!1},i=Mm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_M(s)),this._blurMaterial=xM(s,t,e)}return i}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Hh)}_sceneToCubeUV(t,e,n,i){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ym),u.toneMapping=wr,u.autoClear=!1;let f=new tr({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),A=new pe(new ya,f),g=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,g=!0):(f.color.copy(ym),g=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Yl(i,M*_,m>2?_:0,_,_),u.setRenderTarget(i),g&&u.render(A,a),u.render(t,a)}A.geometry.dispose(),A.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ao||t.mapping===lo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Yl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Hh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wm[(i-s-1)%wm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,A=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*as-1),g=s/A,p=isFinite(s)?1+Math.floor(u*g):as;p>as&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);let m=[],M=0;for(let w=0;w<as;++w){let R=w/g,N=Math.exp(-R*R/2);m.push(N),w===0?M+=N:w<p&&(M+=2*N)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=A,d.mipInt.value=_-n;let x=this._sizeLods[i],B=3*x*(i>_-to?i-_+to:0),E=4*(this._cubeSize-x);Yl(e,B,E,3*x,2*x),l.setRenderTarget(e),l.render(h,Hh)}};function _M(r){let t=[],e=[],n=[],i=r,s=r-to+1+xm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-to?l=xm[o-r+to-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,A=6,g=3,p=2,m=1,M=new Float32Array(g*A*f),_=new Float32Array(p*A*f),x=new Float32Array(m*A*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,R=E>2?0:-1,N=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];M.set(N,g*A*E),_.set(d,p*A*E);let v=[E,E,E,E,E,E];x.set(v,m*A*E)}let B=new Oe;B.setAttribute("position",new be(M,g)),B.setAttribute("uv",new be(_,p)),B.setAttribute("faceIndex",new be(x,m)),t.push(B),i>to&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mm(r,t,e){let n=new ji(r,t,e);return n.texture.mapping=Uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yl(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function xM(r,t,e){let n=new Float32Array(as),i=new z(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Em(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Sm(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function yM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===af||l===lf,u=l===ao||l===lo;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yc(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new yc(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wM(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&lc("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function MM(r,t,e,n){let i={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let A in d.attributes)t.remove(d.attributes[A]);for(let A in d.morphAttributes){let g=d.morphAttributes[A];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let A in d)t.update(d[A],r.ARRAY_BUFFER);let f=h.morphAttributes;for(let A in f){let g=f[A];for(let p=0,m=g.length;p<m;p++)t.update(g[p],r.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,A=h.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let _=0,x=M.length;_<x;_+=3){let B=M[_+0],E=M[_+1],w=M[_+2];d.push(B,E,E,w,w,B)}}else if(A!==void 0){let M=A.array;g=A.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let B=_+0,E=_+1,w=_+2;d.push(B,E,E,w,w,B)}}else return;let p=new(pg(d)?vc:gc)(d,1);p.version=g;let m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function EM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,A){A!==0&&(r.drawElementsInstanced(n,f,s,d*o,A),e.update(f,n,A))}function u(d,f,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,A);let p=0;for(let m=0;m<A;m++)p+=f[m];e.update(p,n,1)}function h(d,f,A,g){if(A===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,A);let m=0;for(let M=0;M<A;M++)m+=f[M];for(let M=0;M<g.length;M++)e.update(m,n,g[M])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function SM(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bM(r,t,e){let n=new WeakMap,i=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let N=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),A===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,B=1;x>t.maxTextureSize&&(B=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*B*4*h),w=new mc(E,x,B,h);w.type=Ji,w.needsUpdate=!0;let R=_*4;for(let v=0;v<h;v++){let y=p[v],D=m[v],T=M[v],I=x*B*4*v;for(let O=0;O<y.count;O++){let U=O*R;f===!0&&(i.fromBufferAttribute(y,O),E[I+U+0]=i.x,E[I+U+1]=i.y,E[I+U+2]=i.z,E[I+U+3]=0),A===!0&&(i.fromBufferAttribute(D,O),E[I+U+4]=i.x,E[I+U+5]=i.y,E[I+U+6]=i.z,E[I+U+7]=0),g===!0&&(i.fromBufferAttribute(T,O),E[I+U+8]=i.x,E[I+U+9]=i.y,E[I+U+10]=i.z,E[I+U+11]=T.itemSize===4?i.w:1)}}d={count:h,texture:w,size:new xt(x,B)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let A=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",A),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function CM(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var wc=class extends Kn{constructor(t,e,n,i,s,o,a,l,c,u=io){if(u!==io&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===io&&(n=us),n===void 0&&u===uo&&(n=co),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vg=new Kn,bm=new wc(1,1),_g=new mc,xg=new kf,yg=new _c,Cm=[],Tm=[],Bm=new Float32Array(16),Pm=new Float32Array(9),Rm=new Float32Array(4);function _o(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Cm[i];if(s===void 0&&(s=new Float32Array(i),Cm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function $e(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function tn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Oc(r,t){let e=Tm[t];e===void 0&&(e=new Int32Array(t),Tm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function TM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function BM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2fv(this.addr,t),tn(e,t)}}function PM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;r.uniform3fv(this.addr,t),tn(e,t)}}function RM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4fv(this.addr,t),tn(e,t)}}function DM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Rm.set(n),r.uniformMatrix2fv(this.addr,!1,Rm),tn(e,n)}}function IM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Pm.set(n),r.uniformMatrix3fv(this.addr,!1,Pm),tn(e,n)}}function LM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Bm.set(n),r.uniformMatrix4fv(this.addr,!1,Bm),tn(e,n)}}function FM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function UM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2iv(this.addr,t),tn(e,t)}}function NM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3iv(this.addr,t),tn(e,t)}}function OM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4iv(this.addr,t),tn(e,t)}}function zM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2uiv(this.addr,t),tn(e,t)}}function HM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3uiv(this.addr,t),tn(e,t)}}function QM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4uiv(this.addr,t),tn(e,t)}}function GM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(bm.compareFunction=dg,s=bm):s=vg,e.setTexture2D(t||s,i)}function VM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xg,i)}function WM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yg,i)}function XM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_g,i)}function YM(r){switch(r){case 5126:return TM;case 35664:return BM;case 35665:return PM;case 35666:return RM;case 35674:return DM;case 35675:return IM;case 35676:return LM;case 5124:case 35670:return FM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return OM;case 5125:return zM;case 36294:return kM;case 36295:return HM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}function qM(r,t){r.uniform1fv(this.addr,t)}function JM(r,t){let e=_o(t,this.size,2);r.uniform2fv(this.addr,e)}function KM(r,t){let e=_o(t,this.size,3);r.uniform3fv(this.addr,e)}function ZM(r,t){let e=_o(t,this.size,4);r.uniform4fv(this.addr,e)}function jM(r,t){let e=_o(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function $M(r,t){let e=_o(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function tE(r,t){let e=_o(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function eE(r,t){r.uniform1iv(this.addr,t)}function nE(r,t){r.uniform2iv(this.addr,t)}function iE(r,t){r.uniform3iv(this.addr,t)}function rE(r,t){r.uniform4iv(this.addr,t)}function sE(r,t){r.uniform1uiv(this.addr,t)}function oE(r,t){r.uniform2uiv(this.addr,t)}function aE(r,t){r.uniform3uiv(this.addr,t)}function lE(r,t){r.uniform4uiv(this.addr,t)}function cE(r,t,e){let n=this.cache,i=t.length,s=Oc(e,i);$e(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||vg,s[o])}function uE(r,t,e){let n=this.cache,i=t.length,s=Oc(e,i);$e(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||xg,s[o])}function hE(r,t,e){let n=this.cache,i=t.length,s=Oc(e,i);$e(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||yg,s[o])}function fE(r,t,e){let n=this.cache,i=t.length,s=Oc(e,i);$e(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_g,s[o])}function dE(r){switch(r){case 5126:return qM;case 35664:return JM;case 35665:return KM;case 35666:return ZM;case 35674:return jM;case 35675:return $M;case 35676:return tE;case 5124:case 35670:return eE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return rE;case 5125:return sE;case 36294:return oE;case 36295:return aE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return hE;case 36289:case 36303:case 36311:case 36292:return fE}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=YM(e.type)}},Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dE(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Dm(r,t){r.seq.push(t),r.map[t.id]=t}function pE(r,t,e){let n=r.name,i=n.length;for(Xh.lastIndex=0;;){let s=Xh.exec(n),o=Xh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Dm(e,c===void 0?new Vf(a,r,t):new Wf(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new Xf(a),Dm(e,h)),e=h}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);pE(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Im(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var AE=37297,mE=0;function gE(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function vE(r){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(r),n;switch(t===e?n="":t===fc&&e===hc?n="LinearDisplayP3ToLinearSRGB":t===hc&&e===fc&&(n="LinearSRGBToLinearDisplayP3"),r){case Tr:case Nc:return[n,"LinearTransferOETF"];case On:case Bd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Lm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+gE(r.getShaderSource(t),o)}else return i}function _E(r,t){let e=vE(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xE(r,t){let e;switch(t){case B_:e="Linear";break;case P_:e="Reinhard";break;case R_:e="Cineon";break;case Ba:e="ACESFilmic";break;case I_:e="AgX";break;case L_:e="Neutral";break;case D_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new z;function yE(){de.getLuminanceCoefficients(ql);let r=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function ME(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function EE(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ha(r){return r!==""}function Fm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Um(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var SE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(r){return r.replace(SE,CE)}var bE=new Map;function CE(r,t){let e=$t[t];if(e===void 0){let n=bE.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yf(e)}var TE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(r){return r.replace(TE,BE)}function BE(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Om(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function PE(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===tg?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===l_?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function RE(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ao:case lo:t="ENVMAP_TYPE_CUBE";break;case Uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function DE(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case lo:t="ENVMAP_MODE_REFRACTION";break}return t}function IE(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case eg:t="ENVMAP_BLENDING_MULTIPLY";break;case C_:t="ENVMAP_BLENDING_MIX";break;case T_:t="ENVMAP_BLENDING_ADD";break}return t}function LE(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function FE(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=PE(e),c=RE(e),u=DE(e),h=IE(e),d=LE(e),f=wE(e),A=ME(s),g=i.createProgram(),p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ha).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(p=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wr?"#define TONE_MAPPING":"",e.toneMapping!==wr?$t.tonemapping_pars_fragment:"",e.toneMapping!==wr?xE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,_E("linearToOutputTexel",e.outputColorSpace),yE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Yf(o),o=Fm(o,e),o=Um(o,e),a=Yf(a),a=Fm(a,e),a=Um(a,e),o=Nm(o),a=Nm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===em?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+p+o,x=M+m+a,B=Im(i,i.VERTEX_SHADER,_),E=Im(i,i.FRAGMENT_SHADER,x);i.attachShader(g,B),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(y){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(g).trim(),T=i.getShaderInfoLog(B).trim(),I=i.getShaderInfoLog(E).trim(),O=!0,U=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,B,E);else{let H=Lm(i,B,"vertex"),G=Lm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+D+`
`+H+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(T===""||I==="")&&(U=!1);U&&(y.diagnostics={runnable:O,programLog:D,vertexShader:{log:T,prefix:p},fragmentShader:{log:I,prefix:m}})}i.deleteShader(B),i.deleteShader(E),R=new so(i,g),N=EE(i,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let N;this.getAttributes=function(){return N===void 0&&w(this),N};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,AE)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=E,this}var UE=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jf(t),e.set(t,n)),n}},Jf=class{constructor(t){this.id=UE++,this.code=t,this.usedTimes=0}};function NE(r,t,e,n,i,s,o){let a=new xa,l=new qf,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures,A=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,D,T,I){let O=T.fog,U=I.geometry,H=v.isMeshStandardMaterial?T.environment:null,G=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),rt=G&&G.mapping===Uc?G.image.height:null,L=g[v.type];v.precision!==null&&(A=i.getMaxPrecision(v.precision),A!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",A,"instead."));let at=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Rt=at!==void 0?at.length:0,Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let Z,J,ct,K;if(L){let Ot=Ti[L];Z=Ot.vertexShader,J=Ot.fragmentShader}else Z=v.vertexShader,J=v.fragmentShader,l.update(v),ct=l.getVertexShaderID(v),K=l.getFragmentShaderID(v);let ut=r.getRenderTarget(),gt=I.isInstancedMesh===!0,vt=I.isBatchedMesh===!0,st=!!v.map,Y=!!v.matcap,b=!!G,$=!!v.aoMap,nt=!!v.lightMap,et=!!v.bumpMap,F=!!v.normalMap,ft=!!v.displacementMap,dt=!!v.emissiveMap,P=!!v.metalnessMap,S=!!v.roughnessMap,W=v.anisotropy>0,it=v.clearcoat>0,ot=v.dispersion>0,j=v.iridescence>0,yt=v.sheen>0,pt=v.transmission>0,Et=W&&!!v.anisotropyMap,Wt=it&&!!v.clearcoatMap,At=it&&!!v.clearcoatNormalMap,Bt=it&&!!v.clearcoatRoughnessMap,Dt=j&&!!v.iridescenceMap,Ht=j&&!!v.iridescenceThicknessMap,Pt=yt&&!!v.sheenColorMap,Kt=yt&&!!v.sheenRoughnessMap,Vt=!!v.specularMap,oe=!!v.specularColorMap,k=!!v.specularIntensityMap,ht=pt&&!!v.transmissionMap,tt=pt&&!!v.thicknessMap,lt=!!v.gradientMap,_t=!!v.alphaMap,wt=v.alphaTest>0,Zt=!!v.alphaHash,ge=!!v.extensions,Ce=wr;v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ce=r.toneMapping);let ie={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:J,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:A,batching:vt,batchingColor:vt&&I._colorsTexture!==null,instancing:gt,instancingColor:gt&&I.instanceColor!==null,instancingMorph:gt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?r.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Tr,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:Y,envMap:b,envMapMode:b&&G.mapping,envMapCubeUVHeight:rt,aoMap:$,lightMap:nt,bumpMap:et,normalMap:F,displacementMap:f&&ft,emissiveMap:dt,normalMapObjectSpace:F&&v.normalMapType===z_,normalMapTangentSpace:F&&v.normalMapType===O_,metalnessMap:P,roughnessMap:S,anisotropy:W,anisotropyMap:Et,clearcoat:it,clearcoatMap:Wt,clearcoatNormalMap:At,clearcoatRoughnessMap:Bt,dispersion:ot,iridescence:j,iridescenceMap:Dt,iridescenceThicknessMap:Ht,sheen:yt,sheenColorMap:Pt,sheenRoughnessMap:Kt,specularMap:Vt,specularColorMap:oe,specularIntensityMap:k,transmission:pt,transmissionMap:ht,thicknessMap:tt,gradientMap:lt,opaque:v.transparent===!1&&v.blending===no&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:Zt,combine:v.combine,mapUv:st&&p(v.map.channel),aoMapUv:$&&p(v.aoMap.channel),lightMapUv:nt&&p(v.lightMap.channel),bumpMapUv:et&&p(v.bumpMap.channel),normalMapUv:F&&p(v.normalMap.channel),displacementMapUv:ft&&p(v.displacementMap.channel),emissiveMapUv:dt&&p(v.emissiveMap.channel),metalnessMapUv:P&&p(v.metalnessMap.channel),roughnessMapUv:S&&p(v.roughnessMap.channel),anisotropyMapUv:Et&&p(v.anisotropyMap.channel),clearcoatMapUv:Wt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:At&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&p(v.sheenRoughnessMap.channel),specularMapUv:Vt&&p(v.specularMap.channel),specularColorMapUv:oe&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:ht&&p(v.transmissionMap.channel),thicknessMapUv:tt&&p(v.thicknessMap.channel),alphaMapUv:_t&&p(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(F||W),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(st||_t),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ce,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function M(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)y.push(D),y.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(_(y,v),x(y,v),y.push(r.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function _(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function x(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),v.push(a.mask)}function B(v){let y=g[v.type],D;if(y){let T=Ti[y];D=Cx.clone(T.uniforms)}else D=v.uniforms;return D}function E(v,y){let D;for(let T=0,I=u.length;T<I;T++){let O=u[T];if(O.cacheKey===y){D=O,++D.usedTimes;break}}return D===void 0&&(D=new FE(r,y,v,s),u.push(D)),D}function w(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function R(v){l.remove(v)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:B,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:N}}function OE(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function zE(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function zm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function km(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,f,A,g,p){let m=r[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:A,renderOrder:h.renderOrder,z:g,group:p},r[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=A,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function a(h,d,f,A,g,p){let m=o(h,d,f,A,g,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,d,f,A,g,p){let m=o(h,d,f,A,g,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||zE),n.length>1&&n.sort(d||zm),i.length>1&&i.sort(d||zm)}function u(){for(let h=t,d=r.length;h<d;h++){let f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function kE(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new km,r.set(n,[o])):i>=s.length?(o=new km,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function HE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return r[t.id]=e,e}}}function QE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var GE=0;function VE(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function WE(r){let t=new HE,e=QE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,s=new Ne,o=new Ne;function a(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,A=0,g=0,p=0,m=0,M=0,_=0,x=0,B=0,E=0,w=0;c.sort(VE);for(let N=0,v=c.length;N<v;N++){let y=c[N],D=y.color,T=y.intensity,I=y.distance,O=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=D.r*T,h+=D.g*T,d+=D.b*T;else if(y.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(y.sh.coefficients[U],T);w++}else if(y.isDirectionalLight){let U=t.get(y);if(U.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let H=y.shadow,G=e.get(y);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=y.shadow.matrix,M++}n.directional[f]=U,f++}else if(y.isSpotLight){let U=t.get(y);U.position.setFromMatrixPosition(y.matrixWorld),U.color.copy(D).multiplyScalar(T),U.distance=I,U.coneCos=Math.cos(y.angle),U.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),U.decay=y.decay,n.spot[g]=U;let H=y.shadow;if(y.map&&(n.spotLightMap[B]=y.map,B++,H.updateMatrices(y),y.castShadow&&E++),n.spotLightMatrix[g]=H.matrix,y.castShadow){let G=e.get(y);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=O,x++}g++}else if(y.isRectAreaLight){let U=t.get(y);U.color.copy(D).multiplyScalar(T),U.halfWidth.set(y.width*.5,0,0),U.halfHeight.set(0,y.height*.5,0),n.rectArea[p]=U,p++}else if(y.isPointLight){let U=t.get(y);if(U.color.copy(y.color).multiplyScalar(y.intensity),U.distance=y.distance,U.decay=y.decay,y.castShadow){let H=y.shadow,G=e.get(y);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[A]=G,n.pointShadowMap[A]=O,n.pointShadowMatrix[A]=y.shadow.matrix,_++}n.point[A]=U,A++}else if(y.isHemisphereLight){let U=t.get(y);U.skyColor.copy(y.color).multiplyScalar(T),U.groundColor.copy(y.groundColor).multiplyScalar(T),n.hemi[m]=U,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==A||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==B||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=A,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+B-E,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,R.directionalLength=f,R.pointLength=A,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=B,R.numLightProbes=w,n.version=GE++)}function l(c,u){let h=0,d=0,f=0,A=0,g=0,p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let _=c[m];if(_.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(_.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let x=n.rectArea[A];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),A++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Hm(r){let t=new WE(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function XE(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Hm(r),t.set(i,[a])):s>=o.length?(a=new Hm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kf=class extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zf=class extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},YE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qE=`uniform sampler2D shadow_pass;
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
}`;function JE(r,t,e){let n=new xc,i=new xt,s=new xt,o=new Fe,a=new Kf({depthPacking:N_}),l=new Zf,c={},u=e.maxTextureSize,h={[Mr]:an,[an]:Mr,[zn]:zn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:YE,fragmentShader:qE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let A=new Oe;A.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pe(A,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tg;let m=this.type;this.render=function(E,w,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let N=r.getRenderTarget(),v=r.getActiveCubeFace(),y=r.getActiveMipmapLevel(),D=r.state;D.setBlending(yr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=m!==Yi&&this.type===Yi,I=m===Yi&&this.type!==Yi;for(let O=0,U=E.length;O<U;O++){let H=E[O],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let rt=G.getFrameExtents();if(i.multiply(rt),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/rt.x),i.x=s.x*rt.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/rt.y),i.y=s.y*rt.y,G.mapSize.y=s.y)),G.map===null||T===!0||I===!0){let at=this.type!==Yi?{minFilter:li,magFilter:li}:{};G.map!==null&&G.map.dispose(),G.map=new ji(i.x,i.y,at),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let L=G.getViewportCount();for(let at=0;at<L;at++){let Rt=G.getViewport(at);o.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),D.viewport(o),G.updateMatrices(H,at),n=G.getFrustum(),x(w,R,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===Yi&&M(G,R),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(N,v,y)};function M(E,w){let R=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ji(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,R,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,R,f,g,null)}function _(E,w,R,N){let v=null,y=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(y!==void 0)v=y;else if(v=R.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=v.uuid,T=w.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let O=I[T];O===void 0&&(O=v.clone(),I[T]=O,w.addEventListener("dispose",B)),v=O}if(v.visible=w.visible,v.wireframe=w.wireframe,N===Yi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=r.properties.get(v);D.light=R}return v}function x(E,w,R,N,v){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Yi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let T=t.update(E),I=E.material;if(Array.isArray(I)){let O=T.groups;for(let U=0,H=O.length;U<H;U++){let G=O[U],rt=I[G.materialIndex];if(rt&&rt.visible){let L=_(E,rt,N,v);E.onBeforeShadow(r,E,w,R,T,L,G),r.renderBufferDirect(R,null,T,L,E,G),E.onAfterShadow(r,E,w,R,T,L,G)}}}else if(I.visible){let O=_(E,I,N,v);E.onBeforeShadow(r,E,w,R,T,O,null),r.renderBufferDirect(R,null,T,O,E,null),E.onAfterShadow(r,E,w,R,T,O,null)}}let D=E.children;for(let T=0,I=D.length;T<I;T++)x(D[T],w,R,N,v)}function B(E){E.target.removeEventListener("dispose",B);for(let R in c){let N=c[R],v=E.target.uuid;v in N&&(N[v].dispose(),delete N[v])}}}var KE={[$h]:tf,[ef]:sf,[nf]:of,[oo]:rf,[tf]:$h,[sf]:ef,[of]:nf,[rf]:oo};function ZE(r){function t(){let k=!1,ht=new Fe,tt=null,lt=new Fe(0,0,0,0);return{setMask:function(_t){tt!==_t&&!k&&(r.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){k=_t},setClear:function(_t,wt,Zt,ge,Ce){Ce===!0&&(_t*=ge,wt*=ge,Zt*=ge),ht.set(_t,wt,Zt,ge),lt.equals(ht)===!1&&(r.clearColor(_t,wt,Zt,ge),lt.copy(ht))},reset:function(){k=!1,tt=null,lt.set(-1,0,0,0)}}}function e(){let k=!1,ht=!1,tt=null,lt=null,_t=null;return{setReversed:function(wt){ht=wt},setTest:function(wt){wt?ct(r.DEPTH_TEST):K(r.DEPTH_TEST)},setMask:function(wt){tt!==wt&&!k&&(r.depthMask(wt),tt=wt)},setFunc:function(wt){if(ht&&(wt=KE[wt]),lt!==wt){switch(wt){case $h:r.depthFunc(r.NEVER);break;case tf:r.depthFunc(r.ALWAYS);break;case ef:r.depthFunc(r.LESS);break;case oo:r.depthFunc(r.LEQUAL);break;case nf:r.depthFunc(r.EQUAL);break;case rf:r.depthFunc(r.GEQUAL);break;case sf:r.depthFunc(r.GREATER);break;case of:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=wt}},setLocked:function(wt){k=wt},setClear:function(wt){_t!==wt&&(r.clearDepth(wt),_t=wt)},reset:function(){k=!1,tt=null,lt=null,_t=null}}}function n(){let k=!1,ht=null,tt=null,lt=null,_t=null,wt=null,Zt=null,ge=null,Ce=null;return{setTest:function(ie){k||(ie?ct(r.STENCIL_TEST):K(r.STENCIL_TEST))},setMask:function(ie){ht!==ie&&!k&&(r.stencilMask(ie),ht=ie)},setFunc:function(ie,Ot,Ft){(tt!==ie||lt!==Ot||_t!==Ft)&&(r.stencilFunc(ie,Ot,Ft),tt=ie,lt=Ot,_t=Ft)},setOp:function(ie,Ot,Ft){(wt!==ie||Zt!==Ot||ge!==Ft)&&(r.stencilOp(ie,Ot,Ft),wt=ie,Zt=Ot,ge=Ft)},setLocked:function(ie){k=ie},setClear:function(ie){Ce!==ie&&(r.clearStencil(ie),Ce=ie)},reset:function(){k=!1,ht=null,tt=null,lt=null,_t=null,wt=null,Zt=null,ge=null,Ce=null}}}let i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,A=!1,g=null,p=null,m=null,M=null,_=null,x=null,B=null,E=new qt(0,0,0),w=0,R=!1,N=null,v=null,y=null,D=null,T=null,I=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,U=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=U>=1):H.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=U>=2);let G=null,rt={},L=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),Rt=new Fe().fromArray(L),Lt=new Fe().fromArray(at);function Z(k,ht,tt,lt){let _t=new Uint8Array(4),wt=r.createTexture();r.bindTexture(k,wt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<tt;Zt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(ht+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return wt}let J={};J[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),J[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),J[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ct(r.DEPTH_TEST),s.setFunc(oo),nt(!1),et(YA),ct(r.CULL_FACE),b(yr);function ct(k){c[k]!==!0&&(r.enable(k),c[k]=!0)}function K(k){c[k]!==!1&&(r.disable(k),c[k]=!1)}function ut(k,ht){return u[k]!==ht?(r.bindFramebuffer(k,ht),u[k]=ht,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function gt(k,ht){let tt=d,lt=!1;if(k){tt=h.get(ht),tt===void 0&&(tt=[],h.set(ht,tt));let _t=k.textures;if(tt.length!==_t.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,Zt=_t.length;wt<Zt;wt++)tt[wt]=r.COLOR_ATTACHMENT0+wt;tt.length=_t.length,lt=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,lt=!0);lt&&r.drawBuffers(tt)}function vt(k){return f!==k?(r.useProgram(k),f=k,!0):!1}let st={[ss]:r.FUNC_ADD,[u_]:r.FUNC_SUBTRACT,[h_]:r.FUNC_REVERSE_SUBTRACT};st[f_]=r.MIN,st[d_]=r.MAX;let Y={[p_]:r.ZERO,[A_]:r.ONE,[m_]:r.SRC_COLOR,[Zh]:r.SRC_ALPHA,[w_]:r.SRC_ALPHA_SATURATE,[x_]:r.DST_COLOR,[v_]:r.DST_ALPHA,[g_]:r.ONE_MINUS_SRC_COLOR,[jh]:r.ONE_MINUS_SRC_ALPHA,[y_]:r.ONE_MINUS_DST_COLOR,[__]:r.ONE_MINUS_DST_ALPHA,[M_]:r.CONSTANT_COLOR,[E_]:r.ONE_MINUS_CONSTANT_COLOR,[S_]:r.CONSTANT_ALPHA,[b_]:r.ONE_MINUS_CONSTANT_ALPHA};function b(k,ht,tt,lt,_t,wt,Zt,ge,Ce,ie){if(k===yr){A===!0&&(K(r.BLEND),A=!1);return}if(A===!1&&(ct(r.BLEND),A=!0),k!==c_){if(k!==g||ie!==R){if((p!==ss||_!==ss)&&(r.blendEquation(r.FUNC_ADD),p=ss,_=ss),ie)switch(k){case no:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case qA:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case JA:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case no:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case qA:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case JA:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}m=null,M=null,x=null,B=null,E.set(0,0,0),w=0,g=k,R=ie}return}_t=_t||ht,wt=wt||tt,Zt=Zt||lt,(ht!==p||_t!==_)&&(r.blendEquationSeparate(st[ht],st[_t]),p=ht,_=_t),(tt!==m||lt!==M||wt!==x||Zt!==B)&&(r.blendFuncSeparate(Y[tt],Y[lt],Y[wt],Y[Zt]),m=tt,M=lt,x=wt,B=Zt),(ge.equals(E)===!1||Ce!==w)&&(r.blendColor(ge.r,ge.g,ge.b,Ce),E.copy(ge),w=Ce),g=k,R=!1}function $(k,ht){k.side===zn?K(r.CULL_FACE):ct(r.CULL_FACE);let tt=k.side===an;ht&&(tt=!tt),nt(tt),k.blending===no&&k.transparent===!1?b(yr):b(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),i.setMask(k.colorWrite);let lt=k.stencilWrite;o.setTest(lt),lt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):K(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){N!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),N=k)}function et(k){k!==o_?(ct(r.CULL_FACE),k!==v&&(k===YA?r.cullFace(r.BACK):k===a_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):K(r.CULL_FACE),v=k}function F(k){k!==y&&(O&&r.lineWidth(k),y=k)}function ft(k,ht,tt){k?(ct(r.POLYGON_OFFSET_FILL),(D!==ht||T!==tt)&&(r.polygonOffset(ht,tt),D=ht,T=tt)):K(r.POLYGON_OFFSET_FILL)}function dt(k){k?ct(r.SCISSOR_TEST):K(r.SCISSOR_TEST)}function P(k){k===void 0&&(k=r.TEXTURE0+I-1),G!==k&&(r.activeTexture(k),G=k)}function S(k,ht,tt){tt===void 0&&(G===null?tt=r.TEXTURE0+I-1:tt=G);let lt=rt[tt];lt===void 0&&(lt={type:void 0,texture:void 0},rt[tt]=lt),(lt.type!==k||lt.texture!==ht)&&(G!==tt&&(r.activeTexture(tt),G=tt),r.bindTexture(k,ht||J[k]),lt.type=k,lt.texture=ht)}function W(){let k=rt[G];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function it(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(k){Rt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Rt.copy(k))}function Pt(k){Lt.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Lt.copy(k))}function Kt(k,ht){let tt=l.get(ht);tt===void 0&&(tt=new WeakMap,l.set(ht,tt));let lt=tt.get(k);lt===void 0&&(lt=r.getUniformBlockIndex(ht,k.name),tt.set(k,lt))}function Vt(k,ht){let lt=l.get(ht).get(k);a.get(ht)!==lt&&(r.uniformBlockBinding(ht,lt,k.__bindingPointIndex),a.set(ht,lt))}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},G=null,rt={},u={},h=new WeakMap,d=[],f=null,A=!1,g=null,p=null,m=null,M=null,_=null,x=null,B=null,E=new qt(0,0,0),w=0,R=!1,N=null,v=null,y=null,D=null,T=null,Rt.set(0,0,r.canvas.width,r.canvas.height),Lt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:ct,disable:K,bindFramebuffer:ut,drawBuffers:gt,useProgram:vt,setBlending:b,setMaterial:$,setFlipSided:nt,setCullFace:et,setLineWidth:F,setPolygonOffset:ft,setScissorTest:dt,activeTexture:P,bindTexture:S,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:ot,texImage2D:Bt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Vt,texStorage2D:Wt,texStorage3D:At,texSubImage2D:j,texSubImage3D:yt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Et,scissor:Ht,viewport:Pt,reset:oe}}function Qm(r,t,e,n){let i=jE(n);switch(e){case og:return r*t;case lg:return r*t;case cg:return r*t*2;case ug:return r*t/i.components*i.byteLength;case bd:return r*t/i.components*i.byteLength;case hg:return r*t*2/i.components*i.byteLength;case Cd:return r*t*2/i.components*i.byteLength;case ag:return r*t*3/i.components*i.byteLength;case vi:return r*t*4/i.components*i.byteLength;case Td:return r*t*4/i.components*i.byteLength;case ic:case rc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sc:case oc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ff:case pf:return Math.max(r,16)*Math.max(t,8)/4;case hf:case df:return Math.max(r,8)*Math.max(t,8)/2;case Af:case mf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _f:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case xf:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wf:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ef:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Sf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Cf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Tf:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Bf:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Pf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Rf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ac:case Df:case If:return Math.ceil(r/4)*Math.ceil(t/4)*16;case fg:case Lf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ff:case Uf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jE(r){switch(r){case Zi:case ig:return{byteLength:1,components:1};case va:case rg:case Pa:return{byteLength:2,components:1};case Ed:case Sd:return{byteLength:2,components:4};case us:case Md:case Ji:return{byteLength:4,components:1};case sg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function $E(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(P,S){return f?new OffscreenCanvas(P,S):pc("canvas")}function g(P,S,W){let it=1,ot=dt(P);if((ot.width>W||ot.height>W)&&(it=W/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(it*ot.width),yt=Math.floor(it*ot.height);h===void 0&&(h=A(j,yt));let pt=S?A(j,yt):h;return pt.width=j,pt.height=yt,pt.getContext("2d").drawImage(P,0,0,j,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+j+"x"+yt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==li&&P.minFilter!==gi}function m(P){r.generateMipmap(P)}function M(P,S,W,it,ot=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=S;if(S===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8)),S===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),S===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8)),S===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),S===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),S===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),S===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),S===r.RGBA){let yt=ot?uc:de.getTransfer(it);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=yt===Se?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,S){let W;return P?S===null||S===us||S===co?W=r.DEPTH24_STENCIL8:S===Ji?W=r.DEPTH32F_STENCIL8:S===va&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===us||S===co?W=r.DEPTH_COMPONENT24:S===Ji?W=r.DEPTH_COMPONENT32F:S===va&&(W=r.DEPTH_COMPONENT16),W}function x(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==li&&P.minFilter!==gi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function B(P){let S=P.target;S.removeEventListener("dispose",B),w(S),S.isVideoTexture&&u.delete(S)}function E(P){let S=P.target;S.removeEventListener("dispose",E),N(S)}function w(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,it=d.get(W);if(it){let ot=it[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&R(P),Object.keys(it).length===0&&d.delete(W)}n.remove(P)}function R(P){let S=n.get(P);r.deleteTexture(S.__webglTexture);let W=P.source,it=d.get(W);delete it[S.__cacheKey],o.memory.textures--}function N(P){let S=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let ot=0;ot<S.__webglFramebuffer[it].length;ot++)r.deleteFramebuffer(S.__webglFramebuffer[it][ot]);else r.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)r.deleteFramebuffer(S.__webglFramebuffer[it]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=P.textures;for(let it=0,ot=W.length;it<ot;it++){let j=n.get(W[it]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(P)}let v=0;function y(){v=0}function D(){let P=v;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),v+=1,P}function T(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function I(P,S){let W=n.get(P);if(P.isVideoTexture&&F(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(W,P,S);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+S)}function O(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Lt(W,P,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+S)}function U(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Lt(W,P,S);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+S)}function H(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+S)}let G={[cf]:r.REPEAT,[ls]:r.CLAMP_TO_EDGE,[uf]:r.MIRRORED_REPEAT},rt={[li]:r.NEAREST,[F_]:r.NEAREST_MIPMAP_NEAREST,[Tl]:r.NEAREST_MIPMAP_LINEAR,[gi]:r.LINEAR,[vh]:r.LINEAR_MIPMAP_NEAREST,[cs]:r.LINEAR_MIPMAP_LINEAR},L={[k_]:r.NEVER,[X_]:r.ALWAYS,[H_]:r.LESS,[dg]:r.LEQUAL,[Q_]:r.EQUAL,[W_]:r.GEQUAL,[G_]:r.GREATER,[V_]:r.NOTEQUAL};function at(P,S){if(S.type===Ji&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gi||S.magFilter===vh||S.magFilter===Tl||S.magFilter===cs||S.minFilter===gi||S.minFilter===vh||S.minFilter===Tl||S.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,G[S.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,G[S.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,G[S.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,rt[S.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,L[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===li||S.minFilter!==Tl&&S.minFilter!==cs||S.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",B));let it=S.source,ot=d.get(it);ot===void 0&&(ot={},d.set(it,ot));let j=T(S);if(j!==P.__cacheKey){ot[j]===void 0&&(ot[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[j].usedTimes++;let yt=ot[P.__cacheKey];yt!==void 0&&(ot[P.__cacheKey].usedTimes--,yt.usedTimes===0&&R(S)),P.__cacheKey=j,P.__webglTexture=ot[j].texture}return W}function Lt(P,S,W){let it=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=r.TEXTURE_3D);let ot=Rt(P,S),j=S.source;e.bindTexture(it,P.__webglTexture,r.TEXTURE0+W);let yt=n.get(j);if(j.version!==yt.__version||ot===!0){e.activeTexture(r.TEXTURE0+W);let pt=de.getPrimaries(de.workingColorSpace),Et=S.colorSpace===Bi?null:de.getPrimaries(S.colorSpace),Wt=S.colorSpace===Bi||pt===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let At=g(S.image,!1,i.maxTextureSize);At=ft(S,At);let Bt=s.convert(S.format,S.colorSpace),Dt=s.convert(S.type),Ht=M(S.internalFormat,Bt,Dt,S.colorSpace,S.isVideoTexture);at(it,S);let Pt,Kt=S.mipmaps,Vt=S.isVideoTexture!==!0,oe=yt.__version===void 0||ot===!0,k=j.dataReady,ht=x(S,At);if(S.isDepthTexture)Ht=_(S.format===uo,S.type),oe&&(Vt?e.texStorage2D(r.TEXTURE_2D,1,Ht,At.width,At.height):e.texImage2D(r.TEXTURE_2D,0,Ht,At.width,At.height,0,Bt,Dt,null));else if(S.isDataTexture)if(Kt.length>0){Vt&&oe&&e.texStorage2D(r.TEXTURE_2D,ht,Ht,Kt[0].width,Kt[0].height);for(let tt=0,lt=Kt.length;tt<lt;tt++)Pt=Kt[tt],Vt?k&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Bt,Dt,Pt.data):e.texImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,Bt,Dt,Pt.data);S.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(r.TEXTURE_2D,ht,Ht,At.width,At.height),k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,Bt,Dt,At.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,At.width,At.height,0,Bt,Dt,At.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ht,Kt[0].width,Kt[0].height,At.depth);for(let tt=0,lt=Kt.length;tt<lt;tt++)if(Pt=Kt[tt],S.format!==vi)if(Bt!==null)if(Vt){if(k)if(S.layerUpdates.size>0){let _t=Qm(Pt.width,Pt.height,S.format,S.type);for(let wt of S.layerUpdates){let Zt=Pt.data.subarray(wt*_t/Pt.data.BYTES_PER_ELEMENT,(wt+1)*_t/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,wt,Pt.width,Pt.height,1,Bt,Zt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,At.depth,Bt,Pt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,Ht,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?k&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,At.depth,Bt,Dt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,Ht,Pt.width,Pt.height,At.depth,0,Bt,Dt,Pt.data)}else{Vt&&oe&&e.texStorage2D(r.TEXTURE_2D,ht,Ht,Kt[0].width,Kt[0].height);for(let tt=0,lt=Kt.length;tt<lt;tt++)Pt=Kt[tt],S.format!==vi?Bt!==null?Vt?k&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Bt,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?k&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Bt,Dt,Pt.data):e.texImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,Bt,Dt,Pt.data)}else if(S.isDataArrayTexture)if(Vt){if(oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ht,At.width,At.height,At.depth),k)if(S.layerUpdates.size>0){let tt=Qm(At.width,At.height,S.format,S.type);for(let lt of S.layerUpdates){let _t=At.data.subarray(lt*tt/At.data.BYTES_PER_ELEMENT,(lt+1)*tt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,lt,At.width,At.height,1,Bt,Dt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Bt,Dt,At.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,At.width,At.height,At.depth,0,Bt,Dt,At.data);else if(S.isData3DTexture)Vt?(oe&&e.texStorage3D(r.TEXTURE_3D,ht,Ht,At.width,At.height,At.depth),k&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Bt,Dt,At.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,At.width,At.height,At.depth,0,Bt,Dt,At.data);else if(S.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(r.TEXTURE_2D,ht,Ht,At.width,At.height);else{let tt=At.width,lt=At.height;for(let _t=0;_t<ht;_t++)e.texImage2D(r.TEXTURE_2D,_t,Ht,tt,lt,0,Bt,Dt,null),tt>>=1,lt>>=1}}else if(Kt.length>0){if(Vt&&oe){let tt=dt(Kt[0]);e.texStorage2D(r.TEXTURE_2D,ht,Ht,tt.width,tt.height)}for(let tt=0,lt=Kt.length;tt<lt;tt++)Pt=Kt[tt],Vt?k&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Bt,Dt,Pt):e.texImage2D(r.TEXTURE_2D,tt,Ht,Bt,Dt,Pt);S.generateMipmaps=!1}else if(Vt){if(oe){let tt=dt(At);e.texStorage2D(r.TEXTURE_2D,ht,Ht,tt.width,tt.height)}k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Bt,Dt,At)}else e.texImage2D(r.TEXTURE_2D,0,Ht,Bt,Dt,At);p(S)&&m(it),yt.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Z(P,S,W){if(S.image.length!==6)return;let it=Rt(P,S),ot=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+W);let j=n.get(ot);if(ot.version!==j.__version||it===!0){e.activeTexture(r.TEXTURE0+W);let yt=de.getPrimaries(de.workingColorSpace),pt=S.colorSpace===Bi?null:de.getPrimaries(S.colorSpace),Et=S.colorSpace===Bi||yt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,Bt=[];for(let lt=0;lt<6;lt++)!Wt&&!At?Bt[lt]=g(S.image[lt],!0,i.maxCubemapSize):Bt[lt]=At?S.image[lt].image:S.image[lt],Bt[lt]=ft(S,Bt[lt]);let Dt=Bt[0],Ht=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),Kt=M(S.internalFormat,Ht,Pt,S.colorSpace),Vt=S.isVideoTexture!==!0,oe=j.__version===void 0||it===!0,k=ot.dataReady,ht=x(S,Dt);at(r.TEXTURE_CUBE_MAP,S);let tt;if(Wt){Vt&&oe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Kt,Dt.width,Dt.height);for(let lt=0;lt<6;lt++){tt=Bt[lt].mipmaps;for(let _t=0;_t<tt.length;_t++){let wt=tt[_t];S.format!==vi?Ht!==null?Vt?k&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,0,0,wt.width,wt.height,Ht,wt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,Kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,0,0,wt.width,wt.height,Ht,Pt,wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,Kt,wt.width,wt.height,0,Ht,Pt,wt.data)}}}else{if(tt=S.mipmaps,Vt&&oe){tt.length>0&&ht++;let lt=dt(Bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(At){Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Bt[lt].width,Bt[lt].height,Ht,Pt,Bt[lt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Bt[lt].width,Bt[lt].height,0,Ht,Pt,Bt[lt].data);for(let _t=0;_t<tt.length;_t++){let Zt=tt[_t].image[lt].image;Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,0,0,Zt.width,Zt.height,Ht,Pt,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,Kt,Zt.width,Zt.height,0,Ht,Pt,Zt.data)}}else{Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ht,Pt,Bt[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Ht,Pt,Bt[lt]);for(let _t=0;_t<tt.length;_t++){let wt=tt[_t];Vt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,0,0,Ht,Pt,wt.image[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,Kt,Ht,Pt,wt.image[lt])}}}p(S)&&m(r.TEXTURE_CUBE_MAP),j.__version=ot.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function J(P,S,W,it,ot,j){let yt=s.convert(W.format,W.colorSpace),pt=s.convert(W.type),Et=M(W.internalFormat,yt,pt,W.colorSpace);if(!n.get(S).__hasExternalTextures){let At=Math.max(1,S.width>>j),Bt=Math.max(1,S.height>>j);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,j,Et,At,Bt,S.depth,0,yt,pt,null):e.texImage2D(ot,j,Et,At,Bt,0,yt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,0,nt(S)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(P,S,W){if(r.bindRenderbuffer(r.RENDERBUFFER,P),S.depthBuffer){let it=S.depthTexture,ot=it&&it.isDepthTexture?it.type:null,j=_(S.stencilBuffer,ot),yt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=nt(S);et(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,j,S.width,S.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,P)}else{let it=S.textures;for(let ot=0;ot<it.length;ot++){let j=it[ot],yt=s.convert(j.format,j.colorSpace),pt=s.convert(j.type),Et=M(j.internalFormat,yt,pt,j.colorSpace),Wt=nt(S);W&&et(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,Et,S.width,S.height):et(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Wt,Et,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Et,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function K(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);let it=n.get(S.depthTexture).__webglTexture,ot=nt(S);if(S.depthTexture.format===io)et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(S.depthTexture.format===uo)et(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ut(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),it){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=it}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,P)}else if(W){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]===void 0)S.__webglDepthbuffer[it]=r.createRenderbuffer(),ct(S.__webglDepthbuffer[it],P,!1);else{let ot=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ct(S.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,ot)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function gt(P,S,W){let it=n.get(P);S!==void 0&&J(it.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&ut(P)}function vt(P){let S=P.texture,W=n.get(P),it=n.get(S);P.addEventListener("dispose",E);let ot=P.textures,j=P.isWebGLCubeRenderTarget===!0,yt=ot.length>1;if(yt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=S.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)W.__webglFramebuffer[pt][Et]=r.createFramebuffer()}else W.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)W.__webglFramebuffer[pt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(yt)for(let pt=0,Et=ot.length;pt<Et;pt++){let Wt=n.get(ot[pt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&et(P)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){let Et=ot[pt];W.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let Wt=s.convert(Et.format,Et.colorSpace),At=s.convert(Et.type),Bt=M(Et.internalFormat,Wt,At,Et.colorSpace,P.isXRRenderTarget===!0),Dt=nt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,Bt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),at(r.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)J(W.__webglFramebuffer[pt][Et],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Et);else J(W.__webglFramebuffer[pt],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(S)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let pt=0,Et=ot.length;pt<Et;pt++){let Wt=ot[pt],At=n.get(Wt);e.bindTexture(r.TEXTURE_2D,At.__webglTexture),at(r.TEXTURE_2D,Wt),J(W.__webglFramebuffer,P,Wt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),p(Wt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),at(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)J(W.__webglFramebuffer[Et],P,S,r.COLOR_ATTACHMENT0,pt,Et);else J(W.__webglFramebuffer,P,S,r.COLOR_ATTACHMENT0,pt,0);p(S)&&m(pt),e.unbindTexture()}P.depthBuffer&&ut(P)}function st(P){let S=P.textures;for(let W=0,it=S.length;W<it;W++){let ot=S[W];if(p(ot)){let j=P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,yt=n.get(ot).__webglTexture;e.bindTexture(j,yt),m(j),e.unbindTexture()}}}let Y=[],b=[];function $(P){if(P.samples>0){if(et(P)===!1){let S=P.textures,W=P.width,it=P.height,ot=r.COLOR_BUFFER_BIT,j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(P),pt=S.length>1;if(pt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Et]);let Wt=n.get(S[Et]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Wt,0)}r.blitFramebuffer(0,0,W,it,0,0,W,it,ot,r.NEAREST),l===!0&&(Y.length=0,b.length=0,Y.push(r.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Y.push(j),b.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,b)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Et]);let Wt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,Wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function nt(P){return Math.min(i.maxSamples,P.samples)}function et(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ft(P,S){let W=P.colorSpace,it=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Tr&&W!==Bi&&(de.getTransfer(W)===Se?(it!==vi||ot!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=U,this.setTextureCube=H,this.rebindTextures=gt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=J,this.useMultisampledRTT=et}function t1(r,t){function e(n,i=Bi){let s,o=de.getTransfer(i);if(n===Zi)return r.UNSIGNED_BYTE;if(n===Ed)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===sg)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ig)return r.BYTE;if(n===rg)return r.SHORT;if(n===va)return r.UNSIGNED_SHORT;if(n===Md)return r.INT;if(n===us)return r.UNSIGNED_INT;if(n===Ji)return r.FLOAT;if(n===Pa)return r.HALF_FLOAT;if(n===og)return r.ALPHA;if(n===ag)return r.RGB;if(n===vi)return r.RGBA;if(n===lg)return r.LUMINANCE;if(n===cg)return r.LUMINANCE_ALPHA;if(n===io)return r.DEPTH_COMPONENT;if(n===uo)return r.DEPTH_STENCIL;if(n===ug)return r.RED;if(n===bd)return r.RED_INTEGER;if(n===hg)return r.RG;if(n===Cd)return r.RG_INTEGER;if(n===Td)return r.RGBA_INTEGER;if(n===ic||n===rc||n===sc||n===oc)if(o===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hf||n===ff||n===df||n===pf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ff)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===df)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Af||n===mf||n===gf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Af||n===mf)return o===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vf||n===_f||n===xf||n===yf||n===wf||n===Mf||n===Ef||n===Sf||n===bf||n===Cf||n===Tf||n===Bf||n===Pf||n===Rf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===vf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_f)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ef)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rf)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===Df||n===If)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ac)return o===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Df)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===If)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fg||n===Lf||n===Ff||n===Uf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Lf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ff)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var jf=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,A=.005;c.inputState.pinching&&d>f+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Kn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new he({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends Er{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,A=null,g=new $f,p=e.getContextAttributes(),m=null,M=null,_=[],x=[],B=new xt,E=null,w=new je;w.layers.enable(1),w.viewport=new Fe;let R=new je;R.layers.enable(2),R.viewport=new Fe;let N=[w,R],v=new jf;v.layers.enable(1),v.layers.enable(2);let y=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=_[Z];return J===void 0&&(J=new pa,_[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=_[Z];return J===void 0&&(J=new pa,_[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=_[Z];return J===void 0&&(J=new pa,_[Z]=J),J.getHandSpace()};function T(Z){let J=x.indexOf(Z.inputSource);if(J===-1)return;let ct=_[J];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,c||o),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",O);for(let Z=0;Z<_.length;Z++){let J=x[Z];J!==null&&(x[Z]=null,_[Z].disconnect(J))}y=null,D=null,g.reset(),t.setRenderTarget(m),f=null,d=null,h=null,i=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",I),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(B),i.renderState.layers===void 0){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ji(f.framebufferWidth,f.framebufferHeight,{format:vi,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,ct=null,K=null;p.depth&&(K=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?uo:io,ct=p.stencil?co:us);let ut={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:s};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ji(d.textureWidth,d.textureHeight,{format:vi,type:Zi,depthTexture:new wc(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Z){for(let J=0;J<Z.removed.length;J++){let ct=Z.removed[J],K=x.indexOf(ct);K>=0&&(x[K]=null,_[K].disconnect(ct))}for(let J=0;J<Z.added.length;J++){let ct=Z.added[J],K=x.indexOf(ct);if(K===-1){for(let gt=0;gt<_.length;gt++)if(gt>=x.length){x.push(ct),K=gt;break}else if(x[gt]===null){x[gt]=ct,K=gt;break}if(K===-1)break}let ut=_[K];ut&&ut.connect(ct)}}let U=new z,H=new z;function G(Z,J,ct){U.setFromMatrixPosition(J.matrixWorld),H.setFromMatrixPosition(ct.matrixWorld);let K=U.distanceTo(H),ut=J.projectionMatrix.elements,gt=ct.projectionMatrix.elements,vt=ut[14]/(ut[10]-1),st=ut[14]/(ut[10]+1),Y=(ut[9]+1)/ut[5],b=(ut[9]-1)/ut[5],$=(ut[8]-1)/ut[0],nt=(gt[8]+1)/gt[0],et=vt*$,F=vt*nt,ft=K/(-$+nt),dt=ft*-$;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(dt),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ut[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let P=vt+ft,S=st+ft,W=et-dt,it=F+(K-dt),ot=Y*st/S*P,j=b*st/S*P;Z.projectionMatrix.makePerspective(W,it,ot,j,P,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let J=Z.near,ct=Z.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),v.near=R.near=w.near=J,v.far=R.far=w.far=ct,(y!==v.near||D!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,D=v.far);let K=Z.parent,ut=v.cameras;rt(v,K);for(let gt=0;gt<ut.length;gt++)rt(ut[gt],K);ut.length===2?G(v,w,R):v.projectionMatrix.copy(w.projectionMatrix),L(Z,v,K)};function L(Z,J,ct){ct===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let at=null;function Rt(Z,J){if(u=J.getViewerPose(c||o),A=J,u!==null){let ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let K=!1;ct.length!==v.cameras.length&&(v.cameras.length=0,K=!0);for(let gt=0;gt<ct.length;gt++){let vt=ct[gt],st=null;if(f!==null)st=f.getViewport(vt);else{let b=h.getViewSubImage(d,vt);st=b.viewport,gt===0&&(t.setRenderTargetTextures(M,b.colorTexture,d.ignoreDepthValues?void 0:b.depthStencilTexture),t.setRenderTarget(M))}let Y=N[gt];Y===void 0&&(Y=new je,Y.layers.enable(gt),Y.viewport=new Fe,N[gt]=Y),Y.matrix.fromArray(vt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(vt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(st.x,st.y,st.width,st.height),gt===0&&(v.matrix.copy(Y.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),K===!0&&v.cameras.push(Y)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let gt=h.getDepthInformation(ct[0]);gt&&gt.isValid&&gt.texture&&g.init(t,gt,i.renderState)}}for(let ct=0;ct<_.length;ct++){let K=x[ct],ut=_[ct];K!==null&&ut!==void 0&&ut.update(K,J,c||o)}at&&at(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),A=null}let Lt=new gg;Lt.setAnimationLoop(Rt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},is=new $i,r1=new Ne;function s1(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mg(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),A(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,x=M.envMapRotation;_&&(p.envMap.value=_,is.copy(x),is.x*=-1,is.y*=-1,is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(is)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o1(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=i[M.id];x===void 0&&(A(M),x=u(M),i[M.id]=x,M.addEventListener("dispose",p));let B=_.program;n.updateUBOMapping(M,B);let E=t.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function u(M){let _=h();M.__bindingPointIndex=_;let x=r.createBuffer(),B=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,B,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=i[M.id],x=M.uniforms,B=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,w=x.length;E<w;E++){let R=Array.isArray(x[E])?x[E]:[x[E]];for(let N=0,v=R.length;N<v;N++){let y=R[N];if(f(y,E,N,B)===!0){let D=y.__offset,T=Array.isArray(y.value)?y.value:[y.value],I=0;for(let O=0;O<T.length;O++){let U=T[O],H=g(U);typeof U=="number"||typeof U=="boolean"?(y.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,D+I,y.__data)):U.isMatrix3?(y.__data[0]=U.elements[0],y.__data[1]=U.elements[1],y.__data[2]=U.elements[2],y.__data[3]=0,y.__data[4]=U.elements[3],y.__data[5]=U.elements[4],y.__data[6]=U.elements[5],y.__data[7]=0,y.__data[8]=U.elements[6],y.__data[9]=U.elements[7],y.__data[10]=U.elements[8],y.__data[11]=0):(U.toArray(y.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,y.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,_,x,B){let E=M.value,w=_+"_"+x;if(B[w]===void 0)return typeof E=="number"||typeof E=="boolean"?B[w]=E:B[w]=E.clone(),!0;{let R=B[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return B[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function A(M){let _=M.uniforms,x=0,B=16;for(let w=0,R=_.length;w<R;w++){let N=Array.isArray(_[w])?_[w]:[_[w]];for(let v=0,y=N.length;v<y;v++){let D=N[v],T=Array.isArray(D.value)?D.value:[D.value];for(let I=0,O=T.length;I<O;I++){let U=T[I],H=g(U),G=x%B,rt=G%H.boundary,L=G+rt;x+=rt,L!==0&&B-L<H.storage&&(x+=B-L),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=H.storage}}}let E=x%B;return E>0&&(x+=B-E),M.__size=x,M.__cache={},this}function g(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(let M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Ao=class{constructor(t={}){let{canvas:e=cx(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),A=new Int32Array(4),g=null,p=null,m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this.toneMapping=wr,this.toneMappingExposure=1;let _=this,x=!1,B=0,E=0,w=null,R=-1,N=null,v=new Fe,y=new Fe,D=null,T=new qt(0),I=0,O=e.width,U=e.height,H=1,G=null,rt=null,L=new Fe(0,0,O,U),at=new Fe(0,0,O,U),Rt=!1,Lt=new xc,Z=!1,J=!1,ct=new Ne,K=new Ne,ut=new z,gt=new Fe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Y(){return w===null?H:1}let b=n;function $(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wd}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",wt,!1),b===null){let V="webgl2";if(b=$(V,C),b===null)throw $(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let nt,et,F,ft,dt,P,S,W,it,ot,j,yt,pt,Et,Wt,At,Bt,Dt,Ht,Pt,Kt,Vt,oe,k;function ht(){nt=new wM(b),nt.init(),Vt=new t1(b,nt),et=new mM(b,nt,t,Vt),F=new ZE(b),et.reverseDepthBuffer&&F.buffers.depth.setReversed(!0),ft=new SM(b),dt=new OE,P=new $E(b,nt,F,dt,et,Vt,ft),S=new vM(_),W=new yM(_),it=new Dx(b),oe=new pM(b,it),ot=new MM(b,it,ft,oe),j=new CM(b,ot,it,ft),Ht=new bM(b,et,P),At=new gM(dt),yt=new NE(_,S,W,nt,et,oe,At),pt=new s1(_,dt),Et=new kE,Wt=new XE(nt),Dt=new dM(_,S,W,F,j,d,l),Bt=new JE(_,j,et),k=new o1(b,ft,et,F),Pt=new AM(b,nt,ft),Kt=new EM(b,nt,ft),ft.programs=yt.programs,_.capabilities=et,_.extensions=nt,_.properties=dt,_.renderLists=Et,_.shadowMap=Bt,_.state=F,_.info=ft}ht();let tt=new td(_,b);this.xr=tt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(O,U,!1))},this.getSize=function(C){return C.set(O,U)},this.setSize=function(C,V,X=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,U=V,e.width=Math.floor(C*H),e.height=Math.floor(V*H),X===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(O*H,U*H).floor()},this.setDrawingBufferSize=function(C,V,X){O=C,U=V,H=X,e.width=Math.floor(C*X),e.height=Math.floor(V*X),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(v)},this.getViewport=function(C){return C.copy(L)},this.setViewport=function(C,V,X,q){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,V,X,q),F.viewport(v.copy(L).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,V,X,q){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,V,X,q),F.scissor(y.copy(at).multiplyScalar(H).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(C){F.setScissorTest(Rt=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){rt=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(C=!0,V=!0,X=!0){let q=0;if(C){let Q=!1;if(w!==null){let mt=w.texture.format;Q=mt===Td||mt===Cd||mt===bd}if(Q){let mt=w.texture.type,Tt=mt===Zi||mt===us||mt===va||mt===co||mt===Ed||mt===Sd,St=Dt.getClearColor(),Mt=Dt.getClearAlpha(),Nt=St.r,Gt=St.g,Ut=St.b;Tt?(f[0]=Nt,f[1]=Gt,f[2]=Ut,f[3]=Mt,b.clearBufferuiv(b.COLOR,0,f)):(A[0]=Nt,A[1]=Gt,A[2]=Ut,A[3]=Mt,b.clearBufferiv(b.COLOR,0,A))}else q|=b.COLOR_BUFFER_BIT}V&&(q|=b.DEPTH_BUFFER_BIT,b.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(q|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Et.dispose(),Wt.dispose(),dt.dispose(),S.dispose(),W.dispose(),j.dispose(),oe.dispose(),k.dispose(),yt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ue),tt.removeEventListener("sessionend",bt),Qt.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=ft.autoReset,V=Bt.enabled,X=Bt.autoUpdate,q=Bt.needsUpdate,Q=Bt.type;ht(),ft.autoReset=C,Bt.enabled=V,Bt.autoUpdate=X,Bt.needsUpdate=q,Bt.type=Q}function wt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Zt(C){let V=C.target;V.removeEventListener("dispose",Zt),ge(V)}function ge(C){Ce(C),dt.remove(C)}function Ce(C){let V=dt.get(C).programs;V!==void 0&&(V.forEach(function(X){yt.releaseProgram(X)}),C.isShaderMaterial&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,X,q,Q,mt){V===null&&(V=vt);let Tt=Q.isMesh&&Q.matrixWorld.determinant()<0,St=Ae(C,V,X,q,Q);F.setMaterial(q,Tt);let Mt=X.index,Nt=1;if(q.wireframe===!0){if(Mt=ot.getWireframeAttribute(X),Mt===void 0)return;Nt=2}let Gt=X.drawRange,Ut=X.attributes.position,ae=Gt.start*Nt,re=(Gt.start+Gt.count)*Nt;mt!==null&&(ae=Math.max(ae,mt.start*Nt),re=Math.min(re,(mt.start+mt.count)*Nt)),Mt!==null?(ae=Math.max(ae,0),re=Math.min(re,Mt.count)):Ut!=null&&(ae=Math.max(ae,0),re=Math.min(re,Ut.count));let me=re-ae;if(me<0||me===1/0)return;oe.setup(Q,q,St,X,Mt);let en,se=Pt;if(Mt!==null&&(en=it.get(Mt),se=Kt,se.setIndex(en)),Q.isMesh)q.wireframe===!0?(F.setLineWidth(q.wireframeLinewidth*Y()),se.setMode(b.LINES)):se.setMode(b.TRIANGLES);else if(Q.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),F.setLineWidth(kt*Y()),Q.isLineSegments?se.setMode(b.LINES):Q.isLineLoop?se.setMode(b.LINE_LOOP):se.setMode(b.LINE_STRIP)}else Q.isPoints?se.setMode(b.POINTS):Q.isSprite&&se.setMode(b.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let kt=Q._multiDrawStarts,ln=Q._multiDrawCounts,fe=Q._multiDrawCount,ui=Mt?it.get(Mt).bytesPerElement:1,_s=dt.get(q).currentProgram.getUniforms();for(let Hn=0;Hn<fe;Hn++)_s.setValue(b,"_gl_DrawID",Hn),se.render(kt[Hn]/ui,ln[Hn])}else if(Q.isInstancedMesh)se.renderInstances(ae,me,Q.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ln=Math.min(X.instanceCount,kt);se.renderInstances(ae,me,ln)}else se.render(ae,me)};function ie(C,V,X){C.transparent===!0&&C.side===zn&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,Ge(C,V,X),C.side=Mr,C.needsUpdate=!0,Ge(C,V,X),C.side=zn):Ge(C,V,X)}this.compile=function(C,V,X=null){X===null&&(X=C),p=Wt.get(X),p.init(V),M.push(p),X.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),C!==X&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let q=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let mt=Q.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let St=mt[Tt];ie(St,X,Q),q.add(St)}else ie(mt,X,Q),q.add(mt)}),M.pop(),p=null,q},this.compileAsync=function(C,V,X=null){let q=this.compile(C,V,X);return new Promise(Q=>{function mt(){if(q.forEach(function(Tt){dt.get(Tt).currentProgram.isReady()&&q.delete(Tt)}),q.size===0){Q(C);return}setTimeout(mt,10)}nt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ot=null;function Ft(C){Ot&&Ot(C)}function ue(){Qt.stop()}function bt(){Qt.start()}let Qt=new gg;Qt.setAnimationLoop(Ft),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(C){Ot=C,tt.setAnimationLoop(C),C===null?Qt.stop():Qt.start()},tt.addEventListener("sessionstart",ue),tt.addEventListener("sessionend",bt),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(V),V=tt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,w),p=Wt.get(C,M.length),p.init(V),M.push(p),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Lt.setFromProjectionMatrix(K),J=this.localClippingEnabled,Z=At.init(this.clippingPlanes,J),g=Et.get(C,m.length),g.init(),m.push(g),tt.enabled===!0&&tt.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&zt(mt,V,-1/0,_.sortObjects)}zt(C,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(G,rt),st=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,st&&Dt.addToRenderList(g,C),this.info.render.frame++,Z===!0&&At.beginShadows();let X=p.state.shadowsArray;Bt.render(X,C,V),Z===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,Q=g.transmissive;if(p.setupLights(),V.isArrayCamera){let mt=V.cameras;if(Q.length>0)for(let Tt=0,St=mt.length;Tt<St;Tt++){let Mt=mt[Tt];Qe(q,Q,C,Mt)}st&&Dt.render(C);for(let Tt=0,St=mt.length;Tt<St;Tt++){let Mt=mt[Tt];Xt(g,C,Mt,Mt.viewport)}}else Q.length>0&&Qe(q,Q,C,V),st&&Dt.render(C),Xt(g,C,V);w!==null&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,V),oe.resetDefaultState(),R=-1,N=null,M.pop(),M.length>0?(p=M[M.length-1],Z===!0&&At.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function zt(C,V,X,q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Lt.intersectsSprite(C)){q&&gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let Tt=j.update(C),St=C.material;St.visible&&g.push(C,Tt,St,X,gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Lt.intersectsObject(C))){let Tt=j.update(C),St=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),gt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),gt.copy(Tt.boundingSphere.center)),gt.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(St)){let Mt=Tt.groups;for(let Nt=0,Gt=Mt.length;Nt<Gt;Nt++){let Ut=Mt[Nt],ae=St[Ut.materialIndex];ae&&ae.visible&&g.push(C,Tt,ae,X,gt.z,Ut)}}else St.visible&&g.push(C,Tt,St,X,gt.z,null)}}let mt=C.children;for(let Tt=0,St=mt.length;Tt<St;Tt++)zt(mt[Tt],V,X,q)}function Xt(C,V,X,q){let Q=C.opaque,mt=C.transmissive,Tt=C.transparent;p.setupLightsView(X),Z===!0&&At.setGlobalState(_.clippingPlanes,X),q&&F.viewport(v.copy(q)),Q.length>0&&jt(Q,V,X),mt.length>0&&jt(mt,V,X),Tt.length>0&&jt(Tt,V,X),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Qe(C,V,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ji(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Pa:Zi,minFilter:cs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let mt=p.state.transmissionRenderTarget[q.id],Tt=q.viewport||v;mt.setSize(Tt.z,Tt.w);let St=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(T),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),st&&Dt.render(X);let Mt=_.toneMapping;_.toneMapping=wr;let Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Z===!0&&At.setGlobalState(_.clippingPlanes,q),jt(C,X,q),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ut=0,ae=V.length;Ut<ae;Ut++){let re=V[Ut],me=re.object,en=re.geometry,se=re.material,kt=re.group;if(se.side===zn&&me.layers.test(q.layers)){let ln=se.side;se.side=an,se.needsUpdate=!0,Te(me,X,q,en,se,kt),se.side=ln,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}_.setRenderTarget(St),_.setClearColor(T,I),Nt!==void 0&&(q.viewport=Nt),_.toneMapping=Mt}function jt(C,V,X){let q=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,mt=C.length;Q<mt;Q++){let Tt=C[Q],St=Tt.object,Mt=Tt.geometry,Nt=q===null?Tt.material:q,Gt=Tt.group;St.layers.test(X.layers)&&Te(St,V,X,Mt,Nt,Gt)}}function Te(C,V,X,q,Q,mt){C.onBeforeRender(_,V,X,q,Q,mt),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(_,V,X,q,C,mt),Q.transparent===!0&&Q.side===zn&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,_.renderBufferDirect(X,V,q,Q,C,mt),Q.side=Mr,Q.needsUpdate=!0,_.renderBufferDirect(X,V,q,Q,C,mt),Q.side=zn):_.renderBufferDirect(X,V,q,Q,C,mt),C.onAfterRender(_,V,X,q,Q,mt)}function Ge(C,V,X){V.isScene!==!0&&(V=vt);let q=dt.get(C),Q=p.state.lights,mt=p.state.shadowsArray,Tt=Q.state.version,St=yt.getParameters(C,Q.state,mt,V,X),Mt=yt.getProgramCacheKey(St),Nt=q.programs;q.environment=C.isMeshStandardMaterial?V.environment:null,q.fog=V.fog,q.envMap=(C.isMeshStandardMaterial?W:S).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",Zt),Nt=new Map,q.programs=Nt);let Gt=Nt.get(Mt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===Tt)return ve(C,St),Gt}else St.uniforms=yt.getUniforms(C),C.onBeforeCompile(St,_),Gt=yt.acquireProgram(St,Mt),Nt.set(Mt,Gt),q.uniforms=St.uniforms;let Ut=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=At.uniform),ve(C,St),q.needsLights=Me(C),q.lightsStateVersion=Tt,q.needsLights&&(Ut.ambientLightColor.value=Q.state.ambient,Ut.lightProbe.value=Q.state.probe,Ut.directionalLights.value=Q.state.directional,Ut.directionalLightShadows.value=Q.state.directionalShadow,Ut.spotLights.value=Q.state.spot,Ut.spotLightShadows.value=Q.state.spotShadow,Ut.rectAreaLights.value=Q.state.rectArea,Ut.ltc_1.value=Q.state.rectAreaLTC1,Ut.ltc_2.value=Q.state.rectAreaLTC2,Ut.pointLights.value=Q.state.point,Ut.pointLightShadows.value=Q.state.pointShadow,Ut.hemisphereLights.value=Q.state.hemi,Ut.directionalShadowMap.value=Q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ut.spotShadowMap.value=Q.state.spotShadowMap,Ut.spotLightMatrix.value=Q.state.spotLightMatrix,Ut.spotLightMap.value=Q.state.spotLightMap,Ut.pointShadowMap.value=Q.state.pointShadowMap,Ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function we(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=so.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function ve(C,V){let X=dt.get(C);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function Ae(C,V,X,q,Q){V.isScene!==!0&&(V=vt),P.resetTextureUnits();let mt=V.fog,Tt=q.isMeshStandardMaterial?V.environment:null,St=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Tr,Mt=(q.isMeshStandardMaterial?W:S).get(q.envMap||Tt),Nt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,me=wr;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(me=_.toneMapping);let en=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=en!==void 0?en.length:0,kt=dt.get(q),ln=p.state.lights;if(Z===!0&&(J===!0||C!==N)){let $n=C===N&&q.id===R;At.setState(q,C,$n)}let fe=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ln.state.version||kt.outputColorSpace!==St||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==Mt||q.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==At.numPlanes||kt.numIntersection!==At.numIntersection)||kt.vertexAlphas!==Nt||kt.vertexTangents!==Gt||kt.morphTargets!==Ut||kt.morphNormals!==ae||kt.morphColors!==re||kt.toneMapping!==me||kt.morphTargetsCount!==se)&&(fe=!0):(fe=!0,kt.__version=q.version);let ui=kt.currentProgram;fe===!0&&(ui=Ge(q,V,Q));let _s=!1,Hn=!1,Kc=!1,Ve=ui.getUniforms(),nr=kt.uniforms;if(F.useProgram(ui.program)&&(_s=!0,Hn=!0,Kc=!0),q.id!==R&&(R=q.id,Hn=!0),_s||N!==C){et.reverseDepthBuffer?(ct.copy(C.projectionMatrix),hx(ct),fx(ct),Ve.setValue(b,"projectionMatrix",ct)):Ve.setValue(b,"projectionMatrix",C.projectionMatrix),Ve.setValue(b,"viewMatrix",C.matrixWorldInverse);let $n=Ve.map.cameraPosition;$n!==void 0&&$n.setValue(b,ut.setFromMatrixPosition(C.matrixWorld)),et.logarithmicDepthBuffer&&Ve.setValue(b,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ve.setValue(b,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,Hn=!0,Kc=!0)}if(Q.isSkinnedMesh){Ve.setOptional(b,Q,"bindMatrix"),Ve.setOptional(b,Q,"bindMatrixInverse");let $n=Q.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Ve.setValue(b,"boneTexture",$n.boneTexture,P))}Q.isBatchedMesh&&(Ve.setOptional(b,Q,"batchingTexture"),Ve.setValue(b,"batchingTexture",Q._matricesTexture,P),Ve.setOptional(b,Q,"batchingIdTexture"),Ve.setValue(b,"batchingIdTexture",Q._indirectTexture,P),Ve.setOptional(b,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ve.setValue(b,"batchingColorTexture",Q._colorsTexture,P));let Zc=X.morphAttributes;if((Zc.position!==void 0||Zc.normal!==void 0||Zc.color!==void 0)&&Ht.update(Q,X,ui),(Hn||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,Ve.setValue(b,"receiveShadow",Q.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(nr.envMap.value=Mt,nr.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&V.environment!==null&&(nr.envMapIntensity.value=V.environmentIntensity),Hn&&(Ve.setValue(b,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&kn(nr,Kc),mt&&q.fog===!0&&pt.refreshFogUniforms(nr,mt),pt.refreshMaterialUniforms(nr,q,H,U,p.state.transmissionRenderTarget[C.id]),so.upload(b,we(kt),nr,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(so.upload(b,we(kt),nr,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ve.setValue(b,"center",Q.center),Ve.setValue(b,"modelViewMatrix",Q.modelViewMatrix),Ve.setValue(b,"normalMatrix",Q.normalMatrix),Ve.setValue(b,"modelMatrix",Q.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let $n=q.uniformsGroups;for(let jc=0,l0=$n.length;jc<l0;jc++){let qd=$n[jc];k.update(qd,ui),k.bind(qd,ui)}}return ui}function kn(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Me(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,V,X){dt.get(C.texture).__webglTexture=V,dt.get(C.depthTexture).__webglTexture=X;let q=dt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let X=dt.get(C);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,X=0){w=C,B=V,E=X;let q=!0,Q=null,mt=!1,Tt=!1;if(C){let Mt=dt.get(C);if(Mt.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(b.FRAMEBUFFER,null),q=!1;else if(Mt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Mt.__hasExternalTextures)P.rebindTextures(C,dt.get(C.texture).__webglTexture,dt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ut=C.depthTexture;if(Mt.__boundDepthTexture!==Ut){if(Ut!==null&&dt.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Gt=dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?Q=Gt[V][X]:Q=Gt[V],mt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?Q=dt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?Q=Gt[X]:Q=Gt,v.copy(C.viewport),y.copy(C.scissor),D=C.scissorTest}else v.copy(L).multiplyScalar(H).floor(),y.copy(at).multiplyScalar(H).floor(),D=Rt;if(F.bindFramebuffer(b.FRAMEBUFFER,Q)&&q&&F.drawBuffers(C,Q),F.viewport(v),F.scissor(y),F.setScissorTest(D),mt){let Mt=dt.get(C.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+V,Mt.__webglTexture,X)}else if(Tt){let Mt=dt.get(C.texture),Nt=V||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,X||0,Nt)}R=-1},this.readRenderTargetPixels=function(C,V,X,q,Q,mt,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),St){F.bindFramebuffer(b.FRAMEBUFFER,St);try{let Mt=C.texture,Nt=Mt.format,Gt=Mt.type;if(!et.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-q&&X>=0&&X<=C.height-Q&&b.readPixels(V,X,q,Q,Vt.convert(Nt),Vt.convert(Gt),mt)}finally{let Mt=w!==null?dt.get(w).__webglFramebuffer:null;F.bindFramebuffer(b.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(C,V,X,q,Q,mt,Tt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),St){let Mt=C.texture,Nt=Mt.format,Gt=Mt.type;if(!et.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-q&&X>=0&&X<=C.height-Q){F.bindFramebuffer(b.FRAMEBUFFER,St);let Ut=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ut),b.bufferData(b.PIXEL_PACK_BUFFER,mt.byteLength,b.STREAM_READ),b.readPixels(V,X,q,Q,Vt.convert(Nt),Vt.convert(Gt),0);let ae=w!==null?dt.get(w).__webglFramebuffer:null;F.bindFramebuffer(b.FRAMEBUFFER,ae);let re=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await ux(b,re,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ut),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,mt),b.deleteBuffer(Ut),b.deleteSync(re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,X=0){C.isTexture!==!0&&(lc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-X),Q=Math.floor(C.image.width*q),mt=Math.floor(C.image.height*q),Tt=V!==null?V.x:0,St=V!==null?V.y:0;P.setTexture2D(C,0),b.copyTexSubImage2D(b.TEXTURE_2D,X,0,0,Tt,St,Q,mt),F.unbindTexture()},this.copyTextureToTexture=function(C,V,X=null,q=null,Q=0){C.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],V=arguments[2],Q=arguments[3]||0,X=null);let mt,Tt,St,Mt,Nt,Gt;X!==null?(mt=X.max.x-X.min.x,Tt=X.max.y-X.min.y,St=X.min.x,Mt=X.min.y):(mt=C.image.width,Tt=C.image.height,St=0,Mt=0),q!==null?(Nt=q.x,Gt=q.y):(Nt=0,Gt=0);let Ut=Vt.convert(V.format),ae=Vt.convert(V.type);P.setTexture2D(V,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,V.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,V.unpackAlignment);let re=b.getParameter(b.UNPACK_ROW_LENGTH),me=b.getParameter(b.UNPACK_IMAGE_HEIGHT),en=b.getParameter(b.UNPACK_SKIP_PIXELS),se=b.getParameter(b.UNPACK_SKIP_ROWS),kt=b.getParameter(b.UNPACK_SKIP_IMAGES),ln=C.isCompressedTexture?C.mipmaps[Q]:C.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,ln.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ln.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,St),b.pixelStorei(b.UNPACK_SKIP_ROWS,Mt),C.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Q,Nt,Gt,mt,Tt,Ut,ae,ln.data):C.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Q,Nt,Gt,ln.width,ln.height,Ut,ln.data):b.texSubImage2D(b.TEXTURE_2D,Q,Nt,Gt,mt,Tt,Ut,ae,ln),b.pixelStorei(b.UNPACK_ROW_LENGTH,re),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,me),b.pixelStorei(b.UNPACK_SKIP_PIXELS,en),b.pixelStorei(b.UNPACK_SKIP_ROWS,se),b.pixelStorei(b.UNPACK_SKIP_IMAGES,kt),Q===0&&V.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),F.unbindTexture()},this.copyTextureToTexture3D=function(C,V,X=null,q=null,Q=0){C.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,C=arguments[2],V=arguments[3],Q=arguments[4]||0);let mt,Tt,St,Mt,Nt,Gt,Ut,ae,re,me=C.isCompressedTexture?C.mipmaps[Q]:C.image;X!==null?(mt=X.max.x-X.min.x,Tt=X.max.y-X.min.y,St=X.max.z-X.min.z,Mt=X.min.x,Nt=X.min.y,Gt=X.min.z):(mt=me.width,Tt=me.height,St=me.depth,Mt=0,Nt=0,Gt=0),q!==null?(Ut=q.x,ae=q.y,re=q.z):(Ut=0,ae=0,re=0);let en=Vt.convert(V.format),se=Vt.convert(V.type),kt;if(V.isData3DTexture)P.setTexture3D(V,0),kt=b.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)P.setTexture2DArray(V,0),kt=b.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,V.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=b.getParameter(b.UNPACK_ROW_LENGTH),fe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),ui=b.getParameter(b.UNPACK_SKIP_PIXELS),_s=b.getParameter(b.UNPACK_SKIP_ROWS),Hn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,me.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,me.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Mt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Nt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Gt),C.isDataTexture||C.isData3DTexture?b.texSubImage3D(kt,Q,Ut,ae,re,mt,Tt,St,en,se,me.data):V.isCompressedArrayTexture?b.compressedTexSubImage3D(kt,Q,Ut,ae,re,mt,Tt,St,en,me.data):b.texSubImage3D(kt,Q,Ut,ae,re,mt,Tt,St,en,se,me),b.pixelStorei(b.UNPACK_ROW_LENGTH,ln),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,fe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,ui),b.pixelStorei(b.UNPACK_SKIP_ROWS,_s),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Hn),Q===0&&V.generateMipmaps&&b.generateMipmap(kt),F.unbindTexture()},this.initRenderTarget=function(C){dt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),F.unbindTexture()},this.resetState=function(){B=0,E=0,w=null,F.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Bd?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Nc?"display-p3":"srgb"}};var Pi=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ed=class extends br{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mc=new z,Ec=new z,Gm=new Ne,ua=new ho,Jl=new fs,Yh=new z,Vm=new z,mo=class extends Zn{constructor(t=new Oe,e=new ed){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Mc.fromBufferAttribute(e,i-1),Ec.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Mc.distanceTo(Ec);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jl.copy(n.boundingSphere),Jl.applyMatrix4(i),Jl.radius+=s,t.ray.intersectsSphere(Jl)===!1)return;Gm.copy(i).invert(),ua.copy(t.ray).applyMatrix4(Gm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let g=f,p=A-1;g<p;g+=c){let m=u.getX(g),M=u.getX(g+1),_=Kl(this,t,ua,l,m,M);_&&e.push(_)}if(this.isLineLoop){let g=u.getX(A-1),p=u.getX(f),m=Kl(this,t,ua,l,g,p);m&&e.push(m)}}else{let f=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let g=f,p=A-1;g<p;g+=c){let m=Kl(this,t,ua,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Kl(this,t,ua,l,A-1,f);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Kl(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(Mc.fromBufferAttribute(o,i),Ec.fromBufferAttribute(o,s),e.distanceSqToSegment(Mc,Ec,Yh,Vm)>n)return;Yh.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Yh);if(!(l<t.near||l>t.far))return{distance:l,point:Vm.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var nd=class extends br{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wm=new Ne,id=new ho,Zl=new fs,jl=new z,Cr=class extends Zn{constructor(t=new Oe,e=new nd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(i),Zl.radius+=s,t.ray.intersectsSphere(Zl)===!1)return;Wm.copy(i).invert(),id.copy(t.ray).applyMatrix4(Wm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let A=d,g=f;A<g;A++){let p=c.getX(A);jl.fromBufferAttribute(h,p),Xm(jl,p,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let A=d,g=f;A<g;A++)jl.fromBufferAttribute(h,A),Xm(jl,A,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xm(r,t,e,n,i,s,o){let a=id.distanceSqToPoint(r);if(a<e){let l=new z;id.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sc=class extends Kn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new xt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,i=[],s=[],o=[],a=new z,l=new Ne;for(let f=0;f<=t;f++){let A=f/t;i[f]=this.getTangentAt(A,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos(fn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,A))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(fn(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let A=1;A<=t;A++)s[A].applyMatrix4(l.makeRotationAxis(i[A],f*A)),o[A].crossVectors(i[A],s[A])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wa=class extends ci{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rd=class extends wa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var $l=new z,qh=new Dd,Jh=new Dd,Kh=new Dd,sd=class extends ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:($l.subVectors(i[0],i[1]).add(i[0]),c=$l);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:($l.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=$l),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),A<1e-4&&(A=g),p<1e-4&&(p=g),qh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,A,g,p),Jh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,A,g,p),Kh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,A,g,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Jh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Kh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(qh.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ym(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function a1(r,t){let e=1-r;return e*e*t}function l1(r,t){return 2*(1-r)*r*t}function c1(r,t){return r*r*t}function Aa(r,t,e,n){return a1(r,t)+l1(r,e)+c1(r,n)}function u1(r,t){let e=1-r;return e*e*e*t}function h1(r,t){let e=1-r;return 3*e*e*r*t}function f1(r,t){return 3*(1-r)*r*r*t}function d1(r,t){return r*r*r*t}function ma(r,t,e,n,i){return u1(r,t)+h1(r,e)+f1(r,n)+d1(r,i)}var bc=class extends ci{constructor(t=new xt,e=new xt,n=new xt,i=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,i.x,s.x,o.x,a.x),ma(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},od=class extends ci{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,i.x,s.x,o.x,a.x),ma(t,i.y,s.y,o.y,a.y),ma(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends ci{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ad=class extends ci{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends ci{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Aa(t,i.x,s.x,o.x),Aa(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends ci{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Aa(t,i.x,s.x,o.x),Aa(t,i.y,s.y,o.y),Aa(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ym(a,l.x,c.x,u.x,h.x),Ym(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new xt().fromArray(i))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:rd,CatmullRomCurve3:sd,CubicBezierCurve:bc,CubicBezierCurve3:od,EllipseCurve:wa,LineCurve:Cc,LineCurve3:ad,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:Ma,SplineCurve:Bc}),Ea=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ld[i.type]().fromJSON(i))}return this}},Pc=class extends Ea{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cc(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Tc(this.currentPoint.clone(),new xt(t,e),new xt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new bc(this.currentPoint.clone(),new xt(t,e),new xt(n,i),new xt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Bc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new wa(t,e,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Rc=class r extends Oe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],A=0,g=[],p=n/2,m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function M(){let x=new z,B=new z,E=0,w=(e-t)/n;for(let R=0;R<=s;R++){let N=[],v=R/s,y=v*(e-t)+t;for(let D=0;D<=i;D++){let T=D/i,I=T*l+a,O=Math.sin(I),U=Math.cos(I);B.x=y*O,B.y=-v*n+p,B.z=y*U,h.push(B.x,B.y,B.z),x.set(O,w,U).normalize(),d.push(x.x,x.y,x.z),f.push(T,1-v),N.push(A++)}g.push(N)}for(let R=0;R<i;R++)for(let N=0;N<s;N++){let v=g[N][R],y=g[N+1][R],D=g[N+1][R+1],T=g[N][R+1];t>0&&(u.push(v,y,T),E+=3),e>0&&(u.push(y,D,T),E+=3)}c.addGroup(m,E,0),m+=E}function _(x){let B=A,E=new xt,w=new z,R=0,N=x===!0?t:e,v=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),A++;let y=A;for(let D=0;D<=i;D++){let I=D/i*l+a,O=Math.cos(I),U=Math.sin(I);w.x=N*U,w.y=p*v,w.z=N*O,h.push(w.x,w.y,w.z),d.push(0,v,0),E.x=O*.5+.5,E.y=U*.5*v+.5,f.push(E.x,E.y),A++}for(let D=0;D<i;D++){let T=B+D,I=y+D;x===!0?u.push(I,I+1,T):u.push(I+1,I,T),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sa=class extends Pc{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Pc().fromJSON(i))}return this}},p1={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=wg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,d,f;if(n&&(s=_1(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let A=e;A<i;A+=e)h=r[A],d=r[A+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return ba(s,o,e,a,l,f,0),o}};function wg(r,t,e,n,i){let s,o;if(i===P1(r,t,e,n)>0)for(s=t;s<e;s+=n)o=qm(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=qm(s,r[s],r[s+1],o);return o&&zc(o,o.next)&&(Ta(o),o=o.next),o}function ds(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(zc(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(r,t,e,n,i,s,o){if(!r)return;!o&&s&&E1(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?m1(r,n,i,s):A1(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ta(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=g1(ds(r),t,e),ba(r,t,e,n,i,s,2)):o===2&&v1(r,t,e,n,i,s):ba(ds(r),t,e,n,i,s,1);break}}}function A1(r){let t=r.prev,e=r,n=r.next;if(Ue(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,A=n.next;for(;A!==t;){if(A.x>=u&&A.x<=d&&A.y>=h&&A.y<=f&&eo(i,a,s,l,o,c,A.x,A.y)&&Ue(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function m1(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ue(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,A=u<h?u<d?u:d:h<d?h:d,g=a>l?a>c?a:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=cd(f,A,t,e,n),M=cd(g,p,t,e,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=M;){if(_.x>=f&&_.x<=g&&_.y>=A&&_.y<=p&&_!==i&&_!==o&&eo(a,u,l,h,c,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=g&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&eo(a,u,l,h,c,d,x.x,x.y)&&Ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=g&&_.y>=A&&_.y<=p&&_!==i&&_!==o&&eo(a,u,l,h,c,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=g&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&eo(a,u,l,h,c,d,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function g1(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!zc(i,s)&&Mg(i,n,n.next,s)&&Ca(i,s)&&Ca(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ta(n),Ta(n.next),n=r=s),n=n.next}while(n!==r);return ds(n)}function v1(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C1(o,a)){let l=Eg(o,a);o=ds(o,o.next),l=ds(l,l.next),ba(o,t,e,n,i,s,0),ba(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function _1(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=wg(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(b1(c));for(i.sort(x1),s=0;s<i.length;s++)e=y1(i[s],e);return e}function x1(r,t){return r.x-t.x}function y1(r,t){let e=w1(r,t);if(!e)return t;let n=Eg(e,r);return ds(n,n.next),ds(e,e.next)}function w1(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&eo(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),Ca(e,r)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&M1(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function M1(r,t){return Ue(r.prev,r,t.prev)<0&&Ue(t.next,r,r.next)<0}function E1(r,t,e,n){let i=r;do i.z===0&&(i.z=cd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,S1(i)}function S1(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function cd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function b1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function eo(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function C1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!T1(r,t)&&(Ca(r,t)&&Ca(t,r)&&B1(r,t)&&(Ue(r.prev,r,t.prev)||Ue(r,t.prev,t))||zc(r,t)&&Ue(r.prev,r,r.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function zc(r,t){return r.x===t.x&&r.y===t.y}function Mg(r,t,e,n){let i=ec(Ue(r,t,e)),s=ec(Ue(r,t,n)),o=ec(Ue(e,n,r)),a=ec(Ue(e,n,t));return!!(i!==s&&o!==a||i===0&&tc(r,e,t)||s===0&&tc(r,n,t)||o===0&&tc(e,r,n)||a===0&&tc(e,t,n))}function tc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ec(r){return r>0?1:r<0?-1:0}function T1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Mg(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ca(r,t){return Ue(r.prev,r,r.next)<0?Ue(r,t,r.next)>=0&&Ue(r,r.prev,t)>=0:Ue(r,t,r.prev)<0||Ue(r,r.next,t)<0}function B1(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Eg(r,t){let e=new ud(r.i,r.x,r.y),n=new ud(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function qm(r,t,e,n){let i=new ud(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ud(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function P1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var ga=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Jm(t),Km(n,t);let o=t.length;e.forEach(Jm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Km(n,e[l]);let a=p1.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Jm(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Km(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Dc=class r extends Oe{constructor(t=new Sa([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ye(i,3)),this.setAttribute("uv",new ye(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:R1,_,x=!1,B,E,w,R;m&&(_=m.getSpacedPoints(u),x=!0,d=!1,B=m.computeFrenetFrames(u,!1),E=new z,w=new z,R=new z),d||(p=0,f=0,A=0,g=0);let N=a.extractPoints(c),v=N.shape,y=N.holes;if(!ga.isClockWise(v)){v=v.reverse();for(let Y=0,b=y.length;Y<b;Y++){let $=y[Y];ga.isClockWise($)&&(y[Y]=$.reverse())}}let T=ga.triangulateShape(v,y),I=v;for(let Y=0,b=y.length;Y<b;Y++){let $=y[Y];v=v.concat($)}function O(Y,b,$){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(b,$)}let U=v.length,H=T.length;function G(Y,b,$){let nt,et,F,ft=Y.x-b.x,dt=Y.y-b.y,P=$.x-Y.x,S=$.y-Y.y,W=ft*ft+dt*dt,it=ft*S-dt*P;if(Math.abs(it)>Number.EPSILON){let ot=Math.sqrt(W),j=Math.sqrt(P*P+S*S),yt=b.x-dt/ot,pt=b.y+ft/ot,Et=$.x-S/j,Wt=$.y+P/j,At=((Et-yt)*S-(Wt-pt)*P)/(ft*S-dt*P);nt=yt+ft*At-Y.x,et=pt+dt*At-Y.y;let Bt=nt*nt+et*et;if(Bt<=2)return new xt(nt,et);F=Math.sqrt(Bt/2)}else{let ot=!1;ft>Number.EPSILON?P>Number.EPSILON&&(ot=!0):ft<-Number.EPSILON?P<-Number.EPSILON&&(ot=!0):Math.sign(dt)===Math.sign(S)&&(ot=!0),ot?(nt=-dt,et=ft,F=Math.sqrt(W)):(nt=ft,et=dt,F=Math.sqrt(W/2))}return new xt(nt/F,et/F)}let rt=[];for(let Y=0,b=I.length,$=b-1,nt=Y+1;Y<b;Y++,$++,nt++)$===b&&($=0),nt===b&&(nt=0),rt[Y]=G(I[Y],I[$],I[nt]);let L=[],at,Rt=rt.concat();for(let Y=0,b=y.length;Y<b;Y++){let $=y[Y];at=[];for(let nt=0,et=$.length,F=et-1,ft=nt+1;nt<et;nt++,F++,ft++)F===et&&(F=0),ft===et&&(ft=0),at[nt]=G($[nt],$[F],$[ft]);L.push(at),Rt=Rt.concat(at)}for(let Y=0;Y<p;Y++){let b=Y/p,$=f*Math.cos(b*Math.PI/2),nt=A*Math.sin(b*Math.PI/2)+g;for(let et=0,F=I.length;et<F;et++){let ft=O(I[et],rt[et],nt);K(ft.x,ft.y,-$)}for(let et=0,F=y.length;et<F;et++){let ft=y[et];at=L[et];for(let dt=0,P=ft.length;dt<P;dt++){let S=O(ft[dt],at[dt],nt);K(S.x,S.y,-$)}}}let Lt=A+g;for(let Y=0;Y<U;Y++){let b=d?O(v[Y],Rt[Y],Lt):v[Y];x?(w.copy(B.normals[0]).multiplyScalar(b.x),E.copy(B.binormals[0]).multiplyScalar(b.y),R.copy(_[0]).add(w).add(E),K(R.x,R.y,R.z)):K(b.x,b.y,0)}for(let Y=1;Y<=u;Y++)for(let b=0;b<U;b++){let $=d?O(v[b],Rt[b],Lt):v[b];x?(w.copy(B.normals[Y]).multiplyScalar($.x),E.copy(B.binormals[Y]).multiplyScalar($.y),R.copy(_[Y]).add(w).add(E),K(R.x,R.y,R.z)):K($.x,$.y,h/u*Y)}for(let Y=p-1;Y>=0;Y--){let b=Y/p,$=f*Math.cos(b*Math.PI/2),nt=A*Math.sin(b*Math.PI/2)+g;for(let et=0,F=I.length;et<F;et++){let ft=O(I[et],rt[et],nt);K(ft.x,ft.y,h+$)}for(let et=0,F=y.length;et<F;et++){let ft=y[et];at=L[et];for(let dt=0,P=ft.length;dt<P;dt++){let S=O(ft[dt],at[dt],nt);x?K(S.x,S.y+_[u-1].y,_[u-1].x+$):K(S.x,S.y,h+$)}}}Z(),J();function Z(){let Y=i.length/3;if(d){let b=0,$=U*b;for(let nt=0;nt<H;nt++){let et=T[nt];ut(et[2]+$,et[1]+$,et[0]+$)}b=u+p*2,$=U*b;for(let nt=0;nt<H;nt++){let et=T[nt];ut(et[0]+$,et[1]+$,et[2]+$)}}else{for(let b=0;b<H;b++){let $=T[b];ut($[2],$[1],$[0])}for(let b=0;b<H;b++){let $=T[b];ut($[0]+U*u,$[1]+U*u,$[2]+U*u)}}n.addGroup(Y,i.length/3-Y,0)}function J(){let Y=i.length/3,b=0;ct(I,b),b+=I.length;for(let $=0,nt=y.length;$<nt;$++){let et=y[$];ct(et,b),b+=et.length}n.addGroup(Y,i.length/3-Y,1)}function ct(Y,b){let $=Y.length;for(;--$>=0;){let nt=$,et=$-1;et<0&&(et=Y.length-1);for(let F=0,ft=u+p*2;F<ft;F++){let dt=U*F,P=U*(F+1),S=b+nt+dt,W=b+et+dt,it=b+et+P,ot=b+nt+P;gt(S,W,it,ot)}}}function K(Y,b,$){l.push(Y),l.push(b),l.push($)}function ut(Y,b,$){vt(Y),vt(b),vt($);let nt=i.length/3,et=M.generateTopUV(n,i,nt-3,nt-2,nt-1);st(et[0]),st(et[1]),st(et[2])}function gt(Y,b,$,nt){vt(Y),vt(b),vt(nt),vt(b),vt($),vt(nt);let et=i.length/3,F=M.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);st(F[0]),st(F[1]),st(F[3]),st(F[1]),st(F[2]),st(F[3])}function vt(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function st(Y){s.push(Y.x),s.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D1(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ld[i.type]().fromJSON(i)),new r(n,t.options)}},R1={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new xt(s,o),new xt(a,l),new xt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],A=t[i*3+2],g=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-h),new xt(d,1-A),new xt(g,1-m)]:[new xt(a,1-l),new xt(u,1-h),new xt(f,1-A),new xt(p,1-m)]}};function D1(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ic=class r extends Oe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/i,f=new z,A=new xt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){let m=s+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),A.x=(f.x/e+1)/2,A.y=(f.y/e+1)/2,u.push(A.x,A.y)}h+=d}for(let g=0;g<i;g++){let p=g*(n+1);for(let m=0;m<n;m++){let M=m+p,_=M,x=M+n+1,B=M+n+2,E=M+1;a.push(_,x,E),a.push(x,B,E)}}this.setIndex(a),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ri=class r extends Oe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,d=new z,f=[],A=[],g=[],p=[];for(let m=0;m<=n;m++){let M=[],_=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let B=0;B<=e;B++){let E=B/e;h.x=-t*Math.cos(i+E*s)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(i+E*s)*Math.sin(o+_*a),A.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),p.push(E+x,1-_),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=u[m][M+1],x=u[m][M],B=u[m+1][M],E=u[m+1][M+1];(m!==0||o>0)&&f.push(_,x,E),(m!==n-1||l<Math.PI)&&f.push(x,B,E)}this.setIndex(f),this.setAttribute("position",new ye(A,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function nc(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function I1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var go=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hd=class extends go{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:KA,endingEnd:KA}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ZA:s=t,a=2*e-n;break;case jA:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ZA:o=t,l=2*n-e;break;case jA:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,A=(n-e)/(i-e),g=A*A,p=g*A,m=-d*p+2*d*g-d*A,M=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*A+1,_=(-1-f)*p+(1.5+f)*g+.5*A,x=f*p-f*g;for(let B=0;B!==a;++B)s[B]=m*o[u+B]+M*o[c+B]+_*o[l+B]+x*o[h+B];return s}},fd=class extends go{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},dd=class extends go{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_i=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nc(e,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nc(t.times,Array),values:nc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cc:e=this.InterpolantFactoryMethodDiscrete;break;case Nf:e=this.InterpolantFactoryMethodLinear;break;case _h:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cc;case this.InterpolantFactoryMethodLinear:return Nf;case this.InterpolantFactoryMethodSmooth:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&I1(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_h,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let A=0;A!==n;++A){let g=e[h+A];if(g!==e[d+A]||g!==e[f+A]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Nf;var ps=class extends _i{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=cc;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends _i{};pd.prototype.ValueTypeName="color";var Ad=class extends _i{};Ad.prototype.ValueTypeName="number";var md=class extends go{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Sr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Lc=class extends _i{InterpolantFactoryMethodLinear(t){return new md(this.times,this.values,this.getValueSize(),t)}};Lc.prototype.ValueTypeName="quaternion";Lc.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends _i{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=cc;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends _i{};gd.prototype.ValueTypeName="vector";var vd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],A=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return A}return null}}},L1=new vd,_d=class{constructor(t){this.manager=t!==void 0?t:L1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_d.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Zm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Zm(){return performance.now()}var Id="\\[\\]\\.:\\/",F1=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",U1="[^"+Id.replace("\\.","")+"]",N1=/((?:WC+[\/:])*)/.source.replace("WC",Ld),O1=/(WCOD+)?/.source.replace("WCOD",U1),z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),k1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),H1=new RegExp("^"+N1+O1+z1+k1+"$"),Q1=["material","materials","bones","map"],xd=class{constructor(t,e,n){let i=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(t){let e=H1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Q1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=xd;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PS=new Float32Array(1);var jm=new Ne,Fc=class{constructor(t,e,n=0,i=1/0){this.ray=new ho(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jm),this}intersectObject(t,e=!0,n=[]){return yd(t,this,n,e),n.sort($m),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)yd(t[i],this,n,e);return n.sort($m),n}};function $m(r,t){return r.distance-t.distance}function yd(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)yd(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wd);var xo=`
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
`;var Fd={land:"QAPH/j0DS/48Awb9OwMT/zgDl/43A1P9NQPX/DQD5P4zA5/9MgNo/jEDI/0vA+z9LgOn/C4DtP4sA33/KwM4/ioD9PwqAwH/KQO8/SgDhf4nA0H9JgNO/yUDCf4kA9L+JAPfACMDjf0jA0n8IgNW/iIDtQMhAxH9IQMe/yAD2v0fA5X8HwOi/h4DsAAdAyb+HAPi/BwD7/4bA/wAGwOq/RoDZvwaA3P+GQPSAxkDgAAYAzz/GAPq+xgD9/0XA7L8FwPA/hYDzQAWA3v9FQNE/hQD//wUAwz/EwPI/RIDg/wSA5D+EgPvAxEDngARA0z9EAMH/BADFP4PA9D8DwPd/g4DmP0NA2H+DAMq/wsD5f0KA67+CgNp/QkDMv4IA+38CAP6/gcDqPsHA7b9BgN+/gYDiwAEAwL+BAO+/AMDy/4DA4b9AgNC/AIDT/4BAxf/AAPT/QADjvz/Apv+/wL7A/8CSvv/Alf9/gIf/v0C2/z9Auj+/QJHBPwCo/38Al/8+wJs/vsChwL6AvD9+QK5/vkCGAT4Aj3+9wJXAvcCBf/3AmQE9gLB/fYCfPz1Aon+9QLoA/QCAPz0Ag3+8wJ6BfMCyfzzAtb+8wI1BPMChPvyAk388QJa/vECuQPxAsYF8QIj//AC0fvwAt798AKZ/O8Cp/7vAgYE7gId/O4CK/7uAooD7QKXBe0CRQLtAvP+7QJSBO0CofvsAmr87AJ3/uwC1gPqAvv96gK3/OkCxP7pAiME6AJI/ugCpwPnAhH/5wLM/eYClf7mAvQD5gJD++UCGf7lAngD5AIzAuQC4f7kAkAE4wJY/OMCZf7jAsQD4gIu/+EC6f3hAkgD4QKy/uECEQTgAmD74ALaBOACKfzfAjb+3wKVA98C8fzfAv7+3gJeBN0Cgv7dAuID3QIx+9wCBv7cAmYD3ALC/NwCIQLbAs/+2wIuBNsCffvbAvcE2gJG/NoCU/7aArID2QJ7BNkCyvvZAjYD2AKT/NgCoP7YAv8D2AJO+9gCugLXAscE1wIX/NcCJP7XAoMD1wKQBdYC7P7WAksE1gKb+9UCcP7VAs8D1QIf+9QCmATUAvT91AJTA9MCsPzTAg8C0wK9/tMCHATTAmv70wLXAtIC5QTSAjT80gJB/tICoAPSAq0F0gL8/NECCv/RAmkE0QK4+9ECJAPQAoD80AKO/tAC7QPQAjz7zwK1BM8CEv7PAnEDzwJ+Bc8CzfzOAtr+zgI5BM4CiPvOAgIFzQJR/M0CXv7NAr0DzQLLBc0CGv3MAoYEzALV+8wC4v3MAkEDzAJPBcwCnvzLAqv+ywIKBMsCWfvLAsUCywIU+ssC0wTKAiL8ygIv/soCjgPKApsFygLq/MoC+P7JAlcEyQKm+8kCs/3JAhIDyQLA/8gCfP7IAtsDyAKJAMgC6AXIApYCyALl+cgCowTIAlEBxwIA/scCXwPHAmwFxwK7/McCGgLHAsj+xwInBMcCdvvGAjUGxgLjAsYC8ATGAj/8xgJM/sYCqwPFArkFxQII/cUCFf/FAnQExQLD+8UCIgHFAoEGxAIvA8QCPQXEAoz8xAKZ/sQC+APEAgUGwwKzAsMCAvrDAsEEwwId/sMCfAPCAokFwgLY/MIC5f7CAkUEwgKU+8IC8wDCAgADwQINBcECXPzBAmn+wQLJA8EC1gXBAiX9wALT+cACkQTAAuD7wALt/cACTQPAAloFwAKp/L8Ctv6/AhUEvwIiBr8C0QK/AiD6vwLeBL4COv6+ApkDvgKmBb4C9vy+AgP/vgJiBL0Csfu9AhABvQIdA70CKgW9Aof+vQLmA7wC8wW8AkL9vAKhArwC8Pm8Aq4EvAL++7wCC/67AmoDuwJ3BbsCxvy7AtP+uwIyBLsCgvu7AuEAugLuAroCPfq6AvsEugJK/LoCV/66ArYDugIG+7oCxAW5AhP9uQLB+bkCfwS5As77uQItAbkCOgO5AkgFuAKk/rgCAwS4AhAGuAK+ArgCDvq4AswEtwLZBrcCKP63AocDtwLW+rcClAW3AvH+twJQBLYCn/u2Av4AtgJdBrYCCwO2Alr6tgIYBbYCZ/y2AnX+tgLUA7UCI/u1AjD9tQLe+bUC6/u1AksBtAK0/LQCEwK0AsH+tALcArMCK/qzAor/swI4/LMClwGzAkX+swLz+rMCUwCzAgH9swJgArICr/myAg7/sgK8+7ICyf2yAnf6sgLX/7IChfyyAuQBsQIz+bECkv6xAkD7sQKfALECTf2xAqwCsQL7+bECW/+xAgn8sAIW/rACxPqwAiMAsALR/LACMAKwAn/5sALf/rACjfuvApr9rwJI+q8Cp/+vAlX8rwK0Aa8CA/mvAmP+rwIR+68CcACuAh79rgLM+a4CK/+uAtn7rgLn/a4ClfquAvT/rQKi/K0CAQKtAlD5rQKv/q0CXfutAmv9rQIZ+q0CeP+sAib8rAKFAawCM/6sAuH6rAJAAKwC7/ysAp35rAL8/qwCqvurArf9qwJl+qsCxP+rAnP8qwLSAasCIfmrAoD+qwIu+6oCjQCqAjv9qgLp+aoCSP+qAvf7qgIE/qoCsvqqAhEAqQK//KkCbfmpAsz+qQJ7+6kCiP2pAucCqQI2+qkClf+oAkP8qAKiAagCUP6oAv/6qAJeAKgCDP2oArr5qAIZ/6cCx/unAtT9pwKD+qcC4v+nApD8pwLvAacCPvmnAp3+pwJL+6YCWP2mAgf6pgJm/6YCFPymAiH+pgLP+qYCLgClAt38pQKL+aUC6v6lApj7pQKl/aUCU/qlArL/pAJh/KQCbv6kAhz7pAJ7AKQCKf2kAtf5pAI2/6QC5fujAvL9owKg+qMC//+jAq38owJb+aMCuv6jAmn7ogJ2/aICJPqiAoP/ogIx/KICPv6iAu36ogJMAKEC+vyhAqj5oQIH/6ECtfuhAsL9oQJx+qEC0P+hAn78oALdAaACLPmgAov+oAI5+6ACRv2gAvX5oAJU/6ACAvyfAg/+nwK9+p8CHACfAsr8nwJ5+Z8C2P6fAob7nwKT/Z4CQfqeAqD/ngJO/J4CrgGeAlz+ngIK+54CaQCeAhf9nQLF+Z0CJP+dAtL7nQLg/Z0CjvqdAu3/nQKb/JwCqP6cAlb7nAJk/ZwCEvqcAnH/nAIf/JwCLP6bAtr6mwI6AJsC6PybApb5mwL1/psCo/ubArD9mwJe+poCvv+aAmz8mgJ5/poCJ/uaAjT9mgLi+ZoCQv+ZAvD7mQJPAZkC/f2ZAqv6mQIKAJkCuPyZAmb5mQLG/pkCdPuYAoH9mAIv+pgCjv+YAjz8mAKbAZgCSv6YAvj6mAJXAJcCBf2XArP5lwIS/5cCwPuXAs79lwJ8+pcC2/+XAon8lgKW/pYCRPuWAlL9lgIA+pYCX/+WAg38lgJsAZYCGv6VAsj6lQInAJUC1vyVAoT5lQLj/pUCkfuVAp79lQJM+pQCq/+UAlr8lAJn/pQCFfuUAnQAlAIi/ZQC0PmUAi//kwLe+5MC6/2TApn6kwL4/5MCpvyTArP+kwJi+5ICb/2SAh36kgJ8/5ICKvySAokBkgI3/pIC5vqSAkUAkQLz/JECofmRAgD/kQKu+5ECu/2RAmr6kQLJ/5ECd/yQAoT+kAIy+5ACP/2QAu75kAJN/5AC+/uQAgj+jwK2+o8CFQCPAsT8jwJy+Y8C0f6PAn/7jwLeAI8CjP2PAjr6jwKZ/44CSPyOAlX+jgID+44CYgCOAhD9jgK++Y4CHf+OAsz7jQLZ/Y0Ch/qNAub/jQKU/I0Cof6NAlD7jAJd/YwCC/qMAmr/jAIY/IwCdwGMAiX+jALU+owCMwCMAuH8jAKP+YsC7v6LApz7iwL7AIsCqf2LAlj6iwK3/4sCZfyLAhP5iwJy/ooCIPuKAi39igLc+YoCO/+KAun7igL2/YoCVQOKAqT6igJiBYkCsfyJAhACiQIeBIkCbfuJAswAiQIrBokC2QKJAij6iQLmBIkCNfyJApUBiAL0BogCQ/6IAqIDiALx+ogCrwWIAv78iAJdAogCrPmIAmoEiAK5+4gCGQGIAngGiAImA4cCdfqHAjMFhwKC/IcC4QGHAjD5hwLuA4cCPfuHAp0AhwL8BYcCS/2HAqoChwL5+YcCWP+HArcEhgIG/IYCxAaGAhP+hgJyA4YCwfqGAoAFhgIuAoYCOwSGAor7hQJIBoUC9gKFAkX6hQIEBYUCU/yFArIBhQJg/oUCvwOFAg77hQJtAIUCzAWFAhv9hQJ6AoQCyfmEAin/hAKIBIQC1/uEAjYBhAKVBoQCQwOEApL6hAJQBYQC/gGEAgwEgwJb+4MCugCDAhkGgwJo/YMCxwKDAhb6gwLUBIMCI/yDAoIBgwLhBoMCMf6DApADgwLf+oMCnQWCAksCggJYBIICp/uCAgYBggJmBoICFAOCAmP6ggIhBYICcPyCAs8BgQLcA4ECK/uBAooAgQLqBYECOf2BApgCgQLn+YECRv+BAqUEgQL0+4ECUwGBArIGgQIB/oECYAOBAq/6gAJuBYACvfyAAhwCgAIpBIACePuAAjYGgALkAoACM/qAAvIEgAJB/H8CoAF/Ak7+fwKtA38C/Pp/AroFfwJoAn8CdgR/AsX7fwIkAX8CgwZ+AjEDfgKA+n4CPgV+AuwBfgL6A34CSft+AqgAfgIHBn4CVv1+ArUCfgIE+n0CwgR9AhH8fQJwAX0CzwZ9Ah7+fQJ+A30Czfp9AosFfQLa/H0COQJ9AkYEfQKV+30C9AB8AlMGfAICA3wCUfp8Ag8FfAJe/HwCvQF8AsoDfAIZ+3wCeAB8AtcFfAKGAnwC1fl7ApMEewLi+3sCQQF7AqAGewJOA3sCnfp7AlsFewKr/HsCCgJ7Aln5ewIXBHsCZvt6AiQGegJz/XoC0gJ6AiH6egLfBHoCL/x6Ao4BegLtBnoCPP56ApsDegLq+noCqAV5AlYCeQJjBHkCs/t5AhIBeQJxBnkCHwN5Am76eQIsBXkC2gF5AucDeAI3+3gClgB4AvUFeAJE/XgCowJ4AvL5eAKwBHgC//t4Al4BeAK9BngCDP54AmsDeAK7+ngCeQV3AicCdwI0BHcCg/t3AuIAdwJBBncC7wJ3Aj/6dwL9BHcCTPx3AqsBdwJZ/nYCuAN2Agf7dgJmAHYCxQV2AnMCdgLD+XYCgQR2AtD7dgIvAXYCjgZ2AjwDdgKL+nYCSQV1AvcBdQIFBHUCVPt1ArMAdQISBnUCwAJ1Ag/6dQLNBHUCHPx1AnwBdQLbBnQCKv50AokDdALY+nQClgV0AkQCdAKT+XQCUQR0AqD7dAIAAXQCXwZ0Ag0DdAJc+nMCGgVzAsgBcwLVA3MCJPtzAoQAcwLjBXMCkQJzAuD5cwKeBHMC7ftzAkwBcwKrBnICWQNyAqj6cgJnBXICFQJyAiIEcgJx+3ICLwZyAt0CcgIs+nEC6wRxAjr8cQKZAXEC+AZxAkf+cQKmA3EC9fpxAlQAcQKzBXECYQJxArD5cQJvBHECvvtxAh0BcQJ8BnACKgNwAnn6cAI3BXAC5QFwAvMDcAJC+3ACoQBwAgAGcAJP/XACrgJwAv35bwK7BG8CCvxvAmkBbwLIBm8CGP5vAncDbwLG+m8ChAVvAjICbwI/BG8CjvtvAu0AbwJNBm4C+wJuAkr6bgIIBW4CV/xuArYBbgLDA24CEvtuAnEAbgLRBW4CIP1uAn8CbgLO+W0CjARtAtv7bQI6AW0CmQZtAkcDbQKW+m0CVQVtAgMCbQIQBG0CX/ttAh0GbALLAmwCGvpsAtkEbAIo/GwChwFsAjX+bAKUA2wC4/psAkIAbAKhBWwCTwJsAp75awJdBGsCrPtrAgsBawJqBmsCGANrAmf6awIlBWsC0wFrAuEDawIw+2sCjwBrAu4FagKcAmoC6/lqAqkEagL4+2oCVwFqArYGagJlA2oCtPpqAnIFagIgAmoCLQRpAnz7aQLbAGkCOgZpAukCaQI4+mkC9gRpAkX8aQKkAWkCUv5pArEDaQIA+2kCXwBpAr4FaQIN/WgCbQJoArz5aAJ6BGgCyftoAigBaAKHBmgCNQNoAoT6aAJCBWgC8QFoAv4DaAJN+2cCrABnAgsGZwK5AmcCCPpnAsYEZwIW/GcCdQFnAiP+ZwKCA2cC0fpnAo8FZwI9AmYCjPlmAkoEZgKa+2YC+QBmAgYDZgJV+mYCEwVmAsEBZgLOA2YCHvtmAn0AZQLcBWUCK/1lAooCZQLZ+WUClwRlAub7ZQJFAWUCpAZlAlIDZQKi+mUCYAVlAg4CZAIbBGQCavtkAtYCZAIm+mQC5ARkAjP8ZAKSAWQCQP5kAp8DZALu+mQCTQBkAqwFYwL7/GMCWgJjAqr5YwJoBGMCt/tjAhYBYwJ1BmMCIwNjAnL6YwIwBWMC3gFjAuwDYgI7+2ICmgBiAvkFYgJI/WICpwJiAvb5YgK0BGICA/xiAmMBYgJwA2ICv/piAn0FYQIrAmECOARhAof7YQLnAGECRgZhAvQCYQJD+mECAQVhAlD8YQKvAWECvANhAgv7YAJrAGACygVgAhn9YAJ4AmACx/lgAoUEYALU+2ACMwFgApIGYAJAA2ACj/pgAk4FYAL8AV8CCQRfAlj7XwLEAl8C0gRfAiH8XwKAAV8CjQNfAtz6XwI7AF8CmgVeAkgCXgKX+V4CVgReAqX7XgIEAV4CYwZeAhEDXgJg+l4CHgVeAswBXgLaA10CKftdAogAXQLnBV0CNv1dApUCXQLk+V0CogRdAvH7XQJQAV0CXgNdAq36XQJrBV0CGQJcAiYEXAJ1+1wC4gJcAjH6XALvBFwCPvxcAp0BXAJL/lwCqgNcAvn6XAJYAFsCuAVbAgf9WwJmAlsCtflbAnMEWwLC+1sCIQFbAoAGWwIuA1sCffpbAjwFWwLqAVoC9wNaAkb7WgKlAFoCBAZaArICWgIB+loCwARaAg/8WgJuAVoCewNaAsr6WgKIBVkCNgJZAoX5WQJEBFkCk/tZAvIAWQJRBlkC/wJZAgwFWQK6AVkCyANZAhf7WQJ2AFgC1QVYAiT9WAKDAlgC0vlYApAEWALf+1gCPgFYAkwDWAKb+lgCWQVYAgcCVwIUBFcCY/tXAtACVwIf+lcC3QRXAiz8VwKLAVcCmANXAuf6VwJGAFcCpQVWAlQCVgJhBFYCsPtWAm4GVgIcA1YCKQVWAtgBVgLlA1YCNPtWApMAVQLyBVUCQf1VAqACVQLv+VUCrQRVAv37VQJcAVUCaQNVArj6VQJ2BVUCJAJUAjEEVAKB+1QC7QJUAvoEVAJJ/FQCqAFUArUDVAIF+1QCZABUAsMFVAIS/VQCcQJTAsD5UwJ+BFMCzftTAiwBUwI5A1MCRwVTAvUBUwICBFMCUftTArAAUgK9AlICywRSAhr8UgJ5AVIChgNSAtX6UgKTBVICQQJSAk8EUQKe+1EC/QBRAlwGUQIKA1ECFwVRAsUBUQLTA1ECIvtRAoEAUQIv/VECjgJRAt35UAKbBFAC6vtQAkoBUAJXA1ACpvpQAmQFUAISAlACHwRQAm77UAJ8/U8C2wJPAugETwI3/E8ClgFPAqMDTwLy+k8CUgBPAgD9TwJfAk8CrvlPAmwETwK7+04CGgFOAicDTgI1BU4C4wFOAvADTgI/+04CngBOAv0FTgKrAk4C+vlNArkETQII/E0CZwFNAnQDTQLD+k0CgQVNAi8CTQI9BE0CjPtNAusATQJKBk0C+AJMAgUFTAJU/EwCswFMAsEDTAIQ+0wCbwBMAh39TAJ8AkwCy/lMAokETALY+0wCNwFLAkUDSwJSBUsCAAJLAg0ESwJc+0sCav1LAskCSwLWBEsCJfxKAoQBSgKRA0oC4PpKAj8ASgJNAkoCWgRKAqn7SgIIAUoCFQNJAiMFSQLRAUkC3gNJAi37SQKMAEkCOv1JApkCSQLo+UkCpwRJAvb7SQJVAUkCYgNJArH6SAJvBUgCHQJIAisESAJ6+0gCOAZIAof9SALmAkgC8wRIAkL8SAKhAUcCrwNHAv76RwIL/UcCagJHAncERwLG+0cCJQFHAjMDRwJABUcC7gFGAvsDRgJK+0YCV/1GArcCRgLEBEYCE/xGAnIBRgJ/A0YCzvpFAjsCRQJIBEUCl/tFAvYARQIDA0UCEAVFAr8BRQLMA0UCG/tFAnoARAIo/UQChwJEApQERALk+0QCQwFEAlADRAJdBUQCCwJEAhgEQwJo+0MCdf1DAtQCQwLhBEMCMPxDAo8BQwKcA0MC7PpDAlgCQgJlBEICtPtCAhMBQgIgA0ICz/9CAi4FQgLcAUIC6QNCAjj7QgKXAEICRf1CAqQCQQKyBEECAfxBAmABQQJtA0ECKAJBAjYEQQKF+0ECQwZBApL9QALxAkAC/gRAAk38QAKsAUACugNAAgn7QAJoAEACFv1AAnUCQAKCBEAC0ftAAjEBPwI+Az8C7P8/AksFPwL5AT8CBgQ/AlX7PwJj/T8CwgI/As8EPwIe/D4CfQE+AooDPgLZ+j4CRgI+AlMEPgKi+z4CAQE+Ag4DPgIcBT0CygE9AtcDPQIm+z0ChQA9AjP9PQKSAj0C4fk9AqAEPQLv+z0CTgE9AlsDPAJoBTwCFgI8AiQEPAJz+zwCMQY8AoD9PALfAjwC7AQ8Ajv8PAKaATwCqAM7Avf6OwIE/TsCYwI7AnAEOwK/+zsCHgE7AiwDOwLa/zsCOQU7AucBOgL0AzoCQ/s6AqIAOgJR/ToCsAI6Av/5OgK9BDoCDPw6AmsBOgJ4AzoCNAI5AkEEOQKQ+zkC7wA5Ak4GOQL8AjkCCgU5Aln8OQK4ATkCxQM5AhT7OQIh/TkCgAI4As/5OAKOBDgC3fs4AjwBOAJJAzgCVgU4AgQCOAISBDgCYfs4Ah8GOAJu/TcCzQI3AtoENwIp/DcCiAE3ApYDNwLl+jcCUQI3Al4ENwKt+zcCDAE2AhoDNgLI/zYCJwU2Anb8NgLVATYC4gM2AjH7NgKQADYCPv02Ap4CNgKrBDYC+vs2AlkBNQJmAzUCIgI1Ai8ENQJ++zUC3QA1AjwGNQKL/TUC6gI1AvcENQJH/DUCpgE0ArMDNAIC+zQCYQA0Ag/9NAJuAjQCewQ0Asv7NAIqATQCNwM0AkQFMwLyATMC/wMzAk/7MwJc/TMCuwIzAsgEMwIX/DMCdgEzAoMDMgI/AjICTAQyApv7MgL6ADICWQYyAgcDMgIVBTICZPwyAsMBMgLQAzICH/sxAiz9MQKLAjECmQQxAuj7MQJHATECVAMxAg8CMQIdBDECbPswAioGMAJ5/TAC2AIwAuUEMAI0/DACkwEwAqEDMALw+jACXAIwAmkEMAK4+zACGAEvAiUDLwLT/y8CMgUvAoH8LwLgAS8C7QMvAjz7LwJK/S8CqQIvArYELwIF/C4CZAEuAnEDLgItAi4COgQuAon7LgLoAC4CRwYuApb9LgL1Ai4CAwUuAlL8LQKxAS0CvgMtAg37LQIa/S0CeQItAocELQLW+y0CNQEtAkIDLQJPBS0CnvwsAv0BLAILBCwCWvssAhgGLAJn/SwCxgIsAtMELAIi/CwCgQEsAo8DLALe+isCSgIrAlcEKwKm+ysCBQErAhMDKwIgBSsCb/wrAs4BKwLbAysCKvsrAokAKgI4/SoClwIqAqQEKgLz+yoCUgEqAl8DKgIbAioCKAQqAnf7KgLWACoCNQYpAoT9KQLjAikC8QQpAkD8KQKfASkCrAMpAvv6KQJaACkCCP0pAmcCKQJ1BCkCxPspAiMBKAIwAygC3v8oAj0FKAKM/CgC6wEoAvkDKAJI+ygCVf0oArQCKALBBCgCEPwoAm8BJwJ9AycCOAInAkUEJwKU+ycC8wAnAlIGJwKh/ScCAQMnAg4FJwJd/CcCvAEmAskDJgIY+yYCdwAmAiX9JgKFAiYCkgQmAuH7JgJAASYCTQMmAqn8JgIJAiUCFgQlAmX7JQIjBiUCcv0lAtECJQLeBCUCLvwlAo0BJQKaAyUC6folAvb8JQJVAiUCpPkkAmIEJAKy+yQCEQEkAh4DJAIrBSQCevwkAtkBJALmAyQCNvskAkP9JAKiAiMCrwQjAv77IwJdASMCagMjAsf8IwImAiMCMwQjAoL7IwLhACMCQAYjAo/9IwLuAiIC/AQiAkv8IgKqASICtwMiAgb7IgIT/SICcgIiAoAEIgLP+yICLgEiAjsDIQLp/yECSAUhApf8IQL2ASECBAQhAlP7IQKyACECYP0hAr8CIQLMBCECG/whAnoBIQKIAyACQwIgAlAEIAKf+yAC/wAgAq39IAIMAyACuv8gAhkFIAJo/CACxwEgAtQDIAIj+x8CMf0fApACHwKdBB8C7PsfAksBHwJYAx8CtfwfAhQCHwIhBB8CcPsfAs8AHgIuBh4Cff0eAtwCHgLqBB4COfweApgBHgKlAx4C9PoeAgH9HgJgAh4CbgQeAr37HgIcAR0CKQMdAjYFHQKF/B0C5AEdAvIDHQJB+x0CoAAdAk79HQKtAh0CugQdAgn8HQJoARwCdgMcAjECHAI+BBwCjfscAuwAHAKb/RwC+gIcAqj/HAIHBRwCVvwcArUBGwLCAxsCEfsbAnAAGwIf/RsCfgIbAosEGwLa+xsCOQEbAkYDGwL0/xsCVAUbAqP8GwICAhoCDwQaAl77GgK9ABoCHAYaAmv9GgLKAhoC2AQaAif8GgKGARoCkwMaAu/8GgJOAhoCXAQZAqv7GQIKARkCuP0ZAhcDGQIkBRkCc/wZAtIBGQLgAxkCL/sZAo4AGQI8/RkCmwIZAqgEGQL3+xgCVgEYAmQDGAJxBRgCwPwYAh8CGAIsBBgCe/sYAtoAGAI5BhgCiP0YAugCGAL1BBgCRPwYAqMBFwKwAxcC//oXAl4AFwIM/RcCbAIXAnkEFwLI+xcCJwEXAjQDFwLi/xcCQQUXApD8FwLwARYC/QMWAkz7FgKrABYCWf0WArgCFgLFBBYCFfwWAnQBFgKBAxYC0PoWAo4FFgI8AhUCSQQVApn7FQL4ABUCpv0VAgUDFQKz/xUCEgUVAmH8FQLAARUCzQMVAh37FQJ8ABUCKv0VAokCFAKWBBQC5fsUAkQBFAJRAxQCAAAUAl8FFAKu/BQCDQIUAhoEFAJp+xQCyAAUAicGFAJ2/RQC1QIUAuMEEwIy/BMCkQETAp4DEwJMABMC+vwTAlkCEwJnBBMCtvsTAhUBEwLD/RMCIgMTAi8FEwJ+/BIC3QESAusDEgI6+xICmQASAkf9EgKmAhICswQSAgL8EgJhARICbwMSAnwFEgLL/BICKgIRAjcEEQKG+xEC5gARApT9EQLzAhECAAURAk/8EQKuARECuwMRAgr7EQJqABECGP0RAncCEAKEBBAC0/sQAjIBEAI/AxAC7v8QAk0FEAKc/BAC+wEQAggEEAJX+xACtgAQAmT9EALDAg8C0QQPAiD8DwJ/AQ8CjAMPAjoADwJHAg8CVQQPAqT7DwIDAQ8Csf0PAhADDwK+/w8CHQUPAmz8DgLLAQ4C2QMOAij7DgKHAA4CNf0OApQCDgKhBA4C8PsOAk8BDgJdAw4CCwAOAmoFDgK5/A4CGAINAiUEDQJ0+w0C0wANAoL9DQLhAg0C7gQNAj38DQKcAQ0CqQMNAlcADQIG/Q0CZQIMAnIEDALB+wwCIAEMAs79DAItAwwC2/8MAjsFDAKK/AwC6QEMAvYDDAJF+wwCpAAMAlL9DAKxAgwCvwQLAg78CwJtAQsCegMLAjUCCwJDBAsCkvsLAvEACwKf/QsC/gILAqz/CwILBQsCWvwKArkBCgLHAwoCFvsKAnUACgIj/QoCggIKAo8ECgLe+woCPQEKAksDCgL5/woCWAUKAqf8CgIGAgkCEwQJAmL7CQLBAAkCIAYJAm/9CQLPAgkC3AQJAiv8CQKKAQkClwMJAkUACQLz/AkCUwIIAmAECAKv+wgCDgEIArz9CAIbAwgCKAUIAnj8CALXAQgC5AMIAjP7CAKSAAgCQP0IAp8CCAKsBAcC/PsHAlsBBwJoAwcCdQUHAsT8BwIjAgcCMAQHAoD7BwLfAAcCjf0HAuwCBwL5BAcCSPwHAqcBBgK0AwYCBPsGAmMABgIR/QYCcAIGAn0EBgLM+wYCKwEGAjgDBgLn/wYCRgUGApX8BgL0AQUCAQQFAlD7BQKvAAUCXf0FArwCBQLKBAUCGfwFAngBBQKFAwUCMwAFApIFBQJAAgUCTgQEAp37BAL8AAQCqv0EAgkDBAIWBQQCZfwEAsQBBALSAwQCIfsEAoAABAIu/QQCjQIEApoEBALp+wQCSAEDAlYDAwIEAAMCYwUDArL8AwIRAgMCHgQDAm37AwLNAAMCe/0DAtoCAwLnBAMCNvwDApUBAgKiAwICUQACAv/8AgJeAgICawQCArr7AgIZAQICJgMCAjQFAgKD/AIC4gECAu8DAgI++wECnQABAkv9AQKqAgECuAQBAgf8AQJmAQECcwMBAiEAAQLP/AECLgIBAjwEAQKL+wEC6gAAApj9AAL3AgACBAUAAlP8AAKyAQACwAMAAg/7AAJuAAACHP0AAnsCAAKIBAAC1/sAAjYBAAJEA/8B8v//AVEF/wGg/P8B/wH/AQwE/wFb+/8BugD/AWn9/wHIAv8B1QT/AST8/wGDAf8BkAP/AT4A/gHt/P4BTAL+AVkE/gGo+/4BBwH+ARQD/gEiBf4Bcfz+AdAB/gHdA/4BLPv+AYsA/gE5/f0BmAL9AaYE/QH1+/0BVAH9AWED/QFuBf0Bvfz9ARwC/QEqBP0Befv9AdgA/QGG/f0B5QL8AfIE/AFB/PwBoAH8Aa4D/AFcAPwBCv38AWkC/AF2BPwBxfv8ASQB/AEyA/wB4P/8AT8F+wGO/PsB7QH7AfoD+wFJ+/sBqAD7AVb9+wG2AvsBwwT7ARL8+wFxAfsBfgP7ASwA+wHa/PsBOgL6AUcE+gGW+/oB9QD6AaP9+gECA/oBDwX6AV/8+gG+AfoBywP6ARr7+gF5APoBJ/36AYYC+gGTBPkB4/v5AUIB+QFPA/kBXAX5Aav8+QEKAvkBFwT5AWf7+QHGAPkBdP35AdMC+QHgBPkBL/z5AY4B+AGbA/gBSgD4Afj8+AFXAvgBZAT4AbP7+AESAfgBwP34AR8D+AHO//gBLQX4AXz8+AHbAfcB6AP3ATf79wGWAPcBRP33AaMC9wGxBPcBAPz3AV8B9wFsA/cBGgD3AXkF9wHI/PcBJwL3ATUE9wGE+/cB4wD2AZH99gHwAvYB/QT2AUz89gGrAfYBuQP2AQj79gFnAPYBFf32AXQC9gGBBPYB0Pv2AS8B9QE9A/UBSgX1AZn89QH4AfUBBQT1AVT79QG0APUBYv31AcEC9QHOBPUBHfz1AXwB9QGJA/UBOAD0AZcF9AHm/PQBRQL0AVIE9AGh+/QBAAH0AQ0D9AEbBfQBavz0AckB9AHWA/QBJfv0AYQA9AEy/fMBkQLzAZ8E8wHu+/MBTQHzAVoD8wEIAPMBZwXzAbb88wEVAvMBIwTzAXL78wHRAPMBf/3zAd4C8gHrBPIBOvzyAZkB8gGnA/IBVQDyAQP98gFiAvIBbwTyAb778gEdAfIBzP3yASsD8gE4BfIBh/zxAeYB8QHzA/EBQvvxAaEA8QFQ/fEBrwLxAbwE8QEL/PEBagHxAXcD8QElAPEB1PzxATMC8AFABPABj/vwAe4A8AH7AvABCQXwAVj88AG3AfABxAPwARP78AFyAPABIP3wAX8C8AGNBPAB3PvwATsB7wFIA+8BVQXvAaT87wEDAu8BEQTvAWD77wG/AO8BzALvAdkE7wEo/O8BhwHvAZUD7gFDAO4BogXuAfH87gFQAu4BXQTuAaz77gELAe4BGQPuASYF7gF1/O4B1AHuAeED7gEw++4BjwDtAT397QGdAu0BqgTtAfn77QFYAe0BZQPtARMA7QFyBe0BwfztASEC7QEuBO0BffvtAdwA7QGK/e0B6QLsAfYE7AFG/OwBpQHsAbID7AFgAOwBDv3sAW0C7AF6BOwByvvsASkB7AHX/ewBNgPsAUMF6wGS/OsB8QHrAf4D6wFO++sBrQDrAboC6wHHBOsBFvzrAXUB6wGCA+sBMQDrAZAF6wHf/OsBPgLqAUsE6gGa++oB+QDqAQYD6gEUBeoBY/zqAcIB6gHPA+oBHvvqAX0A6gEr/eoBigLqAZgE6gHn++oBRgHpAVMD6QEBAOkBYAXpAa/86QEOAukBHATpAWv76QHKAOkBeP3pAdcC6QHkBOkBM/zpAZIB6QGgA+gBTgDoAfz86AFbAugBaAToAbf76AEWAegBxf3oASQD6AExBegBgPzoAd8B6AHsA+gBO/voAZsA5wFJ/ecBqALnAbUE5wEE/OcBYwHnAXAD5wEfAOcBzfznASwC5wE5BOcBiPvnAecA5wH0AuYBAgXmAVH85gGwAeYBvQPmAWsA5gEZ/eYBeALmAYYE5gHV++YBNAHmAeL95gFBA+YB7//mAU4F5gGd/OUB/AHlAQoE5QFZ++UBuADlAWb95QHFAuUB0gTlASH85QGAAeUBjgPlATwA5QHq/OUBSQLkAVYE5AGl++QBBAHkAbP95AESA+QBHwXkAW785AHNAeQB2gPkAYgA5AE3/eQBlgLkAaME5AHy++QBUQHjAV4D4wEMAOMBbAXjAbv84wEaAuMBJwTjAXb74wHVAOMB4gLjAfAE4wE//OMBngHjAasD4gFZAOIBB/3iAWYC4gF0BOIBw/viASIB4gHQ/eIBLwPiAd3/4gE8BeIBi/ziAeoB4gH4A+IBR/viAaYA4gFU/eIBswLhAcAE4QEP/OEBbgHhAXwD4QEqAOEB2PzhATcC4QFEBOEBk/vhAfIA4QEAA+EBDQXgAVz84AG7AeAByAPgAXYA4AEk/eABhALgAZEE4AHg++ABPwHgAe394AFMA+AB+v/gAVkF4AGo/OABCALfARUE3wFk+98BwwDfAXH93wHQAt8B3QTfAS383wGMAd8BmQPfAUcA3wH1/N8BVALfAWEE3wGx+98BEAHeAb793gEdA94BKgXeAXn83gHYAd4B5QPeAZQA3gFC/d4BoQLeAa4E3gH9+94BXAHeAWkD3QEYAN0BxvzdASUC3QEyBN0BgfvdAeAA3QHtAt0B+wTdAUr83QGpAd0BtgPdAWQA3QES/dwBcQLcAX8E3AHO+9wBLQHcAdv93AE6A9wB6P/cAUcF3AGW/NwB9QHcAQME3AFS+9wBsQDcAV/93AG+AtwBywTbARr82wF5AdsBhwPbATUA2wGUBdsB4/zbAUIC2wFPBNsBnvvbAf0A2wELA9sBGAXbAWf82wHGAdoB0wPaAYIA2gEw/doBjwLaAZwE2gHr+9oBSgHaAVcD2gEGANoBZQXaAbT82gETAtoBIATaAW/72gHOANkB2wLZAekE2QE4/NkBlwHZAaQD2QFSANkBAP3ZAV8C2QFtBNkBvPvZARsB2QEoA9gBNQXYAYT82AHjAdgB8QPYAUD72AGfANgBTf3YAawC2AG5BNgBCPzYAWcB2AF1A9gBIwDYAdH82AEwAtcBPQTXAYz71wHrANcB+QLXAQYF1wFV/NcBtAHXAcED1wFvANcBHv3XAX0C1wGKBNcB2fvWATgB1gHm/dYBRQPWAfP/1gFTBdYBovzWAQ4E1gFd+9YBvADWAWr91gHJAtYB1wTWASb81gGFAdYBkgPVAUAA1QHu/NUBTQLVAVsE1QGq+9UBCQHVARYD1QEjBdUBcvzVAdEB1QHfA9UBLvvVAY0A1QE7/dQBmgLUAacE1AH2+9QBVQHUAWMD1AERANQBv/zUAR4C1AErBNQBevvUAdkA1AHnAtQB9ATUAUP80wGiAdMBrwPTAV0A0wEL/dMBawLTAXgE0wHH+9MBJgHTATMD0wFABdMBj/zTAe8B0wH8A9IBS/vSAaoA0gFY/dIBtwLSAcQE0gEU/NIBgAPSAS4A0gGNBdIB3PzSATsC0gFIBNIBmPvSAfcA0QEEA9EBEQXRAWD80QG/AdEBzAPRAXsA0QEp/dEBiALRAZUE0QHk+9EBQwHRAVAD0QH//9EBXgXQAa380AEZBNABaPvQAccA0AF1/dAB1ALQAeIE0AEx/NABkAHQAZ0D0AFLANAB+fzQAVgCzwFmBM8BtfvPARQBzwEhA88BLgXPAX38zwHcAc8B6gPPATn7zwGYAM8BRv3PAaUCzwGyBM8BAfzOAW4DzgEcAM4ByvzOASkCzgE2BM4BhfvOAeQAzgHyAs4B/wTOAU78zgGtAc4BugPOAWkAzQEX/c0BdgLNAYMEzQHS+80BPgPNAUwFzQGb/M0BBwTNAVb7zQG1AM0BY/3NAcICzAHQBMwBH/zMAX4BzAGLA8wBOQDMAef8zAFGAswBVATMAaP7zAECAcwBDwPMARwFzAFr/MwBygHLAdgDywGGAMsBNP3LAZMCywGgBMsB7/vLAVwDywEKAMsBuPzLARcCywEkBMsBc/vLAdIAygGB/coB4ALKAe0EygE8/MoBmwHKAagDygFWAMoBBf3KAWQCygFxBMoBwPvKAR8BygEsA8oBOgXJAYn8yQH1A8kBRPvJAaMAyQFR/ckBsALJAb4EyQEN/MkBeQPJAScAyQHV/MkBNALJAUIEyAGR+8gB8ADIAZ79yAH9AsgBCgXIAVn8yAG4AcgBxgPIAXQAyAEi/cgBgQLIAY4EyAHd+8cBSgPHAfj/xwFXBccBpvzHARIExwFh+8cBwADHAW79xwHOAscB2wTHASr8xwGJAccBlgPHAUQAxwHy/MYBUgLGAV8ExgGu+8YBDQHGARoDxgEnBcYBdvzGAdYBxgHjA8YBMvvGAZEAxgE//cYBngLGAasExgH7+8UBWgHFAWcDxQEVAMUBw/zFASICxQEvBMUBf/vFAd4AxQGM/cUB6wLFAfgExQFH/MUBpgHFAbMDxAFiAMQBEP3EAW8CxAF8BMQBy/vEATcDxAFFBcQBlPzEAQAExAFP+8QBrgDEAVz9xAG7AsMByQTDARj8wwF3AcMBhAPDATIAwwHg/MMBPwLDAU0EwwGc+8MB+wDDAQgDwwEVBcMBZPzDAcMBwgHRA8IBLf3CAYwCwgGZBMIB6PvCAVUDwgEDAMIBsfzCARACwgEdBMIBbPvCAcsAwQF6/cEB2QLBAeYEwQE1/MEBlAHBAaEDwQFQAMEB/vzBAV0CwQFqBMEBufvBARgBwQElA8ABMwXAAYL8wAHuA8ABPfvAAZwAwAFK/cABqQLAAbcEwAEG/MABcgPAASAAwAHO/MABLQK/ATsEvwGK+78B6QC/AfYCvwEDBb8BUvy/AbEBvwG/A78BbQC/ARv9vwF6Ar8BhwS/Adb7vgFDA74BUAW+AZ/8vgELBL4BWvu+AbkAvgHHAr4B1AS+ASP8vgGCAb4BjwO+AT0AvgHs/L0BSwK9AVgEvQGn+70BBgG9ARMDvQEhBb0BcPy9Ac8BvQHcA70BK/u9ATj9vQGXAr0BpQS9AfT7vAFTAbwBYAO8AQ4AvAG8/LwBGwK8ASkEvAF4+7wB1wC8AeQCvAHxBLwBQPy8AZ8BvAGtA7wBWwC7AQn9uwFoArsBdQS7AcT7uwExA7sBPgW7AY38uwH5A7sBSPu7AacAuwFV/bsBtQK6AcIEugER/LoBfQO6ASsAugGKBboB2fy6ATkCugFGBLoBlfu6AfQAugEBA7oBDgW6AV38ugG9AbkBygO5AXgAuQEm/bkBhQK5AZIEuQHi+7kBTgO5Afz/uQGq/LkBCQK5ARYEuQFm+7kBxQC5AXP9uAHSArgB3wS4AS78uAGNAbgBmgO4AUkAuAGoBbgB9/y4AVYCuAFjBLgBsvu4AREBuAEeA7gBLAW4AXv8twHnA7cBNvu3AUP9twGiArcBsAS3Af/7twFrA7cBGQC3Acf8twEmArcBNAS3AYP7twHiALYB7wK2AfwEtgFL/LYBqgG2AbgDtgEU/bYBcwK2AYAEtgHP+7YBPAO1AZj8tQEEBLUBU/u1AbIAtQHAArUBzQS1ARz8tQGIA7UBNwC1AZYFtQHl/LUBRAK1AVEEtAGg+7QB/wC0AQwDtAEaBbQBafy0AcgBtAHVA7QBgwC0ATH9tAGQArQBngS0Ae37tAFZA7MBBwCzAbX8swEUArMBIgSzAXH7swHQALMB3QKzAeoEswE5/LMBmAGzAaYDswEC/bMBYQKyAW4EsgG9+7IBKgOyAdj/sgE3BbIBhvyyAfIDsgFB+7IBrgKyAbsEsgEK/LEBdgOxASQAsQGDBbEB0/yxATICsQE/BLEBjvuxAe0AsQH6ArEBqP+xAQgFsQFX/LEBtgGxAcMDsQFxALEBH/2wAX4CsAGMBLAB2/uwAUcDsAH1/7ABo/ywAQICsAEQBLABX/uwAb4AsAHLArAB2ASwASf8rwGUA68BoQWvAfD8rwFPAq8BXASvAav7rwEKAa8BGAOvAcb/rwElBa8BdPyvAdMBrwHgA68BL/uuATz9rgGcAq4BqQSuAfj7rgFkA64BEgCuAcD8rgEgAq4BLQSuAXz7rgHbAK4B6AKuAfUErgFE/K0BpAGtAbEDrQEN/a0BbAKtAXkErQHJ+60BNQOtAeP/rQGR/K0B/QOtAU37rAG5AqwBxgSsARX8rAGBA6wBjwWsAd78rAE9AqwBSgSsAZn7rAH4AKwBBQOsAbT/rAETBasBYvyrAcEBqwHOA6sBfACrASr9qwGJAqsBlwSrAeb7qwFSA6sBAACrAa78qwEbBKoBavuqAckAqgHWAqoB4wSqATL8qgGfA6oB+/yqAVoCqgFnBKoBtvuqASMDqQHR/6kBf/ypAd4BqQHrA6kBOvupAacCqQG0BKkBA/ypAW8DqQEeAKkBfQWpAcz8qQErAqgBOASoAYf7qAHmAKgB8wKoAQEFqAFQ/KgBrwGoAbwDqAEY/agBdwKoAYUEqAHU+6gBQAOnAe7/pwGc/KcBCQSnAVj7pwHEAqcB0QSnASD8pwGNA6cBmgWnAen8pwFIAqYBVQSmAaT7pgEDAaYBEQOmAb//pgFt/KYBzAGmAdkDpgEo+6YBhwCmATb9pgGVAqYBogSmAfH7pgFdA6UBCwClAbr8pQEZAqUBJgSlAXX7pQHUAKUB4QKlAe8EpQE+/KUBqgOlAVgApQEG/aUBZQKkAXMEpAHC+6QBLgOkAdz/pAGK/KQB9wOkAUb7pAGyAqQBvwSkAQ78owF7A6MB1/yjATYCowFDBKMBkvujAfEAowH/AqMBrf+jAQwFowFb/KMBugGjAccDowEj/aMBgwKiAZAEogHf+6IBSwOiAfn/ogGn/KIBFASiAWP7ogHPAqIB3ASiASv8oQGYA6EB9PyhAVMCoQFgBKEBsPuhAQ8BoQEcA6EByv+hAXj8oQHXAaEB5AOhATT7oQGTAKEBQf2hAaACoAGtBKAB/PugAVsBoAFoA6ABFwCgAcX8oAEkAqABMQSgAYD7oAHfAKAB7AKgAfoEoAFJ/KABqAGfAbUDnwER/Z8BcAKfAX4EnwHN+58BOQOfAef/nwGV/J8BAgSfAVH7nwG9Ap4BygSeARn8ngGGA54B4vyeAUECngFOBJ4BnfueAfwAngEKA54BuP+eAWb8ngHFAZ0B0gOdAYAAnQEv/Z0BjgKdAZsEnQHq+50BSQGdAVYDnQEFAJ0Bs/ydAR8EnQFu+50BzQCdAdoCnAHoBJwBN/ycAaMDnAH//JwBXgKcAWwEnAG7+5wBGgGcAScDnAHV/5wBg/ycAeIBmwHwA5sBP/ubAZ4AmwGrApsBuASbAQf8mwFmAZsBdAObAYEFmwHQ/JsBLwKbATwEmwGL+5sB6gCbAfgCmgEFBZoBVPyaAbMBmgHAA5oBHf2aAXwCmgGJBJoB2PuaATcBmgFEA5oB8v+aAaH8mQENBJkBXPuZAcgCmQHWBJkBJfyZAYQBmQGRA5kB7fyZAUwCmQFaBJkBqfuZAQgBmQEVA5gBw/+YAXH8mAHQAZgB3gOYAS37mAGZApgBpgSYAfX7mAFUAZgBYgOYAb78lwEqBJcBefuXAdgAlwHmApcB8wSXAUL8lwGhAZcBrgOXAVwAlwEK/ZcBagKXAXcElwHG+5cBJQGXATIDlgHg/5YBjvyWAe4BlgH7A5YBSvuWAakAlgG2ApYBEvyWAXIBlgF/A5YB2/yWAToClgFHBJUBl/uVAQMDlQGx/5UBX/yVAb4BlQHLA5UBhwKVAZQElQHj+5UBQgGVAU8DlQH+/5QBrPyUARgElAFn+5QBxgCUAdMClAHhBJQBMPyUAY8BlAGcA5QB+PyUAVcClAFlBJQBtPuTARMBkwEgA5MBzv+TAXz8kwHbAZMB6QOTATj7kwGXAJMBpAKTAbEEkwEA/JMBXwGTAW0DkwF6BZIByfySASgCkgE1BJIBhPuSAfECkgH+BJIBTfySAawBkgG5A5IBFv2SAXUCkgGCBJIB0fuSATABkQE9A5EB7P+RAZr8kQEGBJEBVfuRAbQAkQHBApEBzwSRAR78kQF9AZEBigORAeb8kAFFApABUwSQAaL7kAEOA5ABvP+QAWr8kAHJAZAB1wOQAZICkAGfBJAB7vuQAU0BjwFbA48Bt/yPARYCjwEjBI8BcvuPAdEAjwHfAo8B7ASPATv8jwGaAY8BpwOPAVUAjwEE/Y8BYwKOAXAEjgG/+44BHgGOASsDjgHZ/44BiPyOAecBjgH0A44BQ/uOAaIAjgGvAo4BDPyOAWsBjQF4A40BhQWNAdT8jQEzAo0BQQSNAZD7jQH8Ao0Bqv+NAVj8jQG3AY0BxQONAYACjAGNBIwB3PuMATsBjAFJA4wB9/+MAaX8jAERBIwBYPuMAc0CjAEp/IwBiAGMAZUDiwHx/IsBUQKLAV4EiwGt+4sBDAGLARkDiwHH/4sBdfyLAdUBiwHiA4sBMfuLAZ0CigH5+4oBWQGKAWYDigHC/IoBIQKKAS4EigF++4oB3QCKAeoCigH3BIoBRvyKAaUBigGyA4oBYQCJAQ/9iQFuAokBewSJAcr7iQEpAYkBNgOJAeX/iQGT/IkB/wOJAU77iQG6AokBF/yJAXYBiAGDA4gB3/yIAT4CiAFMBIgBm/uIAQcDiAG1/4gBY/yIAcIBiAHQA4cBiwKHAZgEhwHn+4cBRgGHAVQDhwGw/IcBHASHAWv7hwHYAocB5QSHATT8hwGTAYYBoAOGAf38hgFcAoYBaQSGAbj7hgEXAYYBJAOGAdP/hgGB/IYB4AGGAe0DhgE8+4YBqAKFAQX8hQFkAYUBcQOFAX4FhQHN/IUBLAKFAToEhQGJ+4UB9QKFAaP/hQFR/IUBsAGFAb4DhAF5AoQBhgSEAdX7hAE0AYQBQgOEAfD/hAGe/IQBCgSEAVn7hAHGAoMBIvyDAYEBgwGOA4MB6/yDAUoCgwFXBIMBpvuDARIDgwHA/4MBb/yDAc4BgwHbA4IBlgKCAfP7ggFSAYIBXwOCAbv8ggEoBIIBd/uCAdYAggHjAoIB8ASCAT/8ggGeAYEBrAOBAQj9gQFnAoEBdASBAcP7gQEiAYEBMAOBAd7/gQGM/IEB+AOBAUf7gQG0AoABEPyAAW8BgAF8A4AB2PyAATgCgAFFBIABlPuAAQADgAGu/4ABXPyAAbwBgAHJA38BhAJ/AZEEfwHg+38BQAF/AU0DfwH7/38Bqfx/ARUEfwFl+38B0QJ+AS38fgGMAX4BmQN+Afb8fgFVAn4BYgR+AbH7fgEQAX4BHQN+Acz/fgF6/H4B2QF+AeYDfgE1+30BoQJ9Af77fQFdAX0BagN9AXcFfQHG/H0BJQJ9ATMEfQGC+30B4QB9Ae4CfQH7BH0BSvx9AakBfAG3A3wBcgJ8AX8EfAHO+3wBLQF8ATsDfAHp/3wBl/x8AQMEfAFS+3wBvwJ7ARv8ewF6AXsBhwN7AeT8ewFDAnsBUAR7AZ/7ewELA3sBuv97AWj8ewHHAXsB1AN6AYIAegGPAnoBnQR6Aez7egFLAXoBWAN6AbT8egEhBHoBcPt6AdwCeQE4/HkBlwF5AaUDeQEB/XkBYAJ5AW0EeQG8+3kBGwF5ASkDeQHX/3kBhfx5AeQBeQHxA3kBQPt4Aa0CeAG6BHgBCfx4AWgBeAF1A3gB0vx4ATECeAE+BHgBjft4AfkCeAEGBXgBVvx4AbUBdwHCA3cBfQJ3AYsEdwHa+3cBOQF3AUYDdwGi/HcBDwR3AV77dwHKAnYBJvx2AYUBdgGTA3YB7/x2AU4CdgFbBHYBqvt2ARcDdgHF/3YBc/x2AdIBdgHfA3UBjQB1AZsCdQGoBHUB9/t1AVYBdQFjA3UBcAV1Ab/8dQEfAnUBLAR1AXv7dQHaAHUB5wJ1AfQEdQFD/HQBowF0AbADdAFeAHQBawJ0AXgEdAHH+3QBJwF0ATQDdAHi/3QBkPx0Ae8BdAH8A3QBTPtzAbgCcwHFBHMBFPxzAXMBcwGAA3MB3fxzATwCcwFJBHMBmPtzAQQDcwGz/3MBYfxzAcABcwHNA3IBiAJyAZYEcgHl+3IBRAFyAVEDcgGt/HIBGgRyAWn7cgHVAnEBMfxxAZABcQGeA3EBTABxAfr8cQFZAnEBZgRxAbX7cQEUAXEBIgNxAdD/cQF+/HEB3QFxAeoDcAGmAnABswRwAQL8cAFhAXABbgNwAXwFcAHL/HABKgJwATcEcAGG+3AB5QBwAfICcAEABXABT/xwAa4BbwG7A28BaQBvAXYCbwGEBG8B0/tvATIBbwE/A28Bm/xvAfoBbwEIBG8BV/tvAcMCbgEf/G4BfgFuAYwDbgE6AG4B6PxuAUcCbgFUBG4Bo/tuARADbgFs/G4BywFuAdgDbQGUAm0BoQRtAfD7bQFPAW0BXANtAWkFbQG5/G0BGAJtASUEbQF0+20B4AJtAT38bQGcAWwBqQNsAVcAbAEF/WwBZAJsAXIEbAHB+2wBLQNsAYn8bAHoAWwB9gNsAUX7bAGxAmsBDfxrAWwBawF6A2sBKABrAdb8awE1AmsBQgRrAZH7awH+AmsBCwVrAVr8awG5AWsBxgNqAYICagGPBGoB3vtqAUoDagFXBWoBpvxqAQYCagETBGoBYvtqAc4CagEq/GoBigFpAZcDaQFFAGkB8/xpAVICaQFfBGkBrvtpARsDaQHJ/2kBd/xpAdYBaQHjA2kBnwJoAawEaAH7+2gBZwNoARYAaAF1BWgBxPxoASMCaAEwBGgBf/toAesCaAH5BGgBSPxoAacBaAG0A2gBYgBnAW8CZwF9BGcBzPtnATgDZwGU/GcB8wFnAQEEZwFQ+2cBvAJnARj8ZwF3AWYBhQNmATMAZgHh/GYBQAJmAU0EZgGc+2YBCQNmAWX8ZgHEAWYB0QNmAY0CZQGaBGUB6ftlAVUDZQEEAGUBYwVlAbL8ZQERAmUBHgRlAW37ZQHZAmUBNvxlAZUBZQGiA2UBUABkAf78ZAFdAmQBawRkAbr7ZAEmA2QBgvxkAeEBZAHvA2QBqgJkAQb8YwFzA2MBIQBjAc/8YwEuAmMBOwRjAYr7YwH3AmMBBAVjAVP8YwGyAWMBvwNjAXsCYgGIBGIB1/tiAUMDYgHx/2IBUAViAaD8YgH/AWIBDARiAVv7YgHHAmIBJPxiAYMBYgGQA2IBPgBhAez8YQFLAmEBWQRhAaj7YQEUA2EBcPxhAc8BYQHdA2EBmAJhAaUEYQH0+2ABYQNgAQ8AYAFuBWABvfxgARwCYAEpBGABePtgAeUCYAHyBGABQfxgAaABYAGtA2ABWwBgAWkCXwF2BF8BxftfATEDXwE+BV8BjfxfAe0BXwH6A18BSftfAbUCXwER/F8BcQFfAX4DXwEsAF4B2vxeATkCXgFGBF4BlfteAQIDXgFe/F4BvQFeAcoDXgGGAl4BkwReAeL7XQFOA10B/f9dAVwFXQGr/F0BCgJdARcEXQFm+10B0gJdAS/8XQGOAV0BmwNdAUkAXQH3/F0BVgJdAWQEXAGz+1wBHwNcASwFXAF7/FwB2gFcAegDXAGjAlwB//tcAWwDXAEaAFwByPxbAScCWwE0BFsBg/tbAfACWwH9BFsBTPxbAasBWwG4A1sBZgBbAXQCWwGBBFsB0PtbATwDWgFKBVoBmfxaAfgBWgEFBFoBVPtaAcACWgEd/FoBfAFaAYkDWgE3AFoB5fxaAUQCWgFSBFoBoftZAQ0DWQFp/FkByAFZAdYDWQGRAlkBngRZAe37WQFaA1kBCABZAbb8WQEVAlgBIgRYAXH7WAHeAlgBOvxYAZkBWAGmA1gBVABYAWICWAFvBFgBvvtYASoDVwGH/FcB5gFXAfMDVwGuAlcBC/xXAWoBVwF3A1cBJQBXAdP8VwEyAlcBQARXAY/7VgH7AlYBV/xWAbYBVgHEA1YBfwJWAYwEVgHb+1YBSANWAfb/VgFVBVYBpPxWAQMCVgEQBFUBX/tVAcwCVQEo/FUBhwFVAZQDVQFCAFUB8PxVAVACVQFdBFUBrPtVARgDVQElBVUBdPxUAdQBVAHhA1QBnAJUAakEVAH4+1QBZQNUARMAVAHB/FQBIAJUAS0EVAF8+1QB6QJTAUX8UwGkAVMBsQNTAWAAUwFtAlMBegRTAcn7UwE1A1MBQwVTAZL8UwHxAVMB/gNSAbkCUgEW/FIBdQFSAYIDUgEwAFIB3vxSAT0CUgFLBFIBmvtSAQYDUgFi/FIBwQFRAc8DUQGKAlEBlwRRAeb7UQFTA1EBAQBRAa/8UQEOAlEBGwRRAWr7UQHXAlABM/xQAZIBUAGfA1ABTQBQAVsCUAFoBFABt/tQASMDUAExBVABgPxQAd8BUAHsA08BpwJPAbUETwEE/E8BYwFPAXADTwEeAE8BzPxPASsCTwE5BE8BiPtPAfQCTwFQ/E8BrwFPAb0DTgFrAE4BeAJOAYUETgHU+04BQQNOAZ38TgH8AU4BCQROAcUCTgEh/E4BgAFNAY0DTQE7AE0BSQJNAVYETQGl+00BEQNNAR4FTQFu/E0BzQFNAdoDTQGVAkwBogRMAfL7TAFeA0wBDABMAbr8TAEZAkwBJwRMAXb7TAHiAkwBPvxMAZ0BTAGrA0wBWQBLAWYCSwFzBEsBwvtLAS8DSwGL/EsB6gFLAfcDSwGzAksBD/xLAW4BSwF7A0oBKQBKAdf8SgE3AkoBRARKAZP7SgH/AkoBW/xKAbsBSgHIA0oBdgBKAYMCSgGQBEoB3/tJAUwDSQH6/0kBqPxJAQcCSQEUBEkB0AJJASz8SQGLAUkBmANJAUcASQFUAkgBYQRIAbD7SAEcA0gBefxIAdgBSAHlA0gBoAJIAa4ESAH9+0gBaQNIARcASAHF/EcBJAJHATIERwGB+0cB7QJHAUn8RwGoAUcBtgNHAWQARwFxAkcBfgRHAc37RwE6A0YBlvxGAfUBRgECBEYBvgJGARr8RgF5AUYBhgNGATQARgFCAkYBTwRGAZ77RQEKA0UBGAVFAWf8RQHGAUUB0wNFAYEARQGOAkUBnARFAev7RQFXA0UBBQBFAbP8RQESAkQBIAREAW/7RAHOAEQB2wJEATf8RAGWAUQBpANEAVIARAFfAkQBbAREAbv7RAEoA0QBhPxDAeMBQwHwA0MBrAJDAbkEQwEI/EMBZwFDAXQDQwEiAEMB0fxDATACQwE9BEMBjPtDAfgCQgFV/EIBtAFCAcEDQgFvAEIBfAJCAYkEQgHZ+0IBRQNCAfP/QgGh/EIBAAJCAQ4EQQHJAkEBJfxBAYQBQQGSA0EBQABBAU0CQQFaBEEBqftBARYDQQEjBUEBcvxBAdEBQQHeA0ABjABAAZoCQAGnBEAB9vtAAWIDQAEQAEABvvxAAR4CQAErBEABevtAAdkAQAHmAkABQvxAAaIBPwGvAz8BXQA/AWoCPwF3BD8Bxvs/ATMDPwGP/D8B7gE/AfsDPwG3Aj4BE/w+AXIBPgF/Az4BLgA+ATsCPgFIBD4Bl/s+AfYAPgEDAz4BYPw+Ab8BPgHMAz4BegA+AYcCPQGVBD0B5Ps9AVADPQH+/z0BrPw9AQsCPQEZBD0BxwA9AdQCPQEw/D0BjwE9AZ0DPQFLADwBWAI8AWUEPAG0+zwBIQM8AX38PAHcATwB6QM8AZcAPAGlAjwBsgQ8AQH8PAFgATsBbQM7ARsAOwHK/DsBKQI7ATYEOwHkADsB8QI7AU78OwGtATsBugM7AWgAOwF1AjsBgwQ7AdL7OgExAToBPgM6Aez/OgGa/DoB+QE6AQcEOgHCAjoBHvw6AX0BOgGLAzoBOQA6AUYCOQFTBDkBovs5AQEBOQEPAzkBHAU5AWv8OQHKATkB1wM5AYUAOQGTAjkBoAQ5Ae/7OQFbAzkBCQA5Abj8OAEXAjgBJAQ4AdIAOAHfAjgBPPw4AZsBOAGoAzgBVgA4AWMCOAFwBDgBwPs4ASwDNwGI/DcB5wE3AfUDNwGjADcBsAI3Ab0ENwEM/DcBawE3AXkDNwEnADcBNAI3AUEENwHvADYB/QI2AVn8NgG4ATYBxQM2AXMANgGBAjYBjgQ2Ad37NgE8ATYBSQM2Aff/NgGl/DYBBQI2ARIENQHNAjUBKfw1AYkBNQGWAzUBRAA1AVECNQFeBDUBrfs1AQ0BNQEaAzUBdvw1AdUBNAHiAzQBkQA0AZ4CNAGrBDQB+vs0AVkBNAFmAzQBFQA0AcP8NAEiAjQBLwQ0AX77NAHdADQB6gI0AUf8MwGmATMBswMzAWEAMwFuAjMBfAQzAcv7MwEqATMBNwMzAeX/MwGT/DMB8gEzAQAEMwGuADMBuwIyARf8MgF2ATIBhAMyATIAMgE/AjIBTAQyAZv7MgH6ADIBCAMyAWT8MgHDATIB0AMyAX4AMQGMAjEBmQQxAej7MQFHATEBVAMxAQIAMQGx/DEBEAIxAR0EMQHLADEB2AIxATX8MQGUATEBoQMxAU8AMAFcAjABagQwAbn7MAEYATABJQMwAdP/MAGB/DAB4AEwAe4DMAGcADABqQIwAbYEMAEF/DABZAEvAXIDLwEgAC8BzvwvAS0CLwE6BC8B6AAvAfYCLwFS/C8BsQEvAb4DLwFsAC8BegIvAYcELwHW+y8BNQEuAUIDLgHw/y4B/gEuAQsELgG5AC4BxgIuASP8LgGCAS4BjwMuAT0ALgFKAi4BVwQtAaf7LQEGAS0BEwMtAW/8LQHOAS0B3AMtAYoALQGXAi0BpAQtAfP7LQFSAS0BYAMtAQ4ALQG8/C0BGwIsASgELAHWACwB5AIsAUD8LAGfASwBrAMsAVoALAFoAiwBdQQsAcT7LAEjASwBMAMsAd7/KwH5AysBpwArAbQCKwHBBCsBEPwrAXABKwF9AysBKwArATgCKwFFBCsB9AArAQEDKgFd/CoBvAEqAckDKgF4ACoBhQIqAZIEKgHh+yoBQAEqAU0DKgH8/yoBCQIqARYEKgHEACkB0QIpAS78KQGNASkBmgMpAUgAKQFVAikBYwQpAbL7KQERASkBHgMpAcz/KQF6/CkB2QEpAecDKQGVACgBogIoAa8EKAH++ygBXQEoAWsDKAEZACgBx/woASYCKAEzBCgBgvsoAeEAKAHvAigBS/woAaoBJwG3AycBZQAnAXMCJwGABCcBz/snAS4BJwE7AycB6f8nAQQEJwGyACcBvwInARz8JwF7ASYBiAMmATYAJgFDAiYBUQQmAaD7JgH/ACYBDAMmAbr/JgHHASYB1QMmAYMAJgGQAiYBnQQlAez7JQFLASUBWQMlAQcAJQEUAiUBIQQlAc8AJQHdAiUBOfwlAZgBJQGlAyUBUwAlAWECJAFuBCQBvfskARwBJAEpAyQB1/8kAfIDJAGgACQBrQIkAboEJAEK/CQBaQEkAXYDJAEkACQB0vwjATECIwE+BCMBjvsjAe0AIwH6AiMBtQEjAcMDIwFxACMBfgIjAYsEIwHa+yMBOQEjAUcDIwH1/yIBAgIiAQ8EIgG9ACIBywIiASf8IgGGASIBkwMiAUEAIgFPAiIBXAQiAav7IgEKASIBFwMhAcX/IQHTASEB4AMhAY4AIQGbAiEBqAQhAff7IQFXASEBZAMhARIAIQEfAiEBLAQhAdsAIAHoAiABRPwgAaMBIAGwAyABXwAgAWwCIAF5BCAByPsgAScBIAE0AyAB4/8gAf0DHwGrAB8BuAIfARX8HwF0AR8BgQMfAS8AHwE8Ah8BSgQfAfgAHwEFAx8Bs/8fAcABHwHOAx4BfAAeAYkCHgGWBB4B5fseAUQBHgFSAx4BAAAeAQ0CHgEaBB4ByAAeAdYCHgEy/B4BkQEdAZ4DHQFMAB0BWgIdAWcEHQG2+x0BFQEdASIDHQHQ/x0B3gEdAesDHQGZAB0BpgIdAbQEHQED/BwBYgEcAW8DHAEdABwBy/wcASoCHAE4BBwB5gAcAfMCHAGuARwBvAMcAWoAHAF3AhsBhAQbAdP7GwEyARsBQAMbAe7/GwEIBBsBtgAbAcQCGwEg/BsBfwEbAYwDGwE6ABsBSAIaAVUEGgEDARoBEAMaAb7/GgHMARoB2QMaAYcAGgGUAhoBoQQaAfH7GgFQARoBXQMaAQsAGQEYAhkBJQQZAdQAGQHhAhkBnAEZAaoDGQFYABkBZQIZAXIEGQHB+xkBIAEZAS4DGQHc/xgB9gMYAaQAGAGyAhgBDvwYAW0BGAF6AxgBKAAYAdb8GAE2AhgBQwQYAZL7GAHxABgB/gIXAaz/FwG6ARcBxwMXAXUAFwGCAhcBjwQXAd77FwE+ARcBSwMXAfn/FwEGAhcBEwQXAcIAFgHPAhYBK/wWAYoBFgGXAxYBRgAWAVMCFgFgBBYBr/sWAQ4BFgEbAxYByv8WAdcBFgHkAxYBkgAVAZ8CFQGtBBUB/PsVAWgDFQEWABUBxPwVASMCFQExBBUB3wAVAewCFQGnARUBtQMUAWMAFAFwAhQBfQQUAcz7FAErARQBOQMUAef/FAEBBBQBrwAUAb0CFAEZ/BQBeAETAYUDEwEzABMBQQITAU4EEwH8ABMBCQMTAbf/EwHFARMB0gMTAYAAEwGNAhMBmwQTAer7EwFJARIBVgMSAQQAEgERAhIBHwQSAc0AEgHaAhIBlQESAaMDEgFRABIBXgISAWsEEgG6+xEBGQERAScDEQHV/xEB4gERAe8DEQGdABEBqwIRAQf8EQFmAREBcwMRASEAEQHQ/BEBLwIRATwEEAGL+xAB6gAQAfcCEAGzARABwAMQAW4AEAF7AhABiAQQAdj7EAE3ARABRAMQAfL/DwEMBA8BuwAPAcgCDwEk/A8BgwEPAZEDDwE/AA8BTAIPAVkEDwEHAQ8BFQMPAcP/DwHQAQ4B3QMOAYsADgGZAg4BpgQOAfX7DgFhAw4BDwAOAR0CDgEqBA4B2AAOAeUCDQGhAQ0BrgMNAVwADQFpAg0BdgQNAcX7DQElAQ0BMgMNAeD/DQHtAQ0B+gMNAakADQG2AgwBEvwMAXEBDAF+AwwBLQAMAdv8DAFHBAwBlvsMAfUADAECAwwBsf8MAb4BDAHLAwwBeQAMAYYCCwGUBAsB4/sLAUIBCwFPAwsB/f8LARgECwHGAAsB0wILAS/8CwGOAQsBnAMLAUoACwFXAgoBZAQKARIBCgEgAwoBzv8KAdsBCgHoAwoBlgAKAaQCCgGxBAoBAPwKAWwDCgEaAAkBNQQJAeMACQHwAgkBrAEJAbkDCQFnAAkBdAIJAYIECQHR+wkBMAEJAT0DCQHr/wgBBgQIAbQACAHBAggBHfwIAXwBCAGKAwgBOAAIAUUCCAFSBAgBofsIAQABCAEOAwcBvP8HAckBBwHWAwcBhAAHAZICBwGfBAcB7vsHAU0BBwFaAwcBCAAHASMEBwHRAAcB3gIGAZoBBgGnAwYBVQAGAWICBgFvBAYBv/sGAR4BBgErAwYB2f8GAeYBBgHzAwYBogAFAa8CBQEL/AUBeAMFASYABQHU/AUBMwIFAUAEBQHuAAUB/AIFAar/BQG3AQUBxAMFAXIABAGAAgQBjQQEAdz7BAE7AQQBSAMEAfb/BAERBAQBvwAEAcwCBAEo/AQBiAEEAZUDBAFDAAMBUAIDAV0EAwEMAQMBGQMDAcf/AwHUAQMB4QMDAZAAAwGdAgMBqgQDAfn7AwFlAwIBFAACAS4EAgHcAAIB6QICAZj/AgGlAQIBsgMCAWAAAgFtAgIBewQCAcr7AgEpAQIBNgMBAeT/AQHxAQEB/wMBAa0AAQG6AgEBFvwBAXUBAQGDAwEBMQABAUsEAQH5AAABBwMAAbX/AAHCAQABzwMAAX0AAAGLAgABmAQAAef7AAFGAQABUwMAAQEAAAEcBAABygD/ANcC/wCTAf8AoAP/AE4A/wBbAv8AaQT/ABcB/wAkA/8A0v//AN8B/wDtA/8AmwD+AKgC/gAE/P4AcQP+AB8A/gAsAv4AOQT+AOcA/gD1Av4Ao//+ALAB/gC9A/0AawD9AHkC/QCGBP0A1fv9ADQB/QBBA/0A7//9AP0B/QAKBP0AuAD9AMUC/QAi/P0AgQH9AI4D/AA8APwAVgT8AKb7/AAFAfwAEgP8AMD//ADNAfwA2gP8AIkA/ACjBPwA8vv8AFEB+wBfA/sADQD7ACcE+wDVAPsA4wL7AJH/+wCeAfsAqwP7AFkA+wB0BPsAIgH6AC8D+gDd//oA6wH6APgD+gCmAPoAswL6AMAE+gAP/PoAfAP6ACoA+gBEBPoA8wD5AAAD+QCu//kAuwH5AMgD+QB3APkAkQT5AOD7+QA/AfkATAP5APv/+QAVBPkAwwD4ANAC+AAt/PgAjAH4AJkD+ABHAPgA9fz4AGIE+AAQAfgAHQP4AMv/+ADYAfgA5gP3AJQA9wChAvcA/fv3AFwB9wBqA/cAGAD3ACUC9wAyBPcA4AD3AO4C9wCc//cAqQH3ALYD9gBkAPYAfwT2AM779gAtAfYAOgP2AOj/9gD2AfYAAwT2ALEA9gC+AvYAG/z2AHoB9gCHA/UANQD1AFAE9QD+APUACwP1ALn/9QDGAfUA1AP1AIIA9QCcBPUA6/v1AEoB9ABYA/QABgD0ACAE9ADOAPQA3AL0AIr/9ACXAfQApAP0AFIA9ABtBPQAGwHzACgD8wDW//MA5AHzAPED8wCfAPMArALzALkE8wAJ/PMAdQPzACMA8wAwAvMAPQTzAOwA8gD5AvIAp//yALQB8gDBA/IAcADyAIoE8gDZ+/IAOAHyAEYD8gD0//IAAQLyAA4E8gC8APEAygLxACb88QCFAfEAkgPxAEAA8QBbBPEAqvvxAAkB8QAWA/EAxP/xANIB8QDfA/EAjQDwAPb78ABWAfAAYwPwABEA8AAeAvAAKwTwANoA8ADnAvAAlf/wAKIB8ACvA+8AXgDvAHgE7wAmAe8AMwPvAOL/7wDvAe8A/APvAKoA7wC3Au8AFPzvAIAD7gAuAO4AOwLuAEkE7gD3AO4ABAPuALL/7gC/Ae4AzQPuAHsA7gCVBO4A5PvuAEMB7gBRA+0A///tAAwC7QAZBO0AxwDtANUC7QCQAe0AnQPtAEsA7QBmBO0AtfvtABQB7QAhA+wAz//sAN0B7ADqA+wAmADsALME7AAC/OwAYQHsAG4D7AAcAOwAKQLsADcE7ADlAOwA8gLrAKD/6wCtAesAuwPrAGkA6wCDBOsAMQHrAD8D6wDt/+sA+gHrAAcE6wC1AOoAwwLqAB/86gCLA+oAOQDqAEcC6gBUBOoAAgHqAA8D6gC9/+oAywHqANgD6gCGAOkA8PvpAE8B6QBcA+kACgDpABcC6QAkBOkA0wDpAOAC6QCO/+kAmwHpAKkD6QBXAOgAcQToAB8B6AAtA+gA2//oAOgB6AD1A+gAowDoAA386AB5A+gAJwDnADUC5wBCBOcA8ADnAP0C5wCr/+cAuQHnAMYD5wB0AOcA3fvnAD0B5wBKA+cA+P/mAAUC5gASBOYAwQDmAM4C5gAq/OYAiQHmAJYD5gBFAOYAXwTmAA0B5gAaA+YAyf/lANYB5QDjA+UAkQDlAPv75QBaAeUAZwPlABUA5QDD/OUAIgLlADAE5QDeAOUA6wLlAJn/5ACmAeQAtAPkAGIA5AB8BOQAKgHkADgD5ADm/+QA8wHkAAAE5ACuAOQAvALjABj84wCEA+MAMgDjAOH84wBAAuMATQTjAPsA4wAIA+MAtv/jAMQB4wDRA+MAfwDiAOn74gBIAeIAVQPiAAMA4gAQAuIAHgTiAMwA4gDZAuIAh//iAJQB4gCiA+IAUADhAGoE4QAYAeEAJgPhANT/4QDhAeEA7gPhAJwA4QC3BOEABvzhAGUB4QByA+EAIADhAM/84QAuAuAAOwTgAOkA4AD2AuAApP/gALIB4AC/A+AAbQDgADYB4ABDA+AA8f/gAP4B3wALBN8AugDfAMcC3wAj/N8APgDfAOz83wBLAt8AWATfAAYB3wAUA98Awv/fAM8B3gDcA94AigDeAPT73gBTAd4AYAPeAA4A3gC8/N4AHALeACkE3gDXAN4A5ALeAJL/3gCgAd0ArQPdAFsA3QAkAd0AMQPdAN//3QDsAd0A+QPdAKgA3QC1At0AEfzdAHAB3AB9A9wALADcADkC3ABGBNwA9ADcAAED3ACw/9wAvQHcAMoD3AB4ANwA4vvcAEEB2wBOA9sA/P/bAAkC2wAXBNsAxQDbANIC2wCA/9sALvzbAI0B2wCbA9sASQDbAPf82wBjBNsAEQHaAB8D2gDN/9oA2gHaAOcD2gCVANoA//vaAF4B2gBrA9oAGQDaACcC2gA0BNoA4gDZAO8C2QCd/9kAqwHZALgD2QBmANkALwHZADwD2QDq/9kA9wHZAAUE2QCzANgAwALYABz82AA3ANgARALYAFEE2AD/ANgADQPYALv/2ADIAdgA1QPYAIMA1wDt+9cATAHXAFkD1wAHANcAFQLXACIE1wDQANcA3QLXAIv/1wCZAdcApgPXAFQA1gAdAdYAKgPWANj/1gDlAdYA8gPWAKEA1gAK/NYAaQHWACUA1QAyAtUA7QDVAPsC1QCp/9UAtgHVAMMD1QBxANUAOgHVAEcD1QD1/9QAAwLUABAE1AC+ANQAywLUAHn/1AAn/NQAQgDUAPD81AALAdQAGAPUAMb/0wDTAdMA4APTAI8A0wD4+9MAVwHTAGQD0wATANMAIALTAC0E0wDbANMA6ALTAJf/0gCkAdIAsQPSAF8A0gAoAdIANQPSAOP/0gCR/NIA8AHSAP4D0gCsANIAZ//SABX80QAwANEAPQLRAEoE0QD4ANEABgPRALT/0QDBAdEAzgPRAHwA0QDm+9EARQHQAFID0AAAANAADgLQABsE0ADJANAAhP/QADP80ACSAdAAnwPQAE0A0AD7/NAAFgHPACMDzwDR/88Af/zPAN4BzwDsA88AmgDPAAP8zwBiAc8AHgDPACsCzwDmAM4A9ALOAKL/zgCvAc4AvAPOAGoAzgAzAc4AQAPOAO7/zgD8Ac4ACQTOALcAzQBy/80AIfzNADsAzQBIAs0ABAHNABEDzQC//80AzAHNANkDzQCIAMwA8fvMAFABzABeA8wADADMABkCzAAmBMwA1ADMAOICzACQ/8wAnQHMAKoDzABYAMsABv3LACEBywAuA8sA3P/LAIr8ywDqAcsA9wPLAKUAywBg/8sADvzLAG4BywApAMoANgLKAPIAygD/AsoArf/KALoBygDHA8oAdgDKAD4BygBLA8oA+v/JAAcCyQAUBMkAwgDJAH7/yQAs/MkARgDJAA8ByQAcA8kAyv/JAHj8yQDXAcgA5QPIAJMAyAD8+8gAWwHIABcAyAAkAsgA3wDIAO0CyACb/8gAqAHHALUDxwBjAMcAEv3HACwBxwA5A8cA5//HAPUBxwACBMcAsADHAGv/xwAa/MYANADGAE8ExgD9AMYACgPGALj/xgDFAcYA0wPGAIEAxgAv/cYA6vvGAEkBxQBXA8UABQDFABICxQAfBMUAzQDFANsCxQCJ/8UAN/zFAFEAxQAaAcQAJwPEANX/xACE/MQA4wHEAPADxACeAMQACPzEAGcBxAAiAMQALwLEAOsAwwD4AsMApv/DALMBwwDAA8MAbwDDADcBwwBFA8MA8//DAAACwwANBMMAuwDCAHf/wgAl/MIAPwDCAAgBwgAVA8IAw//CANEBwgDeA8IAjADCADr9wQD1+8EAVQHBABAAwQAdAsEA2QDBAOYCwQCU/8EAoQHBAK4DwQBdAMAAJQHAADIDwADh/8AAj/zAAO4BwAD7A8AAqQDAAGX/wAAT/MAAcgHAAC0AwAA6Ar8ASAS/APYAvwADA78Asf+/AL4BvwDMA78AegC/AEIBvwD+/78ACwK+ABgEvgDGAL4Agv++ADD8vgBKAL4AEwG+ACADvgDO/74Affy+ANwBvgDpA70AlwC9AEX9vQAB/L0AYAG9ABsAvQAoAr0A5AC9APECvQCf/70ArAG9ALoDvABoALwAMAG8AD4DvADs/7wA+QG8AAYEvAC0ALwAcP+8AB78uwA4ALsAAQG7AA4DuwC8/7sAa/y7AMoBuwDXA7sAhQC7ADP9uwBOAbsACQC6ABYCugAjBLoA0gC6AN8CugCN/7oAO/y6AFYAugAeAboALAO6ANr/uQCI/LkA5wG5APQDuQCiALkAUP25AAz8uQBrAbkAJgC5ADQCuQBBBLkA7wC5APwCuQCq/7gAuAG4AMUDuABzALgAIf24ADwBuAD3/7gABAK4ABEEuADAALgAbv24AHv/uAAp/LcARAC3APL8twAMAbcAGQO3AMj/twB2/LcA1QG3AOIDtwCQALcAPv23APr7twBZAbYAFAC2ACECtgDdALYA6gK2AJj/tgBG/LYApQG2ALMDtgBhALYAKQG1ADcDtQDl/7UA8gG1AP8DtQCtALUAaf+1ABf8tQB2AbUAMQC1APoAtAAHA7QAtf+0AGT8tADDAbQA0AO0AH4AtABHAbQAAgC0AA8CtAAdBLQAywCzAIb/swA0/LMATwCzAP38swAXAbMAJQOzANP/swCB/LMA4AGzAO0DswCbALIAtgSyAGQBsgAfALIA6ACyAPUCsgCj/7IAUvyyALEBsgC+A7IAbACxADUBsQDw/7EA/QGxAAoEsQC5ALEAdP+xACL8sQCBAbEAPQCwAAUBsAATA7AAwf+wAG/8sADOAbAA2wOwAIkAsABSAbAADQCwABsCsAAoBK8A1gCvAOMCrwCR/68AP/yvAFoArwAjAa8AMAOvAN7/rwCM/K8A6wGvAPgDrgCnAK4AYv+uAMEErgAQ/K4AbwGuACsArgDzAK4AAAOuAK//rgBd/K4AvAGuAMkDrgB3AK0AQAGtAPv/rQAIAq0AFgStAMQArQB//60ALfytAEgArAAQAawAHgOsAMz/rAB6/KwA2QGsAOYDrACUAKwAXQGsABgAqwAmAqsA4QCrAO4CqwCc/6sAS/yrAKoBqwC3A6sAZQCrAC4BqwDp/6sA9gGqAAQEqgCyAKoAbf+qABv8qgB6AaoANgCqAP4AqgAMA6oAuv+qAGj8qgDHAakA1AOpAIIAqQBLAakABgCpABQCqQAhBKkAzwCpAIr/qQA5/KgAUwCoABwBqAApA6gA1/+oAIX8qADkAagA8QOoAKAAqAC6BKgAaAGnACQApwDsAKcA+gKnAKj/pwBW/KcAtQGnAMIDpwBwAKcAOQGmAPT/pgACAqYADwSmAL0ApgB4/6YAJvymAIYBpgBBAKYACgGmABcDpgDF/6UAc/ylANIBpQDfA6UAjgClAFYBpQASAKUALASlANoApQDnAqUAlv+kAET8pACwA6QAXgCkACcBpADi/6QA7wGkAP0DpACrAKQAZv+kAMUEpABzAaMALwCjAPcAowAFA6MAs/+jAGH8owDAAaMAewCjAEQBogD//6IAGgSiAMgAogCD/6IAMvyiAEwAogAVAaEAIgOhAND/oQB+/KEA3QGhAOsDoQCZAKEAswShAGEBoQAdAKEANwShAOUAoQDzAqAAof+gAK4BoAC7A6AAaQCgADIBoADt/6AA+wGgAAgEoAC2AJ8Acf+fAH8BnwA6AJ8AAwGfABADnwC+/58AbPyfAMsBnwDYA58AhwCeAE8BngALAJ4AJQSeANMAngCP/54APfyeAFcAnQAgAZ0A2/+dAIn8nQDpAZ0A9gOdAKQAnQBf/50AvgSdAG0BnQAoAJ0A8QCcAP4CnACs/5wAuQGcAHUAnAA9AZwA+f+cAKf8nAAGApwAEwScAMEAmwB9/5sAigGbAEUAmwAOAZsAGwObAMn/mwB3/JsA1gGbAOQDmwCSAJoAWgGaABYAmgAwBJoA3gCaAOwCmgCa/5oAYgCZACsBmQDm/5kAlfyZAPQBmQABBJkArwCZAGr/mQB4AZkAMwCYAPwAmAAJA5gAt/+YAGX8mADEAZgA0gOYAIAAmABIAZgABACYALL8mAAeBJcAzACXAIj/lwBQAJcAGQGXANT/lwCD/JcA4gGXAO8DlwCdAJYAWP+WALcElgBmAZYAIQCWADsElgDqAJYA9wKWAKX/lgCyAZYAbgCVADYBlQDy/5UAoPyVAAwElQC6AJUAdv+VAIMBlQA+AJQABwGUABQDlADC/5QAcPyUANABlADdA5QAiwCUAFQBlAAPAJQAvfyTACkEkwDYAJMAk/+TAFwAkwAkAZMA4P+TAI78kwDtAZMA+gOSAKgAkgBk/5IAcQGSACwAkgD1AJIAAgOSALD/kgC9AZEAeQCRAEEBkQD9/5EAq/yRABcEkQDFAJEAgf+RAI4BkQBJAJAAEgGQAB8DkADN/5AAfPyQANsBkADoA5AAlgCQAF8BkAAaAI8ANQSPAOMAjwDwAo8Anv+PAGcAjwAvAY8A6/+PAJn8jgAFBI4AswCOAG//jgB8AY4ANwCOAAABjgANA44Au/+OAMkBjQDWA40AhACNAE0BjQAIAI0AtvyNACIEjQDRAI0AjP+NAJkBjABVAIwAHQGMANn/jACH/IwA5gGMAPMDjAChAIwAXf+MALwEjABqAYwAJQCLAEAEiwDuAIsA+wKLAKn/iwC3AYsAcgCLADsBiwD2/4sApPyKABAEigC/AIoAev+KAIcBigBDAIoACwGKABgDigDH/4oA1AGJAOEDiQCPAIkAWAGJABMAiQAuBIkA3ACJAJf/iABgAIgAKAGIAOT/iACS/IgA/gOIAKwAiABo/4gAxwSIAHUBhwAwAIcA+QCHAAYDhwC0/4cAwgGHAH0AhwBGAYcAAQCGAK/8hgAcBIYAygCGAIX/hgCSAYYATgCGABYBhgDS/4UAmgCFALUEhQBjAYUAHgCFADkEhQDnAIUA9AKFAKL/hABrAIQANAGEAO//hACd/IQACQSEALgAhABz/4QA0gSEAIABgwA8AIMABAGDABEDgwDA/4MA2gODAIgAgwBRAYIADACCALr8ggAnBIIA1QCCAJD/ggCeAYIAWQCCACIBggDd/4EA9wOBAKYAgQBh/4EAbgGBACoAgQBEBIEA8gCBAP8CgQCu/4EAuwGAAHYAgAA/AYAA+v+AAKj8gAAVBIAAwwCAAH7/gACLAX8ARwB/AA8BfwAdA38Ay/9/AOUDfwCTAH8AXAF+ABcAfgAyBH4A4AB+AJv/fgCpAX4AZAB+AC0BfgDo/30AAwR9ALEAfQBs/30AeQF9ADUAfQD9AH0ACwN9ALn/fACBAHwASgF8AAUAfAC0/HwAIAR8AM4AfACJ/3wAlwF7AFIAewAbAXsA1v97AJ8AewBa/3sAZwF6ACMAegA9BHoA6wB6APgCegCn/3oAbwB6ADgBeQDz/3kAofx5AA4EeQC8AHkAd/95AIUBeQBAAHkACQF5ABYDeQDE/3gA3gN4AI0AeABVAXgAEQB4ACsEeADZAHgAlf94AKIBdwBdAHcAJgF3AOH/dwCqAHcAZf93AHIBdgAuAHYA9gB2AAQDdgCy/3YAegB2AEMBdQD+/3UArfx1ABkEdQDHAHUAgv91AOIEdQCQAXUASwB1ABQBdQDP/3QAmAB0AEb9dABgAXQAHAB0ADYEdADkAHQAoP9zAK0BcwBoAHMAMQFzAOz/cwD6AXMABwRzALUAcwBw/3MAfgFyADkAcgACAXIADwNyAL3/cgCGAHIATgFxAAoAcQC4/HEAJARxANIAcQCO/3EAmwFxAFYAcQAfAXEA2v9wAOgBcACjAHAAUf1wAGwBcAAnAHAA8ABwAP0CcACr/28AdABvACL9bwA8AW8A+P9vABIEbwDAAG8AfP9vAIkBbgBEAG4ADQFuABoDbgDI/24A4wNuAJEAbgA//W4AqwRuAFkBbQAVAG0ALwRtAN0AbQCZ/20ApgFtAGEAbQAqAW0A5f9sAPMBbACuAGwAyQRsAHcBbAAyAGwA+wBsAAgDbAC2/2sAfwBrAC39awBHAWsAAwBrALH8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",ma:"XwHf/1wBzf9aAev/WAHY/1UBxv9TAeT/UAHS/04B7/9NAb//SwHd/0oBrf9IAcv/RgHo/0UBuf9EAdb/QgGm/0EBxP8/AeH/PgGy/zwBz/87AaD/OQG9/zcB2v82Aav/NQHI/zIBtv8vAaT/LQHB/yoBr/8oAZ3/IwGo/yABlv8cAaH/GQGP/xUBmv8SAYj/EAGl/w4Bk/8LAYH/CQGe/wYBjP8EAXr//wCF//0Ac//4AH//9gBs//EAeP/vAGb/7QCD/+oAcf/oAF//5gB8/+QAav/fAHX/3QBj/9gAbv/WAFz/"};var yo={lat:34.02,lon:-6.84},Ia=Math.PI/180;function Da(r,t,e=1){let n=r*Ia,i=t*Ia;return new z(Math.cos(n)*Math.cos(i)*e,Math.sin(n)*e,-Math.cos(n)*Math.sin(i)*e)}function Sg(r){let t=atob(r),e=new ArrayBuffer(t.length),n=new Uint8Array(e);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new Int16Array(e)}var V1=r=>Math.atan2(Math.sin(r),Math.cos(r));function bg(r,{lowPower:t=!1}={}){let e=new Pi,n=new je(32,1,.1,100);n.position.set(0,0,3.4);let i=new dn,s=new dn;i.add(s),e.add(i);let o={value:0},a={value:0},l={value:r.getPixelRatio()},c=new pe(new Ri(1,96,64),new he({uniforms:{uAlpha:o},transparent:!0,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){
        float f = 1.0 - max(dot(vN, vV), 0.0);
        float light = clamp(dot(vN, normalize(vec3(-0.6, 0.5, 0.8))) * 0.5 + 0.5, 0.0, 1.0);
        vec3 c = mix(vec3(0.016, 0.03, 0.07), vec3(0.05, 0.1, 0.2), light);
        c += vec3(0.42, 0.6, 1.0) * pow(f, 3.2) * 0.55 + vec3(0.7, 0.82, 1.0) * pow(f, 6.0) * 0.35;
        gl_FragColor = vec4(c, uAlpha);
      }`}));s.add(c);let u=new pe(new Ri(1.18,64,32),new he({uniforms:{uAlpha:o},transparent:!0,side:an,blending:Jn,depthWrite:!1,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){ float i = pow(max(0.0, 0.62 + dot(vN, vV)), 3.0); gl_FragColor = vec4(mix(vec3(0.35,0.55,1.0), vec3(0.75,0.85,1.0), 0.3) * i * 1.4, i * uAlpha); }`}));i.add(u);{let T=Sg(Fd.land),I=Sg(Fd.ma),O=T.length/2+I.length/2,U=new Float32Array(O*3),H=new Float32Array(O),G=0,rt=(at,Rt)=>{for(let Lt=0;Lt<at.length;Lt+=2){let Z=Da(at[Lt]/10,at[Lt+1]/10,1.004);U.set([Z.x,Z.y,Z.z],G*3),H[G++]=Rt}};rt(T,0),rt(I,1);let L=new Oe;L.setAttribute("position",new be(U,3)),L.setAttribute("kind",new be(H,1)),s.add(new Cr(L,new he({uniforms:{uAlpha:o,uPR:l,uTime:a},transparent:!0,depthWrite:!1,vertexShader:`attribute float kind; uniform float uPR, uTime; varying float vK; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 2.2, 0.0, 1.0); vK = kind;
          gl_PointSize = (kind > 0.5 ? 3.6 + sin(uTime * 2.0) * 0.4 : 2.1) * uPR * (3.4 / -mv.z); }`,fragmentShader:`uniform float uAlpha; varying float vK; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float a = 1.0 - smoothstep(0.3, 0.5, d);
          vec3 c = vK > 0.5 ? vec3(1.0, 0.3, 0.38) : vec3(0.8, 0.86, 0.96);
          gl_FragColor = vec4(c, a * uAlpha * vF * (vK > 0.5 ? 1.0 : 0.55)); }`})))}let h=T=>new he({uniforms:{uAlpha:o,uTime:a,uActive:{value:0},uPhase:{value:Math.random()},uColor:{value:new qt(T)}},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uAlpha, uTime, uActive, uPhase; uniform vec3 uColor; varying float vT;
      void main(){ float head = fract(uTime * (0.22 + uActive * 0.18) + uPhase);
        float d = head - vT; float tail = d >= 0.0 ? exp(-d * 9.0) : 0.0;
        float a = 0.12 + uActive * 0.35 + tail * (0.9 + uActive);
        gl_FragColor = vec4(uColor * (1.0 + uActive * 0.4), a * uAlpha * smoothstep(0.0, 0.04, vT)); }`}),d=new dn;s.add(d);let f=[],A=[];function g(T){f=T,d.clear(),A=[];let I=Da(yo.lat,yo.lon,1);T.forEach(rt=>{let L=Da(rt.lat,rt.lon,1),at=I.angleTo(L);if(at>.02){let Lt=new Float32Array(240),Z=new Float32Array(80);for(let K=0;K<80;K++){let ut=K/79,gt=new z().copy(I).lerp(L,ut).normalize(),vt=Math.sin(at),st=Math.sin((1-ut)*at)/vt,Y=Math.sin(ut*at)/vt;gt.copy(I).multiplyScalar(st).add(L.clone().multiplyScalar(Y)),gt.multiplyScalar(1.006+Math.sin(Math.PI*ut)*(.04+at*.085)),Lt.set([gt.x,gt.y,gt.z],K*3),Z[K]=ut}let J=new Oe;J.setAttribute("position",new be(Lt,3)),J.setAttribute("t",new be(Z,1));let ct=new mo(J,h(rt.ma?"#ff5a6a":"#cfe0ff"));ct.userData.id=rt.id,d.add(ct),A.push(ct)}});let O=T.concat([{id:"rabat",lat:yo.lat,lon:yo.lon,home:!0}]),U=new Float32Array(O.length*3),H=new Float32Array(O.length);O.forEach((rt,L)=>{let at=Da(rt.lat,rt.lon,1.012);U.set([at.x,at.y,at.z],L*3),H[L]=rt.home?1:0});let G=new Oe;G.setAttribute("position",new be(U,3)),G.setAttribute("home",new be(H,1)),d.add(new Cr(G,new he({uniforms:{uAlpha:o,uPR:l,uTime:a},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`attribute float home; uniform float uPR, uTime; varying float vH; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; vH = home;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 3.0, 0.0, 1.0);
          gl_PointSize = (home > 0.5 ? 26.0 : 16.0) * uPR * (3.4 / -mv.z); }`,fragmentShader:`uniform float uAlpha, uTime; varying float vH; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float core = 1.0 - smoothstep(0.12, 0.26, d);
          float ring = fract(uTime * 0.6 + vH * 0.5); float r = (1.0 - smoothstep(0.0, 0.08, abs(d - ring))) * (1.0 - ring);
          vec3 c = vH > 0.5 ? vec3(1.0, 0.26, 0.34) : vec3(0.85, 0.92, 1.0);
          gl_FragColor = vec4(c, (core + r * 0.9) * uAlpha * vF); }`})))}let p={x:.35,y:-Math.PI/2+6.84*Ia,vx:0,vy:0},m=null,M=!1,_=null,x=!1;s.rotation.order="XYZ";function B(T,I){m={x:T*Ia*.85,y:-Math.PI/2-I*Ia}}function E(T){let I=0,O=0;T.addEventListener("pointerdown",H=>{H.target.closest("button, a, input")||(M=!0,m=null,I=H.clientX,O=H.clientY,T.setPointerCapture(H.pointerId),T.classList.add("grabbing"))}),T.addEventListener("pointermove",H=>{if(!M)return;let G=H.clientX-I,rt=H.clientY-O;I=H.clientX,O=H.clientY,p.vy=G*.005,p.vx=rt*.004,p.y+=p.vy,p.x=Math.max(-.9,Math.min(.9,p.x+p.vx))});let U=()=>{M=!1,T.classList.remove("grabbing")};T.addEventListener("pointerup",U),T.addEventListener("pointercancel",U)}let w=new z,R=new z;function N(T,I){w.copy(Da(T,I,1.02)).applyMatrix4(s.matrixWorld);let O=w.clone().sub(i.position).normalize();R.copy(n.position).sub(w).normalize();let U=O.dot(R);return w.project(n),{x:(w.x*.5+.5)*v,y:(-w.y*.5+.5)*y,facing:U}}let v=1,y=1,D=3.4;return{setDestinations:g,focusOn:B,attach:E,project:N,setActive(T){_=T,A.forEach(I=>{I.material.uniforms.uActive.value=I.userData.id===T?1:0})},resize(T,I){v=T,y=I,x=T<900,n.aspect=T/I,n.fov=x?44:32,n.updateProjectionMatrix(),l.value=r.getPixelRatio()},render(T,I,O,U,H,G,rt=0){o.value=x&&G>.5?O*(1-G*.55):O,a.value=I,G>.5&&!M&&B(yo.lat,yo.lon),m?(p.y+=V1(m.y-p.y)*(1-Math.exp(-T*2.6)),p.x+=(m.x-p.x)*(1-Math.exp(-T*2.6))):M||(p.y+=T*.045+p.vy,p.vy*=.94,p.vx*=.9),s.rotation.set(p.x,p.y,0),i.position.x=x?0:U,i.position.y=x&&G>.5?-1.9:rt,D+=((x?H+.9:H)-D)*(1-Math.exp(-T*3)),n.position.z=D,u.scale.setScalar(1),r.render(e,n)},get activeId(){return _}}}var Hc=.36;function Cg(r,t){if(r>=900){let i=Math.max(165,Math.min(t*.27,290)),s=i/1.45;return{cx:r*.765,cy:t*.52,hw:s,hh:i,r:s*.82,bez:s*Hc}}let e=Math.max(92,Math.min(t*.12,140)),n=e/1.45;return{cx:r*.5,cy:Math.max(t*.22,e+n*Hc+78),hw:n,hh:e,r:n*.82,bez:n*Hc}}var W1=(r,t,e,n,i)=>{let s=Math.abs(r)-e+i,o=Math.abs(t)-n+i;return Math.hypot(Math.max(s,0),Math.max(o,0))+Math.min(Math.max(s,o),0)-i};function X1(r,t,e){let n=[[0,0],[t,0],[0,e],[t,e]].map(([o,a])=>[o-r.cx,a-r.cy]),i=1,s=200;for(let o=0;o<40;o++){let a=(i+s)/2;n.every(([c,u])=>W1(c/a,u/a,r.hw,r.hh,r.r)<-6/a)?s=a:i=a}return s*1.06}function Tg(r){let t={uRes:{value:new xt(1,1)},uC:{value:new xt},uB:{value:new xt(100,140)},uR:{value:80},uS:{value:1},uPar:{value:new xt},uShade:{value:1},uFade:{value:1},uDpr:{value:1},uSky:{value:new qt(.85,.9,1)}},e=new he({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform vec2 uRes, uC, uB, uPar; uniform float uR, uS, uShade, uFade, uDpr; uniform vec3 uSky;
      float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
      vec4 over(vec4 a, vec3 c, float al){ return vec4(c * al + a.rgb * (1.0 - al), al + a.a * (1.0 - al)); }  // premultiplied
      void main(){
        vec2 p = (gl_FragCoord.xy - uC - uPar) / uS;     // window space, device px at rest
        float aa = 1.1 / uS;
        float bez = uB.x * ${Hc.toFixed(2)};
        float dP = sdRB(p, uB, uR);                     // glass pane
        float dO = dP - bez;                            // outer edge of the well
        vec2 e = vec2(0.75, 0.0);
        vec2 g = normalize(vec2(sdRB(p + e.xy, uB, uR) - sdRB(p - e.xy, uB, uR), sdRB(p + e.yx, uB, uR) - sdRB(p - e.yx, uB, uR)) + 1e-6);
        float open = 1.0 - uShade;
        float day = 0.3 + 0.7 * open;                   // daylight coming in, less when the shade is down

        // ---- sidewall: soft white panel, curving away at the top, lit by the window
        float vy = p.y / (uB.y * 4.2);
        vec3 wall = vec3(0.925, 0.933, 0.947) * (1.0 - 0.075 * pow(abs(vy - 0.12), 1.6)) - 0.035 * smoothstep(0.55, 1.6, vy);
        float far = max(dO, 0.0);
        wall += uSky * exp(-far / (uB.x * 1.7)) * 0.075 * day;
        wall *= 1.0 - 0.13 * exp(-far / (bez * 0.2));                       // contact shadow round the trim
        wall += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.012;                // fine moulded texture

        // ---- the well: a smooth funnel from the trim down to the pane
        float t = clamp(1.0 - dP / bez, 0.0, 1.0);
        vec3 N = normalize(vec3(-g * 0.9, 1.0));
        float dif = clamp(dot(N, normalize(vec3(-0.2, 0.78, 0.6))), 0.0, 1.0);
        vec3 well = vec3(0.885, 0.895, 0.915) * (0.7 + 0.34 * dif);
        well += uSky * pow(t, 2.4) * 0.22 * day;
        float trim = 1.0 - smoothstep(0.0, 0.11, t);
        well = mix(well, vec3(0.958, 0.962, 0.972) * (0.86 + 0.18 * dif), trim * 0.75);
        well *= 1.0 - 0.06 * smoothstep(0.1, 0.0, abs(t - 0.115) * 9.0);   // crisp line where trim meets well
        well *= 1.0 - 0.5 * smoothstep(0.88, 1.0, t);                       // rubber gasket at the pane

        vec3 solid = mix(well, wall, smoothstep(-aa, aa, dO));

        // ---- the pane: see-through, with the details that make it a real window
        vec4 pane = vec4(0.0);
        float inside = -dP;
        pane = over(pane, vec3(0.02, 0.04, 0.09), exp(-max(inside, 0.0) / (uB.x * 0.09)) * 0.5);        // thick acrylic edge
        float fm = exp(-max(inside, 0.0) / (uB.x * 0.09)) * smoothstep(0.0, -0.8, p.y / uB.y);
        float cr = vnoise(p / (uDpr * 1.6)) * 0.5 + vnoise(p / (uDpr * 5.0)) * 0.6;
        pane = over(pane, vec3(0.93, 0.96, 1.0), fm * smoothstep(0.7, 0.95, cr) * 0.32);                 // frost
        float band = (p.x * 0.6 + p.y) / uB.y;
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, 0.22, abs(band - 0.42))) * 0.055);          // reflection on the acrylic
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, 0.06, abs(band + 0.05))) * 0.035);
        float hole = length(p - vec2(0.0, -uB.y * 0.76)) - 2.1 * uDpr;                                // breather hole
        pane = over(pane, vec3(0.05, 0.07, 0.12), (1.0 - smoothstep(-aa, aa, hole)) * 0.75);
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, aa * 1.4, abs(hole - 0.9 * uDpr))) * 0.25);

        // ---- the shade, sliding down from the top
        float edgeY = mix(uB.y + 4.0 * uDpr, -uB.y - 1.0, uShade);
        float by = p.y - edgeY;
        pane = over(pane, vec3(0.0, 0.02, 0.06), smoothstep(-10.0 * uDpr, 0.0, by) * step(by, 0.0) * 0.28 * step(0.001, uShade + 0.02));
        if (by > 0.0) {
          float lipH = 12.0 * uDpr;
          vec3 bl = vec3(0.935, 0.94, 0.948) * (0.9 + 0.1 * smoothstep(0.0, uB.y * 1.6, by));
          bl += uSky * 0.05 * open;
          float lip = 1.0 - smoothstep(lipH - aa, lipH + aa, by);
          bl = mix(bl, vec3(0.87, 0.878, 0.892), lip);
          bl += 0.05 * (1.0 - smoothstep(0.0, 1.6 * uDpr, abs(by - lipH)));
          float grip = sdRB(vec2(p.x, by - lipH * 0.5), vec2(uB.x * 0.3, lipH * 0.16), lipH * 0.16);
          bl *= 1.0 - 0.2 * (1.0 - smoothstep(-aa, aa, grip));
          bl *= 1.0 - 0.05 * smoothstep(0.0, aa, by) * (1.0 - smoothstep(0.0, 3.0 * uDpr, by));
          pane = over(pane, bl, smoothstep(0.0, aa, by));
        }

        float k = smoothstep(-aa, aa, dP);               // 0 inside the pane, 1 on the well and wall
        vec3 col = mix(pane.rgb / max(pane.a, 1e-4), solid, k);
        float a = mix(pane.a, 1.0, k);
        gl_FragColor = vec4(col, a * uFade);
      }`}),n=new pe(new jn(2,2),e);n.frustumCulled=!1;let i=new Pi;i.add(n);let s=new po,o=Cg(1,1),a=2,l=1,c=1,u=new qt;return{get rect(){return o},resize(h,d){l=h,c=d,o=Cg(l,c),a=X1(o,l,c);let f=r.getPixelRatio();t.uRes.value.set(l*f,c*f),t.uDpr.value=f,t.uB.value.set(o.hw*f,o.hh*f),t.uR.value=o.r*f,t.uC.value.set(o.cx*f,(c-o.cy)*f)},render(h,d,f,A){if(h>=.999)return;let g=r.getPixelRatio(),p=h*h*(3-2*h);t.uS.value=Math.exp(Math.log(a)*Math.pow(p,1.35)),t.uFade.value=1-Math.max(0,Math.min(1,(h-.86)/.13)),t.uShade.value=d,t.uPar.value.set(f.x*g,f.y*g),t.uSky.value.copy(u.copy(A).convertLinearToSRGB()),r.render(i,s)}}}var Ud=r=>new qt(r),wo=[{y:2650,pitch:1,zenith:"#0b47b8",horizon:"#8fb4e6",sun:"#fff6ea",sunElev:34,sunAz:-48,glow:.45,fog:5e-5,dunes:1,mount:0,cloud:1,cover:.1,stars:0,space:0,speed:70},{y:2750,pitch:-5,zenith:"#061a45",horizon:"#557aae",sun:"#aebfe0",sunElev:4,sunAz:62,glow:.6,fog:6e-5,dunes:1,mount:0,cloud:1,cover:.06,stars:0,space:0,speed:80},{y:2350,pitch:-8,zenith:"#071d4a",horizon:"#6d8bba",sun:"#c3d0e8",sunElev:6,sunAz:64,glow:.6,fog:7e-5,dunes:1,mount:.4,cloud:1,cover:0,stars:0,space:0,speed:76},{y:1320,pitch:-15,zenith:"#1d3a6c",horizon:"#b3bfd0",sun:"#fff1e2",sunElev:11,sunAz:20,glow:.6,fog:9e-5,dunes:0,mount:1,cloud:0,cover:0,stars:0,space:0,speed:60},{y:2550,pitch:-7,zenith:"#071d47",horizon:"#7593c2",sun:"#ffe9d2",sunElev:7,sunAz:16,glow:.75,fog:5e-5,dunes:0,mount:1,cloud:1,cover:0,stars:0,space:0,speed:80},{y:3300,pitch:2,zenith:"#060a2c",horizon:"#8a2b58",sun:"#ff6f6a",sunElev:-1.5,sunAz:14,glow:1.1,fog:5e-5,dunes:0,mount:1,cloud:1,cover:0,stars:.85,space:0,speed:70},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,cover:0,stars:1,space:1,speed:40},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,cover:0,stars:1,space:1,speed:40},{y:3600,pitch:6,zenith:"#02040b",horizon:"#060b1a",sun:"#9fb6ff",sunElev:-6,sunAz:6,glow:.2,fog:5e-5,dunes:0,mount:1,cloud:0,cover:0,stars:1,space:1,speed:40}].map(r=>({...r,zenith:Ud(r.zenith),horizon:Ud(r.horizon),sun:Ud(r.sun)})),Bg=[...Array(6).fill({a:0,x:0,y:-.3,z:6.5,focus:0}),{a:1,x:0,y:-.3,z:4.7,focus:0},{a:1,x:0,y:-.3,z:4.7,focus:0},{a:1,x:1.25,y:-.95,z:5.2,focus:1}],Nd=r=>r*r*(3-2*r),Qc=r=>Math.max(0,Math.min(1,r)),Pg=(r,t,e)=>Nd(Qc((e-r)/(t-r)));function Rg(r,{lowPower:t=!1,reducedMotion:e=!1}={}){let n=new Ao({canvas:r,antialias:!t,powerPreference:"high-performance",alpha:!1}),i=t?1.25:1.75;n.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),n.outputColorSpace=On,n.toneMapping=Ba,n.toneMappingExposure=1.05,n.autoClear=!1;let s=new Pi,o=new je(52,1,1,4e4);o.position.set(0,46,0);let a={uTime:{value:0},uOffset:{value:new xt(0,0)},uSunDir:{value:new z(0,.05,-1).normalize()},uZenith:{value:wo[0].zenith.clone()},uHorizon:{value:wo[0].horizon.clone()},uSunColor:{value:wo[0].sun.clone()},uGlow:{value:1},uFog:{value:16e-5},uDunes:{value:1},uMount:{value:0},uCloud:{value:0},uCover:{value:0},uStars:{value:0},uSpace:{value:0}},l=new pe(new Ri(3e4,48,24),new he({side:an,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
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
        }`}));l.renderOrder=-10,s.add(l);let c=t?260:420,u=14e3,h=new jn(2,2,c,c);h.rotateX(-Math.PI/2);{let J=h.attributes.position;for(let ct=0;ct<J.count;ct++){let K=J.getX(ct),ut=J.getZ(ct);J.setX(ct,Math.sign(K)*K*K*u),J.setZ(ct,Math.sign(ut)*ut*ut*u)}h.computeBoundingSphere(),h.boundingSphere.radius=u*2}let d=new pe(h,new he({uniforms:a,vertexShader:`
      ${xo}
      uniform vec2 uOffset; uniform float uDunes, uMount;
      varying vec3 vWorld; varying vec3 vN; varying float vH; varying float vM;
      // rolling farmland and hills under the clouds
      float dunes(vec2 p){
        vec2 q = p * 0.0011;
        return (fbm3(q * 0.7) * 0.5 + 0.5) * 70.0 + fbm3(q * 2.6) * 14.0;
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
      ${xo}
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
        float fields = snoise(wp * 0.0016) * 0.5 + 0.5;
        vec3 landLit = mix(vec3(0.36, 0.45, 0.33), vec3(0.55, 0.56, 0.42), fields), landShade = vec3(0.09, 0.13, 0.13);
        vec3 sand = mix(landShade, landLit, pow(wrap, 1.2)) + grain;
        vec3 rock = mix(vec3(0.15, 0.15, 0.18), vec3(0.6, 0.56, 0.54), pow(wrap, 1.1)) + grain * 0.6;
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
      }`}));d.frustumCulled=!1,s.add(d);let f=1900,A=new pe(new jn(6e4,6e4,1,1).rotateX(-Math.PI/2),new he({uniforms:a,transparent:!0,depthWrite:!1,side:zn,vertexShader:"varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`
      ${xo}
      uniform float uTime, uCloud, uGlow, uCover; uniform vec2 uOffset; uniform vec3 uSunDir, uSunColor, uHorizon, uZenith;
      varying vec3 vWorld;
      void main(){
        if (uCloud < 0.002) discard;
        vec2 p = (vWorld.xz + uOffset * 0.85) * 0.00042 + vec2(uTime * 0.004, 0.0);
        float d = fbm5(p) * 0.5 + 0.5;
        float d2 = fbm3(p * 3.1 + 4.0) * 0.5 + 0.5;
        float dens = smoothstep(0.34 - uCover, 0.62 - uCover, d * 0.8 + d2 * 0.25);
        vec3 L = normalize(uSunDir);
        float lit = clamp(d2 * 1.15 - 0.1 + L.y * 0.6, 0.0, 1.0);
        vec3 shade = mix(uZenith * 0.7 + vec3(0.18, 0.2, 0.26), uHorizon * 0.6, 0.35);
        float lum = dot(uSunColor, vec3(0.3, 0.6, 0.1));
        vec3 col = mix(shade, mix(vec3(0.86, 0.88, 0.94), uSunColor, 0.6 * uGlow) * (0.5 + 0.5 * min(lum, 1.0)), lit * 0.92);
        float dist = length(vWorld - cameraPosition);
        float far = 1.0 - exp(-dist * 0.00009);
        vec3 V = normalize(vWorld - cameraPosition);
        col = mix(col, mix(uHorizon, uSunColor, pow(max(dot(V, L), 0.0), 5.0) * 0.6 * uGlow), far * 0.85);
        gl_FragColor = vec4(col, dens * uCloud * (1.0 - far * 0.25));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));A.position.y=f,A.renderOrder=2,A.frustumCulled=!1,s.add(A);let g=new pe(new jn(2,2),new he({uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uSpace; varying vec2 vUv; void main(){ vec3 c = mix(vec3(0.01,0.016,0.04), vec3(0.03,0.05,0.11), vUv.y*0.6 + 0.2*(1.0-distance(vUv, vec2(0.5)))); gl_FragColor = vec4(c, uSpace); }"}));g.frustumCulled=!1,g.renderOrder=5,s.add(g);let p=new Oe;{let J=t?1400:2600,ct=new Float32Array(J*3),K=new Float32Array(J);for(let ut=0;ut<J;ut++){let gt=Math.random()*2-1,vt=Math.random()*Math.PI*2,st=Math.sqrt(1-gt*gt);ct.set([st*Math.cos(vt)*2e4,Math.abs(gt)*2e4,st*Math.sin(vt)*2e4],ut*3),K[ut]=Math.random()}p.setAttribute("position",new be(ct,3)),p.setAttribute("seed",new be(K,1))}let m=new Cr(p,new he({uniforms:{...a,uPR:{value:n.getPixelRatio()}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Jn,vertexShader:`attribute float seed; uniform float uTime, uPR; varying float vA; varying float vY;
      void main(){ vY = position.y / 20000.0; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.8 + pow(seed, 6.0) * 2.6) * uPR; vA = 0.45 + 0.55 * sin(uTime * (0.6 + seed * 2.0) + seed * 40.0); }`,fragmentShader:"uniform float uStars; varying float vA; varying float vY; void main(){ float d = length(gl_PointCoord - 0.5); float a = 1.0 - smoothstep(0.0, 0.5, d); gl_FragColor = vec4(vec3(0.92,0.94,1.0), a * vA * uStars * smoothstep(0.02, 0.2, vY)); }"}));m.renderOrder=6,m.frustumCulled=!1,s.add(m);let M=new dn;{let J=new z(-3.6,-3.25,-6.2),ct=new z(-3.6,-3.45,1.4),K=new z(-30,-1.35,3.4),ut=new z(-30,-1.3,5.6),gt=28,vt=10,st=[],Y=[],b=[],$=new z,nt=new z,et=new z;for(let ot=0;ot<=gt;ot++){let j=ot/gt;nt.lerpVectors(J,K,j),et.lerpVectors(ct,ut,j);for(let yt=0;yt<=vt;yt++){let pt=yt/vt;$.lerpVectors(nt,et,pt),$.y+=Math.sin(Math.min(1,pt*1.25)*Math.PI)*.22*(1-j*.65)+j*j*.5,st.push($.x,$.y,$.z),Y.push(j,pt,0)}}let F=vt+1;for(let ot=0;ot<gt;ot++)for(let j=0;j<vt;j++){let yt=ot*F+j;b.push(yt,yt+F,yt+1,yt+1,yt+F,yt+F+1)}let ft=st.length/3;[[K.x,K.y+.5,K.z],[ut.x,ut.y+.5,ut.z],[K.x-.7,K.y+3.1,K.z+2],[ut.x-.7,ut.y+3.1,ut.z+.9]].forEach((ot,j)=>{st.push(...ot),Y.push(1,j%2,1)}),b.push(ft,ft+1,ft+2,ft+2,ft+1,ft+3);let P=new Oe;P.setAttribute("position",new ye(st,3)),P.setAttribute("aInfo",new ye(Y,3)),P.setIndex(b),P.computeVertexNormals();let S=new pe(P,new he({uniforms:a,side:zn,vertexShader:`attribute vec3 aInfo; varying vec3 vW, vN, vI;
        void main(){ vI = aInfo; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uSunDir, uSunColor, uZenith, uHorizon; varying vec3 vW, vN, vI;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW), L = normalize(uSunDir);
          if (dot(N, V) < 0.0) N = -N;
          float u = vI.x, v = vI.y, w = vI.z;
          vec3 paint = mix(vec3(0.8, 0.82, 0.85), vec3(0.9, 0.91, 0.92), smoothstep(0.0, 0.5, v));
          float ln = 1.0 - smoothstep(0.0, 0.007, abs(v - 0.15));
          ln += (1.0 - smoothstep(0.0, 0.007, abs(v - 0.76))) * step(u, 0.82);
          ln += (1.0 - smoothstep(0.0, 0.01, abs(fract(u * 5.0) - 0.5) * 2.0 - 0.98)) * step(0.76, v) * step(u, 0.82);
          paint *= 1.0 - 0.22 * clamp(ln, 0.0, 1.0) * (1.0 - w);
          paint = mix(paint, vec3(0.78, 0.07, 0.12), w);
          float dif = max(dot(N, L), 0.0);
          vec3 col = paint * (uSunColor * dif * 1.05 + mix(uHorizon, vec3(0.8), 0.5) * 0.5);
          vec3 R = reflect(-V, N);
          vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.8, 0.0, 1.0));
          col = mix(col, sky, 0.05 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0));
          col += uSunColor * pow(max(dot(R, L), 0.0), 90.0) * 1.4;
          col *= 0.72 + 0.28 * smoothstep(0.0, 0.06, v);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));S.frustumCulled=!1,M.add(S);let W=new Oe;W.setAttribute("position",new ye([K.x-.2,K.y+.62,K.z+.4,ut.x-.4,ut.y+.6,ut.z+.2],3)),W.setAttribute("kind",new ye([0,1],1));let it=new Cr(W,new he({uniforms:{uTime:a.uTime,uPR:{value:n.getPixelRatio()}},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`attribute float kind; uniform float uTime, uPR; varying float vK, vA;
        void main(){ vK = kind; float f = fract(uTime / 1.3); vA = kind > 0.5 ? (step(f, 0.05) + step(0.12, f) * step(f, 0.16)) : 0.9;
          vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (kind > 0.5 ? 26.0 : 16.0) * uPR; }`,fragmentShader:`varying float vK, vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = exp(-d * d * 30.0) + exp(-d * d * 300.0);
        gl_FragColor = vec4(vK > 0.5 ? vec3(1.0) : vec3(1.0, 0.16, 0.2), a * vA); }`}));it.frustumCulled=!1,M.add(it)}M.renderOrder=1,s.add(M);let _=Tg(n),x=bg(n,{lowPower:t}),B=0,E=0,w=1,R=1,N=52,v=0,y=0,D=1,T=new qt,I={x:0,y:0,sx:0,sy:0},O={zenith:new qt,horizon:new qt,sun:new qt};function U(J){let ct=Math.max(0,Math.min(wo.length-2,Math.floor(J))),K=Nd(Math.max(0,Math.min(1,J-ct))),ut=wo[ct],gt=wo[ct+1],vt=$=>ut[$]+(gt[$]-ut[$])*K;O.zenith.copy(ut.zenith).lerp(gt.zenith,K),O.horizon.copy(ut.horizon).lerp(gt.horizon,K),O.sun.copy(ut.sun).lerp(gt.sun,K);let st=Bg[ct],Y=Bg[ct+1],b=$=>st[$]+(Y[$]-st[$])*K;return{cover:vt("cover"),y:vt("y"),pitch:vt("pitch"),sunElev:vt("sunElev"),sunAz:vt("sunAz"),glow:vt("glow"),fog:vt("fog"),dunes:vt("dunes"),mount:vt("mount"),cloud:vt("cloud"),stars:vt("stars"),space:vt("space"),speed:vt("speed"),ga:b("a"),gx:b("x"),gz:b("z"),gf:b("focus"),gy:b("y")}}function H(){w=window.innerWidth,R=window.innerHeight,n.setSize(w,R,!1),o.aspect=w/R,N=w<700?64:52,x.resize(w,R),_.resize(w,R)}H();let G=new vo,rt=0,L=!0,at=0,Rt=0,Lt=null;function Z(){if(at=requestAnimationFrame(Z),!L)return;let J=Math.min(G.getDelta(),.05),ct=G.elapsedTime;a.uTime.value=ct,E+=(B-E)*(1-Math.exp(-J*3.2));let K=U(E);rt+=J*(e?0:K.speed),a.uOffset.value.set(Math.sin(ct*.03)*120,-rt),I.sx+=(I.x-I.sx)*(1-Math.exp(-J*2.5)),I.sy+=(I.y-I.sy)*(1-Math.exp(-J*2.5)),y+=(v-y)*(1-Math.exp(-J*5)),Math.abs(v-y)<5e-4&&(y=v);let ut=Nd(Qc(y)),gt=1-Pg(.3,1,y),vt=e?0:Math.sin(ct*.6)*(.4+2.1*ut),Y=gt*90+I.sx*-(1+2.5*ut),b=Ra.degToRad(Y),$=I.sx*-(.15+17.85*ut);o.position.set(Math.cos(b)*$,K.y+vt,-Math.sin(b)*$);let nt=Ra.degToRad(K.pitch+I.sy*-(.8+1.4*ut));if(o.rotation.set(nt,b,I.sx*-.012*ut,"YXZ"),o.fov=N+14*(1-ut),o.updateProjectionMatrix(),ut<.999){let dt=_.rect,P=1-ut;o.projectionMatrix.elements[8]=-(dt.cx/w*2-1)*P,o.projectionMatrix.elements[9]=-(1-dt.cy/R*2)*P,o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}M.visible=y<.995&&E<1.2;let et=Pg(.4,1,y);M.visible&&M.position.set(0,K.y-et*16,et*26);let F=Ra.degToRad(K.sunElev),ft=Ra.degToRad(K.sunAz);a.uSunDir.value.set(Math.sin(ft)*Math.cos(F),Math.sin(F),-Math.cos(ft)*Math.cos(F)),a.uZenith.value.copy(O.zenith),a.uHorizon.value.copy(O.horizon),a.uSunColor.value.copy(O.sun),a.uGlow.value=K.glow,a.uFog.value=K.fog,a.uDunes.value=K.dunes,a.uMount.value=K.mount,a.uCloud.value=K.cloud,a.uStars.value=K.stars,a.uSpace.value=K.space,a.uCover.value=K.cover,l.position.copy(o.position),m.position.copy(o.position),d.visible=K.space<.999,A.visible=K.cloud>.002&&K.space<.999,n.clear(),n.render(s,o),K.ga>.002&&(n.clearDepth(),x.render(J,ct,K.ga,K.gx,K.gz,K.gf,K.gy)),y<.999&&(T.copy(O.horizon).lerp(O.sun,.35),_.render(y,D,{x:I.sx*-40*(1-ut),y:I.sy*24*(1-ut)},T)),K.win=y,Lt&&Lt(K,E),J>.034?Rt++:Rt=Math.max(0,Rt-1),Rt>90&&i>1&&(i=Math.max(1,i-.35),n.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),H(),Rt=0)}return{renderer:n,globe:x,start(){G.start(),Z()},setStage(J){B=J},getStage:()=>E,jump(J){B=J,E=J,y=v},setWindow(J){v=Qc(J)},setShade(J){D=Qc(J)},getShade:()=>D,get windowRect(){return _.rect},setPointer(J,ct){I.x=J,I.y=ct},resize:H,onFrame(J){Lt=J},pause(J){L=!J,J||G.getDelta()},renderOnce(){Z(),cancelAnimationFrame(at)}}}var Od=()=>window.matchMedia("(hover: hover) and (pointer: fine)").matches;function Dg(){let r=document.querySelector(".cursor");if(!r||!Od())return;let t={x:innerWidth/2,y:innerHeight/2},e={...t};window.addEventListener("pointermove",n=>{t.x=n.clientX,t.y=n.clientY,r.classList.contains("live")||(r.classList.add("live"),e.x=t.x,e.y=t.y);let i=n.target instanceof Element?n.target:null,s=!!i?.closest("a, button, label, select, input, textarea, .tilt"),o=!s&&!!i?.closest(".map3d, .ring-stage, .globe-stage");r.classList.toggle("hover",s),r.classList.toggle("drag",o),r.classList.toggle("shade",!!i?.closest(".win-hit"))},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>r.classList.remove("live")),Yt.ticker.add(()=>{e.x+=(t.x-e.x)*.22,e.y+=(t.y-e.y)*.22,r.style.transform=`translate3d(${e.x}px, ${e.y}px, 0)`})}function Ig(r=document){Od()&&r.querySelectorAll(".magnetic").forEach(t=>{let e=Yt.quickTo(t,"x",{duration:.5,ease:"power3.out"}),n=Yt.quickTo(t,"y",{duration:.5,ease:"power3.out"});t.addEventListener("pointermove",i=>{let s=t.getBoundingClientRect();e((i.clientX-s.left-s.width/2)*.28),n((i.clientY-s.top-s.height/2)*.38)}),t.addEventListener("pointerleave",()=>{e(0),n(0)})})}function Lg(r=document){Od()&&r.querySelectorAll(".tilt").forEach(t=>{let e=t.classList.contains("pass")?7:5,n=Yt.quickTo(t,"rotationX",{duration:.6,ease:"power3.out"}),i=Yt.quickTo(t,"rotationY",{duration:.6,ease:"power3.out"});Yt.set(t,{transformPerspective:1e3}),t.addEventListener("pointermove",s=>{let o=t.getBoundingClientRect(),a=(s.clientX-o.left)/o.width,l=(s.clientY-o.top)/o.height;i((a-.5)*e*2),n((.5-l)*e*1.6),t.style.setProperty("--mx",`${a*100}%`),t.style.setProperty("--my",`${l*100}%`),t.style.setProperty("--shine",`${120-a*140}%`)}),t.addEventListener("pointerleave",()=>{n(0),i(0)})})}function zd(r,t="wd"){let e=[],n=i=>{[...i.childNodes].forEach(s=>{if(s.nodeType===3){let o=document.createDocumentFragment();s.textContent.split(/(\s+)/).forEach(a=>{if(!a)return;if(/^\s+$/.test(a)){o.append(document.createTextNode(a));return}let l=document.createElement("span");l.className=t;let c=document.createElement("span");c.textContent=a,l.append(c),o.append(l),e.push(c)}),s.replaceWith(o)}else s.nodeType===1&&n(s)})};return n(r),e}function Fg(){let r=null,t,e,n,i,s=!1;function o(){let a=window.AudioContext||window.webkitAudioContext;if(!a)return!1;r=new a;let l=r.sampleRate*6,c=r.createBuffer(2,l,r.sampleRate);for(let p=0;p<2;p++){let m=c.getChannelData(p),M=0;for(let _=0;_<l;_++)M=(M+.02*(Math.random()*2-1))/1.02,m[_]=M*3.2}let u=r.createBufferSource();u.buffer=c,u.loop=!0,e=r.createBiquadFilter(),e.type="lowpass",e.frequency.value=420,e.Q.value=.8,n=r.createGain(),n.gain.value=.7;let h=r.createOscillator();h.frequency.value=.07;let d=r.createGain();d.gain.value=220,h.connect(d).connect(e.frequency);let f=r.createOscillator();f.frequency.value=.045;let A=r.createGain();A.gain.value=.25,f.connect(A).connect(n.gain),t=r.createGain(),t.gain.value=0,u.connect(e).connect(n).connect(t),i=r.createGain(),i.gain.value=.05;let g=r.createBiquadFilter();return g.type="lowpass",g.frequency.value=600,[[110,-4],[110,5],[164.8,0],[220,3]].forEach(([p,m])=>{let M=r.createOscillator();M.type="sine",M.frequency.value=p,M.detune.value=m,M.connect(g),M.start()}),g.connect(i).connect(t),t.connect(r.destination),u.start(),h.start(),f.start(),!0}return{toggle(){if(!r&&!o())return!1;s=!s;let a=r.currentTime;return s&&r.resume(),t.gain.cancelScheduledValues(a),t.gain.setValueAtTime(t.gain.value,a),t.gain.linearRampToValueAtTime(s?.55:0,a+(s?1.6:.6)),s},setStage(a){if(!r||!s)return;let l=r.currentTime;e.frequency.setTargetAtTime(300+Math.min(a,5)*120,l,.5),n.gain.setTargetAtTime(a>5.5?.15:.7,l,.8),i.gain.setTargetAtTime(a>5.5?.11:.05,l,.8)},get on(){return s}}}var Mo=[{id:"rabat",name:"Rabat",lat:34.02,lon:-6.84,nights:1,tag:"Notre port d\u2019attache",season:"Toute l\u2019ann\xE9e",text:"Capitale lumineuse au bord de l\u2019oc\xE9an. C\u2019est ici, \xE0 l\u2019Agdal, que nous composons vos voyages depuis 1997.",exp:["La kasbah des Oudayas au lever du jour","Tour Hassan et mausol\xE9e Mohammed V","D\xEEner face \xE0 l\u2019Atlantique"]},{id:"tanger",name:"Tanger",lat:35.76,lon:-5.83,nights:2,tag:"Le d\xE9troit des deux mers",season:"Avril \u2013 octobre",text:"L\xE0 o\xF9 l\u2019Atlantique rencontre la M\xE9diterran\xE9e : m\xE9dina blanche, caf\xE9s mythiques et l\u2019Europe \xE0 l\u2019horizon.",exp:["Cap Spartel et grottes d\u2019Hercule","Th\xE9 \xE0 la menthe au caf\xE9 Hafa","Kasbah et galeries d\u2019art"]},{id:"chefchaouen",name:"Chefchaouen",lat:35.17,lon:-5.27,nights:1,tag:"La perle bleue du Rif",season:"Mars \u2013 novembre",text:"Ruelles peintes de bleu, montagnes du Rif et artisanat : la ville la plus photog\xE9nique du Royaume.",exp:["Balade photo dans la m\xE9dina bleue","Randonn\xE9e vers la cascade d\u2019Akchour","Atelier de tissage local"]},{id:"fes",name:"F\xE8s",lat:34.03,lon:-5,nights:2,tag:"La m\xE9dina mill\xE9naire",season:"Toute l\u2019ann\xE9e",text:"F\xE8s el-Bali, plus grande m\xE9dina pi\xE9tonne au monde, class\xE9e \xE0 l\u2019UNESCO, et ses artisans d\u2019exception.",exp:["Tanneries Chouara depuis les terrasses","Visite priv\xE9e avec un guide historien","D\xEEner dans un palais-riad"]},{id:"casablanca",name:"Casablanca",lat:33.57,lon:-7.59,nights:1,tag:"Art d\xE9co et oc\xE9an",season:"Toute l\u2019ann\xE9e",text:"Le c\u0153ur \xE9conomique du pays : la mosqu\xE9e Hassan II sur l\u2019oc\xE9an, la corniche et les fa\xE7ades art d\xE9co.",exp:["Mosqu\xE9e Hassan II","Architecture art d\xE9co du centre-ville","Coucher de soleil sur la corniche"]},{id:"essaouira",name:"Essaouira",lat:31.51,lon:-9.77,nights:2,tag:"Vents, remparts et gnaoua",season:"Mai \u2013 octobre",text:"Remparts face \xE0 l\u2019oc\xE9an, port bleu, aliz\xE9s et musique gnaoua : la douceur de la c\xF4te atlantique.",exp:["Port de p\xEAche et d\xE9gustation au comptoir","Kitesurf ou balade \xE0 cheval sur la plage","Ateliers de thuya"]},{id:"marrakech",name:"Marrakech",lat:31.63,lon:-8,nights:3,tag:"La ville ocre",season:"Octobre \u2013 mai",text:"Riads confidentiels, jardins, souks et tables d\u2019exception, au pied des sommets enneig\xE9s de l\u2019Atlas.",exp:["Jardin Majorelle avant l\u2019ouverture","Souks avec un guide priv\xE9","D\xEEner dans la palmeraie"]},{id:"atlas",name:"Haut Atlas",lat:31.13,lon:-7.92,nights:2,tag:"Toubkal, 4 167 m",season:"Avril \u2013 octobre",text:"Villages berb\xE8res, vall\xE9es en terrasses et le Toubkal, plus haut sommet d\u2019Afrique du Nord.",exp:["Randonn\xE9e guid\xE9e depuis Imlil","D\xE9jeuner chez l\u2019habitant","Nuit en lodge de montagne"]},{id:"ouarzazate",name:"Ouarzazate",lat:30.92,lon:-6.89,nights:1,tag:"La porte du d\xE9sert",season:"Octobre \u2013 avril",text:"Kasbahs de terre, studios de cin\xE9ma et le ksar d\u2019A\xEFt-Ben-Haddou, class\xE9 au patrimoine mondial.",exp:["Ksar d\u2019A\xEFt-Ben-Haddou","Route des mille kasbahs","Vall\xE9e du Dr\xE2a et ses palmeraies"]},{id:"merzouga",name:"Merzouga",lat:31.1,lon:-4.01,nights:2,tag:"Nuit sous les \xE9toiles",season:"Octobre \u2013 avril",text:"Les dunes dor\xE9es de l\u2019Erg Chebbi : dromadaires au coucher du soleil et campement priv\xE9 sous la Voie lact\xE9e.",exp:["Bivouac de luxe au pied des dunes","Lever de soleil depuis la grande dune","D\xEEner berb\xE8re et musique autour du feu"]},{id:"agadir",name:"Agadir",lat:30.43,lon:-9.6,nights:3,tag:"Trois cents jours de soleil",season:"Toute l\u2019ann\xE9e",text:"Grande baie de sable fin, golfs, surf \xE0 Taghazout et vall\xE9e du Paradis \xE0 quelques minutes.",exp:["Surf \xE0 Taghazout","Vall\xE9e du Paradis","Coucher de soleil depuis l\u2019Oufella"]},{id:"dakhla",name:"Dakhla",lat:23.68,lon:-15.96,nights:3,tag:"Le lagon du Sud",season:"Toute l\u2019ann\xE9e",text:"Une lagune turquoise entre d\xE9sert et oc\xE9an, paradis du kitesurf, et terrain de notre \xE9v\xE9nement Dakhla 2020.",exp:["Kitesurf dans la lagune","Dune blanche \xE0 mar\xE9e basse","Hu\xEEtres de la baie au coucher du soleil"]}],Eo=[{id:"paris",name:"Paris",region:"Europe",lat:48.86,lon:2.35,kind:"City break",text:"Capitales europ\xE9ennes, h\xF4tels de charme et visites priv\xE9es, en train ou en avion."},{id:"istanbul",name:"Istanbul",region:"Europe \xB7 Asie",lat:41.01,lon:28.98,kind:"Culture",text:"Entre deux continents : Sainte-Sophie, croisi\xE8re sur le Bosphore et grand bazar."},{id:"mecque",name:"La Mecque",region:"Arabie saoudite",lat:21.42,lon:39.83,kind:"Omra",text:"Omra individuelle ou en groupe : vols, visas, h\xE9bergement proche du Haram et accompagnement."},{id:"dubai",name:"Duba\xEF",region:"\xC9mirats",lat:25.2,lon:55.27,kind:"Shopping & d\xE9sert",text:"Skyline futuriste, safari dans le d\xE9sert, plages et adresses shopping iconiques."},{id:"maldives",name:"Maldives",region:"Oc\xE9an Indien",lat:3.2,lon:73.22,kind:"Lune de miel",text:"Villas sur pilotis, lagon turquoise et d\xEEners les pieds dans le sable."},{id:"santorin",name:"Santorin",region:"Gr\xE8ce",lat:36.39,lon:25.46,kind:"Romantique",text:"D\xF4mes bleus, caldeira et couchers de soleil parmi les plus beaux d\u2019Europe."},{id:"bali",name:"Bali",region:"Indon\xE9sie",lat:-8.34,lon:115.09,kind:"Bien-\xEAtre",text:"Temples, rizi\xE8res d\u2019Ubud, spas et plages : le voyage qui ressource."},{id:"newyork",name:"New York",region:"\xC9tats-Unis",lat:40.71,lon:-74,kind:"City break",text:"Rooftops, mus\xE9es et Broadway : la ville qui ne dort jamais, \xE0 un vol direct de Casablanca."},{id:"dakar",name:"Dakar",region:"S\xE9n\xE9gal",lat:14.72,lon:-17.47,kind:"Affaires & d\xE9l\xE9gations",text:"Voyages d\u2019affaires, d\xE9l\xE9gations et congr\xE8s en Afrique de l\u2019Ouest, logistique comprise."}],Ug=[["RBA","Rabat","Rabat-Sal\xE9",34.05,-6.75],["CMN","Casablanca","Mohammed V",33.37,-7.59],["RAK","Marrakech","M\xE9nara",31.61,-8.04],["TNG","Tanger","Ibn Battouta",35.73,-5.92],["FEZ","F\xE8s","F\xE8s-Sa\xEFss",33.93,-4.98],["AGA","Agadir","Al Massira",30.33,-9.41],["OUD","Oujda","Angads",34.79,-1.92],["NDR","Nador","El Aroui",34.99,-3.03]],Ng=[["CDG","Paris","France",49.01,2.55],["ORY","Paris Orly","France",48.73,2.36],["LHR","Londres","Royaume-Uni",51.47,-.45],["MAD","Madrid","Espagne",40.49,-3.57],["BCN","Barcelone","Espagne",41.3,2.08],["LIS","Lisbonne","Portugal",38.77,-9.13],["FCO","Rome","Italie",41.8,12.25],["BRU","Bruxelles","Belgique",50.9,4.48],["AMS","Amsterdam","Pays-Bas",52.31,4.76],["FRA","Francfort","Allemagne",50.04,8.56],["GVA","Gen\xE8ve","Suisse",46.24,6.11],["IST","Istanbul","Turquie",41.26,28.74],["JTR","Santorin","Gr\xE8ce",36.4,25.48],["ATH","Ath\xE8nes","Gr\xE8ce",37.94,23.94],["CAI","Le Caire","\xC9gypte",30.12,31.41],["JED","Djeddah","Arabie saoudite",21.68,39.16],["MED","M\xE9dine","Arabie saoudite",24.55,39.7],["DXB","Duba\xEF","\xC9mirats",25.25,55.36],["DOH","Doha","Qatar",25.27,51.61],["MLE","Mal\xE9","Maldives",4.19,73.53],["DPS","Bali","Indon\xE9sie",-8.75,115.17],["BKK","Bangkok","Tha\xEFlande",13.69,100.75],["NRT","Tokyo","Japon",35.77,140.39],["DSS","Dakar","S\xE9n\xE9gal",14.67,-17.07],["ABJ","Abidjan","C\xF4te d\u2019Ivoire",5.26,-3.93],["JNB","Johannesburg","Afrique du Sud",-26.14,28.24],["JFK","New York","\xC9tats-Unis",40.64,-73.78],["YUL","Montr\xE9al","Canada",45.47,-73.74],["MIA","Miami","\xC9tats-Unis",25.79,-80.29],["RAK","Marrakech","Maroc",31.61,-8.04],["AGA","Agadir","Maroc",30.33,-9.41],["VIL","Dakhla","Maroc",23.72,-15.93],["ERH","Errachidia (Merzouga)","Maroc",31.95,-4.4],["OZZ","Ouarzazate","Maroc",30.94,-6.91],["TNG","Tanger","Maroc",35.73,-5.92],["FEZ","F\xE8s","Maroc",33.93,-4.98]],La=[["COP 22","institutionnel","cop-22"],["World Economic Forum","institutionnel","world-economic-forum"],["Clinton Global Initiative","institutionnel","clinton"],["Louis Vuitton","luxe","lv"],["Rallye A\xEFcha des Gazelles","sport","aicha"],["MedCop Climat","institutionnel","medcop-clima"],["Amadeus","luxe","amadeus"],["Festival Twiza","public","twiza-17-08-2014-2"],["Women\u2019s Forum 2010","institutionnel","womens2010"],["Gala","luxe","2"],["FIIAPP","corporate","fiiapp"],["Dakhla 2020","public","dakhla20"],["Bertelsmann Stiftung","institutionnel","berthelsmann-2"],["Akhir Saa","luxe","akhir-saa"],["Saad Lamjarred en concert","public","saad"],["ARLEM","corporate","arlem"],["Clinton Foundation","institutionnel","clinton1"],["Soir\xE9e de luxe","luxe","1"],["Union des Jeunes Parlementaires Africains","institutionnel","union-des-jeunes-parlementaires-africains"],["Dii \xB7 Desert Energy","corporate","dii"],["Rallye A\xEFcha des Gazelles 2009","sport","rallye-aicha-2009"],["Cocktail premium","luxe","5"],["Twiza 2020","public","twiza20"],["PAM","institutionnel","pam"],["R\xE9ception priv\xE9e","luxe","3"],["Dar Nacher 2014","public","dar-nacher-2014"],["MAEC \xB7 CEN-SAD","institutionnel","maec-cen-sad"],["\xC9v\xE9nement corporate","corporate","phf-1154"],["\xC9v\xE9nement VIP","luxe","4"],["Rencontre 2013","institutionnel","rencontre2013"]].map(([r,t,e])=>({title:r,cat:t,img:`images/portfolio/${e}.webp`})),Gc={institutionnel:"Institutionnel",corporate:"Corporate",public:"Grand public",luxe:"Luxe",sport:"Sportif"},Og={phone:"+212 537 77 84 00",tel:"+212537778400",email:"altitude@altitudevoyages.ma",address:"M6, R\xE9sidence Rif, avenue de France, Agdal, Rabat 10106",maps:"https://www.google.com/maps/search/?api=1&query=Altitude+Voyages+Avenue+de+France+Agdal+Rabat"};function gs(r,t){let n=Math.PI/180,i=(t.lat-r.lat)*n,s=(t.lon-r.lon)*n,o=Math.sin(i/2)**2+Math.cos(r.lat*n)*Math.cos(t.lat*n)*Math.sin(s/2)**2;return 2*6371*Math.asin(Math.sqrt(o))}var vs=r=>Math.round(r).toLocaleString("fr-FR").replace(/ /g," ");function So(r){let t=Math.floor(r),e=Math.round((r-t)*60/5)*5;return e===60?`${t+1} h`:e?`${t} h ${String(e).padStart(2,"0")}`:`${t} h`}function zg({scrollTo:r}){let t=document.getElementById("contact-form"),e=h=>t.querySelector(`[name="${h}"]`),n=[...t.querySelectorAll(".tab")],i=t.querySelector(".f-extra"),s=t.querySelector(".sent"),o=s.querySelector("[data-mail]"),a=s.querySelector("[data-copy]"),l=n[0].dataset.type,c="";function u(h){l=h,n.forEach(d=>{let f=d.dataset.type===h;d.classList.toggle("on",f),d.setAttribute("aria-selected",String(f))}),i.hidden=h!=="\xC9v\xE9nement"}return n.forEach(h=>h.addEventListener("click",()=>u(h.dataset.type))),t.addEventListener("submit",h=>{if(h.preventDefault(),!t.reportValidity())return;let d=g=>(e(g)?.value||"").trim(),f=[`Type de projet : ${l}`,`Nom : ${d("name")}`];d("phone")&&f.push(`T\xE9l\xE9phone : ${d("phone")}`),f.push(`E-mail : ${d("email")}`),l==="\xC9v\xE9nement"&&(d("guests")&&f.push(`Nombre d'invit\xE9s : ${d("guests")}`),d("city")&&f.push(`Ville ou lieu : ${d("city")}`)),f.push("",d("message")),c=f.join(`
`);let A=`Demande \xB7 ${l} \xB7 ${d("name")}`;o.href=`mailto:${Og.email}?subject=${encodeURIComponent(A)}&body=${encodeURIComponent(c)}`,a.textContent="Copier",s.hidden=!1,Yt.fromTo(s,{opacity:0,y:12},{opacity:1,y:0,duration:.6,ease:"power3.out"})}),a.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c)}catch{let h=document.createElement("textarea");h.value=c,document.body.append(h),h.select();try{document.execCommand("copy")}catch{}h.remove()}a.textContent="Copi\xE9 \u2713"}),{prefill(h,d){u(h);let f=e("message");f.value=d,s.hidden=!0,r("#contact",()=>{e("name").focus({preventScroll:!0}),Yt.fromTo(f,{boxShadow:"0 0 0 0 rgba(239,187,118,0.7)"},{boxShadow:"0 0 0 14px rgba(239,187,118,0)",duration:1.2,ease:"power2.out"})})}}}var kd=[[-17,21.42],[-16.93,21.9],[-16.79,22.16],[-16.68,22.27],[-16.52,22.33],[-16.36,22.59],[-16.3,22.83],[-16.2,22.95],[-16.17,23.03],[-16.21,23.1],[-16.11,23.23],[-16,23.43],[-15.94,23.55],[-15.81,23.75],[-15.79,23.79],[-15.8,23.84],[-15.86,23.8],[-15.91,23.73],[-15.98,23.67],[-15.95,23.74],[-15.9,23.84],[-15.78,23.95],[-15.59,24.07],[-15.19,24.48],[-15.04,24.55],[-14.91,24.72],[-14.86,24.87],[-14.84,25.22],[-14.79,25.4],[-14.71,25.55],[-14.6,25.81],[-14.52,25.93],[-14.47,26.16],[-14.41,26.25],[-14.31,26.3],[-14.17,26.42],[-13.95,26.49],[-13.7,26.64],[-13.58,26.74],[-13.49,26.87],[-13.41,27.15],[-13.26,27.43],[-13.18,27.65],[-13.04,27.77],[-12.95,27.91],[-12.79,27.98],[-12.47,28.01],[-11.99,28.13],[-11.55,28.31],[-11.43,28.38],[-11.3,28.53],[-11.08,28.71],[-10.67,28.94],[-10.49,29.06],[-10.2,29.38],[-10.01,29.64],[-9.85,29.81],[-9.74,29.96],[-9.67,30.11],[-9.62,30.35],[-9.65,30.45],[-9.77,30.6],[-9.86,30.64],[-9.88,30.72],[-9.83,30.85],[-9.83,31.07],[-9.81,31.42],[-9.68,31.71],[-9.35,32.09],[-9.29,32.24],[-9.25,32.49],[-9.25,32.57],[-8.84,32.92],[-8.6,33.19],[-8.51,33.25],[-8.3,33.37],[-7.56,33.64],[-7.14,33.83],[-6.9,33.97],[-6.76,34.13],[-6.35,34.78],[-5.96,35.68],[-5.92,35.79],[-5.75,35.82],[-5.62,35.83],[-5.52,35.86],[-5.4,35.93],[-5.28,35.9],[-5.34,35.86],[-5.34,35.74],[-5.25,35.61],[-5.11,35.47],[-4.84,35.28],[-4.63,35.21],[-4.33,35.16],[-3.98,35.24],[-3.79,35.24],[-3.69,35.28],[-3.59,35.23],[-3.39,35.21],[-3.21,35.24],[-3.06,35.32],[-2.97,35.41],[-2.96,35.36],[-2.95,35.31],[-2.87,35.17],[-2.84,35.13],[-2.73,35.14],[-2.64,35.11],[-2.42,35.12],[-2.22,35.1],[-2.19,35.03],[-2.13,34.97],[-1.92,34.84],[-1.79,34.75],[-1.83,34.65],[-1.85,34.61],[-1.82,34.56],[-1.74,34.5],[-1.75,34.43],[-1.79,34.37],[-1.71,34.18],[-1.69,33.99],[-1.72,33.86],[-1.72,33.78],[-1.7,33.72],[-1.63,33.57],[-1.68,33.32],[-1.63,33.18],[-1.55,33.07],[-1.51,32.88],[-1.45,32.79],[-1.35,32.7],[-1.3,32.68],[-1.19,32.61],[-1.11,32.55],[-1.06,32.47],[-1.16,32.4],[-1.24,32.34],[-1.26,32.27],[-1.23,32.17],[-1.23,32.11],[-1.28,32.09],[-1.48,32.09],[-1.64,32.1],[-1.82,32.1],[-2.07,32.11],[-2.23,32.12],[-2.45,32.13],[-2.52,32.13],[-2.72,32.1],[-2.86,32.08],[-2.93,32.04],[-2.96,31.96],[-2.99,31.87],[-3.02,31.83],[-3.44,31.71],[-3.61,31.69],[-3.7,31.7],[-3.77,31.69],[-3.83,31.66],[-3.85,31.62],[-3.85,31.57],[-3.84,31.51],[-3.8,31.44],[-3.79,31.36],[-3.81,31.31],[-3.82,31.26],[-3.83,31.2],[-3.77,31.16],[-3.73,31.14],[-3.67,31.11],[-3.62,31.07],[-3.63,31],[-3.67,30.96],[-3.86,30.93],[-3.99,30.91],[-4.15,30.81],[-4.32,30.7],[-4.53,30.63],[-4.62,30.6],[-4.78,30.55],[-4.97,30.47],[-5.06,30.33],[-5.18,30.17],[-5.29,30.06],[-5.45,29.96],[-5.59,29.92],[-5.78,29.87],[-6,29.83],[-6.17,29.82],[-6.22,29.81],[-6.36,29.81],[-6.43,29.82],[-6.48,29.82],[-6.51,29.78],[-6.51,29.73],[-6.52,29.66],[-6.56,29.6],[-6.6,29.58],[-6.64,29.57],[-6.76,29.58],[-6.86,29.6],[-7.09,29.63],[-7.14,29.62],[-7.23,29.58],[-7.35,29.5],[-7.43,29.42],[-7.49,29.39],[-7.62,29.38],[-7.68,29.35],[-7.94,29.17],[-8,29.13],[-8.26,28.98],[-8.34,28.93],[-8.4,28.88],[-8.56,28.77],[-8.66,28.72],[-8.69,28.62],[-8.69,28.47],[-8.69,28.32],[-8.69,28.11],[-8.69,27.9],[-8.69,27.66],[-8.69,27.49],[-8.69,27.29],[-8.68,27.12],[-8.68,26.92],[-8.68,26.72],[-8.68,26.5],[-8.68,26.27],[-8.68,26.11],[-8.68,26],[-8.89,26],[-9.07,26],[-9.26,26],[-9.44,26],[-9.63,26],[-9.82,26],[-10,26],[-10.19,26],[-10.38,26],[-10.56,26],[-10.75,26],[-10.94,26],[-11.12,26],[-11.31,26],[-11.49,26],[-11.68,26],[-11.87,26],[-12.02,26],[-12.02,25.88],[-12.02,25.74],[-12.02,25.6],[-12.02,25.47],[-12.02,25.33],[-12.02,25.2],[-12.02,25.06],[-12.02,24.92],[-12.02,24.79],[-12.02,24.65],[-12.02,24.51],[-12.02,24.38],[-12.02,24.24],[-12.02,24.11],[-12.02,23.97],[-12.02,23.83],[-12.02,23.7],[-12.02,23.58],[-12.02,23.47],[-12.08,23.43],[-12.23,23.38],[-12.37,23.32],[-12.56,23.29],[-12.62,23.27],[-12.74,23.19],[-12.9,23.09],[-13.03,23],[-13.12,22.88],[-13.15,22.82],[-13.17,22.75],[-13.16,22.69],[-13.11,22.56],[-13.1,22.5],[-13.09,22.38],[-13.08,22.26],[-13.07,22.13],[-13.06,22],[-13.05,21.86],[-13.04,21.71],[-13.03,21.57],[-13.03,21.47],[-13.02,21.33],[-13.17,21.33],[-13.4,21.33],[-13.62,21.33],[-13.85,21.33],[-14.09,21.33],[-14.32,21.33],[-14.54,21.33],[-14.77,21.33],[-15,21.33],[-15.23,21.33],[-15.46,21.33],[-15.69,21.33],[-15.92,21.33],[-16.15,21.33],[-16.38,21.33],[-16.61,21.33],[-16.84,21.33],[-16.97,21.33],[-17,21.14],[-17.04,21.01],[-17.06,20.9],[-17.05,20.81],[-17.1,20.86],[-17.01,21.38],[-17,21.42]];var kg=-9.08,Hd=28.37,Hg=Math.cos(Hd*Math.PI/180),Fa=(r,t)=>[(r-kg)*Hg,-(t-Hd)],Br=17.5,bo=[[-9.75,30.65,-8.6,31,.7,.5],[-8.6,31,-7.4,31.25,.8,.55],[-7.4,31.25,-6,31.75,.78,.55],[-6,31.75,-4.3,32.35,.68,.55],[-4.3,32.35,-2.6,32.6,.5,.5],[-7.92,31.06,-7.92,31.06,.5,.3],[-6.45,31.5,-6.45,31.5,.32,.35],[-6,32.7,-4.9,33.3,.48,.5],[-4.9,33.3,-3.9,34,.45,.45],[-5.8,35.25,-4.8,35.05,.42,.32],[-4.8,35.05,-3.7,35,.36,.3],[-9.7,29.5,-8.2,29.9,.32,.5],[-8.2,29.9,-6.4,30.45,.34,.5],[-5.6,31.2,-5,31.3,.2,.35],[-4.02,31.1,-3.95,31.2,.12,.25],[-2.5,33.6,-1.6,34.1,.28,.45]].map(([r,t,e,n,i,s])=>{let o=Fa(r,t),a=Fa(e,n);return{a:o,b:a,h:i,w:s}});function q1(r,t){let e=0;for(let n of bo){let i=n.b[0]-n.a[0],s=n.b[1]-n.a[1],o=r-n.a[0],a=t-n.a[1],l=Math.max(0,Math.min(1,(o*i+a*s)/Math.max(i*i+s*s,1e-5))),c=Math.hypot(o-i*l,a-s*l),u=n.h*Math.exp(-((c/n.w)**2));e=e+u-e*u}return e}function Qg(r,{lowPower:t=!1}={}){let e=document.createElement("canvas");e.className="map-canvas",r.prepend(e);let n=new Ao({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.25:1.75)),n.outputColorSpace=On,n.toneMapping=Ba;let i=new Pi,s=new je(30,1,.1,200),o=new dn;i.add(o);let a=1024,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,a,a),c.filter="blur(2px)",c.fillStyle="#fff",c.beginPath(),kd.forEach(([st,Y],b)=>{let[$,nt]=Fa(st,Y),et=($/Br+.5)*a,F=(nt/Br+.5)*a;b?c.lineTo(et,F):c.moveTo(et,F)}),c.closePath(),c.fill();let u=new Sc(l);u.colorSpace=Bi;let h={uMask:{value:u},uH:{value:0},uTime:{value:0},uSeg:{value:bo.map(st=>new Fe(st.a[0],st.a[1],st.b[0],st.b[1]))},uSegP:{value:bo.map(st=>new xt(st.h,st.w))}},d=`
    uniform vec4 uSeg[${bo.length}]; uniform vec2 uSegP[${bo.length}];
    float segd(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
    float relief(vec2 p){ float s = 0.0; for (int i = 0; i < ${bo.length}; i++){ float d = segd(p, uSeg[i].xy, uSeg[i].zw) / uSegP[i].y; float v = uSegP[i].x * exp(-d * d); s = s + v - s * v; } return s; }`,f=t?220:340,A=new pe(new jn(Br,Br,f,f).rotateX(-Math.PI/2),new he({uniforms:h,vertexShader:`
      ${xo}
      ${d}
      uniform sampler2D uMask; uniform float uH;
      varying float vH; varying vec3 vN; varying vec2 vUv; varying vec2 vP;
      float height(vec2 p){
        vec2 uv = vec2(p.x / ${Br.toFixed(2)} + 0.5, 0.5 - p.y / ${Br.toFixed(2)});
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
        vec3 north = vec3(0.04, 0.085, 0.12), mid = vec3(0.055, 0.085, 0.15), south = vec3(0.085, 0.11, 0.19);
        vec3 col = mix(north, mid, smoothstep(-6.0, -2.5, vP.y));
        col = mix(col, south, smoothstep(-1.5, 3.0, vP.y));
        float hh = vH / max(uH, 0.001);
        col = mix(col, vec3(0.2, 0.25, 0.36), smoothstep(0.3, 0.7, hh));
        float snowN = sin(vP.x * 9.0 + sin(vP.y * 7.0)) * 0.03;
        col = mix(col, vec3(0.93, 0.93, 0.95), smoothstep(0.92 + snowN, 0.98 + snowN, hh) * smoothstep(0.3, 0.75, n.y));
        col *= dif;
        float c = vH * 16.0;
        float d = min(fract(c), 1.0 - fract(c));
        float contour = 1.0 - smoothstep(0.0, fwidth(c) * 1.1, d);
        col = mix(col, col * 0.62, contour * 0.45 * smoothstep(0.02, 0.08, vH));
        float lon = vP.x / ${Hg.toFixed(4)} + ${kg.toFixed(2)}, lat = -vP.y + ${Hd.toFixed(2)};
        float gl = max(1.0 - smoothstep(0.0, fwidth(lon) * 1.2, min(fract(lon * 0.5), 1.0 - fract(lon * 0.5)) * 2.0),
                       1.0 - smoothstep(0.0, fwidth(lat) * 1.2, min(fract(lat * 0.5), 1.0 - fract(lat * 0.5)) * 2.0));
        col += vec3(0.7, 0.82, 1.0) * gl * 0.08;
        float edge = 1.0 - smoothstep(0.5, 0.6, m);
        col = mix(col, vec3(0.72, 0.84, 1.0), edge * 0.85);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.add(A);let g=.55;{let st=new Sa;kd.forEach(([nt,et],F)=>{let[ft,dt]=Fa(nt,et);F?st.lineTo(ft,-dt):st.moveTo(ft,-dt)});let Y=new Dc(st,{depth:g,bevelEnabled:!1,curveSegments:1});Y.rotateX(-Math.PI/2),Y.translate(0,-g-.02,0);let b=new he({vertexShader:"varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying float vY; void main(){ float t = clamp((vY + ${g.toFixed(3)}) / ${g.toFixed(3)}, 0.0, 1.0);
        vec3 c = mix(vec3(0.04, 0.07, 0.16), vec3(0.3, 0.38, 0.56), pow(t, 2.2)); c += vec3(0.7, 0.82, 1.0) * smoothstep(0.9, 1.0, t) * 0.6; gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),$=new tr({color:660008});o.add(new pe(Y,[$,b]))}let p=new pe(new jn(60,60).rotateX(-Math.PI/2),new he({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; varying vec2 vUv; void main(){ vP = position.xz; vUv = vec2(position.x / ${Br.toFixed(2)} + 0.5, 0.5 - position.z / ${Br.toFixed(2)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform sampler2D uMask; uniform float uTime; varying vec2 vP; varying vec2 vUv;
      void main(){
        vec2 g = vP * 2.2; vec2 f = abs(fract(g) - 0.5);
        float dotA = 1.0 - smoothstep(0.06, 0.12, length(f));
        float fade = 1.0 - smoothstep(4.0, 17.0, length(vP));
        float wave = 0.6 + 0.4 * sin(length(vP) * 1.6 - uTime * 1.2);
        float inside = (vUv.x > 0.0 && vUv.x < 1.0 && vUv.y > 0.0 && vUv.y < 1.0) ? texture2D(uMask, vUv).r : 0.0;
        vec3 c = vec3(0.62, 0.74, 1.0);
        float a = dotA * fade * 0.22 * wave * (1.0 - inside);
        gl_FragColor = vec4(c, a);
      }`}));p.position.y=-g-.02,o.add(p);let m=new dn;o.add(m);let M=new he({uniforms:{uColor:{value:new qt("#9cc0ff")},uTime:h.uTime},transparent:!0,depthWrite:!1,blending:Jn,side:zn,vertexShader:"varying float vY; void main(){ vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying float vY; void main(){ gl_FragColor = vec4(uColor, pow(1.0 - vY, 2.2) * 0.85); }"}),_=new Map;function x(st){m.clear(),_.clear(),st.forEach(Y=>{let[b,$]=Fa(Y.lon,Y.lat),nt=q1(b,$)+.04,et=new dn;et.position.set(b,nt,$);let F=new pe(new Rc(.018,.018,1,10,1,!0).translate(0,.5,0),M.clone());F.material.uniforms.uTime=h.uTime,F.scale.y=.8;let ft=new pe(new Ri(.07,16,12),new tr({color:Y.id==="rabat"?"#ff3d50":"#ffffff"})),dt=new pe(new Ic(.12,.15,40).rotateX(-Math.PI/2),new tr({color:"#9cc0ff",transparent:!0,depthWrite:!1,blending:Jn}));dt.position.y=.01,et.add(F,ft,dt),m.add(et),_.set(Y.id,{c:Y,grp:et,beam:F,head:ft,ring:dt,base:nt,scale:.8,phase:Math.random()*6})})}let B=new dn;o.add(B);let E=new pe(new Ri(.09,16,12),new tr({color:"#ffffff"}));E.visible=!1,o.add(E);let w=null,R=0;function N(st){B.clear(),w=null;let Y=st.map(ft=>_.get(ft)).filter(Boolean).map(ft=>ft.grp.position.clone());if(E.visible=Y.length>1,Y.length<2)return;let b=new Ea;for(let ft=0;ft<Y.length-1;ft++){let dt=Y[ft],P=Y[ft+1],S=dt.distanceTo(P),W=dt.clone().add(P).multiplyScalar(.5);W.y+=.35+S*.18,b.add(new Ma(dt,W,P))}let $=b.getSpacedPoints(Math.max(60,Y.length*50)),nt=new Float32Array($.length*3),et=new Float32Array($.length);$.forEach((ft,dt)=>{nt.set([ft.x,ft.y,ft.z],dt*3),et[dt]=dt/($.length-1)});let F=new Oe;F.setAttribute("position",new be(nt,3)),F.setAttribute("t",new be(et,1)),R=b.getLength(),B.add(new mo(F,new he({uniforms:{uTime:h.uTime,uLen:{value:R}},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform float uTime, uLen; varying float vT; void main(){ float dash = step(0.5, fract(vT * uLen * 2.2 - uTime * 1.4)); gl_FragColor = vec4(vec3(1.0, 0.28, 0.36), 0.35 + dash * 0.65); }"}))),w=b}let v={x:2.7,z:-4.3},y={az:.5,pol:.82,dist:15,taz:.5,tpol:.82,baseAz:.5,tx:v.x,tz:v.z,ttx:v.x,ttz:v.z},D=!1,T=1,I=1;function O(){let st=r.getBoundingClientRect();T=Math.max(1,st.width),I=Math.max(1,st.height),D=T<700,n.setSize(T,I,!1),s.aspect=T/I,s.updateProjectionMatrix();let Y=T/I;o.rotation.y=0,D?(y.baseAz=-.95,y.tpol=.62,y.dist=20.5):(y.baseAz=.5,y.tpol=.82,y.dist=Math.max(13,18.5/Math.min(Y,1.45))),y.taz=y.az=y.baseAz}let U=null;r.addEventListener("pointerdown",st=>{st.target.closest("button")||(U={x:st.clientX,y:st.clientY,az:y.taz,pol:y.tpol},r.setPointerCapture(st.pointerId),r.classList.add("grabbing"))}),r.addEventListener("pointermove",st=>{U&&(U.moved=Math.max(U.moved||0,Math.hypot(st.clientX-U.x,st.clientY-U.y)),y.taz=Math.max(y.baseAz-.9,Math.min(y.baseAz+.9,U.az-(st.clientX-U.x)*.005)),y.tpol=Math.max(.4,Math.min(1.15,U.pol-(st.clientY-U.y)*.004)))});let H=new Fc,G=new xt,rt=null,L=st=>{let Y=U;if(U=null,r.classList.remove("grabbing"),!Y||(Y.moved||0)>6||st.type!=="pointerup"||!rt)return;let b=r.getBoundingClientRect();G.set((st.clientX-b.left)/b.width*2-1,-((st.clientY-b.top)/b.height)*2+1),H.setFromCamera(G,s);let $=null,nt=1/0;_.forEach((et,F)=>{let ft=et.grp.getWorldPosition(new z),dt=H.ray.distanceToPoint(ft);dt<.45&&dt<nt&&(nt=dt,$=F)}),$&&rt($)};r.addEventListener("pointerup",L),r.addEventListener("pointercancel",L);let at=null,Rt=[],Lt=!1,Z=!1,J=0,ct=new z,K=new vo,ut=null;function gt(){if(requestAnimationFrame(gt),!Lt){K.getDelta();return}let st=Math.min(K.getDelta(),.05),Y=K.elapsedTime;h.uTime.value=Y,Z&&J<1&&(J=Math.min(1,J+st*.55)),h.uH.value=1.35*(1-Math.pow(1-J,3));let b=1-Math.exp(-st*4);y.az+=(y.taz+(U?0:Math.sin(Y*.15)*.04)-y.az)*b,y.pol+=(y.tpol-y.pol)*b,y.tx+=(y.ttx-y.tx)*b,y.tz+=(y.ttz-y.tz)*b;let $=new z(y.tx,0,y.tz).applyAxisAngle(new z(0,1,0),o.rotation.y);if(s.position.set($.x+Math.sin(y.az)*Math.sin(y.pol)*y.dist,Math.cos(y.pol)*y.dist,$.z+Math.cos(y.az)*Math.sin(y.pol)*y.dist),s.lookAt($.x,.2,$.z),_.forEach((nt,et)=>{let F=et===at,ft=Rt.includes(et),dt=F?1.9:ft?1.3:.75;nt.scale+=(dt-nt.scale)*b,nt.beam.scale.y=nt.scale*Math.min(1,J*1.5),nt.grp.position.y=nt.base*h.uH.value+.04;let P=(Y*.7+nt.phase)%1;nt.ring.scale.setScalar(1+P*(F?3:1.6)),nt.ring.material.opacity=(1-P)*(F?1:.55),nt.head.scale.setScalar(F?1.5:1)}),w&&E.visible){let nt=Y*.06*(10/Math.max(R,4))%1;E.position.copy(w.getPointAt(nt))}n.render(i,s),ut&&ut()}function vt(st){let Y=_.get(st);return Y?(ct.copy(Y.grp.position),ct.y+=.12,ct.applyMatrix4(o.matrixWorld).project(s),{x:(ct.x*.5+.5)*T,y:(-ct.y*.5+.5)*I,z:ct.z}):null}return O(),gt(),{setCities:x,setRoute:N,project:vt,resize:O,onFrame(st){ut=st},onPick(st){rt=st},select(st){at=st;let Y=_.get(st);Y&&(y.ttx=v.x+(Y.grp.position.x-v.x)*.35,y.ttz=v.z+(Y.grp.position.z-v.z)*.35)},setCircuit(st){Rt=st.slice(),N(st)},setVisible(st){Lt=st,st&&(Z=!0)}}}var Gg=["rabat","marrakech","fes","merzouga","casablanca","tanger","agadir","essaouira","ouarzazate","chefchaouen","atlas","dakhla"],J1=["rabat","fes","merzouga","ouarzazate","marrakech"],Vg=1.25,K1=68;function Wg({lowPower:r,prefill:t}){let e=document.getElementById("map3d"),n=document.querySelector(".city"),i=e.querySelector(".map-labels"),s=document.querySelector(".circuit-steps"),o=document.querySelector(".circuit-count"),a=document.querySelector(".c-km"),l=document.querySelector(".c-h"),c=document.querySelector(".c-n"),u=Object.fromEntries(Mo.map(E=>[E.id,E])),h=u.rabat,d=null;try{d=Qg(e,{lowPower:r})}catch(E){console.warn("Carte 3D indisponible",E),e.classList.add("no-3d")}d?.setCities(Mo),d?.onPick(E=>_(E));let f=new Map;Mo.forEach(E=>{let w=document.createElement("button");w.type="button",w.className="mlabel",w.innerHTML=`<i>+</i><span class="n">${E.name}</span>`,w.setAttribute("aria-label",`${E.name} : afficher l'\xE9tape`),w.addEventListener("click",()=>_(E.id)),i.append(w),f.set(E.id,{el:w,i:w.querySelector("i"),w:0,compact:!1,x:-999,y:-999})});let A=()=>f.forEach(E=>{E.el.classList.remove("compact"),E.w=E.el.offsetWidth||90,E.compact=!1});document.fonts?.ready.then(A),window.addEventListener("resize",()=>{d?.resize(),A()}),A();let g=null,p=[],m="D\xE9couverte";d?.onFrame(()=>{let E=[];[...Gg].sort((R,N)=>M(N)-M(R)).forEach(R=>{let N=f.get(R),v=d.project(R);if(!v)return;let y=Math.round(v.x),D=Math.round(v.y),T={l:y-N.w/2-4,r:y+N.w/2+4,t:D-44,b:D-8},O=E.some(U=>!(T.r<U.l||T.l>U.r||T.b<U.t||T.t>U.b))&&R!==g;O!==N.compact&&(N.compact=O,N.el.classList.toggle("compact",O)),O||E.push(T),(y!==N.x||D!==N.y)&&(N.x=y,N.y=D,N.el.style.transform=`translate3d(${y}px, ${D}px, 0) translate(-50%, -130%)`)})});let M=E=>(E===g?3:p.includes(E)?2:1)*100-Gg.indexOf(E);new IntersectionObserver(([E])=>d?.setVisible(E.isIntersecting),{rootMargin:"150px"}).observe(e);function _(E){g=E;let w=u[E];d?.select(E),f.forEach((v,y)=>v.el.classList.toggle("on",y===E));let R=p.includes(E),N=E==="rabat"?"Point de d\xE9part":`${vs(gs(h,w)*Vg)} km`;n.innerHTML=`
      <span class="city-k">\xC9tape \xB7 ${String(Mo.indexOf(w)+1).padStart(2,"0")} / ${Mo.length}</span>
      <h3>${w.name}</h3>
      <p class="city-tag">${w.tag}</p>
      <p>${w.text}</p>
      <ul>${w.exp.map(v=>`<li>${v}</li>`).join("")}</ul>
      <div class="city-facts">
        <div><small>S\xE9jour</small><b>${w.nights} nuit${w.nights>1?"s":""}</b></div>
        <div><small>Saison</small><b>${w.season}</b></div>
        <div><small>Depuis Rabat</small><b>${N}</b></div>
      </div>
      <button type="button" class="btn ${R?"btn-glass":"btn-sand"} btn-block city-add">${R?"Retirer du circuit":"+ Ajouter au circuit"}</button>`,n.querySelector(".city-add").addEventListener("click",()=>x(E)),Yt.fromTo(n.children,{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.04,ease:"power3.out"})}function x(E){p=p.includes(E)?p.filter(w=>w!==E):[...p,E],B(),E===g&&_(E)}function B(){if(d?.setCircuit(p),f.forEach((R,N)=>{let v=p.indexOf(N);R.el.classList.toggle("in",v>=0),R.i.textContent=v>=0?v+1:"+"}),o.textContent=`${p.length} \xE9tape${p.length>1?"s":""}`,!p.length){s.innerHTML='<li class="empty">Ajoutez des \xE9tapes depuis la carte pour tracer votre route.</li>',a.textContent=l.textContent=c.textContent="\u2014";return}s.innerHTML=p.map(R=>`<li>${u[R].name}<button type="button" data-rm="${R}" aria-label="Retirer ${u[R].name}">\xD7</button></li>`).join("");let E=0;for(let R=1;R<p.length;R++)E+=gs(u[p[R-1]],u[p[R]])*Vg;let w=p.reduce((R,N)=>R+u[N].nights,0);a.textContent=p.length>1?`${vs(E)} km`:"\u2014",l.textContent=p.length>1?So(E/K1):"\u2014",c.textContent=`${w+1} jours`}return s.addEventListener("click",E=>{let w=E.target.closest("[data-rm]");w&&x(w.dataset.rm)}),document.querySelectorAll(".circuit-style .pill").forEach(E=>E.addEventListener("click",()=>{m=E.dataset.style,document.querySelectorAll(".circuit-style .pill").forEach(w=>w.classList.toggle("on",w===E))})),document.querySelector('[data-act="circuit-clear"]').addEventListener("click",()=>{p=[],B(),g&&_(g)}),document.querySelector('[data-act="circuit-classic"]').addEventListener("click",()=>{p=J1.slice(),B(),_("merzouga")}),document.querySelector('[data-act="circuit-quote"]').addEventListener("click",()=>{let E=p.length?p.map(R=>u[R].name).join(" \u2192 "):"\xE0 composer avec vous",w=p.length>1?` (environ ${a.textContent} de route, ${c.textContent})`:"";t("Voyage sur-mesure",`Bonjour, je souhaite un circuit \xAB ${m} \xBB au Maroc : ${E}${w}.
Dates souhait\xE9es : 
Nombre de voyageurs : 
Merci de me proposer un programme et un devis.`)}),_("rabat"),B(),{resize:()=>d?.resize()}}var Ua=r=>r.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim(),Vc=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,Xg=(r,t)=>{let e=new Date(r);return e.setDate(e.getDate()+t),e},Yg=r=>r?new Date(`${r}T12:00`).toLocaleDateString("fr-FR",{day:"2-digit",month:"short"}):"",qg=r=>r?new Date(`${r}T12:00`).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"";function Z1(r){let t=2166136261;for(let e=0;e<r.length;e++)t^=r.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Jg({prefill:r}){let t=document.getElementById("ticket"),e=document.getElementById("pass"),n=D=>e.querySelector(D),i=new Map;Ug.forEach(([D,T,I,O,U])=>i.set(D,{code:D,city:T,sub:`${I} \xB7 Maroc`,lat:O,lon:U,ma:!0})),Ng.forEach(([D,T,I,O,U])=>{i.has(D)||i.set(D,{code:D,city:T,sub:I,lat:O,lon:U,ma:I==="Maroc"})});let s=[...i.values()],o=t.querySelector('[name="from"]'),a=(D,T)=>`<optgroup label="${D}">${T.map(I=>`<option value="${I.code}">${I.city} \xB7 ${I.code}</option>`).join("")}</optgroup>`;o.innerHTML=a("Maroc",s.filter(D=>D.ma))+a("International",s.filter(D=>!D.ma)),o.value="RBA";let l=i.get("RBA"),c=i.get("CDG"),u=1,h=t.querySelector('[name="to"]'),d=document.getElementById("t-sugg"),f=t.querySelector('[name="out"]'),A=t.querySelector('[name="back"]'),g=new Date;f.min=A.min=Vc(g),f.value=Vc(Xg(g,21)),A.value=Vc(Xg(g,28));let p=[],m=0;function M(){let D=Ua(h.value);p=s.filter(T=>T.code!==l.code&&(!D||Ua(T.city).includes(D)||Ua(T.sub).includes(D)||T.code.toLowerCase()===D)).slice(0,7),m=0,d.innerHTML=p.map((T,I)=>`<li role="option" data-code="${T.code}" class="${I===m?"on":""}"><div>${T.city}<br><span>${T.sub}</span></div><b>${T.code}</b></li>`).join(""),d.hidden=!p.length}function _(D){D&&(c=D,h.value=D.city,d.hidden=!0,E(!0))}h.addEventListener("focus",()=>{h.select(),M()}),h.addEventListener("input",M),h.addEventListener("keydown",D=>{d.hidden||(D.key==="ArrowDown"||D.key==="ArrowUp"?(D.preventDefault(),m=(m+(D.key==="ArrowDown"?1:-1)+p.length)%p.length,[...d.children].forEach((T,I)=>T.classList.toggle("on",I===m))):D.key==="Enter"?(D.preventDefault(),_(p[m])):D.key==="Escape"&&(d.hidden=!0))}),d.addEventListener("pointerdown",D=>{let T=D.target.closest("li");T&&(D.preventDefault(),_(i.get(T.dataset.code)))}),h.addEventListener("blur",()=>{setTimeout(()=>{d.hidden=!0;let D=Ua(h.value),T=s.find(I=>Ua(I.city)===D||I.code.toLowerCase()===D);T&&T.code!==c.code?_(T):h.value=c.city},120)}),o.addEventListener("change",()=>{l=i.get(o.value),l.code===c.code&&_(s.find(D=>D.code==="CDG")),E(!0)}),t.querySelector(".t-swap").addEventListener("click",()=>{[l,c]=[c,l],o.value=l.code,h.value=c.city,E(!0)}),f.addEventListener("change",()=>{A.min=f.value||Vc(g),A.value&&A.value<f.value&&(A.value=""),E()}),A.addEventListener("change",()=>E()),t.querySelectorAll("[data-step]").forEach(D=>D.addEventListener("click",()=>{u=Math.max(1,Math.min(9,u+Number(D.dataset.step))),t.querySelector('output[name="pax"]').textContent=u,E()})),t.querySelectorAll('[name="cabin"]').forEach(D=>D.addEventListener("change",()=>E()));let x=()=>t.querySelector('[name="cabin"]:checked').value,B=n(".barcode");function E(D=!1){n(".p-from").textContent=l.code,n(".p-from-city").textContent=l.city,n(".p-to").textContent=c.code,n(".p-to-city").textContent=c.city,n(".p-cabin").textContent=x(),n(".p-out").textContent=Yg(f.value)||"\u2014",n(".p-back").textContent=A.value?Yg(A.value):"Aller simple",n(".p-pax").textContent=u;let T=gs(l,c);n(".p-km").textContent=`${vs(T)} km`,n(".p-time").textContent=`\u2248 ${So(T/820+.5)}`;let I=Z1(`${l.code}${c.code}${f.value}${A.value}${u}${x()}`);n(".p-ref").textContent=`ALT-${1e3+I%9e3}`;let O=0,U=I||1,H="";for(;O<198;){U=U*1103515245+12345>>>0;let G=1+(U>>>16)%3,rt=1+(U>>>8)%3;H+=`<rect x="${O}" y="0" width="${G}" height="40" />`,O+=G+rt}B.innerHTML=H,e.classList.remove("stamped"),D&&Yt.fromTo(e.querySelectorAll(".pass-route b"),{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.5,stagger:.06,ease:"back.out(2)"})}E();let w=n(".pass-path path"),R=n(".pass-plane"),N=w.getTotalLength(),v=!1,y=D=>{if(!v)return;let T=w.getPointAtLength(D/1e3*.16%1*N);R.setAttribute("cx",T.x.toFixed(1)),R.setAttribute("cy",T.y.toFixed(1)),requestAnimationFrame(y)};new IntersectionObserver(([D])=>{let T=v;v=D.isIntersecting,v&&!T&&requestAnimationFrame(y)}).observe(e),t.addEventListener("submit",D=>{if(D.preventDefault(),!t.reportValidity())return;e.offsetWidth,e.classList.add("stamped");let T=`${u} passager${u>1?"s":""}`,I=`Bonjour, je souhaite r\xE9server un billet ${l.city} (${l.code}) \u2192 ${c.city} (${c.code}).
Aller : ${qg(f.value)}
${A.value?`Retour : ${qg(A.value)}`:"Aller simple"}
${T}, classe ${x()}.
Merci de me proposer les meilleures options.`;setTimeout(()=>r("Billetterie",I),1100)})}function Kg({reducedMotion:r,lenis:t}){let e=document.getElementById("ring"),n=e.querySelector(".ring"),i=document.querySelector(".ring-title"),s=document.querySelector(".ring-cat"),o=document.querySelector(".lightbox"),a={rot:0},l=[],c=[],u=0,h=0,d=0,f=300,A=-1,g=!1,p=0,m=T=>((T+180)%360+360)%360-180;function M(){f=Math.round(Math.max(210,Math.min(360,innerWidth*(innerWidth<700?.62:.24)))),e.style.setProperty("--cw",`${f}px`),d=(f/2+(innerWidth<700?14:26))/Math.tan(Math.PI/u),c.forEach((T,I)=>{T.style.transform=`rotateY(${I*h}deg) translateZ(${d}px)`})}function _(T){let I=T==="all"?La:La.filter(O=>O.cat===T);for(l=I.slice();l.length<12;)l=l.concat(I);n.innerHTML="",c=l.map((O,U)=>{let H=document.createElement("button");return H.type="button",H.className="card3d",H.dataset.i=U,H.setAttribute("aria-label",`${O.title}, ${Gc[O.cat]} : agrandir`),H.innerHTML=`<img src="${O.img}" alt="" decoding="async" draggable="false"><span>${O.title}</span>`,n.append(H),H}),u=l.length,h=360/u,a.rot=0,A=-1,M(),x(),Yt.fromTo(c,{opacity:0},{opacity:1,duration:.8,stagger:.015})}function x(){n.style.transform=`translateZ(${-d}px) rotateY(${-a.rot}deg)`,c.forEach((I,O)=>{let U=Math.abs(m(O*h-a.rot)),H=U>95?0:Math.pow(Math.max(0,Math.cos(U*Math.PI/180)),.7);I.style.opacity=H.toFixed(3),I.style.visibility=H<.01?"hidden":"visible",I.style.filter=`brightness(${(.45+.55*H).toFixed(3)})`});let T=(Math.round(a.rot/h)%u+u)%u;if(T!==A){A=T;let I=l[T];i.textContent=I.title,s.textContent=Gc[I.cat],Yt.fromTo([i,s],{opacity:.2,y:6},{opacity:1,y:0,duration:.45,ease:"power2.out",overwrite:!0})}}let B=(T,I=1.1)=>Yt.to(a,{rot:Math.round(T/h)*h,duration:I,ease:"power3.out",onUpdate:x,overwrite:!0}),E=T=>{p=performance.now(),B(Math.round(a.rot/h)*h+T*h,.9)},w=null;e.addEventListener("pointerdown",T=>{T.target.closest(".ring-nav")||T.button>0||(Yt.killTweensOf(a),w={x:T.clientX,y:T.clientY,rot:a.rot,lx:T.clientX,v:0,moved:0,card:T.target.closest(".card3d"),id:T.pointerId,captured:!1})}),e.addEventListener("pointermove",T=>{if(!w)return;let I=T.clientX-w.x;w.moved=Math.max(w.moved,Math.abs(I)),!w.captured&&w.moved>6&&(e.setPointerCapture(w.id),w.captured=!0);let O=h/(f*.9);a.rot=w.rot-I*O,w.v=-(T.clientX-w.lx)*O,w.lx=T.clientX,x()});let R=T=>{if(!w)return;let I=w;if(w=null,p=performance.now(),T.type==="pointercancel"){B(a.rot);return}if(I.moved<6){I.card?y(Number(I.card.dataset.i)):B(a.rot);return}B(a.rot+I.v*14)};e.addEventListener("pointerup",R),e.addEventListener("pointercancel",R),e.addEventListener("click",T=>{T.target.closest(".card3d")&&T.detail===0&&y(Number(T.target.closest(".card3d").dataset.i))}),e.querySelector(".prev").addEventListener("click",()=>E(-1)),e.querySelector(".next").addEventListener("click",()=>E(1)),e.addEventListener("keydown",T=>{T.key==="ArrowLeft"&&(T.preventDefault(),E(-1)),T.key==="ArrowRight"&&(T.preventDefault(),E(1)),T.key==="Enter"&&T.target===e&&y(A)}),new IntersectionObserver(([T])=>{g=T.isIntersecting},{threshold:.3}).observe(e),r||setInterval(()=>{g&&!w&&o.hidden&&performance.now()-p>4500&&!Yt.isTweening(a)&&B(a.rot+h,1.4)},3200),document.querySelectorAll(".filters .pill").forEach(T=>T.addEventListener("click",()=>{document.querySelectorAll(".filters .pill").forEach(I=>I.classList.toggle("on",I===T)),p=performance.now(),Yt.to(c,{opacity:0,duration:.25,onComplete:()=>_(T.dataset.cat)})}));let N=o.querySelector("img"),v=o.querySelector("figcaption");function y(T){let I=l[T];if(!I)return;N.src=I.img,N.alt=I.title,v.innerHTML="",v.append(document.createTextNode(I.title));let O=document.createElement("small");O.textContent=Gc[I.cat],v.append(O),o.hidden=!1,t?.stop(),Yt.fromTo(o,{opacity:0},{opacity:1,duration:.35}),Yt.fromTo(o.querySelector("figure"),{scale:.92,y:20},{scale:1,y:0,duration:.6,ease:"expo.out"}),o.querySelector(".lb-close").focus()}function D(){Yt.to(o,{opacity:0,duration:.25,onComplete:()=>{o.hidden=!0,t?.start(),e.focus({preventScroll:!0})}})}o.addEventListener("click",T=>{(T.target===o||T.target.closest(".lb-close"))&&D()}),document.addEventListener("keydown",T=>{T.key==="Escape"&&!o.hidden&&D()}),window.addEventListener("resize",()=>{M(),x()}),_("all")}var Zg={lat:34.02,lon:-6.84};function jg({world:r,prefill:t}){let e=r.globe,n=document.getElementById("globe-stage"),i=n.querySelector(".globe-labels"),s=document.querySelector(".dest"),o=document.querySelector(".dest-bar");e.setDestinations(Eo),e.attach(n);let a=Eo.map(f=>{let A=document.createElement("button");return A.type="button",A.className="glabel",A.textContent=f.name,A.addEventListener("click",()=>h(f.id)),i.append(A),{d:f,el:A,o:-1}}),l=document.createElement("span");l.className="glabel home",l.textContent="Rabat \xB7 Altitude",i.append(l),a.push({d:Zg,el:l,o:-1}),o.innerHTML=Eo.map(f=>`<button type="button" class="pill" data-id="${f.id}">${f.name}</button>`).join(""),o.addEventListener("click",f=>{let A=f.target.closest("[data-id]");A&&h(A.dataset.id)});function c(){s.innerHTML=`
      <span class="dest-k">Depuis Rabat \xB7 5 continents</span>
      <h3>O\xF9 allons-nous ?</h3>
      <p>Voyages d'agr\xE9ment, Omra, voyages d'affaires et d\xE9l\xE9gations : choisissez une destination sur le globe, ou faites-le tourner.</p>
      <div class="dest-facts"><div><b>${Eo.length}</b><small>Destinations phares</small></div><div><b>1997</b><small>Depuis</small></div><div><b>24/7</b><small>Suivi de dossier</small></div></div>`}let u=null;function h(f){let A=Eo.find(p=>p.id===f);if(!A)return;u=f,e.focusOn(A.lat,A.lon),e.setActive(f),a.forEach(p=>p.el.classList.toggle("on",p.d.id===f)),o.querySelectorAll(".pill").forEach(p=>p.classList.toggle("on",p.dataset.id===f));let g=gs(Zg,A);s.innerHTML=`
      <span class="dest-k">${A.region} \xB7 ${A.kind}</span>
      <h3>${A.name}</h3>
      <p>${A.text}</p>
      <div class="dest-facts"><div><b>${vs(g)} km</b><small>Depuis Rabat</small></div><div><b>\u2248 ${So(g/820+.5)}</b><small>De vol, hors escale</small></div></div>
      <button type="button" class="btn btn-sand btn-sm dest-go">Demander ce voyage \u2192</button>`,s.querySelector(".dest-go").addEventListener("click",()=>t("Voyage sur-mesure",`Bonjour, je souhaite organiser un voyage \xE0 destination de ${A.name} (${A.kind.toLowerCase()}) au d\xE9part du Maroc.
Dates souhait\xE9es : 
Nombre de voyageurs : 
Merci de me faire une proposition.`)),Yt.fromTo(s.children,{opacity:0,y:12},{opacity:1,y:0,duration:.55,stagger:.04,ease:"power3.out"})}c();let d=!0;return function(A){let g=A.ga>.02;if(g!==d&&(d=g,i.style.display=g?"":"none"),!g)return;let p=n.getBoundingClientRect();p.bottom<0||p.top>innerHeight||a.forEach(m=>{let M=e.project(m.d.lat,m.d.lon),_=Math.max(0,Math.min(1,(M.facing-.08)/.25))*A.ga,x=Math.round(_*20)/20;x!==m.o&&(m.o=x,m.el.style.opacity=x,m.el.style.pointerEvents=x>.3?"auto":"none"),m.el.style.transform=`translate3d(${(M.x-p.left).toFixed(1)}px, ${(M.y-p.top).toFixed(1)}px, 0) translate(-50%, -150%)`})}}Yt.registerPlugin(Jt);"scrollRestoration"in history&&(history.scrollRestoration="manual");var qc=r=>window.matchMedia(r).matches,Jc=qc("(prefers-reduced-motion: reduce)"),j1=qc("(max-width: 900px)"),e0=j1||qc("(pointer: coarse)")||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Re=(r,t=document)=>t.querySelector(r),Pr=(r,t=document)=>[...t.querySelectorAll(r)],Wc=(()=>{let r=Re(".loader-bar span"),t=Re(".loader-pct"),e=0,n=0,i=!1,s,o=new Promise(c=>{s=c}),a=performance.now(),l=()=>{let c=Math.min(1,(performance.now()-a)/1400);if(n+=(Math.min(e,c)-n)*.12,e>=1&&c>=1&&n>.985&&(n=1),r.style.width=`${n*100}%`,t.textContent=`${Math.round(n*100)} %`,n>=1&&!i){i=!0,s();return}i||requestAnimationFrame(l)};return requestAnimationFrame(l),setTimeout(()=>{e=1},8e3),{add:c=>{e=Math.min(1,e+c)},finished:o}})(),xi=null;Jc||(xi=new Cl({lerp:.085,wheelMultiplier:.9,touchMultiplier:1.4}),xi.on("scroll",Jt.update),Yt.ticker.add(r=>xi.raf(r*1e3)),Yt.ticker.lagSmoothing(0),xi.stop());function Wd(r,t){let e=typeof r=="string"?Re(r):r;e&&(aS(),xi?xi.scrollTo(e,{duration:1.8,easing:n=>1-Math.pow(1-n,4),onComplete:t}):(e.scrollIntoView({behavior:"auto"}),t?.()))}document.addEventListener("click",r=>{let t=r.target.closest('a[href^="#"]');if(!t)return;let e=t.getAttribute("href");e.length<2||(r.preventDefault(),Wd(e))});var Je=null;try{Je=Rg(Re("#world"),{lowPower:e0,reducedMotion:Jc}),document.body.classList.add("cabin")}catch(r){console.warn("WebGL indisponible",r),document.body.classList.add("no-webgl")}var Yd=Pr("main > .sec"),Qd=Yd.map(r=>Number(r.dataset.alt)||0),Co=[];function Gd(){let r=innerHeight,t=document.documentElement.scrollHeight-r;Co=Yd.map(e=>{let n=e.getBoundingClientRect(),i=n.top+scrollY,s=i+n.height,o=i+r*.5,a=s-r*.5;return o>a&&(o=a=(i+s)/2),a=Math.min(a,t+r*.5),o=Math.min(o,a),[o,a]})}function n0(r){let t=r+innerHeight*.5;if(t<=Co[0][1])return 0;for(let e=0;e<Co.length;e++){let[n,i]=Co[e];if(t>=n&&t<=i)return e;let s=Co[e+1];if(s&&t>i&&t<s[0])return e+(t-i)/(s[0]-i)}return Co.length-1}var $1=Re(".alti"),tS=Re(".alti-val"),eS=Re(".alti-fill"),nS=Re(".alti-place"),iS=Re(".alti-coord"),rS=Math.log(35786001);function sS(r){let t=Math.max(0,Math.min(Qd.length-2,Math.floor(r))),e=r-t,n=Math.log(Qd[t]+1),i=Math.log(Qd[t+1]+1);return Math.exp(n+(i-n)*Math.min(1,Math.max(0,e)))-1}var oS=r=>(r>=1e5?`${Math.round(r/1e3).toLocaleString("fr-FR")} km`:`${Math.round(r).toLocaleString("fr-FR")} m`).replace(/[  ]/g,"\u2009"),$g=-1;function i0(r){let t=sS(r);tS.textContent=oS(t),eS.style.height=`${Math.log(t+1)/rS*100}%`;let e=Math.round(r);if(e!==$g){$g=e;let n=Yd[e];nS.textContent=n.dataset.place,iS.textContent=n.dataset.coord,Pr(".nav-links a").forEach(i=>i.classList.toggle("on",i.getAttribute("href")===`#${n.id}`))}}var Yc=Re("#nav"),Xd=Re(".burger"),Na=Re("#menu");function aS(){Na.hidden||(Na.hidden=!0,Xd.setAttribute("aria-expanded","false"),xi?.start())}Xd.addEventListener("click",()=>{let r=Na.hidden;Na.hidden=!r,Xd.setAttribute("aria-expanded",String(r)),r?(xi?.stop(),Yt.from(Pr("#menu nav a"),{y:30,opacity:0,stagger:.05,duration:.6,ease:"power3.out"})):xi?.start()});var lS=Re("#partenaires"),Vd=0,r0=!1,s0=!1,t0=!1,er={navP:!1,altiP:!1,cabin:!!Je},cS=Re(".cursor");function o0(){Yc.classList.toggle("light",er.navP||er.cabin),$1.classList.toggle("light",er.altiP||er.cabin),cS.classList.toggle("dark",er.cabin)}function a0(){let r=r0||s0;r!==t0&&(t0=r,Je?.pause(r))}function Xc(){let r=scrollY;Yc.classList.toggle("scrolled",r>40),Yc.classList.toggle("hide",r>700&&r>Vd+2&&Na.hidden),r<Vd-2&&Yc.classList.remove("hide"),Vd=r;let t=lS.getBoundingClientRect();er.navP=t.top<40&&t.bottom>40,er.altiP=t.top<innerHeight/2&&t.bottom>innerHeight/2,o0(),Je?.setWindow(r/(innerHeight*.78)),r0=t.top<=0&&t.bottom>=innerHeight,a0();let e=n0(r);Je?.setStage(e),Je||i0(e)}function uS(){let r=Yt.timeline({paused:!0,delay:.1});r.fromTo(".hero-title .line > span",{yPercent:110,y:0},{yPercent:0,duration:1.5,stagger:.12,ease:"expo.out"}).to(".hero .reveal",{opacity:1,y:0,duration:1.1,stagger:.1,ease:"power3.out"},.35).add(()=>Re(".hero-title").classList.add("done"),1.9).from(".hero-foot",{opacity:0,duration:1},.8).from(".nav",{opacity:0,y:-20,duration:1,ease:"power3.out",clearProps:"transform,opacity"},.2).from(".alti",{opacity:0,duration:1.2,ease:"power2.out",clearProps:"opacity"},.5),Je&&(Yt.to(".hero-inner",{y:-110,opacity:0,ease:"none",scrollTrigger:{trigger:"#accueil",start:"top top",end:()=>`+=${innerHeight*.62}`,scrub:!0}}),Yt.to(".hero-foot",{opacity:0,ease:"none",scrollTrigger:{trigger:"#accueil",start:"top top",end:()=>`+=${innerHeight*.25}`,scrub:!0}})),Pr(".sec:not(.hero) .h2").forEach(i=>{let s=zd(i);Yt.set(s,{yPercent:110}),Jt.create({trigger:i,start:"top 88%",once:!0,onEnter:()=>Yt.to(s,{yPercent:0,duration:1.2,stagger:.045,ease:"expo.out",onComplete:()=>i.classList.add("done")})})});let t=Re(".manifesto"),e=zd(t,"w");Yt.to(e.map(i=>i.parentNode),{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:t,start:"top 78%",end:"bottom 42%",scrub:.6}});let n=Pr(".sec:not(.hero) .eyebrow, .sec:not(.hero) .lead, .stat, .values-title, .values-list li, .ticks li, .coords li, .billet-widget, .circuit, .contact-form, .maroc-stage, .filters");return Yt.set(n,{opacity:0,y:36}),Jt.batch(n,{start:"top 90%",once:!0,onEnter:i=>Yt.to(i,{opacity:1,y:0,duration:1.1,stagger:.07,ease:"power3.out",overwrite:!0})}),Pr("[data-count]").forEach(i=>{let s=Number(i.dataset.count),o=i.hasAttribute("data-raw"),a=i.dataset.suffix||"",l={v:o?s-60:0},c=u=>(o?String(Math.round(u)):Math.round(u).toLocaleString("fr-FR").replace(/[  ]/g,"\u2009"))+a;i.textContent=c(l.v),Jt.create({trigger:i,start:"top 92%",once:!0,onEnter:()=>Yt.to(l,{v:s,duration:2.2,ease:"power3.out",onUpdate:()=>{i.textContent=c(l.v)}})})}),r}function hS(){let r=Re(".services-track"),t=Re(".services-progress span"),e=Pr(".svc");Jt.create({trigger:"#services",start:"top 70%",once:!0,onEnter:()=>e.forEach((i,s)=>setTimeout(()=>i.classList.add("in"),s*160))}),Yt.matchMedia().add("(min-width: 901px)",()=>{let i=()=>Math.max(0,r.scrollWidth-innerWidth);Yt.to(r,{x:()=>-i(),ease:"none",scrollTrigger:{trigger:".services-pin",start:"top top",end:()=>`+=${i()}`,pin:!0,scrub:.8,invalidateOnRefresh:!0,anticipatePin:1,onUpdate:s=>{t.style.width=`${s.progress*100}%`}}})})}function fS(){let r=Array.from({length:61},(e,n)=>String(n+1).padStart(2,"0")),t=[r.slice(0,31),r.slice(31)];Pr(".marquee-row").forEach((e,n)=>{let i=t[n].map(s=>`<div class="logo"><img src="images/partners/${s}.webp" alt="Logo partenaire" loading="lazy" decoding="async"></div>`).join("");e.innerHTML=i+i.replace(/alt="Logo partenaire"/g,'alt="" aria-hidden="true"')})}function dS(){let r=Re(".sound"),t=Fg();return r.addEventListener("click",()=>{let e=t.toggle();r.setAttribute("aria-pressed",String(e)),r.setAttribute("aria-label",e?"Couper l'ambiance sonore":"Activer l'ambiance sonore"),r.querySelector("span").textContent=e?"Son on":"Son"}),t}function pS(){if(!Je)return{open(){}};let r=Re(".win-hit"),t=Re(".win-hint"),e={v:1},n=u=>{e.v=Math.max(0,Math.min(1,u)),Je.setShade(e.v)},i=(u,h=1.1)=>Yt.to(e,{v:u,duration:h,ease:"power3.inOut",overwrite:!0,onUpdate:()=>n(e.v)}),s=!1,o=()=>{s||(s=!0,t.classList.remove("show"))};function a(){let u=Je.windowRect,h=u.bez*.5;Object.assign(r.style,{left:`${u.cx-u.hw-h}px`,top:`${u.cy-u.hh-h}px`,width:`${(u.hw+h)*2}px`,height:`${(u.hh+h)*2}px`,borderRadius:`${u.r+h}px`}),Object.assign(t.style,{left:`${u.cx}px`,top:`${u.cy+u.hh+u.bez+(innerWidth<900?-16:16)}px`}),document.documentElement.style.setProperty("--win-bottom",`${Math.round(u.cy+u.hh+u.bez)}px`)}a(),window.addEventListener("resize",a);let l=null;r.addEventListener("pointerdown",u=>{l={y:u.clientY,v:e.v,moved:!1,mouse:u.pointerType==="mouse",id:u.pointerId},l.mouse&&(r.setPointerCapture(u.pointerId),Yt.killTweensOf(e))}),r.addEventListener("pointermove",u=>{if(!l||!l.mouse)return;let h=u.clientY-l.y;Math.abs(h)>4&&(l.moved=!0),l.moved&&(n(l.v+h/(Je.windowRect.hh*1.9)),o())});let c=()=>{if(!l)return;let u=l;l=null,u.moved?e.v<.04&&i(0,.3):(i(e.v>.5?.05:1),o())};return r.addEventListener("pointerup",c),r.addEventListener("pointercancel",()=>{l=null}),r.addEventListener("click",u=>{u.detail===0&&(i(e.v>.5?.05:1),o())}),{open(){Jc?n(.05):Yt.to(e,{v:.05,duration:1.9,delay:.45,ease:"power3.inOut",onUpdate:()=>n(e.v)}),setTimeout(()=>{!s&&scrollY<40&&t.classList.add("show")},2600),window.addEventListener("scroll",o,{once:!0,passive:!0})},sync(u){let h=u<.12;r.classList.toggle("off",!h),r.tabIndex=h?0:-1}}}function AS(){Je&&(window.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&Je.setPointer(r.clientX/innerWidth*2-1,r.clientY/innerHeight*2-1)},{passive:!0}),window.DeviceOrientationEvent&&qc("(pointer: coarse)")&&window.addEventListener("deviceorientation",r=>{r.gamma!=null&&Je.setPointer(Math.max(-1,Math.min(1,r.gamma/30)),Math.max(-1,Math.min(1,(r.beta-45)/30)))},{passive:!0}))}async function mS(){window.scrollTo(0,0),Dg(),fS();let t=zg({scrollTo:Wd}).prefill;Wg({lowPower:e0,prefill:t}),Jg({prefill:t}),Kg({reducedMotion:Jc,lenis:xi});let e=dS();AS();let n=Re(".cloud-pass"),i=Re(".vignette"),s=pS();if(Je){let l=jg({world:Je,prefill:t}),c=-1;Je.onFrame((u,h)=>{if(i0(h),l(u),n.style.opacity=(h<5.8&&u.win>.9?Math.max(0,1-Math.abs(u.y-1900)/170)*.72:0).toFixed(3),e.setStage(h),Math.abs(u.win-c)>.002||u.win===1&&c!==1){c=u.win,i.style.opacity=Math.min(1,u.win*1.4).toFixed(3);let d=u.win<.5;d!==er.cabin&&(er.cabin=d,o0()),s.sync(u.win)}}),Je.start()}(document.fonts?.ready||Promise.resolve()).then(()=>Wc.add(.4)),requestAnimationFrame(()=>requestAnimationFrame(()=>Wc.add(.4)));let o=La.slice(0,4).map(l=>new Promise(c=>{let u=new Image;u.onload=u.onerror=c,u.src=l.img}));Promise.all(o).then(()=>Wc.add(.2)),hS();let a=uS();Ig(),Lg(),Jt.addEventListener("refresh",()=>{Gd(),Xc()}),window.addEventListener("scroll",Xc,{passive:!0}),window.addEventListener("resize",()=>{Gd(),Xc()}),document.addEventListener("visibilitychange",()=>{s0=document.hidden,a0()}),await Wc.finished,document.body.classList.remove("is-loading"),a.play(),scrollY<40?s.open():Je?.setShade(.05),xi?.start(),Jt.refresh(),Gd(),Xc(),Je?.jump(n0(scrollY)),location.hash.length>1&&Re(location.hash)&&setTimeout(()=>Wd(location.hash),400)}mS();})();
