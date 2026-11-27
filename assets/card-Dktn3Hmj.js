
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{_t as t,j as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,V as o,_ as s,h as c,i as l,p as u,rt as d,v as f,y as p}from"./runtime-core.esm-bundler-DBOCWPoU.js";var m={},h={class:`flex flex-col gap-4`};function g(e,t){let r=n;return a(),c(`div`,h,[(a(),c(l,null,o(3,e=>f(r,{key:e,title:`卡片标题`,description:`卡片描述`,class:`w-full`},{footer:d(()=>[...t[0]||(t[0]=[s(` 卡片底部 `,-1)])]),default:d(()=>[t[1]||(t[1]=s(` 卡片内容 `,-1))]),_:1})),64))])}var _=t(m,[[`render`,g]]),v=`<template>
  <div class="flex flex-col gap-4">
    <FmCard v-for="i in 3" :key="i" title="卡片标题" description="卡片描述" class="w-full">
      卡片内容
      <template #footer>
        卡片底部
      </template>
    </FmCard>
  </div>
</template>
`,y=p({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),u(s,{navbar:``,"navbar-start-side":`back`},{default:d(()=>[f(o,{code:i(v)},{default:d(()=>[f(_)]),_:1},8,[`code`])]),_:1})}}});export{y as default};