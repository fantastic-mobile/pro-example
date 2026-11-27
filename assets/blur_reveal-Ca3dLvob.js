
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,m as n}from"./src-BhpFEWYq.js";import{A as r,Et as i,F as a,G as o,R as s,Ut as c,V as l,Z as u,_ as d,_t as f,f as p,h as m,i as h,m as g,p as _,rt as v,tt as y,v as b,y as x}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as S}from"./motion-TUxcjj8G.js";var C=x({name:`BuiltInBlurReveal`,__name:`index`,props:{duration:{default:1},delay:{default:1},blur:{default:`20px`},yOffset:{default:20},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let t=e,n=u(),r=f([]);a(()=>{y(()=>{r.value=n.default?n.default():[]})});function d(){return{opacity:0,filter:`blur(${t.blur})`,y:t.yOffset}}function p(){return{opacity:1,filter:`blur(0px)`,y:0}}return(e,n)=>(s(),m(`div`,{class:c(t.class)},[(s(!0),m(h,null,l(r.value,(e,n)=>(s(),_(i(S),{key:n,as:`div`,initial:d(),"while-in-view":p(),transition:{duration:t.duration,ease:`easeInOut`,delay:t.delay*Number(n)}},{default:v(()=>[(s(),_(o(e)))]),_:2},1032,[`initial`,`while-in-view`,`transition`]))),128))],2))}}),w=x({__name:`_demo1`,setup(e){let n=f(!0);function a(){n.value=!1,r(()=>{n.value=!0})}return(e,r)=>{let o=C,c=t;return s(),m(h,null,[i(n)?(s(),_(o,{key:0,class:`p-4`},{default:v(()=>[...r[0]||(r[0]=[p(`h2`,{class:`text-6xl tracking-tighter font-bold`},` 你好呀 👋 `,-1),p(`div`,{class:`text-2xl tracking-tighter mt-4 text-pretty`},` 最近怎么样？ `,-1)])]),_:1})):g(``,!0),b(c,{onClick:a},{default:v(()=>[...r[1]||(r[1]=[d(` 重新执行 `,-1)])]),_:1})],64)}}}),T=`<script setup lang="ts">
const show = ref(true)

function handleReset() {
  show.value = false
  nextTick(() => {
    show.value = true
  })
}
<\/script>

<template>
  <FmBlurReveal
    v-if="show"
    class="p-4"
  >
    <h2 class="text-6xl tracking-tighter font-bold">
      你好呀 👋
    </h2>
    <div class="text-2xl tracking-tighter mt-4 text-pretty">
      最近怎么样？
    </div>
  </FmBlurReveal>
  <FmButton @click="handleReset">
    重新执行
  </FmButton>
</template>
`,E=x({__name:`_demo2`,setup(e){let n=f(!0);function a(){n.value=!1,r(()=>{n.value=!0})}return(e,r)=>{let o=C,c=t;return s(),m(h,null,[i(n)?(s(),_(o,{key:0,delay:.2,duration:.75,blur:`10px`,"y-offset":100,class:`p-4`},{default:v(()=>[...r[0]||(r[0]=[p(`h2`,{class:`text-6xl tracking-tighter font-bold`},` 你好呀 👋 `,-1),p(`div`,{class:`text-2xl tracking-tighter mt-4 text-pretty`},` 最近怎么样？ `,-1)])]),_:1})):g(``,!0),b(c,{onClick:a},{default:v(()=>[...r[1]||(r[1]=[d(` 重新执行 `,-1)])]),_:1})],64)}}}),D=`<script setup lang="ts">
const show = ref(true)

function handleReset() {
  show.value = false
  nextTick(() => {
    show.value = true
  })
}
<\/script>

<template>
  <FmBlurReveal
    v-if="show"
    :delay="0.2"
    :duration="0.75"
    blur="10px"
    :y-offset="100"
    class="p-4"
  >
    <h2 class="text-6xl tracking-tighter font-bold">
      你好呀 👋
    </h2>
    <div class="text-2xl tracking-tighter mt-4 text-pretty">
      最近怎么样？
    </div>
  </FmBlurReveal>
  <FmButton @click="handleReset">
    重新执行
  </FmButton>
</template>
`,O=x({__name:`index`,setup(t){return(t,r)=>{let a=n,o=e;return s(),_(o,{navbar:``,"navbar-start-side":`back`},{default:v(()=>[p(`div`,null,[b(a,{code:i(T)},{default:v(()=>[b(w)]),_:1},8,[`code`]),b(a,{title:`延迟、持续时间、模糊、偏移量`,code:i(D)},{default:v(()=>[b(E)]),_:1},8,[`code`])])]),_:1})}}});export{O as default};