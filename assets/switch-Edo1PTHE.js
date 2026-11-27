
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{S as t,m as n}from"./src-BhpFEWYq.js";import{Et as r,R as i,_t as a,dt as o,h as s,p as c,rt as l,v as u,y as d}from"./runtime-core.esm-bundler-DBOCWPoU.js";var f={class:`flex gap-4`},p=d({__name:`_demo1`,setup(e){let n=a(!1);return(e,a)=>{let c=t;return i(),s(`div`,f,[u(c,{modelValue:r(n),"onUpdate:modelValue":a[0]||(a[0]=e=>o(n)?n.value=e:null)},null,8,[`modelValue`]),u(c,{modelValue:r(n),"onUpdate:modelValue":a[1]||(a[1]=e=>o(n)?n.value=e:null),"on-icon":`ri:sun-line`,"off-icon":`ri:moon-line`},null,8,[`modelValue`])])}}}),m=`<script setup lang="ts">
const switchVal = ref(false)
<\/script>

<template>
  <div class="flex gap-4">
    <FmSwitch v-model="switchVal" />
    <FmSwitch v-model="switchVal" on-icon="ri:sun-line" off-icon="ri:moon-line" />
  </div>
</template>
`,h=d({__name:`index`,setup(t){return(t,a)=>{let o=n,s=e;return i(),c(s,{navbar:``,"navbar-start-side":`back`},{default:l(()=>[u(o,{code:r(m)},{default:l(()=>[u(p)]),_:1},8,[`code`])]),_:1})}}});export{h as default};