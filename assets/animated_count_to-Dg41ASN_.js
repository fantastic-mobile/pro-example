
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{_ as t,g as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,Ut as o,_t as s,f as c,h as l,p as u,rt as d,v as f,y as p}from"./runtime-core.esm-bundler-DBOCWPoU.js";var m=p({__name:`_demo1`,setup(e){let t=s(0);return setInterval(()=>{t.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1)},2e3),(e,r)=>{let o=n;return a(),u(o,{value:i(t),"will-change":``,class:`text-4xl font-bold`},null,8,[`value`])}}}),h=`<script setup lang="ts">
const value = ref(0)

setInterval(() => {
  value.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
}, 2000)
<\/script>

<template>
  <FmAnimatedCountTo :value will-change class="text-4xl font-bold" />
</template>
`,g=p({__name:`_demo2`,setup(e){let t=s(0);return setInterval(()=>{t.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1)},2e3),(e,r)=>{let o=n;return a(),u(o,{value:i(t),prefix:`￥`,suffix:`元`,"will-change":``,class:`text-4xl font-bold`},null,8,[`value`])}}}),_=`<script setup lang="ts">
const value = ref(0)

setInterval(() => {
  value.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
}, 2000)
<\/script>

<template>
  <FmAnimatedCountTo :value prefix="￥" suffix="元" will-change class="text-4xl font-bold" />
</template>
`,v={class:`flex flex-col gap-2`},y=p({__name:`_demo3`,setup(e){let t=s(0);return setInterval(()=>{t.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1)},2e3),(e,r)=>{let o=n;return a(),l(`div`,v,[f(o,{value:i(t),trend:1,"will-change":``,class:`text-4xl font-bold`},null,8,[`value`]),f(o,{value:i(t),trend:0,"will-change":``,class:`text-4xl font-bold`},null,8,[`value`]),f(o,{value:i(t),trend:-1,"will-change":``,class:`text-4xl font-bold`},null,8,[`value`])])}}}),b=`<script setup lang="ts">
const value = ref(0)

setInterval(() => {
  value.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
}, 2000)
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FmAnimatedCountTo :value :trend="1" will-change class="text-4xl font-bold" />
    <FmAnimatedCountTo :value :trend="0" will-change class="text-4xl font-bold" />
    <FmAnimatedCountTo :value :trend="-1" will-change class="text-4xl font-bold" />
  </div>
</template>
`,x=p({__name:`_demo4`,setup(e){let t=s(0),r=s(0),o=[`en-US`,`en-US`,`fr-FR`,`en-US`,`en-US`,`zh-CN`,`en-US`,`en-US`,`fr-FR`],c=[{},{minimumFractionDigits:2},{style:`currency`,currency:`USD`,currencySign:`accounting`,signDisplay:`always`},{style:`percent`,signDisplay:`always`},{style:`unit`,unit:`meter`,notation:`compact`,minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:`never`},{style:`currency`,currency:`CNY`},{signDisplay:`always`}];return setInterval(()=>{r.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1),t.value+=1},2e3),(e,s)=>{let l=n;return a(),u(l,{value:i(r),format:c[i(t)%c.length],locales:o[i(t)%o.length],"will-change":``,class:`text-4xl font-bold`},null,8,[`value`,`format`,`locales`])}}}),S=`<script setup lang="ts">
const index = ref(0)
const value = ref(0)

const LOCALES = [
  'en-US',
  'en-US',
  'fr-FR',
  'en-US',
  'en-US',
  'zh-CN',
  'en-US',
  'en-US',
  'fr-FR',
]
const FORMATS = [
  {},
  {
    minimumFractionDigits: 2,
  },
  {
    style: 'currency',
    currency: 'USD',
    currencySign: 'accounting',
    signDisplay: 'always',
  },
  {
    style: 'percent',
    signDisplay: 'always',
  },
  {
    style: 'unit',
    unit: 'meter',
    notation: 'compact',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: 'never',
  },
  {
    style: 'currency',
    currency: 'CNY',
  },
  {
    signDisplay: 'always',
  },
]

setInterval(() => {
  value.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
  index.value += 1
}, 2000)
<\/script>

<template>
  <FmAnimatedCountTo
    :value
    :format="FORMATS[index % FORMATS.length] as any"
    :locales="LOCALES[index % LOCALES.length]"
    will-change
    class="text-4xl font-bold"
  />
</template>
`,C=p({__name:`_demo5`,setup(e){let t=s(0);return setInterval(()=>{t.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1)},2e3),(e,r)=>{let o=n;return a(),u(o,{value:i(t),"transform-timing":{duration:750,easing:`ease-out`},"spin-timing":{duration:750,easing:`cubic-bezier(0.175, 0.885, 0.32, 1.275)`},"opacity-timing":{duration:350,easing:`ease-out`},"will-change":``,class:`text-4xl font-bold`},null,8,[`value`])}}}),w=`<script setup lang="ts">
const value = ref(0)

setInterval(() => {
  value.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
}, 2000)
<\/script>

<template>
  <FmAnimatedCountTo :value :transform-timing="{ duration: 750, easing: 'ease-out' }" :spin-timing="{ duration: 750, easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' }" :opacity-timing="{ duration: 350, easing: 'ease-out' }" will-change class="text-4xl font-bold" />
</template>
`,T={class:`flex-center-start gap-2`},E=p({__name:`_demo6`,setup(e){let r=s(0),c=s(0);return setInterval(()=>{r.value+=Math.floor(Math.random()*1e3)*(Math.random()>.5?1:-1),c.value+=Math.random()*(Math.random()>.5?1:-1)},2e3),(e,s)=>{let u=n,p=t;return a(),l(`div`,T,[f(p,null,{default:d(()=>[f(u,{value:i(r),locales:`zh-CN`,format:{style:`currency`,currency:`CNY`},"will-change":``,class:`text-4xl font-bold`},null,8,[`value`]),f(u,{value:i(c),locales:`zh-CN`,format:{style:`percent`,maximumFractionDigits:2,signDisplay:`always`},"will-change":``,class:o([`text-2xl text-green-500 font-bold`,{"text-red-500":i(c)<0}])},null,8,[`value`,`class`])]),_:1})])}}}),D=`<script setup lang="ts">
const value1 = ref(0)
const value2 = ref(0)

setInterval(() => {
  value1.value += Math.floor(Math.random() * 1000) * (Math.random() > 0.5
    ? 1
    : -1)
  value2.value += Math.random() * (Math.random() > 0.5
    ? 1
    : -1)
}, 2000)
<\/script>

<template>
  <div class="flex-center-start gap-2">
    <FmAnimatedCountToGroup>
      <FmAnimatedCountTo :value="value1" locales="zh-CN" :format="{ style: 'currency', currency: 'CNY' }" will-change class="text-4xl font-bold" />
      <FmAnimatedCountTo :value="value2" locales="zh-CN" :format="{ style: 'percent', maximumFractionDigits: 2, signDisplay: 'always' }" will-change class="text-2xl text-green-500 font-bold" :class="{ 'text-red-500': value2 < 0 }" />
    </FmAnimatedCountToGroup>
  </div>
</template>
`,O=p({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),u(s,{navbar:``,"navbar-start-side":`back`},{default:d(()=>[c(`div`,null,[f(o,{code:i(h)},{default:d(()=>[f(m)]),_:1},8,[`code`]),f(o,{title:`前缀/后缀`,code:i(_)},{default:d(()=>[f(g)]),_:1},8,[`code`]),f(o,{title:`方向`,code:i(b)},{default:d(()=>[f(y)]),_:1},8,[`code`]),f(o,{title:`格式化`,code:i(S)},{default:d(()=>[f(x)]),_:1},8,[`code`]),f(o,{title:`时机`,code:i(w)},{default:d(()=>[f(C)]),_:1},8,[`code`]),f(o,{title:`组`,code:i(D)},{default:d(()=>[f(E)]),_:1},8,[`code`])])]),_:1})}}});export{O as default};