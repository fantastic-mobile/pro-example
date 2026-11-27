
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{m as t}from"./src-BhpFEWYq.js";import{o as n}from"./index-Bg4HVQjX.js";import{Et as r,R as i,_t as a,dt as o,f as s,p as c,rt as l,v as u,y as d}from"./runtime-core.esm-bundler-DBOCWPoU.js";var f=d({__name:`_demo1`,setup(e){let t=a([0]);return(e,a)=>{let s=n;return i(),c(s,{modelValue:r(t),"onUpdate:modelValue":a[0]||(a[0]=e=>o(t)?t.value=e:null)},null,8,[`modelValue`])}}}),p=`<script setup lang="ts">
const value = ref<number[]>([0])
<\/script>

<template>
  <FmSlider v-model="value" />
</template>
`,m=d({__name:`_demo2`,setup(e){let t=a([0]);return(e,a)=>{let s=n;return i(),c(s,{modelValue:r(t),"onUpdate:modelValue":a[0]||(a[0]=e=>o(t)?t.value=e:null),orientation:`vertical`,class:`data-[orientation=vertical]:h-50`},null,8,[`modelValue`])}}}),h=`<script setup lang="ts">
const value = ref<number[]>([0])
<\/script>

<template>
  <FmSlider v-model="value" orientation="vertical" class="data-[orientation=vertical]:h-50" />
</template>
`,g=d({__name:`index`,setup(n){return(n,a)=>{let o=t,d=e;return i(),c(d,{navbar:``,"navbar-start-side":`back`},{default:l(()=>[s(`div`,null,[u(o,{code:r(p)},{default:l(()=>[u(f)]),_:1},8,[`code`]),u(o,{code:r(h)},{default:l(()=>[u(m)]),_:1},8,[`code`])])]),_:1})}}});export{g as default};