
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,_t as n,ht as r,m as i}from"./src-BhpFEWYq.js";import{Et as a,R as o,_ as s,f as c,h as l,p as u,rt as d,v as f,y as p}from"./runtime-core.esm-bundler-DBOCWPoU.js";var m={};function h(e,t){let n=r;return o(),u(n,{icon:`i-lucide:info`,title:`提示信息`,description:`这是一条普通提示，用于展示页面说明或操作反馈。`})}var g=n(m,[[`render`,h]]),_=`<template>
  <FmAlert
    icon="i-lucide:info"
    title="提示信息"
    description="这是一条普通提示，用于展示页面说明或操作反馈。"
  />
</template>
`,v={},y={class:`space-y-4`};function b(e,t){let n=r;return o(),l(`div`,y,[f(n,{icon:`i-lucide:info`,title:`普通提示`,description:`数据已同步完成，可以继续后续操作。`}),f(n,{icon:`i-lucide:circle-alert`,title:`危险提示`,description:`删除后数据将无法恢复，请谨慎操作。`,variant:`destructive`})])}var x=n(v,[[`render`,b]]),S=`<template>
  <div class="space-y-4">
    <FmAlert
      icon="i-lucide:info"
      title="普通提示"
      description="数据已同步完成，可以继续后续操作。"
    />
    <FmAlert
      icon="i-lucide:circle-alert"
      title="危险提示"
      description="删除后数据将无法恢复，请谨慎操作。"
      variant="destructive"
    />
  </div>
</template>
`,C={};function w(e,n){let i=t,a=r;return o(),u(a,{icon:`i-lucide:terminal`,title:`命令执行完成`},{description:d(()=>[c(`div`,null,[n[1]||(n[1]=s(` 已成功生成文件，可继续进行下一步操作。 `,-1)),f(i,{variant:`link`,class:`px-0 h-auto`},{default:d(()=>[...n[0]||(n[0]=[s(` 查看详情 `,-1)])]),_:1})])]),_:1})}var T=n(C,[[`render`,w]]),E=`<template>
  <FmAlert icon="i-lucide:terminal" title="命令执行完成">
    <template #description>
      <div>
        已成功生成文件，可继续进行下一步操作。
        <FmButton variant="link" class="px-0 h-auto">
          查看详情
        </FmButton>
      </div>
    </template>
  </FmAlert>
</template>
`,D=p({__name:`index`,setup(t){return(t,n)=>{let r=i,s=e;return o(),u(s,{navbar:``,"navbar-start-side":`back`},{default:d(()=>[c(`div`,null,[f(r,{code:a(_)},{default:d(()=>[f(g)]),_:1},8,[`code`]),f(r,{code:a(S),title:`不同样式`},{default:d(()=>[f(x)]),_:1},8,[`code`]),f(r,{code:a(E),title:`自定义描述`},{default:d(()=>[f(T)]),_:1},8,[`code`])])]),_:1})}}});export{D as default};