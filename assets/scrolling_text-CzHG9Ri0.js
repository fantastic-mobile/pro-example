
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{_t as t,m as n,vt as r}from"./src-BhpFEWYq.js";import{t as i}from"./toast-KEBIUSXd.js";import{A as a,Et as o,F as s,H as c,Kt as l,M as u,R as d,Ut as f,V as p,Z as m,_ as h,_t as g,d as _,et as v,f as y,h as b,i as x,p as S,qt as C,rt as w,v as T,y as E}from"./runtime-core.esm-bundler-DBOCWPoU.js";var D=[`onClick`],O=[`onClick`],k=E({name:`BuiltInScrollingText`,__name:`index`,props:{items:{},visibleCount:{default:1},duration:{default:3e3},transition:{default:500},animation:{default:`slide`},direction:{default:`up`},class:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]}},emits:[`itemClick`],setup(e,{emit:t}){let n=e,i=t,y=g(0),S=g(!1),w=g(!1),T=null,E=g(null),k=g(null),A=g(0),j=null,M=m(),N=_(()=>!!M.item),P=_(()=>N.value&&A.value?A.value:E.value?E.value.clientHeight/n.visibleCount:0),F=_(()=>N.value&&A.value?{height:`${A.value*n.visibleCount}px`}:{}),I=_(()=>n.items.length?n.direction===`down`?Array.from({length:n.visibleCount*2},(e,t)=>{let r=(y.value-n.visibleCount+t+n.items.length)%n.items.length;return{text:n.items[r],originalIndex:r}}):Array.from({length:n.visibleCount*2},(e,t)=>({text:n.items[(y.value+t)%n.items.length],originalIndex:(y.value+t)%n.items.length})):[]),L=_(()=>n.animation===`slide`&&n.direction===`down`?-(P.value*n.visibleCount):0),R=g(null),z=_(()=>({transform:`translateY(${R.value??L.value}px)`,transition:S.value?`transform ${n.transition}ms ease`:`none`})),B=_(()=>({opacity:+!S.value,transition:`opacity ${n.transition}ms ease`}));function V(){w.value||(n.animation===`slide`?n.direction===`up`?(S.value=!0,R.value=-(P.value*n.visibleCount),T=setTimeout(()=>{w.value||(S.value=!1,y.value=(y.value+n.visibleCount)%n.items.length,R.value=null,H())},n.transition)):(S.value=!1,R.value=null,requestAnimationFrame(()=>{requestAnimationFrame(()=>{w.value||(S.value=!0,R.value=0,T=setTimeout(()=>{w.value||(S.value=!1,y.value=(y.value-n.visibleCount+n.items.length)%n.items.length,R.value=null,H())},n.transition))})})):(S.value=!0,T=setTimeout(()=>{w.value||(y.value=n.direction===`up`?(y.value+n.visibleCount)%n.items.length:(y.value-n.visibleCount+n.items.length)%n.items.length,a(()=>{S.value=!1,H()}))},n.transition)))}function H(){T=setTimeout(V,n.duration)}function U(){w.value=!0,T&&(clearTimeout(T),T=null),S.value=!1,R.value=null}function W(){w.value=!1,T&&clearTimeout(T),H()}return v(()=>n.items,()=>{y.value=0,S.value=!1,R.value=null,T&&clearTimeout(T),n.items.length>n.visibleCount&&H()}),s(()=>{n.items.length>n.visibleCount&&H(),j=new ResizeObserver(e=>{let t=e[0]?.contentRect.height;t&&(A.value=t)}),v(k,e=>{j?.disconnect(),e&&j?.observe(e)},{immediate:!0})}),u(()=>{T&&clearTimeout(T),j?.disconnect()}),(e,t)=>(d(),b(`div`,{ref_key:`containerRef`,ref:E,class:f(o(r)(`relative overflow-hidden h-8`,n.class)),style:l(F.value),onMouseenter:U,onMouseleave:W},[n.animation===`slide`?(d(),b(`div`,{key:0,class:`h-full`,style:l(z.value)},[(d(!0),b(x,null,p(I.value,(t,a)=>(d(),b(`div`,{key:`${a}-${t.originalIndex}`,ref_for:!0,ref:e=>{a===0&&(k.value=e)},class:f(o(r)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,n.itemClass)),style:l(N.value&&A.value?{height:`${A.value}px`}:{height:`${100/n.visibleCount}%`}),onClick:e=>i(`itemClick`,t.text,t.originalIndex)},[c(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[h(C(t.text),1)])],14,D))),128))],4)):(d(),b(`div`,{key:1,class:`h-full`,style:l(B.value)},[(d(!0),b(x,null,p(I.value.slice(0,n.visibleCount),(t,a)=>(d(),b(`div`,{key:t.originalIndex,ref_for:!0,ref:e=>{a===0&&(k.value=e)},class:f(o(r)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,n.itemClass)),style:l(N.value&&A.value?{height:`${A.value}px`}:{height:`${100/n.visibleCount}%`}),onClick:e=>i(`itemClick`,t.text,t.originalIndex)},[c(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[h(C(t.text),1)])],14,O))),128))],4))],38))}}),A={};function j(e,t){let n=k;return d(),S(n,{items:[`Fantastic-admin v6 正式发布，欢迎体验新特性！`,`框架已支持 Vue 3.6 + Vite 8，性能大幅提升`,`新增 30+ 内建 UI 组件，开箱即用`,`支持亮色/暗色主题，一键切换`],class:`text-sm flex-1 h-6`})}var M=t(A,[[`render`,j]]),N=`<template>
  <FmScrollingText
    :items="[
      'Fantastic-admin v6 正式发布，欢迎体验新特性！',
      '框架已支持 Vue 3.6 + Vite 8，性能大幅提升',
      '新增 30+ 内建 UI 组件，开箱即用',
      '支持亮色/暗色主题，一键切换',
    ]"
    class="text-sm flex-1 h-6"
  />
</template>
`,P={};function F(e,t){let n=k;return d(),S(n,{items:[`公告：系统将于今晚 22:00 进行维护升级`,`新功能：支持批量导出数据，欢迎体验`,`提示：请及时更新您的账户安全信息`],"visible-count":2,animation:`fade`,transition:300,class:`text-sm px-3 border rounded-lg h-16`,"item-class":`border-b border-dashed last:border-0`})}var I=t(P,[[`render`,F]]),L=`<template>
  <FmScrollingText
    :items="[
      '公告：系统将于今晚 22:00 进行维护升级',
      '新功能：支持批量导出数据，欢迎体验',
      '提示：请及时更新您的账户安全信息',
    ]"
    :visible-count="2"
    animation="fade"
    :transition="300"
    class="text-sm px-3 border rounded-lg h-16"
    item-class="border-b border-dashed last:border-0"
  />
</template>
`,R=E({__name:`_demo3`,setup(e){let t=[`点击查看：Vue 3 最佳实践指南`,`点击查看：TypeScript 进阶教程`,`点击查看：Vite 构建优化技巧`,`点击查看：Pinia 状态管理详解`,`点击查看：Fantasic Admin 最新功能介绍`];function n(e,t){i().info(`点击了第 ${t+1} 条：${e}`)}return(e,r)=>{let i=k;return d(),S(i,{items:t,direction:`down`,duration:2e3,class:`text-sm text-primary h-8 cursor-pointer`,onItemClick:n})}}}),z=`<script setup lang="ts">
const items = [
  '点击查看：Vue 3 最佳实践指南',
  '点击查看：TypeScript 进阶教程',
  '点击查看：Vite 构建优化技巧',
  '点击查看：Pinia 状态管理详解',
  '点击查看：Fantasic Admin 最新功能介绍',
]

function handleClick(text: string, index: number) {
  useFmToast().info(\`点击了第 \${index + 1} 条：\${text}\`)
}
<\/script>

<template>
  <FmScrollingText
    :items="items"
    direction="down"
    :duration="2000"
    class="text-sm text-primary h-8 cursor-pointer"
    @item-click="handleClick"
  />
</template>
`,B={class:`py-1 flex gap-2 w-full items-center`},V={class:`text-sm truncate`},H=E({__name:`_demo4`,setup(e){let t=[{tag:`紧急`,text:`系统将于今晚 22:00 进行维护升级`,type:`error`},{tag:`新功能`,text:`支持批量导出数据，欢迎体验`,type:`success`},{tag:`提示`,text:`请及时更新您的账户安全信息`,type:`warning`}];return(e,n)=>{let r=k;return d(),S(r,{items:t.map(e=>e.text)},{item:w(({index:e})=>[y(`div`,B,[y(`span`,{class:f([`text-xs font-medium px-1.5 py-0.5 rounded shrink-0`,{"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400":t[e].type===`error`,"bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400":t[e].type===`success`,"bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400":t[e].type===`warning`}])},C(t[e].tag),3),y(`span`,V,C(t[e].text),1)])]),_:1},8,[`items`])}}}),U=`<script setup lang="ts">
const notices = [
  { tag: '紧急', text: '系统将于今晚 22:00 进行维护升级', type: 'error' },
  { tag: '新功能', text: '支持批量导出数据，欢迎体验', type: 'success' },
  { tag: '提示', text: '请及时更新您的账户安全信息', type: 'warning' },
]
<\/script>

<template>
  <FmScrollingText :items="notices.map(n => n.text)">
    <template #item="{ index }">
      <div class="py-1 flex gap-2 w-full items-center">
        <span
          class="text-xs font-medium px-1.5 py-0.5 rounded shrink-0"
          :class="{
            'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400': notices[index].type === 'error',
            'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400': notices[index].type === 'success',
            'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400': notices[index].type === 'warning',
          }"
        >
          {{ notices[index].tag }}
        </span>
        <span class="text-sm truncate">{{ notices[index].text }}</span>
      </div>
    </template>
  </FmScrollingText>
</template>
`,W=E({__name:`index`,setup(t){return(t,r)=>{let i=n,a=e;return d(),S(a,{navbar:``,"navbar-start-side":`back`},{default:w(()=>[y(`div`,null,[T(i,{code:o(N)},{default:w(()=>[T(M)]),_:1},8,[`code`]),T(i,{title:`多条可见 + fade 动画`,code:o(L)},{default:w(()=>[T(I)]),_:1},8,[`code`]),T(i,{title:`向下滚动 + 点击事件`,code:o(z)},{default:w(()=>[T(R)]),_:1},8,[`code`]),T(i,{title:`自定义条目 slot`,code:o(U)},{default:w(()=>[T(H)]),_:1},8,[`code`])])]),_:1})}}});export{W as default};