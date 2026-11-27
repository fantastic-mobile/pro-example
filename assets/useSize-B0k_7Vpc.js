
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{F as e,I as t,_t as n,d as r}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{rt as i}from"./src-BhpFEWYq.js";function a(a){let o=n(),s=r(()=>o.value?.width??0),c=r(()=>o.value?.height??0),l;return e(()=>{let e=i(a);e?(o.value={width:e.offsetWidth,height:e.offsetHeight},l=new ResizeObserver(t=>{if(!Array.isArray(t)||!t.length)return;let n=t[0],r,i;if(`borderBoxSize`in n){let e=n.borderBoxSize,t=Array.isArray(e)?e[0]:e;r=t.inlineSize,i=t.blockSize}else r=e.offsetWidth,i=e.offsetHeight;o.value={width:r,height:i}}),l.observe(e,{box:`border-box`})):o.value=void 0}),t(()=>{l?.disconnect(),l=void 0}),{width:s,height:c}}export{a as t};