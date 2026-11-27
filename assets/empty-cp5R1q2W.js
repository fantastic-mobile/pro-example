
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,_t as n,f as r,gt as i,m as a}from"./src-BhpFEWYq.js";import{t as o}from"./avatar-fARiJLHs.js";import{Et as s,R as c,_ as l,f as u,p as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";var h={},g={class:`flex gap-2`};function _(e,n){let a=t,o=i,s=r;return c(),d(s,{icon:`i-lucide:folder-open`,title:`没有项目`,description:`您尚未创建任何项目，请从创建第一个项目开始`},{default:f(()=>[u(`div`,g,[p(a,null,{default:f(()=>[...n[0]||(n[0]=[l(` 创建项目 `,-1)])]),_:1}),p(a,{variant:`outline`},{default:f(()=>[...n[1]||(n[1]=[l(` 导入项目 `,-1)])]),_:1})]),p(a,{variant:`link`,class:`text-muted-foreground`,size:`sm`},{default:f(()=>[n[2]||(n[2]=l(` 了解更多 `,-1)),p(o,{name:`i-lucide:arrow-up-right`})]),_:1})]),_:1})}var v=n(h,[[`render`,_]]),y=`<template>
  <FmEmpty icon="i-lucide:folder-open" title="没有项目" description="您尚未创建任何项目，请从创建第一个项目开始">
    <div class="flex gap-2">
      <FmButton>
        创建项目
      </FmButton>
      <FmButton variant="outline">
        导入项目
      </FmButton>
    </div>
    <FmButton variant="link" class="text-muted-foreground" size="sm">
      了解更多 <FmIcon name="i-lucide:arrow-up-right" />
    </FmButton>
  </FmEmpty>
</template>
`,b={};function x(e,n){let i=t,a=r;return c(),d(a,{icon:`i-lucide:cloud`,title:`云盘为空`,description:`将文件上传到云盘，随时随地访问`,class:`border border-dashed`},{default:f(()=>[p(i,{variant:`outline`,size:`sm`},{default:f(()=>[...n[0]||(n[0]=[l(` 上传文件 `,-1)])]),_:1})]),_:1})}var S=n(b,[[`render`,x]]),C=`<template>
  <FmEmpty icon="i-lucide:cloud" title="云盘为空" description="将文件上传到云盘，随时随地访问" class="border border-dashed">
    <FmButton variant="outline" size="sm">
      上传文件
    </FmButton>
  </FmEmpty>
</template>
`,w={};function T(e,n){let a=i,o=t,s=r;return c(),d(s,{icon:`i-lucide:bell`,title:`无通知`,description:`您已收到所有通知。新通知将出现在这里`,class:`h-full from-muted/50 to-transparent from-30% bg-gradient-to-b`},{default:f(()=>[p(o,{variant:`outline`,size:`sm`},{default:f(()=>[p(a,{name:`i-lucide:refresh-ccw`}),n[0]||(n[0]=l(` 刷新 `,-1))]),_:1})]),_:1})}var E=n(w,[[`render`,T]]),D=`<template>
  <FmEmpty icon="i-lucide:bell" title="无通知" description="您已收到所有通知。新通知将出现在这里" class="h-full from-muted/50 to-transparent from-30% bg-gradient-to-b">
    <FmButton variant="outline" size="sm">
      <FmIcon name="i-lucide:refresh-ccw" />
      刷新
    </FmButton>
  </FmEmpty>
</template>
`,O={};function k(e,n){let i=o,a=t,s=r;return c(),d(s,null,{icon:f(()=>[p(i,{src:`https://github.com/hooray.png`,class:`size-20 grayscale`})]),title:f(()=>[...n[0]||(n[0]=[u(`div`,{class:`text-xl`},` 用户离线 `,-1)])]),description:f(()=>[...n[1]||(n[1]=[u(`div`,null,`该用户目前离线`,-1),u(`div`,null,`您可以留言通知他或稍后再试`,-1)])]),default:f(()=>[p(a,null,{default:f(()=>[...n[2]||(n[2]=[l(` 留言 `,-1)])]),_:1})]),_:1})}var A=n(O,[[`render`,k]]),j=`<template>
  <FmEmpty>
    <template #icon>
      <FmAvatar src="https://github.com/hooray.png" class="size-20 grayscale" />
    </template>
    <template #title>
      <div class="text-xl">
        用户离线
      </div>
    </template>
    <template #description>
      <div>该用户目前离线</div>
      <div>您可以留言通知他或稍后再试</div>
    </template>
    <FmButton>
      留言
    </FmButton>
  </FmEmpty>
</template>
`,M=m({__name:`index`,setup(t){return(t,n)=>{let r=a,i=e;return c(),d(i,{navbar:``,"navbar-start-side":`back`},{default:f(()=>[u(`div`,null,[p(r,{code:s(y)},{default:f(()=>[p(v)]),_:1},8,[`code`]),p(r,{title:`边框`,code:s(C)},{default:f(()=>[p(S)]),_:1},8,[`code`]),p(r,{title:`背景`,code:s(D)},{default:f(()=>[p(E)]),_:1},8,[`code`]),p(r,{title:`插槽`,code:s(j)},{default:f(()=>[p(A)]),_:1},8,[`code`])])]),_:1})}}});export{M as default};