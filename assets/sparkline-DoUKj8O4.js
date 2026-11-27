
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,a as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,_ as o,_t as s,f as c,h as l,p as u,rt as d,v as f,y as p}from"./runtime-core.esm-bundler-DBOCWPoU.js";var m=p({__name:`_demo1`,setup(e){let t=[1,5,2,4,8,3,7];return(e,r)=>{let i=n;return a(),u(i,{value:t})}}}),h=`<script setup lang="ts">
const value = [1, 5, 2, 4, 8, 3, 7]
<\/script>

<template>
  <FmSparkline :value="value" />
</template>
`,g=p({__name:`_demo2`,setup(e){let t=[1,5,2,4,8,3,7];return(e,r)=>{let i=n;return a(),u(i,{value:t,"stroke-color":`#409eff`})}}}),_=`<script setup lang="ts">
const value = [1, 5, 2, 4, 8, 3, 7]
<\/script>

<template>
  <FmSparkline :value="value" stroke-color="#409eff" />
</template>
`,v=p({__name:`_demo3`,setup(e){let t=[{tooltip:`1`,value:1},{tooltip:`3`,value:3},{tooltip:`5`,value:5},{tooltip:`8`,value:8},{tooltip:`4`,value:4},{tooltip:`6`,value:6},{tooltip:`9`,value:9}];return(e,r)=>{let i=n;return a(),u(i,{value:t,tooltip:``})}}}),y=`<script setup lang="ts">
const value = [
  { tooltip: '1', value: 1 },
  { tooltip: '3', value: 3 },
  { tooltip: '5', value: 5 },
  { tooltip: '8', value: 8 },
  { tooltip: '4', value: 4 },
  { tooltip: '6', value: 6 },
  { tooltip: '9', value: 9 },
]
<\/script>

<template>
  <FmSparkline :value="value" tooltip />
</template>
`,b=p({__name:`_demo4`,setup(e){let t=[1,5,2,4,8,3,7];return(e,r)=>{let i=n;return a(),u(i,{value:t,width:160,height:48})}}}),x=`<script setup lang="ts">
const value = [1, 5, 2, 4, 8, 3, 7]
<\/script>

<template>
  <FmSparkline :value="value" :width="160" :height="48" />
</template>
`,S=p({__name:`_demo5`,setup(e){let t=[1,8,2,9,4,7,5];return(e,r)=>{let i=n;return a(),u(i,{value:t,smooth:``})}}}),C=`<script setup lang="ts">
const value = [1, 8, 2, 9, 4, 7, 5]
<\/script>

<template>
  <FmSparkline :value="value" smooth />
</template>
`,w={class:`flex flex-col gap-4`},T=p({__name:`_demo6`,setup(e){let r=s([12,16,19,23,26,29,33]);function c(){r.value=r.value.map(e=>Math.max(4,e+Math.floor(Math.random()*9)-4))}return(e,s)=>{let u=n,p=t;return a(),l(`div`,w,[f(u,{value:i(r)},null,8,[`value`]),f(p,{class:`self-start`,variant:`outline`,size:`sm`,onClick:c},{default:d(()=>[...s[0]||(s[0]=[o(` 随机刷新 `,-1)])]),_:1})])}}}),E=`<script setup lang="ts">
const value = ref([12, 16, 19, 23, 26, 29, 33])

function randomizeValue() {
  value.value = value.value.map(item => Math.max(4, item + Math.floor(Math.random() * 9) - 4))
}
<\/script>

<template>
  <div class="flex flex-col gap-4">
    <FmSparkline :value="value" />
    <FmButton class="self-start" variant="outline" size="sm" @click="randomizeValue">
      随机刷新
    </FmButton>
  </div>
</template>
`,D=p({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),u(s,{navbar:``,"navbar-start-side":`back`},{default:d(()=>[c(`div`,null,[f(o,{title:`默认`,code:i(h)},{default:d(()=>[f(m)]),_:1},8,[`code`]),f(o,{title:`自定义颜色`,code:i(_)},{default:d(()=>[f(g)]),_:1},8,[`code`]),f(o,{title:`开启 Tooltip`,code:i(y)},{default:d(()=>[f(v)]),_:1},8,[`code`]),f(o,{title:`自定义尺寸`,code:i(x)},{default:d(()=>[f(b)]),_:1},8,[`code`]),f(o,{title:`圆润过渡`,code:i(C)},{default:d(()=>[f(S)]),_:1},8,[`code`]),f(o,{title:`数据更新`,code:i(E)},{default:d(()=>[f(T)]),_:1},8,[`code`])])]),_:1})}}});export{D as default};