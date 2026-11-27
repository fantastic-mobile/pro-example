
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,_t as n,m as r,w as i}from"./src-BhpFEWYq.js";import{Et as a,R as o,_ as s,f as c,p as l,rt as u,v as d,y as f}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as p}from"./logo-C5oMEQ4t.js";var m={};function h(e,t){let n=i;return o(),l(n,{class:`m-0`},{default:u(()=>[...t[0]||(t[0]=[s(` PageMain 是最常用的页面组件，几乎所有页面都会使用到 `,-1)])]),_:1})}var g=n(m,[[`render`,h]]),_=`<template>
  <FmPageMain class="m-0">
    PageMain 是最常用的页面组件，几乎所有页面都会使用到
  </FmPageMain>
</template>
`,v={};function y(e,t){let n=i;return o(),l(n,{title:`你可以设置一个自定义的标题`,class:`m-0`},{default:u(()=>[...t[0]||(t[0]=[s(` 这里放页面内容 `,-1)])]),_:1})}var b=n(v,[[`render`,y]]),x=`<template>
  <FmPageMain title="你可以设置一个自定义的标题" class="m-0">
    这里放页面内容
  </FmPageMain>
</template>
`,S={},C={class:`flex items-center justify-between`};function w(e,n){let r=t,a=i;return o(),l(a,{class:`m-0`},{title:u(()=>[c(`div`,C,[n[1]||(n[1]=s(` 通过 slot 设置标题 `,-1)),d(r,{size:`sm`,variant:`outline`},{default:u(()=>[...n[0]||(n[0]=[s(` 自定义按钮 `,-1)])]),_:1})])]),default:u(()=>[n[2]||(n[2]=s(` 这里放页面内容 `,-1))]),_:1})}var T=n(S,[[`render`,w]]),E=`<template>
  <FmPageMain class="m-0">
    <template #title>
      <div class="flex items-center justify-between">
        通过 slot 设置标题
        <FmButton size="sm" variant="outline">
          自定义按钮
        </FmButton>
      </div>
    </template>
    这里放页面内容
  </FmPageMain>
</template>
`,D={};function O(e,t){let n=i;return o(),l(n,{title:`带展开/收起功能`,collaspe:``,height:`20vh`,class:`m-0`},{default:u(()=>[...t[0]||(t[0]=[c(`h1`,{class:`text-2xl font-bold`},` Fantastic-mobile `,-1),c(`img`,{src:p,class:`w-40`},null,-1)])]),_:1})}var k=n(D,[[`render`,O]]),A=`<template>
  <FmPageMain title="带展开/收起功能" collaspe height="20vh" class="m-0">
    <h1 class="text-2xl font-bold">
      Fantastic-mobile
    </h1>
    <img src="@/assets/images/logo.png" class="w-40">
  </FmPageMain>
</template>
`,j=f({__name:`index`,setup(t){return(t,n)=>{let i=r,s=e;return o(),l(s,{navbar:``,"navbar-start-side":`back`},{default:u(()=>[c(`div`,null,[d(i,{code:a(_)},{default:u(()=>[d(g)]),_:1},8,[`code`]),d(i,{code:a(x)},{default:u(()=>[d(b)]),_:1},8,[`code`]),d(i,{code:a(E)},{default:u(()=>[d(T)]),_:1},8,[`code`]),d(i,{code:a(A)},{default:u(()=>[d(k)]),_:1},8,[`code`])])]),_:1})}}});export{j as default};