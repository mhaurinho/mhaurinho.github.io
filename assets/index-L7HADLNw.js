(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var sd={exports:{}},Uo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L0;function OS(){if(L0)return Uo;L0=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:c}}return Uo.Fragment=e,Uo.jsx=i,Uo.jsxs=i,Uo}var O0;function PS(){return O0||(O0=1,sd.exports=OS()),sd.exports}var $=PS(),od={exports:{}},at={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P0;function IS(){if(P0)return at;P0=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),g=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=g&&w[g]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,y={};function S(w,j,pe){this.props=w,this.context=j,this.refs=y,this.updater=pe||A}S.prototype.isReactComponent={},S.prototype.setState=function(w,j){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,j,"setState")},S.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function D(){}D.prototype=S.prototype;function F(w,j,pe){this.props=w,this.context=j,this.refs=y,this.updater=pe||A}var C=F.prototype=new D;C.constructor=F,L(C,S.prototype),C.isPureReactComponent=!0;var N=Array.isArray;function U(){}var I={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function O(w,j,pe){var be=pe.ref;return{$$typeof:s,type:w,key:j,ref:be!==void 0?be:null,props:pe}}function G(w,j){return O(w.type,j,w.props)}function W(w){return typeof w=="object"&&w!==null&&w.$$typeof===s}function K(w){var j={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(pe){return j[pe]})}var ue=/\/+/g;function Y(w,j){return typeof w=="object"&&w!==null&&w.key!=null?K(""+w.key):j.toString(36)}function J(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(U,U):(w.status="pending",w.then(function(j){w.status==="pending"&&(w.status="fulfilled",w.value=j)},function(j){w.status==="pending"&&(w.status="rejected",w.reason=j)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function B(w,j,pe,be,Le){var Xe=typeof w;(Xe==="undefined"||Xe==="boolean")&&(w=null);var se=!1;if(w===null)se=!0;else switch(Xe){case"bigint":case"string":case"number":se=!0;break;case"object":switch(w.$$typeof){case s:case e:se=!0;break;case x:return se=w._init,B(se(w._payload),j,pe,be,Le)}}if(se)return Le=Le(w),se=be===""?"."+Y(w,0):be,N(Le)?(pe="",se!=null&&(pe=se.replace(ue,"$&/")+"/"),B(Le,j,pe,"",function(et){return et})):Le!=null&&(W(Le)&&(Le=G(Le,pe+(Le.key==null||w&&w.key===Le.key?"":(""+Le.key).replace(ue,"$&/")+"/")+se)),j.push(Le)),1;se=0;var ve=be===""?".":be+":";if(N(w))for(var Ae=0;Ae<w.length;Ae++)be=w[Ae],Xe=ve+Y(be,Ae),se+=B(be,j,pe,Xe,Le);else if(Ae=E(w),typeof Ae=="function")for(w=Ae.call(w),Ae=0;!(be=w.next()).done;)be=be.value,Xe=ve+Y(be,Ae++),se+=B(be,j,pe,Xe,Le);else if(Xe==="object"){if(typeof w.then=="function")return B(J(w),j,pe,be,Le);throw j=String(w),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return se}function z(w,j,pe){if(w==null)return w;var be=[],Le=0;return B(w,be,"","",function(Xe){return j.call(pe,Xe,Le++)}),be}function te(w){if(w._status===-1){var j=w._result;j=j(),j.then(function(pe){(w._status===0||w._status===-1)&&(w._status=1,w._result=pe)},function(pe){(w._status===0||w._status===-1)&&(w._status=2,w._result=pe)}),w._status===-1&&(w._status=0,w._result=j)}if(w._status===1)return w._result.default;throw w._result}var ee=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},fe={map:z,forEach:function(w,j,pe){z(w,function(){j.apply(this,arguments)},pe)},count:function(w){var j=0;return z(w,function(){j++}),j},toArray:function(w){return z(w,function(j){return j})||[]},only:function(w){if(!W(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return at.Activity=v,at.Children=fe,at.Component=S,at.Fragment=i,at.Profiler=l,at.PureComponent=F,at.StrictMode=r,at.Suspense=m,at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,at.__COMPILER_RUNTIME={__proto__:null,c:function(w){return I.H.useMemoCache(w)}},at.cache=function(w){return function(){return w.apply(null,arguments)}},at.cacheSignal=function(){return null},at.cloneElement=function(w,j,pe){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var be=L({},w.props),Le=w.key;if(j!=null)for(Xe in j.key!==void 0&&(Le=""+j.key),j)!b.call(j,Xe)||Xe==="key"||Xe==="__self"||Xe==="__source"||Xe==="ref"&&j.ref===void 0||(be[Xe]=j[Xe]);var Xe=arguments.length-2;if(Xe===1)be.children=pe;else if(1<Xe){for(var se=Array(Xe),ve=0;ve<Xe;ve++)se[ve]=arguments[ve+2];be.children=se}return O(w.type,Le,be)},at.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:c,_context:w},w},at.createElement=function(w,j,pe){var be,Le={},Xe=null;if(j!=null)for(be in j.key!==void 0&&(Xe=""+j.key),j)b.call(j,be)&&be!=="key"&&be!=="__self"&&be!=="__source"&&(Le[be]=j[be]);var se=arguments.length-2;if(se===1)Le.children=pe;else if(1<se){for(var ve=Array(se),Ae=0;Ae<se;Ae++)ve[Ae]=arguments[Ae+2];Le.children=ve}if(w&&w.defaultProps)for(be in se=w.defaultProps,se)Le[be]===void 0&&(Le[be]=se[be]);return O(w,Xe,Le)},at.createRef=function(){return{current:null}},at.forwardRef=function(w){return{$$typeof:p,render:w}},at.isValidElement=W,at.lazy=function(w){return{$$typeof:x,_payload:{_status:-1,_result:w},_init:te}},at.memo=function(w,j){return{$$typeof:h,type:w,compare:j===void 0?null:j}},at.startTransition=function(w){var j=I.T,pe={};I.T=pe;try{var be=w(),Le=I.S;Le!==null&&Le(pe,be),typeof be=="object"&&be!==null&&typeof be.then=="function"&&be.then(U,ee)}catch(Xe){ee(Xe)}finally{j!==null&&pe.types!==null&&(j.types=pe.types),I.T=j}},at.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},at.use=function(w){return I.H.use(w)},at.useActionState=function(w,j,pe){return I.H.useActionState(w,j,pe)},at.useCallback=function(w,j){return I.H.useCallback(w,j)},at.useContext=function(w){return I.H.useContext(w)},at.useDebugValue=function(){},at.useDeferredValue=function(w,j){return I.H.useDeferredValue(w,j)},at.useEffect=function(w,j){return I.H.useEffect(w,j)},at.useEffectEvent=function(w){return I.H.useEffectEvent(w)},at.useId=function(){return I.H.useId()},at.useImperativeHandle=function(w,j,pe){return I.H.useImperativeHandle(w,j,pe)},at.useInsertionEffect=function(w,j){return I.H.useInsertionEffect(w,j)},at.useLayoutEffect=function(w,j){return I.H.useLayoutEffect(w,j)},at.useMemo=function(w,j){return I.H.useMemo(w,j)},at.useOptimistic=function(w,j){return I.H.useOptimistic(w,j)},at.useReducer=function(w,j,pe){return I.H.useReducer(w,j,pe)},at.useRef=function(w){return I.H.useRef(w)},at.useState=function(w){return I.H.useState(w)},at.useSyncExternalStore=function(w,j,pe){return I.H.useSyncExternalStore(w,j,pe)},at.useTransition=function(){return I.H.useTransition()},at.version="19.2.7",at}var I0;function Ih(){return I0||(I0=1,od.exports=IS()),od.exports}var _n=Ih(),ld={exports:{}},No={},cd={exports:{}},ud={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B0;function BS(){return B0||(B0=1,(function(s){function e(B,z){var te=B.length;B.push(z);e:for(;0<te;){var ee=te-1>>>1,fe=B[ee];if(0<l(fe,z))B[ee]=z,B[te]=fe,te=ee;else break e}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var z=B[0],te=B.pop();if(te!==z){B[0]=te;e:for(var ee=0,fe=B.length,w=fe>>>1;ee<w;){var j=2*(ee+1)-1,pe=B[j],be=j+1,Le=B[be];if(0>l(pe,te))be<fe&&0>l(Le,pe)?(B[ee]=Le,B[be]=te,ee=be):(B[ee]=pe,B[j]=te,ee=j);else if(be<fe&&0>l(Le,te))B[ee]=Le,B[be]=te,ee=be;else break e}}return z}function l(B,z){var te=B.sortIndex-z.sortIndex;return te!==0?te:B.id-z.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var d=Date,p=d.now();s.unstable_now=function(){return d.now()-p}}var m=[],h=[],x=1,v=null,g=3,E=!1,A=!1,L=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function C(B){for(var z=i(h);z!==null;){if(z.callback===null)r(h);else if(z.startTime<=B)r(h),z.sortIndex=z.expirationTime,e(m,z);else break;z=i(h)}}function N(B){if(L=!1,C(B),!A)if(i(m)!==null)A=!0,U||(U=!0,K());else{var z=i(h);z!==null&&J(N,z.startTime-B)}}var U=!1,I=-1,b=5,O=-1;function G(){return y?!0:!(s.unstable_now()-O<b)}function W(){if(y=!1,U){var B=s.unstable_now();O=B;var z=!0;try{e:{A=!1,L&&(L=!1,D(I),I=-1),E=!0;var te=g;try{t:{for(C(B),v=i(m);v!==null&&!(v.expirationTime>B&&G());){var ee=v.callback;if(typeof ee=="function"){v.callback=null,g=v.priorityLevel;var fe=ee(v.expirationTime<=B);if(B=s.unstable_now(),typeof fe=="function"){v.callback=fe,C(B),z=!0;break t}v===i(m)&&r(m),C(B)}else r(m);v=i(m)}if(v!==null)z=!0;else{var w=i(h);w!==null&&J(N,w.startTime-B),z=!1}}break e}finally{v=null,g=te,E=!1}z=void 0}}finally{z?K():U=!1}}}var K;if(typeof F=="function")K=function(){F(W)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,Y=ue.port2;ue.port1.onmessage=W,K=function(){Y.postMessage(null)}}else K=function(){S(W,0)};function J(B,z){I=S(function(){B(s.unstable_now())},z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_next=function(B){switch(g){case 1:case 2:case 3:var z=3;break;default:z=g}var te=g;g=z;try{return B()}finally{g=te}},s.unstable_requestPaint=function(){y=!0},s.unstable_runWithPriority=function(B,z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var te=g;g=B;try{return z()}finally{g=te}},s.unstable_scheduleCallback=function(B,z,te){var ee=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?ee+te:ee):te=ee,B){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=te+fe,B={id:x++,callback:z,priorityLevel:B,startTime:te,expirationTime:fe,sortIndex:-1},te>ee?(B.sortIndex=te,e(h,B),i(m)===null&&B===i(h)&&(L?(D(I),I=-1):L=!0,J(N,te-ee))):(B.sortIndex=fe,e(m,B),A||E||(A=!0,U||(U=!0,K()))),B},s.unstable_shouldYield=G,s.unstable_wrapCallback=function(B){var z=g;return function(){var te=g;g=z;try{return B.apply(this,arguments)}finally{g=te}}}})(ud)),ud}var z0;function zS(){return z0||(z0=1,cd.exports=BS()),cd.exports}var fd={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F0;function FS(){if(F0)return Nn;F0=1;var s=Ih();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)h+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,x){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:m,containerInfo:h,implementation:x}}var d=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.createPortal=function(m,h){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(m,h,null,x)},Nn.flushSync=function(m){var h=d.T,x=r.p;try{if(d.T=null,r.p=2,m)return m()}finally{d.T=h,r.p=x,r.d.f()}},Nn.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},Nn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Nn.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var x=h.as,v=p(x,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,E=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;x==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:v,integrity:g,fetchPriority:E}):x==="script"&&r.d.X(m,{crossOrigin:v,integrity:g,fetchPriority:E,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Nn.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var x=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},Nn.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var x=h.as,v=p(x,h.crossOrigin);r.d.L(m,x,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Nn.preloadModule=function(m,h){if(typeof m=="string")if(h){var x=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},Nn.requestFormReset=function(m){r.d.r(m)},Nn.unstable_batchedUpdates=function(m,h){return m(h)},Nn.useFormState=function(m,h,x){return d.H.useFormState(m,h,x)},Nn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Nn.version="19.2.7",Nn}var H0;function HS(){if(H0)return fd.exports;H0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),fd.exports=FS(),fd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G0;function GS(){if(G0)return No;G0=1;var s=zS(),e=Ih(),i=HS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function h(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===o)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=f;else{for(var _=!1,R=u.child;R;){if(R===a){_=!0,a=u,o=f;break}if(R===o){_=!0,o=u,a=f;break}R=R.sibling}if(!_){for(R=f.child;R;){if(R===a){_=!0,a=f,o=u;break}if(R===o){_=!0,o=f,a=u;break}R=R.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,g=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),D=Symbol.for("react.consumer"),F=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),G=Symbol.for("react.memo_cache_sentinel"),W=Symbol.iterator;function K(t){return t===null||typeof t!="object"?null:(t=W&&t[W]||t["@@iterator"],typeof t=="function"?t:null)}var ue=Symbol.for("react.client.reference");function Y(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ue?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case L:return"Fragment";case S:return"Profiler";case y:return"StrictMode";case N:return"Suspense";case U:return"SuspenseList";case O:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case F:return t.displayName||"Context";case D:return(t._context.displayName||"Context")+".Consumer";case C:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case I:return n=t.displayName||null,n!==null?n:Y(t.type)||"Memo";case b:n=t._payload,t=t._init;try{return Y(t(n))}catch{}}return null}var J=Array.isArray,B=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},ee=[],fe=-1;function w(t){return{current:t}}function j(t){0>fe||(t.current=ee[fe],ee[fe]=null,fe--)}function pe(t,n){fe++,ee[fe]=t.current,t.current=n}var be=w(null),Le=w(null),Xe=w(null),se=w(null);function ve(t,n){switch(pe(Xe,n),pe(Le,t),pe(be,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?n0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=n0(n),t=i0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}j(be),pe(be,t)}function Ae(){j(be),j(Le),j(Xe)}function et(t){t.memoizedState!==null&&pe(se,t);var n=be.current,a=i0(n,t.type);n!==a&&(pe(Le,t),pe(be,a))}function He(t){Le.current===t&&(j(be),j(Le)),se.current===t&&(j(se),Ro._currentValue=te)}var ot,Jt;function it(t){if(ot===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ot=n&&n[1]||"",Jt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ot+t+Jt}var _t=!1;function Lt(t,n){if(!t||_t)return"";_t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ye=function(){throw Error()};if(Object.defineProperty(ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ye,[])}catch(he){var ce=he}Reflect.construct(t,[],ye)}else{try{ye.call()}catch(he){ce=he}t.call(ye.prototype)}}else{try{throw Error()}catch(he){ce=he}(ye=t())&&typeof ye.catch=="function"&&ye.catch(function(){})}}catch(he){if(he&&ce&&typeof he.stack=="string")return[he.stack,ce.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),_=f[0],R=f[1];if(_&&R){var H=_.split(`
`),oe=R.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<oe.length&&!oe[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===oe.length)for(o=H.length-1,u=oe.length-1;1<=o&&0<=u&&H[o]!==oe[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==oe[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==oe[u]){var xe=`
`+H[o].replace(" at new "," at ");return t.displayName&&xe.includes("<anonymous>")&&(xe=xe.replace("<anonymous>",t.displayName)),xe}while(1<=o&&0<=u);break}}}finally{_t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?it(a):""}function pt(t,n){switch(t.tag){case 26:case 27:case 5:return it(t.type);case 16:return it("Lazy");case 13:return t.child!==n&&n!==null?it("Suspense Fallback"):it("Suspense");case 19:return it("SuspenseList");case 0:case 15:return Lt(t.type,!1);case 11:return Lt(t.type.render,!1);case 1:return Lt(t.type,!0);case 31:return it("Activity");default:return""}}function kt(t){try{var n="",a=null;do n+=pt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var $t=Object.prototype.hasOwnProperty,yn=s.unstable_scheduleCallback,Xt=s.unstable_cancelCallback,en=s.unstable_shouldYield,q=s.unstable_requestPaint,Ot=s.unstable_now,Dt=s.unstable_getCurrentPriorityLevel,P=s.unstable_ImmediatePriority,M=s.unstable_UserBlockingPriority,Q=s.unstable_NormalPriority,le=s.unstable_LowPriority,me=s.unstable_IdlePriority,Te=s.log,De=s.unstable_setDisableYieldValue,ge=null,_e=null;function Re(t){if(typeof Te=="function"&&De(t),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(ge,t)}catch{}}var Ge=Math.clz32?Math.clz32:Qe,Oe=Math.log,Ue=Math.LN2;function Qe(t){return t>>>=0,t===0?32:31-(Oe(t)/Ue|0)|0}var je=256,tt=262144,X=4194304;function Ce(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Se(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~f,o!==0?u=Ce(o):(_&=R,_!==0?u=Ce(_):a||(a=R&~t,a!==0&&(u=Ce(a))))):(R=o&~f,R!==0?u=Ce(R):_!==0?u=Ce(_):a||(a=o&~t,a!==0&&(u=Ce(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function we(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Be(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ee(){var t=X;return X<<=1,(X&62914560)===0&&(X=4194304),t}function Ke(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function We(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function zt(t,n,a,o,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,H=t.expirationTimes,oe=t.hiddenUpdates;for(a=_&~a;0<a;){var xe=31-Ge(a),ye=1<<xe;R[xe]=0,H[xe]=-1;var ce=oe[xe];if(ce!==null)for(oe[xe]=null,xe=0;xe<ce.length;xe++){var he=ce[xe];he!==null&&(he.lane&=-536870913)}a&=~ye}o!==0&&Tt(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Tt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Ge(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Vn(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Ge(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function ei(t,n){var a=n&-n;return a=(a&42)!==0?1:Fs(a),(a&(t.suspendedLanes|n))!==0?0:a}function Fs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Hs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Gs(){var t=z.p;return t!==0?t:(t=window.event,t===void 0?32:A0(t.type))}function zr(t,n){var a=z.p;try{return z.p=t,n()}finally{z.p=a}}var zi=Math.random().toString(36).slice(2),cn="__reactFiber$"+zi,An="__reactProps$"+zi,kn="__reactContainer$"+zi,or="__reactEvents$"+zi,Jo="__reactListeners$"+zi,$o="__reactHandles$"+zi,lr="__reactResources$"+zi,Ra="__reactMarker$"+zi;function Ca(t){delete t[cn],delete t[An],delete t[or],delete t[Jo],delete t[$o]}function Ji(t){var n=t[cn];if(n)return n;for(var a=t.parentNode;a;){if(n=a[kn]||a[cn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=u0(t);t!==null;){if(a=t[cn])return a;t=u0(t)}return n}t=a,a=t.parentNode}return null}function $i(t){if(t=t[cn]||t[kn]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function cr(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function wa(t){var n=t[lr];return n||(n=t[lr]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function un(t){t[Ra]=!0}var el=new Set,Vs={};function T(t,n){V(t,n),V(t+"Capture",n)}function V(t,n){for(Vs[t]=n,t=0;t<n.length;t++)el.add(n[t])}var de=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ne={},ie={};function Pe(t){return $t.call(ie,t)?!0:$t.call(ne,t)?!1:de.test(t)?ie[t]=!0:(ne[t]=!0,!1)}function Ve(t,n,a){if(Pe(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Ne(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function ze(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function Fe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function st(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ht(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qe(t){if(!t._valueTracker){var n=st(t)?"checked":"value";t._valueTracker=ht(t,n,""+t[n])}}function At(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=st(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Yt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Wt=/[\n"\\]/g;function ut(t){return t.replace(Wt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function fn(t,n,a,o,u,f,_,R){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Fe(n)):t.value!==""+Fe(n)&&(t.value=""+Fe(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?vn(t,_,Fe(n)):a!=null?vn(t,_,Fe(a)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Fe(R):t.removeAttribute("name")}function ke(t,n,a,o,u,f,_,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){qe(t);return}a=a!=null?""+Fe(a):"",n=n!=null?""+Fe(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),qe(t)}function vn(t,n,a){n==="number"&&Yt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function ft(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Fe(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Bn(t,n,a){if(n!=null&&(n=""+Fe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Fe(a):""}function ti(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(J(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Fe(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),qe(t)}function zn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Da=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ut(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Da.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Qt(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Ut(t,u,o)}else for(var f in n)n.hasOwnProperty(f)&&Ut(t,f,n[f])}function hi(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ft=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ci(t){return Fi.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function pi(){}var nu=null;function iu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Fr=null,Hr=null;function tp(t){var n=$i(t);if(n&&(t=n.stateNode)){var a=t[An]||null;e:switch(t=n.stateNode,n.type){case"input":if(fn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ut(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[An]||null;if(!u)throw Error(r(90));fn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&At(o)}break e;case"textarea":Bn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ft(t,!!a.multiple,n,!1)}}}var au=!1;function np(t,n,a){if(au)return t(n,a);au=!0;try{var o=t(n);return o}finally{if(au=!1,(Fr!==null||Hr!==null)&&(Gl(),Fr&&(n=Fr,t=Hr,Hr=Fr=null,tp(n),t)))for(n=0;n<t.length;n++)tp(t[n])}}function ks(t,n){var a=t.stateNode;if(a===null)return null;var o=a[An]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=!1;if(ea)try{var Xs={};Object.defineProperty(Xs,"passive",{get:function(){ru=!0}}),window.addEventListener("test",Xs,Xs),window.removeEventListener("test",Xs,Xs)}catch{ru=!1}var Ua=null,su=null,tl=null;function ip(){if(tl)return tl;var t,n=su,a=n.length,o,u="value"in Ua?Ua.value:Ua.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(o=1;o<=_&&n[a-o]===u[f-o];o++);return tl=u.slice(t,1<o?1-o:void 0)}function nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function il(){return!0}function ap(){return!1}function Xn(t){function n(a,o,u,f,_){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?il:ap,this.isPropagationStopped=ap,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=il)},persist:function(){},isPersistent:il}),n}var ur={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},al=Xn(ur),Ws=v({},ur,{view:0,detail:0}),Nv=Xn(Ws),ou,lu,qs,rl=v({},Ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==qs&&(qs&&t.type==="mousemove"?(ou=t.screenX-qs.screenX,lu=t.screenY-qs.screenY):lu=ou=0,qs=t),ou)},movementY:function(t){return"movementY"in t?t.movementY:lu}}),rp=Xn(rl),Lv=v({},rl,{dataTransfer:0}),Ov=Xn(Lv),Pv=v({},Ws,{relatedTarget:0}),cu=Xn(Pv),Iv=v({},ur,{animationName:0,elapsedTime:0,pseudoElement:0}),Bv=Xn(Iv),zv=v({},ur,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fv=Xn(zv),Hv=v({},ur,{data:0}),sp=Xn(Hv),Gv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=kv[t])?!!n[t]:!1}function uu(){return Xv}var Wv=v({},Ws,{key:function(t){if(t.key){var n=Gv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uu,charCode:function(t){return t.type==="keypress"?nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qv=Xn(Wv),Yv=v({},rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),op=Xn(Yv),Zv=v({},Ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uu}),Kv=Xn(Zv),Qv=v({},ur,{propertyName:0,elapsedTime:0,pseudoElement:0}),jv=Xn(Qv),Jv=v({},rl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$v=Xn(Jv),ex=v({},ur,{newState:0,oldState:0}),tx=Xn(ex),nx=[9,13,27,32],fu=ea&&"CompositionEvent"in window,Ys=null;ea&&"documentMode"in document&&(Ys=document.documentMode);var ix=ea&&"TextEvent"in window&&!Ys,lp=ea&&(!fu||Ys&&8<Ys&&11>=Ys),cp=" ",up=!1;function fp(t,n){switch(t){case"keyup":return nx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gr=!1;function ax(t,n){switch(t){case"compositionend":return dp(n);case"keypress":return n.which!==32?null:(up=!0,cp);case"textInput":return t=n.data,t===cp&&up?null:t;default:return null}}function rx(t,n){if(Gr)return t==="compositionend"||!fu&&fp(t,n)?(t=ip(),tl=su=Ua=null,Gr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return lp&&n.locale!=="ko"?null:n.data;default:return null}}var sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!sx[t.type]:n==="textarea"}function pp(t,n,a,o){Fr?Hr?Hr.push(o):Hr=[o]:Fr=o,n=Zl(n,"onChange"),0<n.length&&(a=new al("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Zs=null,Ks=null;function ox(t){Qg(t,0)}function sl(t){var n=cr(t);if(At(n))return t}function mp(t,n){if(t==="change")return n}var gp=!1;if(ea){var du;if(ea){var hu="oninput"in document;if(!hu){var _p=document.createElement("div");_p.setAttribute("oninput","return;"),hu=typeof _p.oninput=="function"}du=hu}else du=!1;gp=du&&(!document.documentMode||9<document.documentMode)}function vp(){Zs&&(Zs.detachEvent("onpropertychange",xp),Ks=Zs=null)}function xp(t){if(t.propertyName==="value"&&sl(Ks)){var n=[];pp(n,Ks,t,iu(t)),np(ox,n)}}function lx(t,n,a){t==="focusin"?(vp(),Zs=n,Ks=a,Zs.attachEvent("onpropertychange",xp)):t==="focusout"&&vp()}function cx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return sl(Ks)}function ux(t,n){if(t==="click")return sl(n)}function fx(t,n){if(t==="input"||t==="change")return sl(n)}function dx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:dx;function Qs(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!$t.call(n,u)||!ni(t[u],n[u]))return!1}return!0}function Sp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Mp(t,n){var a=Sp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Sp(a)}}function yp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?yp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ep(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Yt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Yt(t.document)}return n}function pu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var hx=ea&&"documentMode"in document&&11>=document.documentMode,Vr=null,mu=null,js=null,gu=!1;function bp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gu||Vr==null||Vr!==Yt(o)||(o=Vr,"selectionStart"in o&&pu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),js&&Qs(js,o)||(js=o,o=Zl(mu,"onSelect"),0<o.length&&(n=new al("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Vr)))}function fr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var kr={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionrun:fr("Transition","TransitionRun"),transitionstart:fr("Transition","TransitionStart"),transitioncancel:fr("Transition","TransitionCancel"),transitionend:fr("Transition","TransitionEnd")},_u={},Tp={};ea&&(Tp=document.createElement("div").style,"AnimationEvent"in window||(delete kr.animationend.animation,delete kr.animationiteration.animation,delete kr.animationstart.animation),"TransitionEvent"in window||delete kr.transitionend.transition);function dr(t){if(_u[t])return _u[t];if(!kr[t])return t;var n=kr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Tp)return _u[t]=n[a];return t}var Ap=dr("animationend"),Rp=dr("animationiteration"),Cp=dr("animationstart"),px=dr("transitionrun"),mx=dr("transitionstart"),gx=dr("transitioncancel"),wp=dr("transitionend"),Dp=new Map,vu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vu.push("scrollEnd");function wi(t,n){Dp.set(t,n),T(n,[t])}var ol=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],Xr=0,xu=0;function ll(){for(var t=Xr,n=xu=Xr=0;n<t;){var a=mi[n];mi[n++]=null;var o=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var f=mi[n];if(mi[n++]=null,o!==null&&u!==null){var _=o.pending;_===null?u.next=u:(u.next=_.next,_.next=u),o.pending=u}f!==0&&Up(a,u,f)}}function cl(t,n,a,o){mi[Xr++]=t,mi[Xr++]=n,mi[Xr++]=a,mi[Xr++]=o,xu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Su(t,n,a,o){return cl(t,n,a,o),ul(t)}function hr(t,n){return cl(t,null,null,n),ul(t)}function Up(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Ge(a),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function ul(t){if(50<So)throw So=0,Df=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Wr={};function _x(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,n,a,o){return new _x(t,n,a,o)}function Mu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ta(t,n){var a=t.alternate;return a===null?(a=ii(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Np(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function fl(t,n,a,o,u,f){var _=0;if(o=t,typeof t=="function")Mu(t)&&(_=1);else if(typeof t=="string")_=yS(t,a,be.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case O:return t=ii(31,a,n,u),t.elementType=O,t.lanes=f,t;case L:return pr(a.children,u,f,n);case y:_=8,u|=24;break;case S:return t=ii(12,a,n,u|2),t.elementType=S,t.lanes=f,t;case N:return t=ii(13,a,n,u),t.elementType=N,t.lanes=f,t;case U:return t=ii(19,a,n,u),t.elementType=U,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case F:_=10;break e;case D:_=9;break e;case C:_=11;break e;case I:_=14;break e;case b:_=16,o=null;break e}_=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=ii(_,a,n,u),n.elementType=t,n.type=o,n.lanes=f,n}function pr(t,n,a,o){return t=ii(7,t,o,n),t.lanes=a,t}function yu(t,n,a){return t=ii(6,t,null,n),t.lanes=a,t}function Lp(t){var n=ii(18,null,null,0);return n.stateNode=t,n}function Eu(t,n,a){return n=ii(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Op=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=Op.get(t);return a!==void 0?a:(n={value:t,source:n,stack:kt(n)},Op.set(t,n),n)}return{value:t,source:n,stack:kt(n)}}var qr=[],Yr=0,dl=null,Js=0,_i=[],vi=0,Na=null,Hi=1,Gi="";function na(t,n){qr[Yr++]=Js,qr[Yr++]=dl,dl=t,Js=n}function Pp(t,n,a){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Na,Na=t;var o=Hi;t=Gi;var u=32-Ge(o)-1;o&=~(1<<u),a+=1;var f=32-Ge(n)+u;if(30<f){var _=u-u%5;f=(o&(1<<_)-1).toString(32),o>>=_,u-=_,Hi=1<<32-Ge(n)+u|a<<u|o,Gi=f+t}else Hi=1<<f|a<<u|o,Gi=t}function bu(t){t.return!==null&&(na(t,1),Pp(t,1,0))}function Tu(t){for(;t===dl;)dl=qr[--Yr],qr[Yr]=null,Js=qr[--Yr],qr[Yr]=null;for(;t===Na;)Na=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null,Hi=_i[--vi],_i[vi]=null}function Ip(t,n){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Na,Hi=n.id,Gi=n.overflow,Na=t}var Rn=null,Zt=null,Mt=!1,La=null,xi=!1,Au=Error(r(519));function Oa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $s(gi(n,t)),Au}function Bp(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[cn]=t,n[An]=o,a){case"dialog":gt("cancel",n),gt("close",n);break;case"iframe":case"object":case"embed":gt("load",n);break;case"video":case"audio":for(a=0;a<yo.length;a++)gt(yo[a],n);break;case"source":gt("error",n);break;case"img":case"image":case"link":gt("error",n),gt("load",n);break;case"details":gt("toggle",n);break;case"input":gt("invalid",n),ke(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":gt("invalid",n);break;case"textarea":gt("invalid",n),ti(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||e0(n.textContent,a)?(o.popover!=null&&(gt("beforetoggle",n),gt("toggle",n)),o.onScroll!=null&&gt("scroll",n),o.onScrollEnd!=null&&gt("scrollend",n),o.onClick!=null&&(n.onclick=pi),n=!0):n=!1,n||Oa(t,!0)}function zp(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:Rn=Rn.return}}function Zr(t){if(t!==Rn)return!1;if(!Mt)return zp(t),Mt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wf(t.type,t.memoizedProps)),a=!a),a&&Zt&&Oa(t),zp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Zt=c0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Zt=c0(t)}else n===27?(n=Zt,Za(t.type)?(t=Qf,Qf=null,Zt=t):Zt=n):Zt=Rn?Mi(t.stateNode.nextSibling):null;return!0}function mr(){Zt=Rn=null,Mt=!1}function Ru(){var t=La;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),La=null),t}function $s(t){La===null?La=[t]:La.push(t)}var Cu=w(null),gr=null,ia=null;function Pa(t,n,a){pe(Cu,n._currentValue),n._currentValue=a}function aa(t){t._currentValue=Cu.current,j(Cu)}function wu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Du(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;e:for(;f!==null;){var R=f;f=u;for(var H=0;H<n.length;H++)if(R.context===n[H]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),wu(f.return,a,t),o||(_=null);break e}f=R.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),wu(_,a,t),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Kr(t,n,a,o){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var R=u.type;ni(u.pendingProps.value,_.value)||(t!==null?t.push(R):t=[R])}}else if(u===se.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ro):t=[Ro])}u=u.return}t!==null&&Du(n,t,a,o),n.flags|=262144}function hl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function _r(t){gr=t,ia=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return Fp(gr,t)}function pl(t,n){return gr===null&&_r(t),Fp(t,n)}function Fp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ia===null){if(t===null)throw Error(r(308));ia=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ia=ia.next=n;return a}var vx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},xx=s.unstable_scheduleCallback,Sx=s.unstable_NormalPriority,dn={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uu(){return{controller:new vx,data:new Map,refCount:0}}function eo(t){t.refCount--,t.refCount===0&&xx(Sx,function(){t.controller.abort()})}var to=null,Nu=0,Qr=0,jr=null;function Mx(t,n){if(to===null){var a=to=[];Nu=0,Qr=If(),jr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Nu++,n.then(Hp,Hp),n}function Hp(){if(--Nu===0&&to!==null){jr!==null&&(jr.status="fulfilled");var t=to;to=null,Qr=0,jr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function yx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Gp=B.S;B.S=function(t,n){bg=Ot(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Mx(t,n),Gp!==null&&Gp(t,n)};var vr=w(null);function Lu(){var t=vr.current;return t!==null?t:qt.pooledCache}function ml(t,n){n===null?pe(vr,vr.current):pe(vr,n.pool)}function Vp(){var t=Lu();return t===null?null:{parent:dn._currentValue,pool:t}}var Jr=Error(r(460)),Ou=Error(r(474)),gl=Error(r(542)),_l={then:function(){}};function kp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Xp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(pi,pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,qp(t),t;default:if(typeof n.status=="string")n.then(pi,pi);else{if(t=qt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,qp(t),t}throw Sr=n,Jr}}function xr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Sr=a,Jr):a}}var Sr=null;function Wp(){if(Sr===null)throw Error(r(459));var t=Sr;return Sr=null,t}function qp(t){if(t===Jr||t===gl)throw Error(r(483))}var $r=null,no=0;function vl(t){var n=no;return no+=1,$r===null&&($r=[]),Xp($r,t,n)}function io(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function xl(t,n){throw n.$$typeof===g?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Yp(t){function n(Z,k){if(t){var re=Z.deletions;re===null?(Z.deletions=[k],Z.flags|=16):re.push(k)}}function a(Z,k){if(!t)return null;for(;k!==null;)n(Z,k),k=k.sibling;return null}function o(Z){for(var k=new Map;Z!==null;)Z.key!==null?k.set(Z.key,Z):k.set(Z.index,Z),Z=Z.sibling;return k}function u(Z,k){return Z=ta(Z,k),Z.index=0,Z.sibling=null,Z}function f(Z,k,re){return Z.index=re,t?(re=Z.alternate,re!==null?(re=re.index,re<k?(Z.flags|=67108866,k):re):(Z.flags|=67108866,k)):(Z.flags|=1048576,k)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=67108866),Z}function R(Z,k,re,Me){return k===null||k.tag!==6?(k=yu(re,Z.mode,Me),k.return=Z,k):(k=u(k,re),k.return=Z,k)}function H(Z,k,re,Me){var Je=re.type;return Je===L?xe(Z,k,re.props.children,Me,re.key):k!==null&&(k.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===b&&xr(Je)===k.type)?(k=u(k,re.props),io(k,re),k.return=Z,k):(k=fl(re.type,re.key,re.props,null,Z.mode,Me),io(k,re),k.return=Z,k)}function oe(Z,k,re,Me){return k===null||k.tag!==4||k.stateNode.containerInfo!==re.containerInfo||k.stateNode.implementation!==re.implementation?(k=Eu(re,Z.mode,Me),k.return=Z,k):(k=u(k,re.children||[]),k.return=Z,k)}function xe(Z,k,re,Me,Je){return k===null||k.tag!==7?(k=pr(re,Z.mode,Me,Je),k.return=Z,k):(k=u(k,re),k.return=Z,k)}function ye(Z,k,re){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=yu(""+k,Z.mode,re),k.return=Z,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case E:return re=fl(k.type,k.key,k.props,null,Z.mode,re),io(re,k),re.return=Z,re;case A:return k=Eu(k,Z.mode,re),k.return=Z,k;case b:return k=xr(k),ye(Z,k,re)}if(J(k)||K(k))return k=pr(k,Z.mode,re,null),k.return=Z,k;if(typeof k.then=="function")return ye(Z,vl(k),re);if(k.$$typeof===F)return ye(Z,pl(Z,k),re);xl(Z,k)}return null}function ce(Z,k,re,Me){var Je=k!==null?k.key:null;if(typeof re=="string"&&re!==""||typeof re=="number"||typeof re=="bigint")return Je!==null?null:R(Z,k,""+re,Me);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case E:return re.key===Je?H(Z,k,re,Me):null;case A:return re.key===Je?oe(Z,k,re,Me):null;case b:return re=xr(re),ce(Z,k,re,Me)}if(J(re)||K(re))return Je!==null?null:xe(Z,k,re,Me,null);if(typeof re.then=="function")return ce(Z,k,vl(re),Me);if(re.$$typeof===F)return ce(Z,k,pl(Z,re),Me);xl(Z,re)}return null}function he(Z,k,re,Me,Je){if(typeof Me=="string"&&Me!==""||typeof Me=="number"||typeof Me=="bigint")return Z=Z.get(re)||null,R(k,Z,""+Me,Je);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case E:return Z=Z.get(Me.key===null?re:Me.key)||null,H(k,Z,Me,Je);case A:return Z=Z.get(Me.key===null?re:Me.key)||null,oe(k,Z,Me,Je);case b:return Me=xr(Me),he(Z,k,re,Me,Je)}if(J(Me)||K(Me))return Z=Z.get(re)||null,xe(k,Z,Me,Je,null);if(typeof Me.then=="function")return he(Z,k,re,vl(Me),Je);if(Me.$$typeof===F)return he(Z,k,re,pl(k,Me),Je);xl(k,Me)}return null}function Ye(Z,k,re,Me){for(var Je=null,Rt=null,Ze=k,ct=k=0,xt=null;Ze!==null&&ct<re.length;ct++){Ze.index>ct?(xt=Ze,Ze=null):xt=Ze.sibling;var Ct=ce(Z,Ze,re[ct],Me);if(Ct===null){Ze===null&&(Ze=xt);break}t&&Ze&&Ct.alternate===null&&n(Z,Ze),k=f(Ct,k,ct),Rt===null?Je=Ct:Rt.sibling=Ct,Rt=Ct,Ze=xt}if(ct===re.length)return a(Z,Ze),Mt&&na(Z,ct),Je;if(Ze===null){for(;ct<re.length;ct++)Ze=ye(Z,re[ct],Me),Ze!==null&&(k=f(Ze,k,ct),Rt===null?Je=Ze:Rt.sibling=Ze,Rt=Ze);return Mt&&na(Z,ct),Je}for(Ze=o(Ze);ct<re.length;ct++)xt=he(Ze,Z,ct,re[ct],Me),xt!==null&&(t&&xt.alternate!==null&&Ze.delete(xt.key===null?ct:xt.key),k=f(xt,k,ct),Rt===null?Je=xt:Rt.sibling=xt,Rt=xt);return t&&Ze.forEach(function($a){return n(Z,$a)}),Mt&&na(Z,ct),Je}function $e(Z,k,re,Me){if(re==null)throw Error(r(151));for(var Je=null,Rt=null,Ze=k,ct=k=0,xt=null,Ct=re.next();Ze!==null&&!Ct.done;ct++,Ct=re.next()){Ze.index>ct?(xt=Ze,Ze=null):xt=Ze.sibling;var $a=ce(Z,Ze,Ct.value,Me);if($a===null){Ze===null&&(Ze=xt);break}t&&Ze&&$a.alternate===null&&n(Z,Ze),k=f($a,k,ct),Rt===null?Je=$a:Rt.sibling=$a,Rt=$a,Ze=xt}if(Ct.done)return a(Z,Ze),Mt&&na(Z,ct),Je;if(Ze===null){for(;!Ct.done;ct++,Ct=re.next())Ct=ye(Z,Ct.value,Me),Ct!==null&&(k=f(Ct,k,ct),Rt===null?Je=Ct:Rt.sibling=Ct,Rt=Ct);return Mt&&na(Z,ct),Je}for(Ze=o(Ze);!Ct.done;ct++,Ct=re.next())Ct=he(Ze,Z,ct,Ct.value,Me),Ct!==null&&(t&&Ct.alternate!==null&&Ze.delete(Ct.key===null?ct:Ct.key),k=f(Ct,k,ct),Rt===null?Je=Ct:Rt.sibling=Ct,Rt=Ct);return t&&Ze.forEach(function(LS){return n(Z,LS)}),Mt&&na(Z,ct),Je}function Vt(Z,k,re,Me){if(typeof re=="object"&&re!==null&&re.type===L&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case E:e:{for(var Je=re.key;k!==null;){if(k.key===Je){if(Je=re.type,Je===L){if(k.tag===7){a(Z,k.sibling),Me=u(k,re.props.children),Me.return=Z,Z=Me;break e}}else if(k.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===b&&xr(Je)===k.type){a(Z,k.sibling),Me=u(k,re.props),io(Me,re),Me.return=Z,Z=Me;break e}a(Z,k);break}else n(Z,k);k=k.sibling}re.type===L?(Me=pr(re.props.children,Z.mode,Me,re.key),Me.return=Z,Z=Me):(Me=fl(re.type,re.key,re.props,null,Z.mode,Me),io(Me,re),Me.return=Z,Z=Me)}return _(Z);case A:e:{for(Je=re.key;k!==null;){if(k.key===Je)if(k.tag===4&&k.stateNode.containerInfo===re.containerInfo&&k.stateNode.implementation===re.implementation){a(Z,k.sibling),Me=u(k,re.children||[]),Me.return=Z,Z=Me;break e}else{a(Z,k);break}else n(Z,k);k=k.sibling}Me=Eu(re,Z.mode,Me),Me.return=Z,Z=Me}return _(Z);case b:return re=xr(re),Vt(Z,k,re,Me)}if(J(re))return Ye(Z,k,re,Me);if(K(re)){if(Je=K(re),typeof Je!="function")throw Error(r(150));return re=Je.call(re),$e(Z,k,re,Me)}if(typeof re.then=="function")return Vt(Z,k,vl(re),Me);if(re.$$typeof===F)return Vt(Z,k,pl(Z,re),Me);xl(Z,re)}return typeof re=="string"&&re!==""||typeof re=="number"||typeof re=="bigint"?(re=""+re,k!==null&&k.tag===6?(a(Z,k.sibling),Me=u(k,re),Me.return=Z,Z=Me):(a(Z,k),Me=yu(re,Z.mode,Me),Me.return=Z,Z=Me),_(Z)):a(Z,k)}return function(Z,k,re,Me){try{no=0;var Je=Vt(Z,k,re,Me);return $r=null,Je}catch(Ze){if(Ze===Jr||Ze===gl)throw Ze;var Rt=ii(29,Ze,null,Z.mode);return Rt.lanes=Me,Rt.return=Z,Rt}finally{}}}var Mr=Yp(!0),Zp=Yp(!1),Ia=!1;function Pu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Iu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Nt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=ul(t),Up(t,null,a),n}return cl(t,o,n,a),ul(t)}function ao(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Vn(t,a)}}function Bu(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var zu=!1;function ro(){if(zu){var t=jr;if(t!==null)throw t}}function so(t,n,a,o){zu=!1;var u=t.updateQueue;Ia=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var H=R,oe=H.next;H.next=null,_===null?f=oe:_.next=oe,_=H;var xe=t.alternate;xe!==null&&(xe=xe.updateQueue,R=xe.lastBaseUpdate,R!==_&&(R===null?xe.firstBaseUpdate=oe:R.next=oe,xe.lastBaseUpdate=H))}if(f!==null){var ye=u.baseState;_=0,xe=oe=H=null,R=f;do{var ce=R.lane&-536870913,he=ce!==R.lane;if(he?(vt&ce)===ce:(o&ce)===ce){ce!==0&&ce===Qr&&(zu=!0),xe!==null&&(xe=xe.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var Ye=t,$e=R;ce=n;var Vt=a;switch($e.tag){case 1:if(Ye=$e.payload,typeof Ye=="function"){ye=Ye.call(Vt,ye,ce);break e}ye=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=$e.payload,ce=typeof Ye=="function"?Ye.call(Vt,ye,ce):Ye,ce==null)break e;ye=v({},ye,ce);break e;case 2:Ia=!0}}ce=R.callback,ce!==null&&(t.flags|=64,he&&(t.flags|=8192),he=u.callbacks,he===null?u.callbacks=[ce]:he.push(ce))}else he={lane:ce,tag:R.tag,payload:R.payload,callback:R.callback,next:null},xe===null?(oe=xe=he,H=ye):xe=xe.next=he,_|=ce;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;he=R,R=he.next,he.next=null,u.lastBaseUpdate=he,u.shared.pending=null}}while(!0);xe===null&&(H=ye),u.baseState=H,u.firstBaseUpdate=oe,u.lastBaseUpdate=xe,f===null&&(u.shared.lanes=0),ka|=_,t.lanes=_,t.memoizedState=ye}}function Kp(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Qp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Kp(a[t],n)}var es=w(null),Sl=w(0);function jp(t,n){t=ha,pe(Sl,t),pe(es,n),ha=t|n.baseLanes}function Fu(){pe(Sl,ha),pe(es,es.current)}function Hu(){ha=Sl.current,j(es),j(Sl)}var ai=w(null),Si=null;function Fa(t){var n=t.alternate;pe(sn,sn.current&1),pe(ai,t),Si===null&&(n===null||es.current!==null||n.memoizedState!==null)&&(Si=t)}function Gu(t){pe(sn,sn.current),pe(ai,t),Si===null&&(Si=t)}function Jp(t){t.tag===22?(pe(sn,sn.current),pe(ai,t),Si===null&&(Si=t)):Ha()}function Ha(){pe(sn,sn.current),pe(ai,ai.current)}function ri(t){j(ai),Si===t&&(Si=null),j(sn)}var sn=w(0);function Ml(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zf(a)||Kf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ra=0,lt=null,Ht=null,hn=null,yl=!1,ts=!1,yr=!1,El=0,oo=0,ns=null,Ex=0;function tn(){throw Error(r(321))}function Vu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function ku(t,n,a,o,u,f){return ra=f,lt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=t===null||t.memoizedState===null?Pm:rf,yr=!1,f=a(o,u),yr=!1,ts&&(f=em(n,a,o,u)),$p(t),f}function $p(t){B.H=uo;var n=Ht!==null&&Ht.next!==null;if(ra=0,hn=Ht=lt=null,yl=!1,oo=0,ns=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&hl(t)&&(pn=!0))}function em(t,n,a,o){lt=t;var u=0;do{if(ts&&(ns=null),oo=0,ts=!1,25<=u)throw Error(r(301));if(u+=1,hn=Ht=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=Im,f=n(a,o)}while(ts);return f}function bx(){var t=B.H,n=t.useState()[0];return n=typeof n.then=="function"?lo(n):n,t=t.useState()[0],(Ht!==null?Ht.memoizedState:null)!==t&&(lt.flags|=1024),n}function Xu(){var t=El!==0;return El=0,t}function Wu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function qu(t){if(yl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}yl=!1}ra=0,hn=Ht=lt=null,ts=!1,oo=El=0,ns=null}function Fn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?lt.memoizedState=hn=t:hn=hn.next=t,hn}function on(){if(Ht===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=Ht.next;var n=hn===null?lt.memoizedState:hn.next;if(n!==null)hn=n,Ht=t;else{if(t===null)throw lt.alternate===null?Error(r(467)):Error(r(310));Ht=t,t={memoizedState:Ht.memoizedState,baseState:Ht.baseState,baseQueue:Ht.baseQueue,queue:Ht.queue,next:null},hn===null?lt.memoizedState=hn=t:hn=hn.next=t}return hn}function bl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lo(t){var n=oo;return oo+=1,ns===null&&(ns=[]),t=Xp(ns,t,n),n=lt,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Pm:rf),t}function Tl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return lo(t);if(t.$$typeof===F)return Cn(t)}throw Error(r(438,String(t)))}function Yu(t){var n=null,a=lt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=lt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=bl(),lt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=G;return n.index++,a}function sa(t,n){return typeof n=="function"?n(t):n}function Al(t){var n=on();return Zu(n,Ht,t)}function Zu(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var R=_=null,H=null,oe=n,xe=!1;do{var ye=oe.lane&-536870913;if(ye!==oe.lane?(vt&ye)===ye:(ra&ye)===ye){var ce=oe.revertLane;if(ce===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),ye===Qr&&(xe=!0);else if((ra&ce)===ce){oe=oe.next,ce===Qr&&(xe=!0);continue}else ye={lane:0,revertLane:oe.revertLane,gesture:null,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null},H===null?(R=H=ye,_=f):H=H.next=ye,lt.lanes|=ce,ka|=ce;ye=oe.action,yr&&a(f,ye),f=oe.hasEagerState?oe.eagerState:a(f,ye)}else ce={lane:ye,revertLane:oe.revertLane,gesture:oe.gesture,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null},H===null?(R=H=ce,_=f):H=H.next=ce,lt.lanes|=ye,ka|=ye;oe=oe.next}while(oe!==null&&oe!==n);if(H===null?_=f:H.next=R,!ni(f,t.memoizedState)&&(pn=!0,xe&&(a=jr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=H,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Ku(t){var n=on(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ni(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function tm(t,n,a){var o=lt,u=on(),f=Mt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ni((Ht||u).memoizedState,a);if(_&&(u.memoizedState=a,pn=!0),u=u.queue,Ju(am.bind(null,o,u,t),[t]),u.getSnapshot!==n||_||hn!==null&&hn.memoizedState.tag&1){if(o.flags|=2048,is(9,{destroy:void 0},im.bind(null,o,u,a,n),null),qt===null)throw Error(r(349));f||(ra&127)!==0||nm(o,n,a)}return a}function nm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=lt.updateQueue,n===null?(n=bl(),lt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function im(t,n,a,o){n.value=a,n.getSnapshot=o,rm(n)&&sm(t)}function am(t,n,a){return a(function(){rm(n)&&sm(t)})}function rm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function sm(t){var n=hr(t,2);n!==null&&Kn(n,t,2)}function Qu(t){var n=Fn();if(typeof t=="function"){var a=t;if(t=a(),yr){Re(!0);try{a()}finally{Re(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},n}function om(t,n,a,o){return t.baseState=a,Zu(t,Ht,typeof o=="function"?o:sa)}function Tx(t,n,a,o,u){if(wl(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};B.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,lm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function lm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var f=B.T,_={};B.T=_;try{var R=a(u,o),H=B.S;H!==null&&H(_,R),cm(t,n,R)}catch(oe){ju(t,n,oe)}finally{f!==null&&_.types!==null&&(f.types=_.types),B.T=f}}else try{f=a(u,o),cm(t,n,f)}catch(oe){ju(t,n,oe)}}function cm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){um(t,n,o)},function(o){return ju(t,n,o)}):um(t,n,a)}function um(t,n,a){n.status="fulfilled",n.value=a,fm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,lm(t,a)))}function ju(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,fm(n),n=n.next;while(n!==o)}t.action=null}function fm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function dm(t,n){return n}function hm(t,n){if(Mt){var a=qt.formState;if(a!==null){e:{var o=lt;if(Mt){if(Zt){t:{for(var u=Zt,f=xi;u.nodeType!==8;){if(!f){u=null;break t}if(u=Mi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Zt=Mi(u.nextSibling),o=u.data==="F!";break e}}Oa(o)}o=!1}o&&(n=a[0])}}return a=Fn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:n},a.queue=o,a=Nm.bind(null,lt,o),o.dispatch=a,o=Qu(!1),f=af.bind(null,lt,!1,o.queue),o=Fn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=Tx.bind(null,lt,u,f,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function pm(t){var n=on();return mm(n,Ht,t)}function mm(t,n,a){if(n=Zu(t,n,dm)[0],t=Al(sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=lo(n)}catch(_){throw _===Jr?gl:_}else o=n;n=on();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(lt.flags|=2048,is(9,{destroy:void 0},Ax.bind(null,u,a),null)),[o,f,t]}function Ax(t,n){t.action=n}function gm(t){var n=on(),a=Ht;if(a!==null)return mm(n,a,t);on(),n=n.memoizedState,a=on();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function is(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=lt.updateQueue,n===null&&(n=bl(),lt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function _m(){return on().memoizedState}function Rl(t,n,a,o){var u=Fn();lt.flags|=t,u.memoizedState=is(1|n,{destroy:void 0},a,o===void 0?null:o)}function Cl(t,n,a,o){var u=on();o=o===void 0?null:o;var f=u.memoizedState.inst;Ht!==null&&o!==null&&Vu(o,Ht.memoizedState.deps)?u.memoizedState=is(n,f,a,o):(lt.flags|=t,u.memoizedState=is(1|n,f,a,o))}function vm(t,n){Rl(8390656,8,t,n)}function Ju(t,n){Cl(2048,8,t,n)}function Rx(t){lt.flags|=4;var n=lt.updateQueue;if(n===null)n=bl(),lt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function xm(t){var n=on().memoizedState;return Rx({ref:n,nextImpl:t}),function(){if((Nt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Sm(t,n){return Cl(4,2,t,n)}function Mm(t,n){return Cl(4,4,t,n)}function ym(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Em(t,n,a){a=a!=null?a.concat([t]):null,Cl(4,4,ym.bind(null,n,t),a)}function $u(){}function bm(t,n){var a=on();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Vu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Tm(t,n){var a=on();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Vu(n,o[1]))return o[0];if(o=t(),yr){Re(!0);try{t()}finally{Re(!1)}}return a.memoizedState=[o,n],o}function ef(t,n,a){return a===void 0||(ra&1073741824)!==0&&(vt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Ag(),lt.lanes|=t,ka|=t,a)}function Am(t,n,a,o){return ni(a,n)?a:es.current!==null?(t=ef(t,a,o),ni(t,n)||(pn=!0),t):(ra&42)===0||(ra&1073741824)!==0&&(vt&261930)===0?(pn=!0,t.memoizedState=a):(t=Ag(),lt.lanes|=t,ka|=t,n)}function Rm(t,n,a,o,u){var f=z.p;z.p=f!==0&&8>f?f:8;var _=B.T,R={};B.T=R,af(t,!1,n,a);try{var H=u(),oe=B.S;if(oe!==null&&oe(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var xe=yx(H,o);co(t,n,xe,li(t))}else co(t,n,o,li(t))}catch(ye){co(t,n,{then:function(){},status:"rejected",reason:ye},li())}finally{z.p=f,_!==null&&R.types!==null&&(_.types=R.types),B.T=_}}function Cx(){}function tf(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=Cm(t).queue;Rm(t,u,n,te,a===null?Cx:function(){return wm(t),a(o)})}function Cm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:te},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function wm(t){var n=Cm(t);n.next===null&&(n=t.alternate.memoizedState),co(t,n.next.queue,{},li())}function nf(){return Cn(Ro)}function Dm(){return on().memoizedState}function Um(){return on().memoizedState}function wx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ba(a);var o=za(n,t,a);o!==null&&(Kn(o,n,a),ao(o,n,a)),n={cache:Uu()},t.payload=n;return}n=n.return}}function Dx(t,n,a){var o=li();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wl(t)?Lm(n,a):(a=Su(t,n,a,o),a!==null&&(Kn(a,t,o),Om(a,n,o)))}function Nm(t,n,a){var o=li();co(t,n,a,o)}function co(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wl(t))Lm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,R=f(_,a);if(u.hasEagerState=!0,u.eagerState=R,ni(R,_))return cl(t,n,u,0),qt===null&&ll(),!1}catch{}finally{}if(a=Su(t,n,u,o),a!==null)return Kn(a,t,o),Om(a,n,o),!0}return!1}function af(t,n,a,o){if(o={lane:2,revertLane:If(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},wl(t)){if(n)throw Error(r(479))}else n=Su(t,a,o,2),n!==null&&Kn(n,t,2)}function wl(t){var n=t.alternate;return t===lt||n!==null&&n===lt}function Lm(t,n){ts=yl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Om(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Vn(t,a)}}var uo={readContext:Cn,use:Tl,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};uo.useEffectEvent=tn;var Pm={readContext:Cn,use:Tl,useCallback:function(t,n){return Fn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:vm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Rl(4194308,4,ym.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Rl(4194308,4,t,n)},useInsertionEffect:function(t,n){Rl(4,2,t,n)},useMemo:function(t,n){var a=Fn();n=n===void 0?null:n;var o=t();if(yr){Re(!0);try{t()}finally{Re(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Fn();if(a!==void 0){var u=a(n);if(yr){Re(!0);try{a(n)}finally{Re(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Dx.bind(null,lt,t),[o.memoizedState,t]},useRef:function(t){var n=Fn();return t={current:t},n.memoizedState=t},useState:function(t){t=Qu(t);var n=t.queue,a=Nm.bind(null,lt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:$u,useDeferredValue:function(t,n){var a=Fn();return ef(a,t,n)},useTransition:function(){var t=Qu(!1);return t=Rm.bind(null,lt,t.queue,!0,!1),Fn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=lt,u=Fn();if(Mt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),qt===null)throw Error(r(349));(vt&127)!==0||nm(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,vm(am.bind(null,o,f,t),[t]),o.flags|=2048,is(9,{destroy:void 0},im.bind(null,o,f,a,n),null),a},useId:function(){var t=Fn(),n=qt.identifierPrefix;if(Mt){var a=Gi,o=Hi;a=(o&~(1<<32-Ge(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=El++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Ex++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:nf,useFormState:hm,useActionState:hm,useOptimistic:function(t){var n=Fn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=af.bind(null,lt,!0,a),a.dispatch=n,[t,n]},useMemoCache:Yu,useCacheRefresh:function(){return Fn().memoizedState=wx.bind(null,lt)},useEffectEvent:function(t){var n=Fn(),a={impl:t};return n.memoizedState=a,function(){if((Nt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},rf={readContext:Cn,use:Tl,useCallback:bm,useContext:Cn,useEffect:Ju,useImperativeHandle:Em,useInsertionEffect:Sm,useLayoutEffect:Mm,useMemo:Tm,useReducer:Al,useRef:_m,useState:function(){return Al(sa)},useDebugValue:$u,useDeferredValue:function(t,n){var a=on();return Am(a,Ht.memoizedState,t,n)},useTransition:function(){var t=Al(sa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:lo(t),n]},useSyncExternalStore:tm,useId:Dm,useHostTransitionStatus:nf,useFormState:pm,useActionState:pm,useOptimistic:function(t,n){var a=on();return om(a,Ht,t,n)},useMemoCache:Yu,useCacheRefresh:Um};rf.useEffectEvent=xm;var Im={readContext:Cn,use:Tl,useCallback:bm,useContext:Cn,useEffect:Ju,useImperativeHandle:Em,useInsertionEffect:Sm,useLayoutEffect:Mm,useMemo:Tm,useReducer:Ku,useRef:_m,useState:function(){return Ku(sa)},useDebugValue:$u,useDeferredValue:function(t,n){var a=on();return Ht===null?ef(a,t,n):Am(a,Ht.memoizedState,t,n)},useTransition:function(){var t=Ku(sa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:lo(t),n]},useSyncExternalStore:tm,useId:Dm,useHostTransitionStatus:nf,useFormState:gm,useActionState:gm,useOptimistic:function(t,n){var a=on();return Ht!==null?om(a,Ht,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Yu,useCacheRefresh:Um};Im.useEffectEvent=xm;function sf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:v({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var of={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=li(),u=Ba(o);u.payload=n,a!=null&&(u.callback=a),n=za(t,u,o),n!==null&&(Kn(n,t,o),ao(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=li(),u=Ba(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=za(t,u,o),n!==null&&(Kn(n,t,o),ao(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),o=Ba(a);o.tag=2,n!=null&&(o.callback=n),n=za(t,o,a),n!==null&&(Kn(n,t,a),ao(n,t,a))}};function Bm(t,n,a,o,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,_):n.prototype&&n.prototype.isPureReactComponent?!Qs(a,o)||!Qs(u,f):!0}function zm(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&of.enqueueReplaceState(n,n.state,null)}function Er(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=v({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Fm(t){ol(t)}function Hm(t){console.error(t)}function Gm(t){ol(t)}function Dl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Vm(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function lf(t,n,a){return a=Ba(a),a.tag=3,a.payload={element:null},a.callback=function(){Dl(t,n)},a}function km(t){return t=Ba(t),t.tag=3,t}function Xm(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){Vm(n,a,o)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Vm(n,a,o),typeof u!="function"&&(Xa===null?Xa=new Set([this]):Xa.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function Ux(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Kr(n,a,u,!0),a=ai.current,a!==null){switch(a.tag){case 31:case 13:return Si===null?Vl():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===_l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Lf(t,o,u)),!1;case 22:return a.flags|=65536,o===_l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Lf(t,o,u)),!1}throw Error(r(435,a.tag))}return Lf(t,o,u),Vl(),!1}if(Mt)return n=ai.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Au&&(t=Error(r(422),{cause:o}),$s(gi(t,a)))):(o!==Au&&(n=Error(r(423),{cause:o}),$s(gi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=gi(o,a),u=lf(t.stateNode,o,u),Bu(t,u),nn!==4&&(nn=2)),!1;var f=Error(r(520),{cause:o});if(f=gi(f,a),xo===null?xo=[f]:xo.push(f),nn!==4&&(nn=2),n===null)return!0;o=gi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=lf(a.stateNode,o,t),Bu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Xa===null||!Xa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=km(u),Xm(u,t,a,o),Bu(a,u),!1}a=a.return}while(a!==null);return!1}var cf=Error(r(461)),pn=!1;function wn(t,n,a,o){n.child=t===null?Zp(n,null,a,o):Mr(n,t.child,a,o)}function Wm(t,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var _={};for(var R in o)R!=="ref"&&(_[R]=o[R])}else _=o;return _r(n),o=ku(t,n,a,_,f,u),R=Xu(),t!==null&&!pn?(Wu(t,n,u),oa(t,n,u)):(Mt&&R&&bu(n),n.flags|=1,wn(t,n,o,u),n.child)}function qm(t,n,a,o,u){if(t===null){var f=a.type;return typeof f=="function"&&!Mu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ym(t,n,f,o,u)):(t=fl(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!_f(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Qs,a(_,o)&&t.ref===n.ref)return oa(t,n,u)}return n.flags|=1,t=ta(f,o),t.ref=n.ref,t.return=n,n.child=t}function Ym(t,n,a,o,u){if(t!==null){var f=t.memoizedProps;if(Qs(f,o)&&t.ref===n.ref)if(pn=!1,n.pendingProps=o=f,_f(t,u))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,oa(t,n,u)}return uf(t,n,a,o,u)}function Zm(t,n,a,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return Km(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ml(n,f!==null?f.cachePool:null),f!==null?jp(n,f):Fu(),Jp(n);else return o=n.lanes=536870912,Km(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(ml(n,f.cachePool),jp(n,f),Ha(),n.memoizedState=null):(t!==null&&ml(n,null),Fu(),Ha());return wn(t,n,u,a),n.child}function fo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Km(t,n,a,o,u){var f=Lu();return f=f===null?null:{parent:dn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ml(n,null),Fu(),Jp(n),t!==null&&Kr(t,n,o,!0),n.childLanes=u,null}function Ul(t,n){return n=Ll({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Qm(t,n,a){return Mr(n,t.child,null,a),t=Ul(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function Nx(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Mt){if(o.mode==="hidden")return t=Ul(n,o),n.lanes=536870912,fo(null,t);if(Gu(n),(t=Zt)?(t=l0(t,xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Lp(t),a.return=n,n.child=a,Rn=n,Zt=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return Ul(n,o)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Gu(n),u)if(n.flags&256)n.flags&=-257,n=Qm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Kr(t,n,a,!1),u=(a&t.childLanes)!==0,pn||u){if(o=qt,o!==null&&(_=ei(o,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,hr(t,_),Kn(o,t,_),cf;Vl(),n=Qm(t,n,a)}else t=f.treeContext,Zt=Mi(_.nextSibling),Rn=n,Mt=!0,La=null,xi=!1,t!==null&&Ip(n,t),n=Ul(n,o),n.flags|=4096;return n}return t=ta(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Nl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function uf(t,n,a,o,u){return _r(n),a=ku(t,n,a,o,void 0,u),o=Xu(),t!==null&&!pn?(Wu(t,n,u),oa(t,n,u)):(Mt&&o&&bu(n),n.flags|=1,wn(t,n,a,u),n.child)}function jm(t,n,a,o,u,f){return _r(n),n.updateQueue=null,a=em(n,o,a,u),$p(t),o=Xu(),t!==null&&!pn?(Wu(t,n,f),oa(t,n,f)):(Mt&&o&&bu(n),n.flags|=1,wn(t,n,a,f),n.child)}function Jm(t,n,a,o,u){if(_r(n),n.stateNode===null){var f=Wr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Cn(_)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=of,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Pu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Cn(_):Wr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(sf(n,a,_,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&of.enqueueReplaceState(f,f.state,null),so(n,o,f,u),ro(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,H=Er(a,R);f.props=H;var oe=f.context,xe=a.contextType;_=Wr,typeof xe=="object"&&xe!==null&&(_=Cn(xe));var ye=a.getDerivedStateFromProps;xe=typeof ye=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,xe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||oe!==_)&&zm(n,f,o,_),Ia=!1;var ce=n.memoizedState;f.state=ce,so(n,o,f,u),ro(),oe=n.memoizedState,R||ce!==oe||Ia?(typeof ye=="function"&&(sf(n,a,ye,o),oe=n.memoizedState),(H=Ia||Bm(n,a,H,o,ce,oe,_))?(xe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=oe),f.props=o,f.state=oe,f.context=_,o=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Iu(t,n),_=n.memoizedProps,xe=Er(a,_),f.props=xe,ye=n.pendingProps,ce=f.context,oe=a.contextType,H=Wr,typeof oe=="object"&&oe!==null&&(H=Cn(oe)),R=a.getDerivedStateFromProps,(oe=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==ye||ce!==H)&&zm(n,f,o,H),Ia=!1,ce=n.memoizedState,f.state=ce,so(n,o,f,u),ro();var he=n.memoizedState;_!==ye||ce!==he||Ia||t!==null&&t.dependencies!==null&&hl(t.dependencies)?(typeof R=="function"&&(sf(n,a,R,o),he=n.memoizedState),(xe=Ia||Bm(n,a,xe,o,ce,he,H)||t!==null&&t.dependencies!==null&&hl(t.dependencies))?(oe||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,he,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,he,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&ce===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&ce===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=he),f.props=o,f.state=he,f.context=H,o=xe):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&ce===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&ce===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Nl(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Mr(n,t.child,null,u),n.child=Mr(n,null,a,u)):wn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=oa(t,n,u),t}function $m(t,n,a,o){return mr(),n.flags|=256,wn(t,n,a,o),n.child}var ff={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function df(t){return{baseLanes:t,cachePool:Vp()}}function hf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function eg(t,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(sn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Mt){if(u?Fa(n):Ha(),(t=Zt)?(t=l0(t,xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Lp(t),a.return=n,n.child=a,Rn=n,Zt=null)):t=null,t===null)throw Oa(n);return Kf(t)?n.lanes=32:n.lanes=536870912,null}var R=o.children;return o=o.fallback,u?(Ha(),u=n.mode,R=Ll({mode:"hidden",children:R},u),o=pr(o,u,a,null),R.return=n,o.return=n,R.sibling=o,n.child=R,o=n.child,o.memoizedState=df(a),o.childLanes=hf(t,_,a),n.memoizedState=ff,fo(null,o)):(Fa(n),pf(n,R))}var H=t.memoizedState;if(H!==null&&(R=H.dehydrated,R!==null)){if(f)n.flags&256?(Fa(n),n.flags&=-257,n=mf(t,n,a)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,n=null):(Ha(),R=o.fallback,u=n.mode,o=Ll({mode:"visible",children:o.children},u),R=pr(R,u,a,null),R.flags|=2,o.return=n,R.return=n,o.sibling=R,n.child=o,Mr(n,t.child,null,a),o=n.child,o.memoizedState=df(a),o.childLanes=hf(t,_,a),n.memoizedState=ff,n=fo(null,o));else if(Fa(n),Kf(R)){if(_=R.nextSibling&&R.nextSibling.dataset,_)var oe=_.dgst;_=oe,o=Error(r(419)),o.stack="",o.digest=_,$s({value:o,source:null,stack:null}),n=mf(t,n,a)}else if(pn||Kr(t,n,a,!1),_=(a&t.childLanes)!==0,pn||_){if(_=qt,_!==null&&(o=ei(_,a),o!==0&&o!==H.retryLane))throw H.retryLane=o,hr(t,o),Kn(_,t,o),cf;Zf(R)||Vl(),n=mf(t,n,a)}else Zf(R)?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,Zt=Mi(R.nextSibling),Rn=n,Mt=!0,La=null,xi=!1,t!==null&&Ip(n,t),n=pf(n,o.children),n.flags|=4096);return n}return u?(Ha(),R=o.fallback,u=n.mode,H=t.child,oe=H.sibling,o=ta(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,oe!==null?R=ta(oe,R):(R=pr(R,u,a,null),R.flags|=2),R.return=n,o.return=n,o.sibling=R,n.child=o,fo(null,o),o=n.child,R=t.child.memoizedState,R===null?R=df(a):(u=R.cachePool,u!==null?(H=dn._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=Vp(),R={baseLanes:R.baseLanes|a,cachePool:u}),o.memoizedState=R,o.childLanes=hf(t,_,a),n.memoizedState=ff,fo(t.child,o)):(Fa(n),a=t.child,t=a.sibling,a=ta(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function pf(t,n){return n=Ll({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ll(t,n){return t=ii(22,t,null,n),t.lanes=0,t}function mf(t,n,a){return Mr(n,t.child,null,a),t=pf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function tg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),wu(t.return,n,a)}function gf(t,n,a,o,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=o,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function ng(t,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var _=sn.current,R=(_&2)!==0;if(R?(_=_&1|2,n.flags|=128):_&=1,pe(sn,_),wn(t,n,o,a),o=Mt?Js:0,!R&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&tg(t,a,n);else if(t.tag===19)tg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Ml(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),gf(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ml(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}gf(n,!0,a,null,f,o);break;case"together":gf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function oa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Kr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ta(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ta(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function _f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&hl(t)))}function Lx(t,n,a){switch(n.tag){case 3:ve(n,n.stateNode.containerInfo),Pa(n,dn,t.memoizedState.cache),mr();break;case 27:case 5:et(n);break;case 4:ve(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Gu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Fa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?eg(t,n,a):(Fa(n),t=oa(t,n,a),t!==null?t.sibling:null);Fa(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Kr(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return ng(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),pe(sn,sn.current),o)break;return null;case 22:return n.lanes=0,Zm(t,n,a,n.pendingProps);case 24:Pa(n,dn,t.memoizedState.cache)}return oa(t,n,a)}function ig(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!_f(t,a)&&(n.flags&128)===0)return pn=!1,Lx(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Mt&&(n.flags&1048576)!==0&&Pp(n,Js,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=xr(n.elementType),n.type=t,typeof t=="function")Mu(t)?(o=Er(t,o),n.tag=1,n=Jm(null,n,t,o,a)):(n.tag=0,n=uf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===C){n.tag=11,n=Wm(null,n,t,o,a);break e}else if(u===I){n.tag=14,n=qm(null,n,t,o,a);break e}}throw n=Y(t)||t,Error(r(306,n,""))}}return n;case 0:return uf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Er(o,n.pendingProps),Jm(t,n,o,u,a);case 3:e:{if(ve(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Iu(t,n),so(n,o,null,a);var _=n.memoizedState;if(o=_.cache,Pa(n,dn,o),o!==f.cache&&Du(n,[dn],a,!0),ro(),o=_.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=$m(t,n,o,a);break e}else if(o!==u){u=gi(Error(r(424)),n),$s(u),n=$m(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Zt=Mi(t.firstChild),Rn=n,Mt=!0,La=null,xi=!0,a=Zp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(mr(),o===u){n=oa(t,n,a);break e}wn(t,n,o,a)}n=n.child}return n;case 26:return Nl(t,n),t===null?(a=p0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Mt||(a=n.type,t=n.pendingProps,o=Kl(Xe.current).createElement(a),o[cn]=n,o[An]=t,Dn(o,a,t),un(o),n.stateNode=o):n.memoizedState=p0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&Mt&&(o=n.stateNode=f0(n.type,n.pendingProps,Xe.current),Rn=n,xi=!0,u=Zt,Za(n.type)?(Qf=u,Zt=Mi(o.firstChild)):Zt=u),wn(t,n,n.pendingProps.children,a),Nl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Mt&&((u=o=Zt)&&(o=cS(o,n.type,n.pendingProps,xi),o!==null?(n.stateNode=o,Rn=n,Zt=Mi(o.firstChild),xi=!1,u=!0):u=!1),u||Oa(n)),et(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,o=f.children,Wf(u,f)?o=null:_!==null&&Wf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=ku(t,n,bx,null,null,a),Ro._currentValue=u),Nl(t,n),wn(t,n,o,a),n.child;case 6:return t===null&&Mt&&((t=a=Zt)&&(a=uS(a,n.pendingProps,xi),a!==null?(n.stateNode=a,Rn=n,Zt=null,t=!0):t=!1),t||Oa(n)),null;case 13:return eg(t,n,a);case 4:return ve(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Mr(n,null,o,a):wn(t,n,o,a),n.child;case 11:return Wm(t,n,n.type,n.pendingProps,a);case 7:return wn(t,n,n.pendingProps,a),n.child;case 8:return wn(t,n,n.pendingProps.children,a),n.child;case 12:return wn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Pa(n,n.type,o.value),wn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,_r(n),u=Cn(u),o=o(u),n.flags|=1,wn(t,n,o,a),n.child;case 14:return qm(t,n,n.type,n.pendingProps,a);case 15:return Ym(t,n,n.type,n.pendingProps,a);case 19:return ng(t,n,a);case 31:return Nx(t,n,a);case 22:return Zm(t,n,a,n.pendingProps);case 24:return _r(n),o=Cn(dn),t===null?(u=Lu(),u===null&&(u=qt,f=Uu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Pu(n),Pa(n,dn,u)):((t.lanes&a)!==0&&(Iu(t,n),so(n,null,null,a),ro()),u=t.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Pa(n,dn,o)):(o=f.cache,Pa(n,dn,o),o!==u.cache&&Du(n,[dn],a,!0))),wn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function la(t){t.flags|=4}function vf(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Dg())t.flags|=8192;else throw Sr=_l,Ou}else t.flags&=-16777217}function ag(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!x0(n))if(Dg())t.flags|=8192;else throw Sr=_l,Ou}function Ol(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ee():536870912,t.lanes|=n,os|=n)}function ho(t,n){if(!Mt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Kt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Ox(t,n,a){var o=n.pendingProps;switch(Tu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(n),null;case 1:return Kt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),aa(dn),Ae(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Zr(n)?la(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ru())),Kt(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(la(n),f!==null?(Kt(n),ag(n,f)):(Kt(n),vf(n,u,null,o,a))):f?f!==t.memoizedState?(la(n),Kt(n),ag(n,f)):(Kt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&la(n),Kt(n),vf(n,u,t,o,a)),null;case 27:if(He(n),a=Xe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}t=be.current,Zr(n)?Bp(n):(t=f0(u,o,a),n.stateNode=t,la(n))}return Kt(n),null;case 5:if(He(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}if(f=be.current,Zr(n))Bp(n);else{var _=Kl(Xe.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?_.createElement("select",{is:o.is}):_.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?_.createElement(u,{is:o.is}):_.createElement(u)}}f[cn]=n,f[An]=o;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;e:switch(Dn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&la(n)}}return Kt(n),vf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=Xe.current,Zr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[cn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||e0(t.nodeValue,a)),t||Oa(n,!0)}else t=Kl(t).createTextNode(o),t[cn]=n,n.stateNode=t}return Kt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Zr(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[cn]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),t=!1}else a=Ru(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Kt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Zr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[cn]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),u=!1}else u=Ru(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ol(n,n.updateQueue),Kt(n),null);case 4:return Ae(),t===null&&Hf(n.stateNode.containerInfo),Kt(n),null;case 10:return aa(n.type),Kt(n),null;case 19:if(j(sn),o=n.memoizedState,o===null)return Kt(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)ho(o,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ml(t),f!==null){for(n.flags|=128,ho(o,!1),t=f.updateQueue,n.updateQueue=t,Ol(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Np(a,t),a=a.sibling;return pe(sn,sn.current&1|2),Mt&&na(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Ot()>Fl&&(n.flags|=128,u=!0,ho(o,!1),n.lanes=4194304)}else{if(!u)if(t=Ml(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Ol(n,t),ho(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Mt)return Kt(n),null}else 2*Ot()-o.renderingStartTime>Fl&&a!==536870912&&(n.flags|=128,u=!0,ho(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Ot(),t.sibling=null,a=sn.current,pe(sn,u?a&1|2:a&1),Mt&&na(n,o.treeForkCount),t):(Kt(n),null);case 22:case 23:return ri(n),Hu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Kt(n),n.subtreeFlags&6&&(n.flags|=8192)):Kt(n),a=n.updateQueue,a!==null&&Ol(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&j(vr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),aa(dn),Kt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Px(t,n){switch(Tu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return aa(dn),Ae(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return He(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(r(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return j(sn),null;case 4:return Ae(),null;case 10:return aa(n.type),null;case 22:case 23:return ri(n),Hu(),t!==null&&j(vr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return aa(dn),null;case 25:return null;default:return null}}function rg(t,n){switch(Tu(n),n.tag){case 3:aa(dn),Ae();break;case 26:case 27:case 5:He(n);break;case 4:Ae();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:j(sn);break;case 10:aa(n.type);break;case 22:case 23:ri(n),Hu(),t!==null&&j(vr);break;case 24:aa(dn)}}function po(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var f=a.create,_=a.inst;o=f(),_.destroy=o}a=a.next}while(a!==u)}}catch(R){It(n,n.return,R)}}function Ga(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var _=o.inst,R=_.destroy;if(R!==void 0){_.destroy=void 0,u=n;var H=a,oe=R;try{oe()}catch(xe){It(u,H,xe)}}}o=o.next}while(o!==f)}}catch(xe){It(n,n.return,xe)}}function sg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Qp(n,a)}catch(o){It(t,t.return,o)}}}function og(t,n,a){a.props=Er(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){It(t,n,o)}}function mo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){It(t,n,u)}}function Vi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){It(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){It(t,n,u)}else a.current=null}function lg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){It(t,t.return,u)}}function xf(t,n,a){try{var o=t.stateNode;iS(o,t.type,a,n),o[An]=n}catch(u){It(t,t.return,u)}}function cg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function Sf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||cg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=pi));else if(o!==4&&(o===27&&Za(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Mf(t,n,a),t=t.sibling;t!==null;)Mf(t,n,a),t=t.sibling}function Pl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Za(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Pl(t,n,a),t=t.sibling;t!==null;)Pl(t,n,a),t=t.sibling}function ug(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Dn(n,o,a),n[cn]=t,n[An]=a}catch(f){It(t,t.return,f)}}var ca=!1,mn=!1,yf=!1,fg=typeof WeakSet=="function"?WeakSet:Set,En=null;function Ix(t,n){if(t=t.containerInfo,kf=nc,t=Ep(t),pu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var _=0,R=-1,H=-1,oe=0,xe=0,ye=t,ce=null;t:for(;;){for(var he;ye!==a||u!==0&&ye.nodeType!==3||(R=_+u),ye!==f||o!==0&&ye.nodeType!==3||(H=_+o),ye.nodeType===3&&(_+=ye.nodeValue.length),(he=ye.firstChild)!==null;)ce=ye,ye=he;for(;;){if(ye===t)break t;if(ce===a&&++oe===u&&(R=_),ce===f&&++xe===o&&(H=_),(he=ye.nextSibling)!==null)break;ye=ce,ce=ye.parentNode}ye=he}a=R===-1||H===-1?null:{start:R,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Xf={focusedElem:t,selectionRange:a},nc=!1,En=n;En!==null;)if(n=En,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,En=t;else for(;En!==null;){switch(n=En,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Ye=Er(a.type,u);t=o.getSnapshotBeforeUpdate(Ye,f),o.__reactInternalSnapshotBeforeUpdate=t}catch($e){It(a,a.return,$e)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Yf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Yf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,En=t;break}En=n.return}}function dg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:fa(t,a),o&4&&po(5,a);break;case 1:if(fa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){It(a,a.return,_)}else{var u=Er(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){It(a,a.return,_)}}o&64&&sg(a),o&512&&mo(a,a.return);break;case 3:if(fa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Qp(t,n)}catch(_){It(a,a.return,_)}}break;case 27:n===null&&o&4&&ug(a);case 26:case 5:fa(t,a),n===null&&o&4&&lg(a),o&512&&mo(a,a.return);break;case 12:fa(t,a);break;case 31:fa(t,a),o&4&&mg(t,a);break;case 13:fa(t,a),o&4&&gg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Wx.bind(null,a),fS(t,a))));break;case 22:if(o=a.memoizedState!==null||ca,!o){n=n!==null&&n.memoizedState!==null||mn,u=ca;var f=mn;ca=o,(mn=n)&&!f?da(t,a,(a.subtreeFlags&8772)!==0):fa(t,a),ca=u,mn=f}break;case 30:break;default:fa(t,a)}}function hg(t){var n=t.alternate;n!==null&&(t.alternate=null,hg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ca(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var jt=null,Wn=!1;function ua(t,n,a){for(a=a.child;a!==null;)pg(t,n,a),a=a.sibling}function pg(t,n,a){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(ge,a)}catch{}switch(a.tag){case 26:mn||Vi(a,n),ua(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mn||Vi(a,n);var o=jt,u=Wn;Za(a.type)&&(jt=a.stateNode,Wn=!1),ua(t,n,a),bo(a.stateNode),jt=o,Wn=u;break;case 5:mn||Vi(a,n);case 6:if(o=jt,u=Wn,jt=null,ua(t,n,a),jt=o,Wn=u,jt!==null)if(Wn)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(f){It(a,n,f)}else try{jt.removeChild(a.stateNode)}catch(f){It(a,n,f)}break;case 18:jt!==null&&(Wn?(t=jt,s0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ms(t)):s0(jt,a.stateNode));break;case 4:o=jt,u=Wn,jt=a.stateNode.containerInfo,Wn=!0,ua(t,n,a),jt=o,Wn=u;break;case 0:case 11:case 14:case 15:Ga(2,a,n),mn||Ga(4,a,n),ua(t,n,a);break;case 1:mn||(Vi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&og(a,n,o)),ua(t,n,a);break;case 21:ua(t,n,a);break;case 22:mn=(o=mn)||a.memoizedState!==null,ua(t,n,a),mn=o;break;default:ua(t,n,a)}}function mg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ms(t)}catch(a){It(n,n.return,a)}}}function gg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ms(t)}catch(a){It(n,n.return,a)}}function Bx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new fg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new fg),n;default:throw Error(r(435,t.tag))}}function Il(t,n){var a=Bx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=qx.bind(null,t,o);o.then(u,u)}})}function qn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=t,_=n,R=_;e:for(;R!==null;){switch(R.tag){case 27:if(Za(R.type)){jt=R.stateNode,Wn=!1;break e}break;case 5:jt=R.stateNode,Wn=!1;break e;case 3:case 4:jt=R.stateNode.containerInfo,Wn=!0;break e}R=R.return}if(jt===null)throw Error(r(160));pg(f,_,u),jt=null,Wn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)_g(n,t),n=n.sibling}var Di=null;function _g(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:qn(n,t),Yn(t),o&4&&(Ga(3,t,t.return),po(3,t),Ga(5,t,t.return));break;case 1:qn(n,t),Yn(t),o&512&&(mn||a===null||Vi(a,a.return)),o&64&&ca&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Di;if(qn(n,t),Yn(t),o&512&&(mn||a===null||Vi(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Ra]||f[cn]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),Dn(f,o,a),f[cn]=t,un(f),o=f;break e;case"link":var _=_0("link","href",u).get(o+(a.href||""));if(_){for(var R=0;R<_.length;R++)if(f=_[R],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(R,1);break t}}f=u.createElement(o),Dn(f,o,a),u.head.appendChild(f);break;case"meta":if(_=_0("meta","content",u).get(o+(a.content||""))){for(R=0;R<_.length;R++)if(f=_[R],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(R,1);break t}}f=u.createElement(o),Dn(f,o,a),u.head.appendChild(f);break;default:throw Error(r(468,o))}f[cn]=t,un(f),o=f}t.stateNode=o}else v0(u,t.type,t.stateNode);else t.stateNode=g0(u,o,t.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?v0(u,t.type,t.stateNode):g0(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&xf(t,t.memoizedProps,a.memoizedProps)}break;case 27:qn(n,t),Yn(t),o&512&&(mn||a===null||Vi(a,a.return)),a!==null&&o&4&&xf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(qn(n,t),Yn(t),o&512&&(mn||a===null||Vi(a,a.return)),t.flags&32){u=t.stateNode;try{zn(u,"")}catch(Ye){It(t,t.return,Ye)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,xf(t,u,a!==null?a.memoizedProps:u)),o&1024&&(yf=!0);break;case 6:if(qn(n,t),Yn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Ye){It(t,t.return,Ye)}}break;case 3:if(Jl=null,u=Di,Di=Ql(n.containerInfo),qn(n,t),Di=u,Yn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{ms(n.containerInfo)}catch(Ye){It(t,t.return,Ye)}yf&&(yf=!1,vg(t));break;case 4:o=Di,Di=Ql(t.stateNode.containerInfo),qn(n,t),Yn(t),Di=o;break;case 12:qn(n,t),Yn(t);break;case 31:qn(n,t),Yn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Il(t,o)));break;case 13:qn(n,t),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(zl=Ot()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Il(t,o)));break;case 22:u=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,oe=ca,xe=mn;if(ca=oe||u,mn=xe||H,qn(n,t),mn=xe,ca=oe,Yn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||ca||mn||br(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(f=H.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{R=H.stateNode;var ye=H.memoizedProps.style,ce=ye!=null&&ye.hasOwnProperty("display")?ye.display:null;R.style.display=ce==null||typeof ce=="boolean"?"":(""+ce).trim()}}catch(Ye){It(H,H.return,Ye)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(Ye){It(H,H.return,Ye)}}}else if(n.tag===18){if(a===null){H=n;try{var he=H.stateNode;u?o0(he,!0):o0(H.stateNode,!1)}catch(Ye){It(H,H.return,Ye)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Il(t,a))));break;case 19:qn(n,t),Yn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Il(t,o)));break;case 30:break;case 21:break;default:qn(n,t),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(cg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=Sf(t);Pl(t,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(zn(_,""),a.flags&=-33);var R=Sf(t);Pl(t,R,_);break;case 3:case 4:var H=a.stateNode.containerInfo,oe=Sf(t);Mf(t,oe,H);break;default:throw Error(r(161))}}catch(xe){It(t,t.return,xe)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function vg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;vg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function fa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)dg(t,n.alternate,n),n=n.sibling}function br(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ga(4,n,n.return),br(n);break;case 1:Vi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&og(n,n.return,a),br(n);break;case 27:bo(n.stateNode);case 26:case 5:Vi(n,n.return),br(n);break;case 22:n.memoizedState===null&&br(n);break;case 30:br(n);break;default:br(n)}t=t.sibling}}function da(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:da(u,f,a),po(4,f);break;case 1:if(da(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(oe){It(o,o.return,oe)}if(o=f,u=o.updateQueue,u!==null){var R=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Kp(H[u],R)}catch(oe){It(o,o.return,oe)}}a&&_&64&&sg(f),mo(f,f.return);break;case 27:ug(f);case 26:case 5:da(u,f,a),a&&o===null&&_&4&&lg(f),mo(f,f.return);break;case 12:da(u,f,a);break;case 31:da(u,f,a),a&&_&4&&mg(u,f);break;case 13:da(u,f,a),a&&_&4&&gg(u,f);break;case 22:f.memoizedState===null&&da(u,f,a),mo(f,f.return);break;case 30:break;default:da(u,f,a)}n=n.sibling}}function Ef(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&eo(a))}function bf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&eo(t))}function Ui(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)xg(t,n,a,o),n=n.sibling}function xg(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ui(t,n,a,o),u&2048&&po(9,n);break;case 1:Ui(t,n,a,o);break;case 3:Ui(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&eo(t)));break;case 12:if(u&2048){Ui(t,n,a,o),t=n.stateNode;try{var f=n.memoizedProps,_=f.id,R=f.onPostCommit;typeof R=="function"&&R(_,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){It(n,n.return,H)}}else Ui(t,n,a,o);break;case 31:Ui(t,n,a,o);break;case 13:Ui(t,n,a,o);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Ui(t,n,a,o):go(t,n):f._visibility&2?Ui(t,n,a,o):(f._visibility|=2,as(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Ef(_,n);break;case 24:Ui(t,n,a,o),u&2048&&bf(n.alternate,n);break;default:Ui(t,n,a,o)}}function as(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,R=a,H=o,oe=_.flags;switch(_.tag){case 0:case 11:case 15:as(f,_,R,H,u),po(8,_);break;case 23:break;case 22:var xe=_.stateNode;_.memoizedState!==null?xe._visibility&2?as(f,_,R,H,u):go(f,_):(xe._visibility|=2,as(f,_,R,H,u)),u&&oe&2048&&Ef(_.alternate,_);break;case 24:as(f,_,R,H,u),u&&oe&2048&&bf(_.alternate,_);break;default:as(f,_,R,H,u)}n=n.sibling}}function go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:go(a,o),u&2048&&Ef(o.alternate,o);break;case 24:go(a,o),u&2048&&bf(o.alternate,o);break;default:go(a,o)}n=n.sibling}}var _o=8192;function rs(t,n,a){if(t.subtreeFlags&_o)for(t=t.child;t!==null;)Sg(t,n,a),t=t.sibling}function Sg(t,n,a){switch(t.tag){case 26:rs(t,n,a),t.flags&_o&&t.memoizedState!==null&&ES(a,Di,t.memoizedState,t.memoizedProps);break;case 5:rs(t,n,a);break;case 3:case 4:var o=Di;Di=Ql(t.stateNode.containerInfo),rs(t,n,a),Di=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=_o,_o=16777216,rs(t,n,a),_o=o):rs(t,n,a));break;default:rs(t,n,a)}}function Mg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,Eg(o,t)}Mg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)yg(t),t=t.sibling}function yg(t){switch(t.tag){case 0:case 11:case 15:vo(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:vo(t);break;case 12:vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Bl(t)):vo(t);break;default:vo(t)}}function Bl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,Eg(o,t)}Mg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),Bl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Bl(n));break;default:Bl(n)}t=t.sibling}}function Eg(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Ga(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:eo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,En=o;else e:for(a=t;En!==null;){o=En;var u=o.sibling,f=o.return;if(hg(o),o===a){En=null;break e}if(u!==null){u.return=f,En=u;break e}En=f}}}var zx={getCacheForType:function(t){var n=Cn(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(dn).controller.signal}},Fx=typeof WeakMap=="function"?WeakMap:Map,Nt=0,qt=null,mt=null,vt=0,Pt=0,si=null,Va=!1,ss=!1,Tf=!1,ha=0,nn=0,ka=0,Tr=0,Af=0,oi=0,os=0,xo=null,Zn=null,Rf=!1,zl=0,bg=0,Fl=1/0,Hl=null,Xa=null,xn=0,Wa=null,ls=null,pa=0,Cf=0,wf=null,Tg=null,So=0,Df=null;function li(){return(Nt&2)!==0&&vt!==0?vt&-vt:B.T!==null?If():Gs()}function Ag(){if(oi===0)if((vt&536870912)===0||Mt){var t=tt;tt<<=1,(tt&3932160)===0&&(tt=262144),oi=t}else oi=536870912;return t=ai.current,t!==null&&(t.flags|=32),oi}function Kn(t,n,a){(t===qt&&(Pt===2||Pt===9)||t.cancelPendingCommit!==null)&&(cs(t,0),qa(t,vt,oi,!1)),We(t,a),((Nt&2)===0||t!==qt)&&(t===qt&&((Nt&2)===0&&(Tr|=a),nn===4&&qa(t,vt,oi,!1)),ki(t))}function Rg(t,n,a){if((Nt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||we(t,n),u=o?Vx(t,n):Nf(t,n,!0),f=o;do{if(u===0){ss&&!o&&qa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Hx(a)){u=Nf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var R=t;u=xo;var H=R.current.memoizedState.isDehydrated;if(H&&(cs(R,_).flags|=256),_=Nf(R,_,!1),_!==2){if(Tf&&!H){R.errorRecoveryDisabledLanes|=f,Tr|=f,u=4;break e}f=Zn,Zn=u,f!==null&&(Zn===null?Zn=f:Zn.push.apply(Zn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){cs(t,0),qa(t,n,0,!0);break}e:{switch(o=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:qa(o,n,oi,!Va);break e;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=zl+300-Ot(),10<u)){if(qa(o,n,oi,!Va),Se(o,0,!0)!==0)break e;pa=n,o.timeoutHandle=a0(Cg.bind(null,o,a,Zn,Hl,Rf,n,oi,Tr,os,Va,f,"Throttled",-0,0),u);break e}Cg(o,a,Zn,Hl,Rf,n,oi,Tr,os,Va,f,null,-0,0)}}break}while(!0);ki(t)}function Cg(t,n,a,o,u,f,_,R,H,oe,xe,ye,ce,he){if(t.timeoutHandle=-1,ye=n.subtreeFlags,ye&8192||(ye&16785408)===16785408){ye={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pi},Sg(n,f,ye);var Ye=(f&62914560)===f?zl-Ot():(f&4194048)===f?bg-Ot():0;if(Ye=bS(ye,Ye),Ye!==null){pa=f,t.cancelPendingCommit=Ye(Ig.bind(null,t,n,f,a,o,u,_,R,H,xe,ye,null,ce,he)),qa(t,f,_,!oe);return}}Ig(t,n,f,a,o,u,_,R,H)}function Hx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!ni(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,a,o){n&=~Af,n&=~Tr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var f=31-Ge(u),_=1<<f;o[f]=-1,u&=~_}a!==0&&Tt(t,a,n)}function Gl(){return(Nt&6)===0?(Mo(0),!1):!0}function Uf(){if(mt!==null){if(Pt===0)var t=mt.return;else t=mt,ia=gr=null,qu(t),$r=null,no=0,t=mt;for(;t!==null;)rg(t.alternate,t),t=t.return;mt=null}}function cs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,sS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),pa=0,Uf(),qt=t,mt=a=ta(t.current,null),vt=n,Pt=0,si=null,Va=!1,ss=we(t,n),Tf=!1,os=oi=Af=Tr=ka=nn=0,Zn=xo=null,Rf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Ge(o),f=1<<u;n|=t[u],o&=~f}return ha=n,ll(),a}function wg(t,n){lt=null,B.H=uo,n===Jr||n===gl?(n=Wp(),Pt=3):n===Ou?(n=Wp(),Pt=4):Pt=n===cf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,mt===null&&(nn=1,Dl(t,gi(n,t.current)))}function Dg(){var t=ai.current;return t===null?!0:(vt&4194048)===vt?Si===null:(vt&62914560)===vt||(vt&536870912)!==0?t===Si:!1}function Ug(){var t=B.H;return B.H=uo,t===null?uo:t}function Ng(){var t=B.A;return B.A=zx,t}function Vl(){nn=4,Va||(vt&4194048)!==vt&&ai.current!==null||(ss=!0),(ka&134217727)===0&&(Tr&134217727)===0||qt===null||qa(qt,vt,oi,!1)}function Nf(t,n,a){var o=Nt;Nt|=2;var u=Ug(),f=Ng();(qt!==t||vt!==n)&&(Hl=null,cs(t,n)),n=!1;var _=nn;e:do try{if(Pt!==0&&mt!==null){var R=mt,H=si;switch(Pt){case 8:Uf(),_=6;break e;case 3:case 2:case 9:case 6:ai.current===null&&(n=!0);var oe=Pt;if(Pt=0,si=null,us(t,R,H,oe),a&&ss){_=0;break e}break;default:oe=Pt,Pt=0,si=null,us(t,R,H,oe)}}Gx(),_=nn;break}catch(xe){wg(t,xe)}while(!0);return n&&t.shellSuspendCounter++,ia=gr=null,Nt=o,B.H=u,B.A=f,mt===null&&(qt=null,vt=0,ll()),_}function Gx(){for(;mt!==null;)Lg(mt)}function Vx(t,n){var a=Nt;Nt|=2;var o=Ug(),u=Ng();qt!==t||vt!==n?(Hl=null,Fl=Ot()+500,cs(t,n)):ss=we(t,n);e:do try{if(Pt!==0&&mt!==null){n=mt;var f=si;t:switch(Pt){case 1:Pt=0,si=null,us(t,n,f,1);break;case 2:case 9:if(kp(f)){Pt=0,si=null,Og(n);break}n=function(){Pt!==2&&Pt!==9||qt!==t||(Pt=7),ki(t)},f.then(n,n);break e;case 3:Pt=7;break e;case 4:Pt=5;break e;case 7:kp(f)?(Pt=0,si=null,Og(n)):(Pt=0,si=null,us(t,n,f,7));break;case 5:var _=null;switch(mt.tag){case 26:_=mt.memoizedState;case 5:case 27:var R=mt;if(_?x0(_):R.stateNode.complete){Pt=0,si=null;var H=R.sibling;if(H!==null)mt=H;else{var oe=R.return;oe!==null?(mt=oe,kl(oe)):mt=null}break t}}Pt=0,si=null,us(t,n,f,5);break;case 6:Pt=0,si=null,us(t,n,f,6);break;case 8:Uf(),nn=6;break e;default:throw Error(r(462))}}kx();break}catch(xe){wg(t,xe)}while(!0);return ia=gr=null,B.H=o,B.A=u,Nt=a,mt!==null?0:(qt=null,vt=0,ll(),nn)}function kx(){for(;mt!==null&&!en();)Lg(mt)}function Lg(t){var n=ig(t.alternate,t,ha);t.memoizedProps=t.pendingProps,n===null?kl(t):mt=n}function Og(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=jm(a,n,n.pendingProps,n.type,void 0,vt);break;case 11:n=jm(a,n,n.pendingProps,n.type.render,n.ref,vt);break;case 5:qu(n);default:rg(a,n),n=mt=Np(n,ha),n=ig(a,n,ha)}t.memoizedProps=t.pendingProps,n===null?kl(t):mt=n}function us(t,n,a,o){ia=gr=null,qu(n),$r=null,no=0;var u=n.return;try{if(Ux(t,u,n,a,vt)){nn=1,Dl(t,gi(a,t.current)),mt=null;return}}catch(f){if(u!==null)throw mt=u,f;nn=1,Dl(t,gi(a,t.current)),mt=null;return}n.flags&32768?(Mt||o===1?t=!0:ss||(vt&536870912)!==0?t=!1:(Va=t=!0,(o===2||o===9||o===3||o===6)&&(o=ai.current,o!==null&&o.tag===13&&(o.flags|=16384))),Pg(n,t)):kl(n)}function kl(t){var n=t;do{if((n.flags&32768)!==0){Pg(n,Va);return}t=n.return;var a=Ox(n.alternate,n,ha);if(a!==null){mt=a;return}if(n=n.sibling,n!==null){mt=n;return}mt=n=t}while(n!==null);nn===0&&(nn=5)}function Pg(t,n){do{var a=Px(t.alternate,t);if(a!==null){a.flags&=32767,mt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){mt=t;return}mt=t=a}while(t!==null);nn=6,mt=null}function Ig(t,n,a,o,u,f,_,R,H){t.cancelPendingCommit=null;do Xl();while(xn!==0);if((Nt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=xu,zt(t,a,f,_,R,H),t===qt&&(mt=qt=null,vt=0),ls=n,Wa=t,pa=a,Cf=f,wf=u,Tg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Yx(Q,function(){return Gg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=B.T,B.T=null,u=z.p,z.p=2,_=Nt,Nt|=4;try{Ix(t,n,a)}finally{Nt=_,z.p=u,B.T=o}}xn=1,Bg(),zg(),Fg()}}function Bg(){if(xn===1){xn=0;var t=Wa,n=ls,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var o=z.p;z.p=2;var u=Nt;Nt|=4;try{_g(n,t);var f=Xf,_=Ep(t.containerInfo),R=f.focusedElem,H=f.selectionRange;if(_!==R&&R&&R.ownerDocument&&yp(R.ownerDocument.documentElement,R)){if(H!==null&&pu(R)){var oe=H.start,xe=H.end;if(xe===void 0&&(xe=oe),"selectionStart"in R)R.selectionStart=oe,R.selectionEnd=Math.min(xe,R.value.length);else{var ye=R.ownerDocument||document,ce=ye&&ye.defaultView||window;if(ce.getSelection){var he=ce.getSelection(),Ye=R.textContent.length,$e=Math.min(H.start,Ye),Vt=H.end===void 0?$e:Math.min(H.end,Ye);!he.extend&&$e>Vt&&(_=Vt,Vt=$e,$e=_);var Z=Mp(R,$e),k=Mp(R,Vt);if(Z&&k&&(he.rangeCount!==1||he.anchorNode!==Z.node||he.anchorOffset!==Z.offset||he.focusNode!==k.node||he.focusOffset!==k.offset)){var re=ye.createRange();re.setStart(Z.node,Z.offset),he.removeAllRanges(),$e>Vt?(he.addRange(re),he.extend(k.node,k.offset)):(re.setEnd(k.node,k.offset),he.addRange(re))}}}}for(ye=[],he=R;he=he.parentNode;)he.nodeType===1&&ye.push({element:he,left:he.scrollLeft,top:he.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<ye.length;R++){var Me=ye[R];Me.element.scrollLeft=Me.left,Me.element.scrollTop=Me.top}}nc=!!kf,Xf=kf=null}finally{Nt=u,z.p=o,B.T=a}}t.current=n,xn=2}}function zg(){if(xn===2){xn=0;var t=Wa,n=ls,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var o=z.p;z.p=2;var u=Nt;Nt|=4;try{dg(t,n.alternate,n)}finally{Nt=u,z.p=o,B.T=a}}xn=3}}function Fg(){if(xn===4||xn===3){xn=0,q();var t=Wa,n=ls,a=pa,o=Tg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?xn=5:(xn=0,ls=Wa=null,Hg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Xa=null),Hs(a),n=n.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(ge,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=B.T,u=z.p,z.p=2,B.T=null;try{for(var f=t.onRecoverableError,_=0;_<o.length;_++){var R=o[_];f(R.value,{componentStack:R.stack})}}finally{B.T=n,z.p=u}}(pa&3)!==0&&Xl(),ki(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Df?So++:(So=0,Df=t):So=0,Mo(0)}}function Hg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,eo(n)))}function Xl(){return Bg(),zg(),Fg(),Gg()}function Gg(){if(xn!==5)return!1;var t=Wa,n=Cf;Cf=0;var a=Hs(pa),o=B.T,u=z.p;try{z.p=32>a?32:a,B.T=null,a=wf,wf=null;var f=Wa,_=pa;if(xn=0,ls=Wa=null,pa=0,(Nt&6)!==0)throw Error(r(331));var R=Nt;if(Nt|=4,yg(f.current),xg(f,f.current,_,a),Nt=R,Mo(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(ge,f)}catch{}return!0}finally{z.p=u,B.T=o,Hg(t,n)}}function Vg(t,n,a){n=gi(a,n),n=lf(t.stateNode,n,2),t=za(t,n,2),t!==null&&(We(t,2),ki(t))}function It(t,n,a){if(t.tag===3)Vg(t,t,a);else for(;n!==null;){if(n.tag===3){Vg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Xa===null||!Xa.has(o))){t=gi(a,t),a=km(2),o=za(n,a,2),o!==null&&(Xm(a,o,n,t),We(o,2),ki(o));break}}n=n.return}}function Lf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Fx;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Tf=!0,u.add(a),t=Xx.bind(null,t,n,a),n.then(t,t))}function Xx(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qt===t&&(vt&a)===a&&(nn===4||nn===3&&(vt&62914560)===vt&&300>Ot()-zl?(Nt&2)===0&&cs(t,0):Af|=a,os===vt&&(os=0)),ki(t)}function kg(t,n){n===0&&(n=Ee()),t=hr(t,n),t!==null&&(We(t,n),ki(t))}function Wx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),kg(t,a)}function qx(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),kg(t,a)}function Yx(t,n){return yn(t,n)}var Wl=null,fs=null,Of=!1,ql=!1,Pf=!1,Ya=0;function ki(t){t!==fs&&t.next===null&&(fs===null?Wl=fs=t:fs=fs.next=t),ql=!0,Of||(Of=!0,Kx())}function Mo(t,n){if(!Pf&&ql){Pf=!0;do for(var a=!1,o=Wl;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var _=o.suspendedLanes,R=o.pingedLanes;f=(1<<31-Ge(42|t)+1)-1,f&=u&~(_&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Yg(o,f))}else f=vt,f=Se(o,o===qt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||we(o,f)||(a=!0,Yg(o,f));o=o.next}while(a);Pf=!1}}function Zx(){Xg()}function Xg(){ql=Of=!1;var t=0;Ya!==0&&rS()&&(t=Ya);for(var n=Ot(),a=null,o=Wl;o!==null;){var u=o.next,f=Wg(o,n);f===0?(o.next=null,a===null?Wl=u:a.next=u,u===null&&(fs=a)):(a=o,(t!==0||(f&3)!==0)&&(ql=!0)),o=u}xn!==0&&xn!==5||Mo(t),Ya!==0&&(Ya=0)}function Wg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Ge(f),R=1<<_,H=u[_];H===-1?((R&a)===0||(R&o)!==0)&&(u[_]=Be(R,n)):H<=n&&(t.expiredLanes|=R),f&=~R}if(n=qt,a=vt,a=Se(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Pt===2||Pt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Xt(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||we(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Xt(o),Hs(a)){case 2:case 8:a=M;break;case 32:a=Q;break;case 268435456:a=me;break;default:a=Q}return o=qg.bind(null,t),a=yn(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Xt(o),t.callbackPriority=2,t.callbackNode=null,2}function qg(t,n){if(xn!==0&&xn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Xl()&&t.callbackNode!==a)return null;var o=vt;return o=Se(t,t===qt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Rg(t,o,n),Wg(t,Ot()),t.callbackNode!=null&&t.callbackNode===a?qg.bind(null,t):null)}function Yg(t,n){if(Xl())return null;Rg(t,n,!0)}function Kx(){oS(function(){(Nt&6)!==0?yn(P,Zx):Xg()})}function If(){if(Ya===0){var t=Qr;t===0&&(t=je,je<<=1,(je&261888)===0&&(je=256)),Ya=t}return Ya}function Zg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ci(""+t)}function Kg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Qx(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=Zg((u[An]||null).action),_=o.submitter;_&&(n=(n=_[An]||null)?Zg(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var R=new al("action","action",null,o,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ya!==0){var H=_?Kg(u,_):new FormData(u);tf(a,{pending:!0,data:H,method:u.method,action:f},null,H)}}else typeof f=="function"&&(R.preventDefault(),H=_?Kg(u,_):new FormData(u),tf(a,{pending:!0,data:H,method:u.method,action:f},f,H))},currentTarget:u}]})}}for(var Bf=0;Bf<vu.length;Bf++){var zf=vu[Bf],jx=zf.toLowerCase(),Jx=zf[0].toUpperCase()+zf.slice(1);wi(jx,"on"+Jx)}wi(Ap,"onAnimationEnd"),wi(Rp,"onAnimationIteration"),wi(Cp,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(px,"onTransitionRun"),wi(mx,"onTransitionStart"),wi(gx,"onTransitionCancel"),wi(wp,"onTransitionEnd"),V("onMouseEnter",["mouseout","mouseover"]),V("onMouseLeave",["mouseout","mouseover"]),V("onPointerEnter",["pointerout","pointerover"]),V("onPointerLeave",["pointerout","pointerover"]),T("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),T("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),T("onBeforeInput",["compositionend","keypress","textInput","paste"]),T("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),T("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),T("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$x=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yo));function Qg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var f=void 0;if(n)for(var _=o.length-1;0<=_;_--){var R=o[_],H=R.instance,oe=R.currentTarget;if(R=R.listener,H!==f&&u.isPropagationStopped())break e;f=R,u.currentTarget=oe;try{f(u)}catch(xe){ol(xe)}u.currentTarget=null,f=H}else for(_=0;_<o.length;_++){if(R=o[_],H=R.instance,oe=R.currentTarget,R=R.listener,H!==f&&u.isPropagationStopped())break e;f=R,u.currentTarget=oe;try{f(u)}catch(xe){ol(xe)}u.currentTarget=null,f=H}}}}function gt(t,n){var a=n[or];a===void 0&&(a=n[or]=new Set);var o=t+"__bubble";a.has(o)||(jg(n,t,2,!1),a.add(o))}function Ff(t,n,a){var o=0;n&&(o|=4),jg(a,t,o,n)}var Yl="_reactListening"+Math.random().toString(36).slice(2);function Hf(t){if(!t[Yl]){t[Yl]=!0,el.forEach(function(a){a!=="selectionchange"&&($x.has(a)||Ff(a,!1,t),Ff(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Yl]||(n[Yl]=!0,Ff("selectionchange",!1,n))}}function jg(t,n,a,o){switch(A0(n)){case 2:var u=RS;break;case 8:u=CS;break;default:u=td}a=u.bind(null,n,a,t),u=void 0,!ru||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Gf(t,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var _=o.tag;if(_===3||_===4){var R=o.stateNode.containerInfo;if(R===u)break;if(_===4)for(_=o.return;_!==null;){var H=_.tag;if((H===3||H===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;R!==null;){if(_=Ji(R),_===null)return;if(H=_.tag,H===5||H===6||H===26||H===27){o=f=_;continue e}R=R.parentNode}}o=o.return}np(function(){var oe=f,xe=iu(a),ye=[];e:{var ce=Dp.get(t);if(ce!==void 0){var he=al,Ye=t;switch(t){case"keypress":if(nl(a)===0)break e;case"keydown":case"keyup":he=qv;break;case"focusin":Ye="focus",he=cu;break;case"focusout":Ye="blur",he=cu;break;case"beforeblur":case"afterblur":he=cu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":he=rp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":he=Ov;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":he=Kv;break;case Ap:case Rp:case Cp:he=Bv;break;case wp:he=jv;break;case"scroll":case"scrollend":he=Nv;break;case"wheel":he=$v;break;case"copy":case"cut":case"paste":he=Fv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":he=op;break;case"toggle":case"beforetoggle":he=tx}var $e=(n&4)!==0,Vt=!$e&&(t==="scroll"||t==="scrollend"),Z=$e?ce!==null?ce+"Capture":null:ce;$e=[];for(var k=oe,re;k!==null;){var Me=k;if(re=Me.stateNode,Me=Me.tag,Me!==5&&Me!==26&&Me!==27||re===null||Z===null||(Me=ks(k,Z),Me!=null&&$e.push(Eo(k,Me,re))),Vt)break;k=k.return}0<$e.length&&(ce=new he(ce,Ye,null,a,xe),ye.push({event:ce,listeners:$e}))}}if((n&7)===0){e:{if(ce=t==="mouseover"||t==="pointerover",he=t==="mouseout"||t==="pointerout",ce&&a!==nu&&(Ye=a.relatedTarget||a.fromElement)&&(Ji(Ye)||Ye[kn]))break e;if((he||ce)&&(ce=xe.window===xe?xe:(ce=xe.ownerDocument)?ce.defaultView||ce.parentWindow:window,he?(Ye=a.relatedTarget||a.toElement,he=oe,Ye=Ye?Ji(Ye):null,Ye!==null&&(Vt=c(Ye),$e=Ye.tag,Ye!==Vt||$e!==5&&$e!==27&&$e!==6)&&(Ye=null)):(he=null,Ye=oe),he!==Ye)){if($e=rp,Me="onMouseLeave",Z="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&($e=op,Me="onPointerLeave",Z="onPointerEnter",k="pointer"),Vt=he==null?ce:cr(he),re=Ye==null?ce:cr(Ye),ce=new $e(Me,k+"leave",he,a,xe),ce.target=Vt,ce.relatedTarget=re,Me=null,Ji(xe)===oe&&($e=new $e(Z,k+"enter",Ye,a,xe),$e.target=re,$e.relatedTarget=Vt,Me=$e),Vt=Me,he&&Ye)t:{for($e=eS,Z=he,k=Ye,re=0,Me=Z;Me;Me=$e(Me))re++;Me=0;for(var Je=k;Je;Je=$e(Je))Me++;for(;0<re-Me;)Z=$e(Z),re--;for(;0<Me-re;)k=$e(k),Me--;for(;re--;){if(Z===k||k!==null&&Z===k.alternate){$e=Z;break t}Z=$e(Z),k=$e(k)}$e=null}else $e=null;he!==null&&Jg(ye,ce,he,$e,!1),Ye!==null&&Vt!==null&&Jg(ye,Vt,Ye,$e,!0)}}e:{if(ce=oe?cr(oe):window,he=ce.nodeName&&ce.nodeName.toLowerCase(),he==="select"||he==="input"&&ce.type==="file")var Rt=mp;else if(hp(ce))if(gp)Rt=fx;else{Rt=cx;var Ze=lx}else he=ce.nodeName,!he||he.toLowerCase()!=="input"||ce.type!=="checkbox"&&ce.type!=="radio"?oe&&hi(oe.elementType)&&(Rt=mp):Rt=ux;if(Rt&&(Rt=Rt(t,oe))){pp(ye,Rt,a,xe);break e}Ze&&Ze(t,ce,oe),t==="focusout"&&oe&&ce.type==="number"&&oe.memoizedProps.value!=null&&vn(ce,"number",ce.value)}switch(Ze=oe?cr(oe):window,t){case"focusin":(hp(Ze)||Ze.contentEditable==="true")&&(Vr=Ze,mu=oe,js=null);break;case"focusout":js=mu=Vr=null;break;case"mousedown":gu=!0;break;case"contextmenu":case"mouseup":case"dragend":gu=!1,bp(ye,a,xe);break;case"selectionchange":if(hx)break;case"keydown":case"keyup":bp(ye,a,xe)}var ct;if(fu)e:{switch(t){case"compositionstart":var xt="onCompositionStart";break e;case"compositionend":xt="onCompositionEnd";break e;case"compositionupdate":xt="onCompositionUpdate";break e}xt=void 0}else Gr?fp(t,a)&&(xt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(xt="onCompositionStart");xt&&(lp&&a.locale!=="ko"&&(Gr||xt!=="onCompositionStart"?xt==="onCompositionEnd"&&Gr&&(ct=ip()):(Ua=xe,su="value"in Ua?Ua.value:Ua.textContent,Gr=!0)),Ze=Zl(oe,xt),0<Ze.length&&(xt=new sp(xt,t,null,a,xe),ye.push({event:xt,listeners:Ze}),ct?xt.data=ct:(ct=dp(a),ct!==null&&(xt.data=ct)))),(ct=ix?ax(t,a):rx(t,a))&&(xt=Zl(oe,"onBeforeInput"),0<xt.length&&(Ze=new sp("onBeforeInput","beforeinput",null,a,xe),ye.push({event:Ze,listeners:xt}),Ze.data=ct)),Qx(ye,t,oe,a,xe)}Qg(ye,n)})}function Eo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Zl(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=ks(t,a),u!=null&&o.unshift(Eo(t,u,f)),u=ks(t,n),u!=null&&o.push(Eo(t,u,f))),t.tag===3)return o;t=t.return}return[]}function eS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Jg(t,n,a,o,u){for(var f=n._reactName,_=[];a!==null&&a!==o;){var R=a,H=R.alternate,oe=R.stateNode;if(R=R.tag,H!==null&&H===o)break;R!==5&&R!==26&&R!==27||oe===null||(H=oe,u?(oe=ks(a,f),oe!=null&&_.unshift(Eo(a,oe,H))):u||(oe=ks(a,f),oe!=null&&_.push(Eo(a,oe,H)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var tS=/\r\n?/g,nS=/\u0000|\uFFFD/g;function $g(t){return(typeof t=="string"?t:""+t).replace(tS,`
`).replace(nS,"")}function e0(t,n){return n=$g(n),$g(t)===n}function Gt(t,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||zn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&zn(t,""+o);break;case"className":Ne(t,"class",o);break;case"tabIndex":Ne(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ne(t,a,o);break;case"style":Qt(t,o,f);break;case"data":if(n!=="object"){Ne(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ci(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Gt(t,n,"name",u.name,u,null),Gt(t,n,"formEncType",u.formEncType,u,null),Gt(t,n,"formMethod",u.formMethod,u,null),Gt(t,n,"formTarget",u.formTarget,u,null)):(Gt(t,n,"encType",u.encType,u,null),Gt(t,n,"method",u.method,u,null),Gt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ci(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=pi);break;case"onScroll":o!=null&&gt("scroll",t);break;case"onScrollEnd":o!=null&&gt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Ci(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":gt("beforetoggle",t),gt("toggle",t),Ve(t,"popover",o);break;case"xlinkActuate":ze(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ze(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ze(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ze(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ze(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ze(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ze(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ze(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ze(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ve(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ft.get(a)||a,Ve(t,a,o))}}function Vf(t,n,a,o,u,f){switch(a){case"style":Qt(t,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?zn(t,o):(typeof o=="number"||typeof o=="bigint")&&zn(t,""+o);break;case"onScroll":o!=null&&gt("scroll",t);break;case"onScrollEnd":o!=null&&gt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=pi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Vs.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[An]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Ve(t,a,o)}}}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":gt("error",t),gt("load",t);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Gt(t,n,f,_,a,null)}}u&&Gt(t,n,"srcSet",a.srcSet,a,null),o&&Gt(t,n,"src",a.src,a,null);return;case"input":gt("invalid",t);var R=f=_=u=null,H=null,oe=null;for(o in a)if(a.hasOwnProperty(o)){var xe=a[o];if(xe!=null)switch(o){case"name":u=xe;break;case"type":_=xe;break;case"checked":H=xe;break;case"defaultChecked":oe=xe;break;case"value":f=xe;break;case"defaultValue":R=xe;break;case"children":case"dangerouslySetInnerHTML":if(xe!=null)throw Error(r(137,n));break;default:Gt(t,n,o,xe,a,null)}}ke(t,f,R,H,oe,_,u,!1);return;case"select":gt("invalid",t),o=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":_=R;break;case"multiple":o=R;default:Gt(t,n,u,R,a,null)}n=f,a=_,t.multiple=!!o,n!=null?ft(t,!!o,n,!1):a!=null&&ft(t,!!o,a,!0);return;case"textarea":gt("invalid",t),f=u=o=null;for(_ in a)if(a.hasOwnProperty(_)&&(R=a[_],R!=null))switch(_){case"value":o=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:Gt(t,n,_,R,a,null)}ti(t,o,u,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Gt(t,n,H,o,a,null)}return;case"dialog":gt("beforetoggle",t),gt("toggle",t),gt("cancel",t),gt("close",t);break;case"iframe":case"object":gt("load",t);break;case"video":case"audio":for(o=0;o<yo.length;o++)gt(yo[o],t);break;case"image":gt("error",t),gt("load",t);break;case"details":gt("toggle",t);break;case"embed":case"source":case"link":gt("error",t),gt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(oe in a)if(a.hasOwnProperty(oe)&&(o=a[oe],o!=null))switch(oe){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Gt(t,n,oe,o,a,null)}return;default:if(hi(n)){for(xe in a)a.hasOwnProperty(xe)&&(o=a[xe],o!==void 0&&Vf(t,n,xe,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&Gt(t,n,R,o,a,null))}function iS(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,R=null,H=null,oe=null,xe=null;for(he in a){var ye=a[he];if(a.hasOwnProperty(he)&&ye!=null)switch(he){case"checked":break;case"value":break;case"defaultValue":H=ye;default:o.hasOwnProperty(he)||Gt(t,n,he,null,o,ye)}}for(var ce in o){var he=o[ce];if(ye=a[ce],o.hasOwnProperty(ce)&&(he!=null||ye!=null))switch(ce){case"type":f=he;break;case"name":u=he;break;case"checked":oe=he;break;case"defaultChecked":xe=he;break;case"value":_=he;break;case"defaultValue":R=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(r(137,n));break;default:he!==ye&&Gt(t,n,ce,he,o,ye)}}fn(t,_,R,H,oe,xe,f,u);return;case"select":he=_=R=ce=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":he=H;default:o.hasOwnProperty(f)||Gt(t,n,f,null,o,H)}for(u in o)if(f=o[u],H=a[u],o.hasOwnProperty(u)&&(f!=null||H!=null))switch(u){case"value":ce=f;break;case"defaultValue":R=f;break;case"multiple":_=f;default:f!==H&&Gt(t,n,u,f,o,H)}n=R,a=_,o=he,ce!=null?ft(t,!!a,ce,!1):!!o!=!!a&&(n!=null?ft(t,!!a,n,!0):ft(t,!!a,a?[]:"",!1));return;case"textarea":he=ce=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Gt(t,n,R,null,o,u)}for(_ in o)if(u=o[_],f=a[_],o.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":ce=u;break;case"defaultValue":he=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Gt(t,n,_,u,o,f)}Bn(t,ce,he);return;case"option":for(var Ye in a)if(ce=a[Ye],a.hasOwnProperty(Ye)&&ce!=null&&!o.hasOwnProperty(Ye))switch(Ye){case"selected":t.selected=!1;break;default:Gt(t,n,Ye,null,o,ce)}for(H in o)if(ce=o[H],he=a[H],o.hasOwnProperty(H)&&ce!==he&&(ce!=null||he!=null))switch(H){case"selected":t.selected=ce&&typeof ce!="function"&&typeof ce!="symbol";break;default:Gt(t,n,H,ce,o,he)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $e in a)ce=a[$e],a.hasOwnProperty($e)&&ce!=null&&!o.hasOwnProperty($e)&&Gt(t,n,$e,null,o,ce);for(oe in o)if(ce=o[oe],he=a[oe],o.hasOwnProperty(oe)&&ce!==he&&(ce!=null||he!=null))switch(oe){case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:Gt(t,n,oe,ce,o,he)}return;default:if(hi(n)){for(var Vt in a)ce=a[Vt],a.hasOwnProperty(Vt)&&ce!==void 0&&!o.hasOwnProperty(Vt)&&Vf(t,n,Vt,void 0,o,ce);for(xe in o)ce=o[xe],he=a[xe],!o.hasOwnProperty(xe)||ce===he||ce===void 0&&he===void 0||Vf(t,n,xe,ce,o,he);return}}for(var Z in a)ce=a[Z],a.hasOwnProperty(Z)&&ce!=null&&!o.hasOwnProperty(Z)&&Gt(t,n,Z,null,o,ce);for(ye in o)ce=o[ye],he=a[ye],!o.hasOwnProperty(ye)||ce===he||ce==null&&he==null||Gt(t,n,ye,ce,o,he)}function t0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,_=u.initiatorType,R=u.duration;if(f&&R&&t0(_)){for(_=0,R=u.responseEnd,o+=1;o<a.length;o++){var H=a[o],oe=H.startTime;if(oe>R)break;var xe=H.transferSize,ye=H.initiatorType;xe&&t0(ye)&&(H=H.responseEnd,_+=xe*(H<R?1:(R-oe)/(H-oe)))}if(--o,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kf=null,Xf=null;function Kl(t){return t.nodeType===9?t:t.ownerDocument}function n0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function i0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Wf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qf=null;function rS(){var t=window.event;return t&&t.type==="popstate"?t===qf?!1:(qf=t,!0):(qf=null,!1)}var a0=typeof setTimeout=="function"?setTimeout:void 0,sS=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,oS=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(t){return r0.resolve(null).then(t).catch(lS)}:a0;function lS(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function s0(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),ms(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")bo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,bo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,R=f.nodeName;f[Ra]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&bo(t.ownerDocument.body);a=u}while(a);ms(n)}function o0(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Yf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yf(a),Ca(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function cS(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ra])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function uS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function l0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function Zf(t){return t.data==="$?"||t.data==="$~"}function Kf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Qf=null;function c0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function u0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function f0(t,n,a){switch(n=Kl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function bo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ca(t)}var yi=new Map,d0=new Set;function Ql(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ma=z.d;z.d={f:dS,r:hS,D:pS,C:mS,L:gS,m:_S,X:xS,S:vS,M:SS};function dS(){var t=ma.f(),n=Gl();return t||n}function hS(t){var n=$i(t);n!==null&&n.tag===5&&n.type==="form"?wm(n):ma.r(t)}var ds=typeof document>"u"?null:document;function h0(t,n,a){var o=ds;if(o&&typeof n=="string"&&n){var u=ut(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),d0.has(u)||(d0.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Dn(n,"link",t),un(n),o.head.appendChild(n)))}}function pS(t){ma.D(t),h0("dns-prefetch",t,null)}function mS(t,n){ma.C(t,n),h0("preconnect",t,n)}function gS(t,n,a){ma.L(t,n,a);var o=ds;if(o&&t&&n){var u='link[rel="preload"][as="'+ut(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ut(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ut(a.imageSizes)+'"]')):u+='[href="'+ut(t)+'"]';var f=u;switch(n){case"style":f=hs(t);break;case"script":f=ps(t)}yi.has(f)||(t=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(f,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(To(f))||n==="script"&&o.querySelector(Ao(f))||(n=o.createElement("link"),Dn(n,"link",t),un(n),o.head.appendChild(n)))}}function _S(t,n){ma.m(t,n);var a=ds;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ut(o)+'"][href="'+ut(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ps(t)}if(!yi.has(f)&&(t=v({rel:"modulepreload",href:t},n),yi.set(f,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ao(f)))return}o=a.createElement("link"),Dn(o,"link",t),un(o),a.head.appendChild(o)}}}function vS(t,n,a){ma.S(t,n,a);var o=ds;if(o&&t){var u=wa(o).hoistableStyles,f=hs(t);n=n||"default";var _=u.get(f);if(!_){var R={loading:0,preload:null};if(_=o.querySelector(To(f)))R.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(f))&&jf(t,a);var H=_=o.createElement("link");un(H),Dn(H,"link",t),H._p=new Promise(function(oe,xe){H.onload=oe,H.onerror=xe}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,jl(_,n,o)}_={type:"stylesheet",instance:_,count:1,state:R},u.set(f,_)}}}function xS(t,n){ma.X(t,n);var a=ds;if(a&&t){var o=wa(a).hoistableScripts,u=ps(t),f=o.get(u);f||(f=a.querySelector(Ao(u)),f||(t=v({src:t,async:!0},n),(n=yi.get(u))&&Jf(t,n),f=a.createElement("script"),un(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function SS(t,n){ma.M(t,n);var a=ds;if(a&&t){var o=wa(a).hoistableScripts,u=ps(t),f=o.get(u);f||(f=a.querySelector(Ao(u)),f||(t=v({src:t,async:!0,type:"module"},n),(n=yi.get(u))&&Jf(t,n),f=a.createElement("script"),un(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function p0(t,n,a,o){var u=(u=Xe.current)?Ql(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=hs(a.href),a=wa(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=hs(a.href);var f=wa(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(To(t)))&&!f._p&&(_.instance=f,_.state.loading=5),yi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,a),f||MS(u,t,a,_.state))),n&&o===null)throw Error(r(528,""));return _}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=ps(a),a=wa(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function hs(t){return'href="'+ut(t)+'"'}function To(t){return'link[rel="stylesheet"]['+t+"]"}function m0(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function MS(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Dn(n,"link",a),un(n),t.head.appendChild(n))}function ps(t){return'[src="'+ut(t)+'"]'}function Ao(t){return"script[async]"+t}function g0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+ut(a.href)+'"]');if(o)return n.instance=o,un(o),o;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),un(o),Dn(o,"style",u),jl(o,a.precedence,t),n.instance=o;case"stylesheet":u=hs(a.href);var f=t.querySelector(To(u));if(f)return n.state.loading|=4,n.instance=f,un(f),f;o=m0(a),(u=yi.get(u))&&jf(o,u),f=(t.ownerDocument||t).createElement("link"),un(f);var _=f;return _._p=new Promise(function(R,H){_.onload=R,_.onerror=H}),Dn(f,"link",o),n.state.loading|=4,jl(f,a.precedence,t),n.instance=f;case"script":return f=ps(a.src),(u=t.querySelector(Ao(f)))?(n.instance=u,un(u),u):(o=a,(u=yi.get(f))&&(o=v({},a),Jf(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),un(u),Dn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,jl(o,a.precedence,t));return n.instance}function jl(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,_=0;_<o.length;_++){var R=o[_];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function jf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Jf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Jl=null;function _0(t,n,a){if(Jl===null){var o=new Map,u=Jl=new Map;u.set(a,o)}else u=Jl,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ra]||f[cn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var R=o.get(_);R?R.push(f):o.set(_,[f])}}return o}function v0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function yS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function x0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ES(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=hs(o.href),f=n.querySelector(To(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=$l.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,un(f);return}f=n.ownerDocument||n,o=m0(o),(u=yi.get(u))&&jf(o,u),f=f.createElement("link"),un(f);var _=f;_._p=new Promise(function(R,H){_.onload=R,_.onerror=H}),Dn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=$l.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var $f=0;function bS(t,n){return t.stylesheets&&t.count===0&&tc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&$f===0&&($f=62500*aS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>$f?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function $l(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)tc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ec=null;function tc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ec=new Map,n.forEach(TS,t),ec=null,$l.call(t))}function TS(t,n){if(!(n.state.loading&4)){var a=ec.get(t);if(a)var o=a.get(null);else{a=new Map,ec.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),o=_)}o&&a.set(null,o)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||o,f===o&&a.set(null,u),a.set(_,u),this.count++,o=$l.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ro={$$typeof:F,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function AS(t,n,a,o,u,f,_,R,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ke(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ke(0),this.hiddenUpdates=Ke(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function S0(t,n,a,o,u,f,_,R,H,oe,xe,ye){return t=new AS(t,n,a,_,H,oe,xe,ye,R),n=1,f===!0&&(n|=24),f=ii(3,null,null,n),t.current=f,f.stateNode=t,n=Uu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Pu(f),t}function M0(t){return t?(t=Wr,t):Wr}function y0(t,n,a,o,u,f){u=M0(u),o.context===null?o.context=u:o.pendingContext=u,o=Ba(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=za(t,o,n),a!==null&&(Kn(a,t,n),ao(a,t,n))}function E0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ed(t,n){E0(t,n),(t=t.alternate)&&E0(t,n)}function b0(t){if(t.tag===13||t.tag===31){var n=hr(t,67108864);n!==null&&Kn(n,t,67108864),ed(t,67108864)}}function T0(t){if(t.tag===13||t.tag===31){var n=li();n=Fs(n);var a=hr(t,n);a!==null&&Kn(a,t,n),ed(t,n)}}var nc=!0;function RS(t,n,a,o){var u=B.T;B.T=null;var f=z.p;try{z.p=2,td(t,n,a,o)}finally{z.p=f,B.T=u}}function CS(t,n,a,o){var u=B.T;B.T=null;var f=z.p;try{z.p=8,td(t,n,a,o)}finally{z.p=f,B.T=u}}function td(t,n,a,o){if(nc){var u=nd(o);if(u===null)Gf(t,n,o,ic,a),R0(t,o);else if(DS(u,t,n,a,o))o.stopPropagation();else if(R0(t,o),n&4&&-1<wS.indexOf(t)){for(;u!==null;){var f=$i(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Ce(f.pendingLanes);if(_!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;_;){var H=1<<31-Ge(_);R.entanglements[1]|=H,_&=~H}ki(f),(Nt&6)===0&&(Fl=Ot()+500,Mo(0))}}break;case 31:case 13:R=hr(f,2),R!==null&&Kn(R,f,2),Gl(),ed(f,2)}if(f=nd(o),f===null&&Gf(t,n,o,ic,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Gf(t,n,o,null,a)}}function nd(t){return t=iu(t),id(t)}var ic=null;function id(t){if(ic=null,t=Ji(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ic=t,null}function A0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case P:return 2;case M:return 8;case Q:case le:return 32;case me:return 268435456;default:return 32}default:return 32}}var ad=!1,Ka=null,Qa=null,ja=null,Co=new Map,wo=new Map,Ja=[],wS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R0(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":Co.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":wo.delete(n.pointerId)}}function Do(t,n,a,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=$i(n),n!==null&&b0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function DS(t,n,a,o,u){switch(n){case"focusin":return Ka=Do(Ka,t,n,a,o,u),!0;case"dragenter":return Qa=Do(Qa,t,n,a,o,u),!0;case"mouseover":return ja=Do(ja,t,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Co.set(f,Do(Co.get(f)||null,t,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,wo.set(f,Do(wo.get(f)||null,t,n,a,o,u)),!0}return!1}function C0(t){var n=Ji(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,zr(t.priority,function(){T0(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,zr(t.priority,function(){T0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ac(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);nu=o,a.target.dispatchEvent(o),nu=null}else return n=$i(a),n!==null&&b0(n),t.blockedOn=a,!1;n.shift()}return!0}function w0(t,n,a){ac(t)&&a.delete(n)}function US(){ad=!1,Ka!==null&&ac(Ka)&&(Ka=null),Qa!==null&&ac(Qa)&&(Qa=null),ja!==null&&ac(ja)&&(ja=null),Co.forEach(w0),wo.forEach(w0)}function rc(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,US)))}var sc=null;function D0(t){sc!==t&&(sc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(id(o||a)===null)continue;break}var f=$i(a);f!==null&&(t.splice(n,3),n-=3,tf(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function ms(t){function n(H){return rc(H,t)}Ka!==null&&rc(Ka,t),Qa!==null&&rc(Qa,t),ja!==null&&rc(ja,t),Co.forEach(n),wo.forEach(n);for(var a=0;a<Ja.length;a++){var o=Ja[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ja.length&&(a=Ja[0],a.blockedOn===null);)C0(a),a.blockedOn===null&&Ja.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],_=u[An]||null;if(typeof f=="function")_||D0(a);else if(_){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[An]||null)R=_.formAction;else if(id(u)!==null)continue}else R=_.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),D0(a)}}}function U0(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function rd(t){this._internalRoot=t}oc.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=li();y0(a,o,t,n,null,null)},oc.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;y0(t.current,2,null,t,null,null),Gl(),n[kn]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Gs();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ja.length&&n!==0&&n<Ja[a].priority;a++);Ja.splice(a,0,t),a===0&&C0(t)}};var N0=e.version;if(N0!=="19.2.7")throw Error(r(527,N0,"19.2.7"));z.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=h(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var NS={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{ge=lc.inject(NS),_e=lc}catch{}}return No.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=Fm,f=Hm,_=Gm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=S0(t,1,!1,null,null,a,o,null,u,f,_,U0),t[kn]=n.current,Hf(t),new rd(n)},No.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",f=Fm,_=Hm,R=Gm,H=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=S0(t,1,!0,n,a??null,o,u,H,f,_,R,U0),n.context=M0(null),a=n.current,o=li(),o=Fs(o),u=Ba(o),u.callback=null,za(a,u,o),a=o,n.current.lanes=a,We(n,a),ki(n),t[kn]=n.current,Hf(t),new oc(n)},No.version="19.2.7",No}var V0;function VS(){if(V0)return ld.exports;V0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ld.exports=GS(),ld.exports}var kS=VS();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bh="186",XS=0,k0=1,WS=2,Bc=1,qS=2,Ho=3,Lr=0,jn=1,Ma=2,Ea=0,ko=1,Wd=2,X0=3,W0=4,YS=5,ws=100,ZS=101,KS=102,QS=103,jS=104,JS=200,$S=201,eM=202,tM=203,W_=204,q_=205,nM=206,iM=207,aM=208,rM=209,sM=210,oM=211,lM=212,cM=213,uM=214,qd=0,Yd=1,Zd=2,Xo=3,Kd=4,Qd=5,jd=6,Jd=7,Y_=0,fM=1,dM=2,Ki=0,Z_=1,K_=2,Q_=3,j_=4,J_=5,$_=6,ev=7,tv=300,Or=301,Ls=302,dd=303,hd=304,jc=306,$d=1e3,ya=1001,eh=1002,Un=1003,hM=1004,cc=1005,In=1006,pd=1007,Ur=1008,Ai=1009,nv=1010,iv=1011,Wo=1012,zh=1013,Qi=1014,Yi=1015,ji=1016,Fh=1017,Hh=1018,qo=1020,av=35902,rv=35899,sv=1021,ov=1022,Pi=1023,Ta=1026,Nr=1027,lv=1028,Gh=1029,Pr=1030,Vh=1031,kh=1033,zc=33776,Fc=33777,Hc=33778,Gc=33779,th=35840,nh=35841,ih=35842,ah=35843,rh=36196,sh=37492,oh=37496,lh=37488,ch=37489,Xc=37490,uh=37491,fh=37808,dh=37809,hh=37810,ph=37811,mh=37812,gh=37813,_h=37814,vh=37815,xh=37816,Sh=37817,Mh=37818,yh=37819,Eh=37820,bh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,wh=36284,Wc=36285,Dh=36286,pM=3200,q0=0,mM=1,sr="",bi="srgb",qc="srgb-linear",Yc="linear",Bt="srgb",md=7680,gM=519,_M=512,vM=513,xM=514,Xh=515,SM=516,MM=517,Wh=518,yM=519,EM=35044,Y0="300 es",Zi=2e3,Zc=2001;function bM(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Kc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function TM(){const s=Kc("canvas");return s.style.display="block",s}const Z0={};function K0(...s){const e="THREE."+s.shift();console.log(e,...s)}function cv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=cv(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function wt(...s){s=cv(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function Us(...s){const e=s.join(" ");e in Z0||(Z0[e]=!0,nt(...s))}function AM(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const RM={[qd]:Yd,[Zd]:jd,[Kd]:Jd,[Xo]:Qd,[Yd]:qd,[jd]:Zd,[Jd]:Kd,[Qd]:Xo};class Br{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=Math.PI/180,Uh=180/Math.PI;function Zo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]).toLowerCase()}function Et(s,e,i){return Math.max(e,Math.min(i,s))}function CM(s,e){return(s%e+e)%e}function gd(s,e,i){return(1-i)*s+i*e}function Lo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Qh=class Qh{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*l+e.x,this.y=c*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;let St=Qh;class Is{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,d,p){let m=r[l+0],h=r[l+1],x=r[l+2],v=r[l+3],g=c[d+0],E=c[d+1],A=c[d+2],L=c[d+3];if(v!==L||m!==g||h!==E||x!==A){let y=m*g+h*E+x*A+v*L;y<0&&(g=-g,E=-E,A=-A,L=-L,y=-y);let S=1-p;if(y<.9995){const D=Math.acos(y),F=Math.sin(D);S=Math.sin(S*D)/F,p=Math.sin(p*D)/F,m=m*S+g*p,h=h*S+E*p,x=x*S+A*p,v=v*S+L*p}else{m=m*S+g*p,h=h*S+E*p,x=x*S+A*p,v=v*S+L*p;const D=1/Math.sqrt(m*m+h*h+x*x+v*v);m*=D,h*=D,x*=D,v*=D}}e[i]=m,e[i+1]=h,e[i+2]=x,e[i+3]=v}static multiplyQuaternionsFlat(e,i,r,l,c,d){const p=r[l],m=r[l+1],h=r[l+2],x=r[l+3],v=c[d],g=c[d+1],E=c[d+2],A=c[d+3];return e[i]=p*A+x*v+m*E-h*g,e[i+1]=m*A+x*g+h*v-p*E,e[i+2]=h*A+x*E+p*g-m*v,e[i+3]=x*A-p*v-m*g-h*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,d=e._order,p=Math.cos,m=Math.sin,h=p(r/2),x=p(l/2),v=p(c/2),g=m(r/2),E=m(l/2),A=m(c/2);switch(d){case"XYZ":this._x=g*x*v+h*E*A,this._y=h*E*v-g*x*A,this._z=h*x*A+g*E*v,this._w=h*x*v-g*E*A;break;case"YXZ":this._x=g*x*v+h*E*A,this._y=h*E*v-g*x*A,this._z=h*x*A-g*E*v,this._w=h*x*v+g*E*A;break;case"ZXY":this._x=g*x*v-h*E*A,this._y=h*E*v+g*x*A,this._z=h*x*A+g*E*v,this._w=h*x*v-g*E*A;break;case"ZYX":this._x=g*x*v-h*E*A,this._y=h*E*v+g*x*A,this._z=h*x*A-g*E*v,this._w=h*x*v+g*E*A;break;case"YZX":this._x=g*x*v+h*E*A,this._y=h*E*v+g*x*A,this._z=h*x*A-g*E*v,this._w=h*x*v-g*E*A;break;case"XZY":this._x=g*x*v-h*E*A,this._y=h*E*v-g*x*A,this._z=h*x*A+g*E*v,this._w=h*x*v+g*E*A;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],d=i[1],p=i[5],m=i[9],h=i[2],x=i[6],v=i[10],g=r+p+v;if(g>0){const E=.5/Math.sqrt(g+1);this._w=.25/E,this._x=(x-m)*E,this._y=(c-h)*E,this._z=(d-l)*E}else if(r>p&&r>v){const E=2*Math.sqrt(1+r-p-v);this._w=(x-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(c+h)/E}else if(p>v){const E=2*Math.sqrt(1+p-r-v);this._w=(c-h)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+x)/E}else{const E=2*Math.sqrt(1+v-r-p);this._w=(d-l)/E,this._x=(c+h)/E,this._y=(m+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,d=e._w,p=i._x,m=i._y,h=i._z,x=i._w;return this._x=r*x+d*p+l*h-c*m,this._y=l*x+d*m+c*p-r*h,this._z=c*x+d*h+r*m-l*p,this._w=d*x-r*p-l*m-c*h,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,c=e._z,d=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,c=-c,d=-d,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),x=Math.sin(h);m=Math.sin(m*h)/x,i=Math.sin(i*h)/x,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const jh=class jh{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Q0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Q0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,d=e.y,p=e.z,m=e.w,h=2*(d*l-p*r),x=2*(p*i-c*l),v=2*(c*r-d*i);return this.x=i+m*h+d*v-p*x,this.y=r+m*x+p*h-c*v,this.z=l+m*v+c*x-d*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this.z=Et(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this.z=Et(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*d-r*m,this.z=r*p-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;let ae=jh;const _d=new ae,Q0=new Is,Jh=class Jh{constructor(e,i,r,l,c,d,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,p,m,h)}set(e,i,r,l,c,d,p,m,h){const x=this.elements;return x[0]=e,x[1]=l,x[2]=p,x[3]=i,x[4]=c,x[5]=m,x[6]=r,x[7]=d,x[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],p=r[3],m=r[6],h=r[1],x=r[4],v=r[7],g=r[2],E=r[5],A=r[8],L=l[0],y=l[3],S=l[6],D=l[1],F=l[4],C=l[7],N=l[2],U=l[5],I=l[8];return c[0]=d*L+p*D+m*N,c[3]=d*y+p*F+m*U,c[6]=d*S+p*C+m*I,c[1]=h*L+x*D+v*N,c[4]=h*y+x*F+v*U,c[7]=h*S+x*C+v*I,c[2]=g*L+E*D+A*N,c[5]=g*y+E*F+A*U,c[8]=g*S+E*C+A*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8];return i*d*x-i*p*h-r*c*x+r*p*m+l*c*h-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8],v=x*d-p*h,g=p*m-x*c,E=h*c-d*m,A=i*v+r*g+l*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/A;return e[0]=v*L,e[1]=(l*h-x*r)*L,e[2]=(p*r-l*d)*L,e[3]=g*L,e[4]=(x*i-l*m)*L,e[5]=(l*c-p*i)*L,e[6]=E*L,e[7]=(r*m-h*i)*L,e[8]=(d*i-r*c)*L,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,d,p){const m=Math.cos(c),h=Math.sin(c);return this.set(r*m,r*h,-r*(m*d+h*p)+d+e,-l*h,l*m,-l*(-h*d+m*p)+p+i,0,0,1),this}scale(e,i){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vd.makeScale(e,i)),this}rotate(e){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vd.makeRotation(-e)),this}translate(e,i){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;let rt=Jh;const vd=new rt,j0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wM(){const s={enabled:!0,workingColorSpace:qc,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Bt&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Bt&&(l.r=Ns(l.r),l.g=Ns(l.g),l.b=Ns(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===sr?Yc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Us("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Us("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[qc]:{primaries:e,whitePoint:r,transfer:Yc,toXYZ:j0,fromXYZ:J0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:r,transfer:Bt,toXYZ:j0,fromXYZ:J0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),s}const yt=wM();function ba(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gs;class DM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{gs===void 0&&(gs=Kc("canvas")),gs.width=e.width,gs.height=e.height;const l=gs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=gs}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Kc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=ba(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ba(i[r]/255)*255):i[r]=ba(i[r]);return{data:i,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let UM=0;class qh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Zo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?c.push(xd(l[d].image)):c.push(xd(l[d]))}else c=xd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function xd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?DM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let NM=0;const Sd=new ae;class Gn extends Br{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=ya,l=ya,c=In,d=Ur,p=Pi,m=Ai,h=Gn.DEFAULT_ANISOTROPY,x=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=Zo(),this.name="",this.source=new qh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){nt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $d:e.x=e.x-Math.floor(e.x);break;case ya:e.x=e.x<0?0:1;break;case eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $d:e.y=e.y-Math.floor(e.y);break;case ya:e.y=e.y<0?0:1;break;case eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=tv;Gn.DEFAULT_ANISOTROPY=1;const $h=class $h{constructor(e=0,i=0,r=0,l=1){this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,h=m[0],x=m[4],v=m[8],g=m[1],E=m[5],A=m[9],L=m[2],y=m[6],S=m[10];if(Math.abs(x-g)<.01&&Math.abs(v-L)<.01&&Math.abs(A-y)<.01){if(Math.abs(x+g)<.1&&Math.abs(v+L)<.1&&Math.abs(A+y)<.1&&Math.abs(h+E+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const F=(h+1)/2,C=(E+1)/2,N=(S+1)/2,U=(x+g)/4,I=(v+L)/4,b=(A+y)/4;return F>C&&F>N?F<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(F),l=U/r,c=I/r):C>N?C<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),r=U/l,c=b/l):N<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(N),r=I/c,l=b/c),this.set(r,l,c,i),this}let D=Math.sqrt((y-A)*(y-A)+(v-L)*(v-L)+(g-x)*(g-x));return Math.abs(D)<.001&&(D=1),this.x=(y-A)/D,this.y=(v-L)/D,this.z=(g-x)/D,this.w=Math.acos((h+E+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this.z=Et(this.z,e.z,i.z),this.w=Et(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this.z=Et(this.z,e,i),this.w=Et(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;let rn=$h;class LM extends Br{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},c=new Gn(l),d=r.count;for(let p=0;p<d;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new qh(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends LM{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class uv extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class OM extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qc=class Qc{constructor(e,i,r,l,c,d,p,m,h,x,v,g,E,A,L,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,p,m,h,x,v,g,E,A,L,y)}set(e,i,r,l,c,d,p,m,h,x,v,g,E,A,L,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=c,S[5]=d,S[9]=p,S[13]=m,S[2]=h,S[6]=x,S[10]=v,S[14]=g,S[3]=E,S[7]=A,S[11]=L,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,l=1/_s.setFromMatrixColumn(e,0).length(),c=1/_s.setFromMatrixColumn(e,1).length(),d=1/_s.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,d=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),x=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const g=d*x,E=d*v,A=p*x,L=p*v;i[0]=m*x,i[4]=-m*v,i[8]=h,i[1]=E+A*h,i[5]=g-L*h,i[9]=-p*m,i[2]=L-g*h,i[6]=A+E*h,i[10]=d*m}else if(e.order==="YXZ"){const g=m*x,E=m*v,A=h*x,L=h*v;i[0]=g+L*p,i[4]=A*p-E,i[8]=d*h,i[1]=d*v,i[5]=d*x,i[9]=-p,i[2]=E*p-A,i[6]=L+g*p,i[10]=d*m}else if(e.order==="ZXY"){const g=m*x,E=m*v,A=h*x,L=h*v;i[0]=g-L*p,i[4]=-d*v,i[8]=A+E*p,i[1]=E+A*p,i[5]=d*x,i[9]=L-g*p,i[2]=-d*h,i[6]=p,i[10]=d*m}else if(e.order==="ZYX"){const g=d*x,E=d*v,A=p*x,L=p*v;i[0]=m*x,i[4]=A*h-E,i[8]=g*h+L,i[1]=m*v,i[5]=L*h+g,i[9]=E*h-A,i[2]=-h,i[6]=p*m,i[10]=d*m}else if(e.order==="YZX"){const g=d*m,E=d*h,A=p*m,L=p*h;i[0]=m*x,i[4]=L-g*v,i[8]=A*v+E,i[1]=v,i[5]=d*x,i[9]=-p*x,i[2]=-h*x,i[6]=E*v+A,i[10]=g-L*v}else if(e.order==="XZY"){const g=d*m,E=d*h,A=p*m,L=p*h;i[0]=m*x,i[4]=-v,i[8]=h*x,i[1]=g*v+L,i[5]=d*x,i[9]=E*v-A,i[2]=A*v-E,i[6]=p*x,i[10]=L*v+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(PM,e,IM)}lookAt(e,i,r){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),er.crossVectors(r,ci),er.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),er.crossVectors(r,ci)),er.normalize(),uc.crossVectors(ci,er),l[0]=er.x,l[4]=uc.x,l[8]=ci.x,l[1]=er.y,l[5]=uc.y,l[9]=ci.y,l[2]=er.z,l[6]=uc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],p=r[4],m=r[8],h=r[12],x=r[1],v=r[5],g=r[9],E=r[13],A=r[2],L=r[6],y=r[10],S=r[14],D=r[3],F=r[7],C=r[11],N=r[15],U=l[0],I=l[4],b=l[8],O=l[12],G=l[1],W=l[5],K=l[9],ue=l[13],Y=l[2],J=l[6],B=l[10],z=l[14],te=l[3],ee=l[7],fe=l[11],w=l[15];return c[0]=d*U+p*G+m*Y+h*te,c[4]=d*I+p*W+m*J+h*ee,c[8]=d*b+p*K+m*B+h*fe,c[12]=d*O+p*ue+m*z+h*w,c[1]=x*U+v*G+g*Y+E*te,c[5]=x*I+v*W+g*J+E*ee,c[9]=x*b+v*K+g*B+E*fe,c[13]=x*O+v*ue+g*z+E*w,c[2]=A*U+L*G+y*Y+S*te,c[6]=A*I+L*W+y*J+S*ee,c[10]=A*b+L*K+y*B+S*fe,c[14]=A*O+L*ue+y*z+S*w,c[3]=D*U+F*G+C*Y+N*te,c[7]=D*I+F*W+C*J+N*ee,c[11]=D*b+F*K+C*B+N*fe,c[15]=D*O+F*ue+C*z+N*w,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],d=e[1],p=e[5],m=e[9],h=e[13],x=e[2],v=e[6],g=e[10],E=e[14],A=e[3],L=e[7],y=e[11],S=e[15],D=m*E-h*g,F=p*E-h*v,C=p*g-m*v,N=d*E-h*x,U=d*g-m*x,I=d*v-p*x;return i*(L*D-y*F+S*C)-r*(A*D-y*N+S*U)+l*(A*F-L*N+S*I)-c*(A*C-L*U+y*I)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[1],d=e[5],p=e[9],m=e[2],h=e[6],x=e[10];return i*(d*x-p*h)-r*(c*x-p*m)+l*(c*h-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8],v=e[9],g=e[10],E=e[11],A=e[12],L=e[13],y=e[14],S=e[15],D=i*p-r*d,F=i*m-l*d,C=i*h-c*d,N=r*m-l*p,U=r*h-c*p,I=l*h-c*m,b=x*L-v*A,O=x*y-g*A,G=x*S-E*A,W=v*y-g*L,K=v*S-E*L,ue=g*S-E*y,Y=D*ue-F*K+C*W+N*G-U*O+I*b;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/Y;return e[0]=(p*ue-m*K+h*W)*J,e[1]=(l*K-r*ue-c*W)*J,e[2]=(L*I-y*U+S*N)*J,e[3]=(g*U-v*I-E*N)*J,e[4]=(m*G-d*ue-h*O)*J,e[5]=(i*ue-l*G+c*O)*J,e[6]=(y*C-A*I-S*F)*J,e[7]=(x*I-g*C+E*F)*J,e[8]=(d*K-p*G+h*b)*J,e[9]=(r*G-i*K-c*b)*J,e[10]=(A*U-L*C+S*D)*J,e[11]=(v*C-x*U-E*D)*J,e[12]=(p*O-d*W-m*b)*J,e[13]=(i*W-r*O+l*b)*J,e[14]=(L*F-A*N-y*D)*J,e[15]=(x*N-v*F+g*D)*J,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=e.x,p=e.y,m=e.z,h=c*d,x=c*p;return this.set(h*d+r,h*p-l*m,h*m+l*p,0,h*p+l*m,x*p+r,x*m-l*d,0,h*m-l*p,x*m+l*d,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,d){return this.set(1,r,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,d=i._y,p=i._z,m=i._w,h=c+c,x=d+d,v=p+p,g=c*h,E=c*x,A=c*v,L=d*x,y=d*v,S=p*v,D=m*h,F=m*x,C=m*v,N=r.x,U=r.y,I=r.z;return l[0]=(1-(L+S))*N,l[1]=(E+C)*N,l[2]=(A-F)*N,l[3]=0,l[4]=(E-C)*U,l[5]=(1-(g+S))*U,l[6]=(y+D)*U,l[7]=0,l[8]=(A+F)*I,l[9]=(y-D)*I,l[10]=(1-(g+L))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),i.identity(),this;let d=_s.set(l[0],l[1],l[2]).length();const p=_s.set(l[4],l[5],l[6]).length(),m=_s.set(l[8],l[9],l[10]).length();c<0&&(d=-d),Ni.copy(this);const h=1/d,x=1/p,v=1/m;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=x,Ni.elements[5]*=x,Ni.elements[6]*=x,Ni.elements[8]*=v,Ni.elements[9]*=v,Ni.elements[10]*=v,i.setFromRotationMatrix(Ni),r.x=d,r.y=p,r.z=m,this}makePerspective(e,i,r,l,c,d,p=Zi,m=!1){const h=this.elements,x=2*c/(i-e),v=2*c/(r-l),g=(i+e)/(i-e),E=(r+l)/(r-l);let A,L;if(m)A=c/(d-c),L=d*c/(d-c);else if(p===Zi)A=-(d+c)/(d-c),L=-2*d*c/(d-c);else if(p===Zc)A=-d/(d-c),L=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=v,h[9]=E,h[13]=0,h[2]=0,h[6]=0,h[10]=A,h[14]=L,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,l,c,d,p=Zi,m=!1){const h=this.elements,x=2/(i-e),v=2/(r-l),g=-(i+e)/(i-e),E=-(r+l)/(r-l);let A,L;if(m)A=1/(d-c),L=d/(d-c);else if(p===Zi)A=-2/(d-c),L=-(d+c)/(d-c);else if(p===Zc)A=-1/(d-c),L=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=v,h[9]=0,h[13]=E,h[2]=0,h[6]=0,h[10]=A,h[14]=L,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Qc.prototype.isMatrix4=!0;let ln=Qc;const _s=new ae,Ni=new ln,PM=new ae(0,0,0),IM=new ae(1,1,1),er=new ae,uc=new ae,ci=new ae,$0=new ln,e_=new Is;class Ir{constructor(e=0,i=0,r=0,l=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],d=l[4],p=l[8],m=l[1],h=l[5],x=l[9],v=l[2],g=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(p,E),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Et(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,E),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,h));break;case"YZX":this._z=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,h),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(p,E));break;case"XZY":this._z=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-x,E),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return $0.makeRotationFromQuaternion(e),this.setFromRotationMatrix($0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return e_.setFromEuler(this),this.setFromQuaternion(e_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class fv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BM=0;const t_=new ae,vs=new Is,ga=new ln,fc=new ae,Oo=new ae,zM=new ae,FM=new Is,n_=new ae(1,0,0),i_=new ae(0,1,0),a_=new ae(0,0,1),r_={type:"added"},HM={type:"removed"},xs={type:"childadded",child:null},Md={type:"childremoved",child:null};class Jn extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();const e=new ae,i=new Ir,r=new Is,l=new ae(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new rt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return vs.setFromAxisAngle(e,i),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,i){return vs.setFromAxisAngle(e,i),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(n_,e)}rotateY(e){return this.rotateOnAxis(i_,e)}rotateZ(e){return this.rotateOnAxis(a_,e)}translateOnAxis(e,i){return t_.copy(e).applyQuaternion(this.quaternion),this.position.add(t_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(n_,e)}translateY(e){return this.translateOnAxis(i_,e)}translateZ(e){return this.translateOnAxis(a_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?fc.copy(e):fc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(Oo,fc,this.up):ga.lookAt(fc,Oo,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),vs.setFromRotationMatrix(ga),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r_),xs.child=e,this.dispatchEvent(xs),xs.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(HM),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r_),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,zM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,FM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const c=this.children;for(let d=0,p=c.length;d<p;d++)c[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,x=m.length;h<x;h++){const v=m[h];c(e.shapes,v)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=d(e.geometries),m=d(e.materials),h=d(e.textures),x=d(e.images),v=d(e.shapes),g=d(e.skeletons),E=d(e.animations),A=d(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),x.length>0&&(r.images=x),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),E.length>0&&(r.animations=E),A.length>0&&(r.nodes=A)}return r.object=l,r;function d(p){const m=[];for(const h in p){const x=p[h];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jn.DEFAULT_UP=new ae(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Go extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GM={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,d=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){d=!0;for(const L of e.hand.values()){const y=i.getJointPose(L,r),S=this._getHandJoint(h,L);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const x=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=x.position.distanceTo(v.position),E=.02,A=.005;h.inputState.pinching&&g>E+A?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=E-A&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(GM)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Go;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const dv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},dc={h:0,s:0,l:0};function Ed(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class bt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=yt.workingColorSpace){return this.r=e,this.g=i,this.b=r,yt.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=yt.workingColorSpace){if(e=CM(e,1),i=Et(i,0,1),r=Et(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=Ed(d,c,e+1/3),this.g=Ed(d,c,e),this.b=Ed(d,c,e-1/3)}return yt.colorSpaceToWorking(this,l),this}setStyle(e,i=bi){function r(c){c!==void 0&&parseFloat(c)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:nt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bi){const r=dv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return yt.workingToColorSpace(On.copy(this),e),Math.round(Et(On.r*255,0,255))*65536+Math.round(Et(On.g*255,0,255))*256+Math.round(Et(On.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=yt.workingColorSpace){yt.workingToColorSpace(On.copy(this),i);const r=On.r,l=On.g,c=On.b,d=Math.max(r,l,c),p=Math.min(r,l,c);let m,h;const x=(p+d)/2;if(p===d)m=0,h=0;else{const v=d-p;switch(h=x<=.5?v/(d+p):v/(2-d-p),d){case r:m=(l-c)/v+(l<c?6:0);break;case l:m=(c-r)/v+2;break;case c:m=(r-l)/v+4;break}m/=6}return e.h=m,e.s=h,e.l=x,e}getRGB(e,i=yt.workingColorSpace){return yt.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=bi){yt.workingToColorSpace(On.copy(this),e);const i=On.r,r=On.g,l=On.b;return e!==bi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+i,tr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(tr),e.getHSL(dc);const r=gd(tr.h,dc.h,i),l=gd(tr.s,dc.s,i),c=gd(tr.l,dc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new bt;bt.NAMES=dv;let VM=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const Li=new ae,_a=new ae,bd=new ae,va=new ae,Ss=new ae,Ms=new ae,s_=new ae,Td=new ae,Ad=new ae,Rd=new ae,Cd=new rn,wd=new rn,Dd=new rn;class Ri{constructor(e=new ae,i=new ae,r=new ae){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Li.subVectors(e,i),l.cross(Li);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Li.subVectors(l,i),_a.subVectors(r,i),bd.subVectors(e,i);const d=Li.dot(Li),p=Li.dot(_a),m=Li.dot(bd),h=_a.dot(_a),x=_a.dot(bd),v=d*h-p*p;if(v===0)return c.set(0,0,0),null;const g=1/v,E=(h*m-p*x)*g,A=(d*x-p*m)*g;return c.set(1-E-A,A,E)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,va)===null?!1:va.x>=0&&va.y>=0&&va.x+va.y<=1}static getInterpolation(e,i,r,l,c,d,p,m){return this.getBarycoord(e,i,r,l,va)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,va.x),m.addScaledVector(d,va.y),m.addScaledVector(p,va.z),m)}static getInterpolatedAttribute(e,i,r,l,c,d){return Cd.setScalar(0),wd.setScalar(0),Dd.setScalar(0),Cd.fromBufferAttribute(e,i),wd.fromBufferAttribute(e,r),Dd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Cd,c.x),d.addScaledVector(wd,c.y),d.addScaledVector(Dd,c.z),d}static isFrontFacing(e,i,r,l){return Li.subVectors(r,i),_a.subVectors(e,i),Li.cross(_a).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Li.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ri.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let d,p;Ss.subVectors(l,r),Ms.subVectors(c,r),Td.subVectors(e,r);const m=Ss.dot(Td),h=Ms.dot(Td);if(m<=0&&h<=0)return i.copy(r);Ad.subVectors(e,l);const x=Ss.dot(Ad),v=Ms.dot(Ad);if(x>=0&&v<=x)return i.copy(l);const g=m*v-x*h;if(g<=0&&m>=0&&x<=0)return d=m/(m-x),i.copy(r).addScaledVector(Ss,d);Rd.subVectors(e,c);const E=Ss.dot(Rd),A=Ms.dot(Rd);if(A>=0&&E<=A)return i.copy(c);const L=E*h-m*A;if(L<=0&&h>=0&&A<=0)return p=h/(h-A),i.copy(r).addScaledVector(Ms,p);const y=x*A-E*v;if(y<=0&&v-x>=0&&E-A>=0)return s_.subVectors(c,l),p=(v-x)/(v-x+(E-A)),i.copy(l).addScaledVector(s_,p);const S=1/(y+L+g);return d=L*S,p=g*S,i.copy(r).addScaledVector(Ss,d).addScaledVector(Ms,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ko{constructor(e=new ae(1/0,1/0,1/0),i=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,p=c.count;d<p;d++)e.isMesh===!0?e.getVertexPosition(d,Oi):Oi.fromBufferAttribute(c,d),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hc.copy(r.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),pc.subVectors(this.max,Po),ys.subVectors(e.a,Po),Es.subVectors(e.b,Po),bs.subVectors(e.c,Po),nr.subVectors(Es,ys),ir.subVectors(bs,Es),Ar.subVectors(ys,bs);let i=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ar.z,Ar.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ar.z,0,-Ar.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ar.y,Ar.x,0];return!Ud(i,ys,Es,bs,pc)||(i=[1,0,0,0,1,0,0,0,1],!Ud(i,ys,Es,bs,pc))?!1:(mc.crossVectors(nr,ir),i=[mc.x,mc.y,mc.z],Ud(i,ys,Es,bs,pc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xa=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Oi=new ae,hc=new Ko,ys=new ae,Es=new ae,bs=new ae,nr=new ae,ir=new ae,Ar=new ae,Po=new ae,pc=new ae,mc=new ae,Rr=new ae;function Ud(s,e,i,r,l){for(let c=0,d=s.length-3;c<=d;c+=3){Rr.fromArray(s,c);const p=l.x*Math.abs(Rr.x)+l.y*Math.abs(Rr.y)+l.z*Math.abs(Rr.z),m=e.dot(Rr),h=i.dot(Rr),x=r.dot(Rr);if(Math.max(-Math.max(m,h,x),Math.min(m,h,x))>p)return!1}return!0}const gn=new ae,gc=new St;let kM=0;class fi extends Br{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=EM,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)gc.fromBufferAttribute(this,i),gc.applyMatrix3(e),this.setXY(i,gc.x,gc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Lo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Lo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Lo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Lo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Lo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array),c=Qn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class hv extends fi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class pv extends fi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class di extends fi{constructor(e,i,r){super(new Float32Array(e),i,r)}}const XM=new Ko,Io=new ae,Nd=new ae;class Jc{constructor(e=new ae,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):XM.setFromPoints(e).getCenter(r);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);const i=Io.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Io,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Nd)),this.expandByPoint(Io.copy(e.center).sub(Nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let WM=0;const Ei=new ln,Ld=new Jn,Ts=new ae,ui=new Ko,Bo=new Ko,bn=new ae;class $n extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WM++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bM(e)?pv:hv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new rt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return Ld.lookAt(e),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new di(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ko);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const p=i[c];Bo.setFromBufferAttribute(p),this.morphTargetsRelative?(bn.addVectors(ui.min,Bo.min),ui.expandByPoint(bn),bn.addVectors(ui.max,Bo.max),ui.expandByPoint(bn)):(ui.expandByPoint(Bo.min),ui.expandByPoint(Bo.max))}ui.getCenter(r);let l=0;for(let c=0,d=e.count;c<d;c++)bn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let c=0,d=i.length;c<d;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,x=p.count;h<x;h++)bn.fromBufferAttribute(p,h),m&&(Ts.fromBufferAttribute(e,h),bn.add(Ts)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new fi(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const p=[],m=[];for(let b=0;b<r.count;b++)p[b]=new ae,m[b]=new ae;const h=new ae,x=new ae,v=new ae,g=new St,E=new St,A=new St,L=new ae,y=new ae;function S(b,O,G){h.fromBufferAttribute(r,b),x.fromBufferAttribute(r,O),v.fromBufferAttribute(r,G),g.fromBufferAttribute(c,b),E.fromBufferAttribute(c,O),A.fromBufferAttribute(c,G),x.sub(h),v.sub(h),E.sub(g),A.sub(g);const W=1/(E.x*A.y-A.x*E.y);isFinite(W)&&(L.copy(x).multiplyScalar(A.y).addScaledVector(v,-E.y).multiplyScalar(W),y.copy(v).multiplyScalar(E.x).addScaledVector(x,-A.x).multiplyScalar(W),p[b].add(L),p[O].add(L),p[G].add(L),m[b].add(y),m[O].add(y),m[G].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let b=0,O=D.length;b<O;++b){const G=D[b],W=G.start,K=G.count;for(let ue=W,Y=W+K;ue<Y;ue+=3)S(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}const F=new ae,C=new ae,N=new ae,U=new ae;function I(b){N.fromBufferAttribute(l,b),U.copy(N);const O=p[b];F.copy(O),F.sub(N.multiplyScalar(N.dot(O))).normalize(),C.crossVectors(U,O);const W=C.dot(m[b])<0?-1:1;d.setXYZW(b,F.x,F.y,F.z,W)}for(let b=0,O=D.length;b<O;++b){const G=D[b],W=G.start,K=G.count;for(let ue=W,Y=W+K;ue<Y;ue+=3)I(e.getX(ue+0)),I(e.getX(ue+1)),I(e.getX(ue+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new fi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,E=r.count;g<E;g++)r.setXYZ(g,0,0,0);const l=new ae,c=new ae,d=new ae,p=new ae,m=new ae,h=new ae,x=new ae,v=new ae;if(e)for(let g=0,E=e.count;g<E;g+=3){const A=e.getX(g+0),L=e.getX(g+1),y=e.getX(g+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,y),x.subVectors(d,c),v.subVectors(l,c),x.cross(v),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,L),h.fromBufferAttribute(r,y),p.add(x),m.add(x),h.add(x),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(L,m.x,m.y,m.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,E=i.count;g<E;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),d.fromBufferAttribute(i,g+2),x.subVectors(d,c),v.subVectors(l,c),x.cross(v),r.setXYZ(g+0,x.x,x.y,x.z),r.setXYZ(g+1,x.x,x.y,x.z),r.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(p,m){const h=p.array,x=p.itemSize,v=p.normalized,g=new h.constructor(m.length*x);let E=0,A=0;for(let L=0,y=m.length;L<y;L++){p.isInterleavedBufferAttribute?E=m[L]*p.data.stride+p.offset:E=m[L]*x;for(let S=0;S<x;S++)g[A++]=h[E++]}return new fi(g,x,v)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $n,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,r);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let x=0,v=h.length;x<v;x++){const g=h[x],E=e(g,r);m.push(E)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const h=d[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],x=[];for(let v=0,g=h.length;v<g;v++){const E=h[v];x.push(E.toJSON(e.data))}x.length>0&&(l[m]=x,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const h in l){const x=l[h];this.setAttribute(h,x.clone(i))}const c=e.morphAttributes;for(const h in c){const x=[],v=c[h];for(let g=0,E=v.length;g<E;g++)x.push(v[g].clone(i));this.morphAttributes[h]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let h=0,x=d.length;h<x;h++){const v=d[h];this.addGroup(v.start,v.count,v.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Od=new ae,qM=new ae,YM=new rt;class rr{constructor(e=new ae(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Od.subVectors(r,i).cross(qM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const l=e.delta(Od),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||YM.getNormalMatrix(e),l=this.coplanarPoint(Od).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ZM=0;class Qo extends Br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=Zo(),this.name="",this.type="Material",this.blending=ko,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=W_,this.blendDst=q_,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=md,this.stencilZFail=md,this.stencilZPass=md,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){nt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const p in c){const m=c[p];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new rr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new St().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Sa=new ae,Pd=new ae,_c=new ae,vc=new ae;class mv{constructor(e=new ae,i=new ae(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Pd.copy(e).add(i).multiplyScalar(.5),_c.copy(i).sub(e).normalize(),vc.copy(this.origin).sub(Pd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(_c),p=vc.dot(this.direction),m=-vc.dot(_c),h=vc.lengthSq(),x=Math.abs(1-d*d);let v,g,E,A;if(x>0)if(v=d*m-p,g=d*p-m,A=c*x,v>=0)if(g>=-A)if(g<=A){const L=1/x;v*=L,g*=L,E=v*(v+d*g+2*p)+g*(d*v+g+2*m)+h}else g=c,v=Math.max(0,-(d*g+p)),E=-v*v+g*(g+2*m)+h;else g=-c,v=Math.max(0,-(d*g+p)),E=-v*v+g*(g+2*m)+h;else g<=-A?(v=Math.max(0,-(-d*c+p)),g=v>0?-c:Math.min(Math.max(-c,-m),c),E=-v*v+g*(g+2*m)+h):g<=A?(v=0,g=Math.min(Math.max(-c,-m),c),E=g*(g+2*m)+h):(v=Math.max(0,-(d*c+p)),g=v>0?c:Math.min(Math.max(-c,-m),c),E=-v*v+g*(g+2*m)+h);else g=d>0?-c:c,v=Math.max(0,-(d*g+p)),E=-v*v+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Pd).addScaledVector(_c,g),E}intersectSphere(e,i){if(e.radius<0)return null;Sa.subVectors(e.center,this.origin);const r=Sa.dot(this.direction),l=Sa.dot(Sa)-r*r,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),p=r-d,m=r+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,d,p,m;const h=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),x>=0?(c=(e.min.y-g.y)*x,d=(e.max.y-g.y)*x):(c=(e.max.y-g.y)*x,d=(e.min.y-g.y)*x),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),v>=0?(p=(e.min.z-g.z)*v,m=(e.max.z-g.z)*v):(p=(e.max.z-g.z)*v,m=(e.min.z-g.z)*v),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,r,l,c){const d=this.origin,p=this.direction,m=p.x,h=p.y,x=p.z,v=e.x-d.x,g=e.y-d.y,E=e.z-d.z,A=i.x-d.x,L=i.y-d.y,y=i.z-d.z,S=r.x-d.x,D=r.y-d.y,F=r.z-d.z,C=Math.abs(m),N=Math.abs(h),U=Math.abs(x);let I,b,O,G,W,K,ue,Y,J,B,z,te;if(C>=N&&C>=U?(O=m,K=v,J=A,te=S,m>=0?(I=h,b=x,G=g,W=E,ue=L,Y=y,B=D,z=F):(I=x,b=h,G=E,W=g,ue=y,Y=L,B=F,z=D)):N>=U?(O=h,K=g,J=L,te=D,h>=0?(I=x,b=m,G=E,W=v,ue=y,Y=A,B=F,z=S):(I=m,b=x,G=v,W=E,ue=A,Y=y,B=S,z=F)):(O=x,K=E,J=y,te=F,x>=0?(I=m,b=h,G=v,W=g,ue=A,Y=L,B=S,z=D):(I=h,b=m,G=g,W=v,ue=L,Y=A,B=D,z=S)),O===0)return null;const ee=I/O,fe=b/O,w=1/O,j=G-ee*K,pe=W-fe*K,be=ue-ee*J,Le=Y-fe*J,Xe=B-ee*te,se=z-fe*te,ve=Xe*Le-se*be,Ae=j*se-pe*Xe,et=be*pe-Le*j;if(l){if(ve<0||Ae<0||et<0)return null}else if((ve<0||Ae<0||et<0)&&(ve>0||Ae>0||et>0))return null;const He=ve+Ae+et;if(He===0)return null;const ot=w*(ve*K+Ae*J+et*te);return(He>0?ot<0:ot>0)?null:this.at(ot/He,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gv extends Qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=Y_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const o_=new ln,Cr=new mv,xc=new Jc,l_=new ae,Sc=new ae,Mc=new ae,yc=new ae,Id=new ae,Ec=new ae,c_=new ae,bc=new ae;class Aa extends Jn{constructor(e=new $n,i=new gv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Ec.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const x=p[m],v=c[m];x!==0&&(Id.fromBufferAttribute(v,e),d?Ec.addScaledVector(Id,x):Ec.addScaledVector(Id.sub(i),x))}i.add(Ec)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xc.copy(r.boundingSphere),xc.applyMatrix4(c),Cr.copy(e.ray).recast(e.near),!(xc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(xc,l_)===null||Cr.origin.distanceToSquared(l_)>(e.far-e.near)**2))&&(o_.copy(c).invert(),Cr.copy(e.ray).applyMatrix4(o_),!(r.boundingBox!==null&&Cr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Cr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,d=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,x=c.attributes.uv1,v=c.attributes.normal,g=c.groups,E=c.drawRange;if(p!==null)if(Array.isArray(d))for(let A=0,L=g.length;A<L;A++){const y=g[A],S=d[y.materialIndex],D=Math.max(y.start,E.start),F=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let C=D,N=F;C<N;C+=3){const U=p.getX(C),I=p.getX(C+1),b=p.getX(C+2);l=Tc(this,S,e,r,h,x,v,U,I,b),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,E.start),L=Math.min(p.count,E.start+E.count);for(let y=A,S=L;y<S;y+=3){const D=p.getX(y),F=p.getX(y+1),C=p.getX(y+2);l=Tc(this,d,e,r,h,x,v,D,F,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let A=0,L=g.length;A<L;A++){const y=g[A],S=d[y.materialIndex],D=Math.max(y.start,E.start),F=Math.min(m.count,Math.min(y.start+y.count,E.start+E.count));for(let C=D,N=F;C<N;C+=3){const U=C,I=C+1,b=C+2;l=Tc(this,S,e,r,h,x,v,U,I,b),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count);for(let y=A,S=L;y<S;y+=3){const D=y,F=y+1,C=y+2;l=Tc(this,d,e,r,h,x,v,D,F,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function KM(s,e,i,r,l,c,d,p){let m;if(e.side===jn?m=r.intersectTriangle(d,c,l,!0,p):m=r.intersectTriangle(l,c,d,e.side===Lr,p),m===null)return null;bc.copy(p),bc.applyMatrix4(s.matrixWorld);const h=i.ray.origin.distanceTo(bc);return h<i.near||h>i.far?null:{distance:h,point:bc.clone(),object:s}}function Tc(s,e,i,r,l,c,d,p,m,h){s.getVertexPosition(p,Sc),s.getVertexPosition(m,Mc),s.getVertexPosition(h,yc);const x=KM(s,e,i,r,Sc,Mc,yc,c_);if(x){const v=new ae;Ri.getBarycoord(c_,Sc,Mc,yc,v),l&&(x.uv=Ri.getInterpolatedAttribute(l,p,m,h,v,new St)),c&&(x.uv1=Ri.getInterpolatedAttribute(c,p,m,h,v,new St)),d&&(x.normal=Ri.getInterpolatedAttribute(d,p,m,h,v,new ae),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new ae,materialIndex:0};Ri.getNormal(Sc,Mc,yc,g.normal),x.face=g,x.barycoord=v}return x}class QM extends Gn{constructor(e=null,i=1,r=1,l,c,d,p,m,h=Un,x=Un,v,g){super(null,d,p,m,h,x,l,c,v,g),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wr=new Jc,jM=new St(.5,.5),Ac=new ae;class _v{constructor(e=new rr,i=new rr,r=new rr,l=new rr,c=new rr,d=new rr){this.planes=[e,i,r,l,c,d]}set(e,i,r,l,c,d){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Zi,r=!1){const l=this.planes,c=e.elements,d=c[0],p=c[1],m=c[2],h=c[3],x=c[4],v=c[5],g=c[6],E=c[7],A=c[8],L=c[9],y=c[10],S=c[11],D=c[12],F=c[13],C=c[14],N=c[15];if(l[0].setComponents(h-d,E-x,S-A,N-D).normalize(),l[1].setComponents(h+d,E+x,S+A,N+D).normalize(),l[2].setComponents(h+p,E+v,S+L,N+F).normalize(),l[3].setComponents(h-p,E-v,S-L,N-F).normalize(),r)l[4].setComponents(m,g,y,C).normalize(),l[5].setComponents(h-m,E-g,S-y,N-C).normalize();else if(l[4].setComponents(h-m,E-g,S-y,N-C).normalize(),i===Zi)l[5].setComponents(h+m,E+g,S+y,N+C).normalize();else if(i===Zc)l[5].setComponents(m,g,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);const i=jM.distanceTo(e.center);return wr.radius=.7071067811865476+i,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Ac.x=l.normal.x>0?e.max.x:e.min.x,Ac.y=l.normal.y>0?e.max.y:e.min.y,Ac.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vv extends Qo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u_=new ln,Nh=new mv,Rc=new Jc,Cc=new ae;class f_ extends Jn{constructor(e=new $n,i=new vv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Rc.copy(r.boundingSphere),Rc.applyMatrix4(l),Rc.radius+=c,e.ray.intersectsSphere(Rc)===!1)return;u_.copy(l).invert(),Nh.copy(e.ray).applyMatrix4(u_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=r.index,v=r.attributes.position;if(h!==null){const g=Math.max(0,d.start),E=Math.min(h.count,d.start+d.count);for(let A=g,L=E;A<L;A++){const y=h.getX(A);Cc.fromBufferAttribute(v,y),d_(Cc,y,m,l,e,i,this)}}else{const g=Math.max(0,d.start),E=Math.min(v.count,d.start+d.count);for(let A=g,L=E;A<L;A++)Cc.fromBufferAttribute(v,A),d_(Cc,A,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function d_(s,e,i,r,l,c,d){const p=Nh.distanceSqToPoint(s);if(p<i){const m=new ae;Nh.closestPointToPoint(s,m),m.applyMatrix4(r);const h=l.ray.origin.distanceTo(m);if(h<l.near||h>l.far)return;c.push({distance:h,distanceToRay:Math.sqrt(p),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class xv extends Gn{constructor(e=[],i=Or,r,l,c,d,p,m,h,x){super(e,i,r,l,c,d,p,m,h,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yo extends Gn{constructor(e,i,r=Qi,l,c,d,p=Un,m=Un,h,x=Ta,v=1){if(x!==Ta&&x!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:v};super(g,l,c,d,p,m,x,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class JM extends Yo{constructor(e,i=Qi,r=Or,l,c,d=Un,p=Un,m,h=Ta){const x={width:e,height:e,depth:1},v=[x,x,x,x,x,x];super(e,e,i,r,l,c,d,p,m,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sv extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jo extends $n{constructor(e=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const p=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],h=[],x=[],v=[];let g=0,E=0;A("z","y","x",-1,-1,r,i,e,d,c,0),A("z","y","x",1,-1,r,i,-e,d,c,1),A("x","z","y",1,1,e,r,i,l,d,2),A("x","z","y",1,-1,e,r,-i,l,d,3),A("x","y","z",1,-1,e,i,r,l,c,4),A("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new di(h,3)),this.setAttribute("normal",new di(x,3)),this.setAttribute("uv",new di(v,2));function A(L,y,S,D,F,C,N,U,I,b,O){const G=C/I,W=N/b,K=C/2,ue=N/2,Y=U/2,J=I+1,B=b+1;let z=0,te=0;const ee=new ae;for(let fe=0;fe<B;fe++){const w=fe*W-ue;for(let j=0;j<J;j++){const pe=j*G-K;ee[L]=pe*D,ee[y]=w*F,ee[S]=Y,h.push(ee.x,ee.y,ee.z),ee[L]=0,ee[y]=0,ee[S]=U>0?1:-1,x.push(ee.x,ee.y,ee.z),v.push(j/I),v.push(1-fe/b),z+=1}}for(let fe=0;fe<b;fe++)for(let w=0;w<I;w++){const j=g+w+J*fe,pe=g+w+J*(fe+1),be=g+(w+1)+J*(fe+1),Le=g+(w+1)+J*fe;m.push(j,pe,Le),m.push(pe,be,Le),te+=6}p.addGroup(E,te,O),E+=te,g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yh extends $n{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const c=[],d=[];p(l),h(r),x(),this.setAttribute("position",new di(c,3)),this.setAttribute("normal",new di(c.slice(),3)),this.setAttribute("uv",new di(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function p(D){const F=new ae,C=new ae,N=new ae;for(let U=0;U<i.length;U+=3)E(i[U+0],F),E(i[U+1],C),E(i[U+2],N),m(F,C,N,D)}function m(D,F,C,N){const U=N+1,I=[];for(let b=0;b<=U;b++){I[b]=[];const O=D.clone().lerp(C,b/U),G=F.clone().lerp(C,b/U),W=U-b;for(let K=0;K<=W;K++)K===0&&b===U?I[b][K]=O:I[b][K]=O.clone().lerp(G,K/W)}for(let b=0;b<U;b++)for(let O=0;O<2*(U-b)-1;O++){const G=Math.floor(O/2);O%2===0?(g(I[b][G+1]),g(I[b+1][G]),g(I[b][G])):(g(I[b][G+1]),g(I[b+1][G+1]),g(I[b+1][G]))}}function h(D){const F=new ae;for(let C=0;C<c.length;C+=3)F.x=c[C+0],F.y=c[C+1],F.z=c[C+2],F.normalize().multiplyScalar(D),c[C+0]=F.x,c[C+1]=F.y,c[C+2]=F.z}function x(){const D=new ae;for(let F=0;F<c.length;F+=3){D.x=c[F+0],D.y=c[F+1],D.z=c[F+2];const C=y(D)/2/Math.PI+.5,N=S(D)/Math.PI+.5;d.push(C,1-N)}A(),v()}function v(){for(let D=0;D<d.length;D+=6){const F=d[D+0],C=d[D+2],N=d[D+4],U=Math.max(F,C,N),I=Math.min(F,C,N);U>.9&&I<.1&&(F<.2&&(d[D+0]+=1),C<.2&&(d[D+2]+=1),N<.2&&(d[D+4]+=1))}}function g(D){c.push(D.x,D.y,D.z)}function E(D,F){const C=D*3;F.x=e[C+0],F.y=e[C+1],F.z=e[C+2]}function A(){const D=new ae,F=new ae,C=new ae,N=new ae,U=new St,I=new St,b=new St;for(let O=0,G=0;O<c.length;O+=9,G+=6){D.set(c[O+0],c[O+1],c[O+2]),F.set(c[O+3],c[O+4],c[O+5]),C.set(c[O+6],c[O+7],c[O+8]),U.set(d[G+0],d[G+1]),I.set(d[G+2],d[G+3]),b.set(d[G+4],d[G+5]),N.copy(D).add(F).add(C).divideScalar(3);const W=y(N);L(U,G+0,D,W),L(I,G+2,F,W),L(b,G+4,C,W)}}function L(D,F,C,N){N<0&&D.x===1&&(d[F]=D.x-1),C.x===0&&C.z===0&&(d[F]=N/2/Math.PI+.5)}function y(D){return Math.atan2(D.z,-D.x)}function S(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yh(e.vertices,e.indices,e.radius,e.detail)}}const wc=new ae,Dc=new ae,Bd=new ae,Uc=new Ri;class $M extends $n{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),c=Math.cos(Vc*i),d=e.getIndex(),p=e.getAttribute("position"),m=d?d.count:p.count,h=[0,0,0],x=["a","b","c"],v=new Array(3),g={},E=[];for(let A=0;A<m;A+=3){d?(h[0]=d.getX(A),h[1]=d.getX(A+1),h[2]=d.getX(A+2)):(h[0]=A,h[1]=A+1,h[2]=A+2);const{a:L,b:y,c:S}=Uc;if(L.fromBufferAttribute(p,h[0]),y.fromBufferAttribute(p,h[1]),S.fromBufferAttribute(p,h[2]),Uc.getNormal(Bd),v[0]=`${Math.round(L.x*l)},${Math.round(L.y*l)},${Math.round(L.z*l)}`,v[1]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,v[2]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let D=0;D<3;D++){const F=(D+1)%3,C=v[D],N=v[F],U=Uc[x[D]],I=Uc[x[F]],b=`${C}_${N}`,O=`${N}_${C}`;O in g&&g[O]?(Bd.dot(g[O].normal)<=c&&(E.push(U.x,U.y,U.z),E.push(I.x,I.y,I.z)),g[O]=null):b in g||(g[b]={index0:h[D],index1:h[F],normal:Bd.clone()})}}for(const A in g)if(g[A]){const{index0:L,index1:y}=g[A];wc.fromBufferAttribute(p,L),Dc.fromBufferAttribute(p,y),E.push(wc.x,wc.y,wc.z),E.push(Dc.x,Dc.y,Dc.z)}this.setAttribute("position",new di(E,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Zh extends Yh{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,l=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Zh(e.radius,e.detail)}}class $c extends $n{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,d=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,x=m+1,v=e/p,g=i/m,E=[],A=[],L=[],y=[];for(let S=0;S<x;S++){const D=S*g-d;for(let F=0;F<h;F++){const C=F*v-c;A.push(C,-D,0),L.push(0,0,1),y.push(F/p),y.push(1-S/m)}}for(let S=0;S<m;S++)for(let D=0;D<p;D++){const F=D+h*S,C=D+h*(S+1),N=D+1+h*(S+1),U=D+1+h*S;E.push(F,C,U),E.push(C,N,U)}this.setIndex(E),this.setAttribute("position",new di(A,3)),this.setAttribute("normal",new di(L,3)),this.setAttribute("uv",new di(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.width,e.height,e.widthSegments,e.heightSegments)}}function Os(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];if(h_(l))l.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone();else if(Array.isArray(l))if(h_(l[0])){const c=[];for(let d=0,p=l.length;d<p;d++)c[d]=l[d].clone();e[i][r]=c}else e[i][r]=l.slice();else e[i][r]=l}}return e}function Hn(s){const e={};for(let i=0;i<s.length;i++){const r=Os(s[i]);for(const l in r)e[l]=r[l]}return e}function h_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ey(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function Mv(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const ty={clone:Os,merge:Hn};var ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends Qo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ny,this.fragmentShader=iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const l=e.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new bt().setHex(l.value);break;case"v2":this.uniforms[r].value=new St().fromArray(l.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(l.value);break;case"v4":this.uniforms[r].value=new rn().fromArray(l.value);break;case"m3":this.uniforms[r].value=new rt().fromArray(l.value);break;case"m4":this.uniforms[r].value=new ln().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ay extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ry extends Qo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sy extends Qo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nc=new ae,Lc=new Is,Xi=new ae;class yv extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nc,Lc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Lc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(Nc,Lc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Lc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ar=new ae,p_=new St,m_=new St;class Ti extends yv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Uh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,i){return this.getViewBounds(e,p_,m_),i.subVectors(m_,p_)}setViewOffset(e,i,r,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Vc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,h=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*r/h,l*=d.width/m,r*=d.height/h}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Ev extends yv{constructor(e=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,d=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,d=c+h*this.view.width,p-=x*this.view.offsetY,m=p-x*this.view.height}this.projectionMatrix.makeOrthographic(c,d,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const As=-90,Rs=1;class oy extends Jn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ti(As,Rs,e,i);l.layers=this.layers,this.add(l);const c=new Ti(As,Rs,e,i);c.layers=this.layers,this.add(c);const d=new Ti(As,Rs,e,i);d.layers=this.layers,this.add(d);const p=new Ti(As,Rs,e,i);p.layers=this.layers,this.add(p);const m=new Ti(As,Rs,e,i);m.layers=this.layers,this.add(m);const h=new Ti(As,Rs,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,p,m]=i;for(const h of i)this.remove(h);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Zc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,p,m,h,x]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const L=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(r,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),r.texture.generateMipmaps=L,e.setRenderTarget(r,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(v,g,E),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class ly extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class cy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}const ep=class ep{constructor(e,i,r,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=r,c[3]=l,this}};ep.prototype.isMatrix2=!0;let g_=ep;function __(s,e,i,r){const l=uy(r);switch(i){case sv:return s*e;case lv:return s*e/l.components*l.byteLength;case Gh:return s*e/l.components*l.byteLength;case Pr:return s*e*2/l.components*l.byteLength;case Vh:return s*e*2/l.components*l.byteLength;case ov:return s*e*3/l.components*l.byteLength;case Pi:return s*e*4/l.components*l.byteLength;case kh:return s*e*4/l.components*l.byteLength;case zc:case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:case ah:return Math.max(s,16)*Math.max(e,8)/4;case th:case ih:return Math.max(s,8)*Math.max(e,8)/2;case rh:case sh:case lh:case ch:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oh:case Xc:case uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ch:case wh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wc:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function uy(s){switch(s){case Ai:case nv:return{byteLength:1,components:1};case Wo:case iv:case ji:return{byteLength:2,components:1};case Fh:case Hh:return{byteLength:2,components:4};case Qi:case zh:case Yi:return{byteLength:4,components:1};case av:case rv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bv(){let s=null,e=!1,i=null,r=null;function l(c,d){r=s.requestAnimationFrame(l),i(c,d)}return{start:function(){e!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function fy(s){const e=new WeakMap;function i(p,m){const h=p.array,x=p.usage,v=h.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,h,x),p.onUploadCallback();let E;if(h instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)E=s.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)E=s.SHORT;else if(h instanceof Uint32Array)E=s.UNSIGNED_INT;else if(h instanceof Int32Array)E=s.INT;else if(h instanceof Int8Array)E=s.BYTE;else if(h instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:E,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:v}}function r(p,m,h){const x=m.array,v=m.updateRanges;if(s.bindBuffer(h,p),v.length===0)s.bufferSubData(h,0,x);else{v.sort((E,A)=>E.start-A.start);let g=0;for(let E=1;E<v.length;E++){const A=v[g],L=v[E];L.start<=A.start+A.count+1?A.count=Math.max(A.count,L.start+L.count-A.start):(++g,v[g]=L)}v.length=g+1;for(let E=0,A=v.length;E<A;E++){const L=v[E];s.bufferSubData(h,L.start*x.BYTES_PER_ELEMENT,x,L.start,L.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=e.get(p);(!x||x.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:d}}var dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hy=`#ifdef USE_ALPHAHASH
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
#endif`,py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,my=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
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
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sy=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,Ay=`#ifdef USE_BUMPMAP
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,By=`vec3 transformedNormal = objectNormal;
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$y=`#ifdef USE_GRADIENTMAP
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
}`,eE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,aE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,uE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pE=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ME=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yE=`#if defined( USE_POINTS_UV )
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
#endif`,EE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CE=`#ifdef USE_MORPHTARGETS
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
#endif`,wE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,UE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PE=`#ifdef USE_NORMALMAP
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
#endif`,IE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,QE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,jE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,JE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$E=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sb=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Db=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Nb=`#define NORMAL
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
}`,Lb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ob=`#define PHONG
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
}`,Pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ib=`#define STANDARD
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
}`,Bb=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,zb=`#define TOON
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
}`,Fb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,kb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Xb=`uniform float rotation;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:dy,alphahash_pars_fragment:hy,alphamap_fragment:py,alphamap_pars_fragment:my,alphatest_fragment:gy,alphatest_pars_fragment:_y,aomap_fragment:vy,aomap_pars_fragment:xy,batching_pars_vertex:Sy,batching_vertex:My,begin_vertex:yy,beginnormal_vertex:Ey,bsdfs:by,iridescence_fragment:Ty,bumpmap_pars_fragment:Ay,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:wy,clipping_planes_vertex:Dy,color_fragment:Uy,color_pars_fragment:Ny,color_pars_vertex:Ly,color_vertex:Oy,common:Py,cube_uv_reflection_fragment:Iy,defaultnormal_vertex:By,displacementmap_pars_vertex:zy,displacementmap_vertex:Fy,emissivemap_fragment:Hy,emissivemap_pars_fragment:Gy,colorspace_fragment:Vy,colorspace_pars_fragment:ky,envmap_fragment:Xy,envmap_common_pars_fragment:Wy,envmap_pars_fragment:qy,envmap_pars_vertex:Yy,envmap_physical_pars_fragment:aE,envmap_vertex:Zy,fog_vertex:Ky,fog_pars_vertex:Qy,fog_fragment:jy,fog_pars_fragment:Jy,gradientmap_pars_fragment:$y,lightmap_pars_fragment:eE,lights_lambert_fragment:tE,lights_lambert_pars_fragment:nE,lights_pars_begin:iE,lights_toon_fragment:rE,lights_toon_pars_fragment:sE,lights_phong_fragment:oE,lights_phong_pars_fragment:lE,lights_physical_fragment:cE,lights_physical_pars_fragment:uE,lights_fragment_begin:fE,lights_fragment_maps:dE,lights_fragment_end:hE,lightprobes_pars_fragment:pE,logdepthbuf_fragment:mE,logdepthbuf_pars_fragment:gE,logdepthbuf_pars_vertex:_E,logdepthbuf_vertex:vE,map_fragment:xE,map_pars_fragment:SE,map_particle_fragment:ME,map_particle_pars_fragment:yE,metalnessmap_fragment:EE,metalnessmap_pars_fragment:bE,morphinstance_vertex:TE,morphcolor_vertex:AE,morphnormal_vertex:RE,morphtarget_pars_vertex:CE,morphtarget_vertex:wE,normal_fragment_begin:DE,normal_fragment_maps:UE,normal_pars_fragment:NE,normal_pars_vertex:LE,normal_vertex:OE,normalmap_pars_fragment:PE,clearcoat_normal_fragment_begin:IE,clearcoat_normal_fragment_maps:BE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:FE,opaque_fragment:HE,packing:GE,premultiplied_alpha_fragment:VE,project_vertex:kE,dithering_fragment:XE,dithering_pars_fragment:WE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:YE,shadowmap_pars_fragment:ZE,shadowmap_pars_vertex:KE,shadowmap_vertex:QE,shadowmask_pars_fragment:jE,skinbase_vertex:JE,skinning_pars_vertex:$E,skinning_vertex:eb,skinnormal_vertex:tb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:rb,transmission_fragment:sb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:fb,background_vert:db,background_frag:hb,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:_b,depth_vert:vb,depth_frag:xb,distance_vert:Sb,distance_frag:Mb,equirect_vert:yb,equirect_frag:Eb,linedashed_vert:bb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Ub,meshnormal_vert:Nb,meshnormal_frag:Lb,meshphong_vert:Ob,meshphong_frag:Pb,meshphysical_vert:Ib,meshphysical_frag:Bb,meshtoon_vert:zb,meshtoon_frag:Fb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:kb,sprite_vert:Xb,sprite_frag:Wb},Ie={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ae},probesMax:{value:new ae},probesResolution:{value:new ae}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qi={basic:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Hn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Hn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Hn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Hn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Hn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Hn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Hn([Ie.common,Ie.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Hn([Ie.lights,Ie.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};qi.physical={uniforms:Hn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Oc={r:0,b:0,g:0},qb=new ln,Tv=new rt;Tv.set(-1,0,0,0,1,0,0,0,1);function Yb(s,e,i,r,l,c){const d=new bt(0);let p=l===!0?0:1,m,h,x=null,v=0,g=null;function E(D){let F=D.isScene===!0?D.background:null;if(F&&F.isTexture){const C=D.backgroundBlurriness>0;F=e.get(F,C)}return F}function A(D){let F=!1;const C=E(D);C===null?y(d,p):C&&C.isColor&&(y(C,1),F=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,c):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||F)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function L(D,F){const C=E(F);C&&(C.isCubeTexture||C.mapping===jc)?(h===void 0&&(h=new Aa(new jo(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Os(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=C,h.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(F.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Tv),h.material.toneMapped=yt.getTransfer(C.colorSpace)!==Bt,(x!==C||v!==C.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,x=C,v=C.version,g=s.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Aa(new $c(2,2),new Bi({name:"BackgroundMaterial",uniforms:Os(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.toneMapped=yt.getTransfer(C.colorSpace)!==Bt,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(x!==C||v!==C.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,x=C,v=C.version,g=s.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function y(D,F){D.getRGB(Oc,Mv(s)),i.buffers.color.setClear(Oc.r,Oc.g,Oc.b,F,c)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,F=1){d.set(D),p=F,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(D){p=D,y(d,p)},render:A,addToRenderList:L,dispose:S}}function Zb(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=g(null);let c=l,d=!1;function p(W,K,ue,Y,J){let B=!1;const z=v(W,Y,ue,K);c!==z&&(c=z,h(c.object)),B=E(W,Y,ue,J),B&&A(W,Y,ue,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(B||d)&&(d=!1,C(W,K,ue,Y),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function m(){return s.createVertexArray()}function h(W){return s.bindVertexArray(W)}function x(W){return s.deleteVertexArray(W)}function v(W,K,ue,Y){const J=Y.wireframe===!0;let B=r[K.id];B===void 0&&(B={},r[K.id]=B);const z=W.isInstancedMesh===!0?W.id:0;let te=B[z];te===void 0&&(te={},B[z]=te);let ee=te[ue.id];ee===void 0&&(ee={},te[ue.id]=ee);let fe=ee[J];return fe===void 0&&(fe=g(m()),ee[J]=fe),fe}function g(W){const K=[],ue=[],Y=[];for(let J=0;J<i;J++)K[J]=0,ue[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ue,attributeDivisors:Y,object:W,attributes:{},index:null}}function E(W,K,ue,Y){const J=c.attributes,B=K.attributes;let z=0;const te=ue.getAttributes();for(const ee in te)if(te[ee].location>=0){const w=J[ee];let j=B[ee];if(j===void 0&&(ee==="instanceMatrix"&&W.instanceMatrix&&(j=W.instanceMatrix),ee==="instanceColor"&&W.instanceColor&&(j=W.instanceColor)),w===void 0||w.attribute!==j||j&&w.data!==j.data)return!0;z++}return c.attributesNum!==z||c.index!==Y}function A(W,K,ue,Y){const J={},B=K.attributes;let z=0;const te=ue.getAttributes();for(const ee in te)if(te[ee].location>=0){let w=B[ee];w===void 0&&(ee==="instanceMatrix"&&W.instanceMatrix&&(w=W.instanceMatrix),ee==="instanceColor"&&W.instanceColor&&(w=W.instanceColor));const j={};j.attribute=w,w&&w.data&&(j.data=w.data),J[ee]=j,z++}c.attributes=J,c.attributesNum=z,c.index=Y}function L(){const W=c.newAttributes;for(let K=0,ue=W.length;K<ue;K++)W[K]=0}function y(W){S(W,0)}function S(W,K){const ue=c.newAttributes,Y=c.enabledAttributes,J=c.attributeDivisors;ue[W]=1,Y[W]===0&&(s.enableVertexAttribArray(W),Y[W]=1),J[W]!==K&&(s.vertexAttribDivisor(W,K),J[W]=K)}function D(){const W=c.newAttributes,K=c.enabledAttributes;for(let ue=0,Y=K.length;ue<Y;ue++)K[ue]!==W[ue]&&(s.disableVertexAttribArray(ue),K[ue]=0)}function F(W,K,ue,Y,J,B,z){z===!0?s.vertexAttribIPointer(W,K,ue,J,B):s.vertexAttribPointer(W,K,ue,Y,J,B)}function C(W,K,ue,Y){L();const J=Y.attributes,B=ue.getAttributes(),z=K.defaultAttributeValues;for(const te in B){const ee=B[te];if(ee.location>=0){let fe=J[te];if(fe===void 0&&(te==="instanceMatrix"&&W.instanceMatrix&&(fe=W.instanceMatrix),te==="instanceColor"&&W.instanceColor&&(fe=W.instanceColor)),fe!==void 0){const w=fe.normalized,j=fe.itemSize,pe=e.get(fe);if(pe===void 0)continue;const be=pe.buffer,Le=pe.type,Xe=pe.bytesPerElement,se=Le===s.INT||Le===s.UNSIGNED_INT||fe.gpuType===zh;if(fe.isInterleavedBufferAttribute){const ve=fe.data,Ae=ve.stride,et=fe.offset;if(ve.isInstancedInterleavedBuffer){for(let He=0;He<ee.locationSize;He++)S(ee.location+He,ve.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let He=0;He<ee.locationSize;He++)y(ee.location+He);s.bindBuffer(s.ARRAY_BUFFER,be);for(let He=0;He<ee.locationSize;He++)F(ee.location+He,j/ee.locationSize,Le,w,Ae*Xe,(et+j/ee.locationSize*He)*Xe,se)}else{if(fe.isInstancedBufferAttribute){for(let ve=0;ve<ee.locationSize;ve++)S(ee.location+ve,fe.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ve=0;ve<ee.locationSize;ve++)y(ee.location+ve);s.bindBuffer(s.ARRAY_BUFFER,be);for(let ve=0;ve<ee.locationSize;ve++)F(ee.location+ve,j/ee.locationSize,Le,w,j*Xe,j/ee.locationSize*ve*Xe,se)}}else if(z!==void 0){const w=z[te];if(w!==void 0)switch(w.length){case 2:s.vertexAttrib2fv(ee.location,w);break;case 3:s.vertexAttrib3fv(ee.location,w);break;case 4:s.vertexAttrib4fv(ee.location,w);break;default:s.vertexAttrib1fv(ee.location,w)}}}}D()}function N(){O();for(const W in r){const K=r[W];for(const ue in K){const Y=K[ue];for(const J in Y){const B=Y[J];for(const z in B)x(B[z].object),delete B[z];delete Y[J]}}delete r[W]}}function U(W){if(r[W.id]===void 0)return;const K=r[W.id];for(const ue in K){const Y=K[ue];for(const J in Y){const B=Y[J];for(const z in B)x(B[z].object),delete B[z];delete Y[J]}}delete r[W.id]}function I(W){for(const K in r){const ue=r[K];for(const Y in ue){const J=ue[Y];if(J[W.id]===void 0)continue;const B=J[W.id];for(const z in B)x(B[z].object),delete B[z];delete J[W.id]}}}function b(W){for(const K in r){const ue=r[K],Y=W.isInstancedMesh===!0?W.id:0,J=ue[Y];if(J!==void 0){for(const B in J){const z=J[B];for(const te in z)x(z[te].object),delete z[te];delete J[B]}delete ue[Y],Object.keys(ue).length===0&&delete r[K]}}}function O(){G(),d=!0,c!==l&&(c=l,h(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:O,resetDefaultState:G,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfObject:b,releaseStatesOfProgram:I,initAttributes:L,enableAttribute:y,disableUnusedAttributes:D}}function Kb(s,e,i){let r;function l(m){r=m}function c(m,h){s.drawArrays(r,m,h),i.update(h,r,1)}function d(m,h,x){x!==0&&(s.drawArraysInstanced(r,m,h,x),i.update(h,r,x))}function p(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,h,0,x);let g=0;for(let E=0;E<x;E++)g+=h[E];i.update(g,r,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p}function Qb(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(I){return!(I!==Pi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(I){const b=I===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ai&&I!==Yi&&!b&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const x=m(h);x!==h&&(nt("WebGLRenderer:",h,"not supported, using",x,"instead."),h=x);const v=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),F=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),U=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:E,maxVertexTextures:A,maxTextureSize:L,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:D,maxVaryings:F,maxFragmentUniforms:C,maxSamples:N,samples:U}}function jb(s){const e=this;let i=null,r=0,l=!1,c=!1;const d=new rr,p=new rt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const E=v.length!==0||g||r!==0||l;return l=g,r=v.length,E},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,g){i=x(v,g,0)},this.setState=function(v,g,E){const A=v.clippingPlanes,L=v.clipIntersection,y=v.clipShadows,S=s.get(v);if(!l||A===null||A.length===0||c&&!y)c?x(null):h();else{const D=c?0:r,F=D*4;let C=S.clippingState||null;m.value=C,C=x(A,g,F,E);for(let N=0;N!==F;++N)C[N]=i[N];S.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=D}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(v,g,E,A){const L=v!==null?v.length:0;let y=null;if(L!==0){if(y=m.value,A!==!0||y===null){const S=E+L*4,D=g.matrixWorldInverse;p.getNormalMatrix(D),(y===null||y.length<S)&&(y=new Float32Array(S));for(let F=0,C=E;F!==L;++F,C+=4)d.copy(v[F]).applyMatrix4(D,p),d.normal.toArray(y,C),y[C+3]=d.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,y}}const Ds=4,Jb=6,$b=20,eT=256,zo=new Ev,v_=new bt;let zd=null,Fd=0,Hd=0,Gd=!1;const tT=new ae,Dr=new ae;class x_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,c={}){const{size:d=256,position:p=tT}=c;zd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zd,Fd,Hd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Cs(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Or||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:In,minFilter:In,generateMipmaps:!1,type:ji,format:Pi,colorSpace:qc,depthBuffer:!1},l=S_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S_(e,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=nT(c)),this._blurMaterial=aT(c,e,i),this._ggxMaterial=iT(c,e,i)}return l}_compileMaterial(e){const i=new Aa(new $n,e);this._renderer.compile(i,zo)}_sceneToCubeUV(e,i,r,l,c){const m=new Ti(90,1,i,r),h=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,E=v.toneMapping;v.getClearColor(v_),v.toneMapping=Ki,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Aa(new jo,new gv({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));const L=this._backgroundBox,y=L.material;let S=!1;const D=e.background;D?D.isColor&&(y.color.copy(D),e.background=null,S=!0):(y.color.copy(v_),S=!0);for(let F=0;F<6;F++){const C=F%3;C===0?(m.up.set(0,h[F],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+x[F],c.y,c.z)):C===1?(m.up.set(0,0,h[F]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+x[F],c.z)):(m.up.set(0,h[F],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+x[F]));const N=this._cubeSize;Cs(l,C*N,F>2?N:0,N,N),v.setRenderTarget(l),S&&v.render(L,m),v.render(e,m)}v.toneMapping=E,v.autoClear=g,e.background=D}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Or||e.mapping===Ls;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Cs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,zo)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,c=this._pingPongRenderTarget,d=this._ggxMaterial,p=this._lodMeshes[r];p.material=d;const m=d.uniforms,h=r/(this._lodMeshes.length-1),x=i/(this._lodMeshes.length-1),v=Math.sqrt(h*h-x*x),g=h*1.25,E=v*g,{_lodMax:A}=this,L=this._sizeLods[r],y=3*L*(r>A-Ds?r-A+Ds:0),S=4*(this._cubeSize-L);m.envMap.value=e.texture,m.roughness.value=E,m.mipInt.value=A-i,Cs(c,y,S,3*L,2*L),l.setRenderTarget(c),l.render(p,zo),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=A-r,Cs(e,y,S,3*L,2*L),l.setRenderTarget(e),l.render(p,zo)}_blur(e,i,r,l){const c=this._pingPongRenderTarget,d=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(e,c,i,r,d),this._blurPass(c,e,r,r,d)}_blurPass(e,i,r,l,c){const d=this._renderer,p=this._blurMaterial,m=this._lodMeshes[l];m.material=p;const h=p.uniforms;h.envMap.value=e.texture,h.sigma.value=c,h.mipInt.value=this._lodMax-r;const x=this._sizeLods[l],v=3*x*(l>this._lodMax-Ds?l-this._lodMax+Ds:0),g=4*(this._cubeSize-x);Cs(i,v,g,3*x,2*x),d.setRenderTarget(i),d.render(m,zo)}}function nT(s){const e=[],i=[];let r=s;const l=s-Ds+1+Jb;for(let c=0;c<l;c++){const d=Math.pow(2,r);e.push(d);const p=1/(d-2),m=-p,h=1+p,x=[m,m,h,m,h,h,m,m,h,h,m,h],v=6,g=6,E=3,A=new Float32Array(E*g*v),L=new Float32Array(E*g*v);for(let S=0;S<v;S++){const D=S%3*2/3-1,F=S>2?0:-1,C=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];A.set(C,E*g*S);for(let N=0;N<g;N++){const U=x[N*2]*2-1,I=x[N*2+1]*2-1;S===0?Dr.set(1,I,U):S===1?Dr.set(-U,1,-I):S===2?Dr.set(-U,I,1):S===3?Dr.set(-1,I,-U):S===4?Dr.set(-U,-1,I):Dr.set(U,I,-1),Dr.toArray(L,(S*g+N)*E)}}const y=new $n;y.setAttribute("position",new fi(A,E)),y.setAttribute("outputDirection",new fi(L,E)),i.push(new Aa(y,null)),r>Ds&&r--}return{lodMeshes:i,sizeLods:e}}function S_(s,e,i){const r=new Ii(s,e,i);return r.texture.mapping=jc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cs(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function iT(s,e,i){return new Bi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:eT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:eu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function aT(s,e,i){return new Bi({name:"SphericalGaussianBlur",defines:{SAMPLES:$b,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:eu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function M_(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function y_(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function eu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Av extends Ii{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new xv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new jo(5,5,5),c=new Bi({name:"CubemapFromEquirect",uniforms:Os(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:Ea});c.uniforms.tEquirect.value=i;const d=new Aa(l,c),p=i.minFilter;return i.minFilter===Ur&&(i.minFilter=In),new oy(1,10,this).update(e,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(c)}}function rT(s){let e=new WeakMap,i=new WeakMap,r=null;function l(g,E=!1){return g==null?null:E?d(g):c(g)}function c(g){if(g&&g.isTexture){const E=g.mapping;if(E===dd||E===hd)if(e.has(g)){const A=e.get(g).texture;return p(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const L=new Av(A.height);return L.fromEquirectangularTexture(s,g),e.set(g,L),g.addEventListener("dispose",h),p(L.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture){const E=g.mapping,A=E===dd||E===hd,L=E===Or||E===Ls;if(A||L){let y=i.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new x_(s)),y=A?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const D=g.image;return A&&D&&D.height>0||L&&D&&m(D)?(r===null&&(r=new x_(s)),y=A?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",x),y.texture):null}}}return g}function p(g,E){return E===dd?g.mapping=Or:E===hd&&(g.mapping=Ls),g}function m(g){let E=0;const A=6;for(let L=0;L<A;L++)g[L]!==void 0&&E++;return E===A}function h(g){const E=g.target;E.removeEventListener("dispose",h);const A=e.get(E);A!==void 0&&(e.delete(E),A.dispose())}function x(g){const E=g.target;E.removeEventListener("dispose",x);const A=i.get(E);A!==void 0&&(i.delete(E),A.dispose())}function v(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function sT(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Us("WebGLRenderer: "+r+" extension not supported."),l}}}function oT(s,e,i,r){const l={},c=new WeakMap;function d(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const A in g.attributes)e.remove(g.attributes[A]);g.removeEventListener("dispose",d),delete l[g.id];const E=c.get(g);E&&(e.remove(E),c.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(v,g){return l[g.id]===!0||(g.addEventListener("dispose",d),l[g.id]=!0,i.memory.geometries++),g}function m(v){const g=v.attributes;for(const E in g)e.update(g[E],s.ARRAY_BUFFER)}function h(v){const g=[],E=v.index,A=v.attributes.position;let L=0;if(A===void 0)return;if(E!==null){const D=E.array;L=E.version;for(let F=0,C=D.length;F<C;F+=3){const N=D[F+0],U=D[F+1],I=D[F+2];g.push(N,U,U,I,I,N)}}else{const D=A.array;L=A.version;for(let F=0,C=D.length/3-1;F<C;F+=3){const N=F+0,U=F+1,I=F+2;g.push(N,U,U,I,I,N)}}const y=new(A.count>=65535?pv:hv)(g,1);y.version=L;const S=c.get(v);S&&e.remove(S),c.set(v,y)}function x(v){const g=c.get(v);if(g){const E=v.index;E!==null&&g.version<E.version&&h(v)}else h(v);return c.get(v)}return{get:p,update:m,getWireframeAttribute:x}}function lT(s,e,i){let r;function l(v){r=v}let c,d;function p(v){c=v.type,d=v.bytesPerElement}function m(v,g){s.drawElements(r,g,c,v*d),i.update(g,r,1)}function h(v,g,E){E!==0&&(s.drawElementsInstanced(r,g,c,v*d,E),i.update(g,r,E))}function x(v,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,v,0,E);let L=0;for(let y=0;y<E;y++)L+=g[y];i.update(L,r,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=x}function cT(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,p){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=p*(c/3);break;case s.LINES:i.lines+=p*(c/2);break;case s.LINE_STRIP:i.lines+=p*(c-1);break;case s.LINE_LOOP:i.lines+=p*c;break;case s.POINTS:i.points+=p*c;break;default:wt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function uT(s,e,i){const r=new WeakMap,l=new rn;function c(d,p,m){const h=d.morphTargetInfluences,x=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,v=x!==void 0?x.length:0;let g=r.get(p);if(g===void 0||g.count!==v){let G=function(){b.dispose(),r.delete(p),p.removeEventListener("dispose",G)};var E=G;g!==void 0&&g.texture.dispose();const A=p.morphAttributes.position!==void 0,L=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],D=p.morphAttributes.normal||[],F=p.morphAttributes.color||[];let C=0;A===!0&&(C=1),L===!0&&(C=2),y===!0&&(C=3);let N=p.attributes.position.count*C,U=1;N>e.maxTextureSize&&(U=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const I=new Float32Array(N*U*4*v),b=new uv(I,N,U,v);b.type=Yi,b.needsUpdate=!0;const O=C*4;for(let W=0;W<v;W++){const K=S[W],ue=D[W],Y=F[W],J=N*U*4*W;for(let B=0;B<K.count;B++){const z=B*O;A===!0&&(l.fromBufferAttribute(K,B),I[J+z+0]=l.x,I[J+z+1]=l.y,I[J+z+2]=l.z,I[J+z+3]=0),L===!0&&(l.fromBufferAttribute(ue,B),I[J+z+4]=l.x,I[J+z+5]=l.y,I[J+z+6]=l.z,I[J+z+7]=0),y===!0&&(l.fromBufferAttribute(Y,B),I[J+z+8]=l.x,I[J+z+9]=l.y,I[J+z+10]=l.z,I[J+z+11]=Y.itemSize===4?l.w:1)}}g={count:v,texture:b,size:new St(N,U)},r.set(p,g),p.addEventListener("dispose",G)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let A=0;for(let y=0;y<h.length;y++)A+=h[y];const L=p.morphTargetsRelative?1:1-A;m.getUniforms().setValue(s,"morphTargetBaseInfluence",L),m.getUniforms().setValue(s,"morphTargetInfluences",h)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function fT(s,e,i,r,l){let c=new WeakMap;function d(h){const x=l.render.frame,v=h.geometry,g=e.get(h,v);if(c.get(g)!==x&&(e.update(g),c.set(g,x)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==x&&(i.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,s.ARRAY_BUFFER),c.set(h,x))),h.isSkinnedMesh){const E=h.skeleton;c.get(E)!==x&&(E.update(),c.set(E,x))}return g}function p(){c=new WeakMap}function m(h){const x=h.target;x.removeEventListener("dispose",m),r.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:p}}const dT={[Z_]:"LINEAR_TONE_MAPPING",[K_]:"REINHARD_TONE_MAPPING",[Q_]:"CINEON_TONE_MAPPING",[j_]:"ACES_FILMIC_TONE_MAPPING",[$_]:"AGX_TONE_MAPPING",[ev]:"NEUTRAL_TONE_MAPPING",[J_]:"CUSTOM_TONE_MAPPING"};function hT(s,e,i,r,l,c){const d=new Ii(e,i,{type:s,depthBuffer:l,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,m=null;const h=new $n;h.setAttribute("position",new di([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new di([0,2,0,0,2,0],2));const x=new ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Aa(h,x),g=new Ev(-1,1,1,-1,0,1);let E=null,A=null,L=!1,y,S=null,D=[],F=!1;this.setSize=function(C,N){d.setSize(C,N),p!==null&&p.setSize(C,N),m!==null&&m.setSize(C,N);for(let U=0;U<D.length;U++){const I=D[U];I.setSize&&I.setSize(C,N)}},this.setEffects=function(C){D=C,F=D.length>0&&D[0].isRenderPass===!0;const N=d.width,U=d.height;D.length>0&&p===null&&(p=new Ii(N,U,{type:ji,depthBuffer:!1,stencilBuffer:!1}),m=new Ii(N,U,{type:ji,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<D.length;I++){const b=D[I];b.setSize&&b.setSize(N,U)}},this.begin=function(C,N){if(L||C.toneMapping===Ki&&D.length===0)return!1;if(S=N,N!==null){const U=N.width,I=N.height;(d.width!==U||d.height!==I)&&this.setSize(U,I)}return F===!1&&C.setRenderTarget(d),y=C.toneMapping,C.toneMapping=Ki,!0},this.hasRenderPass=function(){return F},this.end=function(C,N){C.toneMapping=y,L=!0;let U=d,I=p;for(let b=0;b<D.length;b++){const O=D[b];O.enabled!==!1&&(O.render(C,I,U,N),O.needsSwap!==!1&&(U=I,I=I===p?m:p))}if(E!==C.outputColorSpace||A!==C.toneMapping){E=C.outputColorSpace,A=C.toneMapping,x.defines={},yt.getTransfer(E)===Bt&&(x.defines.SRGB_TRANSFER="");const b=dT[A];b&&(x.defines[b]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=U.texture,C.setRenderTarget(S),C.render(v,g),S=null,L=!1},this.isCompositing=function(){return L},this.dispose=function(){d.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),h.dispose(),x.dispose()}}const Rv=new Gn,Lh=new Yo(1,1),Cv=new uv,wv=new OM,Dv=new xv,E_=[],b_=[],T_=new Float32Array(16),A_=new Float32Array(9),R_=new Float32Array(4);function Bs(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=E_[l];if(c===void 0&&(c=new Float32Array(l),E_[l]=c),e!==0){r.toArray(c,0);for(let d=1,p=0;d!==e;++d)p+=i,s[d].toArray(c,p)}return c}function Sn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function Mn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function tu(s,e){let i=b_[e];i===void 0&&(i=new Int32Array(e),b_[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function pT(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function mT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2fv(this.addr,e),Mn(i,e)}}function gT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;s.uniform3fv(this.addr,e),Mn(i,e)}}function _T(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4fv(this.addr,e),Mn(i,e)}}function vT(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,r))return;R_.set(r),s.uniformMatrix2fv(this.addr,!1,R_),Mn(i,r)}}function xT(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,r))return;A_.set(r),s.uniformMatrix3fv(this.addr,!1,A_),Mn(i,r)}}function ST(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,r))return;T_.set(r),s.uniformMatrix4fv(this.addr,!1,T_),Mn(i,r)}}function MT(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function yT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2iv(this.addr,e),Mn(i,e)}}function ET(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3iv(this.addr,e),Mn(i,e)}}function bT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4iv(this.addr,e),Mn(i,e)}}function TT(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function AT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2uiv(this.addr,e),Mn(i,e)}}function RT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3uiv(this.addr,e),Mn(i,e)}}function CT(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4uiv(this.addr,e),Mn(i,e)}}function wT(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(Lh.compareFunction=i.isReversedDepthBuffer()?Wh:Xh,c=Lh):c=Rv,i.setTexture2D(e||c,l)}function DT(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||wv,l)}function UT(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Dv,l)}function NT(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Cv,l)}function LT(s){switch(s){case 5126:return pT;case 35664:return mT;case 35665:return gT;case 35666:return _T;case 35674:return vT;case 35675:return xT;case 35676:return ST;case 5124:case 35670:return MT;case 35667:case 35671:return yT;case 35668:case 35672:return ET;case 35669:case 35673:return bT;case 5125:return TT;case 36294:return AT;case 36295:return RT;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return wT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return NT}}function OT(s,e){s.uniform1fv(this.addr,e)}function PT(s,e){const i=Bs(e,this.size,2);s.uniform2fv(this.addr,i)}function IT(s,e){const i=Bs(e,this.size,3);s.uniform3fv(this.addr,i)}function BT(s,e){const i=Bs(e,this.size,4);s.uniform4fv(this.addr,i)}function zT(s,e){const i=Bs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function FT(s,e){const i=Bs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function HT(s,e){const i=Bs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function GT(s,e){s.uniform1iv(this.addr,e)}function VT(s,e){s.uniform2iv(this.addr,e)}function kT(s,e){s.uniform3iv(this.addr,e)}function XT(s,e){s.uniform4iv(this.addr,e)}function WT(s,e){s.uniform1uiv(this.addr,e)}function qT(s,e){s.uniform2uiv(this.addr,e)}function YT(s,e){s.uniform3uiv(this.addr,e)}function ZT(s,e){s.uniform4uiv(this.addr,e)}function KT(s,e,i){const r=this.cache,l=e.length,c=tu(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),Mn(r,c));let d;this.type===s.SAMPLER_2D_SHADOW?d=Lh:d=Rv;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||d,c[p])}function QT(s,e,i){const r=this.cache,l=e.length,c=tu(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),Mn(r,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||wv,c[d])}function jT(s,e,i){const r=this.cache,l=e.length,c=tu(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),Mn(r,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Dv,c[d])}function JT(s,e,i){const r=this.cache,l=e.length,c=tu(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),Mn(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Cv,c[d])}function $T(s){switch(s){case 5126:return OT;case 35664:return PT;case 35665:return IT;case 35666:return BT;case 35674:return zT;case 35675:return FT;case 35676:return HT;case 5124:case 35670:return GT;case 35667:case 35671:return VT;case 35668:case 35672:return kT;case 35669:case 35673:return XT;case 5125:return WT;case 36294:return qT;case 36295:return YT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return KT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return JT}}class eA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=LT(i.type)}}class tA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=$T(i.type)}}class nA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const p=l[c];p.setValue(e,i[p.id],r)}}}const Vd=/(\w+)(\])?(\[|\.)?/g;function C_(s,e){s.seq.push(e),s.map[e.id]=e}function iA(s,e,i){const r=s.name,l=r.length;for(Vd.lastIndex=0;;){const c=Vd.exec(r),d=Vd.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&d+2===l){C_(i,h===void 0?new eA(p,s,e):new tA(p,s,e));break}else{let v=i.map[p];v===void 0&&(v=new nA(p),C_(i,v)),i=v}}}class kc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const p=e.getActiveUniform(i,d),m=e.getUniformLocation(i,p.name);iA(p,m,this)}const l=[],c=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,d=i.length;c!==d;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function w_(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const aA=37297;let rA=0;function sA(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const p=d+1;r.push(`${p===e?">":" "} ${p}: ${i[d]}`)}return r.join(`
`)}const D_=new rt;function oA(s){yt._getMatrix(D_,yt.workingColorSpace,s);const e=`mat3( ${D_.elements.map(i=>i.toFixed(4))} )`;switch(yt.getTransfer(s)){case Yc:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function U_(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+sA(s.getShaderSource(e),p)}else return c}function lA(s,e){const i=oA(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const cA={[Z_]:"Linear",[K_]:"Reinhard",[Q_]:"Cineon",[j_]:"ACESFilmic",[$_]:"AgX",[ev]:"Neutral",[J_]:"Custom"};function uA(s,e){const i=cA[e];return i===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Pc=new ae;function fA(){yt.getLuminanceCoefficients(Pc);const s=Pc.x.toFixed(4),e=Pc.y.toFixed(4),i=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dA(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function hA(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function pA(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),d=c.name;let p=1;c.type===s.FLOAT_MAT2&&(p=2),c.type===s.FLOAT_MAT3&&(p=3),c.type===s.FLOAT_MAT4&&(p=4),i[d]={type:c.type,location:s.getAttribLocation(e,d),locationSize:p}}return i}function Vo(s){return s!==""}function N_(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function L_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(s){return s.replace(mA,_A)}const gA=new Map;function _A(s,e){let i=dt[e];if(i===void 0){const r=gA.get(e);if(r!==void 0)i=dt[r],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Oh(i)}const vA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O_(s){return s.replace(vA,xA)}function xA(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function P_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const SA={[Bc]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function MA(s){return SA[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yA={[Or]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE",[jc]:"ENVMAP_TYPE_CUBE_UV"};function EA(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":yA[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const bA={[Ls]:"ENVMAP_MODE_REFRACTION"};function TA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const AA={[Y_]:"ENVMAP_BLENDING_MULTIPLY",[fM]:"ENVMAP_BLENDING_MIX",[dM]:"ENVMAP_BLENDING_ADD"};function RA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":AA[s.combine]||"ENVMAP_BLENDING_NONE"}function CA(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function wA(s,e,i,r){const l=s.getContext(),c=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=MA(i),h=EA(i),x=TA(i),v=RA(i),g=CA(i),E=dA(i),A=hA(c),L=l.createProgram();let y,S,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Vo).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Vo).join(`
`),S.length>0&&(S+=`
`)):(y=[P_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),S=[P_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ki?"#define TONE_MAPPING":"",i.toneMapping!==Ki?dt.tonemapping_pars_fragment:"",i.toneMapping!==Ki?uA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,lA("linearToOutputTexel",i.outputColorSpace),fA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Vo).join(`
`)),d=Oh(d),d=N_(d,i),d=L_(d,i),p=Oh(p),p=N_(p,i),p=L_(p,i),d=O_(d),p=O_(p),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===Y0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Y0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const F=D+y+d,C=D+S+p,N=w_(l,l.VERTEX_SHADER,F),U=w_(l,l.FRAGMENT_SHADER,C);l.attachShader(L,N),l.attachShader(L,U),i.index0AttributeName!==void 0?l.bindAttribLocation(L,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(L,0,"position"),l.linkProgram(L);function I(W){if(s.debug.checkShaderErrors){const K=l.getProgramInfoLog(L)||"",ue=l.getShaderInfoLog(N)||"",Y=l.getShaderInfoLog(U)||"",J=K.trim(),B=ue.trim(),z=Y.trim();let te=!0,ee=!0;if(l.getProgramParameter(L,l.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,L,N,U);else{const fe=U_(l,N,"vertex"),w=U_(l,U,"fragment");wt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(L,l.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+J+`
`+fe+`
`+w)}else J!==""?nt("WebGLProgram: Program Info Log:",J):(B===""||z==="")&&(ee=!1);ee&&(W.diagnostics={runnable:te,programLog:J,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:S}})}l.deleteShader(N),l.deleteShader(U),b=new kc(l,L),O=pA(l,L)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let O;this.getAttributes=function(){return O===void 0&&I(this),O};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(L,aA)),G},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(L),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=rA++,this.cacheKey=e,this.usedTimes=1,this.program=L,this.vertexShader=N,this.fragmentShader=U,this}let DA=0;class UA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new NA(e),i.set(e,r)),r}}class NA{constructor(e){this.id=DA++,this.code=e,this.usedTimes=0}}function LA(s){return s===Pr||s===Xc||s===Wc}function OA(s,e,i,r,l,c){const d=new fv,p=new UA,m=new Set,h=[],x=new Map,v=r.logarithmicDepthBuffer;let g=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(b){return m.add(b),b===0?"uv":`uv${b}`}function L(b,O,G,W,K,ue){const Y=W.fog,J=K.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,te=e.get(b.envMap||B,z),ee=te&&te.mapping===jc?te.image.height:null,fe=E[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&nt("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const w=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,j=w!==void 0?w.length:0;let pe=0;J.morphAttributes.position!==void 0&&(pe=1),J.morphAttributes.normal!==void 0&&(pe=2),J.morphAttributes.color!==void 0&&(pe=3);let be,Le,Xe,se;if(fe){const zt=qi[fe];be=zt.vertexShader,Le=zt.fragmentShader}else{be=b.vertexShader,Le=b.fragmentShader;const zt=p.getVertexShaderStage(b),Tt=p.getFragmentShaderStage(b);p.update(b,zt,Tt),Xe=zt.id,se=Tt.id}const ve=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),et=K.isInstancedMesh===!0,He=K.isBatchedMesh===!0,ot=!!b.map,Jt=!!b.matcap,it=!!te,_t=!!b.aoMap,Lt=!!b.lightMap,pt=!!b.bumpMap&&b.wireframe===!1,kt=!!b.normalMap,$t=!!b.displacementMap,yn=!!b.emissiveMap,Xt=!!b.metalnessMap,en=!!b.roughnessMap,q=b.anisotropy>0,Ot=b.clearcoat>0,Dt=b.dispersion>0,P=b.retroreflectivity>0,M=b.iridescence>0,Q=b.sheen>0,le=b.transmission>0,me=q&&!!b.anisotropyMap,Te=Ot&&!!b.clearcoatMap,De=Ot&&!!b.clearcoatNormalMap,ge=Ot&&!!b.clearcoatRoughnessMap,_e=M&&!!b.iridescenceMap,Re=M&&!!b.iridescenceThicknessMap,Ge=Q&&!!b.sheenColorMap,Oe=Q&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,Qe=!!b.specularColorMap,je=!!b.specularIntensityMap,tt=le&&!!b.transmissionMap,X=le&&!!b.thicknessMap,Ce=!!b.gradientMap,Se=!!b.alphaMap,we=b.alphaTest>0,Be=!!b.alphaHash,Ee=!!b.extensions;let Ke=Ki;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Ke=s.toneMapping);const We={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:be,fragmentShader:Le,defines:b.defines,customVertexShaderID:Xe,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:He,batchingColor:He&&K._colorsTexture!==null,instancing:et,instancingColor:et&&K.instanceColor!==null,instancingMorph:et&&K.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:Jt,envMap:it,envMapMode:it&&te.mapping,envMapCubeUVHeight:ee,aoMap:_t,lightMap:Lt,bumpMap:pt,normalMap:kt,displacementMap:$t,emissiveMap:yn,normalMapObjectSpace:kt&&b.normalMapType===mM,normalMapTangentSpace:kt&&b.normalMapType===q0,packedNormalMap:kt&&b.normalMapType===q0&&LA(b.normalMap.format),metalnessMap:Xt,roughnessMap:en,anisotropy:q,anisotropyMap:me,clearcoat:Ot,clearcoatMap:Te,clearcoatNormalMap:De,clearcoatRoughnessMap:ge,dispersion:Dt,retroreflection:P,iridescence:M,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:Q,sheenColorMap:Ge,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:Qe,specularIntensityMap:je,transmission:le,transmissionMap:tt,thicknessMap:X,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===ko&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:Be,combine:b.combine,mapUv:ot&&A(b.map.channel),aoMapUv:_t&&A(b.aoMap.channel),lightMapUv:Lt&&A(b.lightMap.channel),bumpMapUv:pt&&A(b.bumpMap.channel),normalMapUv:kt&&A(b.normalMap.channel),displacementMapUv:$t&&A(b.displacementMap.channel),emissiveMapUv:yn&&A(b.emissiveMap.channel),metalnessMapUv:Xt&&A(b.metalnessMap.channel),roughnessMapUv:en&&A(b.roughnessMap.channel),anisotropyMapUv:me&&A(b.anisotropyMap.channel),clearcoatMapUv:Te&&A(b.clearcoatMap.channel),clearcoatNormalMapUv:De&&A(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&A(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&A(b.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&A(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&A(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&A(b.sheenRoughnessMap.channel),specularMapUv:Ue&&A(b.specularMap.channel),specularColorMapUv:Qe&&A(b.specularColorMap.channel),specularIntensityMapUv:je&&A(b.specularIntensityMap.channel),transmissionMapUv:tt&&A(b.transmissionMap.channel),thicknessMapUv:X&&A(b.thicknessMap.channel),alphaMapUv:Se&&A(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(kt||q),vertexNormals:!!J.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!J.attributes.uv&&(ot||Se),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||J.attributes.normal===void 0&&kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ae,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:pe,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:ue.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:yn&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ma,flipSided:b.side===jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ee&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&b.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function y(b){const O=[];if(b.shaderID?O.push(b.shaderID):(O.push(b.customVertexShaderID),O.push(b.customFragmentShaderID)),b.defines!==void 0)for(const G in b.defines)O.push(G),O.push(b.defines[G]);return b.isRawShaderMaterial===!1&&(S(O,b),D(O,b),O.push(s.outputColorSpace)),O.push(b.customProgramCacheKey),O.join()}function S(b,O){b.push(O.precision),b.push(O.outputColorSpace),b.push(O.envMapMode),b.push(O.envMapCubeUVHeight),b.push(O.mapUv),b.push(O.alphaMapUv),b.push(O.lightMapUv),b.push(O.aoMapUv),b.push(O.bumpMapUv),b.push(O.normalMapUv),b.push(O.displacementMapUv),b.push(O.emissiveMapUv),b.push(O.metalnessMapUv),b.push(O.roughnessMapUv),b.push(O.anisotropyMapUv),b.push(O.clearcoatMapUv),b.push(O.clearcoatNormalMapUv),b.push(O.clearcoatRoughnessMapUv),b.push(O.iridescenceMapUv),b.push(O.iridescenceThicknessMapUv),b.push(O.sheenColorMapUv),b.push(O.sheenRoughnessMapUv),b.push(O.specularMapUv),b.push(O.specularColorMapUv),b.push(O.specularIntensityMapUv),b.push(O.transmissionMapUv),b.push(O.thicknessMapUv),b.push(O.combine),b.push(O.fogExp2),b.push(O.sizeAttenuation),b.push(O.morphTargetsCount),b.push(O.morphAttributeCount),b.push(O.numSunLights),b.push(O.numDirLights),b.push(O.numPointLights),b.push(O.numSpotLights),b.push(O.numSpotLightMaps),b.push(O.numHemiLights),b.push(O.numRectAreaLights),b.push(O.numSunLightShadows),b.push(O.numDirLightShadows),b.push(O.numPointLightShadows),b.push(O.numSpotLightShadows),b.push(O.numSpotLightShadowsWithMaps),b.push(O.numLightProbes),b.push(O.shadowMapType),b.push(O.toneMapping),b.push(O.numClippingPlanes),b.push(O.numClipIntersection),b.push(O.depthPacking)}function D(b,O){d.disableAll(),O.instancing&&d.enable(0),O.instancingColor&&d.enable(1),O.instancingMorph&&d.enable(2),O.matcap&&d.enable(3),O.envMap&&d.enable(4),O.normalMapObjectSpace&&d.enable(5),O.normalMapTangentSpace&&d.enable(6),O.clearcoat&&d.enable(7),O.iridescence&&d.enable(8),O.alphaTest&&d.enable(9),O.vertexColors&&d.enable(10),O.vertexAlphas&&d.enable(11),O.vertexUv1s&&d.enable(12),O.vertexUv2s&&d.enable(13),O.vertexUv3s&&d.enable(14),O.vertexTangents&&d.enable(15),O.anisotropy&&d.enable(16),O.alphaHash&&d.enable(17),O.batching&&d.enable(18),O.dispersion&&d.enable(19),O.retroreflection&&d.enable(24),O.batchingColor&&d.enable(20),O.gradientMap&&d.enable(21),O.packedNormalMap&&d.enable(22),O.vertexNormals&&d.enable(23),b.push(d.mask),d.disableAll(),O.fog&&d.enable(0),O.useFog&&d.enable(1),O.flatShading&&d.enable(2),O.logarithmicDepthBuffer&&d.enable(3),O.reversedDepthBuffer&&d.enable(4),O.skinning&&d.enable(5),O.morphTargets&&d.enable(6),O.morphNormals&&d.enable(7),O.morphColors&&d.enable(8),O.premultipliedAlpha&&d.enable(9),O.shadowMapEnabled&&d.enable(10),O.doubleSided&&d.enable(11),O.flipSided&&d.enable(12),O.useDepthPacking&&d.enable(13),O.dithering&&d.enable(14),O.transmission&&d.enable(15),O.sheen&&d.enable(16),O.opaque&&d.enable(17),O.pointsUvs&&d.enable(18),O.decodeVideoTexture&&d.enable(19),O.decodeVideoTextureEmissive&&d.enable(20),O.alphaToCoverage&&d.enable(21),O.numLightProbeGrids>0&&d.enable(22),O.hasPositionAttribute&&d.enable(23),b.push(d.mask)}function F(b){const O=E[b.type];let G;if(O){const W=qi[O];G=ty.clone(W.uniforms)}else G=b.uniforms;return G}function C(b,O){let G=x.get(O);return G!==void 0?++G.usedTimes:(G=new wA(s,O,b,l),h.push(G),x.set(O,G)),G}function N(b){if(--b.usedTimes===0){const O=h.indexOf(b);h[O]=h[h.length-1],h.pop(),x.delete(b.cacheKey),b.destroy()}}function U(b){p.remove(b)}function I(){p.dispose()}return{getParameters:L,getProgramCacheKey:y,getUniforms:F,acquireProgram:C,releaseProgram:N,releaseShaderCache:U,programs:h,dispose:I}}function PA(){let s=new WeakMap;function e(d){return s.has(d)}function i(d){let p=s.get(d);return p===void 0&&(p={},s.set(d,p)),p}function r(d){s.delete(d)}function l(d,p,m){s.get(d)[p]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function IA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function I_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function B_(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function d(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function p(g,E,A,L,y,S){let D=s[e];return D===void 0?(D={id:g.id,object:g,geometry:E,material:A,materialVariant:d(g),groupOrder:L,renderOrder:g.renderOrder,z:y,group:S},s[e]=D):(D.id=g.id,D.object=g,D.geometry=E,D.material=A,D.materialVariant=d(g),D.groupOrder=L,D.renderOrder=g.renderOrder,D.z=y,D.group=S),e++,D}function m(g,E,A,L,y,S,D){D.reversedDepth===!0&&(y=-y);const F=p(g,E,A,L,y,S);A.transmission>0?r.push(F):A.transparent===!0?l.push(F):i.push(F)}function h(g,E,A,L,y,S){const D=p(g,E,A,L,y,S);A.transmission>0?r.unshift(D):A.transparent===!0?l.unshift(D):i.unshift(D)}function x(g,E){i.length>1&&i.sort(g||IA),r.length>1&&r.sort(E||I_),l.length>1&&l.sort(E||I_)}function v(){for(let g=e,E=s.length;g<E;g++){const A=s[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:h,finish:v,sort:x}}function BA(){let s=new WeakMap;function e(r,l){const c=s.get(r);let d;return c===void 0?(d=new B_,s.set(r,[d])):l>=c.length?(d=new B_,c.push(d)):d=c[l],d}function i(){s=new WeakMap}return{get:e,dispose:i}}function zA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ae,color:new bt};break;case"SpotLight":i={position:new ae,direction:new ae,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ae,color:new bt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ae,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":i={color:new bt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=i,i}}}function FA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let HA=0;function GA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VA(s){const e=new zA,i=FA(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new ae);const l=new ae,c=new ln,d=new ln;function p(h){let x=0,v=0,g=0;for(let K=0;K<9;K++)r.probe[K].set(0,0,0);let E=0,A=0,L=0,y=0,S=0,D=0,F=0,C=0,N=0,U=0,I=0,b=0,O=0,G=0;h.sort(GA);for(let K=0,ue=h.length;K<ue;K++){const Y=h[K],J=Y.color,B=Y.intensity,z=Y.distance;let te=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===Pr?te=Y.shadow.map.texture:te=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)x+=J.r*B,v+=J.g*B,g+=J.b*B;else if(Y.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(Y.sh.coefficients[ee],B);G++}else if(Y.isSunLight){const ee=e.get(Y);if(ee.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const fe=Y.shadow,w=i.get(Y);w.shadowIntensity=fe.intensity,w.shadowBias=fe.bias,w.shadowNormalBias=fe.normalBias,w.shadowRadius=fe.radius,w.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),r.sunShadow[A]=w,r.sunShadowMap[A]=te;const j=fe.getViewportCount();for(let pe=0;pe<j;pe++)r.sunShadowMatrix[L+pe]=fe.getMatrix(pe),r.sunShadowCascade[L+pe]=fe._cascadeData[pe];L+=j,A++}r.sun[E]=ee,E++}else if(Y.isDirectionalLight){const ee=e.get(Y);if(ee.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const fe=Y.shadow,w=i.get(Y);w.shadowIntensity=fe.intensity,w.shadowBias=fe.bias,w.shadowNormalBias=fe.normalBias,w.shadowRadius=fe.radius,w.shadowMapSize=fe.mapSize,r.directionalShadow[y]=w,r.directionalShadowMap[y]=te,r.directionalShadowMatrix[y]=Y.shadow.matrix,N++}r.directional[y]=ee,y++}else if(Y.isSpotLight){const ee=e.get(Y);ee.position.setFromMatrixPosition(Y.matrixWorld),ee.color.copy(J).multiplyScalar(B),ee.distance=z,ee.coneCos=Math.cos(Y.angle),ee.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),ee.decay=Y.decay,r.spot[D]=ee;const fe=Y.shadow;if(Y.map&&(r.spotLightMap[b]=Y.map,b++,fe.updateMatrices(Y),Y.castShadow&&O++),r.spotLightMatrix[D]=fe.matrix,Y.castShadow){const w=i.get(Y);w.shadowIntensity=fe.intensity,w.shadowBias=fe.bias,w.shadowNormalBias=fe.normalBias,w.shadowRadius=fe.radius,w.shadowMapSize=fe.mapSize,r.spotShadow[D]=w,r.spotShadowMap[D]=te,I++}D++}else if(Y.isRectAreaLight){const ee=e.get(Y);ee.color.copy(J).multiplyScalar(B),ee.halfWidth.set(Y.width*.5,0,0),ee.halfHeight.set(0,Y.height*.5,0),r.rectArea[F]=ee,F++}else if(Y.isPointLight){const ee=e.get(Y);if(ee.color.copy(Y.color).multiplyScalar(Y.intensity),ee.distance=Y.distance,ee.decay=Y.decay,Y.castShadow){const fe=Y.shadow,w=i.get(Y);w.shadowIntensity=fe.intensity,w.shadowBias=fe.bias,w.shadowNormalBias=fe.normalBias,w.shadowRadius=fe.radius,w.shadowMapSize=fe.mapSize,w.shadowCameraNear=fe.camera.near,w.shadowCameraFar=fe.camera.far,r.pointShadow[S]=w,r.pointShadowMap[S]=te,r.pointShadowMatrix[S]=Y.shadow.matrix,U++}r.point[S]=ee,S++}else if(Y.isHemisphereLight){const ee=e.get(Y);ee.skyColor.copy(Y.color).multiplyScalar(B),ee.groundColor.copy(Y.groundColor).multiplyScalar(B),r.hemi[C]=ee,C++}}F>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=v,r.ambient[2]=g;const W=r.hash;(W.sunLength!==E||W.directionalLength!==y||W.pointLength!==S||W.spotLength!==D||W.rectAreaLength!==F||W.hemiLength!==C||W.numSunShadows!==A||W.numDirectionalShadows!==N||W.numPointShadows!==U||W.numSpotShadows!==I||W.numSpotMaps!==b||W.numLightProbes!==G)&&(r.sun.length=E,r.directional.length=y,r.spot.length=D,r.rectArea.length=F,r.point.length=S,r.hemi.length=C,r.sunShadow.length=A,r.sunShadowMap.length=A,r.sunShadowMatrix.length=L,r.sunShadowCascade.length=L,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.directionalShadowMatrix.length=N,r.pointShadow.length=U,r.pointShadowMap.length=U,r.pointShadowMatrix.length=U,r.spotShadow.length=I,r.spotShadowMap.length=I,r.spotLightMatrix.length=I+b-O,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=G,W.sunLength=E,W.directionalLength=y,W.pointLength=S,W.spotLength=D,W.rectAreaLength=F,W.hemiLength=C,W.numSunShadows=A,W.numDirectionalShadows=N,W.numPointShadows=U,W.numSpotShadows=I,W.numSpotMaps=b,W.numLightProbes=G,r.version=HA++)}function m(h,x){let v=0,g=0,E=0,A=0,L=0,y=0;const S=x.matrixWorldInverse;for(let D=0,F=h.length;D<F;D++){const C=h[D];if(C.isSunLight){const N=r.sun[v];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(S),v++}else if(C.isDirectionalLight){const N=r.directional[g];N.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),g++}else if(C.isSpotLight){const N=r.spot[A];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),A++}else if(C.isRectAreaLight){const N=r.rectArea[L];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),d.identity(),c.copy(C.matrixWorld),c.premultiply(S),d.extractRotation(c),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),L++}else if(C.isPointLight){const N=r.point[E];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),E++}else if(C.isHemisphereLight){const N=r.hemi[y];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(S),y++}}}return{setup:p,setupView:m,state:r}}function z_(s){const e=new VA(s),i=[],r=[],l=[];function c(g){v.camera=g,i.length=0,r.length=0,l.length=0}function d(g){i.push(g)}function p(g){r.push(g)}function m(g){l.push(g)}function h(){e.setup(i)}function x(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:h,setupLightsView:x,pushLight:d,pushShadow:p,pushLightProbeGrid:m}}function kA(s){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let p;return d===void 0?(p=new z_(s),e.set(l,[p])):c>=d.length?(p=new z_(s),d.push(p)):p=d[c],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const XA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qA=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],YA=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],F_=new ln,Fo=new ae,kd=new ae;function ZA(s,e,i){let r=new _v;const l=new St,c=new St,d=new rn,p=new ry,m=new sy,h={},x=i.maxTextureSize,v={[Lr]:jn,[jn]:Lr,[Ma]:Ma},g=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:XA,fragmentShader:WA}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const A=new $n;A.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Aa(A,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let S=this.type;this.render=function(U,I,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;this.type===qS&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bc);const O=s.getRenderTarget(),G=s.getActiveCubeFace(),W=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Ea),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ue=S!==this.type;ue&&I.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(J=>J.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,J=U.length;Y<J;Y++){const B=U[Y],z=B.shadow;if(z===void 0){nt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;l.copy(z.mapSize);const te=z.getFrameExtents();l.multiply(te),c.copy(z.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(c.x=Math.floor(x/te.x),l.x=c.x*te.x,z.mapSize.x=c.x),l.y>x&&(c.y=Math.floor(x/te.y),l.y=c.y*te.y,z.mapSize.y=c.y));const ee=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=ee,z.map===null||ue===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ho){if(B.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ii(l.x,l.y,{format:Pr,type:ji,minFilter:In,magFilter:In,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Yo(l.x,l.y,Yi),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ta,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Un,z.map.depthTexture.magFilter=Un}else B.isPointLight?(z.map=new Av(l.x),z.map.depthTexture=new JM(l.x,Qi)):(z.map=new Ii(l.x,l.y),z.map.depthTexture=new Yo(l.x,l.y,Qi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ta,this.type===Bc?(z.map.depthTexture.compareFunction=ee?Wh:Xh,z.map.depthTexture.minFilter=In,z.map.depthTexture.magFilter=In):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Un,z.map.depthTexture.magFilter=Un);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==l.x||z.map.height!==l.y)&&z.map.setSize(l.x,l.y);const fe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,b);for(let w=0;w<fe;w++){const j=z.getCamera(w);if(B.isPointLight){const pe=z.camera,be=z.matrix,Le=B.distance||pe.far;Le!==pe.far&&(pe.far=Le,pe.updateProjectionMatrix()),Fo.setFromMatrixPosition(B.matrixWorld),pe.position.copy(Fo),kd.copy(pe.position),kd.add(qA[w]),pe.up.copy(YA[w]),pe.lookAt(kd),pe.updateMatrixWorld(),be.makeTranslation(-Fo.x,-Fo.y,-Fo.z),F_.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(F_,pe.coordinateSystem,pe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,w),s.clear();else{w===0&&(s.setRenderTarget(z.map),s.clear());const pe=z.getViewport(w);d.set(c.x*pe.x,c.y*pe.y,c.x*pe.z,c.y*pe.w),K.viewport(d)}r=z.getFrustum(w),C(I,b,j,B,this.type)}z.isPointLightShadow!==!0&&this.type===Ho&&D(z,b),z.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(O,G,W)};function D(U,I){const b=e.update(L);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,E.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),U.mapPass===null?U.mapPass=new Ii(l.x,l.y,{format:Pr,type:ji}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),g.uniforms.shadow_pass.value=U.map.depthTexture,g.uniforms.resolution.value.set(U.map.width,U.map.height),g.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(I,null,b,g,L,null),E.uniforms.shadow_pass.value=U.mapPass.texture,E.uniforms.resolution.value.set(U.map.width,U.map.height),E.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(I,null,b,E,L,null)}function F(U,I,b,O){let G=null;const W=b.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(W!==void 0)G=W;else if(G=b.isPointLight===!0?m:p,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const K=G.uuid,ue=I.uuid;let Y=h[K];Y===void 0&&(Y={},h[K]=Y);let J=Y[ue];J===void 0&&(J=G.clone(),Y[ue]=J,I.addEventListener("dispose",N)),G=J}if(G.visible=I.visible,G.wireframe=I.wireframe,O===Ho?G.side=I.shadowSide!==null?I.shadowSide:I.side:G.side=I.shadowSide!==null?I.shadowSide:v[I.side],G.alphaMap=I.alphaMap,G.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,G.map=I.map,G.clipShadows=I.clipShadows,G.clippingPlanes=I.clippingPlanes,G.clipIntersection=I.clipIntersection,G.displacementMap=I.displacementMap,G.displacementScale=I.displacementScale,G.displacementBias=I.displacementBias,G.wireframeLinewidth=I.wireframeLinewidth,G.linewidth=I.linewidth,b.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const K=s.properties.get(G);K.light=b}return G}function C(U,I,b,O,G){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&G===Ho)&&(!U.frustumCulled||U.intersectsFrustum(r))){U.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,U.matrixWorld);const ue=e.update(U),Y=U.material;if(Array.isArray(Y)){const J=ue.groups;for(let B=0,z=J.length;B<z;B++){const te=J[B],ee=Y[te.materialIndex];if(ee&&ee.visible){const fe=F(U,ee,O,G);U.onBeforeShadow(s,U,I,b,ue,fe,te),s.renderBufferDirect(b,null,ue,fe,U,te),U.onAfterShadow(s,U,I,b,ue,fe,te)}}}else if(Y.visible){const J=F(U,Y,O,G);U.onBeforeShadow(s,U,I,b,ue,J,null),s.renderBufferDirect(b,null,ue,J,U,null),U.onAfterShadow(s,U,I,b,ue,J,null)}}const K=U.children;for(let ue=0,Y=K.length;ue<Y;ue++)C(K[ue],I,b,O,G)}function N(U){U.target.removeEventListener("dispose",N);for(const b in h){const O=h[b],G=U.target.uuid;G in O&&(O[G].dispose(),delete O[G])}}}function KA(s,e){function i(){let X=!1;const Ce=new rn;let Se=null;const we=new rn(0,0,0,0);return{setMask:function(Be){Se!==Be&&!X&&(s.colorMask(Be,Be,Be,Be),Se=Be)},setLocked:function(Be){X=Be},setClear:function(Be,Ee,Ke,We,zt){zt===!0&&(Be*=We,Ee*=We,Ke*=We),Ce.set(Be,Ee,Ke,We),we.equals(Ce)===!1&&(s.clearColor(Be,Ee,Ke,We),we.copy(Ce))},reset:function(){X=!1,Se=null,we.set(-1,0,0,0)}}}function r(){let X=!1,Ce=!1,Se=null,we=null,Be=null;return{setReversed:function(Ee){if(Ce!==Ee){const Ke=e.get("EXT_clip_control");Ee?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Ce=Ee;const We=Be;Be=null,this.setClear(We)}},getReversed:function(){return Ce},setTest:function(Ee){Ee?ve(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ee){Se!==Ee&&!X&&(s.depthMask(Ee),Se=Ee)},setFunc:function(Ee){if(Ce&&(Ee=RM[Ee]),we!==Ee){switch(Ee){case qd:s.depthFunc(s.NEVER);break;case Yd:s.depthFunc(s.ALWAYS);break;case Zd:s.depthFunc(s.LESS);break;case Xo:s.depthFunc(s.LEQUAL);break;case Kd:s.depthFunc(s.EQUAL);break;case Qd:s.depthFunc(s.GEQUAL);break;case jd:s.depthFunc(s.GREATER);break;case Jd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=Ee}},setLocked:function(Ee){X=Ee},setClear:function(Ee){Be!==Ee&&(Be=Ee,Ce&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){X=!1,Se=null,we=null,Be=null,Ce=!1}}}function l(){let X=!1,Ce=null,Se=null,we=null,Be=null,Ee=null,Ke=null,We=null,zt=null;return{setTest:function(Tt){X||(Tt?ve(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Tt){Ce!==Tt&&!X&&(s.stencilMask(Tt),Ce=Tt)},setFunc:function(Tt,Vn,ei){(Se!==Tt||we!==Vn||Be!==ei)&&(s.stencilFunc(Tt,Vn,ei),Se=Tt,we=Vn,Be=ei)},setOp:function(Tt,Vn,ei){(Ee!==Tt||Ke!==Vn||We!==ei)&&(s.stencilOp(Tt,Vn,ei),Ee=Tt,Ke=Vn,We=ei)},setLocked:function(Tt){X=Tt},setClear:function(Tt){zt!==Tt&&(s.clearStencil(Tt),zt=Tt)},reset:function(){X=!1,Ce=null,Se=null,we=null,Be=null,Ee=null,Ke=null,We=null,zt=null}}}const c=new i,d=new r,p=new l,m=new WeakMap,h=new WeakMap;let x={},v={},g={},E=new WeakMap,A=[],L=null,y=!1,S=null,D=null,F=null,C=null,N=null,U=null,I=null,b=new bt(0,0,0),O=0,G=!1,W=null,K=null,ue=null,Y=null,J=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,te=0;const ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ee)[1]),z=te>=1):ee.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),z=te>=2);let fe=null,w={};const j=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),be=new rn().fromArray(j),Le=new rn().fromArray(pe);function Xe(X,Ce,Se,we){const Be=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(X,Ee),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<Se;Ke++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(Ce+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return Ee}const se={};se[s.TEXTURE_2D]=Xe(s.TEXTURE_2D,s.TEXTURE_2D,1),se[s.TEXTURE_CUBE_MAP]=Xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[s.TEXTURE_2D_ARRAY]=Xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),se[s.TEXTURE_3D]=Xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),p.setClear(0),ve(s.DEPTH_TEST),d.setFunc(Xo),pt(!1),kt(k0),ve(s.CULL_FACE),_t(Ea);function ve(X){x[X]!==!0&&(s.enable(X),x[X]=!0)}function Ae(X){x[X]!==!1&&(s.disable(X),x[X]=!1)}function et(X,Ce){return g[X]!==Ce?(s.bindFramebuffer(X,Ce),g[X]=Ce,X===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ce),X===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function He(X,Ce){let Se=A,we=!1;if(X){Se=E.get(Ce),Se===void 0&&(Se=[],E.set(Ce,Se));const Be=X.textures;if(Se.length!==Be.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Ke=Be.length;Ee<Ke;Ee++)Se[Ee]=s.COLOR_ATTACHMENT0+Ee;Se.length=Be.length,we=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,we=!0);we&&s.drawBuffers(Se)}function ot(X){return L!==X?(s.useProgram(X),L=X,!0):!1}const Jt={[ws]:s.FUNC_ADD,[ZS]:s.FUNC_SUBTRACT,[KS]:s.FUNC_REVERSE_SUBTRACT};Jt[QS]=s.MIN,Jt[jS]=s.MAX;const it={[JS]:s.ZERO,[$S]:s.ONE,[eM]:s.SRC_COLOR,[W_]:s.SRC_ALPHA,[sM]:s.SRC_ALPHA_SATURATE,[aM]:s.DST_COLOR,[nM]:s.DST_ALPHA,[tM]:s.ONE_MINUS_SRC_COLOR,[q_]:s.ONE_MINUS_SRC_ALPHA,[rM]:s.ONE_MINUS_DST_COLOR,[iM]:s.ONE_MINUS_DST_ALPHA,[oM]:s.CONSTANT_COLOR,[lM]:s.ONE_MINUS_CONSTANT_COLOR,[cM]:s.CONSTANT_ALPHA,[uM]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(X,Ce,Se,we,Be,Ee,Ke,We,zt,Tt){if(X===Ea){y===!0&&(Ae(s.BLEND),y=!1);return}if(y===!1&&(ve(s.BLEND),y=!0),X!==YS){if(X!==S||Tt!==G){if((D!==ws||N!==ws)&&(s.blendEquation(s.FUNC_ADD),D=ws,N=ws),Tt)switch(X){case ko:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wd:s.blendFunc(s.ONE,s.ONE);break;case X0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case W0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:wt("WebGLState: Invalid blending: ",X);break}else switch(X){case ko:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wd:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case X0:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case W0:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",X);break}F=null,C=null,U=null,I=null,b.set(0,0,0),O=0,S=X,G=Tt}return}Be=Be||Ce,Ee=Ee||Se,Ke=Ke||we,(Ce!==D||Be!==N)&&(s.blendEquationSeparate(Jt[Ce],Jt[Be]),D=Ce,N=Be),(Se!==F||we!==C||Ee!==U||Ke!==I)&&(s.blendFuncSeparate(it[Se],it[we],it[Ee],it[Ke]),F=Se,C=we,U=Ee,I=Ke),(We.equals(b)===!1||zt!==O)&&(s.blendColor(We.r,We.g,We.b,zt),b.copy(We),O=zt),S=X,G=!1}function Lt(X,Ce){X.side===Ma?Ae(s.CULL_FACE):ve(s.CULL_FACE);let Se=X.side===jn;Ce&&(Se=!Se),pt(Se),X.blending===ko&&X.transparent===!1?_t(Ea):_t(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),c.setMask(X.colorWrite);const we=X.stencilWrite;p.setTest(we),we&&(p.setMask(X.stencilWriteMask),p.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),p.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),yn(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(X){W!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),W=X)}function kt(X){X!==XS?(ve(s.CULL_FACE),X!==K&&(X===k0?s.cullFace(s.BACK):X===WS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),K=X}function $t(X){X!==ue&&(z&&s.lineWidth(X),ue=X)}function yn(X,Ce,Se){X?(ve(s.POLYGON_OFFSET_FILL),(Y!==Ce||J!==Se)&&(Y=Ce,J=Se,d.getReversed()&&(Ce=-Ce),s.polygonOffset(Ce,Se))):Ae(s.POLYGON_OFFSET_FILL)}function Xt(X){X?ve(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function en(X){X===void 0&&(X=s.TEXTURE0+B-1),fe!==X&&(s.activeTexture(X),fe=X)}function q(X,Ce,Se){Se===void 0&&(fe===null?Se=s.TEXTURE0+B-1:Se=fe);let we=w[Se];we===void 0&&(we={type:void 0,texture:void 0},w[Se]=we),(we.type!==X||we.texture!==Ce)&&(fe!==Se&&(s.activeTexture(Se),fe=Se),s.bindTexture(X,Ce||se[X]),we.type=X,we.texture=Ce)}function Ot(){const X=w[fe];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Dt(){try{s.compressedTexImage2D(...arguments)}catch(X){wt("WebGLState:",X)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(X){wt("WebGLState:",X)}}function M(){try{s.texSubImage2D(...arguments)}catch(X){wt("WebGLState:",X)}}function Q(){try{s.texSubImage3D(...arguments)}catch(X){wt("WebGLState:",X)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(X){wt("WebGLState:",X)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch(X){wt("WebGLState:",X)}}function Te(){try{s.texStorage2D(...arguments)}catch(X){wt("WebGLState:",X)}}function De(){try{s.texStorage3D(...arguments)}catch(X){wt("WebGLState:",X)}}function ge(){try{s.texImage2D(...arguments)}catch(X){wt("WebGLState:",X)}}function _e(){try{s.texImage3D(...arguments)}catch(X){wt("WebGLState:",X)}}function Re(X){return v[X]!==void 0?v[X]:s.getParameter(X)}function Ge(X,Ce){v[X]!==Ce&&(s.pixelStorei(X,Ce),v[X]=Ce)}function Oe(X){be.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),be.copy(X))}function Ue(X){Le.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),Le.copy(X))}function Qe(X,Ce){let Se=h.get(Ce);Se===void 0&&(Se=new WeakMap,h.set(Ce,Se));let we=Se.get(X);we===void 0&&(we=s.getUniformBlockIndex(Ce,X.name),Se.set(X,we))}function je(X,Ce){const we=h.get(Ce).get(X);m.get(Ce)!==we&&(s.uniformBlockBinding(Ce,we,X.__bindingPointIndex),m.set(Ce,we))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),x={},v={},fe=null,w={},g={},E=new WeakMap,A=[],L=null,y=!1,S=null,D=null,F=null,C=null,N=null,U=null,I=null,b=new bt(0,0,0),O=0,G=!1,W=null,K=null,ue=null,Y=null,J=null,be.set(0,0,s.canvas.width,s.canvas.height),Le.set(0,0,s.canvas.width,s.canvas.height),c.reset(),d.reset(),p.reset()}return{buffers:{color:c,depth:d,stencil:p},enable:ve,disable:Ae,bindFramebuffer:et,drawBuffers:He,useProgram:ot,setBlending:_t,setMaterial:Lt,setFlipSided:pt,setCullFace:kt,setLineWidth:$t,setPolygonOffset:yn,setScissorTest:Xt,activeTexture:en,bindTexture:q,unbindTexture:Ot,compressedTexImage2D:Dt,compressedTexImage3D:P,texImage2D:ge,texImage3D:_e,pixelStorei:Ge,getParameter:Re,updateUBOMapping:Qe,uniformBlockBinding:je,texStorage2D:Te,texStorage3D:De,texSubImage2D:M,texSubImage3D:Q,compressedTexSubImage2D:le,compressedTexSubImage3D:me,scissor:Oe,viewport:Ue,reset:tt}}function QA(s,e,i,r,l,c,d){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,x=new WeakMap,v=new Set;let g;const E=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(P,M){return A?new OffscreenCanvas(P,M):Kc("canvas")}function y(P,M,Q){let le=1;const me=Dt(P);if((me.width>Q||me.height>Q)&&(le=Q/Math.max(me.width,me.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Te=Math.floor(le*me.width),De=Math.floor(le*me.height);g===void 0&&(g=L(Te,De));const ge=M?L(Te,De):g;return ge.width=Te,ge.height=De,ge.getContext("2d").drawImage(P,0,0,Te,De),nt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Te+"x"+De+")."),ge}else return"data"in P&&nt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function S(P){return P.generateMipmaps}function D(P){s.generateMipmap(P)}function F(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(P,M,Q,le,me,Te=!1){if(P!==null){if(s[P]!==void 0)return s[P];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let De;le&&(De=e.get("EXT_texture_norm16"),De||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=M;if(M===s.RED&&(Q===s.FLOAT&&(ge=s.R32F),Q===s.HALF_FLOAT&&(ge=s.R16F),Q===s.UNSIGNED_BYTE&&(ge=s.R8),Q===s.UNSIGNED_SHORT&&De&&(ge=De.R16_EXT),Q===s.SHORT&&De&&(ge=De.R16_SNORM_EXT)),M===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.R8UI),Q===s.UNSIGNED_SHORT&&(ge=s.R16UI),Q===s.UNSIGNED_INT&&(ge=s.R32UI),Q===s.BYTE&&(ge=s.R8I),Q===s.SHORT&&(ge=s.R16I),Q===s.INT&&(ge=s.R32I)),M===s.RG&&(Q===s.FLOAT&&(ge=s.RG32F),Q===s.HALF_FLOAT&&(ge=s.RG16F),Q===s.UNSIGNED_BYTE&&(ge=s.RG8),Q===s.UNSIGNED_SHORT&&De&&(ge=De.RG16_EXT),Q===s.SHORT&&De&&(ge=De.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RG16UI),Q===s.UNSIGNED_INT&&(ge=s.RG32UI),Q===s.BYTE&&(ge=s.RG8I),Q===s.SHORT&&(ge=s.RG16I),Q===s.INT&&(ge=s.RG32I)),M===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),Q===s.UNSIGNED_INT&&(ge=s.RGB32UI),Q===s.BYTE&&(ge=s.RGB8I),Q===s.SHORT&&(ge=s.RGB16I),Q===s.INT&&(ge=s.RGB32I)),M===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ge=s.RGBA32UI),Q===s.BYTE&&(ge=s.RGBA8I),Q===s.SHORT&&(ge=s.RGBA16I),Q===s.INT&&(ge=s.RGBA32I)),M===s.RGB&&(Q===s.UNSIGNED_SHORT&&De&&(ge=De.RGB16_EXT),Q===s.SHORT&&De&&(ge=De.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),M===s.RGBA){const _e=Te?Yc:yt.getTransfer(me);Q===s.FLOAT&&(ge=s.RGBA32F),Q===s.HALF_FLOAT&&(ge=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ge=_e===Bt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&De&&(ge=De.RGBA16_EXT),Q===s.SHORT&&De&&(ge=De.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function N(P,M){let Q;return P?M===null||M===Qi||M===qo?Q=s.DEPTH24_STENCIL8:M===Yi?Q=s.DEPTH32F_STENCIL8:M===Wo&&(Q=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===qo?Q=s.DEPTH_COMPONENT24:M===Yi?Q=s.DEPTH_COMPONENT32F:M===Wo&&(Q=s.DEPTH_COMPONENT16),Q}function U(P,M){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==In?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function I(P){const M=P.target;M.removeEventListener("dispose",I),O(M),M.isVideoTexture&&x.delete(M),M.isHTMLTexture&&v.delete(M)}function b(P){const M=P.target;M.removeEventListener("dispose",b),W(M)}function O(P){const M=r.get(P);if(M.__webglInit===void 0)return;const Q=P.source,le=E.get(Q);if(le){const me=le[M.__cacheKey];me.usedTimes--,me.usedTimes===0&&G(P),Object.keys(le).length===0&&E.delete(Q)}r.remove(P)}function G(P){const M=r.get(P);s.deleteTexture(M.__webglTexture);const Q=P.source,le=E.get(Q);delete le[M.__cacheKey],d.memory.textures--}function W(P){const M=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let me=0;me<M.__webglFramebuffer[le].length;me++)s.deleteFramebuffer(M.__webglFramebuffer[le][me]);else s.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)s.deleteFramebuffer(M.__webglFramebuffer[le]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Q=P.textures;for(let le=0,me=Q.length;le<me;le++){const Te=r.get(Q[le]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),d.memory.textures--),r.remove(Q[le])}r.remove(P)}let K=0;function ue(){K=0}function Y(){return K}function J(P){K=P}function B(){const P=K;return P>=l.maxTextures&&nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,P}function z(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function te(P,M){const Q=r.get(P);if(P.isVideoTexture&&q(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){const le=P.image;if(le===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(Q,P,M);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+M)}function ee(P,M){const Q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){Ae(Q,P,M);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+M)}function fe(P,M){const Q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){Ae(Q,P,M);return}i.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+M)}function w(P,M){const Q=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&Q.__version!==P.version){et(Q,P,M);return}i.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+M)}const j={[$d]:s.REPEAT,[ya]:s.CLAMP_TO_EDGE,[eh]:s.MIRRORED_REPEAT},pe={[Un]:s.NEAREST,[hM]:s.NEAREST_MIPMAP_NEAREST,[cc]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[Ur]:s.LINEAR_MIPMAP_LINEAR},be={[_M]:s.NEVER,[yM]:s.ALWAYS,[vM]:s.LESS,[Xh]:s.LEQUAL,[xM]:s.EQUAL,[Wh]:s.GEQUAL,[SM]:s.GREATER,[MM]:s.NOTEQUAL};function Le(P,M){if(M.type===Yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===In||M.magFilter===pd||M.magFilter===cc||M.magFilter===Ur||M.minFilter===In||M.minFilter===pd||M.minFilter===cc||M.minFilter===Ur)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,j[M.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,j[M.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,j[M.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,pe[M.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Un||M.minFilter!==cc&&M.minFilter!==Ur||M.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(P,M){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",I));const le=M.source;let me=E.get(le);me===void 0&&(me={},E.set(le,me));const Te=z(M);if(Te!==P.__cacheKey){me[Te]===void 0&&(me[Te]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,Q=!0),me[Te].usedTimes++;const De=me[P.__cacheKey];De!==void 0&&(me[P.__cacheKey].usedTimes--,De.usedTimes===0&&G(M)),P.__cacheKey=Te,P.__webglTexture=me[Te].texture}return Q}function se(P,M,Q){return Math.floor(Math.floor(P/Q)/M)}function ve(P,M,Q,le){const Te=P.updateRanges;if(Te.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,Q,le,M.data);else{Te.sort((Ge,Oe)=>Ge.start-Oe.start);let De=0;for(let Ge=1;Ge<Te.length;Ge++){const Oe=Te[De],Ue=Te[Ge],Qe=Oe.start+Oe.count,je=se(Ue.start,M.width,4),tt=se(Oe.start,M.width,4);Ue.start<=Qe+1&&je===tt&&se(Ue.start+Ue.count-1,M.width,4)===je?Oe.count=Math.max(Oe.count,Ue.start+Ue.count-Oe.start):(++De,Te[De]=Ue)}Te.length=De+1;const ge=i.getParameter(s.UNPACK_ROW_LENGTH),_e=i.getParameter(s.UNPACK_SKIP_PIXELS),Re=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ge=0,Oe=Te.length;Ge<Oe;Ge++){const Ue=Te[Ge],Qe=Math.floor(Ue.start/4),je=Math.ceil(Ue.count/4),tt=Qe%M.width,X=Math.floor(Qe/M.width),Ce=je,Se=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(s.UNPACK_SKIP_ROWS,X),i.texSubImage2D(s.TEXTURE_2D,0,tt,X,Ce,Se,Q,le,M.data)}P.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,ge),i.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function Ae(P,M,Q){let le=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=s.TEXTURE_3D);const me=Xe(P,M),Te=M.source;i.bindTexture(le,P.__webglTexture,s.TEXTURE0+Q);const De=r.get(Te);if(Te.version!==De.__version||me===!0){if(i.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const Se=yt.getPrimaries(yt.workingColorSpace),we=M.colorSpace===sr?null:yt.getPrimaries(M.colorSpace),Be=M.colorSpace===sr||Se===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}i.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let _e=y(M.image,!1,l.maxTextureSize);_e=Ot(M,_e);const Re=c.convert(M.format,M.colorSpace),Ge=c.convert(M.type);let Oe=C(M.internalFormat,Re,Ge,M.normalized,M.colorSpace,M.isVideoTexture);Le(le,M);let Ue;const Qe=M.mipmaps,je=M.isVideoTexture!==!0,tt=De.__version===void 0||me===!0,X=Te.dataReady,Ce=U(M,_e);if(M.isDepthTexture)Oe=N(M.format===Nr,M.type),tt&&(je?i.texStorage2D(s.TEXTURE_2D,1,Oe,_e.width,_e.height):i.texImage2D(s.TEXTURE_2D,0,Oe,_e.width,_e.height,0,Re,Ge,null));else if(M.isDataTexture)if(Qe.length>0){je&&tt&&i.texStorage2D(s.TEXTURE_2D,Ce,Oe,Qe[0].width,Qe[0].height);for(let Se=0,we=Qe.length;Se<we;Se++)Ue=Qe[Se],je?X&&i.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,Re,Ge,Ue.data):i.texImage2D(s.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,Re,Ge,Ue.data);M.generateMipmaps=!1}else je?(tt&&i.texStorage2D(s.TEXTURE_2D,Ce,Oe,_e.width,_e.height),X&&ve(M,_e,Re,Ge)):i.texImage2D(s.TEXTURE_2D,0,Oe,_e.width,_e.height,0,Re,Ge,_e.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&tt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Oe,Qe[0].width,Qe[0].height,_e.depth);for(let Se=0,we=Qe.length;Se<we;Se++)if(Ue=Qe[Se],M.format!==Pi)if(Re!==null)if(je){if(X)if(M.layerUpdates.size>0){const Be=__(Ue.width,Ue.height,M.format,M.type);for(const Ee of M.layerUpdates){const Ke=Ue.data.subarray(Ee*Be/Ue.data.BYTES_PER_ELEMENT,(Ee+1)*Be/Ue.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Ee,Ue.width,Ue.height,1,Re,Ke)}}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,_e.depth,Re,Ue.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Oe,Ue.width,Ue.height,_e.depth,0,Ue.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?X&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,_e.depth,Re,Ge,Ue.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Se,Oe,Ue.width,Ue.height,_e.depth,0,Re,Ge,Ue.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{je&&tt&&i.texStorage2D(s.TEXTURE_2D,Ce,Oe,Qe[0].width,Qe[0].height);for(let Se=0,we=Qe.length;Se<we;Se++)Ue=Qe[Se],M.format!==Pi?Re!==null?je?X&&i.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,Re,Ue.data):i.compressedTexImage2D(s.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,Ue.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?X&&i.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,Re,Ge,Ue.data):i.texImage2D(s.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,Re,Ge,Ue.data)}else if(M.isDataArrayTexture)if(je){if(tt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Oe,_e.width,_e.height,_e.depth),X)if(M.layerUpdates.size>0){const Se=__(_e.width,_e.height,M.format,M.type);for(const we of M.layerUpdates){const Be=_e.data.subarray(we*Se/_e.data.BYTES_PER_ELEMENT,(we+1)*Se/_e.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,we,_e.width,_e.height,1,Re,Ge,Be)}M.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Re,Ge,_e.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,_e.width,_e.height,_e.depth,0,Re,Ge,_e.data);else if(M.isData3DTexture)je?(tt&&i.texStorage3D(s.TEXTURE_3D,Ce,Oe,_e.width,_e.height,_e.depth),X&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Re,Ge,_e.data)):i.texImage3D(s.TEXTURE_3D,0,Oe,_e.width,_e.height,_e.depth,0,Re,Ge,_e.data);else if(M.isFramebufferTexture){if(tt)if(je)i.texStorage2D(s.TEXTURE_2D,Ce,Oe,_e.width,_e.height);else{let Se=_e.width,we=_e.height;for(let Be=0;Be<Ce;Be++)i.texImage2D(s.TEXTURE_2D,Be,Oe,Se,we,0,Re,Ge,null),Se>>=1,we>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const Se=s.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),_e.parentNode!==Se){Se.appendChild(_e),v.add(M),Se.onpaint=we=>{const Be=we.changedElements;for(const Ee of v)Be.includes(Ee.image)&&(Ee.needsUpdate=!0)},Se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,_e);else{const Be=s.RGBA,Ee=s.RGBA,Ke=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,Ee,Ke,_e)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(je&&tt){const Se=Dt(Qe[0]);i.texStorage2D(s.TEXTURE_2D,Ce,Oe,Se.width,Se.height)}for(let Se=0,we=Qe.length;Se<we;Se++)Ue=Qe[Se],je?X&&i.texSubImage2D(s.TEXTURE_2D,Se,0,0,Re,Ge,Ue):i.texImage2D(s.TEXTURE_2D,Se,Oe,Re,Ge,Ue);M.generateMipmaps=!1}else if(je){if(tt){const Se=Dt(_e);i.texStorage2D(s.TEXTURE_2D,Ce,Oe,Se.width,Se.height)}X&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Ge,_e)}else i.texImage2D(s.TEXTURE_2D,0,Oe,Re,Ge,_e);S(M)&&D(le),De.__version=Te.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function et(P,M,Q){if(M.image.length!==6)return;const le=Xe(P,M),me=M.source;i.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Q);const Te=r.get(me);if(me.version!==Te.__version||le===!0){i.activeTexture(s.TEXTURE0+Q);const De=yt.getPrimaries(yt.workingColorSpace),ge=M.colorSpace===sr?null:yt.getPrimaries(M.colorSpace),_e=M.colorSpace===sr||De===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Re=M.isCompressedTexture||M.image[0].isCompressedTexture,Ge=M.image[0]&&M.image[0].isDataTexture,Oe=[];for(let Ee=0;Ee<6;Ee++)!Re&&!Ge?Oe[Ee]=y(M.image[Ee],!0,l.maxCubemapSize):Oe[Ee]=Ge?M.image[Ee].image:M.image[Ee],Oe[Ee]=Ot(M,Oe[Ee]);const Ue=Oe[0],Qe=c.convert(M.format,M.colorSpace),je=c.convert(M.type),tt=C(M.internalFormat,Qe,je,M.normalized,M.colorSpace),X=M.isVideoTexture!==!0,Ce=Te.__version===void 0||le===!0,Se=me.dataReady;let we=U(M,Ue);Le(s.TEXTURE_CUBE_MAP,M);let Be;if(Re){X&&Ce&&i.texStorage2D(s.TEXTURE_CUBE_MAP,we,tt,Ue.width,Ue.height);for(let Ee=0;Ee<6;Ee++){Be=Oe[Ee].mipmaps;for(let Ke=0;Ke<Be.length;Ke++){const We=Be[Ke];M.format!==Pi?Qe!==null?X?Se&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,0,0,We.width,We.height,Qe,We.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,tt,We.width,We.height,0,We.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Se&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,0,0,We.width,We.height,Qe,je,We.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,tt,We.width,We.height,0,Qe,je,We.data)}}}else{if(Be=M.mipmaps,X&&Ce){Be.length>0&&we++;const Ee=Dt(Oe[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,we,tt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ge){X?Se&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Oe[Ee].width,Oe[Ee].height,Qe,je,Oe[Ee].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,tt,Oe[Ee].width,Oe[Ee].height,0,Qe,je,Oe[Ee].data);for(let Ke=0;Ke<Be.length;Ke++){const zt=Be[Ke].image[Ee].image;X?Se&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,0,0,zt.width,zt.height,Qe,je,zt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,tt,zt.width,zt.height,0,Qe,je,zt.data)}}else{X?Se&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Qe,je,Oe[Ee]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,tt,Qe,je,Oe[Ee]);for(let Ke=0;Ke<Be.length;Ke++){const We=Be[Ke];X?Se&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,0,0,Qe,je,We.image[Ee]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,tt,Qe,je,We.image[Ee])}}}S(M)&&D(s.TEXTURE_CUBE_MAP),Te.__version=me.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function He(P,M,Q,le,me,Te){const De=c.convert(Q.format,Q.colorSpace),ge=c.convert(Q.type),_e=C(Q.internalFormat,De,ge,Q.normalized,Q.colorSpace),Re=r.get(M),Ge=r.get(Q);if(Ge.__renderTarget=M,!Re.__hasExternalTextures){const Oe=Math.max(1,M.width>>Te),Ue=Math.max(1,M.height>>Te);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?i.texImage3D(me,Te,_e,Oe,Ue,M.depth,0,De,ge,null):i.texImage2D(me,Te,_e,Oe,Ue,0,De,ge,null)}i.bindFramebuffer(s.FRAMEBUFFER,P),en(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,me,Ge.__webglTexture,0,Xt(M)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,me,Ge.__webglTexture,Te),i.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(P,M,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),M.depthBuffer){const le=M.depthTexture,me=le&&le.isDepthTexture?le.type:null,Te=N(M.stencilBuffer,me),De=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;en(M)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(M),Te,M.width,M.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(M),Te,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Te,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,P)}else{const le=M.textures;for(let me=0;me<le.length;me++){const Te=le[me],De=c.convert(Te.format,Te.colorSpace),ge=c.convert(Te.type),_e=C(Te.internalFormat,De,ge,Te.normalized,Te.colorSpace);en(M)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(M),_e,M.width,M.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(M),_e,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_e,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Jt(P,M,Q){const le=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(M.depthTexture);if(me.__renderTarget=M,(!me.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),le){if(me.__webglInit===void 0&&(me.__webglInit=!0,M.depthTexture.addEventListener("dispose",I)),me.__webglTexture===void 0){me.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),Le(s.TEXTURE_CUBE_MAP,M.depthTexture);const Re=c.convert(M.depthTexture.format),Ge=c.convert(M.depthTexture.type);let Oe;M.depthTexture.format===Ta?Oe=s.DEPTH_COMPONENT24:M.depthTexture.format===Nr&&(Oe=s.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Oe,M.width,M.height,0,Re,Ge,null)}}else te(M.depthTexture,0);const Te=me.__webglTexture,De=Xt(M),ge=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,_e=M.depthTexture.format===Nr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ta)en(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ge,Te,0,De):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ge,Te,0);else if(M.depthTexture.format===Nr)en(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ge,Te,0,De):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ge,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(P){const M=r.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){const me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",me)};le.addEventListener("dispose",me),M.__depthDisposeCallback=me}M.__boundDepthTexture=le}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(Q)for(let le=0;le<6;le++)Jt(M.__webglFramebuffer[le],P,le);else{const le=P.texture.mipmaps;le&&le.length>0?Jt(M.__webglFramebuffer[0],P,0):Jt(M.__webglFramebuffer,P,0)}else if(Q){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=s.createRenderbuffer(),ot(M.__webglDepthbuffer[le],P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Te)}}else{const le=P.texture.mipmaps;if(le&&le.length>0?i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ot(M.__webglDepthbuffer,P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Te)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(P,M,Q){const le=r.get(P);M!==void 0&&He(le.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&it(P)}function Lt(P){const M=P.texture,Q=r.get(P),le=r.get(M);P.addEventListener("dispose",b);const me=P.textures,Te=P.isWebGLCubeRenderTarget===!0,De=me.length>1;if(De||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=M.version,d.memory.textures++),Te){Q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[ge]=[];for(let _e=0;_e<M.mipmaps.length;_e++)Q.__webglFramebuffer[ge][_e]=s.createFramebuffer()}else Q.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)Q.__webglFramebuffer[ge]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(De)for(let ge=0,_e=me.length;ge<_e;ge++){const Re=r.get(me[ge]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),d.memory.textures++)}if(P.samples>0&&en(P)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ge=0;ge<me.length;ge++){const _e=me[ge];Q.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[ge]);const Re=c.convert(_e.format,_e.colorSpace),Ge=c.convert(_e.type),Oe=C(_e.internalFormat,Re,Ge,_e.normalized,_e.colorSpace,P.isXRRenderTarget===!0),Ue=Xt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Oe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Q.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(Q.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Te){i.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Le(s.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)He(Q.__webglFramebuffer[ge][_e],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e);else He(Q.__webglFramebuffer[ge],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);S(M)&&D(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(De){for(let ge=0,_e=me.length;ge<_e;ge++){const Re=me[ge],Ge=r.get(Re);let Oe=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Oe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Oe,Ge.__webglTexture),Le(Oe,Re),He(Q.__webglFramebuffer,P,Re,s.COLOR_ATTACHMENT0+ge,Oe,0),S(Re)&&D(Oe)}i.unbindTexture()}else{let ge=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(ge,le.__webglTexture),Le(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)He(Q.__webglFramebuffer[_e],P,M,s.COLOR_ATTACHMENT0,ge,_e);else He(Q.__webglFramebuffer,P,M,s.COLOR_ATTACHMENT0,ge,0);S(M)&&D(ge),i.unbindTexture()}P.depthBuffer&&it(P)}function pt(P){const M=P.textures;for(let Q=0,le=M.length;Q<le;Q++){const me=M[Q];if(S(me)){const Te=F(P),De=r.get(me).__webglTexture;i.bindTexture(Te,De),D(Te),i.unbindTexture()}}}const kt=[],$t=[];function yn(P){if(P.samples>0){if(en(P)===!1){const M=P.textures,Q=P.width,le=P.height;let me=s.COLOR_BUFFER_BIT;const Te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=r.get(P),ge=M.length>1;if(ge)for(let Re=0;Re<M.length;Re++)i.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const _e=P.texture.mipmaps;_e&&_e.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const Ge=r.get(M[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,Q,le,0,0,Q,le,me,s.NEAREST),m===!0&&(kt.length=0,$t.length=0,kt.push(s.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(kt.push(Te),$t.push(Te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$t)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Re=0;Re<M.length;Re++){i.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const Ge=r.get(M[Re]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,Ge,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const M=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Xt(P){return Math.min(l.maxSamples,P.samples)}function en(P){const M=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function q(P){const M=d.render.frame;x.get(P)!==M&&(x.set(P,M),P.update())}function Ot(P,M){const Q=P.colorSpace,le=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==qc&&Q!==sr&&(yt.getTransfer(Q)===Bt?(le!==Pi||me!==Ai)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",Q)),M}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=ue,this.getTextureUnits=Y,this.setTextureUnits=J,this.setTexture2D=te,this.setTexture2DArray=ee,this.setTexture3D=fe,this.setTextureCube=w,this.rebindTextures=_t,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=He,this.useMultisampledRTT=en,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function jA(s,e){function i(r,l=sr){let c;const d=yt.getTransfer(l);if(r===Ai)return s.UNSIGNED_BYTE;if(r===Fh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Hh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===av)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===rv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===nv)return s.BYTE;if(r===iv)return s.SHORT;if(r===Wo)return s.UNSIGNED_SHORT;if(r===zh)return s.INT;if(r===Qi)return s.UNSIGNED_INT;if(r===Yi)return s.FLOAT;if(r===ji)return s.HALF_FLOAT;if(r===sv)return s.ALPHA;if(r===ov)return s.RGB;if(r===Pi)return s.RGBA;if(r===Ta)return s.DEPTH_COMPONENT;if(r===Nr)return s.DEPTH_STENCIL;if(r===lv)return s.RED;if(r===Gh)return s.RED_INTEGER;if(r===Pr)return s.RG;if(r===Vh)return s.RG_INTEGER;if(r===kh)return s.RGBA_INTEGER;if(r===zc||r===Fc||r===Hc||r===Gc)if(d===Bt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===zc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===zc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===th||r===nh||r===ih||r===ah)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===th)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ih)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ah)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rh||r===sh||r===oh||r===lh||r===ch||r===Xc||r===uh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===rh||r===sh)return d===Bt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===oh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===lh)return c.COMPRESSED_R11_EAC;if(r===ch)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Xc)return c.COMPRESSED_RG11_EAC;if(r===uh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===fh||r===dh||r===hh||r===ph||r===mh||r===gh||r===_h||r===vh||r===xh||r===Sh||r===Mh||r===yh||r===Eh||r===bh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===fh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ph)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_h)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bh)return d===Bt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Th||r===Ah||r===Rh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Th)return d===Bt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ah)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ch||r===wh||r===Wc||r===Dh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Ch)return c.COMPRESSED_RED_RGTC1_EXT;if(r===wh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const JA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$A=`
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

}`;class e1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Sv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Bi({vertexShader:JA,fragmentShader:$A,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Aa(new $c(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t1 extends Br{constructor(e,i){super();const r=this;let l=null,c=1,d=null,p="local-floor",m=1,h=null,x=null,v=null,g=null,E=null,A=null;const L=typeof XRWebGLBinding<"u",y=new e1,S={},D=i.getContextAttributes();let F=null,C=null;const N=[],U=[],I=new St;let b=null,O=null;const G=new Ti;G.viewport=new rn;const W=new Ti;W.viewport=new rn;const K=[G,W],ue=new ly;let Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ve=N[se];return ve===void 0&&(ve=new yd,N[se]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(se){let ve=N[se];return ve===void 0&&(ve=new yd,N[se]=ve),ve.getGripSpace()},this.getHand=function(se){let ve=N[se];return ve===void 0&&(ve=new yd,N[se]=ve),ve.getHandSpace()};function B(se){const ve=U.indexOf(se.inputSource);if(ve===-1)return;const Ae=N[ve];Ae!==void 0&&(Ae.update(se.inputSource,se.frame,h||d),Ae.dispatchEvent({type:se.type,data:se.inputSource}))}function z(){l.removeEventListener("select",B),l.removeEventListener("selectstart",B),l.removeEventListener("selectend",B),l.removeEventListener("squeeze",B),l.removeEventListener("squeezestart",B),l.removeEventListener("squeezeend",B),l.removeEventListener("end",z),l.removeEventListener("inputsourceschange",te);for(let se=0;se<N.length;se++){const ve=U[se];ve!==null&&(U[se]=null,N[se].disconnect(ve))}Y=null,J=null,y.reset();for(const se in S)delete S[se];if(e.setRenderTarget(F),E=null,g=null,v=null,l=null,C=null,Xe.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(I.width,I.height,!1),O!==null){const se=O.camera;se.fov=O.fov,se.zoom=O.zoom,se.updateProjectionMatrix(),O=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){c=se,r.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){p=se,r.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||d},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return v===null&&L&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(se){if(l=se,l!==null){if(F=e.getRenderTarget(),l.addEventListener("select",B),l.addEventListener("selectstart",B),l.addEventListener("selectend",B),l.addEventListener("squeeze",B),l.addEventListener("squeezestart",B),l.addEventListener("squeezeend",B),l.addEventListener("end",z),l.addEventListener("inputsourceschange",te),D.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(I),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,et=null,He=null;D.depth&&(He=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=D.stencil?Nr:Ta,et=D.stencil?qo:Qi);const ot={colorFormat:i.RGBA8,depthFormat:He,scaleFactor:c};v=this.getBinding(),g=v.createProjectionLayer(ot),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Ii(g.textureWidth,g.textureHeight,{format:Pi,type:Ai,depthTexture:new Yo(g.textureWidth,g.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Ae={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),C=new Ii(E.framebufferWidth,E.framebufferHeight,{format:Pi,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(m),h=null,d=await l.requestReferenceSpace(p),Xe.setContext(l),Xe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function te(se){for(let ve=0;ve<se.removed.length;ve++){const Ae=se.removed[ve],et=U.indexOf(Ae);et>=0&&(U[et]=null,N[et].disconnect(Ae))}for(let ve=0;ve<se.added.length;ve++){const Ae=se.added[ve];let et=U.indexOf(Ae);if(et===-1){for(let ot=0;ot<N.length;ot++)if(ot>=U.length){U.push(Ae),et=ot;break}else if(U[ot]===null){U[ot]=Ae,et=ot;break}if(et===-1)break}const He=N[et];He&&He.connect(Ae)}}const ee=new ae,fe=new ae;function w(se,ve,Ae){ee.setFromMatrixPosition(ve.matrixWorld),fe.setFromMatrixPosition(Ae.matrixWorld);const et=ee.distanceTo(fe),He=ve.projectionMatrix.elements,ot=Ae.projectionMatrix.elements,Jt=He[14]/(He[10]-1),it=He[14]/(He[10]+1),_t=(He[9]+1)/He[5],Lt=(He[9]-1)/He[5],pt=(He[8]-1)/He[0],kt=(ot[8]+1)/ot[0],$t=Jt*pt,yn=Jt*kt,Xt=et/(-pt+kt),en=Xt*-pt;if(ve.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(en),se.translateZ(Xt),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),He[10]===-1)se.projectionMatrix.copy(ve.projectionMatrix),se.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const q=Jt+Xt,Ot=it+Xt,Dt=$t-en,P=yn+(et-en),M=_t*it/Ot*q,Q=Lt*it/Ot*q;se.projectionMatrix.makePerspective(Dt,P,M,Q,q,Ot),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function j(se,ve){ve===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ve.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(l===null)return;let ve=se.near,Ae=se.far;y.texture!==null&&(y.depthNear>0&&(ve=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),ue.near=W.near=G.near=ve,ue.far=W.far=G.far=Ae,(Y!==ue.near||J!==ue.far)&&(l.updateRenderState({depthNear:ue.near,depthFar:ue.far}),Y=ue.near,J=ue.far),ue.layers.mask=se.layers.mask|6,G.layers.mask=ue.layers.mask&-5,W.layers.mask=ue.layers.mask&-3;const et=se.parent,He=ue.cameras;j(ue,et);for(let ot=0;ot<He.length;ot++)j(He[ot],et);He.length===2?w(ue,G,W):ue.projectionMatrix.copy(G.projectionMatrix),O===null&&se.isPerspectiveCamera&&(O={camera:se,fov:se.fov,zoom:se.zoom}),pe(se,ue,et)};function pe(se,ve,Ae){Ae===null?se.matrix.copy(ve.matrixWorld):(se.matrix.copy(Ae.matrixWorld),se.matrix.invert(),se.matrix.multiply(ve.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ve.projectionMatrix),se.projectionMatrixInverse.copy(ve.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Uh*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return ue},this.getFoveation=function(){if(!(g===null&&E===null))return m},this.setFoveation=function(se){m=se,g!==null&&(g.fixedFoveation=se),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ue)},this.getCameraTexture=function(se){return S[se]};let be=null;function Le(se,ve){if(x=ve.getViewerPose(h||d),A=ve,x!==null){const Ae=x.views;E!==null&&(e.setRenderTargetFramebuffer(C,E.framebuffer),e.setRenderTarget(C));let et=!1;Ae.length!==ue.cameras.length&&(ue.cameras.length=0,et=!0);for(let it=0;it<Ae.length;it++){const _t=Ae[it];let Lt=null;if(E!==null)Lt=E.getViewport(_t);else{const kt=v.getViewSubImage(g,_t);Lt=kt.viewport,it===0&&(e.setRenderTargetTextures(C,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(C))}let pt=K[it];pt===void 0&&(pt=new Ti,pt.layers.enable(it),pt.viewport=new rn,K[it]=pt),pt.matrix.fromArray(_t.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(_t.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),it===0&&(ue.matrix.copy(pt.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale)),et===!0&&ue.cameras.push(pt)}const He=l.enabledFeatures;if(He&&He.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){v=r.getBinding();const it=v.getDepthInformation(Ae[0]);it&&it.isValid&&it.texture&&y.init(it,l.renderState)}if(He&&He.includes("camera-access")&&L){e.state.unbindTexture(),v=r.getBinding();for(let it=0;it<Ae.length;it++){const _t=Ae[it].camera;if(_t){let Lt=S[_t];Lt||(Lt=new Sv,S[_t]=Lt);const pt=v.getCameraImage(_t);Lt.sourceTexture=pt}}}}for(let Ae=0;Ae<N.length;Ae++){const et=U[Ae],He=N[Ae];et!==null&&He!==void 0&&He.update(et,ve,h||d)}be&&be(se,ve),ve.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ve}),A=null}const Xe=new bv;Xe.setAnimationLoop(Le),this.setAnimationLoop=function(se){be=se},this.dispose=function(){}}}const n1=new ln,Uv=new rt;Uv.set(-1,0,0,0,1,0,0,0,1);function i1(s,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,Mv(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,D,F,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(y,S):S.isMeshLambertMaterial?(c(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(y,S),v(y,S)):S.isMeshPhongMaterial?(c(y,S),x(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(y,S),g(y,S),S.isMeshPhysicalMaterial&&E(y,S,C)):S.isMeshMatcapMaterial?(c(y,S),A(y,S)):S.isMeshDepthMaterial?c(y,S):S.isMeshDistanceMaterial?(c(y,S),L(y,S)):S.isMeshNormalMaterial?c(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&p(y,S)):S.isPointsMaterial?m(y,S,D,F):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===jn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===jn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const D=e.get(S),F=D.envMap,C=D.envMapRotation;F&&(y.envMap.value=F,y.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(C)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Uv),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function p(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function m(y,S,D,F){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*D,y.scale.value=F*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function x(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function v(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function E(y,S,D){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===jn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function L(y,S){const D=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function a1(s,e,i,r){let l={},c={},d=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(C,N){const U=N.program;r.uniformBlockBinding(C,U)}function h(C,N){let U=l[C.id];U===void 0&&(y(C),U=x(C),l[C.id]=U,C.addEventListener("dispose",D));const I=N.program;r.updateUBOMapping(C,I);const b=e.render.frame;c[C.id]!==b&&(g(C),c[C.id]=b)}function x(C){const N=v();C.__bindingPointIndex=N;const U=s.createBuffer(),I=C.__size,b=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,I,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,U),U}function v(){for(let C=0;C<p;C++)if(d.indexOf(C)===-1)return d.push(C),C;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){const N=l[C.id],U=C.uniforms,I=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let b=0,O=U.length;b<O;b++){const G=U[b];if(Array.isArray(G))for(let W=0,K=G.length;W<K;W++)E(G[W],b,W,I);else E(G,b,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(C,N,U,I){if(L(C,N,U,I)===!0){const b=C.__offset,O=C.value;if(Array.isArray(O)){let G=0;for(let W=0;W<O.length;W++){const K=O[W],ue=S(K);A(K,C.__data,G),typeof K!="number"&&typeof K!="boolean"&&!K.isMatrix3&&!ArrayBuffer.isView(K)&&(G+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}}else A(O,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,C.__data)}}function A(C,N,U){typeof C=="number"||typeof C=="boolean"?N[0]=C:C.isMatrix3?(N[0]=C.elements[0],N[1]=C.elements[1],N[2]=C.elements[2],N[3]=0,N[4]=C.elements[3],N[5]=C.elements[4],N[6]=C.elements[5],N[7]=0,N[8]=C.elements[6],N[9]=C.elements[7],N[10]=C.elements[8],N[11]=0):ArrayBuffer.isView(C)?N.set(new C.constructor(C.buffer,C.byteOffset,N.length)):C.toArray(N,U)}function L(C,N,U,I){const b=C.value,O=N+"_"+U;if(I[O]===void 0)return typeof b=="number"||typeof b=="boolean"?I[O]=b:ArrayBuffer.isView(b)?I[O]=b.slice():I[O]=b.clone(),!0;{const G=I[O];if(typeof b=="number"||typeof b=="boolean"){if(G!==b)return I[O]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(G.equals(b)===!1)return G.copy(b),!0}}return!1}function y(C){const N=C.uniforms;let U=0;const I=16;for(let O=0,G=N.length;O<G;O++){const W=Array.isArray(N[O])?N[O]:[N[O]];for(let K=0,ue=W.length;K<ue;K++){const Y=W[K],J=Array.isArray(Y.value)?Y.value:[Y.value];for(let B=0,z=J.length;B<z;B++){const te=J[B],ee=S(te),fe=U%I,w=fe%ee.boundary,j=fe+w;U+=w,j!==0&&I-j<ee.storage&&(U+=I-j),Y.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=U,U+=ee.storage}}}const b=U%I;return b>0&&(U+=I-b),C.__size=U,C.__cache={},this}function S(C){const N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=48,N.storage=48):C.isMatrix4?(N.boundary=64,N.storage=64):C.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(N.boundary=16,N.storage=C.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",C),N}function D(C){const N=C.target;N.removeEventListener("dispose",D);const U=d.indexOf(N.__bindingPointIndex);d.splice(U,1),s.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function F(){for(const C in l)s.deleteBuffer(l[C]);d=[],l={},c={}}return{bind:m,update:h,dispose:F}}const r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function s1(){return Wi===null&&(Wi=new QM(r1,16,16,Pr,ji),Wi.name="DFG_LUT",Wi.minFilter=In,Wi.magFilter=In,Wi.wrapS=ya,Wi.wrapT=ya,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class o1{constructor(e={}){const{canvas:i=TM(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:E=Ai}=e;this.isWebGLRenderer=!0;let A;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=r.getContextAttributes().alpha}else A=d;const L=E,y=new Set([kh,Vh,Gh]),S=new Set([Ai,Qi,Wo,qo,Fh,Hh]),D=new Uint32Array(4),F=new Int32Array(4),C=new ae;let N=null,U=null;const I=[],b=[];let O=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let W=!1,K=null,ue=null,Y=null,J=null;this._outputColorSpace=bi;let B=0,z=0,te=null,ee=-1,fe=null;const w=new rn,j=new rn;let pe=null;const be=new bt(0);let Le=0,Xe=i.width,se=i.height,ve=1,Ae=null,et=null;const He=new rn(0,0,Xe,se),ot=new rn(0,0,Xe,se);let Jt=!1;const it=new _v;let _t=!1,Lt=!1;const pt=new ln,kt=new ae,$t=new rn,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function en(){return te===null?ve:1}let q=r;function Ot(T,V){return i.getContext(T,V)}let Dt,P,M,Q,le,me,Te,De,ge,_e,Re,Ge,Oe,Ue,Qe,je,tt,X,Ce,Se,we,Be,Ee;try{const T={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bh}`),i.addEventListener("webglcontextlost",zt,!1),i.addEventListener("webglcontextrestored",Tt,!1),i.addEventListener("webglcontextcreationerror",Vn,!1),q===null){const V="webgl2";if(q=Ot(V,T),q===null)throw Ot(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw i.removeEventListener("webglcontextlost",zt,!1),i.removeEventListener("webglcontextrestored",Tt,!1),i.removeEventListener("webglcontextcreationerror",Vn,!1),wt("WebGLRenderer: "+T.message),T}function Ke(){Dt=new sT(q),Dt.init(),we=new jA(q,Dt),P=new Qb(q,Dt,e,we),M=new KA(q,Dt),P.reversedDepthBuffer&&g&&M.buffers.depth.setReversed(!0),ue=q.createFramebuffer(),Y=q.createFramebuffer(),J=q.createFramebuffer(),Q=new cT(q),le=new PA,me=new QA(q,Dt,M,le,P,we,Q),Te=new rT(G),De=new fy(q),Be=new Zb(q,De),ge=new oT(q,De,Q,Be),_e=new fT(q,ge,De,Be,Q),X=new uT(q,P,me),Qe=new jb(le),Re=new OA(G,Te,Dt,P,Be,Qe),Ge=new i1(G,le),Oe=new BA,Ue=new kA(Dt),tt=new Yb(G,Te,M,_e,A,m),je=new ZA(G,_e,P),Ee=new a1(q,Q,P,M),Ce=new Kb(q,Dt,Q),Se=new lT(q,Dt,Q),Q.programs=Re.programs,G.capabilities=P,G.extensions=Dt,G.properties=le,G.renderLists=Oe,G.shadowMap=je,G.state=M,G.info=Q}L!==Ai&&(O=new hT(L,i.width,i.height,p,l,c));const We=new t1(G,q);this.xr=We,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const T=Dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T!==void 0&&(ve=T,this.setSize(Xe,se,!1))},this.getSize=function(T){return T.set(Xe,se)},this.setSize=function(T,V,de=!0){if(We.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=T,se=V,i.width=Math.floor(T*ve),i.height=Math.floor(V*ve),de===!0&&(i.style.width=T+"px",i.style.height=V+"px"),O!==null&&O.setSize(i.width,i.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Xe*ve,se*ve).floor()},this.setDrawingBufferSize=function(T,V,de){Xe=T,se=V,ve=de,i.width=Math.floor(T*de),i.height=Math.floor(V*de),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(L===Ai){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(He)},this.setViewport=function(T,V,de,ne){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,V,de,ne),M.viewport(w.copy(He).multiplyScalar(ve).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,V,de,ne){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,V,de,ne),M.scissor(j.copy(ot).multiplyScalar(ve).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){M.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){Ae=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,de=!0){let ne=0;if(T){let ie=!1;if(te!==null){const Pe=te.texture.format;ie=y.has(Pe)}if(ie){const Pe=te.texture.type,Ve=S.has(Pe),Ne=tt.getClearColor(),ze=tt.getClearAlpha(),Fe=Ne.r,st=Ne.g,ht=Ne.b;Ve?(D[0]=Fe,D[1]=st,D[2]=ht,D[3]=ze,q.clearBufferuiv(q.COLOR,0,D)):(F[0]=Fe,F[1]=st,F[2]=ht,F[3]=ze,q.clearBufferiv(q.COLOR,0,F))}else ne|=q.COLOR_BUFFER_BIT}V&&(ne|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ne|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&q.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),K=T},this.dispose=function(){i.removeEventListener("webglcontextlost",zt,!1),i.removeEventListener("webglcontextrestored",Tt,!1),i.removeEventListener("webglcontextcreationerror",Vn,!1),tt.dispose(),Oe.dispose(),Ue.dispose(),le.dispose(),Te.dispose(),_e.dispose(),Be.dispose(),Ee.dispose(),Re.dispose(),We.dispose(),We.removeEventListener("sessionstart",cn),We.removeEventListener("sessionend",An),kn.stop()};function zt(T){T.preventDefault(),K0("WebGLRenderer: Context Lost."),W=!0}function Tt(){K0("WebGLRenderer: Context Restored."),W=!1;const T=Q.autoReset,V=je.enabled,de=je.autoUpdate,ne=je.needsUpdate,ie=je.type;Ke(),Q.autoReset=T,je.enabled=V,je.autoUpdate=de,je.needsUpdate=ne,je.type=ie}function Vn(T){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ei(T){const V=T.target;V.removeEventListener("dispose",ei),Fs(V)}function Fs(T){Hs(T),le.remove(T)}function Hs(T){const V=le.get(T).programs;V!==void 0&&(V.forEach(function(de){Re.releaseProgram(de)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,de,ne,ie,Pe){V===null&&(V=yn);const Ve=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=wa(T,V,de,ne,ie);M.setMaterial(ne,Ve);let ze=de.index,Fe=1;if(ne.wireframe===!0){if(ze=ge.getWireframeAttribute(de),ze===void 0)return;Fe=2}const st=de.drawRange,ht=de.attributes.position;let qe=st.start*Fe,At=(st.start+st.count)*Fe;Pe!==null&&(qe=Math.max(qe,Pe.start*Fe),At=Math.min(At,(Pe.start+Pe.count)*Fe)),ze!==null?(qe=Math.max(qe,0),At=Math.min(At,ze.count)):ht!=null&&(qe=Math.max(qe,0),At=Math.min(At,ht.count));const Yt=At-qe;if(Yt<0||Yt===1/0)return;Be.setup(ie,ne,Ne,de,ze);let Wt,ut=Ce;if(ze!==null&&(Wt=De.get(ze),ut=Se,ut.setIndex(Wt)),ie.isMesh)ne.wireframe===!0?(M.setLineWidth(ne.wireframeLinewidth*en()),ut.setMode(q.LINES)):ut.setMode(q.TRIANGLES);else if(ie.isLine){let fn=ne.linewidth;fn===void 0&&(fn=1),M.setLineWidth(fn*en()),ie.isLineSegments?ut.setMode(q.LINES):ie.isLineLoop?ut.setMode(q.LINE_LOOP):ut.setMode(q.LINE_STRIP)}else ie.isPoints?ut.setMode(q.POINTS):ie.isSprite&&ut.setMode(q.TRIANGLES);if(ie.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))ut.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const fn=ie._multiDrawStarts,ke=ie._multiDrawCounts,vn=ie._multiDrawCount,ft=ze?De.get(ze).bytesPerElement:1,Bn=le.get(ne).currentProgram.getUniforms();for(let ti=0;ti<vn;ti++)Bn.setValue(q,"_gl_DrawID",ti),ut.render(fn[ti]/ft,ke[ti])}else if(ie.isInstancedMesh)ut.renderInstances(qe,Yt,ie.count);else if(de.isInstancedBufferGeometry){const fn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,ke=Math.min(de.instanceCount,fn);ut.renderInstances(qe,Yt,ke)}else ut.render(qe,Yt)};function Gs(T,V,de,ne){K!==null&&T.isNodeMaterial&&K.setObject(ne,T),_t===!0&&Qe.setState(T,de,!1),T.transparent===!0&&T.side===Ma&&T.forceSinglePass===!1?(T.side=jn,T.needsUpdate=!0,Ca(T,V,ne),T.side=Lr,T.needsUpdate=!0,Ca(T,V,ne),T.side=Ma):Ca(T,V,ne)}this.compile=function(T,V,de=null){de===null&&(de=T),K!==null&&K.renderStart(T,V,de),U=Ue.get(de),U.init(V),b.push(U),de.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(U.pushLight(ie),ie.castShadow&&U.pushShadow(ie))}),T!==de&&T.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(U.pushLight(ie),ie.castShadow&&U.pushShadow(ie))}),U.setupLights(),K!==null&&K.updateLights(U.state.lightsArray),Lt=this.localClippingEnabled,_t=Qe.init(this.clippingPlanes,Lt),_t===!0&&Qe.setGlobalState(this.clippingPlanes,V),K!==null&&je.render(U.state.shadowsArray,de,V);const ne=new Set;return T.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){const Ne=Pe[Ve];Gs(Ne,de,V,ie),ne.add(Ne)}else Gs(Pe,de,V,ie),ne.add(Pe)}),U=b.pop(),K!==null&&K.renderEnd(),ne},this.compileAsync=function(T,V,de=null){const ne=this.compile(T,V,de);return new Promise(ie=>{function Pe(){if(ne.forEach(function(Ve){const ze=le.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&ne.delete(Ve)}),ne.size===0){ie(T);return}setTimeout(Pe,10)}Dt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let zr=null;function zi(T){zr&&zr(T)}function cn(){kn.stop()}function An(){kn.start()}const kn=new bv;kn.setAnimationLoop(zi),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(T){zr=T,We.setAnimationLoop(T),T===null?kn.stop():kn.start()},We.addEventListener("sessionstart",cn),We.addEventListener("sessionend",An),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;K!==null&&K.renderStart(T,V);const de=We.enabled===!0&&We.isPresenting===!0,ne=O!==null&&(te===null||de)&&O.begin(G,te);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(V),V=We.getCamera()),T.isScene===!0&&T.onBeforeRender(G,T,V,te),U=Ue.get(T,b.length),U.init(V),U.state.textureUnits=me.getTextureUnits(),b.push(U),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),it.setFromProjectionMatrix(pt,Zi,V.reversedDepth),Lt=this.localClippingEnabled,_t=Qe.init(this.clippingPlanes,Lt),N=Oe.get(T,I.length),N.init(),I.push(N),We.enabled===!0&&We.isPresenting===!0){const Ve=G.xr.getDepthSensingMesh();Ve!==null&&or(Ve,V,-1/0,G.sortObjects)}or(T,V,0,G.sortObjects),N.finish(),K!==null&&K.updateLights(U.state.lightsArray),G.sortObjects===!0&&N.sort(Ae,et),Xt=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Xt&&tt.addToRenderList(N,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_t===!0&&Qe.beginShadows();const ie=U.state.shadowsArray;if(je.render(ie,T,V),_t===!0&&Qe.endShadows(),(ne&&O.hasRenderPass())===!1){const Ve=N.opaque,Ne=N.transmissive;if(U.setupLights(),V.isArrayCamera){const ze=V.cameras;if(Ne.length>0)for(let Fe=0,st=ze.length;Fe<st;Fe++){const ht=ze[Fe];$o(Ve,Ne,T,ht)}Xt&&tt.render(T);for(let Fe=0,st=ze.length;Fe<st;Fe++){const ht=ze[Fe];Jo(N,T,ht,ht.viewport)}}else Ne.length>0&&$o(Ve,Ne,T,V),Xt&&tt.render(T),Jo(N,T,V)}te!==null&&z===0&&(me.updateMultisampleRenderTarget(te),me.updateRenderTargetMipmap(te)),ne&&O.end(G),T.isScene===!0&&T.onAfterRender(G,T,V),Be.resetDefaultState(),ee=-1,fe=null,b.pop(),b.length>0?(U=b[b.length-1],me.setTextureUnits(U.state.textureUnits),_t===!0&&Qe.setGlobalState(G.clippingPlanes,U.state.camera)):U=null,I.pop(),I.length>0?N=I[I.length-1]:N=null,K!==null&&K.renderEnd()};function or(T,V,de,ne){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)de=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)U.pushLightProbeGrid(T);else if(T.isLight)U.pushLight(T),T.castShadow&&U.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(it)){ne&&$t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);const Ve=_e.update(T),Ne=T.material;Ne.visible&&N.push(T,Ve,Ne,de,$t.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(it))){const Ve=_e.update(T),Ne=T.material;if(ne&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$t.copy(T.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),$t.copy(Ve.boundingSphere.center)),$t.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(Ne)){const ze=Ve.groups;for(let Fe=0,st=ze.length;Fe<st;Fe++){const ht=ze[Fe],qe=Ne[ht.materialIndex];qe&&qe.visible&&N.push(T,Ve,qe,de,$t.z,ht,V)}}else Ne.visible&&N.push(T,Ve,Ne,de,$t.z,null,V)}}const Pe=T.children;for(let Ve=0,Ne=Pe.length;Ve<Ne;Ve++)or(Pe[Ve],V,de,ne)}function Jo(T,V,de,ne){const{opaque:ie,transmissive:Pe,transparent:Ve}=T;U.setupLightsView(de),_t===!0&&Qe.setGlobalState(G.clippingPlanes,de),ne&&M.viewport(w.copy(ne)),ie.length>0&&lr(ie,V,de),Pe.length>0&&lr(Pe,V,de),Ve.length>0&&lr(Ve,V,de),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function $o(T,V,de,ne){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[ne.id]===void 0){const qe=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[ne.id]=new Ii(1,1,{generateMipmaps:!0,type:qe?ji:Ai,minFilter:Ur,samples:Math.max(4,P.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Pe=U.state.transmissionRenderTarget[ne.id],Ve=ne.viewport||w;Pe.setSize(Ve.z*G.transmissionResolutionScale,Ve.w*G.transmissionResolutionScale);const Ne=G.getRenderTarget(),ze=G.getActiveCubeFace(),Fe=G.getActiveMipmapLevel();G.setRenderTarget(Pe),G.getClearColor(be),Le=G.getClearAlpha(),Le<1&&G.setClearColor(16777215,.5),G.clear(),Xt&&tt.render(de);const st=G.toneMapping;G.toneMapping=Ki;const ht=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),U.setupLightsView(ne),_t===!0&&Qe.setGlobalState(G.clippingPlanes,ne),lr(T,de,ne),me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let At=0,Yt=V.length;At<Yt;At++){const Wt=V[At],{object:ut,geometry:fn,material:ke,group:vn}=Wt;if(ke.side===Ma&&ut.layers.test(ne.layers)){const ft=ke.side;ke.side=jn,ke.needsUpdate=!0,Ra(ut,de,ne,fn,ke,vn),ke.side=ft,ke.needsUpdate=!0,qe=!0}}qe===!0&&(me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe))}G.setRenderTarget(Ne,ze,Fe),G.setClearColor(be,Le),ht!==void 0&&(ne.viewport=ht),G.toneMapping=st}function lr(T,V,de){const ne=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,Pe=T.length;ie<Pe;ie++){const Ve=T[ie],{object:Ne,geometry:ze,group:Fe}=Ve;let st=Ve.material;st.allowOverride===!0&&ne!==null&&(st=ne),Ne.layers.test(de.layers)&&Ra(Ne,V,de,ze,st,Fe)}}function Ra(T,V,de,ne,ie,Pe){K!==null&&ie.isNodeMaterial&&K.setObject(T,ie),T.onBeforeRender(G,V,de,ne,ie,Pe),T.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(G,V,de,ne,T,Pe),ie.transparent===!0&&ie.side===Ma&&ie.forceSinglePass===!1?(ie.side=jn,ie.needsUpdate=!0,G.renderBufferDirect(de,V,ne,ie,T,Pe),ie.side=Lr,ie.needsUpdate=!0,G.renderBufferDirect(de,V,ne,ie,T,Pe),ie.side=Ma):G.renderBufferDirect(de,V,ne,ie,T,Pe),T.onAfterRender(G,V,de,ne,ie,Pe)}function Ca(T,V,de){V.isScene!==!0&&(V=yn);const ne=le.get(T),ie=U.state.lights,Pe=U.state.shadowsArray,Ve=ie.state.version,Ne=Re.getParameters(T,ie.state,Pe,V,de,U.state.lightProbeGridArray),ze=Re.getProgramCacheKey(Ne);let Fe=ne.programs;ne.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;const st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ne.envMap=Te.get(T.envMap||ne.environment,st),ne.envMapRotation=ne.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",ei),Fe=new Map,ne.programs=Fe);let ht=Fe.get(ze);if(ht!==void 0){if(ne.currentProgram===ht&&ne.lightsStateVersion===Ve)return $i(T,Ne),ht}else Ne.uniforms=Re.getUniforms(T),K!==null&&T.isNodeMaterial&&K.build(T,de,Ne),T.onBeforeCompile(Ne,G),ht=Re.acquireProgram(Ne,ze),Fe.set(ze,ht),ne.uniforms=Ne.uniforms;const qe=ne.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=Qe.uniform),$i(T,Ne),ne.needsLights=el(T),ne.lightsStateVersion=Ve,ne.needsLights&&(qe.ambientLightColor.value=ie.state.ambient,qe.lightProbe.value=ie.state.probe,qe.sunLights.value=ie.state.sun,qe.sunLightShadows.value=ie.state.sunShadow,qe.directionalLights.value=ie.state.directional,qe.directionalLightShadows.value=ie.state.directionalShadow,qe.spotLights.value=ie.state.spot,qe.spotLightShadows.value=ie.state.spotShadow,qe.rectAreaLights.value=ie.state.rectArea,qe.ltc_1.value=ie.state.rectAreaLTC1,qe.ltc_2.value=ie.state.rectAreaLTC2,qe.pointLights.value=ie.state.point,qe.pointLightShadows.value=ie.state.pointShadow,qe.hemisphereLights.value=ie.state.hemi,qe.sunShadowMatrix.value=ie.state.sunShadowMatrix,qe.sunShadowCascade.value=ie.state.sunShadowCascade,qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,qe.spotLightMatrix.value=ie.state.spotLightMatrix,qe.spotLightMap.value=ie.state.spotLightMap,qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=U.state.lightProbeGridArray.length>0,ne.currentProgram=ht,ne.uniformsList=null,ht}function Ji(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=kc.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function $i(T,V){const de=le.get(T);de.outputColorSpace=V.outputColorSpace,de.batching=V.batching,de.batchingColor=V.batchingColor,de.instancing=V.instancing,de.instancingColor=V.instancingColor,de.instancingMorph=V.instancingMorph,de.skinning=V.skinning,de.morphTargets=V.morphTargets,de.morphNormals=V.morphNormals,de.morphColors=V.morphColors,de.morphTargetsCount=V.morphTargetsCount,de.numClippingPlanes=V.numClippingPlanes,de.numIntersection=V.numClipIntersection,de.vertexAlphas=V.vertexAlphas,de.vertexTangents=V.vertexTangents,de.toneMapping=V.toneMapping}function cr(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;C.setFromMatrixPosition(V.matrixWorld);for(let de=0,ne=T.length;de<ne;de++){const ie=T[de];if(ie.texture!==null&&ie.boundingBox.containsPoint(C))return ie}return null}function wa(T,V,de,ne,ie){V.isScene!==!0&&(V=yn),me.resetTextureUnits();const Pe=V.fog,Ve=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,Ne=te===null?G.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:yt.workingColorSpace,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Fe=Te.get(ne.envMap||Ve,ze),st=ne.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ht=!!de.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!de.morphAttributes.position,At=!!de.morphAttributes.normal,Yt=!!de.morphAttributes.color;let Wt=Ki;ne.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Wt=G.toneMapping);const ut=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,fn=ut!==void 0?ut.length:0,ke=le.get(ne),vn=U.state.lights;if(_t===!0&&(Lt===!0||T!==fe)){const Ft=T===fe&&ne.id===ee;Qe.setState(ne,T,Ft)}let ft=!1;ne.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==vn.state.version||ke.outputColorSpace!==Ne||ie.isBatchedMesh&&ke.batching===!1||!ie.isBatchedMesh&&ke.batching===!0||ie.isBatchedMesh&&ke.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ke.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ke.instancing===!1||!ie.isInstancedMesh&&ke.instancing===!0||ie.isSkinnedMesh&&ke.skinning===!1||!ie.isSkinnedMesh&&ke.skinning===!0||ie.isInstancedMesh&&ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ke.instancingMorph===!1&&ie.morphTexture!==null||ke.envMap!==Fe||ne.fog===!0&&ke.fog!==Pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Qe.numPlanes||ke.numIntersection!==Qe.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==ht||ke.morphTargets!==qe||ke.morphNormals!==At||ke.morphColors!==Yt||ke.toneMapping!==Wt||ke.morphTargetsCount!==fn||!!ke.lightProbeGrid!=U.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,ke.__version=ne.version);let Bn=ke.currentProgram;ft===!0&&(Bn=Ca(ne,V,ie),K&&ne.isNodeMaterial&&K.onUpdateProgram(ne,Bn,ke));let ti=!1,zn=!1,Da=!1;const Ut=Bn.getUniforms(),Qt=ke.uniforms;if(M.useProgram(Bn.program)&&(ti=!0,zn=!0,Da=!0),ne.id!==ee&&(ee=ne.id,zn=!0),ke.needsLights){const Ft=cr(U.state.lightProbeGridArray,ie);ke.lightProbeGrid!==Ft&&(ke.lightProbeGrid=Ft,zn=!0)}if(ti||fe!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ut.setValue(q,"projectionMatrix",T.projectionMatrix),Ut.setValue(q,"viewMatrix",T.matrixWorldInverse);const Fi=Ut.map.cameraPosition;Fi!==void 0&&Fi.setValue(q,kt.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&Ut.setValue(q,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ut.setValue(q,"isOrthographic",T.isOrthographicCamera===!0),fe!==T&&(fe=T,zn=!0,Da=!0)}if(ke.needsLights&&(vn.state.sunShadowMap.length>0&&Ut.setValue(q,"sunShadowMap",vn.state.sunShadowMap,me),vn.state.directionalShadowMap.length>0&&Ut.setValue(q,"directionalShadowMap",vn.state.directionalShadowMap,me),vn.state.spotShadowMap.length>0&&Ut.setValue(q,"spotShadowMap",vn.state.spotShadowMap,me),vn.state.pointShadowMap.length>0&&Ut.setValue(q,"pointShadowMap",vn.state.pointShadowMap,me)),ie.isSkinnedMesh){Ut.setOptional(q,ie,"bindMatrix"),Ut.setOptional(q,ie,"bindMatrixInverse");const Ft=ie.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Ut.setValue(q,"boneTexture",Ft.boneTexture,me))}ie.isBatchedMesh&&(Ut.setOptional(q,ie,"batchingTexture"),Ut.setValue(q,"batchingTexture",ie._matricesTexture,me),Ut.setOptional(q,ie,"batchingIdTexture"),Ut.setValue(q,"batchingIdTexture",ie._indirectTexture,me),Ut.setOptional(q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ut.setValue(q,"batchingColorTexture",ie._colorsTexture,me));const hi=de.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&X.update(ie,de,Bn),(zn||ke.receiveShadow!==ie.receiveShadow)&&(ke.receiveShadow=ie.receiveShadow,Ut.setValue(q,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(Qt.envMapIntensity.value=V.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=s1()),zn){if(Ut.setValue(q,"toneMappingExposure",G.toneMappingExposure),ke.needsLights&&un(Qt,Da),Pe&&ne.fog===!0&&Ge.refreshFogUniforms(Qt,Pe),Ge.refreshMaterialUniforms(Qt,ne,ve,se,U.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.lightProbeGrid){const Ft=ke.lightProbeGrid;Qt.probesSH.value=Ft.texture,Qt.probesMin.value.copy(Ft.boundingBox.min),Qt.probesMax.value.copy(Ft.boundingBox.max),Qt.probesResolution.value.copy(Ft.resolution)}kc.upload(q,Ji(ke),Qt,me)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(kc.upload(q,Ji(ke),Qt,me),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ut.setValue(q,"center",ie.center),Ut.setValue(q,"modelViewMatrix",ie.modelViewMatrix),Ut.setValue(q,"normalMatrix",ie.normalMatrix),Ut.setValue(q,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){const Ft=ne.uniformsGroups;for(let Fi=0,Ci=Ft.length;Fi<Ci;Fi++){const pi=Ft[Fi];Ee.update(pi,Bn),Ee.bind(pi,Bn)}}return Bn}function un(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function el(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(T,V,de){const ne=le.get(T);ne.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(T.texture).__webglTexture=V,le.get(T.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:de,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){const de=le.get(T);de.__webglFramebuffer=V,de.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,de=0){te=T,B=V,z=de;let ne=null,ie=!1,Pe=!1;if(T){const Ne=le.get(T);if(Ne.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(q.FRAMEBUFFER,Ne.__webglFramebuffer),w.copy(T.viewport),j.copy(T.scissor),pe=T.scissorTest,M.viewport(w),M.scissor(j),M.setScissorTest(pe),ee=-1;return}else if(Ne.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Ne.__hasExternalTextures)me.rebindTextures(T,le.get(T.texture).__webglTexture,le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const st=T.depthTexture;if(Ne.__boundDepthTexture!==st){if(st!==null&&le.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}const ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Pe=!0);const Fe=le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[V])?ne=Fe[V][de]:ne=Fe[V],ie=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?ne=le.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?ne=Fe[de]:ne=Fe,w.copy(T.viewport),j.copy(T.scissor),pe=T.scissorTest}else w.copy(He).multiplyScalar(ve).floor(),j.copy(ot).multiplyScalar(ve).floor(),pe=Jt;if(de!==0&&(ne=ue),M.bindFramebuffer(q.FRAMEBUFFER,ne)&&M.drawBuffers(T,ne),M.viewport(w),M.scissor(j),M.setScissorTest(pe),ie){const Ne=le.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,de)}else if(Pe){const Ne=V;for(let ze=0;ze<T.textures.length;ze++){const Fe=le.get(T.textures[ze]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ze,Fe.__webglTexture,de,Ne)}}else if(T!==null&&de!==0){const Ne=le.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ne.__webglTexture,de)}ee=-1};function Vs(T){const V=le.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=P.textureFormatReadable(T.format),V.__typeReadable=P.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,de,ne,ie,Pe,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),ze){M.bindFramebuffer(q.FRAMEBUFFER,ze);try{const Fe=T.textures[Ne],st=Fe.format,ht=Fe.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);const qe=Vs(Fe);if(qe.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-ne&&de>=0&&de<=T.height-ie&&q.readPixels(V,de,ne,ie,we.convert(st),we.convert(ht),Pe)}finally{const Fe=te!==null?le.get(te).__webglFramebuffer:null;M.bindFramebuffer(q.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,V,de,ne,ie,Pe,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),ze)if(V>=0&&V<=T.width-ne&&de>=0&&de<=T.height-ie){M.bindFramebuffer(q.FRAMEBUFFER,ze);const Fe=T.textures[Ne],st=Fe.format,ht=Fe.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);const qe=Vs(Fe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const At=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,At),q.bufferData(q.PIXEL_PACK_BUFFER,Pe.byteLength,q.STREAM_READ),q.readPixels(V,de,ne,ie,we.convert(st),we.convert(ht),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Yt=te!==null?le.get(te).__webglFramebuffer:null;M.bindFramebuffer(q.FRAMEBUFFER,Yt);const Wt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await AM(q,Wt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,At),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Pe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(At),q.deleteSync(Wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,de=0){const ne=Math.pow(2,-de),ie=Math.floor(T.image.width*ne),Pe=Math.floor(T.image.height*ne),Ve=V!==null?V.x:0,Ne=V!==null?V.y:0;me.setTexture2D(T,0),q.copyTexSubImage2D(q.TEXTURE_2D,de,0,0,Ve,Ne,ie,Pe),M.unbindTexture()},this.copyTextureToTexture=function(T,V,de=null,ne=null,ie=0,Pe=0){let Ve,Ne,ze,Fe,st,ht,qe,At,Yt;const Wt=T.isCompressedTexture?T.mipmaps[Pe]:T.image;if(de!==null)Ve=de.max.x-de.min.x,Ne=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,Fe=de.min.x,st=de.min.y,ht=de.isBox3?de.min.z:0;else{const Qt=Math.pow(2,-ie);Ve=Math.floor(Wt.width*Qt),Ne=Math.floor(Wt.height*Qt),T.isDataArrayTexture?ze=Wt.depth:T.isData3DTexture?ze=Math.floor(Wt.depth*Qt):ze=1,Fe=0,st=0,ht=0}ne!==null?(qe=ne.x,At=ne.y,Yt=ne.z):(qe=0,At=0,Yt=0);const ut=we.convert(V.format),fn=we.convert(V.type);let ke;V.isData3DTexture?(me.setTexture3D(V,0),ke=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(me.setTexture2DArray(V,0),ke=q.TEXTURE_2D_ARRAY):(me.setTexture2D(V,0),ke=q.TEXTURE_2D),M.activeTexture(q.TEXTURE0),M.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),M.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),M.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);const vn=M.getParameter(q.UNPACK_ROW_LENGTH),ft=M.getParameter(q.UNPACK_IMAGE_HEIGHT),Bn=M.getParameter(q.UNPACK_SKIP_PIXELS),ti=M.getParameter(q.UNPACK_SKIP_ROWS),zn=M.getParameter(q.UNPACK_SKIP_IMAGES);M.pixelStorei(q.UNPACK_ROW_LENGTH,Wt.width),M.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Wt.height),M.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),M.pixelStorei(q.UNPACK_SKIP_ROWS,st),M.pixelStorei(q.UNPACK_SKIP_IMAGES,ht);const Da=T.isDataArrayTexture||T.isData3DTexture,Ut=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){const Qt=le.get(T),hi=le.get(V),Ft=le.get(Qt.__renderTarget),Fi=le.get(hi.__renderTarget);M.bindFramebuffer(q.READ_FRAMEBUFFER,Ft.__webglFramebuffer),M.bindFramebuffer(q.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Ci=0;Ci<ze;Ci++)Da&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,le.get(T).__webglTexture,ie,ht+Ci),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,le.get(V).__webglTexture,Pe,Yt+Ci)),q.blitFramebuffer(Fe,st,Ve,Ne,qe,At,Ve,Ne,q.DEPTH_BUFFER_BIT,q.NEAREST);M.bindFramebuffer(q.READ_FRAMEBUFFER,null),M.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||T.isRenderTargetTexture||le.has(T)){const Qt=le.get(T),hi=le.get(V);M.bindFramebuffer(q.READ_FRAMEBUFFER,Y),M.bindFramebuffer(q.DRAW_FRAMEBUFFER,J);for(let Ft=0;Ft<ze;Ft++)Da?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qt.__webglTexture,ie,ht+Ft):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Qt.__webglTexture,ie),Ut?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hi.__webglTexture,Pe,Yt+Ft):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hi.__webglTexture,Pe),ie!==0?q.blitFramebuffer(Fe,st,Ve,Ne,qe,At,Ve,Ne,q.COLOR_BUFFER_BIT,q.NEAREST):Ut?q.copyTexSubImage3D(ke,Pe,qe,At,Yt+Ft,Fe,st,Ve,Ne):q.copyTexSubImage2D(ke,Pe,qe,At,Fe,st,Ve,Ne);M.bindFramebuffer(q.READ_FRAMEBUFFER,null),M.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ut?T.isDataTexture||T.isData3DTexture?q.texSubImage3D(ke,Pe,qe,At,Yt,Ve,Ne,ze,ut,fn,Wt.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(ke,Pe,qe,At,Yt,Ve,Ne,ze,ut,Wt.data):q.texSubImage3D(ke,Pe,qe,At,Yt,Ve,Ne,ze,ut,fn,Wt):T.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Pe,qe,At,Ve,Ne,ut,fn,Wt.data):T.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Pe,qe,At,Wt.width,Wt.height,ut,Wt.data):q.texSubImage2D(q.TEXTURE_2D,Pe,qe,At,Ve,Ne,ut,fn,Wt);M.pixelStorei(q.UNPACK_ROW_LENGTH,vn),M.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ft),M.pixelStorei(q.UNPACK_SKIP_PIXELS,Bn),M.pixelStorei(q.UNPACK_SKIP_ROWS,ti),M.pixelStorei(q.UNPACK_SKIP_IMAGES,zn),Pe===0&&V.generateMipmaps&&q.generateMipmap(ke),M.unbindTexture()},this.initRenderTarget=function(T){le.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){B=0,z=0,te=null,M.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),i.unpackColorSpace=yt._getUnpackColorSpace()}}const Ps=Math.PI*2,an=Math.random,Tn=s=>(an()-.5)*s,l1=s=>{const e=Math.sin(s*12.9898)*43758.5453;return e-Math.floor(e)},Kh=([s,e,i],r)=>[s,e*Math.cos(r)-i*Math.sin(r),e*Math.sin(r)+i*Math.cos(r)],c1=([s,e,i],r)=>[s*Math.cos(r)-e*Math.sin(r),s*Math.sin(r)+e*Math.cos(r),i];function u1(s,e){const i=Math.floor(e*.82);if(s<i){const d=1-2*(s+.5)/i,p=Math.sqrt(1-d*d),m=s*2.399963,h=2.3+Tn(.05);return[Math.cos(m)*p*h,d*h,Math.sin(m)*p*h]}const r=1.5*Math.cbrt(an()),l=an()*Ps,c=Math.acos(2*an()-1);return[r*Math.sin(c)*Math.cos(l),r*Math.cos(c),r*Math.sin(c)*Math.sin(l)]}function f1(s){const e=an(),i=(e-.5)*6.4,r=e*Ps*2.6;let l;if(s%11===0){const c=an()*2-1;l=[Math.cos(r)*1.3*c,i,Math.sin(r)*1.3*c]}else{const c=r+s%2*Math.PI;l=[Math.cos(c)*1.3+Tn(.08),i+Tn(.05),Math.sin(c)*1.3+Tn(.08)]}return c1(l,.9)}function d1(s){const i=[-3.8,-1.3,-1.2],r=[3.8,1.3,.4],l=h=>i.map((x,v)=>x+(r[v]-x)*h);if(s%4===0){const h=l(an());return[h[0]+Tn(.04),h[1]+Tn(.04),h[2]+Tn(.04)]}const c=s%5,d=l(c/4),p=an()*Ps,m=.42+c*.1+Tn(.04);return s%9===0?[d[0]+Tn(.12),d[1]+Tn(.12),d[2]+Tn(.12)]:[d[0]+Tn(.03),d[1]+Math.cos(p)*m,d[2]+Math.sin(p)*m]}function h1(){const s=an()*Ps,e=Math.cos(3*s)+2,i=[e*Math.cos(2*s)*.78,e*Math.sin(2*s)*.78,-Math.sin(3*s)*.78],r=an()*Ps,l=Math.acos(2*an()-1),c=.2*Math.sqrt(an());return[i[0]+c*Math.sin(l)*Math.cos(r),i[1]+c*Math.cos(l),i[2]+c*Math.sin(l)*Math.sin(r)]}function p1(s,e){const i=Math.ceil(Math.sqrt(e*1.8)),r=Math.ceil(e/i),l=(s%i/i-.5)*9.5,c=(Math.floor(s/i)/r-.5)*5,d=Math.sin(l*1.1)*Math.cos(c*1.3)*.65;return Kh([l,d-.2,c],.65)}function m1(){const i=Math.floor(an()*40*7),r=i%40,l=Math.floor(i/40),c=l1(i+7),d=c<.3?.04:c*c*1.6,p=.21,m=[(r-39/2)*p+Tn(.14),(6/2-l)*p+Tn(.14),an()*d];return Kh(m,-.95)}const Xd=new $M(new Zh(2.3,1)).attributes.position.array;function g1(s){const e=Xd.length/6,i=s%e,r=Xd.subarray(i*6,i*6+3),l=Xd.subarray(i*6+3,i*6+6),c=s%7===0?an()<.5?0:1:an(),d=s%7===0?.1:.03;return[r[0]+(l[0]-r[0])*c+Tn(d),r[1]+(l[1]-r[1])*c+Tn(d),r[2]+(l[2]-r[2])*c+Tn(d)]}function _1(s){const e=Math.pow(an(),.75)*3.8,i=s%3/3*Ps,r=e*1.15,l=Math.pow(an(),3)*(an()<.5?1:-1)*.5*(1+e*.2),c=[Math.cos(i+r)*e+l,Math.pow(an(),3)*(an()<.5?1:-1)*.3,Math.sin(i+r)*e+Tn(.4)*Math.pow(an(),2)];return Kh(c,1.05)}const Ph=[u1,f1,d1,h1,p1,m1,g1,_1];function v1(s){return Ph.map(e=>{const i=new Float32Array(s*3);for(let r=0;r<s;r++){const[l,c,d]=e(r,s);i[r*3]=l,i[r*3+1]=c,i[r*3+2]=d}return i})}const x1=`
  attribute vec3 s1;
  attribute vec3 s2;
  attribute vec3 s3;
  attribute vec3 s4;
  attribute vec3 s5;
  attribute vec3 s6;
  attribute vec3 s7;
  attribute float aRnd;

  uniform float uTime;
  uniform float uMorph;
  uniform float uScatter;
  uniform float uSize;
  uniform float uPixel;
  uniform vec3  uMouse;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;

  varying vec3  vColor;
  varying float vAlpha;

  float stage(float k) {
    // cada partícula sai com um pequeno atraso próprio -> transição orgânica
    return smoothstep(0.0, 1.0, clamp((uMorph - k) * 1.6 - aRnd * 0.6, 0.0, 1.0));
  }

  void main() {
    vec3 p = position;
    p = mix(p, s1, stage(0.0));
    p = mix(p, s2, stage(1.0));
    p = mix(p, s3, stage(2.0));
    p = mix(p, s4, stage(3.0));
    p = mix(p, s5, stage(4.0));
    p = mix(p, s6, stage(5.0));
    p = mix(p, s7, stage(6.0));

    // respiração + explosão com a velocidade do scroll
    p += 0.04 * sin(uTime * (0.6 + aRnd) + p.yzx * 2.5);
    p *= 1.0 + uScatter * (0.25 + aRnd * 0.6);

    vec4 wp = modelMatrix * vec4(p, 1.0);

    // repulsão pelo mouse
    vec2 dir = wp.xy - uMouse.xy;
    float d = length(dir);
    float push = 1.0 - smoothstep(0.0, 1.4, d);
    wp.xy += normalize(dir + 0.0001) * push * 0.7;
    wp.z  += push * 0.6;

    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (0.45 + aRnd * 0.9) / -mv.z;

    float t = fract(aRnd + p.y * 0.08 + uTime * 0.03);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.8, t));
    col = mix(col, uColorC, step(0.965, aRnd));
    vColor = col + push * 0.6;
    vAlpha = 0.55 + 0.45 * sin(uTime * 1.5 + aRnd * 40.0);
  }
`,S1=`
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 1.7);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;function M1(){const s=_n.useRef(null);return _n.useEffect(()=>{const e=s.current,i=window.matchMedia("(max-width: 720px)").matches,r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let l;try{l=new o1({canvas:e,alpha:!0,antialias:!1,powerPreference:"high-performance"})}catch{e.style.display="none";return}l.setPixelRatio(Math.min(window.devicePixelRatio,2));const c=new VM,d=new Ti(55,1,.1,100),p=i?6e3:14e3,m=v1(p),h=new $n;h.setAttribute("position",new fi(m[0],3));for(let z=1;z<Ph.length;z++)h.setAttribute(`s${z}`,new fi(m[z],3));const x=new Float32Array(p);for(let z=0;z<p;z++)x[z]=Math.random();h.setAttribute("aRnd",new fi(x,1));const v={uTime:{value:0},uMorph:{value:0},uScatter:{value:0},uSize:{value:i?55:48},uPixel:{value:l.getPixelRatio()},uMouse:{value:new ae(99,99,0)},uColorA:{value:new bt("#00ff9c")},uColorB:{value:new bt("#19c6ff")},uColorC:{value:new bt("#ffffff")}},g=new Bi({vertexShader:x1,fragmentShader:S1,uniforms:v,transparent:!0,depthWrite:!1,blending:Wd}),E=new Go;E.add(new f_(h,g)),c.add(E);const A=i?700:1800,L=new Float32Array(A*3);for(let z=0;z<A;z++){const te=14+Math.random()*30,ee=Math.random()*Math.PI*2,fe=Math.acos(2*Math.random()-1);L.set([te*Math.sin(fe)*Math.cos(ee),te*Math.cos(fe),te*Math.sin(fe)*Math.sin(ee)],z*3)}const y=new $n;y.setAttribute("position",new fi(L,3));const S=new vv({color:"#4dffc0",size:.07,transparent:!0,opacity:.55,depthWrite:!1}),D=new f_(y,S);c.add(D);const F=()=>{const z=window.innerWidth,te=window.innerHeight;l.setSize(z,te,!1),d.aspect=z/te,d.position.z=z<720?10.5:7.5,d.updateProjectionMatrix()};F(),window.addEventListener("resize",F);const C=new St(0,0),N=new St(0,0);let U=!1;const I=z=>{C.set(z.clientX/window.innerWidth*2-1,-(z.clientY/window.innerHeight)*2+1),U=!0},b=()=>{U=!1};window.addEventListener("pointermove",I),document.addEventListener("pointerleave",b);const O=()=>[...document.querySelectorAll("[data-shape]")],G=()=>{const z=O(),te=window.innerHeight*.5;let ee=0;return z.forEach((fe,w)=>{const j=fe.getBoundingClientRect(),pe=(te-j.top)/Math.max(j.height,1);pe>=0&&(ee=w+Math.min(Math.max((pe-.6)/.4,0),1))}),Math.min(ee,Ph.length-1)};let W=window.scrollY,K=0;const ue=new cy,Y=new ae;let J;const B=()=>{const z=Math.min(ue.getDelta(),.05),te=ue.elapsedTime;v.uTime.value=r?te*.3:te,v.uMorph.value+=(G()-v.uMorph.value)*Math.min(z*3.2,1);const ee=Math.abs(window.scrollY-W);if(W=window.scrollY,K+=(Math.min(ee/90,1)*(r?0:.5)-K)*Math.min(z*5,1),v.uScatter.value=K,N.lerp(C,Math.min(z*4,1)),U){Y.set(N.x,N.y,.5).unproject(d).sub(d.position).normalize();const fe=-d.position.z/Y.z;v.uMouse.value.copy(d.position).addScaledVector(Y,fe)}else v.uMouse.value.set(99,99,0);E.rotation.y=Math.sin(te*.18)*.55+N.x*.35,E.rotation.x=Math.sin(te*.13)*.12-N.y*.2,D.rotation.y=te*.01,l.render(c,d),J=requestAnimationFrame(B)};return B(),()=>{cancelAnimationFrame(J),window.removeEventListener("resize",F),window.removeEventListener("pointermove",I),document.removeEventListener("pointerleave",b),h.dispose(),g.dispose(),y.dispose(),S.dispose(),l.dispose()}},[]),$.jsx("canvas",{ref:s,className:"webgl","aria-hidden":"true"})}const Pn={linkedin:"https://www.linkedin.com/in/mauro-andrade-5a782147/",github:"https://github.com/mhaurinho",githubRepos:"https://github.com/mhaurinho?tab=repositories",githubProjects:"https://github.com/mhaurinho?tab=projects",email:"maurolpx@hotmail.com",cv:"/cv.pdf",cvEn:"/cv-en.pdf"},H_=["BUSINESS ANALYST","ANALISTA DE DADOS","POWER BI · SQL · PYTHON","IA APLICADA & AGENTES","GOOGLE GEMINI AMBASSADOR"],y1=[{value:"9+",label:"anos em operações, supply chain e dados"},{value:"20+",label:"anos de trajetória profissional"},{value:"5",label:"formações — graduação, 2 pós, MBA e ADS"},{value:"2026",label:"Estudante Embaixador Google Gemini"}],G_={resumo:"Business Analyst e Analista de Dados com experiência em operações comerciais, supply chain, inteligência de negócios e automação de processos no agronegócio, na indústria e no comércio. Conecto áreas de negócio, tecnologia e liderança para transformar dados dispersos em indicadores, diagnósticos e ações práticas.",itens:[{label:"LOCALIZAÇÃO",value:"Região Metropolitana de Goiânia, GO"},{label:"FOCO",value:"BI · Automação · IA Aplicada · Operações Comerciais"},{label:"COMUNIDADE",value:"Google Gemini Student Ambassador 2026 · SCTI Goiás"},{label:"IDIOMAS",value:"Português nativo · Inglês profissional"},{label:"BUSCANDO",value:"Projetos de impacto com dados e IA"}]},E1=[{empresa:"Google",cargo:"Estudante Embaixador Google Gemini",periodo:"ago/2026 — atual",local:"Programa Estudantes Embaixadores do Google 2026",atual:!0,pontos:["Comunidade educacional nacional de capacitação prática em Google Gemini, IA generativa e liderança estudantil.","Criação e teste de prompts estruturados (papel, contexto, ação, tom e formato) e avaliação de respostas em conversas multi-turno.","Produção e compartilhamento de conteúdo e boas práticas de uso responsável de IA."],tags:["Gemini","Prompt Engineering","IA Generativa","Avaliação de LLM"]},{empresa:"Rede JS Peças",cargo:"Analista de Dados",periodo:"dez/2025 — atual",local:"Goiânia, GO",atual:!0,pontos:["Integração e organização de dados de múltiplas fontes com foco em consistência, rastreabilidade e qualidade.","Dashboards interativos de compras, vendas, carteira de clientes, risco de estoque e performance comercial.","Análises exploratórias, estatística e data mining para priorizar ações operacionais e comerciais.","Uso de IA e automação para acelerar análises e rotinas do dia a dia."],tags:["Power BI","SQL / Dremio","Python","Agentes de IA"]},{empresa:"Corteva Agriscience",cargo:"Business Analyst",periodo:"fev/2021 — jul/2025",local:"Goiânia, GO",pontos:["Gestão ponta a ponta de Demand to Cash (D2C) e Order to Delivery (OTD): backlog, lead time, OTIF, nível de serviço e aging de pedidos.","Planejamento de cotas e demanda para Row Crops/Seeds (Pioneer), apoiando o Demand Forecast por filial e centro de faturamento.","Ponto focal regional em modelo de Control Tower, integrando comercial, logística, operações, customer service e liderança.","Redistribuição de produtos entre filiais na região MAPITOPA-BA para reduzir rupturas e gargalos.","Coordenação de POPs e mapeamento de workflows com foco em padronização e controle."],tags:["SAP S/4HANA","Salesforce","S&OP","Control Tower","Power BI"]},{empresa:"Laboratório Teuto",cargo:"Assistente Administrativo de Comércio Exterior",periodo:"jun/2017 — jul/2021",local:"Anápolis, GO",pontos:["Atendimento a clientes internacionais, prospecção de mercados e gestão de pedidos de exportação.","Follow-up logístico nacional e internacional de embarques marítimos e aéreos com base em Incoterms.","Documentação de exportação (pró-forma, packing list, commercial invoice, certificado de origem) e third-party compliance."],tags:["Comércio Exterior","Logística","Incoterms","Compliance"]}],b1=[{empresa:"Embrase Segurança & Serviços",cargo:"Controle de Acesso",periodo:"2014 — 2017"},{empresa:"Supermarket Cuca",cargo:"Atendimento ao Cliente",periodo:"2013 — 2014"},{empresa:"Exército Brasileiro",cargo:"Soldado — Estado-Maior",periodo:"2008 — 2012"},{empresa:"Bequisa Indústria Química",cargo:"Aprendiz — Contabilidade",periodo:"2004 — 2007"}],T1=[{grupo:"BI & Analytics",icon:"◧",itens:["Power BI","DAX","Power Query","Excel avançado","KPI design","Storytelling com dados"]},{grupo:"Dados & Integração",icon:"⬡",itens:["SQL","Dremio","Python","Pandas","ETL/ELT","Modelagem analítica"]},{grupo:"IA & LLMs",icon:"✦",itens:["Google Gemini","Claude API","OpenAI","LangChain","CrewAI","RAG","Prompt Engineering","Agentes de IA"]},{grupo:"Automação",icon:"⟳",itens:["n8n","RPA","Make.com","GitHub Actions","Low-code"]},{grupo:"Sistemas",icon:"▣",itens:["SAP S/4HANA","Salesforce","SharePoint","Microsoft 365","ERP"]},{grupo:"Negócio & Supply Chain",icon:"◈",itens:["S&OP","Demand Forecast","D2C","OTD","Control Tower","Agronegócio"]}],A1=[{titulo:"ReciclaChain",desc:"Smart city na blockchain Stellar para incentivar a reciclagem com recompensas on-chain. Projeto do Stellar Starbase Hackathon.",tags:["Stellar","TypeScript","Web3"],link:"https://mhaurinho.github.io/stellar/",repo:"https://github.com/mhaurinho/stellar"},{titulo:"LitterWatch",desc:"Projeto final do FastCamp EMC/UFG: dados sintéticos gerados no Blender, detecção com YOLO e contagem de visitas à caixa de areia.",tags:["Python","YOLO","Visão Computacional","Blender"],repo:"https://github.com/mhaurinho/litterwatch-dados-sinteticos"},{titulo:"Agentes de IA & Automação",desc:"Orquestração de agentes LLM com ferramentas, memória e contexto para automatizar análises e relatórios de negócio.",tags:["LLM Agents","MCP","Python","n8n"]},{titulo:"Power BI + IA",desc:"Dashboards de compras, vendas, carteira, risco de estoque e performance comercial, com insights gerados por IA generativa.",tags:["Power BI","DAX","SQL","IA Generativa"]},{titulo:"CryptoGO",desc:"Plataforma educacional gamificada sobre blockchain e Web3, unindo desenvolvimento, conteúdo assistido por IA e UX.",tags:["Web3","Gamificação","IA"]},{titulo:"RAG Document Pipeline",desc:"Q&A corporativo sobre documentos com extração, indexação semântica e busca por embeddings.",tags:["LangChain","FAISS","Claude API","RAG"]}],R1=[{sigla:"USP / ESALQ",curso:"MBA em Data Science, Analytics e IA",nivel:"MBA",ano:"previsão 2027"},{sigla:"ADS",curso:"Análise e Desenvolvimento de Sistemas",nivel:"GRADUAÇÃO",ano:"em andamento"},{sigla:"IFMT",curso:"Pós em Agribusiness / Operações do Agronegócio",nivel:"PÓS-GRADUAÇÃO",ano:"2026"},{sigla:"IFMG",curso:"Pós em Gestão, Tecnologia e Inovação",nivel:"PÓS-GRADUAÇÃO",ano:"2025"},{sigla:"UEG",curso:"Bacharelado em Administração",nivel:"GRADUAÇÃO",ano:"2017 — 2022"}],V_=[{id:"perfil",label:"Perfil"},{id:"experiencia",label:"Experiência"},{id:"stack",label:"Stack"},{id:"projetos",label:"Projetos"},{id:"github",label:"GitHub"},{id:"formacao",label:"Formação"},{id:"contato",label:"Contato"}];function C1(){const[s,e]=_n.useState(0),[i,r]=_n.useState("");_n.useEffect(()=>{const c=()=>{const d=document.documentElement.scrollHeight-window.innerHeight;e(d>0?window.scrollY/d:0);const p=window.innerHeight*.4;let m="";V_.forEach(({id:h})=>{const x=document.getElementById(h);x&&x.getBoundingClientRect().top<p&&(m=h)}),r(m)};return c(),window.addEventListener("scroll",c,{passive:!0}),()=>window.removeEventListener("scroll",c)},[]);const l=c=>{var d;return(d=document.getElementById(c))==null?void 0:d.scrollIntoView({behavior:"smooth"})};return $.jsxs("nav",{className:"navbar",children:[$.jsx("div",{className:"nav-progress",style:{transform:`scaleX(${s})`}}),$.jsxs("button",{className:"nav-brand",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:[$.jsx("span",{className:"nav-dot"})," mhaurinho",$.jsx("span",{className:"accent",children:"_"})]}),$.jsx("div",{className:"nav-links",children:V_.map(({id:c,label:d})=>$.jsx("button",{className:`nav-link${i===c?" active":""}`,onClick:()=>l(c),children:d},c))}),$.jsx("a",{className:"nav-cv",href:Pn.cv,download:"CV_Mauro_Andrade.pdf",children:"CV ↓"})]})}const k_="ｱｲｳｴｵｶｷｸｹｺ0123456789#$%&@<>/";function X_({text:s}){const[e,i]=_n.useState(s.replace(/\S/g," "));return _n.useEffect(()=>{let r=0;const l=setInterval(()=>{r++,i(s.split("").map((c,d)=>c===" "||r>d*2.2+8?c:k_[Math.floor(Math.random()*k_.length)]).join("")),r>s.length*2.2+10&&clearInterval(l)},40);return()=>clearInterval(l)},[s]),$.jsx($.Fragment,{children:e})}function w1(){const[s,e]=_n.useState(""),[i,r]=_n.useState(0),[l,c]=_n.useState(!1);return _n.useEffect(()=>{const d=H_[i],p=setTimeout(()=>{if(l){const m=d.slice(0,s.length-1);e(m),m||(c(!1),r(h=>(h+1)%H_.length))}else{const m=d.slice(0,s.length+1);e(m),m===d&&setTimeout(()=>c(!0),1800)}},l?40:80);return()=>clearTimeout(p)},[s,i,l]),$.jsxs("section",{id:"hero",className:"hero","data-shape":"0",children:[$.jsxs("div",{className:"hero-content",children:[$.jsxs("p",{className:"eyebrow",children:[$.jsx("span",{className:"pulse"})," Disponível para novos desafios · Goiânia, GO"]}),$.jsxs("h1",{className:"hero-name",children:[$.jsx("span",{className:"hero-first",children:$.jsx(X_,{text:"MAURO"})}),$.jsx("span",{className:"hero-last",children:$.jsx(X_,{text:"ANDRADE"})})]}),$.jsxs("div",{className:"hero-role",children:[$.jsx("span",{className:"mono",children:">"})," ",s,$.jsx("span",{className:"hero-cursor",children:"▍"})]}),$.jsx("p",{className:"hero-sub",children:"Transformo dados dispersos em decisões — BI, automação e IA aplicada a operações comerciais e supply chain."}),$.jsxs("div",{className:"hero-btns",children:[$.jsx("a",{className:"btn btn-primary",href:Pn.cv,download:"CV_Mauro_Andrade.pdf",children:"Baixar CV (PT)"}),$.jsx("a",{className:"btn btn-ghost",href:Pn.cvEn,download:"CV_Mauro_Andrade_EN.pdf",children:"Resume (EN)"}),$.jsx("a",{className:"btn btn-icon",href:Pn.linkedin,target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",children:"in"}),$.jsx("a",{className:"btn btn-icon",href:Pn.github,target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",children:"GH"})]})]}),$.jsxs("button",{className:"hero-scroll",onClick:()=>{var d;return(d=document.getElementById("perfil"))==null?void 0:d.scrollIntoView({behavior:"smooth"})},children:[$.jsx("span",{children:"role para explorar"}),$.jsx("i",{})]})]})}function zs({num:s,title:e,kicker:i}){return $.jsxs("header",{className:"sec-head reveal",children:[$.jsx("span",{className:"sec-num",children:s}),$.jsx("h2",{className:"sec-title",children:e}),i&&$.jsx("p",{className:"sec-kicker",children:i})]})}function D1({value:s}){const e=_n.useRef(null),i=parseInt(s,10),r=s.replace(/^\d+/,""),[l,c]=_n.useState(i>=1e3?i:0);return _n.useEffect(()=>{if(i>=1e3)return;const d=e.current,p=new IntersectionObserver(([m])=>{if(!m.isIntersecting)return;p.disconnect();const h=performance.now(),x=v=>{const g=Math.min((v-h)/1200,1);c(Math.round(i*(1-Math.pow(1-g,3)))),g<1&&requestAnimationFrame(x)};requestAnimationFrame(x)});return p.observe(d),()=>p.disconnect()},[i]),$.jsxs("span",{ref:e,children:[l,r]})}function U1(){return $.jsxs("section",{id:"perfil",className:"section","data-shape":"1",children:[$.jsx(zs,{num:"01",title:"Perfil",kicker:"Dados, negócio e IA na mesma conversa."}),$.jsxs("div",{className:"perfil-grid",children:[$.jsxs("div",{className:"glass reveal perfil-main",children:[$.jsx("p",{className:"perfil-resumo",children:G_.resumo}),$.jsx("dl",{className:"perfil-list",children:G_.itens.map(({label:s,value:e})=>$.jsxs("div",{children:[$.jsx("dt",{children:s}),$.jsx("dd",{children:e})]},s))})]}),$.jsx("div",{className:"stats",children:y1.map(({value:s,label:e})=>$.jsxs("div",{className:"glass stat reveal tilt",children:[$.jsx("strong",{children:$.jsx(D1,{value:s})}),$.jsx("span",{children:e})]},e))})]})]})}function N1(){return $.jsxs("section",{id:"experiencia",className:"section","data-shape":"2",children:[$.jsx(zs,{num:"02",title:"Experiência",kicker:"Trajetória prática — do comércio exterior à IA aplicada."}),$.jsxs("ol",{className:"timeline",children:[E1.map(s=>$.jsxs("li",{className:"tl-item reveal",children:[$.jsx("span",{className:`tl-node${s.atual?" live":""}`}),$.jsxs("article",{className:"glass tl-card tilt",children:[$.jsxs("header",{children:[$.jsxs("div",{children:[$.jsx("h3",{children:s.cargo}),$.jsx("p",{className:"tl-company",children:s.empresa})]}),$.jsxs("div",{className:"tl-meta",children:[$.jsx("span",{className:"mono",children:s.periodo}),$.jsx("span",{children:s.local})]})]}),$.jsx("ul",{children:s.pontos.map(e=>$.jsx("li",{children:e},e))}),$.jsx("div",{className:"chips",children:s.tags.map(e=>$.jsx("span",{className:"chip",children:e},e))})]})]},s.empresa)),$.jsxs("li",{className:"tl-item reveal",children:[$.jsx("span",{className:"tl-node dim"}),$.jsxs("div",{className:"glass tl-card tl-prev",children:[$.jsx("h3",{children:"Experiências anteriores"}),$.jsx("div",{className:"prev-grid",children:b1.map(s=>$.jsxs("div",{children:[$.jsx("strong",{children:s.empresa}),$.jsx("span",{children:s.cargo}),$.jsx("span",{className:"mono",children:s.periodo})]},s.empresa))})]})]})]}),$.jsx("div",{className:"center reveal",children:$.jsx("a",{className:"btn btn-ghost",href:Pn.linkedin,target:"_blank",rel:"noopener noreferrer",children:"Ver perfil completo no LinkedIn ↗"})})]})}function L1(){return $.jsxs("section",{id:"stack",className:"section","data-shape":"3",children:[$.jsx(zs,{num:"03",title:"Stack",kicker:"Ferramentas que uso para ir do dado bruto à decisão."}),$.jsx("div",{className:"stack-grid",children:T1.map(({grupo:s,icon:e,itens:i})=>$.jsxs("div",{className:"glass stack-card reveal tilt",children:[$.jsxs("h3",{children:[$.jsx("span",{className:"stack-icon",children:e}),s]}),$.jsx("div",{className:"chips",children:i.map(r=>$.jsx("span",{className:"chip",children:r},r))})]},s))})]})}function O1(){return $.jsxs("section",{id:"projetos",className:"section","data-shape":"4",children:[$.jsx(zs,{num:"04",title:"Projetos",kicker:"Experimentos e entregas com dados, IA e Web3."}),$.jsx("div",{className:"proj-grid",children:A1.map((s,e)=>$.jsxs("article",{className:"glass proj-card reveal tilt",children:[$.jsxs("span",{className:"proj-idx mono",children:["/",String(e+1).padStart(2,"0")]}),$.jsx("h3",{children:s.titulo}),$.jsx("p",{children:s.desc}),$.jsx("div",{className:"chips",children:s.tags.map(i=>$.jsx("span",{className:"chip",children:i},i))}),(s.link||s.repo)&&$.jsxs("div",{className:"proj-links",children:[s.link&&$.jsx("a",{href:s.link,target:"_blank",rel:"noopener noreferrer",children:"Ver online ↗"}),s.repo&&$.jsx("a",{href:s.repo,target:"_blank",rel:"noopener noreferrer",children:"Código ↗"})]})]},s.titulo))})]})}function P1(){return $.jsxs("section",{id:"formacao",className:"section","data-shape":"6",children:[$.jsx(zs,{num:"06",title:"Formação",kicker:"Base em gestão, especialização em dados e IA."}),$.jsx("div",{className:"edu-grid",children:R1.map(s=>$.jsxs("div",{className:"glass edu-card reveal tilt",children:[$.jsx("span",{className:"edu-nivel mono",children:s.nivel}),$.jsx("h3",{children:s.sigla}),$.jsx("p",{children:s.curso}),$.jsx("span",{className:"edu-ano mono",children:s.ano})]},s.curso))})]})}function I1(){return $.jsx("section",{id:"contato",className:"section contato","data-shape":"7",children:$.jsxs("div",{className:"glass contato-box reveal",children:[$.jsx("span",{className:"sec-num",children:"07"}),$.jsxs("h2",{className:"contato-title",children:["Vamos construir algo",$.jsx("br",{}),$.jsx("span",{className:"grad",children:"com dados e IA?"})]}),$.jsx("p",{children:"Aberto a oportunidades, colaborações e conversas sobre BI, automação e agentes de IA."}),$.jsxs("div",{className:"hero-btns",children:[$.jsx("a",{className:"btn btn-primary",href:`mailto:${Pn.email}`,children:Pn.email}),$.jsx("a",{className:"btn btn-ghost",href:Pn.linkedin,target:"_blank",rel:"noopener noreferrer",children:"LinkedIn ↗"}),$.jsx("a",{className:"btn btn-ghost",href:Pn.github,target:"_blank",rel:"noopener noreferrer",children:"GitHub ↗"})]}),$.jsxs("div",{className:"contato-cv",children:[$.jsx("a",{href:Pn.cv,download:"CV_Mauro_Andrade.pdf",children:"↓ Currículo em português (PDF)"}),$.jsx("a",{href:Pn.cvEn,download:"CV_Mauro_Andrade_EN.pdf",children:"↓ Resume in English (PDF)"})]})]})})}const Ic="mhaurinho",B1=new Set(["mhaurinho","sb1-61d5qz"]),z1={stellar:"ReciclaChain — smart city na blockchain Stellar (Stellar Starbase Hackathon).",maurolpx:"Primeira versão do meu portfólio."},F1={TypeScript:"#3178c6",JavaScript:"#f1e05a",Python:"#3572A5",HTML:"#e34c26",CSS:"#663399"},H1=s=>new Date(s).toLocaleDateString("pt-BR",{month:"short",year:"numeric"});function G1(){const[s,e]=_n.useState(null),[i,r]=_n.useState(!1);return _n.useEffect(()=>{fetch(`https://api.github.com/users/${Ic}/repos?per_page=100&sort=updated`).then(l=>l.ok?l.json():Promise.reject(l.status)).then(l=>e(l.filter(c=>!c.fork&&!B1.has(c.name)).slice(0,6))).catch(()=>r(!0))},[]),$.jsxs("section",{id:"github",className:"section","data-shape":"5",children:[$.jsx(zs,{num:"05",title:"GitHub",kicker:"Código, tarefas e projetos em andamento — ao vivo."}),$.jsxs("div",{className:"gh-actions reveal",children:[$.jsxs("a",{className:"gh-action glass tilt",href:Pn.github,target:"_blank",rel:"noopener noreferrer",children:[$.jsxs("strong",{children:["@",Ic]}),$.jsx("span",{children:"Perfil no GitHub ↗"})]}),$.jsxs("a",{className:"gh-action glass tilt",href:Pn.githubProjects,target:"_blank",rel:"noopener noreferrer",children:[$.jsx("strong",{children:"Projects"}),$.jsx("span",{children:"Quadro de tarefas ↗"})]}),$.jsxs("a",{className:"gh-action glass tilt",href:Pn.githubRepos,target:"_blank",rel:"noopener noreferrer",children:[$.jsx("strong",{children:"Repositórios"}),$.jsx("span",{children:"Todo o código ↗"})]})]}),$.jsx("div",{className:"glass gh-chart reveal",children:$.jsx("img",{src:`https://ghchart.rshah.org/00c97b/${Ic}`,alt:`Gráfico de contribuições de ${Ic} no GitHub`,loading:"lazy",onError:l=>{l.currentTarget.parentElement.style.display="none"}})}),$.jsxs("div",{className:"repo-grid",children:[s===null&&!i&&[0,1,2].map(l=>$.jsx("div",{className:"glass repo-card skeleton"},l)),i&&$.jsxs("p",{className:"gh-err",children:["Não foi possível carregar os repositórios agora. ",$.jsx("a",{href:Pn.githubRepos,children:"Ver no GitHub ↗"})]}),s==null?void 0:s.map(l=>$.jsxs("a",{className:"glass repo-card tilt",href:l.html_url,target:"_blank",rel:"noopener noreferrer",children:[$.jsx("h3",{children:l.name}),$.jsx("p",{children:l.description||z1[l.name]||"Repositório em desenvolvimento."}),$.jsxs("footer",{children:[l.language&&$.jsxs("span",{children:[$.jsx("i",{className:"lang-dot",style:{background:F1[l.language]||"#00ff9c"}}),l.language]}),l.has_pages&&$.jsx("span",{className:"chip",children:"Pages"}),$.jsx("span",{className:"mono",children:H1(l.pushed_at)})]})]},l.id))]})]})}function V1(){_n.useEffect(()=>{const s=new IntersectionObserver(e=>e.forEach(i=>i.isIntersecting&&(i.target.classList.add("in"),s.unobserve(i.target))),{threshold:.12,rootMargin:"0px 0px -40px 0px"});return document.querySelectorAll(".reveal").forEach(e=>s.observe(e)),()=>s.disconnect()},[])}function k1(){_n.useEffect(()=>{if(!window.matchMedia("(hover: hover)").matches)return;let s=null;const e=r=>r&&(r.style.transform="",r.style.removeProperty("--mx"),r.style.removeProperty("--my")),i=r=>{var m,h;const l=(h=(m=r.target).closest)==null?void 0:h.call(m,".tilt");if(l!==s&&(e(s),s=l),!l)return;const c=l.getBoundingClientRect(),d=(r.clientX-c.left)/c.width,p=(r.clientY-c.top)/c.height;l.style.transform=`perspective(900px) rotateX(${(.5-p)*7}deg) rotateY(${(d-.5)*9}deg) translateZ(0)`,l.style.setProperty("--mx",`${d*100}%`),l.style.setProperty("--my",`${p*100}%`)};return document.addEventListener("pointermove",i),()=>document.removeEventListener("pointermove",i)},[])}function X1(){return V1(),k1(),$.jsxs($.Fragment,{children:[$.jsx(M1,{}),$.jsx("div",{className:"vignette"}),$.jsx(C1,{}),$.jsxs("main",{children:[$.jsx(w1,{}),$.jsx(U1,{}),$.jsx(N1,{}),$.jsx(L1,{}),$.jsx(O1,{}),$.jsx(G1,{}),$.jsx(P1,{}),$.jsx(I1,{})]}),$.jsxs("footer",{className:"footer",children:[$.jsx("p",{className:"mono",children:'"There is a difference between knowing the path and walking the path." — Morpheus'}),$.jsx("p",{children:"© 2026 Mauro Andrade · Feito com React, Three.js & WebGL"})]})]})}kS.createRoot(document.getElementById("root")).render($.jsx(_n.StrictMode,{children:$.jsx(X1,{})}));
