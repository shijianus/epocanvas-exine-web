var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var S={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return re(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var C=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},w={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=w,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=S.T,n={};S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,C)}catch(e){C(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}},e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.2.7`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ae());else{var t=n(l);t!==null&&ce(x,t.startTime-e)}}}var ee=!1,te=-1,S=5,ne=-1;function re(){return g?!0:!(e.unstable_now()-ne<S)}function ie(){if(g=!1,ee){var t=e.unstable_now();ne=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():ee=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,ce(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),te=Symbol.for(`react.context`),S=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),ae=Symbol.for(`react.lazy`),oe=Symbol.for(`react.activity`),se=Symbol.for(`react.memo_cache_sentinel`),ce=Symbol.iterator;function le(e){return typeof e!=`object`||!e?null:(e=ce&&e[ce]||e[`@@iterator`],typeof e==`function`?e:null)}var ue=Symbol.for(`react.client.reference`);function de(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case oe:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case te:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case S:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ie:return t=e.displayName||null,t===null?de(e.type)||`Memo`:t;case ae:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var fe=Array.isArray,C=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},me=[],he=-1;function ge(e){return{current:e}}function _e(e){0>he||(e.current=me[he],me[he]=null,he--)}function T(e,t){he++,me[he]=e.current,e.current=t}var ve=ge(null),ye=ge(null),be=ge(null),xe=ge(null);function Se(e,t){switch(T(be,t),T(ye,e),T(ve,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}_e(ve),T(ve,e)}function Ce(){_e(ve),_e(ye),_e(be)}function we(e){e.memoizedState!==null&&T(xe,e);var t=ve.current,n=Hd(t,e.type);t!==n&&(T(ye,e),T(ve,n))}function Te(e){ye.current===e&&(_e(ve),_e(ye)),xe.current===e&&(_e(xe),Qf._currentValue=pe)}var Ee,De;function Oe(e){if(Ee===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ee=t&&t[1]||``,De=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ee+e+De}var ke=!1;function Ae(e,t){if(!e||ke)return``;ke=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ke=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Oe(n):``}function je(e,t){switch(e.tag){case 26:case 27:case 5:return Oe(e.type);case 16:return Oe(`Lazy`);case 13:return e.child!==t&&t!==null?Oe(`Suspense Fallback`):Oe(`Suspense`);case 19:return Oe(`SuspenseList`);case 0:case 15:return Ae(e.type,!1);case 11:return Ae(e.type.render,!1);case 1:return Ae(e.type,!0);case 31:return Oe(`Activity`);default:return``}}function Me(e){try{var t=``,n=null;do t+=je(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ne=Object.prototype.hasOwnProperty,Pe=t.unstable_scheduleCallback,Fe=t.unstable_cancelCallback,Ie=t.unstable_shouldYield,Le=t.unstable_requestPaint,Re=t.unstable_now,ze=t.unstable_getCurrentPriorityLevel,Be=t.unstable_ImmediatePriority,Ve=t.unstable_UserBlockingPriority,He=t.unstable_NormalPriority,Ue=t.unstable_LowPriority,We=t.unstable_IdlePriority,Ge=t.log,Ke=t.unstable_setDisableYieldValue,qe=null,Je=null;function Ye(e){if(typeof Ge==`function`&&Ke(e),Je&&typeof Je.setStrictMode==`function`)try{Je.setStrictMode(qe,e)}catch{}}var Xe=Math.clz32?Math.clz32:$e,Ze=Math.log,Qe=Math.LN2;function $e(e){return e>>>=0,e===0?32:31-(Ze(e)/Qe|0)|0}var et=256,tt=262144,nt=4194304;function rt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function it(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=rt(n))):i=rt(o):i=rt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=rt(n))):i=rt(o)):i=rt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function at(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ot(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function st(){var e=nt;return nt<<=1,!(nt&62914560)&&(nt=4194304),e}function ct(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function lt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ut(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Xe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&dt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function dt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Xe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ft(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Xe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function pt(e,t){var n=t&-t;return n=n&42?1:mt(n),(n&(e.suspendedLanes|t))===0?n:0}function mt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ht(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function gt(){var e=w.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function _t(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var vt=Math.random().toString(36).slice(2),yt=`__reactFiber$`+vt,bt=`__reactProps$`+vt,xt=`__reactContainer$`+vt,St=`__reactEvents$`+vt,Ct=`__reactListeners$`+vt,wt=`__reactHandles$`+vt,Tt=`__reactResources$`+vt,Et=`__reactMarker$`+vt;function Dt(e){delete e[yt],delete e[bt],delete e[St],delete e[Ct],delete e[wt]}function Ot(e){var t=e[yt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[xt]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[yt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function kt(e){if(e=e[yt]||e[xt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function At(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function jt(e){var t=e[Tt];return t||=e[Tt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Mt(e){e[Et]=!0}var Nt=new Set,Pt={};function Ft(e,t){It(e,t),It(e+`Capture`,t)}function It(e,t){for(Pt[e]=t,e=0;e<t.length;e++)Nt.add(t[e])}var Lt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Rt={},zt={};function Bt(e){return Ne.call(zt,e)?!0:Ne.call(Rt,e)?!1:Lt.test(e)?zt[e]=!0:(Rt[e]=!0,!1)}function Vt(e,t,n){if(Bt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Ht(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Ut(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Wt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Gt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Kt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function qt(e){if(!e._valueTracker){var t=Gt(e)?`checked`:`value`;e._valueTracker=Kt(e,t,``+e[t])}}function Jt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Gt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Yt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Xt=/[\n"\\]/g;function Zt(e){return e.replace(Xt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Wt(t)):e.value!==``+Wt(t)&&(e.value=``+Wt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):en(e,o,Wt(n)):en(e,o,Wt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Wt(s):e.removeAttribute(`name`)}function $t(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){qt(e);return}n=n==null?``:``+Wt(n),t=t==null?n:``+Wt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),qt(e)}function en(e,t,n){t===`number`&&Yt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Wt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function nn(e,t,n){t!=null&&(t=``+Wt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Wt(n)}function rn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(fe(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Wt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),qt(e)}function an(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var on=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||on.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&sn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&sn(e,o,t[o])}function ln(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var un=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fn(e){return dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function pn(){}var mn=null;function hn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,_n=null;function vn(e){var t=kt(e);if(t&&(e=t.stateNode)){var n=e[bt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[bt]||null;if(!a)throw Error(i(90));Qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Jt(r)}break a;case`textarea`:nn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}}}var yn=!1;function bn(e,t,n){if(yn)return e(t,n);yn=!0;try{return e(t)}finally{if(yn=!1,(gn!==null||_n!==null)&&(bu(),gn&&(t=gn,e=_n,_n=gn=null,vn(t),e)))for(t=0;t<e.length;t++)vn(e[t])}}function xn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[bt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Sn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Cn=!1;if(Sn)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){Cn=!0}}),window.addEventListener(`test`,wn,wn),window.removeEventListener(`test`,wn,wn)}catch{Cn=!1}var Tn=null,En=null,Dn=null;function On(){if(Dn)return Dn;var e,t=En,n=t.length,r,i=`value`in Tn?Tn.value:Tn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Dn=i.slice(e,1<r?1-r:void 0)}function kn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function An(){return!0}function jn(){return!1}function Mn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?An:jn,this.isPropagationStopped=jn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=An)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=An)},persist:function(){},isPersistent:An}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pn=Mn(Nn),Fn=h({},Nn,{view:0,detail:0}),In=Mn(Fn),Ln,Rn,zn,Bn=h({},Fn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==zn&&(zn&&e.type===`mousemove`?(Ln=e.screenX-zn.screenX,Rn=e.screenY-zn.screenY):Rn=Ln=0,zn=e),Ln)},movementY:function(e){return`movementY`in e?e.movementY:Rn}}),Vn=Mn(Bn),Hn=Mn(h({},Bn,{dataTransfer:0})),Un=Mn(h({},Fn,{relatedTarget:0})),Wn=Mn(h({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0})),Gn=Mn(h({},Nn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Kn=Mn(h({},Nn,{data:0})),qn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Jn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Yn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Xn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yn[e])?!!t[e]:!1}function Zn(){return Xn}var Qn=Mn(h({},Fn,{key:function(e){if(e.key){var t=qn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=kn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Jn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zn,charCode:function(e){return e.type===`keypress`?kn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?kn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),$n=Mn(h({},Bn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),er=Mn(h({},Fn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zn})),tr=Mn(h({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0})),nr=Mn(h({},Bn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),rr=Mn(h({},Nn,{newState:0,oldState:0})),ir=[9,13,27,32],ar=Sn&&`CompositionEvent`in window,or=null;Sn&&`documentMode`in document&&(or=document.documentMode);var sr=Sn&&`TextEvent`in window&&!or,cr=Sn&&(!ar||or&&8<or&&11>=or),lr=` `,ur=!1;function dr(e,t){switch(e){case`keyup`:return ir.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function fr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var pr=!1;function mr(e,t){switch(e){case`compositionend`:return fr(t);case`keypress`:return t.which===32?(ur=!0,lr):null;case`textInput`:return e=t.data,e===lr&&ur?null:e;default:return null}}function hr(e,t){if(pr)return e===`compositionend`||!ar&&dr(e,t)?(e=On(),Dn=En=Tn=null,pr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return cr&&t.locale!==`ko`?null:t.data;default:return null}}var gr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _r(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!gr[e.type]:t===`textarea`}function vr(e,t,n,r){gn?_n?_n.push(r):_n=[r]:gn=r,t=Ed(t,`onChange`),0<t.length&&(n=new Pn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var yr=null,br=null;function xr(e){yd(e,0)}function Sr(e){if(Jt(At(e)))return e}function Cr(e,t){if(e===`change`)return t}var wr=!1;if(Sn){var Tr;if(Sn){var Er=`oninput`in document;if(!Er){var E=document.createElement(`div`);E.setAttribute(`oninput`,`return;`),Er=typeof E.oninput==`function`}Tr=Er}else Tr=!1;wr=Tr&&(!document.documentMode||9<document.documentMode)}function Dr(){yr&&(yr.detachEvent(`onpropertychange`,D),br=yr=null)}function D(e){if(e.propertyName===`value`&&Sr(br)){var t=[];vr(t,br,e,hn(e)),bn(xr,t)}}function Or(e,t,n){e===`focusin`?(Dr(),yr=t,br=n,yr.attachEvent(`onpropertychange`,D)):e===`focusout`&&Dr()}function O(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Sr(br)}function k(e,t){if(e===`click`)return Sr(t)}function A(e,t){if(e===`input`||e===`change`)return Sr(t)}function j(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var kr=typeof Object.is==`function`?Object.is:j;function Ar(e,t){if(kr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ne.call(t,i)||!kr(e[i],t[i]))return!1}return!0}function jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function M(e,t){var n=jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=jr(n)}}function Mr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function N(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Yt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Yt(e.document)}return t}function Nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var P=Sn&&`documentMode`in document&&11>=document.documentMode,Pr=null,Fr=null,Ir=null,Lr=!1;function F(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Lr||Pr==null||Pr!==Yt(r)||(r=Pr,`selectionStart`in r&&Nr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ir&&Ar(Ir,r)||(Ir=r,r=Ed(Fr,`onSelect`),0<r.length&&(t=new Pn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Pr)))}function I(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Rr={animationend:I(`Animation`,`AnimationEnd`),animationiteration:I(`Animation`,`AnimationIteration`),animationstart:I(`Animation`,`AnimationStart`),transitionrun:I(`Transition`,`TransitionRun`),transitionstart:I(`Transition`,`TransitionStart`),transitioncancel:I(`Transition`,`TransitionCancel`),transitionend:I(`Transition`,`TransitionEnd`)},L={},zr={};Sn&&(zr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),`TransitionEvent`in window||delete Rr.transitionend.transition);function Br(e){if(L[e])return L[e];if(!Rr[e])return e;var t=Rr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in zr)return L[e]=t[n];return e}var R=Br(`animationend`),Vr=Br(`animationiteration`),Hr=Br(`animationstart`),Ur=Br(`transitionrun`),z=Br(`transitionstart`),Wr=Br(`transitioncancel`),B=Br(`transitionend`),Gr=new Map,Kr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Kr.push(`scrollEnd`);function qr(e,t){Gr.set(e,t),Ft(t,[e])}var Jr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Yr=[],Xr=0,Zr=0;function Qr(){for(var e=Xr,t=Zr=Xr=0;t<e;){var n=Yr[t];Yr[t++]=null;var r=Yr[t];Yr[t++]=null;var i=Yr[t];Yr[t++]=null;var a=Yr[t];if(Yr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ni(n,i,a)}}function $r(e,t,n,r){Yr[Xr++]=e,Yr[Xr++]=t,Yr[Xr++]=n,Yr[Xr++]=r,Zr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ei(e,t,n,r){return $r(e,t,n,r),ri(e)}function ti(e,t){return $r(e,null,null,t),ri(e)}function ni(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Xe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ri(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ii={};function ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(e,t,n,r){return new ai(e,t,n,r)}function si(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,t){var n=e.alternate;return n===null?(n=oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function li(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)si(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,ve.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case oe:return e=oi(31,n,t,a),e.elementType=oe,e.lanes=o,e;case y:return di(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=oi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ne:return e=oi(13,n,t,a),e.elementType=ne,e.lanes=o,e;case re:return e=oi(19,n,t,a),e.elementType=re,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case te:s=10;break a;case ee:s=9;break a;case S:s=11;break a;case ie:s=14;break a;case ae:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=oi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function di(e,t,n,r){return e=oi(7,e,r,t),e.lanes=n,e}function fi(e,t,n){return e=oi(6,e,null,t),e.lanes=n,e}function pi(e){var t=oi(18,null,null,0);return t.stateNode=e,t}function mi(e,t,n){return t=oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hi=new WeakMap;function gi(e,t){if(typeof e==`object`&&e){var n=hi.get(e);return n===void 0?(t={value:e,source:t,stack:Me(t)},hi.set(e,t),t):n}return{value:e,source:t,stack:Me(t)}}var _i=[],vi=0,yi=null,bi=0,xi=[],Si=0,Ci=null,wi=1,Ti=``;function Ei(e,t){_i[vi++]=bi,_i[vi++]=yi,yi=e,bi=t}function Di(e,t,n){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,Ci=e;var r=wi;e=Ti;var i=32-Xe(r)-1;r&=~(1<<i),n+=1;var a=32-Xe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,wi=1<<32-Xe(t)+i|n<<i|r,Ti=a+e}else wi=1<<a|n<<i|r,Ti=e}function Oi(e){e.return!==null&&(Ei(e,1),Di(e,1,0))}function ki(e){for(;e===yi;)yi=_i[--vi],_i[vi]=null,bi=_i[--vi],_i[vi]=null;for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,Ti=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null}function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,wi=t.id,Ti=t.overflow,Ci=e}var ji=null,V=null,H=!1,Mi=null,Ni=!1,Pi=Error(i(519));function Fi(e){throw Vi(gi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Pi}function Ii(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[yt]=e,t[bt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),$t(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),rn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||Fi(e,!0)}function Li(e){for(ji=e.return;ji;)switch(ji.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:ji=ji.return}}function Ri(e){if(e!==ji)return!1;if(!H)return Li(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&V&&Fi(e),Li(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=uf(e)}else t===27?(t=V,Zd(e.type)?(e=lf,lf=null,V=e):V=t):V=ji?cf(e.stateNode.nextSibling):null;return!0}function zi(){V=ji=null,H=!1}function Bi(){var e=Mi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Mi=null),e}function Vi(e){Mi===null?Mi=[e]:Mi.push(e)}var Hi=ge(null),Ui=null,Wi=null;function Gi(e,t,n){T(Hi,t._currentValue),t._currentValue=n}function Ki(e){e._currentValue=Hi.current,_e(Hi)}function qi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ji(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),qi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),qi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Yi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;kr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===xe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&Ji(t,e,n,r),t.flags|=262144}function Xi(e){for(e=e.firstContext;e!==null;){if(!kr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Zi(e){Ui=e,Wi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qi(e){return ea(Ui,e)}function $i(e,t){return Ui===null&&Zi(e),ea(e,t)}function ea(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Wi===null){if(e===null)throw Error(i(308));Wi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Wi=Wi.next=t;return n}var ta=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},na=t.unstable_scheduleCallback,ra=t.unstable_NormalPriority,ia={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function aa(){return{controller:new ta,data:new Map,refCount:0}}function oa(e){e.refCount--,e.refCount===0&&na(ra,function(){e.controller.abort()})}var sa=null,ca=0,la=0,ua=null;function da(e,t){if(sa===null){var n=sa=[];ca=0,la=dd(),ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ca++,t.then(fa,fa),t}function fa(){if(--ca===0&&sa!==null){ua!==null&&(ua.status=`fulfilled`);var e=sa;sa=null,la=0,ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ma=C.S;C.S=function(e,t){eu=Re(),typeof t==`object`&&t&&typeof t.then==`function`&&da(e,t),ma!==null&&ma(e,t)};var ha=ge(null);function ga(){var e=ha.current;return e===null?q.pooledCache:e}function _a(e,t){t===null?T(ha,ha.current):T(ha,t.pool)}function va(){var e=ga();return e===null?null:{parent:ia._currentValue,pool:e}}var ya=Error(i(460)),ba=Error(i(474)),xa=Error(i(542)),Sa={then:function(){}};function Ca(e){return e=e.status,e===`fulfilled`||e===`rejected`}function wa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e;default:if(typeof t.status==`string`)t.then(pn,pn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e}throw Ea=t,ya}}function Ta(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ea=e,ya):e}}var Ea=null;function Da(){if(Ea===null)throw Error(i(459));var e=Ea;return Ea=null,e}function Oa(e){if(e===ya||e===xa)throw Error(i(483))}var ka=null,Aa=0;function ja(e){var t=Aa;return Aa+=1,ka===null&&(ka=[]),wa(ka,e,t)}function Ma(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Na(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Pa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ci(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=fi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ae&&Ta(i)===t.type)?(t=a(t,n.props),Ma(t,n),t.return=e,t):(t=ui(n.type,n.key,n.props,null,e.mode,r),Ma(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=mi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=di(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ui(t.type,t.key,t.props,null,e.mode,n),Ma(n,t),n.return=e,n;case v:return t=mi(t,e.mode,n),t.return=e,t;case ae:return t=Ta(t),f(e,t,n)}if(fe(t)||le(t))return t=di(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ja(t),n);if(t.$$typeof===te)return f(e,$i(e,t),n);Na(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case ae:return n=Ta(n),p(e,t,n,r)}if(fe(n)||le(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ja(n),r);if(n.$$typeof===te)return p(e,t,$i(e,n),r);Na(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ae:return r=Ta(r),m(e,t,n,r,i)}if(fe(r)||le(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ja(r),i);if(r.$$typeof===te)return m(e,t,n,$i(t,r),i);Na(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&Ei(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&Ei(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&Ei(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),H&&Ei(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&Ei(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),H&&Ei(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ae&&Ta(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ma(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=di(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ui(o.type,o.key,o.props,null,e.mode,c),Ma(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=mi(o,e.mode,c),c.return=e,e=c}return s(e);case ae:return o=Ta(o),b(e,r,o,c)}if(fe(o))return h(e,r,o,c);if(le(o)){if(l=le(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,ja(o),c);if(o.$$typeof===te)return b(e,r,$i(e,o),c);Na(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=fi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Aa=0;var i=b(e,t,n,r);return ka=null,i}catch(t){if(t===ya||t===xa)throw t;var a=oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Fa=Pa(!0),Ia=Pa(!1),La=!1;function Ra(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function za(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Va(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ri(e),ni(e,null,n),t}return $r(e,r,t,n),ri(e)}function Ha(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ft(e,n)}}function Ua(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Wa=!1;function Ga(){if(Wa){var e=ua;if(e!==null)throw e}}function Ka(e,t,n,r){Wa=!1;var i=e.updateQueue;La=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===la&&(Wa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:La=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function qa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Ja(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)qa(n[e],t)}var Ya=ge(null),Xa=ge(0);function Za(e,t){e=Ul,T(Xa,e),T(Ya,t),Ul=e|t.baseLanes}function Qa(){T(Xa,Ul),T(Ya,Ya.current)}function $a(){Ul=Xa.current,_e(Ya),_e(Xa)}var eo=ge(null),to=null;function no(e){var t=e.alternate;T(so,so.current&1),T(eo,e),to===null&&(t===null||Ya.current!==null||t.memoizedState!==null)&&(to=e)}function ro(e){T(so,so.current),T(eo,e),to===null&&(to=e)}function io(e){e.tag===22?(T(so,so.current),T(eo,e),to===null&&(to=e)):ao(e)}function ao(){T(so,so.current),T(eo,eo.current)}function oo(e){_e(eo),to===e&&(to=null),_e(so)}var so=ge(0);function co(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var lo=0,U=null,W=null,uo=null,fo=!1,po=!1,mo=!1,ho=0,go=0,_o=null,vo=0;function yo(){throw Error(i(321))}function bo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kr(e[n],t[n]))return!1;return!0}function xo(e,t,n,r,i,a){return lo=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Rs:zs,mo=!1,a=n(r,i),mo=!1,po&&(a=Co(t,n,r,i)),So(e),a}function So(e){C.H=Ls;var t=W!==null&&W.next!==null;if(lo=0,uo=W=U=null,fo=!1,go=0,_o=null,t)throw Error(i(300));e===null||nc||(e=e.dependencies,e!==null&&Xi(e)&&(nc=!0))}function Co(e,t,n,r){U=e;var a=0;do{if(po&&(_o=null),go=0,po=!1,25<=a)throw Error(i(301));if(a+=1,uo=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}C.H=Bs,o=t(n,r)}while(po);return o}function wo(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?jo(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function To(){var e=ho!==0;return ho=0,e}function Eo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Do(e){if(fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fo=!1}lo=0,uo=W=U=null,po=!1,go=ho=0,_o=null}function Oo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return uo===null?U.memoizedState=uo=e:uo=uo.next=e,uo}function ko(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=uo===null?U.memoizedState:uo.next;if(t!==null)uo=t,W=e;else{if(e===null)throw U.alternate===null?Error(i(467)):Error(i(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},uo===null?U.memoizedState=uo=e:uo=uo.next=e}return uo}function Ao(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var t=go;return go+=1,_o===null&&(_o=[]),e=wa(_o,e,t),t=U,(uo===null?t.memoizedState:uo.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Rs:zs),e}function Mo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return jo(e);if(e.$$typeof===te)return Qi(e)}throw Error(i(438,String(e)))}function No(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Ao(),U.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=se;return t.index++,n}function Po(e,t){return typeof t==`function`?t(e):t}function Fo(e){return Io(ko(),W,e)}function Io(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(lo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===la&&(d=!0);else if((lo&p)===p){u=u.next,p===la&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,Gl|=p;f=u.action,mo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!kr(o,e.memoizedState)&&(nc=!0,d&&(n=ua,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Lo(e){var t=ko(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);kr(o,t.memoizedState)||(nc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ro(e,t,n){var r=U,a=ko(),o=H;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!kr((W||a).memoizedState,n);if(s&&(a.memoizedState=n,nc=!0),a=a.queue,ls(Vo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||uo!==null&&uo.memoizedState.tag&1){if(r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||lo&127||zo(r,t,n)}return n}function zo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t=Ao(),U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bo(e,t,n,r){t.value=n,t.getSnapshot=r,Ho(t)&&Uo(e)}function Vo(e,t,n){return n(function(){Ho(t)&&Uo(e)})}function Ho(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kr(e,n)}catch{return!0}}function Uo(e){var t=ti(e,2);t!==null&&hu(t,e,2)}function Wo(e){var t=Oo();if(typeof e==`function`){var n=e;if(e=n(),mo){Ye(!0);try{n()}finally{Ye(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t}function Go(e,t,n,r){return e.baseState=n,Io(e,W,typeof r==`function`?r:Po)}function Ko(e,t,n,r,a){if(Ps(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};C.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,qo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function qo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),Jo(e,t,s)}catch(n){Xo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),Jo(e,t,a)}catch(n){Xo(e,t,n)}}function Jo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Yo(e,t,n)},function(n){return Xo(e,t,n)}):Yo(e,t,n)}function Yo(e,t,n){t.status=`fulfilled`,t.value=n,Zo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,qo(e,n)))}function Xo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Zo(t),t=t.next;while(t!==r)}e.action=null}function Zo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qo(e,t){return t}function $o(e,t){if(H){var n=q.formState;if(n!==null){a:{var r=U;if(H){if(V){b:{for(var i=V,a=Ni;i.nodeType!==8;)if(!a||(i=cf(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){V=cf(i.nextSibling),r=i.data===`F!`;break a}}Fi(r)}r=!1}r&&(t=n[0])}}return n=Oo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:t},n.queue=r,n=js.bind(null,U,r),r.dispatch=n,r=Wo(!1),a=Ns.bind(null,U,!1,r.queue),r=Oo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ko.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function es(e){return ts(ko(),W,e)}function ts(e,t,n){if(t=Io(e,t,Qo)[0],e=Fo(Po)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=jo(t)}catch(e){throw e===ya?xa:e}else r=t;t=ko();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,is(9,{destroy:void 0},ns.bind(null,i,n),null)),[r,a,e]}function ns(e,t){e.action=t}function rs(e){var t=ko(),n=W;if(n!==null)return ts(t,n,e);ko(),t=t.memoizedState,n=ko();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=U.updateQueue,t===null&&(t=Ao(),U.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function as(){return ko().memoizedState}function os(e,t,n,r){var i=Oo();U.flags|=e,i.memoizedState=is(1|t,{destroy:void 0},n,r===void 0?null:r)}function ss(e,t,n,r){var i=ko();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&bo(r,W.memoizedState.deps)?i.memoizedState=is(t,a,n,r):(U.flags|=e,i.memoizedState=is(1|t,a,n,r))}function cs(e,t){os(8390656,8,e,t)}function ls(e,t){ss(2048,8,e,t)}function us(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=Ao(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ds(e){var t=ko().memoizedState;return us({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function fs(e,t){return ss(4,2,e,t)}function ps(e,t){return ss(4,4,e,t)}function ms(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hs(e,t,n){n=n==null?null:n.concat([e]),ss(4,4,ms.bind(null,t,e),n)}function gs(){}function _s(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&bo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vs(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&bo(t,r[1]))return r[0];if(r=e(),mo){Ye(!0);try{e()}finally{Ye(!1)}}return n.memoizedState=[r,t],r}function ys(e,t,n){return n===void 0||lo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),U.lanes|=e,Gl|=e,n)}function bs(e,t,n,r){return kr(n,t)?n:Ya.current===null?!(lo&42)||lo&1073741824&&!(Y&261930)?(nc=!0,e.memoizedState=n):(e=mu(),U.lanes|=e,Gl|=e,t):(e=ys(e,n,r),kr(e,t)||(nc=!0),e)}function xs(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};C.T=s,Ns(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ms(e,t,pa(c,r),pu(e)):Ms(e,t,r,pu(e))}catch(n){Ms(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function Ss(){}function Cs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ws(e).queue;xs(e,a,t,pe,n===null?Ss:function(){return Ts(e),n(r)})}function ws(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:pe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ts(e){var t=ws(e);t.next===null&&(t=e.alternate.memoizedState),Ms(e,t.next.queue,{},pu())}function Es(){return Qi(Qf)}function Ds(){return ko().memoizedState}function Os(){return ko().memoizedState}function ks(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ba(n);var r=Va(t,e,n);r!==null&&(hu(r,t,n),Ha(r,t,n)),t={cache:aa()},e.payload=t;return}t=t.return}}function As(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ps(e)?Fs(t,n):(n=ei(e,t,n,r),n!==null&&(hu(n,e,r),Is(n,t,r)))}function js(e,t,n){Ms(e,t,n,pu())}function Ms(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ps(e))Fs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,kr(s,o))return $r(e,t,i,0),q===null&&Qr(),!1}catch{}if(n=ei(e,t,i,r),n!==null)return hu(n,e,r),Is(n,t,r),!0}return!1}function Ns(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ps(e)){if(t)throw Error(i(479))}else t=ei(e,n,r,2),t!==null&&hu(t,e,2)}function Ps(e){var t=e.alternate;return e===U||t!==null&&t===U}function Fs(e,t){po=fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Is(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ft(e,n)}}var Ls={readContext:Qi,use:Mo,useCallback:yo,useContext:yo,useEffect:yo,useImperativeHandle:yo,useLayoutEffect:yo,useInsertionEffect:yo,useMemo:yo,useReducer:yo,useRef:yo,useState:yo,useDebugValue:yo,useDeferredValue:yo,useTransition:yo,useSyncExternalStore:yo,useId:yo,useHostTransitionStatus:yo,useFormState:yo,useActionState:yo,useOptimistic:yo,useMemoCache:yo,useCacheRefresh:yo};Ls.useEffectEvent=yo;var Rs={readContext:Qi,use:Mo,useCallback:function(e,t){return Oo().memoizedState=[e,t===void 0?null:t],e},useContext:Qi,useEffect:cs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),os(4194308,4,ms.bind(null,t,e),n)},useLayoutEffect:function(e,t){return os(4194308,4,e,t)},useInsertionEffect:function(e,t){os(4,2,e,t)},useMemo:function(e,t){var n=Oo();t=t===void 0?null:t;var r=e();if(mo){Ye(!0);try{e()}finally{Ye(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Oo();if(n!==void 0){var i=n(t);if(mo){Ye(!0);try{n(t)}finally{Ye(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=As.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Oo();return e={current:e},t.memoizedState=e},useState:function(e){e=Wo(e);var t=e.queue,n=js.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gs,useDeferredValue:function(e,t){return ys(Oo(),e,t)},useTransition:function(){var e=Wo(!1);return e=xs.bind(null,U,e.queue,!0,!1),Oo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,a=Oo();if(H){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||zo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,cs(Vo.bind(null,r,o,e),[e]),r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,o,n,t),null),n},useId:function(){var e=Oo(),t=q.identifierPrefix;if(H){var n=Ti,r=wi;n=(r&~(1<<32-Xe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=ho++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Es,useFormState:$o,useActionState:$o,useOptimistic:function(e){var t=Oo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ns.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:No,useCacheRefresh:function(){return Oo().memoizedState=ks.bind(null,U)},useEffectEvent:function(e){var t=Oo(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},zs={readContext:Qi,use:Mo,useCallback:_s,useContext:Qi,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Fo,useRef:as,useState:function(){return Fo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){return bs(ko(),W.memoizedState,e,t)},useTransition:function(){var e=Fo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:es,useActionState:es,useOptimistic:function(e,t){return Go(ko(),W,e,t)},useMemoCache:No,useCacheRefresh:Os};zs.useEffectEvent=ds;var Bs={readContext:Qi,use:Mo,useCallback:_s,useContext:Qi,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Lo,useRef:as,useState:function(){return Lo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){var n=ko();return W===null?ys(n,e,t):bs(n,W.memoizedState,e,t)},useTransition:function(){var e=Lo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){var n=ko();return W===null?(n.baseState=e,[e,n.queue.dispatch]):Go(n,W,e,t)},useMemoCache:No,useCacheRefresh:Os};Bs.useEffectEvent=ds;function Vs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ba(r);i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(hu(t,e,r),Ha(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ba(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(hu(t,e,r),Ha(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ba(n);r.tag=2,t!=null&&(r.callback=t),t=Va(e,r,n),t!==null&&(hu(t,e,n),Ha(t,e,n))}};function Us(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ar(n,r)||!Ar(i,a):!0}function Ws(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hs.enqueueReplaceState(t,t.state,null)}function Gs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ks(e){Jr(e)}function qs(e){console.error(e)}function Js(e){Jr(e)}function Ys(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Xs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){return n=Ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Ys(e,t)},n}function Qs(e){return e=Ba(e),e.tag=3,e}function $s(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Xs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Xs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ec(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Yi(t,n,a,!0),n=eo.current,n!==null){switch(n.tag){case 31:case 13:return to===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(H)return t=eo.current,t===null?(r!==Pi&&(t=Error(i(423),{cause:r}),Vi(gi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=gi(r,n),a=Zs(e.stateNode,r,a),Ua(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Pi&&(e=Error(i(422),{cause:r}),Vi(gi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=gi(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Zs(n.stateNode,r,e),Ua(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Qs(a),$s(a,e,n,r),Ua(n,a),!1}n=n.return}while(n!==null);return!1}var tc=Error(i(461)),nc=!1;function rc(e,t,n,r){t.child=e===null?Ia(t,null,n,r):Fa(t,e.child,n,r)}function ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Zi(t),r=xo(e,t,n,o,a,i),s=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(H&&s&&Oi(t),t.flags|=1,rc(e,t,r,i),t.child)}function ac(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!si(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,oc(e,t,a,r,i)):(e=ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!kc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ar:n,n(o,r)&&e.ref===t.ref)return Oc(e,t,i)}return t.flags|=1,e=ci(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ar(a,r)&&e.ref===t.ref){if(nc=!1,t.pendingProps=r=a,kc(e,i))e.flags&131072&&(nc=!0);else return t.lanes=e.lanes,Oc(e,t,i)}}return mc(e,t,n,r,i)}function sc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_a(t,a===null?null:a.cachePool),a===null?Qa():Za(t,a),io(t);else return r=t.lanes=536870912,lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_a(t,null),Qa(),ao(t)):(_a(t,a.cachePool),Za(t,a),ao(t),t.memoizedState=null);return rc(e,t,i,n),t.child}function cc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lc(e,t,n,r,i){var a=ga();return a=a===null?null:{parent:ia._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_a(t,null),Qa(),io(t),e!==null&&Yi(e,t,r,!0),t.childLanes=i,null}function uc(e,t){return t=Cc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function dc(e,t,n){return Fa(t,e.child,null,n),e=uc(t,t.pendingProps),e.flags|=2,oo(t),t.memoizedState=null,e}function fc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=uc(t,r),t.lanes=536870912,cc(null,e);if(ro(t),(e=V)?(e=rf(e,Ni),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,V=null)):e=null,e===null)throw Fi(t);return t.lanes=536870912,null}return uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ro(t),a){if(t.flags&256)t.flags&=-257,t=dc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(nc||Yi(e,t,n,!1),a=(n&e.childLanes)!==0,nc||a){if(r=q,r!==null&&(s=pt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ti(e,s),hu(r,e,s),tc;Du(),t=dc(e,t,n)}else e=o.treeContext,V=cf(s.nextSibling),ji=t,H=!0,Mi=null,Ni=!1,e!==null&&Ai(t,e),t=uc(t,r),t.flags|=4096;return t}return e=ci(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function mc(e,t,n,r,i){return Zi(t),n=xo(e,t,n,r,void 0,i),r=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(H&&r&&Oi(t),t.flags|=1,rc(e,t,n,i),t.child)}function hc(e,t,n,r,i,a){return Zi(t),t.updateQueue=null,n=Co(t,r,n,i),So(e),r=To(),e!==null&&!nc?(Eo(e,t,a),Oc(e,t,a)):(H&&r&&Oi(t),t.flags|=1,rc(e,t,n,a),t.child)}function gc(e,t,n,r,i){if(Zi(t),t.stateNode===null){var a=ii,o=n.contextType;typeof o==`object`&&o&&(a=Qi(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Hs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ra(t),o=n.contextType,a.context=typeof o==`object`&&o?Qi(o):ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Vs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Hs.enqueueReplaceState(a,a.state,null),Ka(t,r,a,i),Ga(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Gs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ii,typeof u==`object`&&u&&(o=Qi(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ws(t,a,r,o),La=!1;var f=t.memoizedState;a.state=f,Ka(t,r,a,i),Ga(),l=t.memoizedState,s||f!==l||La?(typeof d==`function`&&(Vs(t,n,d,r),l=t.memoizedState),(c=La||Us(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,za(e,t),o=t.memoizedProps,u=Gs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ii,typeof l==`object`&&l&&(c=Qi(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ws(t,a,r,c),La=!1,f=t.memoizedState,a.state=f,Ka(t,r,a,i),Ga();var p=t.memoizedState;o!==d||f!==p||La||e!==null&&e.dependencies!==null&&Xi(e.dependencies)?(typeof s==`function`&&(Vs(t,n,s,r),p=t.memoizedState),(u=La||Us(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Xi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,pc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Fa(t,e.child,null,i),t.child=Fa(t,null,n,i)):rc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Oc(e,t,i),e}function _c(e,t,n,r){return zi(),t.flags|=256,rc(e,t,n,r),t.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(e){return{baseLanes:e,cachePool:va()}}function bc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function xc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(so.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(a?no(t):ao(t),(e=V)?(e=rf(e,Ni),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,V=null)):e=null,e===null)throw Fi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(ao(t),a=t.mode,c=Cc({mode:`hidden`,children:c},a),r=di(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(null,r)):(no(t),Sc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(no(t),t.flags&=-257,t=wc(e,t,n)):t.memoizedState===null?(ao(t),c=r.fallback,a=t.mode,r=Cc({mode:`visible`,children:r.children},a),c=di(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Fa(t,e.child,null,n),r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,t=cc(null,r)):(ao(t),t.child=e.child,t.flags|=128,t=null);else if(no(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Vi({value:r,source:null,stack:null}),t=wc(e,t,n)}else if(nc||Yi(e,t,n,!1),s=(n&e.childLanes)!==0,nc||s){if(s=q,s!==null&&(r=pt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ti(e,r),hu(s,e,r),tc;af(c)||Du(),t=wc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,V=cf(c.nextSibling),ji=t,H=!0,Mi=null,Ni=!1,e!==null&&Ai(t,e),t=Sc(t,r.children),t.flags|=4096);return t}return a?(ao(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=ci(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=di(c,a,n,null),c.flags|=2):c=ci(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,cc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=yc(n):(a=c.cachePool,a===null?a=va():(l=ia._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(e.child,r)):(no(t),n=e.child,e=n.sibling,n=ci(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Sc(e,t){return t=Cc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Cc(e,t){return e=oi(22,e,null,t),e.lanes=0,e}function wc(e,t,n){return Fa(t,e.child,null,n),e=Sc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),qi(e.return,t,n)}function Ec(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Dc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=so.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,T(so,o),rc(e,t,r,n),r=H?bi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tc(e,n,t);else if(e.tag===19)Tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&co(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ec(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&co(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ec(t,!0,n,null,a,r);break;case`together`:Ec(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Oc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Yi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ci(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ci(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Xi(e)))}function Ac(e,t,n){switch(t.tag){case 3:Se(t,t.stateNode.containerInfo),Gi(t,ia,e.memoizedState.cache),zi();break;case 27:case 5:we(t);break;case 4:Se(t,t.stateNode.containerInfo);break;case 10:Gi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ro(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(no(t),e=Oc(e,t,n),e===null?null:e.sibling):xc(e,t,n):(no(t),t.flags|=128,null);no(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(Yi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Dc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),T(so,so.current),r)break;return null;case 22:return t.lanes=0,sc(e,t,n,t.pendingProps);case 24:Gi(t,ia,e.memoizedState.cache)}return Oc(e,t,n)}function jc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)nc=!0;else{if(!kc(e,n)&&!(t.flags&128))return nc=!1,Ac(e,t,n);nc=!!(e.flags&131072)}}else nc=!1,H&&t.flags&1048576&&Di(t,bi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ta(t.elementType),t.type=e,typeof e==`function`)si(e)?(r=Gs(e,r),t.tag=1,t=gc(null,t,e,r,n)):(t.tag=0,t=mc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===S){t.tag=11,t=ic(null,t,e,r,n);break a}if(a===ie){t.tag=14,t=ac(null,t,e,r,n);break a}}throw t=de(e)||e,Error(i(306,t,``))}}return t;case 0:return mc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Gs(r,t.pendingProps),gc(e,t,r,a,n);case 3:a:{if(Se(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,za(e,t),Ka(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Gi(t,ia,r),r!==o.cache&&Ji(t,[ia],n,!0),Ga(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=_c(e,t,r,n);break a}if(r!==a){a=gi(Error(i(424)),t),Vi(a),t=_c(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(V=cf(e.firstChild),ji=t,H=!0,Mi=null,Ni=!0,n=Ia(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(zi(),r===a){t=Oc(e,t,n);break a}rc(e,t,r,n)}t=t.child}return t;case 26:return pc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(n=t.type,e=t.pendingProps,r=Bd(be.current).createElement(n),r[yt]=t,r[bt]=e,Pd(r,n,e),Mt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return we(t),e===null&&H&&(r=t.stateNode=ff(t.type,t.pendingProps,be.current),ji=t,Ni=!0,a=V,Zd(t.type)?(lf=a,V=cf(r.firstChild)):V=a),rc(e,t,t.pendingProps.children,n),pc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((a=r=V)&&(r=tf(r,t.type,t.pendingProps,Ni),r===null?a=!1:(t.stateNode=r,ji=t,V=cf(r.firstChild),Ni=!1,a=!0)),a||Fi(t)),we(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=xo(e,t,wo,null,null,n),Qf._currentValue=a),pc(e,t),rc(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=V)&&(n=nf(n,t.pendingProps,Ni),n===null?e=!1:(t.stateNode=n,ji=t,V=null,e=!0)),e||Fi(t)),null;case 13:return xc(e,t,n);case 4:return Se(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Fa(t,null,r,n):rc(e,t,r,n),t.child;case 11:return ic(e,t,t.type,t.pendingProps,n);case 7:return rc(e,t,t.pendingProps,n),t.child;case 8:return rc(e,t,t.pendingProps.children,n),t.child;case 12:return rc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Gi(t,t.type,r.value),rc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,Zi(t),a=Qi(a),r=r(a),t.flags|=1,rc(e,t,r,n),t.child;case 14:return ac(e,t,t.type,t.pendingProps,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 19:return Dc(e,t,n);case 31:return fc(e,t,n);case 22:return sc(e,t,n,t.pendingProps);case 24:return Zi(t),r=Qi(ia),e===null?(a=ga(),a===null&&(a=q,o=aa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ra(t),Gi(t,ia,a)):((e.lanes&n)!==0&&(za(e,t),Ka(t,null,null,n),Ga()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Gi(t,ia,r),r!==a.cache&&Ji(t,[ia],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Gi(t,ia,r))),rc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Mc(e){e.flags|=4}function Nc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ea=Sa,ba}}else e.flags&=-16777217}function Pc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw Ea=Sa,ba}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:st(),e.lanes|=t,Yl|=t)}function Ic(e,t){if(!H)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function G(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Lc(e,t,n){var r=t.pendingProps;switch(ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return G(t),null;case 1:return G(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ki(ia),Ce(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?Mc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Bi())),G(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Mc(t),o===null?(G(t),Nc(t,a,null,r,n)):(G(t),Pc(t,o))):o?o===e.memoizedState?(G(t),t.flags&=-16777217):(Mc(t),G(t),Pc(t,o)):(e=e.memoizedProps,e!==r&&Mc(t),G(t),Nc(t,a,e,r,n)),null;case 27:if(Te(t),n=be.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),null}e=ve.current,Ri(t)?Ii(t,e):(e=ff(a,r,n),t.stateNode=e,Mc(t))}return G(t),null;case 5:if(Te(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),null}if(o=ve.current,Ri(t))Ii(t,o);else{var s=Bd(be.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[yt]=t,o[bt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Mc(t)}}return G(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=be.current,Ri(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ji,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[yt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Fi(t,!0)}else e=Bd(e).createTextNode(r),e[yt]=t,t.stateNode=e}return G(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ri(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[yt]=t}else zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),e=!1}else n=Bi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(oo(t),t):(oo(t),null);if(t.flags&128)throw Error(i(558))}return G(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ri(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[yt]=t}else zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),a=!1}else a=Bi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(oo(t),t):(oo(t),null)}return oo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),G(t),null);case 4:return Ce(),e===null&&Sd(t.stateNode.containerInfo),G(t),null;case 10:return Ki(t.type),G(t),null;case 19:if(_e(so),r=t.memoizedState,r===null)return G(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Ic(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=co(e),o!==null){for(t.flags|=128,Ic(r,!1),e=o.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)li(n,e),n=n.sibling;return T(so,so.current&1|2),H&&Ei(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Re()>tu&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}}else{if(!a){if(e=co(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Ic(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!H)return G(t),null}else 2*Re()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(G(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Re(),e.sibling=null,n=so.current,T(so,a?n&1|2:n&1),H&&Ei(t,r.treeForkCount),e);case 22:case 23:return oo(t),$a(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(G(t),t.subtreeFlags&6&&(t.flags|=8192)):G(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&_e(ha),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ki(ia),G(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Rc(e,t){switch(ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ki(ia),Ce(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Te(t),null;case 31:if(t.memoizedState!==null){if(oo(t),t.alternate===null)throw Error(i(340));zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(oo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _e(so),null;case 4:return Ce(),null;case 10:return Ki(t.type),null;case 22:case 23:return oo(t),$a(),e!==null&&_e(ha),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ki(ia),null;case 25:return null;default:return null}}function zc(e,t){switch(ki(t),t.tag){case 3:Ki(ia),Ce();break;case 26:case 27:case 5:Te(t);break;case 4:Ce();break;case 31:t.memoizedState!==null&&oo(t);break;case 13:oo(t);break;case 19:_e(so);break;case 10:Ki(t.type);break;case 22:case 23:oo(t),$a(),e!==null&&_e(ha);break;case 24:Ki(ia)}}function Bc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Vc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Hc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ja(t,n)}catch(t){Z(e,e.return,t)}}}function Uc(e,t,n){n.props=Gs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Wc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Gc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Kc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function qc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[bt]=t}catch(t){Z(e,e.return,t)}}function Jc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Yc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Xc(e,t,n),e=e.sibling;e!==null;)Xc(e,t,n),e=e.sibling}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[yt]=e,t[bt]=n}catch(t){Z(e,e.return,t)}}var $c=!1,el=!1,tl=!1,nl=typeof WeakSet==`function`?WeakSet:Set,rl=null;function il(e,t){if(e=e.containerInfo,Rd=sp,e=N(e),Nr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,rl=t;rl!==null;)if(t=rl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,rl=e;else for(;rl!==null;){switch(t=rl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Gs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,rl=e;break}rl=t.return}}function al(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Bc(5,n);break;case 1:if(bl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Gs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Hc(n),r&512&&Wc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ja(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Qc(n);case 26:case 5:bl(e,n),t===null&&r&4&&Kc(n),r&512&&Wc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||$c,!r){t=t!==null&&t.memoizedState!==null||el,i=$c;var a=el;$c=r,(el=t)&&!a?Sl(e,n,!!(n.subtreeFlags&8772)):bl(e,n),$c=i,el=a}break;case 30:break;default:bl(e,n)}}function ol(e){var t=e.alternate;t!==null&&(e.alternate=null,ol(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Dt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sl=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(Je&&typeof Je.onCommitFiberUnmount==`function`)try{Je.onCommitFiberUnmount(qe,n)}catch{}switch(n.tag){case 26:el||Gc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:el||Gc(n,t);var r=sl,i=cl;Zd(n.type)&&(sl=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),sl=r,cl=i;break;case 5:el||Gc(n,t);case 6:if(r=sl,i=cl,sl=null,ll(e,t,n),sl=r,cl=i,sl!==null){if(cl)try{(sl.nodeType===9?sl.body:sl.nodeName===`HTML`?sl.ownerDocument.body:sl).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{sl.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:sl!==null&&(cl?(e=sl,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(sl,n.stateNode));break;case 4:r=sl,i=cl,sl=n.stateNode.containerInfo,cl=!0,ll(e,t,n),sl=r,cl=i;break;case 0:case 11:case 14:case 15:Vc(2,n,t),el||Vc(4,n,t),ll(e,t,n);break;case 1:el||(Gc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Uc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:el=(r=el)||n.memoizedState!==null,ll(e,t,n),el=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new nl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){sl=c.stateNode,cl=!1;break a}break;case 5:sl=c.stateNode,cl=!1;break a;case 3:case 4:sl=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(sl===null)throw Error(i(160));ul(o,s,a),sl=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Vc(3,e,e.return),Bc(3,e),Vc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&64&&$c&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[Et]||o[yt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[yt]=e,Mt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[yt]=e,Mt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode)}else e.stateNode=If(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&qc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),n!==null&&r&4&&qc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),e.flags&32){a=e.stateNode;try{an(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,qc(e,a,n===null?a:n.memoizedProps)),r&1024&&(tl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}tl&&(tl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Re()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=$c,d=el;if($c=u||a,el=d||l,hl(t,e),el=d,$c=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||$c||el||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Jc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Zc(e,Yc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(an(o,``),n.flags&=-33),Zc(e,Yc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Xc(e,Yc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)al(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vc(4,t,t.return),xl(t);break;case 1:Gc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Uc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Gc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Bc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)qa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Hc(a),Wc(a,a.return);break;case 27:Qc(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&Kc(a),Wc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Wc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&oa(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Bc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Bc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Vc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;rl!==null;){var n=rl;switch(n.tag){case 0:case 11:case 15:Vc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:oa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,rl=r;else a:for(n=e;rl!==null;){r=rl;var i=r.sibling,a=r.return;if(ol(r),r===n){rl=null;break a}if(i!==null){i.return=a,rl=i;break a}rl=a}}}var Ll={getCacheForType:function(e){var t=Qi(ia),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Qi(ia).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:C.T===null?gt():dd()}function mu(){if(Jl===0){if(!(Y&536870912)||H){var e=tt;tt<<=1,!(tt&3932160)&&(tt=262144),Jl=e}else Jl=536870912}return e=eo.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),lt(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||at(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n))a=Ou(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Re(),10<a)){if(yu(r,t,Jl,!Bl),it(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}break}}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},jl(t,a,d);var m=(a&62914560)===a?$l-Re():(a&4194048)===a?eu-Re():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!kr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Xe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&dt(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Wi=Ui=null,Do(e),ka=null,Aa=0,e=J;for(;e!==null;)zc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=ci(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=at(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Xe(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,Qr(),n}function Cu(e,t){U=null,C.H=Ls,t===ya||t===xa?(t=Da(),X=3):t===ba?(t=Da(),X=4):X=t===tc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Ys(e,gi(t,e.current)))}function wu(){var e=eo.current;return e===null?!0:(Y&4194048)===Y?to===null:(Y&62914560)===Y||Y&536870912?e===to:!1}function Tu(){var e=C.H;return C.H=Ls,e===null?Ls:e}function Eu(){var e=C.A;return C.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&eo.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:eo.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Wi=Ui=null,K=r,C.H=i,C.A=a,J===null&&(q=null,Y=0,Qr()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=Re()+500,Su(e,t)):Vl=at(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Ca(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ca(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Wi=Ui=null,C.H=r,C.A=a,K=n,J===null?(q=null,Y=0,Qr(),Wl):0}function ju(){for(;J!==null&&!Ie();)Mu(J)}function Mu(e){var t=jc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=hc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Do(t);default:zc(n,t),t=J=li(t,Ul),t=jc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Wi=Ui=null,Do(t),ka=null,Aa=0;var i=t.return;try{if(ec(e,i,t,n,Y)){Wl=1,Ys(e,gi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Ys(e,gi(n,e.current)),J=null;return}t.flags&32768?(H||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=eo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Lc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=Rc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Zr,ut(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(He,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,a=w.p,w.p=2,s=K,K|=4;try{il(e,t,n)}finally{K=s,w.p=a,C.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=N(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Mr(s.ownerDocument.documentElement,s)){if(c!==null&&Nr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=M(s,h),v=M(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,w.p=r,C.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=K;K|=4;try{al(e,t.alternate,t)}finally{K=i,w.p=r,C.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Le();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ht(n),t=t.stateNode,Je&&typeof Je.onCommitFiberRoot==`function`)try{Je.onCommitFiberRoot(qe,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=C.T,i=w.p,w.p=2,C.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{C.T=t,w.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ht(su),r=C.T,a=w.p;try{w.p=32>n?32:n,C.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),Je&&typeof Je.onPostCommitFiberRoot==`function`)try{Je.onPostCommitFiberRoot(qe,o)}catch{}return!0}finally{w.p=a,C.T=r,Vu(e,t)}}function Wu(e,t,n){t=gi(n,t),t=Zs(e.stateNode,t,2),e=Va(e,t,2),e!==null&&(lt(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=gi(n,e),n=Qs(2),r=Va(t,n,2),r!==null&&($s(n,r,t,e),lt(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>Re()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=st()),e=ti(e,t),e!==null&&(lt(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Pe(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Xe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=it(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||at(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Re(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Xe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ot(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=it(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Fe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||at(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Fe(r),ht(n)){case 2:case 8:n=Ve;break;case 32:n=He;break;case 268435456:n=We;break;default:n=He}return r=cd.bind(null,e),n=Pe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Fe(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=it(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Re()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?Pe(Be,ad):od()})}function dd(){if(nd===0){var e=la;e===0&&(e=et,et<<=1,!(et&261888)&&(et=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:fn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[bt]||null).action),o=r.submitter;o&&(t=(t=o[bt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Pn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Cs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Cs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Kr.length;hd++){var gd=Kr[hd];qr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}qr(R,`onAnimationEnd`),qr(Vr,`onAnimationIteration`),qr(Hr,`onAnimationStart`),qr(`dblclick`,`onDoubleClick`),qr(`focusin`,`onFocus`),qr(`focusout`,`onBlur`),qr(Ur,`onTransitionRun`),qr(z,`onTransitionStart`),qr(Wr,`onTransitionCancel`),qr(B,`onTransitionEnd`),It(`onMouseEnter`,[`mouseout`,`mouseover`]),It(`onMouseLeave`,[`mouseout`,`mouseover`]),It(`onPointerEnter`,[`pointerout`,`pointerover`]),It(`onPointerLeave`,[`pointerout`,`pointerover`]),Ft(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ft(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ft(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ft(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[St];n===void 0&&(n=t[St]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Nt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!Cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ot(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}bn(function(){var r=a,i=hn(n),s=[];a:{var c=Gr.get(e);if(c!==void 0){var l=Pn,u=e;switch(e){case`keypress`:if(kn(n)===0)break a;case`keydown`:case`keyup`:l=Qn;break;case`focusin`:u=`focus`,l=Un;break;case`focusout`:u=`blur`,l=Un;break;case`beforeblur`:case`afterblur`:l=Un;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Vn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Hn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=er;break;case R:case Vr:case Hr:l=Wn;break;case B:l=tr;break;case`scroll`:case`scrollend`:l=In;break;case`wheel`:l=nr;break;case`copy`:case`cut`:case`paste`:l=Gn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=$n;break;case`toggle`:case`beforetoggle`:l=rr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=xn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==mn&&(u=n.relatedTarget||n.fromElement)&&(Ot(u)||u[xt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Ot(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Vn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=$n,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:At(l),h=u==null?c:At(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Ot(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?At(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=Cr;else if(_r(c)){if(wr)v=A;else{v=O;var y=Or}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&ln(r.elementType)&&(v=Cr):v=k;if(v&&=v(e,r)){vr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&en(c,`number`,c.value)}switch(y=r?At(r):window,e){case`focusin`:(_r(y)||y.contentEditable===`true`)&&(Pr=y,Fr=r,Ir=null);break;case`focusout`:Ir=Fr=Pr=null;break;case`mousedown`:Lr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Lr=!1,F(s,n,i);break;case`selectionchange`:if(P)break;case`keydown`:case`keyup`:F(s,n,i)}var b;if(ar)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else pr?dr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(cr&&n.locale!==`ko`&&(pr||x!==`onCompositionStart`?x===`onCompositionEnd`&&pr&&(b=On()):(Tn=i,En=`value`in Tn?Tn.value:Tn.textContent,pr=!0)),y=Ed(r,x),0<y.length&&(x=new Kn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=fr(n),b!==null&&(x.data=b)))),(b=sr?mr(e,n):hr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Kn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=xn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=xn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=xn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=xn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||an(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&an(e,``+r);break;case`className`:Ht(e,`class`,r);break;case`tabIndex`:Ht(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ht(e,n,r);break;case`style`:cn(e,r,o);break;case`data`:if(t!==`object`){Ht(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=pn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=fn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Vt(e,`popover`,r);break;case`xlinkActuate`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Vt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=un.get(n)||n,Vt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:cn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?an(e,r):(typeof r==`number`||typeof r==`bigint`)&&an(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=pn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Pt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[bt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Vt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}$t(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&tn(e,!!r,n,!0):tn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}rn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(ln(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?tn(e,!!n,n?[]:``,!1):tn(e,!!n,t,!0)):tn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}nn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(ln(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Et]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Dt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Et])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Dt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=w.d;w.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=kt(e);t!==null&&t.tag===5&&t.type===`form`?Ts(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Mt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Zt(n.imageSizes)+`"]`)):i+=`[href="`+Zt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Mt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Zt(r)+`"][href="`+Zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Mt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=jt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Mt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=jt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Mt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=jt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Mt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=be.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=jt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=jt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=jt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Zt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Mt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Zt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Zt(n.href)+`"]`);if(r)return t.instance=r,Mt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Mt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Mt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Mt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Mt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Mt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Et]||a[yt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Mt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Mt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:te,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ct(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ct(0),this.hiddenUpdates=ct(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=oi(3,null,null,t),e.current=a,a.stateNode=e,t=aa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ra(a),e}function tp(e){return e?(e=ii,e):ii}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ba(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Va(e,r,t),n!==null&&(hu(n,e,t),Ha(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ti(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=mt(t);var n=ti(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,up(e,t,n,r)}finally{w.p=a,C.T=i}}function lp(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,up(e,t,n,r)}finally{w.p=a,C.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=kt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=rt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Xe(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=Re()+500,id(0,!1))}}break;case 31:case 13:s=ti(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=hn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Ot(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(ze()){case Be:return 2;case Ve:return 8;case He:case Ue:return 32;case We:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=kt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Ot(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,_t(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,_t(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mn=r,n.target.dispatchEvent(r),mn=null}else return t=kt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=kt(n);a!==null&&(e.splice(t,3),t-=3,Cs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[bt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[bt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[xt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=gt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{qe=zp.inject(Rp),Je=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ks,s=qs,c=Js;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[xt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-accessibility"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
  <path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13" />
  <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
  <path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" />
  <circle cx="16" cy="4" r="1" fill="currentColor" />
</svg>
`,b=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-archive-restore"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13v8" />
  <path d="M20 8v11a2 2 0 0 1-2 2h-2" />
  <path d="M4 8v11a2 2 0 0 0 2 2h2" />
  <path d="m9 16 3-3 3 3" />
  <rect x="2" y="3" width="20" height="5" rx="1" />
</svg>
`,x=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-archive"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="5" x="2" y="3" rx="1" />
  <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
  <path d="M10 12h4" />
</svg>
`,ee=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`,te=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,S=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,ne=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-at-sign"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
</svg>
`,re=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-audio-lines"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 10v3" />
  <path d="M6 6v11" />
  <path d="M10 3v18" />
  <path d="M14 8v7" />
  <path d="M18 5v13" />
  <path d="M22 10v3" />
</svg>
`,ie=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-badge-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,ae=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-bar-chart-3"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>
`,oe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-bell-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" />
  <path d="m2 2 20 20" />
  <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />
</svg>
`,se=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,ce=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-blocks"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />
  <rect x="14" y="2" width="8" height="8" rx="1" />
</svg>
`,le=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-bookmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
</svg>
`,ue=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,de=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-calendar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
</svg>
`,fe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-camera-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
  <path d="m2 2 20 20" />
  <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
  <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
</svg>
`,C=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,w=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M4 4h16v13h-9l-6 4v-4H4Z M8 9h8M8 12h5"/></svg>`,pe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chart-bar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M7 16h8" />
  <path d="M7 11h12" />
  <path d="M7 6h3" />
</svg>
`,me=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chart-no-axes-column"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 21v-6" />
  <path d="M12 21V3" />
  <path d="M19 21V9" />
</svg>
`,he=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-check-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" />
  <path d="m9 11 3 3L22 4" />
</svg>
`,ge=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,_e=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,T=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,ve=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,ye=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-chevrons-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 17 5-5-5-5" />
  <path d="m13 17 5-5-5-5" />
</svg>
`,be=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />
</svg>
`,xe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,Se=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-dot"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,Ce=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-help"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
  <path d="M12 17h.01" />
</svg>
`,we=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-stop"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <rect x="9" y="9" width="6" height="6" rx="1" />
</svg>
`,Te=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-circle-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m15 9-6 6" />
  <path d="m9 9 6 6" />
</svg>
`,Ee=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,De=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-closed-caption"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 9.17a3 3 0 1 0 0 5.66" />
  <path d="M17 9.17a3 3 0 1 0 0 5.66" />
  <rect x="2" y="5" width="20" height="14" rx="2" />
</svg>
`,Oe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-cloud-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 21v-8" />
  <path d="M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
  <path d="m9 18 3 3 3-3" />
</svg>
`,ke=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-cloud-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13v8" />
  <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
  <path d="m9 16 3-3 3 3" />
</svg>
`,Ae=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-contact-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v2" />
  <path d="M17.915 21a6 6 0 1 0-12 0" />
  <path d="M8 2v2" />
  <circle cx="12" cy="11" r="4" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`,je=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-contact"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v2" />
  <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
  <path d="M8 2v2" />
  <circle cx="12" cy="10" r="3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`,Me=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-contrast"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 18a6 6 0 0 0 0-12z" />
</svg>
`,Ne=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,Pe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-dot"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
</svg>
`,Fe=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,Ie=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-alert-title ec-icon-alert-desc" focusable="false">
<title id="ec-icon-alert-title">需要注意 / Attention required</title>
<desc id="ec-icon-alert-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.8a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z"/><path d="M12 8v5m0 4h.01"/></g>
</svg>
`,Le=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-attachment-title ec-icon-attachment-desc" focusable="false">
<title id="ec-icon-attachment-title">附件 / Attachment</title>
<desc id="ec-icon-attachment-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m8 13 7-7a3 3 0 0 1 4.2 4.2l-9 9a5 5 0 0 1-7.1-7.1l9-9M7 16l9-9"/></g>
</svg>
`,Re=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-backup-title ec-icon-backup-desc" focusable="false">
<title id="ec-icon-backup-title">備份 / Backup</title>
<desc id="ec-icon-backup-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v5H5zM3 9h18v12H3zM9 13h6M12 13v5m-3-3 3 3 3-3"/></g>
</svg>
`,ze=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-content-private-title ec-icon-content-private-desc" focusable="false">
<title id="ec-icon-content-private-title">端對端加密狀態 / End-to-end encryption state</title>
<desc id="ec-icon-content-private-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></g>
</svg>
`,Be=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-conversation-title ec-icon-conversation-desc" focusable="false">
<title id="ec-icon-conversation-title">會話 / Conversation</title>
<desc id="ec-icon-conversation-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2Z"/><path d="M7 9h10M7 13h7"/></g>
</svg>
`,Ve=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-device-title ec-icon-device-desc" focusable="false">
<title id="ec-icon-device-title">設備 / Device</title>
<desc id="ec-icon-device-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></g>
</svg>
`,He=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-download-title ec-icon-download-desc" focusable="false">
<title id="ec-icon-download-title">下載附件 / Download attachment</title>
<desc id="ec-icon-download-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></g>
</svg>
`,Ue=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-hierarchy-title ec-icon-hierarchy-desc" focusable="false">
<title id="ec-icon-hierarchy-title">空間與頻道 / Spaces and channels</title>
<desc id="ec-icon-hierarchy-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7v6H4zM13 14h7v6h-7zM7.5 10v7H13"/><path d="M16.5 10V7H11"/></g>
</svg>
`,We=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-identity-change-title ec-icon-identity-change-desc" focusable="false">
<title id="ec-icon-identity-change-title">身份資料發生變更 / Identity information changed</title>
<desc id="ec-icon-identity-change-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8a7 7 0 0 1 12-3l2 2M19 3v4h-4M19 16a7 7 0 0 1-12 3l-2-2M5 21v-4h4"/><path d="M12 9v4m0 3h.01"/></g>
</svg>
`,Ge=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-key-title ec-icon-key-desc" focusable="false">
<title id="ec-icon-key-title">恢復密鑰 / Recovery key</title>
<desc id="ec-icon-key-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4"/><path d="m11 11 10 10m-5-5 3-3m-6 0 3-3"/></g>
</svg>
`,Ke=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-more-title ec-icon-more-desc" focusable="false">
<title id="ec-icon-more-title">更多操作 / More actions</title>
<desc id="ec-icon-more-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></g>
</svg>
`,qe=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-network-title ec-icon-network-desc" focusable="false">
<title id="ec-icon-network-title">連接狀態 / Connection state</title>
<desc id="ec-icon-network-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a12 12 0 0 1 16 0M7 11a7.5 7.5 0 0 1 10 0M10 15a3 3 0 0 1 4 0"/><circle cx="12" cy="19" r=".75"/></g>
</svg>
`,Je=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-offline-title ec-icon-offline-desc" focusable="false">
<title id="ec-icon-offline-title">離線 / Offline</title>
<desc id="ec-icon-offline-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18M5.5 8.5A12 12 0 0 1 4 7m4-2a12 12 0 0 1 12 2M7 11a7.5 7.5 0 0 1 2.5-1.5M13 9a7.5 7.5 0 0 1 4 2M10 15a3 3 0 0 1 4 0"/><circle cx="12" cy="19" r=".75"/></g>
</svg>
`,Ye=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-partial-title ec-icon-partial-desc" focusable="false">
<title id="ec-icon-partial-title">部分目標已接收 / Some required queues accepted</title>
<desc id="ec-icon-partial-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M5 12l2.5 2.5L10 11"/></g>
</svg>
`,Xe=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-pause-title ec-icon-pause-desc" focusable="false">
<title id="ec-icon-pause-title">已暫停 / Paused</title>
<desc id="ec-icon-pause-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M17 4v16"/></g>
</svg>
`,Ze=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-person-title ec-icon-person-desc" focusable="false">
<title id="ec-icon-person-title">身份資料 / Identity information</title>
<desc id="ec-icon-person-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3.5"/><path d="M4.5 21v-2.5a7.5 7.5 0 0 1 15 0V21"/></g>
</svg>
`,Qe=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-recovery-title ec-icon-recovery-desc" focusable="false">
<title id="ec-icon-recovery-title">恢復 / Recovery</title>
<desc id="ec-icon-recovery-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v5H5zM3 9h18v12H3zM12 18v-6m-3 3 3-3 3 3"/></g>
</svg>
`,$e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-retry-title ec-icon-retry-desc" focusable="false">
<title id="ec-icon-retry-title">按既有規則重試 / Retry under the owning contract</title>
<desc id="ec-icon-retry-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7a8 8 0 1 0 1 8M19 3v5h-5"/></g>
</svg>
`,et=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-send-title ec-icon-send-desc" focusable="false">
<title id="ec-icon-send-title">發送訊息 / Send message</title>
<desc id="ec-icon-send-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 19 9-19 9 4-9-4-9Zm4 9h15"/></g>
</svg>
`,tt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-sending-title ec-icon-sending-desc" focusable="false">
<title id="ec-icon-sending-title">等待操作結果 / Awaiting operation result</title>
<desc id="ec-icon-sending-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></g>
</svg>
`,nt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-sent-title ec-icon-sent-desc" focusable="false">
<title id="ec-icon-sent-title">佇列已接收 / Accepted by required queues</title>
<desc id="ec-icon-sent-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></g>
</svg>
`,rt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-server-readable-title ec-icon-server-readable-desc" focusable="false">
<title id="ec-icon-server-readable-title">伺服器端可讀取 / Server-readable</title>
<desc id="ec-icon-server-readable-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><path d="M6.5 6.5h.01M10 6.5h7M3 17s3-4 9-4 9 4 9 4-3 4-9 4-9-4-9-4Z"/><circle cx="12" cy="17" r="2"/></g>
</svg>
`,it=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-settings-title ec-icon-settings-desc" focusable="false">
<title id="ec-icon-settings-title">設置 / Settings</title>
<desc id="ec-icon-settings-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></g>
</svg>
`,at=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-icon-source-title ec-icon-source-desc" focusable="false">
<title id="ec-icon-source-title">設備來源證據 / Device-origin evidence</title>
<desc id="ec-icon-source-desc">圖標含義由相鄰狀態文字與當前授權結果共同決定；顏色或圖形不能單獨證明操作完成。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h5"/></g>
</svg>
`,ot=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,st=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-equal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="5" x2="19" y1="9" y2="9" />
  <line x1="5" x2="19" y1="15" y2="15" />
</svg>
`,ct=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-expand"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 15 6 6" />
  <path d="m15 9 6-6" />
  <path d="M21 16v5h-5" />
  <path d="M21 8V3h-5" />
  <path d="M3 16v5h5" />
  <path d="m3 21 6-6" />
  <path d="M3 8V3h5" />
  <path d="M9 9 3 3" />
</svg>
`,lt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,ut=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,dt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-file-archive"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M8 12v-1" />
  <path d="M8 18v-2" />
  <path d="M8 7V6" />
  <circle cx="8" cy="20" r="2" />
</svg>
`,ft=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-file-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="m9 15 2 2 4-4" />
</svg>
`,pt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,mt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-file"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
</svg>
`,ht=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-files"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />
</svg>
`,gt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-film"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M7 3v18" />
  <path d="M3 7.5h4" />
  <path d="M3 12h18" />
  <path d="M3 16.5h4" />
  <path d="M17 3v18" />
  <path d="M17 7.5h4" />
  <path d="M17 16.5h4" />
</svg>
`,_t=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-fingerprint"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
  <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
  <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
  <path d="M2 12a10 10 0 0 1 18-6" />
  <path d="M2 16h.01" />
  <path d="M21.8 16c.2-2 .131-5.354 0-6" />
  <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
  <path d="M8.65 22c.21-.66.45-1.32.57-2" />
  <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
</svg>
`,vt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-folder-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
</svg>
`,yt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-folder"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`,bt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-forward"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 17 5-5-5-5" />
  <path d="M4 18v-2a4 4 0 0 1 4-4h12" />
</svg>
`,xt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-gallery-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 3v18" />
  <rect width="12" height="18" x="6" y="3" rx="2" />
  <path d="M22 3v18" />
</svg>
`,St=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`,Ct=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M2 14 Q12 4 22 14L19 18L15 16V13H9V16L5 18Z"/></svg>`,wt=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M3 18L12 5l9 13M3 13L9 5m6 0 6 8M8 18l4-6 4 6"/></svg>`,Tt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-hash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="20" y1="9" y2="9" />
  <line x1="4" x2="20" y1="15" y2="15" />
  <line x1="10" x2="8" y1="3" y2="21" />
  <line x1="16" x2="14" y1="3" y2="21" />
</svg>
`,Et=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-headphones"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
</svg>
`,Dt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-headset"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
  <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
</svg>
`,Ot=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-history"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M12 7v5l4 2" />
</svg>
`,kt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-image"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>
`,At=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-images"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
  <circle cx="13" cy="7" r="1" fill="currentColor" />
  <rect x="8" y="2" width="14" height="14" rx="2" />
</svg>
`,jt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-inbox"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
</svg>
`,Mt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,Nt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,Pt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-keyboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />
</svg>
`,Ft=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-languages"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 8 6 6" />
  <path d="m4 14 6-6 2-3" />
  <path d="M2 5h12" />
  <path d="M7 2h1" />
  <path d="m22 22-5-10-5 10" />
  <path d="M14 18h6" />
</svg>
`,It=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-laptop"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
  <path d="M20.054 15.987H3.946" />
</svg>
`,Lt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-layer0-reference-title ec-layer0-reference-desc" focusable="false">
<title id="ec-layer0-reference-title">伺服器證書盾牌：新實現參考</title>
<desc id="ec-layer0-reference-desc">未核驗為既有官方原圖；僅供沒有既有資產的新實現評審。不得以此授權重繪已存在的 Layer 0 盾牌，也不表示端對端加密。</desc>
<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
</svg>
`,Rt=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><clipPath id="tube"><rect x="9" y="2" width="6" height="13" rx="3"/></clipPath><rect x="9" y="2" width="6" height="13" fill="currentColor" clip-path="url(#tube)"/><path d="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1 -6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,zt=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><clipPath id="tube"><rect x="9" y="2" width="6" height="13" rx="3"/></clipPath><rect x="9" y="10.71" width="6" height="4.29" fill="currentColor" clip-path="url(#tube)"/><path d="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1 -6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,Bt=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><clipPath id="tube"><rect x="9" y="2" width="6" height="13" rx="3"/></clipPath><rect x="9" y="6.289999999999999" width="6" height="8.71" fill="currentColor" clip-path="url(#tube)"/><path d="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1 -6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,Vt=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><clipPath id="tube"><rect x="9" y="2" width="6" height="13" rx="3"/></clipPath><rect x="9" y="15" width="6" height="0" fill="currentColor" clip-path="url(#tube)"/><path d="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1 -6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,Ht=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-link-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 17H7A5 5 0 0 1 7 7h2" />
  <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
  <line x1="8" x2="16" y1="12" y2="12" />
</svg>
`,Ut=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="m9 15 6-6" />
</svg>
`,Wt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-list-filter"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 5h20" />
  <path d="M6 12h12" />
  <path d="M9 19h6" />
</svg>
`,Gt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-list-music"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 5H3" />
  <path d="M11 12H3" />
  <path d="M11 19H3" />
  <path d="M21 16V5" />
  <circle cx="18" cy="16" r="3" />
</svg>
`,Kt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-list-ordered"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 5h10" />
  <path d="M11 12h10" />
  <path d="M11 19h10" />
  <path d="M4 4h1v5" />
  <path d="M4 9h2" />
  <path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />
</svg>
`,qt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-loader-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
</svg>
`,Jt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-locate-fixed"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="2" x2="5" y1="12" y2="12" />
  <line x1="19" x2="22" y1="12" y2="12" />
  <line x1="12" x2="12" y1="2" y2="5" />
  <line x1="12" x2="12" y1="19" y2="22" />
  <circle cx="12" cy="12" r="7" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,Yt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,Xt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-lock-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 9.9-1" />
</svg>
`,Zt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-log-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 17 5-5-5-5" />
  <path d="M21 12H9" />
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
</svg>
`,Qt=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,$t=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-map"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
  <path d="M15 5.764v15" />
  <path d="M9 3.236v15" />
</svg>
`,en=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-megaphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
  <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
  <path d="M8 6v8" />
</svg>
`,tn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-message-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
</svg>
`,nn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-messages-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
</svg>
`,rn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-mic-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 19v3" />
  <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
  <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
  <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
  <path d="m2 2 20 20" />
  <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
</svg>
`,an=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-mic"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 19v3" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <rect x="9" y="2" width="6" height="13" rx="3" />
</svg>
`,on=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" role="img" aria-labelledby="ec-mihr-recovery-title ec-mihr-recovery-desc" focusable="false">
<title id="ec-mihr-recovery-title">Managed identity recovery</title>
<desc id="ec-mihr-recovery-desc">獨立的鑰匙與組織圖形；每次使用必須並列展示當前四種封閉狀態之一及該狀態完整無障礙標籤，不得與 SHBF、TCR 或信任盾牌混用。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21h9V5l-9-3v8M16 7h1m-1 4h1m-1 4h1M16 21v-3"/><circle cx="6.5" cy="13.5" r="3.5"/><path d="M6.5 17v5m0-2H10"/></g>
</svg>
`,sn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,cn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,ln=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-navigation"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
</svg>
`,un=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3"><rect x="3" y="15" width="4" height="6" rx="1" fill="currentColor"/><rect x="10" y="10" width="4" height="11" rx="1" fill="none"/><rect x="17" y="5" width="4" height="16" rx="1" fill="none"/></svg>`,dn=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3"><rect x="3" y="15" width="4" height="6" rx="1" fill="currentColor"/><rect x="10" y="10" width="4" height="11" rx="1" fill="currentColor"/><rect x="17" y="5" width="4" height="16" rx="1" fill="none"/></svg>`,fn=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M2 21v-5h3v5ZM8 21v-9h3v9ZM14 21V9h3v12Z" stroke="currentColor" stroke-width="1.65"/><path d="M16 2l5 5m0-5-5 5" stroke="#9B2D2D" stroke-width="2"/></svg>`,pn=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M3 20v-5h3v5zM9 20V10h3v10zM15 20v-9h3v9zM16 3l5 5m0-5-5 5"/></svg>`,mn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,hn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-panel-bottom-close"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 15h18" />
  <path d="m15 8-3 3-3-3" />
</svg>
`,gn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-panel-bottom-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 15h18" />
  <path d="m9 10 3-3 3 3" />
</svg>
`,_n=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-panel-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M15 3v18" />
</svg>
`,vn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-pause"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>
`,yn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,bn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-phone-incoming"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v6h6" />
  <path d="m22 2-6 6" />
  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
</svg>
`,xn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-phone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
</svg>
`,Sn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-pin-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17v5" />
  <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" />
  <path d="m2 2 20 20" />
  <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />
</svg>
`,Cn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17v5" />
  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
</svg>
`,wn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,Tn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-plug-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
  <path d="m2 22 3-3" />
  <path d="M7.5 13.5 10 11" />
  <path d="M10.5 16.5 13 14" />
  <path d="m18 3-4 4h6l-4 4" />
</svg>
`,En=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,Dn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-radio-tower"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
  <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
  <circle cx="12" cy="9" r="2" />
  <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
  <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
  <path d="M9.5 18h5" />
  <path d="m8 22 4-11 4 11" />
</svg>
`,On=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-radio"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
  <circle cx="12" cy="12" r="2" />
</svg>
`,kn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,An=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-reply"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
  <path d="m9 17-5-5 5-5" />
</svg>
`,jn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3 5Q3 3 5 3H15Q17 3 17 5V12Q17 14 15 14H9L5 17V14Q3 14 3 12ZM20 8Q22 8 22 10V17Q22 19 20 19H19V22L15 19H10" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,Mn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,Nn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-screen-share-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
  <path d="m22 3-5 5" />
  <path d="m17 3 5 5" />
</svg>
`,Pn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-screen-share"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
  <path d="m17 8 5-5" />
  <path d="M17 3h5v5" />
</svg>
`,Fn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-scroll-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 12h-5" />
  <path d="M15 8h-5" />
  <path d="M19 17V5a2 2 0 0 0-2-2H4" />
  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
</svg>
`,In=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,Ln=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-server-cog"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10.852 14.772-.383.923" />
  <path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
  <path d="m13.148 9.228.383-.923" />
  <path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544" />
  <path d="m14.772 10.852.923-.383" />
  <path d="m14.772 13.148.923.383" />
  <path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5" />
  <path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5" />
  <path d="M6 18h.01" />
  <path d="M6 6h.01" />
  <path d="m9.228 10.852-.923-.383" />
  <path d="m9.228 13.148-.923.383" />
</svg>
`,Rn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-server"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
  <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
  <line x1="6" x2="6.01" y1="6" y2="6" />
  <line x1="6" x2="6.01" y1="18" y2="18" />
</svg>
`,zn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-settings-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />
</svg>
`,Bn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,Vn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-shield-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="M12 8v4" />
  <path d="M12 16h.01" />
</svg>
`,Hn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`,Un=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,Wn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-smile"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 10V9" />
  <path d="M16.472 15a6 6 0 0 1-8.943 0" />
  <path d="M9 10V9" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,Gn=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M3 7V4h8l3 3h7v4M3 10v9h18v-5M7 14h7m-2-2 2 2-2 2"/></svg>`,Kn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-square-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
  <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
</svg>
`,qn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>
`,Jn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
</svg>
`,Yn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-sticky-note"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
  <path d="M15 3v5a1 1 0 0 0 1 1h5" />
</svg>
`,Xn=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M4 5h7v7H4zM14 5h6v14h-6zM4 15h7v4H4z"/></svg>`,Zn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,Qn=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-swatch-book"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
  <path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" />
  <path d="M7 17h.01" />
  <path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />
</svg>
`,$n=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-tag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
  <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,er=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-text-quote"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 5H3" />
  <path d="M21 12H8" />
  <path d="M21 19H8" />
  <path d="M3 12v7" />
</svg>
`,tr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,nr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-type"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 4v16" />
  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
  <path d="M9 20h6" />
</svg>
`,rr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,ir=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-unlink"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="M17 20v2" />
  <path d="M2 7h2" />
  <path d="M20 17h2" />
  <path d="M7 2v2" />
</svg>
`,ar=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-user-round-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 21a8 8 0 0 1 13.292-6" />
  <circle cx="10" cy="8" r="5" />
  <path d="m16 19 2 2 4-4" />
</svg>
`,or=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-user-round-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 21a8 8 0 0 1 13.292-6" />
  <circle cx="10" cy="8" r="5" />
  <path d="M22 19h-6" />
</svg>
`,sr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-user-round-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 21a8 8 0 0 1 13.292-6" />
  <circle cx="10" cy="8" r="5" />
  <path d="M19 16v6" />
  <path d="M22 19h-6" />
</svg>
`,cr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>
`,lr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-users-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 21a8 8 0 0 0-16 0" />
  <circle cx="10" cy="8" r="5" />
  <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
</svg>
`,ur=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-video-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
  <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
  <path d="m2 2 20 20" />
</svg>
`,dr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-video"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
  <rect x="2" y="6" width="14" height="12" rx="2" />
</svg>
`,fr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,pr=`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="M3 15C8 6 16 6 21 15M3 18Q12 12 21 18M12 3v2M5 6l1 1m13-1-1 1"/></svg>`,mr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-wifi-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20h.01" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
  <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
  <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
  <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
  <path d="m2 2 20 20" />
</svg>
`,hr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-wifi"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20h.01" />
  <path d="M2 8.82a15 15 0 0 1 20 0" />
  <path d="M5 12.859a10 10 0 0 1 14 0" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />
</svg>
`,gr=`<!-- @license lucide-static v1.92.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,_r={words:[`paper`,`sidebar`,`rail`,`ink`,`sub`,`faint`,`line`,`accent`,`sel`,`hover`,`in`,`out`,`inverse`,`field`,`live`,`stage`],palette:{Sound:[`FFFFFF`,`F3F5F8`,`E6ECF2`,`172736`,`546579`,`607083`,`D6DFE7`,`155B7E`,`D5E7F3`,`E6ECF2`,`F0F3F6`,`DCEFFD`,`FFFFFF`,`F4F6F8`,`087663`,`142839`],Dusk:[`141A22`,`1B232D`,`121820`,`F3F6FB`,`B3C2D0`,`A2B4C6`,`354452`,`8ECDF8`,`254464`,`263545`,`24303F`,`193E58`,`0E2030`,`232E3B`,`7AD6BA`,`0D1219`],Contrast:[`000000`,`090909`,`000000`,`FFFFFF`,`F3F3F3`,`D7D7D7`,`FFFFFF`,`FFE572`,`13396A`,`363636`,`272727`,`063672`,`000000`,`191919`,`8AF4D2`,`080808`],Juniper:[`FFFEFB`,`F4F3EE`,`EAE8DF`,`262C29`,`5D645F`,`626960`,`DEDED4`,`236557`,`DDECE5`,`E9EBE4`,`F0F1EE`,`DAEDE7`,`FFFFFF`,`F5F5F0`,`17694C`,`182D28`],r29:[`FFFFFF`,`F7F6F2`,`EEF2ED`,`172522`,`53625D`,`53625D`,`D8DFD9`,`166A5B`,`D8DFD9`,`EEF2ED`,`EEF2ED`,`E6F3EB`,`FFFFFF`,`F7F6F2`,`12624D`,`172522`]},stable:{danger:`9B2D2D`,bad:`FDECEC`,warn:`7A4A00`,warning:`FFF0D0`,wait:`6F5005`,waiting:`FFF4D6`,private:`12624D`,secure:`E6F3EB`,channel:`244F9A`,encrypted:`EAF0FF`,focus:`245D9E`,white:`FFFFFF`,coal:`142331`},modes:{Sound:`1663086148:8`,Dusk:`1663086148:11`,Contrast:`1663086148:12`,Juniper:`1663086148:13`,r29:`1663086148:14`},vars:JSON.parse(`{"paper":{"id":"1663086148:15","name":"UI/paper","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:16"},"1663086148:11":{"aliasId":"1663086148:17"},"1663086148:12":{"aliasId":"1663086148:18"},"1663086148:13":{"aliasId":"1663086148:19"},"1663086148:14":{"aliasId":"1663086148:16"}},"description":"","hiddenFromPublishing":false},"sidebar":{"id":"1663086148:20","name":"UI/sidebar","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:21"},"1663086148:11":{"aliasId":"1663086148:22"},"1663086148:12":{"aliasId":"1663086148:23"},"1663086148:13":{"aliasId":"1663086148:24"},"1663086148:14":{"aliasId":"1663086148:25"}},"description":"","hiddenFromPublishing":false},"rail":{"id":"1663086148:26","name":"UI/rail","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:27"},"1663086148:11":{"aliasId":"1663086148:28"},"1663086148:12":{"aliasId":"1663086148:18"},"1663086148:13":{"aliasId":"1663086148:29"},"1663086148:14":{"aliasId":"1663086148:30"}},"description":"","hiddenFromPublishing":false},"ink":{"id":"1663086148:31","name":"UI/ink","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:32"},"1663086148:11":{"aliasId":"1663086148:33"},"1663086148:12":{"aliasId":"1663086148:16"},"1663086148:13":{"aliasId":"1663086148:34"},"1663086148:14":{"aliasId":"1663086148:35"}},"description":"","hiddenFromPublishing":false},"sub":{"id":"1663086148:36","name":"UI/sub","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:37"},"1663086148:11":{"aliasId":"1663086148:38"},"1663086148:12":{"aliasId":"1663086148:39"},"1663086148:13":{"aliasId":"1663086148:40"},"1663086148:14":{"aliasId":"1663086148:41"}},"description":"","hiddenFromPublishing":false},"faint":{"id":"1663086148:42","name":"UI/faint","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:43"},"1663086148:11":{"aliasId":"1663086148:44"},"1663086148:12":{"aliasId":"1663086148:45"},"1663086148:13":{"aliasId":"1663086148:46"},"1663086148:14":{"aliasId":"1663086148:41"}},"description":"","hiddenFromPublishing":false},"line":{"id":"1663086148:47","name":"UI/line","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:48"},"1663086148:11":{"aliasId":"1663086148:49"},"1663086148:12":{"aliasId":"1663086148:16"},"1663086148:13":{"aliasId":"1663086148:50"},"1663086148:14":{"aliasId":"1663086148:51"}},"description":"","hiddenFromPublishing":false},"accent":{"id":"1663086148:52","name":"UI/accent","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:53"},"1663086148:11":{"aliasId":"1663086148:54"},"1663086148:12":{"aliasId":"1663086148:55"},"1663086148:13":{"aliasId":"1663086148:56"},"1663086148:14":{"aliasId":"1663086148:57"}},"description":"","hiddenFromPublishing":false},"sel":{"id":"1663086148:58","name":"UI/sel","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:59"},"1663086148:11":{"aliasId":"1663086148:60"},"1663086148:12":{"aliasId":"1663086148:61"},"1663086148:13":{"aliasId":"1663086148:62"},"1663086148:14":{"aliasId":"1663086148:51"}},"description":"","hiddenFromPublishing":false},"hover":{"id":"1663086148:63","name":"UI/hover","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:27"},"1663086148:11":{"aliasId":"1663086148:64"},"1663086148:12":{"aliasId":"1663086148:65"},"1663086148:13":{"aliasId":"1663086148:66"},"1663086148:14":{"aliasId":"1663086148:30"}},"description":"","hiddenFromPublishing":false},"in":{"id":"1663086148:67","name":"UI/in","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:68"},"1663086148:11":{"aliasId":"1663086148:69"},"1663086148:12":{"aliasId":"1663086148:70"},"1663086148:13":{"aliasId":"1663086148:71"},"1663086148:14":{"aliasId":"1663086148:30"}},"description":"","hiddenFromPublishing":false},"out":{"id":"1663086148:72","name":"UI/out","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:73"},"1663086148:11":{"aliasId":"1663086148:74"},"1663086148:12":{"aliasId":"1663086148:75"},"1663086148:13":{"aliasId":"1663086148:76"},"1663086148:14":{"aliasId":"1663086148:77"}},"description":"","hiddenFromPublishing":false},"inverse":{"id":"1663086148:78","name":"UI/inverse","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:16"},"1663086148:11":{"aliasId":"1663086148:79"},"1663086148:12":{"aliasId":"1663086148:18"},"1663086148:13":{"aliasId":"1663086148:16"},"1663086148:14":{"aliasId":"1663086148:16"}},"description":"","hiddenFromPublishing":false},"field":{"id":"1663086148:80","name":"UI/field","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:81"},"1663086148:11":{"aliasId":"1663086148:82"},"1663086148:12":{"aliasId":"1663086148:83"},"1663086148:13":{"aliasId":"1663086148:84"},"1663086148:14":{"aliasId":"1663086148:25"}},"description":"","hiddenFromPublishing":false},"live":{"id":"1663086148:85","name":"UI/live","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:86"},"1663086148:11":{"aliasId":"1663086148:87"},"1663086148:12":{"aliasId":"1663086148:88"},"1663086148:13":{"aliasId":"1663086148:89"},"1663086148:14":{"aliasId":"1663086148:90"}},"description":"","hiddenFromPublishing":false},"stage":{"id":"1663086148:91","name":"UI/stage","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:92"},"1663086148:11":{"aliasId":"1663086148:93"},"1663086148:12":{"aliasId":"1663086148:94"},"1663086148:13":{"aliasId":"1663086148:95"},"1663086148:14":{"aliasId":"1663086148:35"}},"description":"","hiddenFromPublishing":false},"danger":{"id":"1663086148:96","name":"Fixed/danger","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:97"},"1663086148:11":{"aliasId":"1663086148:97"},"1663086148:12":{"aliasId":"1663086148:97"},"1663086148:13":{"aliasId":"1663086148:97"},"1663086148:14":{"aliasId":"1663086148:97"}},"description":"","hiddenFromPublishing":false},"bad":{"id":"1663086148:98","name":"Fixed/bad","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:99"},"1663086148:11":{"aliasId":"1663086148:99"},"1663086148:12":{"aliasId":"1663086148:99"},"1663086148:13":{"aliasId":"1663086148:99"},"1663086148:14":{"aliasId":"1663086148:99"}},"description":"","hiddenFromPublishing":false},"warn":{"id":"1663086148:100","name":"Fixed/warn","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:101"},"1663086148:11":{"aliasId":"1663086148:101"},"1663086148:12":{"aliasId":"1663086148:101"},"1663086148:13":{"aliasId":"1663086148:101"},"1663086148:14":{"aliasId":"1663086148:101"}},"description":"","hiddenFromPublishing":false},"warning":{"id":"1663086148:102","name":"Fixed/warning","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:103"},"1663086148:11":{"aliasId":"1663086148:103"},"1663086148:12":{"aliasId":"1663086148:103"},"1663086148:13":{"aliasId":"1663086148:103"},"1663086148:14":{"aliasId":"1663086148:103"}},"description":"","hiddenFromPublishing":false},"wait":{"id":"1663086148:104","name":"Fixed/wait","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:105"},"1663086148:11":{"aliasId":"1663086148:105"},"1663086148:12":{"aliasId":"1663086148:105"},"1663086148:13":{"aliasId":"1663086148:105"},"1663086148:14":{"aliasId":"1663086148:105"}},"description":"","hiddenFromPublishing":false},"waiting":{"id":"1663086148:106","name":"Fixed/waiting","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:107"},"1663086148:11":{"aliasId":"1663086148:107"},"1663086148:12":{"aliasId":"1663086148:107"},"1663086148:13":{"aliasId":"1663086148:107"},"1663086148:14":{"aliasId":"1663086148:107"}},"description":"","hiddenFromPublishing":false},"private":{"id":"1663086148:108","name":"Fixed/private","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:90"},"1663086148:11":{"aliasId":"1663086148:90"},"1663086148:12":{"aliasId":"1663086148:90"},"1663086148:13":{"aliasId":"1663086148:90"},"1663086148:14":{"aliasId":"1663086148:90"}},"description":"","hiddenFromPublishing":false},"secure":{"id":"1663086148:109","name":"Fixed/secure","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:77"},"1663086148:11":{"aliasId":"1663086148:77"},"1663086148:12":{"aliasId":"1663086148:77"},"1663086148:13":{"aliasId":"1663086148:77"},"1663086148:14":{"aliasId":"1663086148:77"}},"description":"","hiddenFromPublishing":false},"channel":{"id":"1663086148:110","name":"Fixed/channel","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:111"},"1663086148:11":{"aliasId":"1663086148:111"},"1663086148:12":{"aliasId":"1663086148:111"},"1663086148:13":{"aliasId":"1663086148:111"},"1663086148:14":{"aliasId":"1663086148:111"}},"description":"","hiddenFromPublishing":false},"encrypted":{"id":"1663086148:112","name":"Fixed/encrypted","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:113"},"1663086148:11":{"aliasId":"1663086148:113"},"1663086148:12":{"aliasId":"1663086148:113"},"1663086148:13":{"aliasId":"1663086148:113"},"1663086148:14":{"aliasId":"1663086148:113"}},"description":"","hiddenFromPublishing":false},"focus":{"id":"1663086148:114","name":"Fixed/focus","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:115"},"1663086148:11":{"aliasId":"1663086148:115"},"1663086148:12":{"aliasId":"1663086148:115"},"1663086148:13":{"aliasId":"1663086148:115"},"1663086148:14":{"aliasId":"1663086148:115"}},"description":"","hiddenFromPublishing":false},"white":{"id":"1663086148:116","name":"Fixed/white","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:16"},"1663086148:11":{"aliasId":"1663086148:16"},"1663086148:12":{"aliasId":"1663086148:16"},"1663086148:13":{"aliasId":"1663086148:16"},"1663086148:14":{"aliasId":"1663086148:16"}},"description":"","hiddenFromPublishing":false},"coal":{"id":"1663086148:117","name":"Fixed/coal","type":"COLOR","collectionId":"1663086148:7","valuesByMode":{"1663086148:8":{"aliasId":"1663086148:118"},"1663086148:11":{"aliasId":"1663086148:118"},"1663086148:12":{"aliasId":"1663086148:118"},"1663086148:13":{"aliasId":"1663086148:118"},"1663086148:14":{"aliasId":"1663086148:118"}},"description":"","hiddenFromPublishing":false}}`),units:{"Spacing/unit":{id:`1663086148:119`,name:`Spacing/unit`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":4},description:``,hiddenFromPublishing:!1},"Spacing/group":{id:`1663086148:120`,name:`Spacing/group`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":16},description:``,hiddenFromPublishing:!1},"Spacing/period":{id:`1663086148:121`,name:`Spacing/period`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":24},description:``,hiddenFromPublishing:!1},"Control/target":{id:`1663086148:122`,name:`Control/target`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":44},description:``,hiddenFromPublishing:!1},"Control/glyph":{id:`1663086148:123`,name:`Control/glyph`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":20},description:``,hiddenFromPublishing:!1},"Control/focus":{id:`1663086148:124`,name:`Control/focus`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":2},description:``,hiddenFromPublishing:!1},"Surface/bubble":{id:`1663086148:125`,name:`Surface/bubble`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":13},description:``,hiddenFromPublishing:!1},"Surface/row":{id:`1663086148:126`,name:`Surface/row`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":9},description:``,hiddenFromPublishing:!1},"Account/height":{id:`1663086148:127`,name:`Account/height`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":64},description:``,hiddenFromPublishing:!1},"Text/body":{id:`1663086148:128`,name:`Text/body`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":16},description:``,hiddenFromPublishing:!1},"Text/meta":{id:`1663086148:129`,name:`Text/meta`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":12},description:``,hiddenFromPublishing:!1},"Motion/hover":{id:`1663086148:130`,name:`Motion/hover`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":100},description:``,hiddenFromPublishing:!1},"Motion/surface":{id:`1663086148:131`,name:`Motion/surface`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":160},description:``,hiddenFromPublishing:!1},"Motion/shift":{id:`1663086148:132`,name:`Motion/shift`,type:`FLOAT`,collectionId:`1663086148:9`,valuesByMode:{"1663086148:10":220},description:``,hiddenFromPublishing:!1}}},vr=e=>e.toLocaleLowerCase().replaceAll(`滨`,`濱`).trim(),yr=()=>crypto.randomUUID(),br=(e,t)=>!e.recalled&&!e.deleted?.[t];function xr(e,t,n,r,i,a,o){let s=[],c=new Set;for(let o of e.list){if(i&&i!==o.id)continue;let l=e=>vr(e).includes(vr(t));if(n===`space`)o.space&&l(o.space)&&!c.has(o.group+o.space)&&(s.push({resource:o.id,space:o.space}),c.add(o.group+o.space));else if(!(n&&n!==o.kind)&&(!r&&!a&&l(o.name)&&s.push({resource:o.id}),r||t||a))for(let t of[...o.messages].reverse())!br(t,e.me)||r&&r!==t.type||!l(t.text)||a&&new Date(t.time).toLocaleDateString(`sv-SE`)!==a||s.push({resource:o.id,anchor:t.id})}return s.slice(0,o*30)}function Sr(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=new Date(e);return Number.isFinite(t.getTime())?t:null}function Cr(e,t){let n=Sr(e);if(!n)return null;let r=new Intl.DateTimeFormat(`en-US`,{year:`numeric`,month:`2-digit`,day:`2-digit`,calendar:`gregory`,numberingSystem:`latn`,timeZone:t}).formatToParts(n),i=e=>r.find(t=>t.type===e)?.value;return`${i(`year`)}-${i(`month`)}-${i(`day`)}`}function wr(e,t=``,n){if(e===void 0)return t;let r=Sr(e);return r?new Intl.DateTimeFormat(`en-GB`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:n}).format(r):``}function Tr(e,t,n=``,r){if(e===void 0&&n)return n;let i=Sr(e);return i?new Intl.DateTimeFormat(t,{year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZoneName:`longOffset`,timeZone:r}).format(i):t===`zh-Hant`?`時間不可用`:`Time unavailable`}var Er=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),E=o(((e,t)=>{t.exports=Er()}))(),Dr=Object.assign({"./icons/accessibility.svg":y,"./icons/archive-restore.svg":b,"./icons/archive.svg":x,"./icons/arrow-down.svg":ee,"./icons/arrow-left.svg":te,"./icons/arrow-right.svg":S,"./icons/at-sign.svg":ne,"./icons/audio-lines.svg":re,"./icons/badge-check.svg":ie,"./icons/bar-chart-3.svg":ae,"./icons/bell-off.svg":oe,"./icons/bell.svg":se,"./icons/blocks.svg":ce,"./icons/bookmark.svg":le,"./icons/calendar-days.svg":ue,"./icons/calendar.svg":de,"./icons/camera-off.svg":fe,"./icons/camera.svg":C,"./icons/channel.svg":w,"./icons/chart-bar.svg":pe,"./icons/chart-no-axes-column.svg":me,"./icons/check-square.svg":he,"./icons/check.svg":ge,"./icons/chevron-down.svg":_e,"./icons/chevron-left.svg":T,"./icons/chevron-right.svg":ve,"./icons/chevrons-right.svg":ye,"./icons/circle-alert.svg":be,"./icons/circle-check.svg":xe,"./icons/circle-dot.svg":Se,"./icons/circle-help.svg":Ce,"./icons/circle-stop.svg":we,"./icons/circle-x.svg":Te,"./icons/clock.svg":Ee,"./icons/closed-caption.svg":De,"./icons/cloud-download.svg":Oe,"./icons/cloud-upload.svg":ke,"./icons/contact-round.svg":Ae,"./icons/contact.svg":je,"./icons/contrast.svg":Me,"./icons/copy.svg":Ne,"./icons/dot.svg":Pe,"./icons/download.svg":Fe,"./icons/ec-alert.svg":Ie,"./icons/ec-attachment.svg":Le,"./icons/ec-backup.svg":Re,"./icons/ec-content-private.svg":ze,"./icons/ec-conversation.svg":Be,"./icons/ec-device.svg":Ve,"./icons/ec-download.svg":He,"./icons/ec-hierarchy.svg":Ue,"./icons/ec-identity-change.svg":We,"./icons/ec-key.svg":Ge,"./icons/ec-more.svg":Ke,"./icons/ec-network.svg":qe,"./icons/ec-offline.svg":Je,"./icons/ec-partial.svg":Ye,"./icons/ec-pause.svg":Xe,"./icons/ec-person.svg":Ze,"./icons/ec-recovery.svg":Qe,"./icons/ec-retry.svg":$e,"./icons/ec-send.svg":et,"./icons/ec-sending.svg":tt,"./icons/ec-sent.svg":nt,"./icons/ec-server-readable.svg":rt,"./icons/ec-settings.svg":it,"./icons/ec-source.svg":at,"./icons/ellipsis.svg":ot,"./icons/equal.svg":st,"./icons/expand.svg":ct,"./icons/eye-off.svg":lt,"./icons/eye.svg":ut,"./icons/file-archive.svg":dt,"./icons/file-check.svg":ft,"./icons/file-text.svg":pt,"./icons/file.svg":mt,"./icons/files.svg":ht,"./icons/film.svg":gt,"./icons/fingerprint.svg":_t,"./icons/folder-open.svg":vt,"./icons/folder.svg":yt,"./icons/forward.svg":bt,"./icons/gallery-horizontal.svg":xt,"./icons/globe.svg":St,"./icons/hang.svg":Ct,"./icons/harbor.svg":wt,"./icons/hash.svg":Tt,"./icons/headphones.svg":Et,"./icons/headset.svg":Dt,"./icons/history.svg":Ot,"./icons/image.svg":kt,"./icons/images.svg":At,"./icons/inbox.svg":jt,"./icons/info.svg":Mt,"./icons/key-round.svg":Nt,"./icons/keyboard.svg":Pt,"./icons/languages.svg":Ft,"./icons/laptop.svg":It,"./icons/layer0.svg":Lt,"./icons/level-high.svg":Rt,"./icons/level-low.svg":zt,"./icons/level-mid.svg":Bt,"./icons/level-silent.svg":Vt,"./icons/link-2.svg":Ht,"./icons/link.svg":Ut,"./icons/list-filter.svg":Wt,"./icons/list-music.svg":Gt,"./icons/list-ordered.svg":Kt,"./icons/loader-circle.svg":qt,"./icons/locate-fixed.svg":Jt,"./icons/lock-keyhole.svg":Yt,"./icons/lock-open.svg":Xt,"./icons/log-out.svg":Zt,"./icons/map-pin.svg":Qt,"./icons/map.svg":$t,"./icons/megaphone.svg":en,"./icons/message-square.svg":tn,"./icons/messages-square.svg":nn,"./icons/mic-off.svg":rn,"./icons/mic.svg":an,"./icons/mihr.svg":on,"./icons/monitor.svg":sn,"./icons/moon.svg":cn,"./icons/navigation.svg":ln,"./icons/network-1.svg":un,"./icons/network-2.svg":dn,"./icons/network-interrupted.svg":fn,"./icons/offline-call.svg":pn,"./icons/palette.svg":mn,"./icons/panel-bottom-close.svg":hn,"./icons/panel-bottom-open.svg":gn,"./icons/panel-right.svg":_n,"./icons/pause.svg":vn,"./icons/pencil.svg":yn,"./icons/phone-incoming.svg":bn,"./icons/phone.svg":xn,"./icons/pin-off.svg":Sn,"./icons/pin.svg":Cn,"./icons/play.svg":wn,"./icons/plug-zap.svg":Tn,"./icons/plus.svg":En,"./icons/radio-tower.svg":Dn,"./icons/radio.svg":On,"./icons/refresh-cw.svg":kn,"./icons/reply.svg":An,"./icons/room.svg":jn,"./icons/rotate-ccw.svg":Mn,"./icons/screen-share-off.svg":Nn,"./icons/screen-share.svg":Pn,"./icons/scroll-text.svg":Fn,"./icons/search.svg":In,"./icons/server-cog.svg":Ln,"./icons/server.svg":Rn,"./icons/settings-2.svg":zn,"./icons/settings.svg":Bn,"./icons/shield-alert.svg":Vn,"./icons/sliders-horizontal.svg":Hn,"./icons/smartphone.svg":Un,"./icons/smile.svg":Wn,"./icons/space.svg":Gn,"./icons/square-pen.svg":Kn,"./icons/square.svg":qn,"./icons/star.svg":Jn,"./icons/sticky-note.svg":Yn,"./icons/studio.svg":Xn,"./icons/sun.svg":Zn,"./icons/swatch-book.svg":Qn,"./icons/tag.svg":$n,"./icons/text-quote.svg":er,"./icons/trash-2.svg":tr,"./icons/type.svg":nr,"./icons/undo-2.svg":rr,"./icons/unlink.svg":ir,"./icons/user-round-check.svg":ar,"./icons/user-round-minus.svg":or,"./icons/user-round-plus.svg":sr,"./icons/user-round.svg":cr,"./icons/users-round.svg":lr,"./icons/video-off.svg":ur,"./icons/video.svg":dr,"./icons/volume-2.svg":fr,"./icons/weekend.svg":pr,"./icons/wifi-off.svg":mr,"./icons/wifi.svg":hr,"./icons/x.svg":gr}),D={history:[],scroll:{},out:[],fold:{},last:{},stage:`home`,mobile:`list`,tag:``,query:``,scope:``,source:``,kind:``,day:``,page:1},Or,O,k,A,j,kr;function Ar(e,t){Or=e,kr=t,jr(),D.current??=O.list[0]?.id,jr()}function jr(){O=Or.snapshot(),k=O.prefs,A=M(D.current),j={id:O.me,kind:`chat`,...k.profile},j.name||(j.name=Or.owner.getSnapshot().session.account.split(` · `)[0])}var M=e=>O.list.find(t=>t.id===e),Mr=e=>e===O.me?j:M(e)||{name:e,kind:`chat`},N=e=>typeof e==`string`?e.split(`|`)[+(k?.lang===`en`)]??e.split(`|`)[0]:e,Nr=e=>P(`prefer`,{diff:e}).catch(Ur),P=(e,t={},n=D.current,r,i=yr(),a)=>Or.submit({actor:O.me,device:O.device,type:e,data:t,resource:n,version:r,op:i},a),Pr=e=>Cr(e)===Cr(Date.now())?wr(e):new Date(e).toLocaleDateString(`en-US`,{month:`2-digit`,day:`2-digit`,...new Date(e).getFullYear()===new Date().getFullYear()?{}:{year:`numeric`}}),Fr=e=>Tr(e,k.lang||`zh-Hant`),Ir=e=>e.status===`online`?N(`線上|Online`):e.status?N(`最近上線 |Last seen `)+e.status:``;function Lr(e){let t=e===`System`?matchMedia(`(prefers-color-scheme:dark)`).matches?`Dusk`:`Sound`:e||`Sound`;return Object.fromEntries(_r.words.map((e,n)=>[`--`+e,`#`+_r.palette[t][n]]))}function F({n:e,z:t=20}){let n=_.useId().replace(/[^a-zA-Z0-9]/g,``),r=Dr[`./icons/`+e+`.svg`];return(0,E.jsx)(`i`,{"aria-hidden":`true`,style:{width:t,height:t},dangerouslySetInnerHTML:{__html:r?.replaceAll(`tube`,`tube`+n)||Dr[`./icons/circle-dot.svg`]}})}function I({n:e,l:t,on:n,z:r,c:i=``,...a}){return(0,E.jsx)(`button`,{type:`button`,className:`icon `+i,title:N(t),"aria-label":N(t),onClick:n,...a,children:(0,E.jsx)(F,{n:e,z:r})})}function Rr({a:e,size:t=44}){let n=e?.icon,r=e?.photo;return(0,E.jsxs)(`span`,{className:`avatar `+(e?.kind||``),style:{width:t,height:t,fontSize:t*.4,backgroundColor:{studio:`#7b598d`,room:`#687456`,weekend:`#be6945`}[n]||`#155671`,...r!=null&&!n?{backgroundImage:`url(`+O.portraits+`)`,backgroundPosition:r%3*50+`% `+Math.floor(r/3)*50+`%`}:{}},children:[n?n.startsWith(`data:image/`)?(0,E.jsx)(`img`,{src:n}):(0,E.jsx)(F,{n,z:t*.68}):r==null?e?.name?.slice(0,1):null,e?.status===`online`&&(0,E.jsx)(`em`,{})]})}function L({l:e,n:t,on:n,sub:r,end:i,active:a,children:o,danger:s=!1,disabled:c}){return(0,E.jsxs)(n?`button`:`div`,{type:n?`button`:void 0,className:`row `+(a?`selected `:``)+(s?`danger`:``),onClick:n,disabled:c,children:[t&&(0,E.jsx)(F,{n:t}),(0,E.jsxs)(`span`,{className:`flex`,children:[N(e),r&&(0,E.jsx)(`small`,{children:N(r)})]}),o||i&&(0,E.jsx)(`small`,{children:N(i)}),n&&!o&&(0,E.jsx)(F,{n:`chevron-right`,z:16})]})}function zr({l:e,on:t,v:n,sub:r,disabled:i}){return(0,E.jsx)(L,{l:e,sub:r,children:(0,E.jsx)(`button`,{type:`button`,className:`toggle`,role:`switch`,disabled:i,"aria-label":N(e),"aria-checked":!!n,onClick:()=>t(!n),children:(0,E.jsx)(`span`,{})})})}function Br({l:e,v:t,opts:n,on:r}){return(0,E.jsx)(L,{l:e,children:(0,E.jsx)(`select`,{"aria-label":N(e),value:t,onChange:e=>r(e.target.value),children:Object.entries(n).map(([e,t])=>(0,E.jsx)(`option`,{value:e,children:N(t)},e))})})}function R(e){Object.assign(D,e),kr()}var Vr=()=>R({modal:null,menu:null,viewing:null});function Hr(e){clearTimeout(D.timer),R({toast:N(e)}),D.timer=setTimeout(()=>R({toast:null}),2900)}function Ur(e){Hr({offline:`離線中，連線後重試|Offline. Try again when connected`,hierarchy:`不能更改同級、本人或最後管理員|Protected member or role`,denied:`沒有執行此操作的權限|Permission denied`,failed:`未儲存，請重試|Not saved. Try again`,quota:`儲存空間不足或檔案太大|Storage full or file too large`,expired:`內容已失效|Expired`,conflict:`資料已變更，請重新檢視|Data changed. Review again`,lost:`權限已變更|Access changed`,blocked:`這項內容不符合發言規則|Blocked by policy`,cooldown:`仍在慢速模式冷卻期間|Slow mode is active`}[e.message]||`操作未完成，請重試|Could not finish. Try again`)}function z(e,t,n,r,i=!1,a=Vr){R({modal:{title:e,body:t,ok:n,action:r,red:i,back:a},menu:null})}function Wr(e,t,n,r=`確認|Confirm`,i=!1){z(e,(0,E.jsx)(`p`,{children:N(t)}),r,n,i)}var B=(e,t,n=``,r={})=>(0,E.jsxs)(`label`,{className:`field`,children:[N(e),(0,E.jsx)(`input`,{required:!0,maxLength:90,name:t,defaultValue:n,...r})]});function Gr(e,t,n){e.preventDefault();let r=n||e.currentTarget.getBoundingClientRect();R({menu:{a:n||r,items:t.filter(Boolean)}})}function Kr({m:e}){let t=(0,_.useRef)();return(0,_.useLayoutEffect)(()=>{let n=t.current,r=e.a,i=innerWidth,a=innerHeight,o=n.offsetHeight,s=n.offsetWidth,c=r.right+8+s<i,l=r.left-8-s>0;n.style.left=Math.min(i-s-8,Math.max(8,c?r.right+8:l?r.left-8-s:r.left))+`px`,!c&&!l&&(n.style.maxHeight=Math.max(r.top-16,a-r.bottom-16)+`px`),n.style.top=(c||l?Math.max(8,Math.min(a-o-8,r.top-6)):r.top>a-r.bottom?Math.max(8,r.top-o-8):r.bottom+8)+`px`;let u=document.activeElement;return n.querySelector(`button`)?.focus(),()=>u?.focus?.({preventScroll:!0})},[e]),(0,E.jsx)(`div`,{className:`veil clear`,onPointerDown:e=>{e.target===e.currentTarget&&Vr()},onContextMenu:e=>{e.preventDefault(),Vr()},children:(0,E.jsx)(`div`,{className:`popup`,ref:t,role:`menu`,onKeyDown:e=>{(e.key===`Escape`||e.key===`Tab`)&&Vr(),e.key.startsWith(`Arrow`)&&(e.preventDefault(),(e.key===`ArrowDown`?e.target.nextElementSibling:e.target.previousElementSibling)?.focus())},children:e.items.map(([e,t,n,r],i)=>(0,E.jsxs)(`button`,{type:`button`,role:`menuitem`,className:r?`danger`:``,onClick:e=>{Vr(),n(e)},children:[(0,E.jsx)(F,{n:e,z:18}),N(t)]},i))})})}function qr({m:e}){let t=(0,_.useRef)(),[n,r]=(0,_.useState)(!1);return(0,_.useLayoutEffect)(()=>{let e=t.current;return e.showModal(),e.querySelector(`input`)?.focus(),r(!1),()=>e.close()},[e]),(0,E.jsx)(`dialog`,{ref:t,onCancel:t=>{t.preventDefault(),n||e.back()},"aria-label":N(e.title),children:(0,E.jsxs)(`form`,{onSubmit:async t=>{if(t.preventDefault(),e.action&&!n){r(!0);try{await e.action(Object.fromEntries(new FormData(t.currentTarget)),t.currentTarget)!==!1&&D.modal===e&&Vr()}catch(e){Ur(e)}finally{r(!1)}}},children:[(0,E.jsxs)(`header`,{children:[(0,E.jsx)(`h3`,{className:`flex`,children:N(e.title)}),(0,E.jsx)(I,{n:`x`,l:`關閉|Close`,on:e.back,disabled:n})]}),(0,E.jsxs)(`article`,{children:[e.body,D.toast&&(0,E.jsx)(`small`,{role:`alert`,children:D.toast})]}),e.action&&(0,E.jsxs)(`footer`,{children:[(0,E.jsx)(`button`,{type:`button`,onClick:e.back,disabled:n,children:N(`取消|Cancel`)}),(0,E.jsx)(`button`,{className:e.red?`red`:`primary`,disabled:n,children:n?`…`:N(e.ok)})]})]})})}function Jr(e,t,n=!1){let r=M(e);if(!r)return Hr(`無法開啟|Unavailable`);n?D.history.push({current:D.current,search:D.search,mobile:D.mobile,profile:D.profile,anchor:D.anchor,offset:document.querySelector(`.flow`)?.scrollTop}):D.history=[],r.group&&(D.last[r.group]=e),R({current:e,anchor:t,profile:null,search:!1,modal:null,menu:null,mobile:`body`,stage:`home`,reply:null,edit:null}),t&&requestAnimationFrame(()=>Yr(t))}function Yr(e){let t=document.getElementById(e);t&&(t.scrollIntoView({block:`center`}),t.classList.remove(`hit`),t.offsetWidth,t.classList.add(`hit`))}function Xr(){if(D.modal)return D.modal.back();if(D.menu)return Vr();if(D.guard)return D.guard();if(D.stage===`settings`)return R({stage:`home`,mobile:D.prior});if(D.profile)return R({profile:null,mobile:D.profileFrom||`body`});if(D.search)return Zr();let e=D.history.pop();if(e&&M(e.current))D.scroll[e.current]=e.offset,(D.bottom??={})[e.current]=!1,R(e),requestAnimationFrame(()=>{let t=document.querySelector(`.flow`);t&&e.offset!=null&&(t.scrollTop=e.offset)});else{if(A?.group&&D.mobile===`body`&&innerWidth<=760)return R({mobile:`nav`});R({mobile:`list`,current:M(D.beforeGroup)?.id||O.list[0]?.id})}}function Zr(){R({search:!1,query:``,scope:``,kind:``,source:``,day:``,page:1,mobile:D.searchFrom||`body`})}function Qr(e=!1){R({search:!0,query:``,kind:``,scope:``,day:``,source:e?A.id:``,page:1,searchFrom:D.mobile,mobile:`list`,resultsAt:0})}function $r(e=`self`,t){R({prior:D.mobile,stage:`settings`,scopeKey:e,section:t||`info`,mobile:t?`body`:`nav`,modal:null,menu:null})}function ei(e){if(e!==O.me&&!M(e))return z(`個人資料|Profile`,(0,E.jsx)(`p`,{children:N(`此成員沒有公開資料。|This member has no visible profile.`)}));R({profileFrom:D.mobile,profile:e,modal:null,menu:null,mobile:`body`})}var ti=(e,t)=>{let n=[...e];return[n[t-1],n[t]]=[n[t],n[t-1]],n},ni=[`👍`,`❤️`,`😊`,`😂`,`🙌`,`👀`,`🎉`,`👏`,`💡`,`🤝`,`🌿`,`🔥`];function ri(e){z(`表情符號|Emoji`,(0,E.jsx)(`div`,{className:`choices`,children:ni.map(t=>(0,E.jsx)(`button`,{type:`button`,style:{fontSize:24},onClick:()=>{Vr(),e(t)},children:t},t))}))}function ii(e,t=A.id){let n={data:e,r:t,op:yr(),state:`pending`};D.out.push(n),ai(n)}async function ai(e){let t=e.ctrl=new AbortController;e.state=`pending`,R({});try{await P(`send`,e.data,e.r,void 0,e.op,t.signal),D.out=D.out.filter(t=>t!==e),R({}),A?.id===e.r&&requestAnimationFrame(oi)}catch(n){if(t.signal.aborted)return;e.state=n.message===`uncertain`?`uncertain`:`failed`,e.reason=n.message,e.state===`failed`&&Ur(n),R({})}}function oi(){let e=document.querySelector(`.flow`);e&&(e.scrollTop=e.scrollHeight)}function si(e){D.viewing=e.id;let t=e.type===`photo`||e.type===`gif`?(0,E.jsx)(`img`,{src:e.url,style:{width:`100%`,borderRadius:9}}):e.type===`movie`?(0,E.jsx)(`video`,{controls:!0,src:e.url,width:`100%`}):[`audio`,`music`].includes(e.type)?(0,E.jsx)(`audio`,{controls:!0,src:e.url}):(0,E.jsx)(F,{n:`file-archive`,z:44});z(`檔案詳細資料|File details`,(0,E.jsxs)(E.Fragment,{children:[t,(0,E.jsx)(`h4`,{children:e.text}),(0,E.jsxs)(`p`,{children:[e.bytes?Math.ceil(e.bytes/1024)+` KB · `:``,Fr(e.time)]}),(0,E.jsx)(`p`,{children:N(`下載的副本不會隨訊息撤回。請先確認來源。|Downloaded copies cannot be recalled. Check the source first.`)}),e.url&&(0,E.jsx)(`a`,{className:`action`,href:e.url,download:e.text,children:N(`下載|Download`)}),(0,E.jsx)(L,{n:`message-square`,l:`返回原訊息|Go to message`,on:()=>{Vr(),Yr(e.id)}})]}))}function ci(e){let t=e===`poll`;z(t?`新增投票|Create poll`:`發起接龍|Start a list`,(0,E.jsxs)(E.Fragment,{children:[B(`主題|Topic`,`text`),t&&(0,E.jsxs)(E.Fragment,{children:[B(`選項 1|Choice 1`,`a`),B(`選項 2|Choice 2`,`b`),B(`選項 3|Choice 3`,`c`,``,{required:!1})]})]}),`發佈|Post`,t=>{let n=[t.a,t.b,t.c].filter(Boolean);if(new Set(n).size!==n.length)return Hr(`選項不能重複|Duplicate choice`),!1;ii({type:e,text:t.text,options:n,votes:{}})})}function li({m:e}){let t=t=>P(`vote`,{id:e.id,option:t}).then(Vr).catch(Ur);return(0,E.jsxs)(`div`,{style:{width:`min(280px,55vw)`},children:[(0,E.jsx)(`small`,{children:N(e.type===`poll`?`投票|Poll`:`接龍|List`)}),(0,E.jsx)(`b`,{children:e.text}),e.options?.map(n=>(0,E.jsx)(L,{l:n,active:e.votes?.[O.me]===n,on:e.closed?null:()=>t(n),end:String(Object.values(e.votes||{}).filter(e=>e===n).length)},n)),e.type===`relay`&&(0,E.jsxs)(E.Fragment,{children:[Object.entries(e.votes||{}).map(([e,t])=>(0,E.jsxs)(`p`,{children:[Mr(e).name,` · `,t]},e)),!e.closed&&(0,E.jsx)(`button`,{className:`action`,onClick:()=>z(`參與接龍|Join`,B(`內容|Entry`,`item`),`加入|Join`,e=>t(e.item)),children:N(`參與|Join`)})]}),e.closed?N(`已截止|Closed`):e.sender===O.me&&(0,E.jsx)(`button`,{className:`action`,onClick:()=>Wr(`截止|Close`,`結束後不再接受新回應。|No more responses will be accepted.`,()=>P(`end`,{id:e.id})),children:N(`截止|Close`)})]})}function ui({m:e,prev:t}){let n=e.sender===O.me,r=Mr(e.sender),i=n?`mine`:``,a=t&&Cr(e.time)===Cr(t.time),o=a&&t.sender===e.sender&&e.time-t.time<3e5,s=A.messages.find(t=>t.id===e.reply),c=A.kind!==`chat`,l=(t,n={})=>P(t,{id:e.id,...n}).catch(Ur),u=()=>ri(e=>l(`react`,{emoji:e})),d=()=>{R({reply:e.id,edit:null}),document.querySelector(`.compose textarea`)?.focus()},f=t=>{let i=document.getElementById(e.id)?.querySelector(`.bubble`)?.getBoundingClientRect();if(!i)return;let a=e.type===`text`||e.type===`link`;Gr(t,[A.canWrite&&[`smile`,`回應|React`,u],A.canWrite&&[`reply`,`回覆|Reply`,d],n&&a&&A.canWrite&&[`pencil`,`編輯|Edit`,()=>R({edit:e.id,edited:e.text,reply:null})],e.url&&[`file`,`檔案詳細資料|File details`,()=>si(e)],!A.policy.protect&&[`copy`,`複製|Copy`,()=>navigator.clipboard.writeText(e.text).then(()=>Hr(`已複製|Copied`)).catch(Ur)],!A.policy.protect&&!e.votes&&[`forward`,`轉寄|Forward`,()=>z(`轉寄到|Forward to`,O.list.filter(e=>e.canWrite&&e.kind!==`group`&&!e.semi).map(t=>(0,E.jsx)(L,{l:t.name,on:()=>{Vr(),ii({text:e.text,url:e.url,type:e.type,bytes:e.bytes},t.id)}},t.id)))],A.canWrite&&[`pin`,e.pin?`取消置頂|Unpin`:`置頂|Pin`,()=>l(`pin`)],[`info`,`訊息詳細資料|Message details`,()=>z(`訊息詳細資料|Message details`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h4`,{children:r.name}),(0,E.jsx)(`p`,{children:Fr(e.time)}),(0,E.jsx)(`p`,{children:N(`未取得對方送達或閱讀記錄。|No delivery or read receipt available.`)})]}))],n&&A.canWrite&&[`undo-2`,`撤回|Recall`,()=>Wr(`撤回這則訊息？|Recall message?`,(c&&Date.now()-e.time>9e5?`超過 15 分鐘，需另核對撤回資格。`:``)+`對方可能已看過，無法移除已下載的副本。|Other people may have seen this. Downloads cannot be erased.`,()=>P(`recall`,{id:e.id}),`撤回|Recall`,!0),!0],[`trash-2`,`刪除本機副本|Delete local copy`,()=>z(`刪除本機副本？|Delete local copy?`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:N(`其他成員仍會保有原訊息。|Others will keep the original.`)}),(0,E.jsxs)(`label`,{className:`row`,children:[(0,E.jsx)(`input`,{name:`notify`,defaultChecked:k.notifyRemoval,type:`checkbox`}),N(`同步刪除記錄給對方|Share removal record`)]})]}),`刪除|Delete`,t=>P(`delete`,{id:e.id,notify:!!t.notify}),!0),!0]],i)},p=(0,_.useRef)(),m=()=>clearTimeout(p.current),h=e.recalled||e.deleted?.[O.me],g=Object.entries(e.deleted||{}).find(([e,t])=>e!==O.me&&t>0),v=(e,t,n)=>(0,E.jsxs)(`div`,{className:`date`,title:Fr(e),children:[k.record===`icon`&&(0,E.jsx)(F,{n:n?`undo-2`:`trash-2`,z:14}),` `,Pr(e),` `,Mr(t).name,` `,N(n?`撤回了一條訊息|recalled a message`:`刪除了一條訊息|removed a local copy`)]}),y=!k.hidePictures&&[`photo`,`gif`].includes(e.type);return(0,E.jsxs)(E.Fragment,{children:[!a&&(0,E.jsx)(`div`,{className:`date`,children:Cr(e.time)===Cr(Date.now())?N(`今天|Today`):Cr(e.time)}),h?v(Math.abs(h),e.recalled?e.sender:O.me,!!e.recalled):(0,E.jsxs)(`div`,{id:e.id,className:`msg `+i+(o?` chain`:``),tabIndex:0,onContextMenu:f,onKeyDown:e=>{e.key===`F10`&&e.shiftKey&&f(e)},onPointerDown:e=>{e.pointerType===`touch`&&(m(),p.current=setTimeout(()=>f(e),530))},onPointerUp:m,onPointerMove:m,onPointerCancel:m,children:[!n&&c&&(o?(0,E.jsx)(`span`,{className:`spacer`}):(0,E.jsx)(`button`,{onClick:()=>ei(e.sender),children:(0,E.jsx)(Rr,{a:r,size:32})})),(0,E.jsxs)(`div`,{className:`bubble `+(y?`picture `:``)+(g?`deleted`:``),children:[c&&!n&&!o&&(0,E.jsx)(`small`,{className:`accent`,children:r.name}),e.reply&&(0,E.jsx)(`button`,{className:`reply`,onClick:()=>s&&br(s,O.me)?Yr(s.id):Hr(`無法檢視原文|Original unavailable`),children:s&&br(s,O.me)?Mr(s.sender).name+` · `+s.text:N(`原訊息無法查看|Original unavailable`)}),e.votes?(0,E.jsx)(li,{m:e}):y?(0,E.jsx)(`button`,{onClick:()=>si(e),children:(0,E.jsx)(`picture`,{children:(0,E.jsx)(`img`,{style:{aspectRatio:`350 / 182`},alt:e.text,src:e.url})})}):e.url?(0,E.jsxs)(`button`,{className:`file line`,onClick:()=>si(e),children:[(0,E.jsx)(F,{n:e.type===`audio`?`audio-lines`:`file-archive`,z:26}),(0,E.jsxs)(`span`,{className:`flex`,children:[(0,E.jsx)(`b`,{children:e.text}),(0,E.jsxs)(`small`,{children:[Math.ceil(e.bytes/1024),` KB`]})]}),(0,E.jsx)(F,{n:`download`})]}):e.text,Object.entries(e.reactions||{}).map(([e,t])=>t&&(0,E.jsx)(`button`,{title:Mr(e).name,onClick:()=>l(`react`,{emoji:t}),children:t},e)),!y&&(0,E.jsxs)(`time`,{title:Fr(e.time),children:[e.edited?N(`已編輯 · |Edited · `):``,wr(e.time)]})]}),A.canWrite&&(0,E.jsxs)(`div`,{className:`quick`,children:[(0,E.jsx)(I,{n:`smile`,l:`回應|React`,on:u,z:17}),(0,E.jsx)(I,{n:`reply`,l:`回覆|Reply`,on:d,z:17})]})]}),!h&&g&&v(g[1],g[0],!1)]})}function di(){let e=(0,_.useRef)(),[t,n]=(0,_.useState)(D.anchor?1/0:D[`limit`+A.id]||8),[r,i]=(0,_.useState)(!1),a=A.messages.slice(-t),o=A.messages.find(e=>e.pin);(0,_.useLayoutEffect)(()=>{let t=e.current;t.clientHeight&&(D.anchor?Yr(D.anchor):t.scrollTop=D.scroll[A.id]==null||D.bottom?.[A.id]?t.scrollHeight:D.scroll[A.id]);let n=new ResizeObserver(()=>{t.clientHeight&&(D.bottom?.[A.id]??!0)&&!D.anchor&&(t.scrollTop=t.scrollHeight)});return n.observe(t),()=>n.disconnect()},[]);let s=(0,_.useRef)(a.at(-1)?.id);return(0,_.useLayoutEffect)(()=>{s.current!==a.at(-1)?.id&&!r&&oi(),s.current=a.at(-1)?.id},[a.length,a.at(-1)?.id]),(0,E.jsxs)(E.Fragment,{children:[o&&(0,E.jsxs)(`button`,{className:`bar`,onClick:()=>{n(1/0),requestAnimationFrame(()=>Yr(o.id))},children:[(0,E.jsx)(F,{n:`pin`}),(0,E.jsx)(`span`,{className:`cut`,children:o.text})]}),(0,E.jsxs)(`div`,{ref:e,className:`flow scroll flex`,onScroll:e=>{let t=e.currentTarget;t.clientHeight&&(D.scroll[A.id]=t.scrollTop,(D.bottom??={})[A.id]=t.scrollHeight-t.scrollTop-t.clientHeight<12,i(t.scrollHeight-t.scrollTop-t.clientHeight>100))},children:[a.length<A.messages.length&&(0,E.jsx)(`button`,{className:`date action`,onClick:()=>{let r=e.current,i=r.scrollHeight;n(D[`limit`+A.id]=t+30),requestAnimationFrame(()=>r.scrollTop+=r.scrollHeight-i)},children:N(`較早的訊息|Earlier messages`)}),!a.length&&(0,E.jsx)(`p`,{className:`date`,children:N(`還沒有訊息|No messages yet`)}),a.map((e,t)=>(0,E.jsxs)(_.Fragment,{children:[A.unread&&a.length-t===A.unread?(0,E.jsx)(`small`,{className:`accent date`,children:N(`未讀訊息|Unread`)}):null,(0,E.jsx)(ui,{m:e,prev:a[t-1]})]},e.id))]}),r&&(0,E.jsxs)(`button`,{className:`bar`,onClick:oi,children:[(0,E.jsx)(F,{n:`arrow-down`,z:16}),N(`回到最新|Latest`)]})]})}function fi(){let e=A.id,t=A.canWrite,n=()=>e===A?.id&&z(`半公開大群|Semi-public group`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`因群成員規模或已公佈的管理員政策，本群已轉為【不可被公開搜尋的半公開模式】。外部使用者仍無法透過公開搜尋找到本群；未獲邀請或批准者不得加入。但伺服器將接管新訊息的加密與路由管理，可存取轉換後的訊息內容。畫面同時顯示已簽轉換事件的確切原因（member_cap_exceeded 或 admin_policy）。你是否知情並接受在此模式下繼續參與？`}),(0,E.jsx)(`p`,{lang:`en`,children:`This group has changed from multi-party end-to-end encryption to unlisted semi-public operation because of group size or published administrator policy. It is not publicly searchable and remains invitation/approval-only. The server manages encryption and routing and can read new message content. The signed transition reason is displayed as member_cap_exceeded or admin_policy. Do you knowingly accept continued participation?`}),(0,E.jsxs)(`div`,{className:`notice`,children:[`admin_policy · `,A.name,` · `,j.name,` · `,O.device,` ·`,` `,Or.owner.getSnapshot().consent.disclosure?.effectivePrivacyEpoch]}),!t&&(0,E.jsx)(L,{l:`維持唯讀|Stay read-only`,on:Vr})]}),t?null:`我已知情並接受，繼續參與`,t?null:()=>P(`accept`,{},e));t?n():Or.owner.dispatch({type:`consent-request`,channel:e}).then(n)}function pi(e,t){for(let n of e){let e={r:t,op:yr(),data:{text:n.name},state:`loading`,ctrl:new AbortController,file:n};D.out.push(e),R({}),Or.upload(n,t,e.ctrl.signal).then(t=>{Object.assign(e.data,t),e.file=null,ai(e)}).catch(t=>{e.ctrl.signal.aborted||(e.state=`failed`,Ur(t))})}}function mi(){let e=A.id;z(`分享目前位置|Share current location`,(0,E.jsx)(`p`,{children:N(`只使用瀏覽器回報的位置，不會持續追蹤。|Use a single browser fix. No continuous tracking.`)}),`允許定位|Request position`,()=>{let t=(0,E.jsx)(`p`,{children:N(`正在定位…|Locating…`)});z(`位置|Location`,t);let n=()=>D.modal?.body===t&&A?.id===e,r=e=>n()&&Wr(`無法定位|Position unavailable`,e?.code===1?`請開啟瀏覽器位置權限。|Enable location permission.`:e?.code===3?`定位逾時。|Location timed out.`:`請確認瀏覽器權限和裝置定位設定。|Check browser and device permissions.`,mi,`重試|Retry`);if(!navigator.geolocation)return r();navigator.geolocation.getCurrentPosition(e=>{if(!n())return;if(Date.now()-e.timestamp>6e4)return r({code:3});let t=e.coords,i=t.latitude.toFixed(5)+`, `+t.longitude.toFixed(5)+` · ±`+Math.ceil(t.accuracy)+` m · `+Fr(e.timestamp);z(`瀏覽器定位 · 來源未知|Browser fix · Source unknown`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:i}),(0,E.jsx)(`p`,{children:N(`僅供本機預覽。隔離環境不會傳送或保存實際座標。|Local preview only. Coordinates cannot be saved or shared here.`)})]}),`重新定位|Refresh`,mi)},r,{timeout:1e4,maximumAge:0,enableHighAccuracy:!0})})}function hi(){let e=A.id,t=`draft:`+e,n=D.edit?D.edited:k[t]||``,r=(0,_.useRef)(),i=(0,_.useRef)(),a=(0,_.useRef)(),[o,s]=(0,_.useState)(null);(0,_.useEffect)(()=>()=>{a.current?.stream.getTracks().forEach(e=>e.stop())},[]);async function c(){try{let e=await navigator.mediaDevices.getUserMedia({audio:!0});if(!r.current){e.getTracks().forEach(e=>e.stop());return}let t=a.current=new MediaRecorder(e),n=[];t.ondataavailable=e=>n.push(e.data),t.onstop=()=>{e.getTracks().forEach(e=>e.stop());let r=new File(n,[`voice.webm`],{type:t.mimeType});s({f:r,url:URL.createObjectURL(r)})},t.start(),s({})}catch{Hr(`無法使用麥克風|Microphone unavailable`)}}(0,_.useLayoutEffect)(()=>{r.current&&(r.current.style.height=`auto`,r.current.style.height=r.current.scrollHeight+`px`)},[n]);function l(e){D.edit?R({edited:e}):Nr({[t]:e})}async function u(){if(n.trim()){if(D.edit)try{await P(`edit`,{text:n,id:D.edit}),R({edit:null})}catch(e){Ur(e)}else ii({text:n,reply:D.reply,type:/^https?:\/\//.test(n)?`link`:`text`}),R({reply:null}),l(``)}}if(!A.canWrite)return(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsx)(F,{n:`lock-keyhole`,z:17}),N(A.semi?`確認風險後才能發言|Review required`:`目前僅能閱讀|Read only`),A.semi&&(0,E.jsx)(`button`,{className:`action`,onClick:fi,children:N(`查看風險|Review`)})]});let d=e=>{i.current.accept=e,i.current.click()};return(0,E.jsxs)(`div`,{className:`composer`,children:[D.drop?.r===e&&(0,E.jsxs)(`div`,{className:`scroll`,style:{maxHeight:`26dvh`,background:`var(--field)`,padding:10},children:[(0,E.jsxs)(`b`,{children:[N(`檢視拖入項目|Review dropped files`),` · `,A.name]}),D.drop.files.map((e,t)=>(0,E.jsx)(L,{l:e.name,sub:Math.ceil(e.size/1024)+` KB`,children:(0,E.jsx)(I,{n:`x`,l:`移除|Remove`,on:()=>{D.drop.files.splice(t,1),R({})}})},t)),(0,E.jsxs)(`footer`,{children:[(0,E.jsx)(`button`,{onClick:()=>R({drop:null}),children:N(`取消|Cancel`)}),(0,E.jsx)(`button`,{className:`primary`,disabled:!D.drop.files.length,onClick:()=>{pi(D.drop.files,e),R({drop:null})},children:N(`傳送|Send`)})]})]}),(0,E.jsx)(`div`,{className:`scroll`,style:{maxHeight:`18dvh`},children:D.out.filter(t=>t.r===e).map(t=>(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsx)(`span`,{className:`cut`,children:t.data.text}),t.state===`uncertain`?(0,E.jsx)(`button`,{onClick:async()=>{await Or.reconcile(t.op)===`accepted`?R({out:D.out.filter(e=>e!==t)}):Hr(`仍待確認|Still unknown`)},children:N(`結果不明 · 核對原操作|Unknown · Check original`)}):t.state===`failed`?(0,E.jsx)(`button`,{className:`danger`,onClick:()=>{t.file?(D.out=D.out.filter(e=>e!==t),pi([t.file],e)):ai(t)},children:N(`未傳送 · 重試|Failed · Retry`)}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`span`,{className:`spin`,children:(0,E.jsx)(F,{n:`loader-circle`,z:15})}),N(`正在傳送…|Sending…`)]}),t.state!==`uncertain`&&(0,E.jsx)(I,{n:`x`,l:`取消|Cancel`,on:()=>{t.ctrl.abort(),R({out:D.out.filter(e=>e!==t)})}})]},t.op))}),A.semi?(0,E.jsxs)(`div`,{className:`notice`,children:[`下列已揭露伺服器可讀取訊息 / Your messages can be read by the disclosed servers · `,location.hostname]}):(0,E.jsxs)(`div`,{className:`context`,children:[(0,E.jsx)(F,{n:`lock-keyhole`,z:14}),N(A.group?`限頻道成員|Channel members`:A.kind===`room`?`限房間成員|Room members`:`私人對話|Private`),` `,n&&!D.edit&&N(` · 草稿已儲存| · Draft saved`)]}),(D.reply||D.edit)&&(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsxs)(`div`,{className:`cut`,children:[N(D.edit?`編輯|Editing`:`回覆|Replying`),` ·`,` `,A.messages.find(e=>e.id===(D.edit||D.reply))?.text]}),(0,E.jsx)(I,{n:`x`,l:`取消|Cancel`,on:()=>R({reply:null,edit:null})})]}),(0,E.jsx)(`input`,{hidden:!0,ref:i,type:`file`,multiple:!0,onChange:t=>{pi(t.target.files,e),t.target.value=``}}),o?(0,E.jsx)(`div`,{className:`bar`,children:o.url?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(I,{n:`trash-2`,l:`刪除|Delete`,on:()=>s(null)}),(0,E.jsx)(`audio`,{controls:!0,src:o.url}),(0,E.jsx)(I,{n:`ec-send`,l:`傳送|Send`,on:()=>{pi([o.f],e),s(null)}})]}):(0,E.jsxs)(`button`,{className:`danger`,onClick:()=>a.current.stop(),children:[(0,E.jsx)(F,{n:`circle-stop`}),N(`停止錄音|Stop recording`)]})}):(0,E.jsxs)(`div`,{className:`line compose`,children:[(0,E.jsx)(I,{n:`plus`,l:`附件|Attach`,on:e=>Gr(e,[[`images`,`相片與影片|Photos & video`,()=>d(`image/*,video/*`)],[`file`,`檔案|Files`,()=>d(``)],[`chart-bar`,`活動|Activities`,()=>z(`活動|Activities`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{l:`投票|Poll`,on:()=>ci(`poll`)}),(0,E.jsx)(L,{l:`接龍|Sign-up list`,on:()=>ci(`relay`)})]}))],[`map-pin`,`位置|Location`,mi]])}),(0,E.jsx)(`textarea`,{rows:`1`,ref:r,placeholder:N(`輸入訊息|Message`),value:n,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key!==`Enter`||e.nativeEvent.isComposing||e.keyCode===229||e.shiftKey||!e.ctrlKey&&!e.metaKey&&k.newline||(e.preventDefault(),u())}}),(0,E.jsx)(I,{n:`smile`,l:`表情|Emoji`,on:()=>ri(e=>l(n+e))}),n?(0,E.jsx)(I,{n:`ec-send`,c:`primary`,l:`傳送|Send`,on:u}):(0,E.jsx)(I,{n:`mic`,l:`錄音|Record`,on:c})]})]})}function gi(){for(let e of[D.call?.cam,D.call?.screen,D.call?.mic])e?.getTracks().forEach(e=>e.stop());R({call:null})}async function _i(e,t=!1){if(D.call?.id===e.id)return vi();if(D.call)return Wr(`切換通話？|Switch calls?`,M(D.call.id)?.name+` → `+e.name,()=>(gi(),_i(e,t)),`掛斷並切換|End and switch`,!0);if(!D.dial){R({dial:!0});try{if(await P(`call`,{action:`join`},e.id),!M(e.id))return;Jr(e.id),R({call:{id:e.id,start:Date.now(),video:t,muted:!0,chat:!1,hidden:!1,group:e.kind!==`chat`}})}catch(e){Ur(e)}finally{R({dial:!1})}}}function vi(){if(D.guard)return D.guard(vi);Jr(D.call.id)}async function yi(e){let t=D.call;if(t[e])t[e].getTracks().forEach(e=>e.stop()),t[e]=null,e===`mic`&&(t.muted=!0),e===`cam`&&(t.video=!1),R({});else try{let n=await(e===`screen`?navigator.mediaDevices.getDisplayMedia({video:!0}):navigator.mediaDevices.getUserMedia({audio:e===`mic`,video:e===`cam`}));if(t!==D.call){n.getTracks().forEach(e=>e.stop());return}t[e+`Error`]=null,t[e]=n,e===`mic`&&(t.muted=!1),e===`cam`&&(t.video=!0),n.getTracks()[0].onended=()=>{t[e]===n&&yi(e)},R({})}catch(n){t[e+`Error`]=n.name,Hr(`未取得裝置或共享權限|Device or screen unavailable`)}}function bi(){let[e,t]=(0,_.useState)(0);return(0,_.useEffect)(()=>{let e=setInterval(()=>t(Math.floor((Date.now()-(D.call?.start||Date.now()))/1e3)),1e3);return()=>clearInterval(e)},[]),(0,E.jsx)(`b`,{className:`online`,children:O.online?[Math.floor(e/60),e%60].map(e=>String(e).padStart(2,`0`)).join(`:`):N(`重新連線中|Reconnecting`)})}function xi(){let e=D.call;return(0,E.jsxs)(`div`,{className:`line ctl`,children:[(0,E.jsx)(I,{n:e.muted?`mic-off`:`mic`,l:e.muted?`開啟麥克風|Unmute`:`靜音|Mute`,on:()=>yi(`mic`)}),(0,E.jsx)(I,{n:e.cam?`video`:`video-off`,l:`攝影機|Camera`,on:()=>yi(`cam`)}),(0,E.jsx)(I,{n:e.screen?`screen-share-off`:`screen-share`,c:e.screen?`selected`:``,l:e.screen?`停止共享|Stop sharing`:`分享螢幕|Share screen`,on:()=>yi(`screen`)}),(0,E.jsx)(I,{n:`volume-2`,l:`音訊|Audio`,on:()=>z(`音訊|Audio`,(0,E.jsx)(L,{n:`headphones`,l:`瀏覽器預設輸出|Browser default`,sub:`本機預覽，沒有遠端音訊|Local preview without remote audio`}))}),(0,E.jsx)(I,{n:`hang`,c:`danger`,l:`掛斷|End call`,on:gi})]})}function Si({settings:e=!1}){let t=D.call;if(!t||!M(t.id)||!e&&!t.group&&t.id===A?.id)return null;let n=M(t.id);return(0,E.jsxs)(`div`,{className:`dock`,children:[(0,E.jsxs)(`button`,{className:`line`,onClick:vi,children:[(0,E.jsx)(bi,{}),(0,E.jsxs)(`span`,{className:`cut`,children:[M(n.group)?.name,` `,n.name]}),(0,E.jsx)(F,{n:`chevron-right`,z:16})]}),t.group&&(0,E.jsx)(xi,{})]})}function Ci(){return(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsx)(bi,{}),(0,E.jsx)(xi,{})]})}function wi({stream:e}){let t=(0,_.useRef)();return(0,_.useEffect)(()=>{t.current.srcObject=e},[e]),(0,E.jsx)(`video`,{autoPlay:!0,playsInline:!0,muted:!0,ref:t})}function Ti(e){let[t,n]=(0,_.useState)(`silent`);return(0,_.useEffect)(()=>{if(!e||!window.AudioContext){n(`silent`);return}let t=new AudioContext,r=t.createAnalyser();r.fftSize=512;let i=new Float32Array(r.fftSize),a=t.createMediaStreamSource(e);a.connect(r);let o=setInterval(()=>{r.getFloatTimeDomainData(i);let e=Math.sqrt(i.reduce((e,t)=>e+t*t,0)/i.length);n(e>.09?`high`:e>.04?`mid`:e>.012?`low`:`silent`)},90);return()=>{clearInterval(o),a.disconnect(),t.close()}},[e]),t}function Ei(){let e=D.call,t=e.group,n=Ti(e.mic),r=O.roster?.[A.id]||[],i=t?[...new Set([...r.map(e=>e.id),O.me])]:[A.id,O.me];return(0,E.jsxs)(`div`,{className:`meeting flex`,children:[t&&(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsxs)(`button`,{className:`action`,onClick:()=>{e.chat=!e.chat,R({})},children:[(0,E.jsx)(F,{n:`message-square`,z:18}),N(e.chat?`收起聊天|Hide chat`:`會議文字|Chat`)]}),(0,E.jsx)(`button`,{className:`action`,onClick:()=>{e.video=!e.video,R({})},children:N(e.video?`語音排列|Voice layout`:`視訊排列|Video layout`)})]}),e.screen&&(0,E.jsxs)(`div`,{className:`stage`,children:[(0,E.jsx)(wi,{stream:e.screen}),(0,E.jsx)(`button`,{className:`primary`,onClick:()=>{e.hidden=!e.hidden,R({})},children:N(e.hidden?`顯示參與者|Show participants`:`隱藏參與者|Hide participants`)})]}),(!e.screen||!e.hidden)&&(0,E.jsx)(`div`,{className:`participants scroll `+(e.screen||e.chat?`mini`:e.video?`video`:``),children:i.map((t,i)=>{let a=Mr(t),o=t===O.me,s=r.find(e=>e.id===t),c=o?O.network:s?.network,l=o?n!==`silent`:[`mid`,`high`].includes(s?.activity),u=c===`offline`?`network-interrupted`:c===`poor`?`network-1`:c===`weak`?`network-2`:o?e.micError===`NotFoundError`?null:e.micError?`circle-alert`:e.muted?`mic-off`:`level-`+n:s?.activity===`muted`?`mic-off`:s?.activity?`level-`+s.activity:null;return(0,E.jsxs)(`div`,{className:`person`,children:[o&&e.cam?(0,E.jsx)(wi,{stream:e.cam}):(0,E.jsxs)(`div`,{className:`ring `+(l&&c!==`offline`?`talk`:``),children:[(0,E.jsx)(Rr,{a:{...a,status:null},size:e.chat||e.screen?42:76}),u&&(0,E.jsx)(`span`,{className:`badge`,"aria-label":u,children:(0,E.jsx)(F,{n:u,z:17})})]}),(0,E.jsx)(`b`,{children:a.name})]},t)})}),e.chat&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(di,{}),(0,E.jsx)(hi,{})]})]})}var Di={"":`全部|All`,chat:`私聊|Chats`,room:`Room`,group:`Group`,space:`Space`,channel:`Channel`},Oi={"":`所有內容|All content`,text:`文字|Text`,photo:`圖片|Images`,movie:`影片|Video`,file:`檔案|Files`,link:`連結|Links`,music:`音樂|Music`,audio:`語音|Voice`,gif:`動圖|GIF`,location:`位置|Place`,poll:`投票|Poll`,relay:`接龍|List`};function ki(e){return[M(e.group)?.name,e.space,e.name].filter(Boolean).join(` / `)}function Ai(e){e.kind===`group`?(!A?.group&&A?.kind!==`group`&&(D.beforeGroup=D.current),Jr(M(D.last[e.id])?.id||e.id),D.mobile=`nav`):Jr(e.id)}function ji(){let e=(e,t)=>z(t,B(`名稱|Name`,`name`),`建立|Create`,async t=>Jr(await P(`create`,{kind:e,name:t.name.trim()||`New`})));z(`新增對話|New conversation`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{n:`user-round`,l:`私聊|Private chat`,on:()=>z(`選擇聯絡人|Choose a contact`,O.list.filter(e=>e.kind===`chat`).map(e=>(0,E.jsx)(L,{l:e.name,on:()=>Jr(e.id)},e.id)))}),(0,E.jsx)(L,{n:`room`,l:`建立 Room|Create Room`,on:()=>e(`room`,`建立 Room|Create Room`)}),(0,E.jsx)(L,{n:`link`,l:`使用邀請碼加入|Join by invitation`,on:()=>z(`加入|Join`,B(`邀請碼|Invite code`,`code`),`加入|Join`,async e=>{let t=await P(`join`,e);t===`pending`?Hr(`等待審核|Awaiting review`):Jr(t)})}),(0,E.jsx)(L,{n:`blocks`,l:`建立 Group|Create Group`,on:()=>e(`group`,`建立 Group|Create Group`)}),(0,E.jsx)(L,{n:`contact`,l:`聯絡人與申請|Contact requests`,on:()=>$r(`self`,`contacts`)})]}))}function V(e,t){return!t.group&&(e.auto?!e.excluded?.includes(t.id):e.items.includes(t.id))}function H(){let e=k.tags||[],t=(t,n)=>z(`編輯標籤|Edit tag`,(0,E.jsxs)(E.Fragment,{children:[B(`標籤名稱|Name`,`name`,t.name),(0,E.jsxs)(`label`,{className:`row`,children:[(0,E.jsx)(`input`,{name:`auto`,type:`checkbox`,defaultChecked:t.auto}),N(`自動加入新對話|Include new conversations`)]}),O.list.filter(e=>!e.group).map(e=>(0,E.jsxs)(`label`,{className:`row`,children:[(0,E.jsx)(`input`,{type:`checkbox`,name:`member`,value:e.id,defaultChecked:V(t,e)}),e.name]},e.id))]}),`儲存|Save`,async(t,r)=>{if(!t.name.trim()||e.some((e,r)=>e.name===t.name.trim()&&n!==r))return Hr(`請輸入不同的名稱|Choose a unique name`),!1;let i=[...e],a=new FormData(r).getAll(`member`);i[n]={name:t.name.trim(),items:a,auto:!!t.auto,excluded:O.list.filter(e=>!e.group&&!a.includes(e.id)).map(e=>e.id)},D.tag=``,await Nr({tags:i}),H()});z(`管理標籤|Manage tags`,(0,E.jsxs)(E.Fragment,{children:[e.map((n,r)=>(0,E.jsxs)(L,{l:n.name,children:[(0,E.jsx)(I,{n:`pencil`,l:`編輯|Edit`,on:()=>t(n,r)}),r>0&&(0,E.jsx)(I,{n:`arrow-up`,l:`上移|Move up`,on:async()=>{await Nr({tags:ti(e,r)}),H()}}),(0,E.jsx)(I,{n:`trash-2`,l:`刪除|Delete`,on:()=>Wr(`刪除標籤|Delete tag`,`對話會保留。|Conversations are kept.`,()=>(D.tag=``,Nr({tags:e.filter(e=>e!==n)})),`刪除|Delete`,!0)})]},n.name)),(0,E.jsx)(L,{n:`plus`,l:`新增標籤|New tag`,on:()=>t({items:[]},e.length)})]}))}function Mi(){let[e,t]=(0,_.useState)(null),n=(0,_.useRef)();(0,_.useEffect)(()=>{let e=new AbortController;return t(null),Or.search(D.query,D.scope,D.kind,D.source,D.day,D.page,e.signal).then(n=>{e.signal.aborted||t(n)}).catch(n=>{e.signal.aborted||(Ur(n),t([]))}),()=>e.abort()},[D.query,D.scope,D.kind,D.source,D.day,D.page,O.list.map(e=>e.id+e.name+e.messages.map(e=>e.id+e.text).join()).join()]),(0,_.useLayoutEffect)(()=>{e&&(n.current.scrollTop=D.resultsAt||0)},[e]);let r=e=>R({resultsAt:0,page:1,...e});return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`div`,{className:`choices`,children:Object.entries(Di).map(([e,t])=>(0,E.jsx)(`button`,{className:D.scope===e?`selected`:``,onClick:()=>r({scope:e}),children:N(t)},e))}),(0,E.jsxs)(`div`,{className:`choices fine`,children:[Object.entries(Oi).map(([e,t])=>(0,E.jsx)(`button`,{className:D.kind===e?`selected`:``,onClick:()=>r({kind:e}),children:N(t)},e)),(0,E.jsx)(`label`,{title:N(`日期|Date`),children:(0,E.jsx)(`input`,{"aria-label":N(`日期|Date`),type:`date`,value:D.day,onChange:e=>r({day:e.target.value})})})]}),D.source&&(0,E.jsxs)(`button`,{className:`row`,onClick:()=>r({source:``}),children:[M(D.source)?.name,(0,E.jsx)(F,{n:`x`})]}),(0,E.jsxs)(`div`,{ref:n,className:`scroll flex results`,onScroll:t=>{e&&(D.resultsAt=t.currentTarget.scrollTop)},children:[e?e.length?e.map(({resource:e,anchor:t,space:n})=>{let r=M(e),i=r?.messages.find(e=>e.id===t);return!r||t&&(!i||!br(i,O.me))?null:(0,E.jsxs)(`button`,{className:`row`,onClick:()=>{n&&(D.fold[r.group+n]=!1),Jr(n?r.group:e,t,!0),n&&R({mobile:`nav`,focusSpace:n})},children:[(0,E.jsx)(F,{n:n?`space`:i?i.type===`file`?`file`:`message-square`:r.kind===`chat`?`user-round`:r.kind===`room`?`room`:`blocks`}),(0,E.jsxs)(`span`,{className:`flex`,children:[(0,E.jsx)(`small`,{children:i?Mr(i.sender).name+` · `+Pr(i.time):n?`Space`:N(Di[r.kind])}),i?i.text:n||r.name,(0,E.jsx)(`small`,{children:i||r.group?ki(r):``})]})]},e+t+n)}):(0,E.jsx)(`p`,{children:N(`找不到相符項目|No matches`)}):`…`,e?.length===D.page*30&&(0,E.jsx)(`button`,{onClick:()=>r({page:D.page+1}),children:N(`更多結果|More`)})]})]})}function Ni(e,t){Gr(e,[...[[`pins`,`pin`,`置頂|Pin`,`取消置頂|Unpin`],[`muted`,`bell-off`,`靜音|Mute`,`開啟通知|Unmute`],[`archived`,`archive`,`封存|Archive`,`移回清單|Unarchive`]].map(([e,n,r,i])=>{let a=k[e]||[],o=a.includes(t.id);return[n,o?i:r,()=>Nr({[e]:o?a.filter(e=>e!==t.id):[...a,t.id]})]}),[`settings`,`設定|Settings`,()=>$r(t.id)]])}function Pi({group:e}){let t=!!e,n=k.tags?.find(e=>e.name===D.tag),r=O.list.filter(e=>!e.group&&(k.archived||[]).includes(e.id)===!!D.archived&&(!n||V(n,e))&&(!D.unread||e.unread)),i=(0,_.useRef)();(0,_.useLayoutEffect)(()=>{i.current.scrollTop=D.listAt||0},[t,D.tag]);let a=r.sort((e,t)=>Number(k.pins?.includes(t.id))-Number(k.pins?.includes(e.id))).map(n=>{let r=(t?e.id:D.current)===n.id,i=k.pins?.includes(n.id),a=k[`notice:`+n.id]===`none`||k.muted?.includes(n.id),o=n.kind===`group`?O.list.filter(e=>e.group===n.id&&e.messages.length).sort((e,t)=>t.messages.at(-1).time-e.messages.at(-1).time)[0]:n,s=o?.messages.at(-1),c=k[`draft:`+n.id],l=D.out.some(e=>e.r===n.id&&e.state===`failed`);return(0,E.jsxs)(`button`,{className:`thread `+(r?`selected`:``),onClick:()=>Ai(n),onContextMenu:e=>Ni(e,n),title:n.name,"aria-current":r,children:[(0,E.jsx)(Rr,{a:n}),!t&&(0,E.jsxs)(`span`,{className:`flex`,children:[(0,E.jsxs)(`span`,{className:`line`,children:[n.kind===`chat`?(0,E.jsx)(F,{n:`user-round`,z:14}):n.kind===`room`?(0,E.jsx)(F,{n:`room`,z:15}):null,(0,E.jsxs)(`b`,{className:`cut`,style:{fontWeight:n.unread||r?700:500},children:[n.name,` `,n.emoji]}),(0,E.jsx)(`small`,{children:s&&Pr(s.time)})]}),(0,E.jsxs)(`span`,{className:`line`,children:[l&&(0,E.jsx)(`span`,{className:`danger`,children:(0,E.jsx)(F,{n:`circle-alert`,z:15})}),(0,E.jsx)(`small`,{className:`cut `+(c?`accent`:``),children:k[`hide:`+n.id]?N(`已隱藏預覽|Preview hidden`):c?N(`草稿 · |Draft · `)+c:(o!==n&&o?o.name+` · `:``)+(s?.text||n.bio||``)}),a&&(0,E.jsx)(F,{n:`bell-off`,z:14}),i&&(0,E.jsx)(F,{n:`pin`,z:14}),n.unread>0&&(0,E.jsx)(`strong`,{className:a?`muted`:``,children:n.unread})]})]}),t&&n.unread>0&&(0,E.jsx)(`strong`,{children:n.unread})]},n.id)});return(0,E.jsxs)(`div`,{className:`scroll flex `+(t?`rail`:`normal`),ref:i,onScroll:e=>{!t&&!D.search&&(D.listAt=e.currentTarget.scrollTop)},children:[!t&&(0,E.jsxs)(`button`,{className:`arch`,onClick:()=>R({archived:!D.archived}),children:[(0,E.jsx)(F,{n:D.archived?`arrow-left`:`archive`,z:18}),N(D.archived?`回到對話|Back to chats`:`封存的對話|Archived chats`),(0,E.jsx)(`span`,{className:`flex`}),k.archived?.length||``]}),a,!a.length&&!t&&(0,E.jsx)(`p`,{children:N(`沒有對話|No conversations`)})]})}function Fi({group:e}){let t=e.policy.order||[],n=O.list.filter(t=>t.group===e.id).sort((e,n)=>t.indexOf(e.id)-t.indexOf(n.id));return(0,E.jsxs)(`div`,{className:`flex scroll channels`,children:[(0,E.jsxs)(`div`,{className:`line`,children:[(0,E.jsx)(I,{n:`arrow-left`,l:`回到列表|All chats`,on:()=>{D.mobile=`nav`,Xr()}}),(0,E.jsx)(`button`,{className:`cut`,onClick:()=>Jr(e.id),children:e.name}),(0,E.jsx)(I,{n:`ellipsis`,l:`組織選單|Group menu`,on:t=>Gr(t,[[`blocks`,`組織首頁|Overview`,()=>Jr(e.id)],[`settings`,`組織設定|Group settings`,()=>$r(e.id)]])})]}),[...new Set(n.map(e=>e.space))].map(t=>{let r=e.id+t;return(0,E.jsxs)(`section`,{children:[(0,E.jsxs)(`button`,{className:`space `+(t===D.focusSpace?`accent`:``),onClick:()=>R({fold:{...D.fold,[r]:!D.fold[r]}}),children:[(0,E.jsx)(F,{n:D.fold[r]?`chevron-right`:`chevron-down`,z:14}),t]}),!D.fold[r]&&n.filter(e=>e.space===t).map(e=>(0,E.jsxs)(`button`,{className:`channel `+(A.id===e.id?`selected`:``),onClick:()=>Jr(e.id),onContextMenu:t=>Gr(t,[[`settings`,`頻道設定|Channel settings`,()=>$r(e.id)],[`users-round`,`成員|Members`,()=>$r(e.id,`members`)]]),children:[e.icon?.startsWith(`data:`)?(0,E.jsx)(Rr,{a:e,size:22}):(0,E.jsx)(F,{n:e.icon||{media:`images`,show:`gallery-horizontal`,voice:`headset`,notice:`megaphone`}[e.layout]||`channel`,z:18}),(0,E.jsx)(`span`,{className:`cut`,children:e.name}),e.readOnly?(0,E.jsx)(F,{n:`lock-keyhole`,z:14}):D.call?.id===e.id?(0,E.jsx)(F,{n:`audio-lines`}):e.unread>0?(0,E.jsx)(`strong`,{children:e.unread}):null]},e.id))]},t)})]})}function Ii(){let e=A?.group?M(A.group):A?.kind===`group`?A:null;return(0,E.jsxs)(`aside`,{className:`side `+(D.search?`finding`:``),children:[D.search?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`div`,{className:`find`,children:(0,E.jsxs)(`div`,{children:[(0,E.jsx)(I,{n:`arrow-left`,l:`返回|Back`,on:Zr}),(0,E.jsx)(`input`,{autoFocus:!0,"aria-label":N(`搜尋|Search`),placeholder:N(`搜尋|Search`),value:D.query,onChange:e=>R({query:e.target.value,page:1,resultsAt:0})}),(0,E.jsx)(I,{n:`x`,l:`清除|Clear`,on:()=>D.query?R({query:``}):Zr()})]})}),(0,E.jsx)(Mi,{})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`find`,children:[(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`button`,{onClick:()=>Qr(),children:N(`全部|All`)}),(0,E.jsx)(F,{n:`search`,z:17}),(0,E.jsx)(`input`,{placeholder:N(`搜尋|Search`),"aria-label":N(`搜尋|Search`),onFocus:()=>Qr()})]}),(0,E.jsx)(I,{n:`square-pen`,l:`新增對話|New chat`,on:ji})]}),(0,E.jsxs)(`div`,{className:`tags`,children:[(0,E.jsx)(`button`,{className:!D.tag&&!D.unread?`tab`:``,onClick:()=>R({tag:``,unread:!1,archived:!1}),children:N(`對話|Chats`)}),(k.tags||[]).map(e=>(0,E.jsxs)(`button`,{className:D.tag===e.name?`tab`:``,onClick:()=>R({tag:e.name,archived:!1,unread:!1}),children:[e.name,` `,O.list.filter(t=>V(e,t)).reduce((e,t)=>e+t.unread,0)||``]},e.name)),(0,E.jsx)(`button`,{className:D.unread?`tab`:``,onClick:()=>R({unread:!D.unread,tag:``}),children:N(`未讀|Unread`)}),(0,E.jsx)(I,{n:`tag`,l:`管理標籤|Manage tags`,on:H,z:17})]}),(0,E.jsxs)(`div`,{className:`flex line columns`,children:[(0,E.jsx)(Pi,{group:e}),e&&(0,E.jsx)(Fi,{group:e})]})]}),(0,E.jsx)(Si,{}),(0,E.jsxs)(`div`,{className:`account`,children:[(0,E.jsxs)(`button`,{className:`line flex`,onClick:e=>Gr(e,[[`user-round`,`我的主頁|My profile`,()=>ei(O.me)],[`smile`,`個人狀態|Status`,()=>$r(`self`,`info`)],[`contact`,`聯絡人|Contacts`,()=>$r(`self`,`contacts`)],[`lock-keyhole`,`鎖定|Lock`,()=>Or.owner.dispatch({type:`session-lock`})]]),children:[(0,E.jsx)(Rr,{a:j,size:38}),(0,E.jsxs)(`span`,{className:`cut`,children:[j.name,` `,j.emoji,(0,E.jsx)(`small`,{children:N(O.online?`線上|Online`:`離線|Offline`)})]})]}),(0,E.jsx)(I,{n:`settings`,l:`個人設定|Personal settings`,on:()=>$r()})]})]})}var Li=[[`badge-check`,`客戶端發行|Client release`,`此網頁沒有正式發行資格。|No production Web qualification.`,`如需進行正式操作，請改用已驗證的用戶端。|Use a verified client for production.`],[`link-2`,`傳輸連線 · TLS|Transport · TLS`,`沒有遠端服務連線。|No remote connection.`,`瀏覽器與網頁之間的連線不能證明訊息來源。|Browser transport does not prove message origin.`],[`layer0`,`裝置基礎信任 · Layer-0|Platform · Layer-0`,`無法從瀏覽器驗證執行環境。|Environment not attested.`,`請從受信任的裝置檢查平台完整性。|Check integrity on a trusted device.`],[`ec-device`,`裝置與回滾保護|Device & rollback`,`未取得可核驗的回滾證據。|No verifiable rollback evidence.`,`不要將本機紀錄視為最新裝置清單。|Recheck device state before making changes.`]];function Ri({pairing:e=!1}){let[t,n]=(0,_.useState)(e?`pair`:``),r=Or.owner,i=r.getSnapshot(),a=i.backup,o=i.migration,s=i.mnemonic,c=i.pairing;function l(e,t={}){return r.dispatch({type:e,...t})}let u=i.devices.find(e=>e.id===t);(0,_.useEffect)(()=>()=>{r.dispatch({type:`mnemonic-close`})},[]);function d(){l(`mnemonic-close`),n(``)}return(0,E.jsxs)(E.Fragment,{children:[e&&(0,E.jsx)(`button`,{className:`action`,onClick:()=>location.reload(),children:N(`離開本機配對|Exit local pairing`)}),t&&!e&&(0,E.jsxs)(`button`,{className:`action`,onClick:d,children:[(0,E.jsx)(F,{n:`arrow-left`}),` `,N(`安全總覽|Overview`)]}),t?u?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:u.name}),(0,E.jsx)(L,{l:`裝置狀態|Status`,end:u.status===`retired`?`已撤銷|Retired`:u.current?`此工作階段|This session`:u.daysRemaining+` d`}),u.wipe!==`none`&&(0,E.jsx)(`p`,{children:N(`已要求清除，無法保證實體抹除。|Wipe requested. Physical erasure cannot be guaranteed.`)}),!u.current&&u.status!==`retired`&&[[`device-revoke`,`撤銷裝置|Revoke`],[`device-wipe`,`撤銷並要求清除|Revoke and request wipe`]].map(([e,t])=>(0,E.jsx)(L,{danger:!0,l:t,on:()=>Wr(t,u.name+N(` 將失去存取權。無法保證清除已下載內容。| will lose access. Downloads may remain.`),()=>l(e,{id:u.id}),t,!0)},e))]}):t===`pair`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:N(`配對裝置|Pair device`)}),(0,E.jsx)(`p`,{children:N(`僅使用隔離比對碼，不要輸入金鑰。|Use the isolated comparison code only.`)}),c.stage===`active`?(0,E.jsx)(`p`,{children:N(`本機配對流程已完成|Local pairing complete`)}):c.stage===`import`?(0,E.jsx)(L,{l:`匯入合成裝置資料|Import synthetic device`,on:()=>l(`pair-import`)}):c.stage===`ready`?(0,E.jsx)(L,{l:`確認配對|Confirm pairing`,on:()=>l(`pair-finish`)}):c.stage===`provision`?(0,E.jsx)(L,{l:`核對並繼續|Compare and continue`,sub:c.ceremony+` · `+c.remaining+` s`,on:()=>l(`pair-compare`)}):(0,E.jsx)(L,{l:`開始配對|Begin pairing`,on:()=>l(`pair-begin`)})]}):t===`backup`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:N(`備份與還原|Backup and restore`)}),(0,E.jsx)(L,{l:`檢查隔離備份|Inspect local backup`,end:a.stage===`verified`?N(`可還原|Ready`):a.progress+`%`,on:()=>l(`backup-verify`)}),a.stage===`verified`&&(0,E.jsx)(L,{l:`準備還原|Prepare restore`,on:()=>l(`backup-restore`)}),a.stage===`restore-confirm`&&(0,E.jsx)(L,{danger:!0,l:`還原並鎖定|Restore and lock`,on:()=>Wr(`還原|Restore`,`目前工作階段將鎖定。|This session will lock.`,()=>l(`backup-confirm-restore`))}),(0,E.jsx)(L,{l:`檢查備份資格 · SHBF|Backup eligibility · SHBF`,end:a.shbf===`eligible`?`符合本機條件|Eligible locally`:a.shbf===`blocked`?`不符合|Blocked`:``,on:()=>l(`shbf-check`)})]}):t===`key`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:N(`復原密鑰|Recovery key`)}),(0,E.jsx)(`p`,{children:N(`僅練習復原順序。不可輸入或匯出真實密鑰。|Practice only. Real keys cannot be entered or exported.`)}),s.stage===`reading`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h2`,{children:`✳　◆　◉　▲　▣`}),(0,E.jsx)(L,{l:`開始核對|Check order`,end:s.secondsRemaining+` s`,on:()=>l(`mnemonic-quiz`)})]}):s.stage===`quiz`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[s.question+1,` / 5`]}),[`◉`,`▣`,`✳`,`▲`,`◆`].map(e=>(0,E.jsx)(`button`,{className:`action`,onClick:()=>l(`mnemonic-answer`,{correct:e===`✳◆◉▲▣`[s.question]}),children:e},e))]}):(0,E.jsx)(L,{l:s.stage===`passed`?`順序正確|Matched`:s.stage===`failed`?`順序有誤，重試|Mismatch. Retry`:`檢視復原練習|Review practice`,on:()=>l(`mnemonic-begin`,{mode:`review`})})]}):t===`recover`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:N(`託管身分復原 · MIHR|Managed recovery · MIHR`)}),(0,E.jsx)(L,{l:`檢查帳號資格|Check eligibility`,on:()=>l(`mihr-request`)}),a.mihr===`unavailable`&&(0,E.jsx)(`p`,{children:N(`此帳號未啟用託管復原，請使用原有受信任裝置。|Unavailable. Use your trusted device.`)})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:N(`遷移|Migration`)}),(0,E.jsx)(`p`,{children:N(`不會連接或更改舊版裝置。|No legacy device is contacted or changed.`)}),o.step===3?(0,E.jsxs)(`p`,{children:[o.importProgress,`%`]}):(0,E.jsxs)(E.Fragment,{children:[o.step===2&&(0,E.jsx)(zr,{l:`取代原裝置|Replace device`,v:o.choice===`replace`,on:e=>l(`migration-choice`,{choice:e?`replace`:`add`})}),(0,E.jsx)(L,{l:[`檢查來源|Inspect source`,`準備新裝置|Prepare device`,`確認切換|Confirm cutover`][o.step],on:()=>o.step===2?Wr(`遷移|Migrate`,`這會更改本次工作階段。|This changes this session.`,()=>l(`migration-cutover`)):l(o.step?`migration-new-device`:`migration-inspect`)})]})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(Rr,{a:j}),(0,E.jsxs)(`div`,{className:`flex`,children:[j.name,(0,E.jsx)(`small`,{children:N(`目前工作階段 · Web|Current session · Web`)})]}),(0,E.jsxs)(`button`,{className:`action`,onClick:()=>l(`session-lock`),children:[(0,E.jsx)(F,{n:`lock-keyhole`}),N(`鎖定|Lock`)]})]}),(0,E.jsx)(`h4`,{children:N(`可以核實的資訊|Verification`)}),Li.map(([e,t,n,r])=>(0,E.jsx)(L,{n:e,l:t,sub:n,on:()=>z(t,(0,E.jsx)(`p`,{children:N(r)}))},e)),(0,E.jsx)(`h4`,{children:N(`裝置|Devices`)}),i.devices.map(e=>(0,E.jsx)(L,{n:e.current?`monitor`:`smartphone`,l:e.name,end:e.status===`retired`?`已撤銷|Revoked`:e.current?`此裝置|Current`:`觀察中|In observation`,on:()=>n(e.id)},e.id)),Object.entries({pair:[`plus`,`配對裝置|Pair device`],backup:[`ec-backup`,`備份與還原|Backup and restore`],key:[`ec-key`,`復原密鑰|Recovery key`],recover:[`mihr`,`託管復原|Managed recovery`],move:[`arrow-right`,`從舊版遷移|Migration`]}).map(([e,[t,r]])=>(0,E.jsx)(L,{n:t,l:r,on:()=>n(e)},e))]})]})}var zi=JSON.parse(`[{"key":"VIEW_CHANNEL","label":"檢視頻道|View Channels","scope":"all","cat":"基本與治理|Governance"},{"key":"MANAGE_CHANNELS","label":"管理頻道|Manage Channels","scope":"all","cat":"基本與治理|Governance"},{"key":"MANAGE_ROLES","label":"管理許可權|Manage Roles","scope":"all","cat":"高風險操作|Sensitive actions"},{"key":"CREATE_GUILD_EXPRESSIONS","label":"建立表情與聲音|Create Expressions","scope":"group","cat":"基本與治理|Governance"},{"key":"MANAGE_GUILD_EXPRESSIONS","label":"管理表情與聲音|Manage Expressions","scope":"group","cat":"基本與治理|Governance"},{"key":"VIEW_AUDIT_LOG","label":"檢視審計日誌|View Audit Log","scope":"group","cat":"基本與治理|Governance"},{"key":"MANAGE_WEBHOOKS","label":"管理 Webhook|Manage Webhooks","scope":"all","cat":"應用與指令|Integrations"},{"key":"MANAGE_GUILD","label":"管理伺服器|Manage Server","scope":"group","cat":"高風險操作|Sensitive actions"},{"key":"CREATE_INSTANT_INVITE","label":"建立邀請|Create Invite","scope":"all","cat":"成員與處置|Moderation"},{"key":"CHANGE_NICKNAME","label":"修改自己的暱稱|Change Nickname","scope":"group","cat":"成員與處置|Moderation"},{"key":"MANAGE_NICKNAMES","label":"管理暱稱|Manage Nicknames","scope":"group","cat":"成員與處置|Moderation"},{"key":"KICK_MEMBERS","label":"踢出成員|Kick Members","scope":"group","cat":"成員與處置|Moderation"},{"key":"BAN_MEMBERS","label":"封禁成員|Ban Members","scope":"group","cat":"成員與處置|Moderation"},{"key":"MODERATE_MEMBERS","label":"禁言成員|Timeout Members","scope":"group","cat":"成員與處置|Moderation"},{"key":"SEND_MESSAGES","label":"傳送訊息|Send Messages","scope":"all","cat":"訊息與討論|Messaging"},{"key":"SEND_MESSAGES_IN_THREADS","label":"在討論串發言|Send Messages in Threads","scope":"all","cat":"訊息與討論|Messaging"},{"key":"CREATE_PUBLIC_THREADS","label":"建立公開討論串|Create Public Threads","scope":"all","cat":"訊息與討論|Messaging"},{"key":"CREATE_PRIVATE_THREADS","label":"建立私密討論串|Create Private Threads","scope":"all","cat":"訊息與討論|Messaging"},{"key":"EMBED_LINKS","label":"嵌入連結|Embed Links","scope":"all","cat":"訊息與討論|Messaging"},{"key":"ATTACH_FILES","label":"上傳檔案|Attach Files","scope":"all","cat":"訊息與討論|Messaging"},{"key":"ADD_REACTIONS","label":"新增新反應|Add Reactions","scope":"all","cat":"訊息與討論|Messaging"},{"key":"USE_EXTERNAL_EMOJIS","label":"使用外部 Emoji|Use External Emoji","scope":"all","cat":"訊息與討論|Messaging"},{"key":"USE_EXTERNAL_STICKERS","label":"使用外部貼紙|Use External Stickers","scope":"all","cat":"訊息與討論|Messaging"},{"key":"MENTION_EVERYONE","label":"提及全體與所有角色|Mention @everyone, @here, and All Roles","scope":"all","cat":"訊息與討論|Messaging"},{"key":"MANAGE_MESSAGES","label":"管理訊息|Manage Messages","scope":"all","cat":"訊息與討論|Messaging"},{"key":"PIN_MESSAGES","label":"置頂訊息|Pin Messages","scope":"all","cat":"訊息與討論|Messaging"},{"key":"BYPASS_SLOWMODE","label":"繞過慢速模式|Bypass Slowmode","scope":"all","cat":"訊息與討論|Messaging"},{"key":"MANAGE_THREADS","label":"管理討論串與帖子|Manage Threads","scope":"all","cat":"訊息與討論|Messaging"},{"key":"READ_MESSAGE_HISTORY","label":"讀取訊息歷史|Read Message History","scope":"all","cat":"訊息與討論|Messaging"},{"key":"SEND_TTS_MESSAGES","label":"傳送語音朗讀訊息|Send Text-to-Speech Messages","scope":"all","cat":"訊息與討論|Messaging"},{"key":"USE_APPLICATION_COMMANDS","label":"使用應用指令|Use Application Commands","scope":"all","cat":"應用與指令|Integrations"},{"key":"SEND_VOICE_MESSAGES","label":"傳送語音訊息|Send Voice Messages","scope":"all","cat":"訊息與討論|Messaging"},{"key":"SEND_POLLS","label":"建立投票|Create Polls","scope":"all","cat":"訊息與討論|Messaging"},{"key":"USE_EXTERNAL_APPS","label":"使用外部應用|Use External Apps","scope":"all","cat":"應用與指令|Integrations"},{"key":"CONNECT","label":"連線語音|Connect","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"SPEAK","label":"發言|Speak","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"STREAM","label":"影片與直播|Video","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"USE_EMBEDDED_ACTIVITIES","label":"使用活動|Use Activities","scope":"all","cat":"活動|Events"},{"key":"USE_SOUNDBOARD","label":"使用音效板|Use Soundboard","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"USE_EXTERNAL_SOUNDS","label":"使用外部聲音|Use External Sounds","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"USE_VAD","label":"使用語音活動檢測|Use Voice Activity","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"PRIORITY_SPEAKER","label":"優先發言|Priority Speaker","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"MUTE_MEMBERS","label":"伺服器靜音成員|Mute Members","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"DEAFEN_MEMBERS","label":"伺服器拒聽成員|Deafen Members","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"MOVE_MEMBERS","label":"移動成員|Move Members","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"REQUEST_TO_SPEAK","label":"申請上臺發言|Request to Speak","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"SET_VOICE_CHANNEL_STATUS","label":"設定語音訊道狀態|Voice Channel Status","scope":"all","cat":"語音與視訊|Voice & video"},{"key":"CREATE_EVENTS","label":"建立活動|Create Events","scope":"all","cat":"活動|Events"},{"key":"MANAGE_EVENTS","label":"管理活動|Manage Events","scope":"all","cat":"活動|Events"},{"key":"admin.can_manage_chat","label":"管理聊天（基礎）|Manage chat","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_delete_messages","label":"刪除他人訊息|Delete messages","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_manage_video_chats","label":"管理影片聊天/直播|Manage video chats","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_restrict_members","label":"封禁/限制成員|Restrict members","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_promote_members","label":"新增新管理員|Promote members","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_change_info","label":"修改聊天資訊|Change info","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_invite_users","label":"透過連結邀請|Invite users","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_post_messages","label":"釋出訊息|Post messages","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_edit_messages","label":"編輯他人訊息|Edit messages","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_pin_messages","label":"置頂訊息|Pin messages","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_manage_topics","label":"管理話題|Manage topics","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_manage_tags","label":"管理成員標籤|Manage tags","scope":"chat","cat":"管理員權限|Administrators"},{"key":"admin.can_send_welcome_messages","label":"管理歡迎訊息|Send welcome messages","scope":"chat","cat":"管理員權限|Administrators"},{"key":"send_messages","label":"發送訊息|Send messages","scope":"chat","cat":"內容與互動|Content"},{"key":"send_media","label":"媒體總開關|Send media","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_stickers","label":"貼圖|Send stickers","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_gifs","label":"動圖|Send gifs","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_games","label":"遊戲|Send games","scope":"chat","cat":"內容與互動|Content"},{"key":"send_inline","label":"內嵌應用|Send inline","scope":"chat","cat":"內容與互動|Content"},{"key":"embed_links","label":"連結預覽|Embed links","scope":"chat","cat":"內容與互動|Content"},{"key":"send_polls","label":"投票|Send polls","scope":"chat","cat":"內容與互動|Content"},{"key":"change_info","label":"更改資料|Change info","scope":"chat","cat":"內容與互動|Content"},{"key":"invite_users","label":"邀請成員|Invite users","scope":"chat","cat":"內容與互動|Content"},{"key":"pin_messages","label":"置頂訊息|Pin messages","scope":"chat","cat":"內容與互動|Content"},{"key":"manage_topics","label":"建立話題|Manage topics","scope":"chat","cat":"內容與互動|Content"},{"key":"send_photos","label":"照片|Send photos","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_videos","label":"影片|Send videos","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_roundvideos","label":"圓形影片|Send roundvideos","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_audios","label":"音樂|Send audios","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_voices","label":"語音|Send voices","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_docs","label":"檔案|Send docs","scope":"chat","cat":"傳送媒體|Media"},{"key":"send_plain","label":"文字|Send plain","scope":"chat","cat":"內容與互動|Content"},{"key":"edit_rank","label":"編輯標籤|Edit rank","scope":"chat","cat":"內容與互動|Content"},{"key":"send_reactions","label":"回應|Send reactions","scope":"chat","cat":"內容與互動|Content"}]`);function Bi(e){return e==null||e===`null`?N(`預設|Default`):e===!0||e===`true`?N(`允許|Allow`):e===!1||e===`false`?N(`禁止|Deny`):Number(e)>1e11?Fr(+e):String(e)}function Vi(e){let[t,n]=e.split(` · `),r={space:`移動頻道引用|Channel reference moved`,order:`調整排序|Reordered`,links:`調整邀請連結|Invitations changed`,rules:`調整指令|Commands`,hook:`Webhook`,level:`預設成員等級|Default member level`,postLevel:`發言門檻|Post threshold`,filter:`關鍵字過濾|Filter`,words:`關鍵字|Keywords`,approval:`加入審核|Join approval`,pause:`暫停邀請|Invitations paused`,commands:`應用指令|Commands`,bot:`直接提及|Direct mentions`,protect:`限制轉寄|Restrict forwarding`,slow:`慢速模式|Slow mode`};if(!n||[`links`,`rules`,`words`,`hook`].includes(t))return N(r[t]||e);let[i,a]=t.split(`:`),o={mute:`禁言|Muted`,unmute:`取消禁言|Unmuted`,ban:`封鎖|Banned`,kick:`移除|Removed`,unban:`解除封鎖|Unbanned`,approve:`批准|Approved`,reject:`拒絕|Declined`};return o[n]?Hi(t)+` · `+N(o[n]):N(r[t]||(i===`until`?`例外期限|Duration`:i===`power`?`成員等級|Level`:zi.find(e=>e.key===a)?.label||t))+` · `+n.split(` → `).map(Bi).join(` → `)}var Hi=e=>Mr(e).name;function Ui({a:e,initial:t}){let[n,r]=(0,_.useState)(e),[i,a]=(0,_.useState)({}),[o,s]=(0,_.useState)(!1),[c,l]=(0,_.useState)(t||`default`),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(!1),m=e.kind===`group`,h=m?zi.filter(e=>e.scope!==`chat`):zi.filter(e=>e.scope===`chat`||e.scope===`all`&&![`SEND_MESSAGES`,`ATTACH_FILES`,`SEND_POLLS`,`PIN_MESSAGES`,`SEND_VOICE_MESSAGES`,`ADD_REACTIONS`,`EMBED_LINKS`].includes(e.key)),g=Object.fromEntries(e.roles.map(e=>[e.id,e.name])),v=Object.fromEntries(e.members.filter(e=>e!==O.me).map(e=>[e,Hi(e)])),y={default:`預設成員|Default members`,...g,...v},b=Object.keys(i).length>0,x={...n.policy,...i},ee=e=>N(e===`postLevel`?`發言門檻|Posting threshold`:e.startsWith(`until:`)?`例外期限|Duration`:h.find(t=>e.endsWith(`:`+t.key))?.label||`成員等級|Level`),te=t=>e.defaults?.[t]===!0,S=(t,n,r)=>e.roles.find(e=>e.members.includes(n)&&t[e.id+`:`+r]!=null),ne=(e,t,n)=>e[S(e,t,n)?.id+`:`+n]??e[`default:`+n]??te(n),re=e=>x[c+`:`+e]??ne(x,c,e);function ie(e){let t={...i,...e};for(let[e,r]of Object.entries(t)){if(e===`postLevel`||e===`level`||e.startsWith(`power:`)||e.startsWith(`until:`)){r===n.policy[e]&&delete t[e];continue}let i=e.slice(e.indexOf(`:`)+1);(n.policy[e]??ne(n.policy,e.split(`:`)[0],i))===r&&delete t[e]}a(t)}(0,_.useEffect)(()=>{if(!b)return;let e=e=>z(`尚未儲存|Unsaved changes`,(0,E.jsx)(`p`,{children:N(`保留在此頁繼續編輯，或放棄變更後離開。|Keep editing or discard your changes.`)}),`放棄變更|Discard`,()=>{D.guard=null,Vr(),a({}),typeof e==`function`?e():Xr()},!0);return D.guard=e,()=>{D.guard===e&&(D.guard=null)}},[b]);function ae(){let t=Object.entries(i);z(`檢查變更|Review changes`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[e.name,` · `,t.length,` `,N(`項變更|changes`)]}),t.map(([e,t])=>(0,E.jsx)(L,{l:ee(e),sub:y[e.split(`:`)[0]],end:Bi(n.policy[e])+` → `+Bi(t)},e)),(0,E.jsx)(`div`,{className:`notice`,children:N(`變更可能限制成員發言或管理能力。不會授予其他頻道的閱讀權。|Changes affect this resource only. No access to other channels is granted.`)})]}),`確認儲存|Save changes`,async()=>{p(!0);try{await P(`policy`,{diff:i},e.id,n.version),a({}),r(M(e.id)),Hr(`已儲存|Saved`)}catch(i){if(i.message!==`conflict`)throw i;let o=M(e.id);z(`版本衝突|Version conflict`,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:N(`原值 ／ 目前 ／ 你的修改|Base / Current / Yours`)}),t.map(([e,t])=>(0,E.jsx)(L,{l:ee(e),end:[n.policy[e]??`—`,o.policy[e]??`—`,t].join(` / `)},e)),(0,E.jsx)(L,{n:`refresh-cw`,l:`重新載入並放棄草稿|Reload and discard`,on:()=>{a({}),r(o),Vr()}})]}),`保留草稿並重核|Rebase draft`,()=>r(o))}finally{p(!1)}})}if(!e.admin)return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{l:`成員等級|Member level`,end:String(e.power)}),(0,E.jsx)(L,{n:`user-round`,l:`目前身分|My status`,end:`成員|Member`}),(0,E.jsx)(L,{l:`發送訊息|Post messages`,end:e.canWrite?`允許|Allowed`:`不允許|Denied`}),(0,E.jsx)(`p`,{children:N(`你沒有管理這個資源的權限。|You cannot manage this resource.`)})]});let oe=[...new Set(h.map(e=>e.cat))];return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`subject`,children:[(0,E.jsx)(Br,{l:`設定對象|Subject`,opts:y,v:c,on:l}),(0,E.jsx)(zr,{l:`完整權限模式|Full permissions`,v:o,on:s,sub:`切換顯示方式不會改變設定|Both views share this draft`})]}),(0,E.jsx)(L,{l:`預設成員等級|Default member level`,sub:`0 – 100`,children:(0,E.jsx)(`input`,{"aria-label":`Level`,type:`number`,min:`0`,max:`100`,value:x.level,style:{width:88},onChange:e=>ie({level:+e.target.value})})}),!m&&o&&(0,E.jsx)(L,{l:`發言門檻|Posting threshold`,sub:`0 – 100`,children:(0,E.jsx)(`input`,{"aria-label":`Posting threshold`,type:`number`,min:`0`,max:`100`,value:x.postLevel??0,style:{width:88},onChange:e=>ie({postLevel:+e.target.value})})}),v[c]&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{l:`成員等級|Member level`,sub:x[`power:`+c]==null?`使用預設|Default`:`已指定|Override`,children:(0,E.jsx)(`input`,{"aria-label":`Member level`,type:`number`,min:`0`,max:`100`,value:x[`power:`+c]??x.level,style:{width:88},onChange:e=>ie({[`power:`+c]:+e.target.value})})}),(0,E.jsx)(L,{l:`重設個別權限|Clear individual overrides`,on:()=>{let e={...i};for(let t of Object.keys(x))(t.startsWith(c+`:`)||t===`power:`+c||t===`until:`+c)&&(n.policy[t]==null?delete e[t]:e[t]=null);a(e)}})]}),v[c]&&(0,E.jsx)(Br,{l:`例外期限|Exception duration`,opts:{0:`永久|Permanent`,1:`1 小時|Hour`,24:`1 天|Day`,168:`7 天|Week`},v:Math.max(0,Math.round(((x[`until:`+c]||0)-Date.now())/36e5)),on:e=>ie({[`until:`+c]:+e?Date.now()+36e5*e:0})}),o&&(0,E.jsx)(`input`,{style:{width:`100%`},placeholder:N(`尋找權限|Find permission`),value:u,onChange:e=>d(e.target.value)}),(0,E.jsx)(`h4`,{children:N(m?`組織角色 · 不授予頻道存取權|Group only · no channel access`:`獨立授權 · 僅適用於此處|Independent grants for this resource`)}),oe.map(e=>{let t=h.filter(t=>t.cat===e&&(!o||t.label.toLowerCase().includes(u.toLowerCase())));if(!t.length)return null;let n=t.filter(e=>re(e.key)).length,r=n===t.length;if(!o)return(0,E.jsx)(L,{l:e,sub:t.slice(0,3).map(e=>N(e.label)).join(` · `),on:()=>z(e,(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:N(`這項操作會變更下列權限|The following rights will change`)}),t.map(e=>(0,E.jsx)(L,{l:e.label,end:re(e.key)?`允許|Allowed`:`禁止|Denied`},e.key)),(0,E.jsx)(L,{n:`check`,l:`全部允許|Allow all`,on:()=>i(!0)}),(0,E.jsx)(L,{n:`circle-x`,l:`全部禁止|Deny all`,on:()=>i(!1)})]})),end:N(r?`允許|Allow`:n?`部分|Mixed`:`禁止|Deny`)+` `+n+`/`+t.length},e);function i(e){ie(Object.fromEntries(t.map(t=>[c+`:`+t.key,e]))),Vr()}return(0,E.jsxs)(`section`,{children:[(0,E.jsx)(`h4`,{children:N(e)}),t.map(e=>(0,E.jsx)(zr,{l:e.label,sub:e.key.startsWith(`send_`)&&e.key!==`send_messages`&&!re(`send_messages`)?`發送總權限已關閉|Sending is disabled`:x[c+`:`+e.key]==null?S(x,c,e.key)?.name||`使用預設|Default rule`:`已指定|Explicit rule`,v:re(e.key),on:t=>ie({[c+`:`+e.key]:t})},e.key))]},e)}),b&&(0,E.jsxs)(`footer`,{className:`save`,children:[(0,E.jsx)(`button`,{onClick:()=>a({}),children:N(`還原|Revert`)}),(0,E.jsxs)(`button`,{className:`primary`,disabled:f,onClick:ae,children:[N(`檢查變更|Review changes`),` · `,Object.keys(i).length]})]})]})}function Wi({a:e,k:t,nav:n}){let r=(t,n)=>P(t,n,e.id,e.version),i=e=>r(`policy`,{diff:e}),a=e=>r(`role`,{roles:e}),o=e.policy,s=o.links||[],c=e.members.filter(e=>e!==O.me),[l,u]=(0,_.useState)(`default`),[d,f]=(0,_.useState)(``);(0,_.useEffect)(()=>f(``),[t]);let p=(0,E.jsx)(`input`,{style:{width:`100%`},placeholder:N(`篩選|Filter`),value:d,onChange:e=>f(e.target.value)});function m(t,n=!1){z(`角色設定|Role settings`,(0,E.jsxs)(E.Fragment,{children:[B(`名稱|Name`,`name`,t?.name||``),(0,E.jsx)(`h4`,{children:N(`成員|Members`)}),c.map(e=>(0,E.jsxs)(`label`,{className:`row`,children:[(0,E.jsx)(`input`,{type:`checkbox`,name:`member`,value:e,defaultChecked:!n&&t?.members.includes(e)}),Hi(e)]},e))]}),`儲存|Save`,async(r,i)=>{let s={id:t&&!n?t.id:yr(),name:r.name,members:new FormData(i).getAll(`member`)};if(await a(t&&!n?e.roles.map(e=>e===t?s:e):[...e.roles,s]),n){let n=Object.fromEntries(Object.entries(o).filter(([e])=>e.startsWith(t.id+`:`)).map(([e,n])=>[e.replace(t.id,s.id),n]));Object.keys(n).length&&await P(`policy`,{diff:n},e.id,M(e.id).version)}})}function h(t){let i=(n,i)=>Wr(i,Hi(t)+` · `+e.name,()=>r(`member`,{id:t,action:n}),i,!0);z(Hi(t),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{n:`user-round`,l:`個人資料|Profile`,on:()=>{Vr(),R({stage:`home`}),ei(t)}}),e.admin&&t!==O.me&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{n:`sliders-horizontal`,l:`權限與例外|Permissions`,on:()=>{Vr(),u(t),n(`rights`)}}),[[o[`mute:`+t]>Date.now()?`unmute`:`mute`,o[`mute:`+t]>Date.now()?`解除禁言|Unmute`:`禁言一小時|Mute for 1h`],[`kick`,`移出|Remove`],[`ban`,`封鎖加入|Ban`]].map(([e,t])=>(0,E.jsx)(L,{l:t,danger:!0,on:()=>i(e,t)},e))]})]}))}if(t===`rights`)return(0,E.jsx)(Ui,{a:e,initial:l});if(t===`roles`)return(0,E.jsxs)(E.Fragment,{children:[p,(0,E.jsx)(L,{n:`plus`,l:`新增角色|Create role`,on:()=>m()}),e.roles.map((t,n)=>t.name.includes(d)&&(0,E.jsxs)(L,{l:t.name,sub:t.members.map(Hi).join(`、`)||`沒有成員|No members`,children:[n>0&&!d&&(0,E.jsx)(I,{n:`arrow-up`,l:`上移|Move up`,on:()=>a(ti(e.roles,n)).catch(Ur)}),(0,E.jsx)(I,{n:`pencil`,l:`編輯|Edit`,on:()=>m(t)}),(0,E.jsx)(I,{n:`ellipsis`,l:`更多|More`,on:n=>Gr(n,[[`copy`,`複製|Copy`,()=>m(t,!0)],[`trash-2`,`刪除|Delete`,()=>Wr(`刪除角色|Delete role`,t.name+` · `+t.members.map(Hi).join(`, `),()=>a(e.roles.filter(e=>e!==t)),`刪除|Delete`,!0),!0]])})]},t.id)),(0,E.jsx)(L,{n:`sliders-horizontal`,l:`編輯角色權限|Edit permissions`,on:()=>n(`rights`)})]});if(t===`members`)return(0,E.jsxs)(E.Fragment,{children:[p,e.members.map(t=>Hi(t).toLowerCase().includes(d.toLowerCase())&&(0,E.jsxs)(`button`,{className:`row`,onClick:()=>h(t),children:[(0,E.jsx)(Rr,{a:Mr(t),size:38}),(0,E.jsxs)(`span`,{className:`flex`,children:[Hi(t),(0,E.jsx)(`small`,{children:e.roles.filter(e=>e.members.includes(t)).map(e=>e.name).join(` · `)})]}),o[`mute:`+t]>Date.now()&&N(`禁言|Muted`),(0,E.jsx)(F,{n:`chevron-right`})]},t)),Object.keys(o).filter(e=>e.startsWith(`ban:`)&&o[e]).map(e=>(0,E.jsx)(L,{l:Hi(e.slice(4)),end:`解除封鎖|Unban`,on:()=>r(`member`,{id:e.slice(4),action:`unban`}).catch(Ur)},e))]});if(t===`invite`)return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(zr,{l:`暫停邀請|Pause invitations`,v:o.pause,on:e=>i({pause:e}).catch(Ur)}),(0,E.jsx)(L,{n:`plus`,l:`建立邀請碼|New invite`,disabled:o.pause,on:()=>z(`建立邀請碼|New invite`,(0,E.jsxs)(E.Fragment,{children:[B(`名稱|Name`,`name`),B(`有效天數|Days`,`days`,7,{type:`number`,min:1,max:365}),B(`次數上限|Limit`,`count`,10,{type:`number`,min:1,max:9999}),(0,E.jsxs)(`label`,{className:`row`,children:[(0,E.jsx)(`input`,{name:`approval`,type:`checkbox`}),` `,N(`需要審核|Require approval`)]})]}),`建立|Create`,e=>i({links:[...s,{name:e.name,code:yr().slice(0,8),expiry:Date.now()+e.days*864e5,limit:+e.count,used:0,approval:!!e.approval}]}))}),s.map(e=>(0,E.jsxs)(L,{l:e.name+` · `+e.code,sub:Fr(e.expiry)+` · `+e.used+`/`+e.limit,children:[(0,E.jsx)(I,{n:`copy`,l:`複製|Copy`,on:()=>navigator.clipboard.writeText(e.code).then(()=>Hr(`已複製|Copied`)).catch(Ur)}),(0,E.jsx)(I,{n:`trash-2`,l:`撤銷|Revoke`,on:()=>Wr(`撤銷邀請|Revoke invite`,e.name,()=>i({links:s.filter(t=>t!==e)}))})]},e.code)),(0,E.jsx)(`h4`,{children:N(`加入申請|Join requests`)}),!o.requests?.length&&(0,E.jsx)(`p`,{children:N(`沒有待審核的申請|No pending requests`)}),o.requests?.map(e=>(0,E.jsx)(L,{l:Hi(e),children:[`approve`,`reject`].map((t,n)=>(0,E.jsx)(`button`,{className:`action`,onClick:()=>r(`member`,{action:t,id:e}).catch(Ur),children:N(n?`拒絕|Reject`:`批准|Approve`)},t))},e))]});if(t===`audit`)return(0,E.jsxs)(E.Fragment,{children:[p,!e.audit.length&&(0,E.jsx)(`p`,{children:N(`暫無變更記錄|No changes recorded`)}),e.audit.filter(e=>JSON.stringify(e).includes(d)).map((t,n)=>(0,E.jsx)(L,{l:Mr(t.actor).name+` · `+N({policy:`權限與策略|Policies`,member:`成員|Member`,role:`角色|Role`,rename:`資料|Profile`,icon:`圖示|Icon`,move:`移動引用|Move reference`}[t.type]),sub:Fr(t.time),on:()=>z(`變更內容|Changes`,t.changes.length?t.changes.map((e,t)=>(0,E.jsx)(`p`,{children:Vi(e)},t)):e.name)},n))]});if(t===`spaces`){let t=O.list.filter(t=>t.group===e.id).sort((e,t)=>(o.order||[]).indexOf(e.id)-(o.order||[]).indexOf(t.id));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{n:`plus`,l:`新增頻道|New channel`,on:()=>z(`新增頻道|New channel`,(0,E.jsxs)(E.Fragment,{children:[B(`空間|Space`,`space`),B(`頻道名稱|Channel name`,`name`),(0,E.jsx)(`select`,{name:`layout`,children:[`文字|Text`,`媒體|Media`,`展示|Gallery`,`語音|Voice`].map((e,t)=>(0,E.jsx)(`option`,{value:[`text`,`media`,`show`,`voice`][t],children:N(e)},t))})]}),`建立|Create`,async t=>Jr(await P(`create`,{...t,kind:`channel`},e.id)))}),t.map((e,n)=>(0,E.jsxs)(L,{n:`channel`,l:e.name,sub:e.space,children:[n>0&&(0,E.jsx)(I,{n:`arrow-up`,l:`上移|Move up`,on:()=>i({order:ti(t.map(e=>e.id),n)}).catch(Ur)}),(0,E.jsx)(I,{n:`space`,l:`移動至其他空間|Move to space`,on:()=>z(`移動頻道引用|Move channel reference`,(0,E.jsxs)(E.Fragment,{children:[B(`空間|Space`,`space`,e.space),(0,E.jsx)(`p`,{children:N(`僅變更排列，不調整成員與權限。|This changes organization only. Membership and permissions stay the same.`)})]}),`移動|Move`,t=>r(`move`,{channel:e.id,space:t.space.trim()}))}),(0,E.jsx)(I,{n:`settings`,l:`設定|Settings`,on:()=>$r(e.id)})]},e.id))]})}let g=(e,t)=>(0,E.jsx)(zr,{l:t,v:o[e],on:t=>i({[e]:t}).catch(Ur)});return t===`apps`?(0,E.jsxs)(E.Fragment,{children:[g(`commands`,`成員可使用應用指令|Allow commands`),g(`bot`,`只接收直接提及的指令|Only receive mentions`),(0,E.jsx)(L,{n:`link`,l:`Webhook`,sub:`僅設定目的地，不產生憑證|Destination only. No credentials issued`,end:o.hook,on:()=>z(`Webhook`,B(`顯示名稱|Display name`,`name`,o.hook),`儲存|Save`,e=>i({hook:e.name}))}),(0,E.jsx)(L,{n:`plus`,l:`新增指令規則|Add command rule`,on:()=>z(`指令|Command`,(0,E.jsxs)(E.Fragment,{children:[B(`指令|Command`,`cmd`,`/poll`),(0,E.jsx)(`select`,{name:`role`,children:e.roles.map(e=>(0,E.jsx)(`option`,{children:e.name},e.id))})]}),`儲存|Save`,e=>i({rules:[...o.rules||[],e]}))}),o.rules?.map((e,t)=>(0,E.jsx)(L,{l:e.cmd,end:e.role,on:()=>Wr(`移除規則|Remove rule`,e.cmd,()=>i({rules:o.rules.filter(t=>t!==e)}))},t))]}):(0,E.jsxs)(E.Fragment,{children:[g(`approval`,`加入需審核|Approve new members`),g(`protect`,`限制轉寄與複製|Restrict forwarding and copying`),(0,E.jsx)(Br,{l:`慢速模式|Slow mode`,opts:{0:`關閉|Off`,10:`10 s`,60:`60 s`,300:`300 s`},v:o.slow||0,on:e=>i({slow:+e}).catch(Ur)}),(0,E.jsx)(`h4`,{children:N(`自動審核|Auto moderation`)}),g(`filter`,`攔截指定字詞|Block keywords`),(0,E.jsx)(L,{l:`指定字詞|Keywords`,end:o.words,on:()=>z(`攔截字詞|Blocked terms`,B(`以半形逗號分隔|Comma separated`,`words`,o.words),`儲存|Save`,i)}),(0,E.jsx)(`h4`,{children:N(`歷史與保密|History and privacy`)}),(0,E.jsx)(L,{n:`history`,l:`歷史範圍|History`,end:`自加入起|Since joining`}),(0,E.jsx)(L,{n:`lock-keyhole`,l:`內容模式|Content`,end:e.semi?`伺服器可讀|Server readable`:`限成員|Members only`})]})}var Gi=`ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,Ki={info:[`user-round`,`帳號與個人資料|Account & profile`],contacts:[`contact`,`聯絡人與申請|Contacts`],privacy:[`eye`,`隱私與例外|Privacy`],security:[`lock-keyhole`,`安全與裝置|Security & devices`],chat:[`message-square`,`聊天與輸入|Chats & typing`],record:[`history`,`訊息操作與記錄|Message actions`],notice:[`bell`,`通知|Notifications`],audio:[`mic`,`音訊與視訊|Audio & video`],appearance:[`palette`,`外觀|Appearance`],language:[`languages`,`語言與無障礙|Language & access`],storage:[`download`,`儲存與下載|Storage`],connection:[`plug-zap`,`連線|Connection`],about:[`info`,`關於|About`],members:[`users-round`,`成員|Members`],spaces:[`space`,`空間與頻道|Spaces & channels`],roles:[`contact-round`,`角色|Roles`],rights:[`sliders-horizontal`,`權限與例外|Permissions`],invite:[`link`,`邀請與審核|Invitations`],audit:[`scroll-text`,`操作記錄|Activity log`],shared:[`images`,`共享內容|Shared content`],policy:[`server-cog`,`安全與審核|Moderation`],apps:[`blocks`,`應用與指令|Apps & commands`],exit:[`log-out`,`退出|Leave`]},qi={self:`個人設定|Personal settings`,chat:`私聊設定|Chat settings`,group:`組織設定|Group settings`,room:`房間設定|Room settings`,channel:`頻道設定|Channel settings`};function Ji(e){R({stage:`home`,profile:e.id,mobile:`body`})}function Yi(e){let t=e?.messages.filter(e=>e.url||e.type===`link`)||[];return t.length?t.map(t=>(0,E.jsx)(L,{l:t.text,n:t.type===`photo`?`image`:t.url?`file`:`link`,end:Pr(t.time),on:()=>{Jr(e.id,t.id,!0),t.url&&si(t)}},t.id)):(0,E.jsx)(`p`,{children:N(`尚無共享檔案或連結|No shared files or links`)})}function Xi(){z(`編輯個人資料|Edit profile`,(0,E.jsxs)(E.Fragment,{children:[B(`姓名|Name`,`name`,j.name),B(`簡介|Bio`,`bio`,j.bio,{required:!1}),B(`狀態 Emoji|Status emoji`,`emoji`,j.emoji,{required:!1,maxLength:8})]}),`儲存|Save`,e=>e.name.trim()?P(`profile`,e):(Hr(`請填寫姓名|Name required`),!1))}function Zi(e){let t=`friend:`+e.id,n=k[`block:`+e.id],r=k[t]??(e.id===`yuna`?`stranger`:`yes`);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{l:`私人備註|Private note`,end:k[`note:`+e.id],on:()=>z(`私人備註|Private note`,B(`只有你看得見|Only visible to you`,`note`,k[`note:`+e.id],{required:!1}),`儲存|Save`,t=>Nr({[`note:`+e.id]:t.note}))}),!n&&(0,E.jsx)(L,{n:`contact`,l:r===`yes`?`移除聯絡人|Remove contact`:r===`pending`?`取消申請|Cancel request`:`送出聯絡人申請|Send contact request`,on:()=>Wr(`聯絡人|Contact`,e.name,()=>Nr({[t]:r===`stranger`?`pending`:`stranger`}))}),(0,E.jsx)(L,{n:`bell`,l:`私聊設定|Chat settings`,on:()=>$r(e.id,`notice`)}),(0,E.jsx)(L,{n:`user-round-minus`,danger:!0,l:n?`解除封鎖|Unblock`:`封鎖|Block`,on:()=>Wr(`聯絡人|Contact`,e.name,()=>Nr({[`block:`+e.id]:!n}))}),(0,E.jsx)(L,{n:`circle-alert`,l:`檢舉|Report`,on:()=>z(`檢舉|Report`,B(`原因|Reason`,`reason`),`送出|Submit`,t=>P(`report`,t,e.id).then(()=>Hr(`已記錄於本機|Recorded locally`)))})]})}function Qi(){let[e,t]=(0,_.useState)(!1),n=D.profile===O.me,r=n?j:M(D.profile);if(!r)return(0,E.jsx)(`main`,{className:`body`,children:(0,E.jsx)(`button`,{onClick:Xr,children:N(`返回|Back`)})});let i=O.list.filter(e=>!e.group&&e.kind!==`chat`&&e.members.includes(r.id));return(0,E.jsxs)(`main`,{className:`body`,children:[(0,E.jsxs)(`header`,{children:[(0,E.jsx)(I,{n:`arrow-left`,l:`返回|Back`,on:Xr}),(0,E.jsx)(`h3`,{children:N(n?`我的主頁|My profile`:`個人資料|Profile`)})]}),(0,E.jsxs)(`div`,{className:`page scroll`,children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(Rr,{a:e&&k.ProfilePhoto!==`everyone`?{name:r.name,kind:`chat`}:r,size:86}),(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`h2`,{children:[r.name,` `,r.emoji]}),(!e||k.StatusTimestamp===`everyone`)&&(0,E.jsx)(`small`,{className:`online`,children:Ir(r)}),(!e||k.About===`everyone`)&&(0,E.jsx)(`p`,{children:r.bio})]})]}),n?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(zr,{l:`訪客視角|Visitor view`,v:e,on:t}),!e&&(0,E.jsx)(L,{n:`pencil`,l:`編輯個人資料|Edit profile`,on:Xi})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`line`,children:[(0,E.jsxs)(`button`,{className:`primary`,onClick:()=>Jr(r.id),children:[(0,E.jsx)(F,{n:`message-square`}),N(`訊息|Message`)]}),!k[`block:`+r.id]&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(I,{n:`phone`,l:`語音通話|Call`,on:()=>_i(r)}),(0,E.jsx)(I,{n:`video`,l:`視訊|Video`,on:()=>_i(r,!0)})]})]}),(0,E.jsx)(`h4`,{children:N(`共同空間|Shared spaces`)}),i.length?i.map(e=>(0,E.jsx)(L,{l:e.name,n:e.kind===`room`?`room`:`blocks`,on:()=>Jr(e.id)},e.id)):N(`沒有共同空間|No shared spaces`),(0,E.jsx)(`h4`,{children:N(`共享檔案與連結|Shared files and links`)}),Yi(r),(0,E.jsx)(`h4`,{children:N(`聯絡人|Contact`)}),Zi(r)]})]})]})}function $i({a:e,save:t}){let[n,r]=(0,_.useState)(``),[i,a]=(0,_.useState)(1),[o,s]=(0,_.useState)(0),c=(0,_.useRef)(),l=(0,_.useRef)();return(0,_.useEffect)(()=>()=>{n&&URL.revokeObjectURL(n)},[n]),(0,_.useEffect)(()=>{if(!n)return;let e=new Image;return e.onload=()=>{let t=Math.min(e.width,e.height)/i;c.current?.getContext(`2d`).drawImage(e,(e.width-t)*(o+1)/2,(e.height-t)/2,t,t,0,0,128,128),c.current&&l.current?.getContext(`2d`).drawImage(c.current,0,0,42,42)},e.src=n,()=>{e.onload=null}},[n,i,o]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`div`,{className:`line`,children:[`room`,`images`,`leaf`,`sun`,`headphones`,`moon`,`star`].filter(e=>e!==`leaf`).map(e=>(0,E.jsx)(I,{n:e,l:e,on:()=>t(e)},e))}),(0,E.jsx)(`input`,{type:`file`,accept:`image/jpeg,image/png,image/webp`,onChange:e=>{let t=e.target.files[0];if(!t)return;if(!/^image\/(jpeg|png|webp)$/.test(t.type)||t.size>15e5)return Hr(`請選擇小於 1.5 MB 的圖片|Use an image under 1.5 MB`);let n=new Image,i=URL.createObjectURL(t);n.onload=()=>r(i),n.onerror=()=>Hr(`圖片無法讀取|Invalid image`),n.src=i}}),n&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(`canvas`,{ref:c,width:`128`,height:`128`,style:{borderRadius:`50%`}}),(0,E.jsx)(`canvas`,{ref:l,width:`42`,height:`42`,style:{width:42,height:42,objectFit:`cover`,borderRadius:`50%`}})]}),(0,E.jsxs)(`label`,{className:`field`,children:[N(`縮放|Zoom`),(0,E.jsx)(`input`,{type:`range`,min:`1`,max:`3`,step:`.1`,value:i,onChange:e=>a(+e.target.value)})]}),(0,E.jsxs)(`label`,{className:`field`,children:[N(`水平位置|Position`),(0,E.jsx)(`input`,{type:`range`,min:`-1`,max:`1`,step:`.02`,value:o,onChange:e=>s(+e.target.value)})]}),(0,E.jsx)(`button`,{type:`button`,className:`primary`,onClick:()=>t(c.current.toDataURL()),children:N(`套用|Apply`)})]}),(0,E.jsx)(L,{l:`重設|Reset`,n:`rotate-ccw`,on:()=>t(e.kind===`room`?`room`:``)})]})}function ea({name:e}){return(0,E.jsxs)(`div`,{className:`preview`,style:Lr(e),children:[(0,E.jsxs)(`div`,{children:[(0,E.jsx)(Rr,{a:j,size:24}),(0,E.jsx)(`b`,{children:j.name})]}),(0,E.jsx)(`span`,{children:N(`河邊見！|By the river!`)}),(0,E.jsxs)(`span`,{children:[N(`晚點見|See you`),` `,(0,E.jsx)(`small`,{children:`10:39`})]})]})}function ta(){let[e,t]=(0,_.useState)(null),[n,r]=(0,_.useState)([]);(0,_.useEffect)(()=>(navigator.mediaDevices?.enumerateDevices().then(r).catch(Ur),()=>e?.getTracks().forEach(e=>e.stop())),[e]);async function i(e){try{let n=e?`audioinput`:`videoinput`;t(await navigator.mediaDevices.getUserMedia({[e?`audio`:`video`]:!k[n]||{deviceId:{exact:k[n]}}}))}catch{Hr(`未能取得裝置權限|Device access unavailable`)}}return(0,E.jsxs)(E.Fragment,{children:[[`audioinput`,`videoinput`,`audiooutput`].map((e,t)=>(0,E.jsx)(Br,{l:[`麥克風|Microphone`,`攝影機|Camera`,`喇叭|Speaker`][t],v:k[e]||``,opts:{"":`系統預設|System default`,...Object.fromEntries(n.filter(t=>t.kind===e&&t.deviceId).map(e=>[e.deviceId,e.label]))},on:t=>Nr({[e]:t})},e)),e?(0,E.jsxs)(E.Fragment,{children:[e.getVideoTracks().length?(0,E.jsx)(wi,{stream:e}):(0,E.jsx)(`p`,{children:e.getAudioTracks()[0]?.label}),(0,E.jsx)(`button`,{className:`action`,onClick:()=>t(null),children:N(`停止預覽|Stop preview`)})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{l:`測試麥克風|Check microphone`,n:`mic`,on:()=>i(!0)}),(0,E.jsx)(L,{l:`預覽攝影機|Preview camera`,n:`video`,on:()=>i(!1)})]})]})}var na=[`StatusTimestamp`,`ChatInvite`,`PhoneCall`,`PhoneP2P`,`Forwards`,`ProfilePhoto`,`PhoneNumber`,`AddedByPhone`,`VoiceMessages`,`About`,`Birthday`,`SavedMusic`];function ra({k:e,a:t}){let n=(e,t,n)=>(0,E.jsx)(zr,{l:t,sub:n,v:k[e],on:t=>Nr({[e]:t})}),r=(0,E.jsxs)(L,{l:`文字大小|Text size`,children:[(0,E.jsx)(`input`,{"aria-label":`文字大小`,style:{maxWidth:`46%`},type:`range`,min:`90`,max:`200`,step:`10`,value:k.size||100,onChange:e=>Nr({size:+e.target.value})}),k.size||100,`%`]});return e===`contacts`?(0,E.jsx)(E.Fragment,{children:O.list.filter(e=>e.kind===`chat`).map(e=>(0,E.jsx)(L,{l:e.name,sub:k[`block:`+e.id]?`已封鎖|Blocked`:k[`friend:`+e.id]===`pending`?`待回覆|Pending`:(k[`friend:`+e.id]||(e.id===`yuna`?`stranger`:`yes`))===`yes`?`聯絡人|Contact`:`非聯絡人|Not a contact`,on:()=>Ji(e)},e.id))}):e===`privacy`?(0,E.jsx)(E.Fragment,{children:na.map((e,t)=>{let n=[`最後上線|Last seen`,`群組邀請|Invitations`,`來電|Calls`,`通話直連|Direct connections`,`轉寄來源|Forward attribution`,`個人相片|Profile picture`,`電話號碼|Phone number`,`透過號碼找到我|Find by phone`,`語音訊息|Voice messages`,`個人簡介|Bio`,`生日|Birthday`,`個人音樂|Music`][t];return(0,E.jsxs)(`section`,{className:`audience`,children:[(0,E.jsx)(Br,{l:n,v:k[e]||`contacts`,opts:{everyone:`所有人|Everyone`,contacts:`聯絡人|Contacts`,nobody:`沒有人|Nobody`},on:t=>Nr({[e]:t})}),(0,E.jsxs)(`button`,{className:`accent`,onClick:()=>z(n,O.list.filter(e=>e.kind===`chat`).map(t=>(0,E.jsxs)(`label`,{className:`row`,children:[t.name,(0,E.jsxs)(`select`,{name:t.id,defaultValue:k[`exceptions:`+e]?.[t.id]||``,children:[(0,E.jsx)(`option`,{value:``,children:N(`預設|Default`)}),(0,E.jsx)(`option`,{value:`yes`,children:N(`一律允許|Allow`)}),(0,E.jsx)(`option`,{value:`no`,children:N(`一律禁止|Deny`)})]})]},t.id)),`儲存|Save`,t=>Nr({[`exceptions:`+e]:t})),children:[N(`例外名單|Exceptions`),` ·`,` `,Object.values(k[`exceptions:`+e]||{}).filter(Boolean).length]})]},e)})}):e===`info`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(Rr,{a:j,size:72}),(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`h3`,{children:[j.name,` `,j.emoji]}),(0,E.jsx)(`p`,{children:j.bio})]})]}),(0,E.jsx)(L,{n:`pencil`,l:`編輯資料與狀態|Edit profile and status`,on:Xi}),(0,E.jsx)(L,{n:`image`,l:`變更個人頭像|Profile photo`,on:()=>z(`變更個人頭像|Profile photo`,(0,E.jsx)($i,{a:j,save:e=>P(`profile`,{name:j.name,bio:j.bio,emoji:j.emoji,icon:e||``}).then(Vr).catch(Ur)}))}),(0,E.jsx)(L,{n:`eye`,l:`我的主頁與訪客視角|My profile and visitor view`,on:()=>Ji(j)}),(0,E.jsx)(L,{n:`lock-keyhole`,l:`鎖定工作階段|Lock session`,on:()=>Or.owner.dispatch({type:`session-lock`})}),(0,E.jsx)(L,{danger:!0,n:`log-out`,l:`離開工作區|Exit workspace`,on:()=>Wr(`離開工作區|Exit`,`通話將結束，保留已儲存的本機資料。|Calls end. Local data stays.`,()=>location.reload())})]}):e===`appearance`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h4`,{children:N(`色彩主題|Theme`)}),(0,E.jsx)(`div`,{className:`themes`,children:[`Sound`,`Dusk`,`Contrast`,`System`].map((e,t)=>(0,E.jsxs)(`button`,{"aria-pressed":(k.theme||`Sound`)===e,onClick:()=>Nr({theme:e}),children:[(0,E.jsx)(ea,{name:e}),N([`淺色|Light`,`深色|Dark`,`高對比|Contrast`,`跟隨系統|System`][t])]},e))}),(0,E.jsx)(`h4`,{children:N(`會話密度|Density`)}),(0,E.jsx)(`div`,{className:`segment`,children:[`舒適|Comfortable`,`緊湊|Compact`].map((e,t)=>(0,E.jsx)(`button`,{className:!!k.tight==!!t?`selected`:``,onClick:()=>Nr({tight:!!t}),children:N(e)},e))}),r,(0,E.jsx)(ea,{name:k.theme}),n(`reduce`,`減少動態效果|Reduce motion`),(0,E.jsx)(L,{l:`還原外觀|Reset appearance`,on:()=>Wr(`還原外觀|Reset appearance`,`其他設定不變。|Other preferences are preserved.`,()=>Nr({theme:`Sound`,size:100,tight:!1,reduce:!1}))})]}):e===`language`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Br,{l:`語言|Language`,opts:{"zh-Hant":`繁體中文`,en:`English`},v:k.lang||`zh-Hant`,on:e=>Nr({lang:e})}),r,n(`reduce`,`減少動態效果|Reduce motion`)]}):e===`security`?(0,E.jsx)(Ri,{}):e===`audio`?(0,E.jsx)(ta,{}):e===`record`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Br,{l:`操作記錄|Message events`,v:k.record||`plain`,on:e=>Nr({record:e}),opts:{plain:`精簡|Compact`,icon:`圖示與文字|Icon & text`}}),(0,E.jsxs)(`div`,{className:`bar`,children:[k.record===`icon`&&(0,E.jsx)(F,{n:`undo-2`}),`14:20 `,j.name,` `,N(`撤回了一條訊息|recalled a message`)]}),n(`notifyRemoval`,`刪除時預選同步記錄|Preselect sharing a deletion record`)]}):e===`chat`?(0,E.jsxs)(E.Fragment,{children:[n(`newline`,`Enter 換行|Enter adds a line`,`Ctrl / ⌘ + Enter 送出|Ctrl / ⌘ + Enter to send`),n(`hidePictures`,`收合圖片|Collapse pictures`),(0,E.jsx)(L,{l:`搜尋|Search`,end:`Ctrl / ⌘ + K`}),(0,E.jsx)(L,{l:`訊息選單|Message menu`,end:`Shift + F10`})]}):e===`notice`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Br,{l:`接收通知|Notifications`,v:k[`notice:`+t.id]||`all`,on:e=>Nr({[`notice:`+t.id]:e}),opts:{all:`所有訊息|All messages`,mentions:`只在提及我時|Mentions only`,none:`靜音|Muted`}}),n(`hide:`+t.id,`隱藏預覽|Hide previews`)]}):e===`storage`?(0,E.jsxs)(E.Fragment,{children:[n(`hidePictures`,`只顯示圖片名稱|Only show image names`),(0,E.jsx)(L,{l:`檔案下載|Downloads`,end:`手動確認|Manual`}),(0,E.jsx)(L,{l:`清除本機草稿|Clear local drafts`,danger:!0,on:()=>Wr(`清除草稿|Clear drafts`,`清除這個帳號所有對話的文字草稿。|Remove drafts from all your conversations.`,()=>Nr(Object.fromEntries(Object.keys(k).filter(e=>e.startsWith(`draft:`)).map(e=>[e,``]))))})]}):e===`connection`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(L,{n:`wifi`,l:`目前連線|Connection`,end:O.online?`本機工作階段|Local session`:`離線|Offline`}),(0,E.jsx)(L,{n:`refresh-cw`,l:`重新檢查|Check again`,on:()=>Hr(Or.snapshot().online?`本機可用|Available locally`:`目前離線|Offline`)})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h3`,{children:`EpoCanvas Web`}),(0,E.jsx)(`p`,{children:N(`本機隔離環境 · 無正式發行資格|Isolated local session · Not qualified for release`)}),(0,E.jsx)(L,{n:`info`,l:`圖示授權|Icon licenses`,on:()=>z(`Lucide`,(0,E.jsx)(`p`,{children:Gi}))})]})}function ia(){let e=D.scopeKey===`self`,t=e?j:M(D.scopeKey),n=e?`self`:t?.kind,r=D.section,i=N(qi[n]),a=e=>{let t=()=>R({section:e,mobile:`body`});D.guard?D.guard(t):t()},o=()=>{if(D.guard)return D.guard();R({stage:`home`,mobile:D.prior})};if(!t)return(0,E.jsx)(`button`,{onClick:o,children:N(`返回|Back`)});let s=e?Object.keys(Ki).slice(0,13):n===`chat`?[`info`,`notice`,`shared`]:[`info`,`members`,...t.admin?[`roles`,`rights`,`invite`,...n===`group`?[`spaces`]:[`policy`],`apps`,`audit`]:[`rights`],...n===`group`?[]:[`shared`],`notice`,`exit`];function c(){return r===`notice`||e?(0,E.jsx)(ra,{k:r,a:t}):r===`shared`?Yi(t):r===`exit`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:N(`離開後將無法存取此處的內容。唯一管理員需先移交管理權。|Access will end. Sole owners must transfer authority first.`)}),(0,E.jsx)(`button`,{className:`red`,onClick:()=>Wr(`確認退出|Leave`,t.name,async()=>{await P(`leave`,{},t.id),Jr(O.list[0]?.id)},`退出|Leave`,!0),children:N(`退出|Leave`)})]}):r===`info`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(Rr,{a:t,size:70}),(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`h3`,{children:t.name}),(0,E.jsx)(`p`,{children:t.bio})]})]}),t.kind===`chat`?Zi(t):(0,E.jsxs)(E.Fragment,{children:[t.admin&&(0,E.jsx)(L,{n:`pencil`,l:`修改資料|Edit details`,on:()=>z(i,(0,E.jsxs)(E.Fragment,{children:[B(`名稱|Name`,`name`,t.name),B(`簡介|Description`,`bio`,t.bio,{required:!1})]}),`儲存|Save`,e=>P(`rename`,e,t.id,t.version))}),t.canIcon&&(0,E.jsx)(L,{n:`image`,l:`自訂圖示|Customize icon`,on:()=>z(`自訂圖示|Customize icon`,(0,E.jsx)($i,{a:t,save:e=>P(`icon`,{icon:e},t.id,t.version).then(Vr).catch(Ur)}))}),(0,E.jsx)(L,{n:`users-round`,l:`成員|Members`,end:String(t.members.length),on:()=>a(`members`)}),(0,E.jsx)(L,{n:`sliders-horizontal`,l:`目前權限|My permissions`,end:t.admin?`管理員|Administrator`:`成員|Member`,on:()=>a(`rights`)}),t.kind===`group`?(0,E.jsx)(`p`,{children:N(`組織角色不授予頻道閱讀權。|Group roles do not grant channel access.`)}):(0,E.jsx)(L,{n:`lock-keyhole`,l:`內容模式|Content mode`,end:t.semi?`伺服器可讀|Server readable`:`限成員|Members`})]})]}):(0,E.jsx)(Wi,{k:r,nav:a,a:t})}return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`aside`,{className:`settings`,children:[(0,E.jsxs)(`header`,{children:[(0,E.jsx)(I,{n:`arrow-left`,l:`返回|Back`,on:o}),(0,E.jsx)(`h3`,{children:i})]}),(0,E.jsxs)(`div`,{className:`line idbox`,children:[(0,E.jsx)(Rr,{a:t}),(0,E.jsxs)(`div`,{className:`cut`,children:[(0,E.jsx)(`b`,{children:t.name}),(0,E.jsx)(`small`,{children:t.group?M(t.group)?.name:e?`Web`:i})]})]}),(0,E.jsx)(`div`,{className:`scroll flex`,children:s.map(t=>(0,E.jsxs)(`button`,{className:`row `+(t===r?`selected`:``)+(t===`exit`?` danger`:``),onClick:()=>a(t),children:[(0,E.jsx)(F,{n:Ki[t][0],z:18}),N(t===`info`&&!e?`基本資料|Details`:Ki[t][1])]},t))}),(0,E.jsx)(Si,{settings:!0})]}),(0,E.jsxs)(`main`,{className:`preferences`,children:[(0,E.jsxs)(`header`,{children:[(0,E.jsx)(I,{c:`mobile`,n:`arrow-left`,l:`返回|Back`,on:()=>D.guard?D.guard(()=>R({mobile:`nav`})):R({mobile:`nav`})}),(0,E.jsxs)(`span`,{className:`flex`,children:[t.group?M(t.group)?.name+` / `:``,t.name,` · `,i]}),D.call&&(0,E.jsx)(`button`,{className:`mobile`,onClick:()=>{o()},children:N(`通話|Call`)}),(0,E.jsx)(I,{n:`x`,l:`關閉設定|Close settings`,on:o})]}),(0,E.jsx)(`section`,{className:`scroll flex`,children:(0,E.jsxs)(`div`,{className:`page`,children:[(0,E.jsx)(`h2`,{children:N(!e&&r===`info`?`基本資料|Details`:Ki[r][1])}),c()]})},r)]})]})}var aa=`modulepreload`,oa=function(e,t){return new URL(e,t).href},sa={},ca=function(e){return e.pathname.endsWith(`.css`)},la=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ua=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=oa(t,n);let r=s(t),i=ca(r);return la(sa,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:aa,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},da=(0,v.createRoot)(document.getElementById(`root`));function fa(){let e=A,t=e.kind===`group`,n=e.layout===`voice`,r=D.call?.id===e.id,i=r&&!D.call.group,a=O.list.filter(t=>t.group===e.id);return(0,E.jsxs)(`main`,{className:`body`,onDragOver:e=>e.preventDefault(),onDrop:n=>{n.preventDefault(),!t&&e.canWrite&&n.dataTransfer.files.length&&R({drop:{r:e.id,files:[...n.dataTransfer.files]}})},children:[(0,E.jsxs)(`header`,{children:[(0,E.jsx)(I,{c:D.history.length?``:`mobile`,n:`arrow-left`,l:`返回|Back`,on:Xr}),(0,E.jsxs)(`button`,{className:`line flex`,onClick:()=>e.kind===`chat`?ei(e.id):$r(e.id,`info`),children:[t?(0,E.jsx)(F,{n:`blocks`}):e.group&&!e.icon?(0,E.jsx)(F,{n:n?`headset`:`channel`}):(0,E.jsx)(Rr,{a:e,size:42}),(0,E.jsxs)(`span`,{className:`cut`,children:[(0,E.jsxs)(`b`,{children:[e.name,` `,e.emoji]}),(0,E.jsx)(`small`,{className:e.status===`online`?`online`:``,children:e.group?M(e.group)?.name:e.kind===`chat`?e.status===`online`?N(`線上|Online`):e.status&&N(`最近上線 |Last seen `)+e.status:N(`成員 |Members · `)+e.members.length})]})]}),e.kind===`chat`&&!r&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(I,{n:`phone`,l:`語音通話|Call`,on:()=>_i(e)}),(0,E.jsx)(I,{n:`video`,l:`視訊通話|Video`,on:()=>_i(e,!0)})]}),e.kind!==`chat`&&(0,E.jsx)(I,{n:`users-round`,l:`成員|Members`,on:()=>$r(e.id,`members`)}),(0,E.jsx)(I,{n:`search`,l:`搜尋對話|Search chat`,on:()=>Qr(!0)}),(0,E.jsx)(I,{n:`ellipsis`,l:`更多|More`,on:n=>Gr(n,[[`settings`,`設定|Settings`,()=>$r(e.id)],!t&&[`images`,`共享內容|Shared content`,()=>$r(e.id,`shared`)],[`bell`,`通知|Notifications`,()=>$r(e.id,`notice`)],e.kind===`room`&&!r&&[`phone`,`開始通話|Start call`,()=>_i(e)]])})]}),D.call&&!r&&(0,E.jsxs)(`button`,{className:`bar mobile`,onClick:vi,children:[N(`返回通話|Resume`),` · `,M(D.call.id)?.name]}),D.dial&&(0,E.jsx)(`div`,{className:`bar`,children:`…`}),!O.online&&(0,E.jsx)(`div`,{className:`notice`,children:N(`離線中，傳送功能暫停|Offline. Sending paused.`)}),e.semi&&(0,E.jsxs)(`button`,{className:`notice`,onClick:fi,children:[`🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由） ·`,` `,N(`伺服器端可讀取轉換後的新訊息|The server can read new messages after the transition`)]}),i&&(0,E.jsx)(Ci,{}),t?(0,E.jsxs)(`section`,{className:`page scroll`,children:[(0,E.jsxs)(`div`,{className:`identity`,children:[(0,E.jsx)(Rr,{a:e,size:76}),(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`h2`,{children:e.name}),(0,E.jsx)(`p`,{children:e.bio})]})]}),(0,E.jsx)(`h4`,{children:N(`繼續閱讀|Continue reading`)}),a.map(e=>(0,E.jsx)(L,{n:e.layout===`voice`?`headset`:`channel`,l:e.name,end:e.space,on:()=>Jr(e.id)},e.id)),(0,E.jsx)(`h4`,{children:N(`組織管理|Organization`)}),[`members`,`spaces`,`info`].map((t,n)=>(0,E.jsx)(L,{l:[`成員與角色|Members and roles`,`空間與引用|Spaces`,`組織設定|Group settings`][n],n:[`users-round`,`space`,`settings`][n],on:()=>$r(e.id,t)},t))]}):r&&(!i||D.call.video||D.call.screen||D.call.cam)?(0,E.jsx)(Ei,{}):(0,E.jsxs)(E.Fragment,{children:[n&&(0,E.jsxs)(`div`,{className:`bar`,children:[(0,E.jsx)(`button`,{className:`primary`,onClick:()=>_i(e),children:N(`加入語音|Join audio`)}),(0,E.jsx)(`button`,{className:`soft`,onClick:()=>_i(e,!0),children:N(`加入視訊|Join video`)})]}),[`media`,`show`].includes(e.layout)?(0,E.jsxs)(`div`,{className:`scroll page flex `+e.layout,children:[(0,E.jsxs)(`div`,{className:`albumTitle`,children:[(0,E.jsx)(`h2`,{children:e.layout===`show`?N(`作品集|Showcase`):N(`相片與影片|Photos & videos`)}),(0,E.jsx)(`small`,{children:e.space})]}),e.messages.filter(e=>e.url||e.text).map(t=>(0,E.jsxs)(`button`,{id:t.id,onClick:()=>t.url?si(t):z(e.name,(0,E.jsx)(`p`,{children:t.text})),children:[t.type===`movie`?(0,E.jsx)(`video`,{src:t.url,width:`100%`,muted:!0,playsInline:!0}):[`photo`,`gif`].includes(t.type)?(0,E.jsx)(`img`,{src:t.url}):(0,E.jsx)(F,{n:t.url?`file`:`message-square`}),(0,E.jsx)(`b`,{children:t.text}),(0,E.jsxs)(`small`,{children:[Mr(t.sender).name,` ·`,` `,new Date(t.time).toLocaleDateString(k.lang||`zh-Hant`)]})]},t.id))]}):(0,E.jsx)(di,{}),(0,E.jsx)(hi,{})]})]})}function pa({c:e}){let[,t]=(0,_.useReducer)(e=>e+1,0);Ar(e,t);let n=e.owner.getSnapshot();(0,_.useEffect)(()=>{let n=e.subscribe(()=>{let n=A,r=O;jr();let i=r.list.some(e=>!M(e.id)||e.admin&&!M(e.id)?.admin);if(D.viewing&&!O.list.some(e=>e.messages.some(e=>e.id===D.viewing&&e.url))&&(D.modal=null,D.viewing=null),D.call&&(!M(D.call.id)?.canWrite||e.owner.getSnapshot().session.status!==`unlocked`)&&gi(),r.me!==O.me||r.device!==O.device||e.owner.getSnapshot().session.status!==`unlocked`&&(D.stage===`settings`||D.modal||D.out.length)||i||n&&(!A||n.admin&&!A.admin||n.canWrite&&!A.canWrite&&!k[`block:`+A.id]||e.owner.getSnapshot().faults.locked)){for(let e of D.out)e.ctrl?.abort();Object.assign(D,{stage:`home`,search:!1,profile:null,guard:null,modal:null,menu:null,history:[],out:[],edited:``,anchor:null,viewing:null,query:``,source:``,edit:null,reply:null,drop:null,current:A?.id||O.list[0]?.id,mobile:A?`body`:`list`}),Hr(`權限已變更，已關閉原操作|Access changed. Action cancelled.`)}t()}),r=e=>{e.key===`Escape`&&!D.modal&&(D.menu||D.profile||D.stage===`settings`||D.search||D.history.length)&&Xr(),(e.ctrlKey||e.metaKey)&&e.key===`k`&&D.stage===`home`&&!D.modal&&(e.preventDefault(),Qr())},i=matchMedia(`(prefers-color-scheme:dark)`);return i.addEventListener(`change`,t),window.addEventListener(`keydown`,r),()=>{n(),window.removeEventListener(`keydown`,r),i.removeEventListener(`change`,t)}},[]),(0,_.useEffect)(()=>{O.incoming&&M(O.incoming)&&z(`來電|Incoming call`,(0,E.jsx)(`h3`,{children:M(O.incoming).name}),`接聽|Accept`,()=>_i(M(O.incoming)),!1,()=>{P(`call`,{action:`reject`},O.incoming),Vr()})},[O.incoming]);let r=Lr(k.theme);Object.assign(document.body.style,{fontSize:(k.size||100)*.15+`px`});for(let e in r)document.body.style.setProperty(e,r[e]);return document.body.dataset.dark=String(r[`--paper`]!==`#FFFFFF`),document.documentElement.lang=k.lang||`zh-Hant`,n.session.status===`bootstrap`?(0,E.jsxs)(`main`,{className:`page scroll`,style:{height:`100dvh`},children:[(0,E.jsx)(`small`,{children:`DEMO / TEST ONLY`}),(0,E.jsx)(Ri,{pairing:!0}),D.modal&&(0,E.jsx)(qr,{m:D.modal})]}):n.session.status===`locked`||n.session.status===`logged-out`?(0,E.jsxs)(`div`,{className:`welcome`,children:[(0,E.jsx)(`h2`,{children:N(`已鎖定|Locked`)}),(0,E.jsx)(`button`,{className:`primary`,onClick:()=>e.owner.dispatch({type:`session-unlock`}),children:N(`解鎖本機體驗|Unlock local session`)})]}):(0,E.jsxs)(`div`,{className:`app`,"data-mobile":D.mobile,"data-reduce":!!k.reduce,"data-tight":!!k.tight,children:[D.stage===`settings`?(0,E.jsx)(ia,{},D.scopeKey):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ii,{}),D.profile?(0,E.jsx)(Qi,{}):A?(0,E.jsx)(fa,{},A.id+String(D.anchor)):null]}),(0,E.jsxs)(`small`,{className:`boundary`,children:[`DEMO / TEST ONLY · `,N(`合成資料|Synthetic`)]}),D.menu&&(0,E.jsx)(Kr,{m:D.menu}),D.modal&&(0,E.jsx)(qr,{m:D.modal}),D.toast&&!D.modal&&(0,E.jsx)(`div`,{className:`toast`,role:`status`,children:D.toast})]})}async function ma(){{let{isolated:e,reset:t}=await ua(async()=>{let{isolated:e,reset:t}=await import(`./isolated-exNAA9yG.js`);return{isolated:e,reset:t}},[],import.meta.url);da.render((0,E.jsxs)(`div`,{className:`welcome`,children:[(0,E.jsx)(`h2`,{children:`EpoCanvas Web`}),(0,E.jsx)(`p`,{children:`僅供演示／測試 · TEST ONLY`}),(0,E.jsx)(`p`,{children:`合成資料儲存在這台裝置。請勿輸入真實憑證、金鑰或私人內容。只選用公開測試檔。通話、權限與收發由本機演練，不連接其他人。定位與媒體預覽需瀏覽器授權。`}),(0,E.jsxs)(`form`,{onSubmit:t=>{t.preventDefault();let n=new FormData(t.currentTarget);da.render((0,E.jsx)(pa,{c:e(n.get(`actor`),n.get(`scenario`))}))},children:[(0,E.jsxs)(`label`,{className:`field`,children:[`帳號`,(0,E.jsxs)(`select`,{name:`actor`,children:[(0,E.jsx)(`option`,{value:`alex`,children:`Alex Lin`}),(0,E.jsx)(`option`,{value:`maya`,children:`Maya Chen`}),(0,E.jsx)(`option`,{value:`grace`,children:`Grace Yu · 組織管理`})]})]}),(0,E.jsxs)(`label`,{className:`field`,children:[`情境`,(0,E.jsx)(`select`,{name:`scenario`,children:Object.entries({normal:`一般`,slow:`慢速回應`,reject:`拒絕一次`,failure:`失敗一次`,conflict:`版本衝突`,uncertain:`送出結果未知`,offline:`離線`,weak:`網路波動`,poor:`網路不佳`,incoming:`來電`,lose:`編輯時失權`}).map(([e,t])=>(0,E.jsx)(`option`,{value:e,children:t},e))})]}),(0,E.jsx)(`button`,{className:`primary`,children:`進入工作區`}),` `,(0,E.jsx)(`button`,{className:`action`,type:`button`,onClick:()=>{confirm(`清除所有本機演練資料？`)&&t()},children:`重設資料`})]})]}))}}ma();export{xr as n,yr as r,br as t};