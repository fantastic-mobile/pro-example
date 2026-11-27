
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,Ot as n,_t as r,b as i,m as a,yt as o}from"./src-BhpFEWYq.js";import{A as s,Et as c,F as l,Q as u,R as d,_ as f,_t as p,d as m,et as h,f as g,h as _,i as v,p as y,qt as b,rt as x,v as S,y as C}from"./runtime-core.esm-bundler-DBOCWPoU.js";var w=C({name:`BuiltInCountTo`,__name:`index`,props:{startVal:{},endVal:{},autoplay:{type:Boolean,default:!0},duration:{default:2e3},transition:{default:`linear`},delay:{default:0},decimals:{default:0},separator:{default:`,`},prefix:{},suffix:{}},emits:[`onStarted`,`onFinished`],setup(e,{expose:t,emit:r}){let i=e,a=r,u=p(!1),f=p(i.startVal),g=n(f,{duration:i.duration,transition:o[i.transition],delay:i.delay,disabled:u,onStarted:()=>a(`onStarted`),onFinished:()=>a(`onFinished`)}),v=m(()=>{let e=c(g.value);if(e=Number(e).toFixed(i.decimals),i.separator){let[t,n]=e.toString().split(`.`);e=t.replace(/\B(?=(\d{3})+(?!\d))/g,i.separator)+(n?`.${n}`:``)}return i.prefix&&(e=i.prefix+e),i.suffix&&(e+=i.suffix),e});function y(){f.value=i.endVal}function x(){u.value=!0,f.value=i.startVal,s(()=>{u.value=!1})}return h([()=>i.startVal,()=>i.endVal],()=>{y()}),l(()=>{i.autoplay&&y()}),t({start:y,reset:x}),(e,t)=>(d(),_(`span`,null,b(v.value),1))}}),T={};function E(e,t){let n=w;return d(),y(n,{"start-val":0,"end-val":1e5})}var D=r(T,[[`render`,E]]),O=`<template>
  <FmCountTo :start-val="0" :end-val="100000" />
</template>
`,k={};function A(e,t){let n=w;return d(),y(n,{"start-val":0,"end-val":1e5,duration:1e4})}var j=r(k,[[`render`,A]]),M=`<template>
  <FmCountTo :start-val="0" :end-val="100000" :duration="10000" />
</template>
`,N={};function P(e,t){let n=w;return d(),y(n,{"start-val":0,"end-val":1e5,decimals:2})}var F=r(N,[[`render`,P]]),I=`<template>
  <FmCountTo :start-val="0" :end-val="100000" :decimals="2" />
</template>
`,L={};function R(e,t){let n=w;return d(),y(n,{"start-val":0,"end-val":1e5,prefix:`￥`,suffix:`元`})}var z=r(L,[[`render`,R]]),B=`<template>
  <FmCountTo :start-val="0" :end-val="100000" prefix="￥" suffix="元" />
</template>
`,V={class:`flex flex-row gap-2`},H=C({__name:`_demo5`,setup(e){let n=u(`countToRef`),r=p(0),a=p(1e5);function o(){i(`开始`)}function s(){i(`结束`)}return(e,i)=>{let l=w,u=t;return d(),_(v,null,[S(l,{ref_key:`countToRef`,ref:n,"start-val":c(r),"end-val":c(a),autoplay:!1,onOnStarted:o,onOnFinished:s},null,8,[`start-val`,`end-val`]),g(`div`,V,[S(u,{onClick:c(n)?.start},{default:x(()=>[...i[1]||(i[1]=[f(` 开始 `,-1)])]),_:1},8,[`onClick`]),S(u,{onClick:c(n)?.reset},{default:x(()=>[...i[2]||(i[2]=[f(` 重置 `,-1)])]),_:1},8,[`onClick`]),S(u,{onClick:i[0]||(i[0]=e=>a.value+=1e4)},{default:x(()=>[...i[3]||(i[3]=[f(` 增加10000 `,-1)])]),_:1})])],64)}}}),U=`<script setup lang="ts">
import { toast } from 'vue-sonner'

const countToRef = useTemplateRef('countToRef')

const startVal = ref(0)
const endVal = ref(100000)

function onStarted() {
  toast('开始')
}

function onFinished() {
  toast('结束')
}
<\/script>

<template>
  <FmCountTo ref="countToRef" :start-val="startVal" :end-val="endVal" :autoplay="false" @on-started="onStarted" @on-finished="onFinished" />
  <div class="flex flex-row gap-2">
    <FmButton @click="countToRef?.start">
      开始
    </FmButton>
    <FmButton @click="countToRef?.reset">
      重置
    </FmButton>
    <FmButton @click="endVal += 10000">
      增加10000
    </FmButton>
  </div>
</template>
`,W=C({__name:`index`,setup(t){return(t,n)=>{let r=a,i=e;return d(),y(i,{navbar:``,"navbar-start-side":`back`},{default:x(()=>[g(`div`,null,[S(r,{code:c(O)},{default:x(()=>[S(D)]),_:1},8,[`code`]),S(r,{title:`持续10秒`,code:c(M)},{default:x(()=>[S(j)]),_:1},8,[`code`]),S(r,{title:`保留2位小数`,code:c(I)},{default:x(()=>[S(F)]),_:1},8,[`code`]),S(r,{title:`带前缀和后缀`,code:c(B)},{default:x(()=>[S(z)]),_:1},8,[`code`]),S(r,{title:`手动控制`,code:c(U)},{default:x(()=>[S(H)]),_:1},8,[`code`])])]),_:1})}}});export{W as default};