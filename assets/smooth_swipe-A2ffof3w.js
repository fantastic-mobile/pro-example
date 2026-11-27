
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{Ft as t,It as n,M as r,N as i,St as a,m as o}from"./src-BhpFEWYq.js";import{A as s,Et as c,F as l,G as u,H as d,I as f,Q as p,R as m,V as h,Z as g,_,_t as v,d as y,et as b,f as x,h as S,i as C,k as w,m as T,p as E,qt as D,rt as O,tt as k,v as A,y as j}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{N as M,n as N,r as P,t as F}from"./motion-TUxcjj8G.js";var I=0;function L(e){let t=new Set;return{add:e=>{t.add(e)},remove:e=>{t.delete(e)},find(n){let r=[];for(let i of t){let t=e(i);t&&(t===n||n.contains(t))&&r.push(i)}return r},clear:()=>{t.clear()}}}function R(e){let t=L(e=>e.element),n=L(e=>e.element()),r=new WeakSet,i=new Map,a=!1,o=!1;function s(t){if(e.props.mode!==`popLayout`)return;let n=t.el,r=n.offsetParent,i=r instanceof HTMLElement&&r.offsetWidth||0,a={height:n.offsetHeight||0,width:n.offsetWidth||0,top:n.offsetTop,left:n.offsetLeft,right:0};a.right=i-a.width-a.left;let o=e.props.anchorX===`left`?`left: ${a.left}px`:`right: ${a.right}px`,s=`pop-${I++}`;n.dataset.motionPopId=s;let c=n.ownerDocument,l=c.createElement(`style`),u=e.getNonce();u&&(l.nonce=u),t.popStyle=l,c.head.appendChild(l),l.sheet&&l.sheet.insertRule(`
    [data-motion-pop-id="${s}"] {
      position: absolute !important;
      width: ${a.width}px !important;
      height: ${a.height}px !important;
      top: ${a.top}px !important;
      ${o} !important;
      }
      `)}function c(e){let t=e.popStyle;t&&(e.popStyle=void 0,M.render(()=>{t.parentNode?.removeChild(t)}))}function l(e,r){let c=i.get(e);c?c.done=r:(i.size===0&&(a=!0,o=!1),c={el:e,states:new Set,handlers:new Set,done:r,pending:0,active:!0},i.set(e,c),s(c));for(let n of t.find(e))c.states.has(n)||(c.states.add(n),c.pending++,(n.getFeature(`exit`)?.exit()??Promise.resolve()).then(()=>u(c)));for(let t of n.find(e))c.handlers.has(t)||(c.handlers.add(t),c.pending++,Promise.resolve(t.onExit()).then(()=>u(c)));c.pending===0&&queueMicrotask(()=>d(c))}function u(e){e.active&&(e.pending--,d(e))}function d(e){e.active&&e.pending===0&&f(e)}function f(e){e.active=!1,i.get(e.el)===e&&i.delete(e.el),o=!0,c(e),e.states.forEach(e=>{e.getSnapshot(!1)}),e.done(),e.el.isConnected||e.states.forEach(e=>{e.unmount()}),_()}function p(e){let t=i.get(e);t&&m(t,!0)}function m(e,t){e.active&&(e.active=!1,i.get(e.el)===e&&i.delete(e.el),c(e),t&&e.handlers.forEach(e=>e.onEnter?.()),_())}function h(e,n){r.add(e),p(e),t.find(e).forEach(e=>{e.getFeature(`exit`)?.reenter()}),n()}function g(e,t){l(e,t)}function _(){if(!a||i.size>0)return;let t=o;a=!1,o=!1,t&&e.onAllComplete()}function v(){a=!1,o=!1;for(let e of Array.from(i.values()))m(e,!1),e.states.forEach(e=>{e.unmount()});i.clear(),t.clear(),n.clear()}return{register:t.add,unregister:t.remove,registerHandler:n.add,unregisterHandler:n.remove,isChild:e=>r.has(e),enter:h,exit:g,dispose:v}}function z(e){let t=P(),n=R({props:e,getNonce:()=>t.value.nonce,onAllComplete:()=>e.onExitComplete?.()}),r=!1,i={get initial(){return r?void 0:e.initial},get custom(){return e.custom},register:n.register,unregister:n.unregister,registerHandler:n.registerHandler,unregisterHandler:n.unregisterHandler,isChild:n.isChild};return N(i),l(()=>{r=!0}),f(()=>{n.dispose()}),{enter:n.enter,exit:n.exit}}var B=j({name:`AnimatePresence`,inheritAttrs:!0,__name:`AnimatePresence`,props:{mode:{default:`sync`},initial:{type:Boolean,default:!0},as:{},custom:{},onExitComplete:{},anchorX:{default:`left`}},setup(e){let r=e,{enter:i,exit:a}=z(r),o=y(()=>r.mode===`wait`?{mode:r.mode===`wait`?`out-in`:void 0}:{tag:r.as});return(r,s)=>(m(),E(u(e.mode===`wait`?t:n),w(o.value,{appear:``,css:!1,onLeave:c(a),onEnter:c(i)}),{default:O(()=>[d(r.$slots,`default`)]),_:3},16,[`onLeave`,`onEnter`]))}}),V=j({name:`BuiltInSmoothSwipe`,__name:`index`,props:{activeIndex:{}},setup(e){let t=e,n=g(),r=v(),i=v([]);l(()=>{k(()=>{i.value=n.default?n.default():[]})});let o=p(`contentRef`),d=v(`right`);b(()=>t.activeIndex,(e,t)=>{d.value=e>(t??-1)?`right`:`left`,s(()=>{r.value=e})},{immediate:!0});let{height:f}=a(o);return(e,t)=>(m(),E(c(F),{as:`div`,class:`w-full`,style:{position:`relative`,overflow:`hidden`},animate:{height:`${c(f)+1}px`},transition:{type:`spring`,stiffness:200,damping:25,duration:.3}},{default:O(()=>[A(c(B),{initial:!1,mode:`sync`},{default:O(()=>[(m(),E(c(F),{key:r.value,as:`div`,initial:{x:d.value===`left`?`-100%`:`100%`,opacity:0},animate:{x:`0%`,opacity:1},exit:{x:d.value===`left`?`50%`:`-50%`,opacity:0},transition:{type:`tween`,stiffness:300,damping:30,duration:.3},style:{position:`absolute`,left:0,right:0,top:0}},{default:O(()=>[x(`div`,{ref_key:`contentRef`,ref:o},[(m(!0),S(C,null,h(i.value,(e,t)=>(m(),S(C,{key:t},[t===r.value?(m(),E(u(e),{key:0})):T(``,!0)],64))),128))],512)]),_:1},8,[`initial`,`exit`]))]),_:1})]),_:1},8,[`animate`]))}}),H=j({__name:`_demo1`,setup(e){let t=v(0);return(e,n)=>{let a=r,o=i,s=V;return m(),S(C,null,[A(o,null,{default:O(()=>[(m(),S(C,null,h(4,e=>A(a,{key:e,variant:c(t)===e-1?`default`:`outline`,onClick:n=>t.value=e-1},{default:O(()=>[_(D(e),1)]),_:2},1032,[`variant`,`onClick`])),64))]),_:1}),A(s,{"active-index":c(t)},{default:O(()=>[...n[0]||(n[0]=[x(`div`,{class:`text-20 flex-center h-50`},` 1 `,-1),x(`div`,{class:`text-20 flex-center h-75`},` 2 `,-1),x(`div`,{class:`text-20 flex-center h-100`},` 3 `,-1),x(`div`,{class:`text-20 flex-center h-25`},` 4 `,-1)])]),_:1},8,[`active-index`])],64)}}}),U=`<script setup lang="ts">
const activeIndex = ref<number>(0)
<\/script>

<template>
  <FmButtonGroup>
    <FmButton v-for="index in 4" :key="index" :variant="activeIndex === index - 1 ? 'default' : 'outline'" @click="activeIndex = index - 1">
      {{ index }}
    </FmButton>
  </FmButtonGroup>
  <FmSmoothSwipe :active-index>
    <div class="text-20 flex-center h-50">
      1
    </div>
    <div class="text-20 flex-center h-75">
      2
    </div>
    <div class="text-20 flex-center h-100">
      3
    </div>
    <div class="text-20 flex-center h-25">
      4
    </div>
  </FmSmoothSwipe>
</template>
`,W=j({__name:`index`,setup(t){return(t,n)=>{let r=o,i=e;return m(),E(i,{navbar:``,"navbar-start-side":`back`},{default:O(()=>[A(r,{code:c(U)},{default:O(()=>[A(H)]),_:1},8,[`code`])]),_:1})}}});export{W as default};