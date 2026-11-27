
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{Dt as t,Nt as n,_t as r,m as i}from"./src-BhpFEWYq.js";import{Et as a,R as o,f as s,h as c,i as l,p as u,qt as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";var h=m({name:`BuiltInTimeAgo`,__name:`index`,props:{date:{default:()=>new Date},max:{},messages:{default:()=>({justNow:`刚刚`,past:e=>/\d/.test(e)?`${e}前`:e,future:e=>/\d/.test(e)?`${e}后`:e,month:(e,t)=>e===1?t?`上个月`:`下个月`:`${e} 月`,year:(e,t)=>e===1?t?`去年`:`明年`:`${e} 年`,day:(e,t)=>e===1?t?`昨天`:`明天`:`${e} 天`,week:(e,t)=>e===1?t?`上周`:`下周`:`${e} 周`,hour:e=>`${e} 小时`,minute:e=>`${e} 分钟`,second:e=>`${e} 秒`,invalid:``})},showSecond:{type:Boolean},updateInterval:{default:3e4}},setup(e){let r=e,i=t(r.date,{messages:r.messages,max:r.max,showSecond:r.showSecond,controls:!0,scheduler:e=>n(e,r.updateInterval)});return(e,t)=>(o(),c(`span`,null,d(a(i)),1))}}),g={};function _(e,t){let n=h;return o(),u(n,{date:new Date},null,8,[`date`])}var v=r(g,[[`render`,_]]),y=`<template>
  <FmTimeAgo :date="new Date()" />
</template>
`,b={};function x(e,t){let n=h;return o(),c(l,null,[t[0]||(t[0]=s(`p`,null,`距离 2020/10/17 ：`,-1)),p(n,{date:new Date(`2020/10/17`)},null,8,[`date`])],64)}var S=r(b,[[`render`,x]]),C=`<template>
  <p>距离 2020/10/17 ：</p>
  <FmTimeAgo :date="new Date('2020/10/17')" />
</template>
`,w={};function T(e,t){let n=h;return o(),c(l,null,[t[0]||(t[0]=s(`p`,null,`显示秒，且更新间隔为1秒`,-1)),p(n,{date:new Date,"update-interval":1e3,"show-second":!0},null,8,[`date`])],64)}var E=r(w,[[`render`,T]]),D=`<template>
  <p>显示秒，且更新间隔为1秒</p>
  <FmTimeAgo :date="new Date()" :update-interval="1000" :show-second="true" />
</template>
`,O=m({__name:`index`,setup(t){return(t,n)=>{let r=i,c=e;return o(),u(c,{navbar:``,"navbar-start-side":`back`},{default:f(()=>[s(`div`,null,[p(r,{code:a(y)},{default:f(()=>[p(v)]),_:1},8,[`code`]),p(r,{code:a(C)},{default:f(()=>[p(S)]),_:1},8,[`code`]),p(r,{code:a(D)},{default:f(()=>[p(E)]),_:1},8,[`code`])])]),_:1})}}});export{O as default};