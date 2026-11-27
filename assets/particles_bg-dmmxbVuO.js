
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{Ct as t,_t as n,m as r,vt as i,wt as a,xt as o}from"./src-BhpFEWYq.js";import{Et as s,F as c,M as l,R as u,Ut as d,_t as f,d as p,et as m,f as h,h as g,ht as _,p as v,rt as y,v as b,y as x}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{O as S}from"./devtools-RytpElE1-EBJ-oAWQ.js";var C=x({name:`BuiltInParticlesBg`,__name:`index`,props:{color:{default:`#FFF`},quantity:{default:100},staticity:{default:50},ease:{default:50},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let n=e,r=f(null),v=f(null),y=f(null),b=f([]),x=_({x:0,y:0}),S=_({w:0,h:0}),{x:C,y:w}=t(),{pixelRatio:T}=o(),E=null,D=p(()=>{let e=n.color.replace(/^#/,``);e.length===3&&(e=e.split(``).map(e=>e+e).join(``));let t=Number.parseInt(e,16);return`${t>>16&255} ${t>>8&255} ${t&255}`});c(()=>{r.value&&(y.value=r.value.getContext(`2d`)),O(),I()}),l(()=>{E!==null&&window.cancelAnimationFrame(E)}),m([C,w],()=>{k()}),m(T,()=>{O()}),a(v,()=>{O()});function O(){A(),P()}function k(){if(r.value){let e=r.value.getBoundingClientRect(),{w:t,h:n}=S,i=C.value-e.left-t/2,a=w.value-e.top-n/2;i<t/2&&i>-t/2&&a<n/2&&a>-n/2&&(x.x=i,x.y=a)}}function A(){if(v.value&&r.value&&y.value){let e=v.value.offsetWidth,t=v.value.offsetHeight;if(e<=0||t<=0)return;b.value.length=0,S.w=e,S.h=t,r.value.width=S.w*T.value,r.value.height=S.h*T.value,y.value.setTransform(T.value,0,0,T.value,0,0)}}function j(){return{x:Math.floor(Math.random()*S.w),y:Math.floor(Math.random()*S.h),translateX:0,translateY:0,size:Math.floor(Math.random()*2)+1,alpha:0,targetAlpha:Number.parseFloat((Math.random()*.6+.1).toFixed(1)),dx:(Math.random()-.5)*.2,dy:(Math.random()-.5)*.2,magnetism:.1+Math.random()*4}}function M(e,t=!1){if(y.value){let{x:n,y:r,translateX:i,translateY:a,size:o,alpha:s}=e;y.value.translate(i,a),y.value.beginPath(),y.value.arc(n,r,o,0,2*Math.PI),y.value.fillStyle=`rgba(${D.value.split(` `).join(`, `)}, ${s})`,y.value.fill(),y.value.setTransform(T.value,0,0,T.value,0,0),t||b.value.push(e)}}function N(){y.value&&y.value.clearRect(0,0,S.w,S.h)}function P(){N();let e=n.quantity;for(let t=0;t<e;t++)M(j())}function F(e,t,n,r,i){let a=(e-t)*(i-r)/(n-t)+r;return a>0?a:0}function I(){N(),b.value.forEach((e,t)=>{let r=[e.x+e.translateX-e.size,S.w-e.x-e.translateX-e.size,e.y+e.translateY-e.size,S.h-e.y-e.translateY-e.size].reduce((e,t)=>Math.min(e,t)),i=Number.parseFloat(F(r,0,20,0,1).toFixed(2));i>1?(e.alpha+=.02,e.alpha>e.targetAlpha&&(e.alpha=e.targetAlpha)):e.alpha=e.targetAlpha*i,e.x+=e.dx,e.y+=e.dy,e.translateX+=(x.x/(n.staticity/e.magnetism)-e.translateX)/n.ease,e.translateY+=(x.y/(n.staticity/e.magnetism)-e.translateY)/n.ease,e.x<-e.size||e.x>S.w+e.size||e.y<-e.size||e.y>S.h+e.size?(b.value.splice(t,1),M(j())):M({...e,x:e.x,y:e.y,translateX:e.translateX,translateY:e.translateY,alpha:e.alpha},!0)}),E=window.requestAnimationFrame(I)}return(e,t)=>(u(),g(`div`,{ref_key:`canvasContainerRef`,ref:v,class:d(s(i)(`size-full`,n.class)),"aria-hidden":`true`},[h(`canvas`,{ref_key:`canvasRef`,ref:r,class:`size-full block`},null,512)],2))}}),w={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},T=x({__name:`_demo1`,setup(e){let t=S();return(e,n)=>{let r=C;return u(),g(`div`,w,[b(r,{class:`inset-0 absolute`,color:s(t).currentColorScheme===`dark`?`#FFF`:`#000`},null,8,[`color`])])}}}),E=`<script setup lang="ts">
const appSettingsStore = useAppSettingsStore()
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <FmParticlesBg
      class="inset-0 absolute"
      :color="appSettingsStore.currentColorScheme === 'dark' ? '#FFF' : '#000'"
    />
  </div>
</template>
`,D={},O={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`};function k(e,t){let n=C;return u(),g(`div`,O,[b(n,{class:`inset-0 absolute`,color:`#2563EB`,quantity:1e3,ease:100,staticity:5})])}var A=n(D,[[`render`,k]]),j=`<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <FmParticlesBg
      class="inset-0 absolute"
      color="#2563EB"
      :quantity="1000"
      :ease="100"
      :staticity="5"
    />
  </div>
</template>
`,M={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},N=x({__name:`_demo3`,setup(e){let t=S();return(e,n)=>{let r=C;return u(),g(`div`,M,[n[0]||(n[0]=h(`span`,{class:`text-2xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10`},` Fantastic-mobile 真好用 ! `,-1)),b(r,{class:`inset-0 absolute`,color:s(t).currentColorScheme===`dark`?`#FFF`:`#000`,quantity:100,ease:100,staticity:10},null,8,[`color`])])}}}),P=`<script setup lang="ts">
const appSettingsStore = useAppSettingsStore()
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <span class="text-2xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10">
      Fantastic-mobile 真好用 !
    </span>
    <FmParticlesBg
      class="inset-0 absolute"
      :color="appSettingsStore.currentColorScheme === 'dark' ? '#FFF' : '#000'"
      :quantity="100"
      :ease="100"
      :staticity="10"
    />
  </div>
</template>
`,F=x({__name:`index`,setup(t){return(t,n)=>{let i=r,a=e;return u(),v(a,{navbar:``,"navbar-start-side":`back`},{default:y(()=>[h(`div`,null,[b(i,{code:s(E)},{default:y(()=>[b(T)]),_:1},8,[`code`]),b(i,{code:s(j)},{default:y(()=>[b(A)]),_:1},8,[`code`]),b(i,{code:s(P)},{default:y(()=>[b(N)]),_:1},8,[`code`])])]),_:1})}}});export{F as default};