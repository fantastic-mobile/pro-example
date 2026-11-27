
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,i as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,_ as o,_t as s,dt as c,h as l,i as u,p as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";var h=m({__name:`_demo1`,setup(e){let r=s(!1);return(e,s)=>{let d=t,m=n;return a(),l(u,null,[p(d,{onClick:s[0]||(s[0]=e=>r.value=!0)},{default:f(()=>[...s[2]||(s[2]=[o(` 打开 `,-1)])]),_:1}),p(m,{modelValue:i(r),"onUpdate:modelValue":s[1]||(s[1]=e=>c(r)?r.value=e:null),title:`标题`},{default:f(()=>[...s[3]||(s[3]=[o(` 这里是弹簧抽屉内容 `,-1)])]),_:1},8,[`modelValue`])],64)}}}),g=`<script setup lang="ts">
const drawer = ref(false)
<\/script>

<template>
  <FmButton @click="drawer = true">
    打开
  </FmButton>
  <FmSpringDrawer v-model="drawer" title="标题">
    这里是弹簧抽屉内容
  </FmSpringDrawer>
</template>
`,_=m({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),d(s,{navbar:``,"navbar-start-side":`back`},{default:f(()=>[p(o,{code:i(g)},{default:f(()=>[p(h)]),_:1},8,[`code`])]),_:1})}}});export{_ as default};