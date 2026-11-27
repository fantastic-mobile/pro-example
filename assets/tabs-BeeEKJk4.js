
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{m as t,x as n}from"./src-BhpFEWYq.js";import{Et as r,R as i,_t as a,dt as o,f as s,p as c,rt as l,v as u,y as d}from"./runtime-core.esm-bundler-DBOCWPoU.js";var f=d({__name:`_demo1`,setup(e){let t=a(1);return(e,a)=>{let u=n;return i(),c(u,{modelValue:r(t),"onUpdate:modelValue":a[0]||(a[0]=e=>o(t)?t.value=e:null),list:[{label:`标签1`,value:1},{label:`标签2`,value:2},{label:`标签3`,value:3}]},{1:l(()=>[...a[1]||(a[1]=[s(`div`,{class:`flex-center`},` 标签1 `,-1)])]),2:l(()=>[...a[2]||(a[2]=[s(`div`,{class:`flex-center`},` 标签2 `,-1)])]),3:l(()=>[...a[3]||(a[3]=[s(`div`,{class:`flex-center`},` 标签3 `,-1)])]),_:1},8,[`modelValue`])}}}),p=`<script setup lang="ts">
const tabs = ref(1)
<\/script>

<template>
  <FmTabs v-model="tabs" :list="[{ label: '标签1', value: 1 }, { label: '标签2', value: 2 }, { label: '标签3', value: 3 }]">
    <template #1>
      <div class="flex-center">
        标签1
      </div>
    </template>
    <template #2>
      <div class="flex-center">
        标签2
      </div>
    </template>
    <template #3>
      <div class="flex-center">
        标签3
      </div>
    </template>
  </FmTabs>
</template>
`,m=d({__name:`index`,setup(n){return(n,a)=>{let o=t,s=e;return i(),c(s,{navbar:``,"navbar-start-side":`back`},{default:l(()=>[u(o,{code:r(p)},{default:l(()=>[u(f)]),_:1},8,[`code`])]),_:1})}}});export{m as default};