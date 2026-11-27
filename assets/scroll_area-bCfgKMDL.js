
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{C as t,S as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,V as o,_t as s,dt as c,f as l,h as u,i as d,p as f,qt as p,rt as m,v as h,y as g}from"./runtime-core.esm-bundler-DBOCWPoU.js";var _={class:`flex-col-start gap-4`},v={class:`flex-col-start gap-4`},y={class:`flex-center-start gap-4`},b={class:`flex-center-start gap-4`},x={class:`flex-center-start`},S=g({__name:`_demo1`,setup(e){let r=s(!0),f=s(!1);return(e,s)=>{let g=n,S=t;return a(),u(`div`,_,[l(`div`,v,[l(`div`,y,[s[2]||(s[2]=l(`div`,{class:`text-sm`},` 显示滚动条 `,-1)),h(g,{modelValue:i(r),"onUpdate:modelValue":s[0]||(s[0]=e=>c(r)?r.value=e:null)},null,8,[`modelValue`])]),l(`div`,b,[s[3]||(s[3]=l(`div`,{class:`text-sm`},` 显示遮罩 `,-1)),h(g,{modelValue:i(f),"onUpdate:modelValue":s[1]||(s[1]=e=>c(f)?f.value=e:null)},null,8,[`modelValue`])])]),h(S,{scrollbar:i(r),mask:i(f),class:`border rounded-md h-72 w-full`},{default:m(()=>[(a(),u(d,null,o(20,e=>l(`div`,{key:e,class:`text-sm p-4`},p(e),1)),64))]),_:1},8,[`scrollbar`,`mask`]),h(S,{horizontal:``,scrollbar:i(r),mask:i(f),class:`border rounded-md w-full`},{default:m(()=>[l(`div`,x,[(a(),u(d,null,o(20,e=>l(`div`,{key:e,class:`text-sm flex-center h-16 w-16`},p(e),1)),64))])]),_:1},8,[`scrollbar`,`mask`])])}}}),C=`<script setup lang="ts">
const scrollbar = ref(true)
const mask = ref(false)
<\/script>

<template>
  <div class="flex-col-start gap-4">
    <div class="flex-col-start gap-4">
      <div class="flex-center-start gap-4">
        <div class="text-sm">
          显示滚动条
        </div>
        <FmSwitch v-model="scrollbar" />
      </div>
      <div class="flex-center-start gap-4">
        <div class="text-sm">
          显示遮罩
        </div>
        <FmSwitch v-model="mask" />
      </div>
    </div>
    <FmScrollArea :scrollbar :mask class="border rounded-md h-72 w-full">
      <div v-for="tag in 20" :key="tag" class="text-sm p-4">
        {{ tag }}
      </div>
    </FmScrollArea>
    <FmScrollArea horizontal :scrollbar :mask class="border rounded-md w-full">
      <div class="flex-center-start">
        <div v-for="tag in 20" :key="tag" class="text-sm flex-center h-16 w-16">
          {{ tag }}
        </div>
      </div>
    </FmScrollArea>
  </div>
</template>
`,w=g({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),f(s,{navbar:``,"navbar-start-side":`back`},{default:m(()=>[h(o,{code:i(C)},{default:m(()=>[h(S)]),_:1},8,[`code`])]),_:1})}}});export{w as default};