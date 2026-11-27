
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{S as t,m as n,s as r}from"./src-BhpFEWYq.js";import{s as i}from"./index-Bg4HVQjX.js";import{Et as a,R as o,_t as s,dt as c,f as l,h as u,p as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";var h={class:`flex flex-col gap-2`},g={class:`flex gap-2 items-center`},_={class:`flex gap-2 items-center`},v={class:`flex gap-2 items-center`},y={class:`flex gap-2 items-center`},b={class:`flex gap-2 items-center`},x=m({__name:`_demo1`,setup(e){let n=s(`grid`),d=s(`md`),f=s(`ellipse`),m=s(!0),x=s(`top`);return(e,s)=>{let S=i,C=t,w=r;return o(),u(`div`,h,[l(`div`,g,[s[5]||(s[5]=l(`span`,null,`图案`,-1)),p(S,{modelValue:a(n),"onUpdate:modelValue":s[0]||(s[0]=e=>c(n)?n.value=e:null),options:[{label:`grid`,value:`grid`},{label:`dot`,value:`dot`},{label:`big-dot`,value:`big-dot`}]},null,8,[`modelValue`])]),l(`div`,_,[s[6]||(s[6]=l(`span`,null,`尺寸`,-1)),p(S,{modelValue:a(d),"onUpdate:modelValue":s[1]||(s[1]=e=>c(d)?d.value=e:null),options:[{label:`xs`,value:`xs`},{label:`sm`,value:`sm`},{label:`md`,value:`md`},{label:`lg`,value:`lg`}]},null,8,[`modelValue`])]),l(`div`,v,[s[7]||(s[7]=l(`span`,null,`动画`,-1)),p(C,{modelValue:a(m),"onUpdate:modelValue":s[2]||(s[2]=e=>c(m)?m.value=e:null)},null,8,[`modelValue`])]),l(`div`,y,[s[8]||(s[8]=l(`span`,null,`方向`,-1)),p(S,{modelValue:a(x),"onUpdate:modelValue":s[3]||(s[3]=e=>c(x)?x.value=e:null),options:[{label:`top-left`,value:`top-left`},{label:`top-right`,value:`top-right`},{label:`bottom-left`,value:`bottom-left`},{label:`bottom-right`,value:`bottom-right`},{label:`top`,value:`top`},{label:`bottom`,value:`bottom`},{label:`left`,value:`left`},{label:`right`,value:`right`}]},null,8,[`modelValue`])]),l(`div`,b,[s[9]||(s[9]=l(`span`,null,`遮罩`,-1)),p(S,{modelValue:a(f),"onUpdate:modelValue":s[4]||(s[4]=e=>c(f)?f.value=e:null),options:[{label:`ellipse`,value:`ellipse`},{label:`ellipse-top`,value:`ellipse-top`},{label:`ellipse-bottom`,value:`ellipse-bottom`},{label:`ellipse-left`,value:`ellipse-left`},{label:`ellipse-right`,value:`ellipse-right`},{label:`ellipse-top-left`,value:`ellipse-top-left`},{label:`ellipse-top-right`,value:`ellipse-top-right`},{label:`ellipse-bottom-left`,value:`ellipse-bottom-left`},{label:`ellipse-bottom-right`,value:`ellipse-bottom-right`}]},null,8,[`modelValue`])]),p(w,{variant:a(n),size:a(d),animate:a(m),direction:a(x),mask:a(f),class:`h-100`},null,8,[`variant`,`size`,`animate`,`direction`,`mask`])])}}}),S=`<script setup lang="ts">
const variant = ref<'grid' | 'dot' | 'big-dot'>('grid')
const size = ref<'xs' | 'sm' | 'md' | 'lg'>('md')
const mask = ref<'ellipse' | 'ellipse-top' | 'ellipse-bottom' | 'ellipse-left' | 'ellipse-right' | 'ellipse-top-left' | 'ellipse-top-right' | 'ellipse-bottom-left' | 'ellipse-bottom-right'>('ellipse')
const animate = ref(true)
const direction = ref<'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'>('top')
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex gap-2 items-center">
      <span>图案</span>
      <FmSelect
        v-model="variant" :options="[
          { label: 'grid', value: 'grid' },
          { label: 'dot', value: 'dot' },
          { label: 'big-dot', value: 'big-dot' },
        ]"
      />
    </div>
    <div class="flex gap-2 items-center">
      <span>尺寸</span>
      <FmSelect
        v-model="size" :options="[
          { label: 'xs', value: 'xs' },
          { label: 'sm', value: 'sm' },
          { label: 'md', value: 'md' },
          { label: 'lg', value: 'lg' },
        ]"
      />
    </div>
    <div class="flex gap-2 items-center">
      <span>动画</span>
      <FmSwitch v-model="animate" />
    </div>
    <div class="flex gap-2 items-center">
      <span>方向</span>
      <FmSelect
        v-model="direction" :options="[
          { label: 'top-left', value: 'top-left' },
          { label: 'top-right', value: 'top-right' },
          { label: 'bottom-left', value: 'bottom-left' },
          { label: 'bottom-right', value: 'bottom-right' },
          { label: 'top', value: 'top' },
          { label: 'bottom', value: 'bottom' },
          { label: 'left', value: 'left' },
          { label: 'right', value: 'right' },
        ]"
      />
    </div>
    <div class="flex gap-2 items-center">
      <span>遮罩</span>
      <FmSelect
        v-model="mask" :options="[
          { label: 'ellipse', value: 'ellipse' },
          { label: 'ellipse-top', value: 'ellipse-top' },
          { label: 'ellipse-bottom', value: 'ellipse-bottom' },
          { label: 'ellipse-left', value: 'ellipse-left' },
          { label: 'ellipse-right', value: 'ellipse-right' },
          { label: 'ellipse-top-left', value: 'ellipse-top-left' },
          { label: 'ellipse-top-right', value: 'ellipse-top-right' },
          { label: 'ellipse-bottom-left', value: 'ellipse-bottom-left' },
          { label: 'ellipse-bottom-right', value: 'ellipse-bottom-right' },
        ]"
      />
    </div>
    <FmPatternBg :variant :size :animate :direction :mask class="h-100" />
  </div>
</template>
`,C=m({__name:`index`,setup(t){return(t,r)=>{let i=n,s=e;return o(),d(s,{navbar:``,"navbar-start-side":`back`},{default:f(()=>[p(i,{code:a(S)},{default:f(()=>[p(x)]),_:1},8,[`code`])]),_:1})}}});export{C as default};