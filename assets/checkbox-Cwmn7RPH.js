
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{m as t,vt as n}from"./src-BhpFEWYq.js";import{Et as r,H as i,O as a,R as o,Ut as s,X as c,Y as l,_ as u,_t as d,d as f,dt as p,et as m,f as h,h as g,p as _,rt as v,v as y,y as b}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as x}from"./Label-CI9QbEpJ.js";import{t as S}from"./Checkbox-DFzHeSc6.js";var C=b({name:`BuiltInCheckbox`,__name:`index`,props:a({id:{},disabled:{type:Boolean},class:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{type:[Boolean,String,null]},modelModifiers:{}}),emits:a([`change`],[`update:modelValue`]),setup(e,{emit:t}){let a=e,u=t,d=c(e,`modelValue`),p=l(),h=f(()=>a.id||p);return m(d,e=>{u(`change`,e)}),(t,c)=>(o(),g(`div`,{class:s(r(n)(`flex-center-start gap-2`,a.class))},[y(r(S),{id:h.value,modelValue:d.value,"onUpdate:modelValue":c[0]||(c[0]=e=>d.value=e),disabled:e.disabled,class:s(a.itemClass)},null,8,[`id`,`modelValue`,`disabled`,`class`]),y(r(x),{for:h.value,class:s(r(n)(`text-sm cursor-pointer empty:hidden`,a.disabled&&`cursor-not-allowed opacity-60`,a.labelClass))},{default:v(()=>[i(t.$slots,`default`)]),_:3},8,[`for`,`class`])],2))}}),w={class:`flex gap-4`},T=b({__name:`_demo1`,setup(e){let t=d(!1);return(e,n)=>{let i=C;return o(),g(`div`,w,[y(i,{modelValue:r(t),"onUpdate:modelValue":n[0]||(n[0]=e=>p(t)?t.value=e:null)},{default:v(()=>[...n[1]||(n[1]=[u(` 同意协议 `,-1)])]),_:1},8,[`modelValue`])])}}}),E=`<script setup lang="ts">
const checked = ref(false)
<\/script>

<template>
  <div class="flex gap-4">
    <FmCheckbox v-model="checked">
      同意协议
    </FmCheckbox>
  </div>
</template>
`,D=b({__name:`_demo2`,setup(e){let t=d(`indeterminate`);return(e,n)=>{let i=C;return o(),_(i,{modelValue:r(t),"onUpdate:modelValue":n[0]||(n[0]=e=>p(t)?t.value=e:null)},{default:v(()=>[...n[1]||(n[1]=[u(` 部分选中 `,-1)])]),_:1},8,[`modelValue`])}}}),O=`<script setup lang="ts">
const checked = ref<'indeterminate' | boolean>('indeterminate')
<\/script>

<template>
  <FmCheckbox v-model="checked">
    部分选中
  </FmCheckbox>
</template>
`,k=b({__name:`index`,setup(n){return(n,i)=>{let a=t,s=e;return o(),_(s,{navbar:``,"navbar-start-side":`back`},{default:v(()=>[h(`div`,null,[y(a,{code:r(E)},{default:v(()=>[y(T)]),_:1},8,[`code`]),y(a,{title:`半选状态`,code:r(O)},{default:v(()=>[y(D)]),_:1},8,[`code`])])]),_:1})}}});export{k as default};