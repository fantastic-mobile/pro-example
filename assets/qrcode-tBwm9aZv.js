
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,N as n,O as r,gt as i,m as a,o}from"./src-BhpFEWYq.js";import{o as s}from"./index-Bg4HVQjX.js";import{Et as c,Q as l,R as u,V as d,_ as f,_t as p,d as m,dt as h,f as g,h as _,i as v,m as y,p as b,qt as x,rt as S,v as C,y as w}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as T}from"./logo-C5oMEQ4t.js";var E={class:`flex flex-col gap-6`},D={class:`flex flex-col gap-2 items-center`},O={class:`flex flex-col gap-2 items-center`},k={class:`flex flex-col gap-2 items-center`},A=w({__name:`_demo1`,setup(e){let t=p(`https://fantastic-mobile.hurui.me`);return(e,n)=>{let r=o;return u(),_(`div`,E,[g(`div`,D,[n[0]||(n[0]=g(`span`,{class:`text-sm text-muted-foreground`},`基础二维码`,-1)),C(r,{value:c(t),size:150},null,8,[`value`])]),g(`div`,O,[n[1]||(n[1]=g(`span`,{class:`text-sm text-muted-foreground`},`带 Logo (网络图片)`,-1)),C(r,{value:c(t),size:150,logo:`https://fantastic-mobile.hurui.me/logo.png`},null,8,[`value`])]),g(`div`,k,[n[2]||(n[2]=g(`span`,{class:`text-sm text-muted-foreground`},`带 Logo (本地图片)`,-1)),C(r,{value:c(t),size:150,logo:c(T)},null,8,[`value`,`logo`])])])}}}),j=`<script setup lang="ts">
import logo from '@/assets/images/logo.png'

const qrValue = ref('https://fantastic-mobile.hurui.me')
<\/script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">基础二维码</span>
      <FmQrcode :value="qrValue" :size="150" />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">带 Logo (网络图片)</span>
      <FmQrcode
        :value="qrValue"
        :size="150"
        logo="https://fantastic-mobile.hurui.me/logo.png"
      />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">带 Logo (本地图片)</span>
      <FmQrcode
        :value="qrValue"
        :size="150"
        :logo="logo"
      />
    </div>
  </div>
</template>
`,M={class:`flex flex-col gap-4`},N={class:`flex gap-4 items-center`},P=w({__name:`_demo2`,setup(e){let n=l(`qrcodeRef`),i=p(`https://fantastic-mobile.hurui.me`);return(e,a)=>{let s=r,l=t,d=o;return u(),_(`div`,M,[g(`div`,N,[C(s,{modelValue:c(i),"onUpdate:modelValue":a[0]||(a[0]=e=>h(i)?i.value=e:null),placeholder:`输入二维码内容`,class:`w-64`},null,8,[`modelValue`]),C(l,{variant:`secondary`,onClick:a[1]||(a[1]=e=>c(n)?.download(`my-qrcode.png`))},{default:S(()=>[...a[2]||(a[2]=[f(` 下载 `,-1)])]),_:1})]),C(d,{ref_key:`qrcodeRef`,ref:n,value:c(i),size:200},null,8,[`value`])])}}}),F=`<script setup lang="ts">
const qrcodeRef = useTemplateRef('qrcodeRef')

const qrValue = ref('https://fantastic-mobile.hurui.me')
<\/script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex gap-4 items-center">
      <FmInput v-model="qrValue" placeholder="输入二维码内容" class="w-64" />
      <FmButton variant="secondary" @click="qrcodeRef?.download('my-qrcode.png')">
        下载
      </FmButton>
    </div>
    <FmQrcode
      ref="qrcodeRef"
      :value="qrValue"
      :size="200"
    />
  </div>
</template>
`,I={class:`space-y-2`},L=w({__name:`_demo3`,setup(e){let r=p(`M`),i=p(`https://fantastic-mobile.hurui.me`),a=[{label:`L`,value:`L`,desc:`7%`},{label:`M`,value:`M`,desc:`15%`},{label:`Q`,value:`Q`,desc:`25%`},{label:`H`,value:`H`,desc:`30%`}];return(e,s)=>{let l=t,p=n,m=o;return u(),_(`div`,I,[C(p,null,{default:S(()=>[(u(),_(v,null,d(a,e=>C(l,{key:e.value,variant:c(r)===e.value?`default`:`outline`,onClick:t=>r.value=e.value},{default:S(()=>[f(x(e.label),1)]),_:2},1032,[`variant`,`onClick`])),64))]),_:1}),C(m,{value:c(i),size:150,"error-correction-level":c(r)},null,8,[`value`,`error-correction-level`])])}}}),R=`<script setup lang="ts">
const errorCorrectionLevel = ref<'L' | 'M' | 'Q' | 'H'>('M')
const qrValue = ref('https://fantastic-mobile.hurui.me')

const levels = [
  { label: 'L', value: 'L' as const, desc: '7%' },
  { label: 'M', value: 'M' as const, desc: '15%' },
  { label: 'Q', value: 'Q' as const, desc: '25%' },
  { label: 'H', value: 'H' as const, desc: '30%' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FmButtonGroup>
      <FmButton
        v-for="item in levels"
        :key="item.value"
        :variant="errorCorrectionLevel === item.value ? 'default' : 'outline'"
        @click="errorCorrectionLevel = item.value"
      >
        {{ item.label }}
      </FmButton>
    </FmButtonGroup>
    <FmQrcode
      :value="qrValue"
      :size="150"
      :error-correction-level="errorCorrectionLevel"
    />
  </div>
</template>
`,z={class:`space-y-2`},B={class:`flex gap-4 items-center`},ee={class:`text-sm text-muted-foreground w-16`},V=w({__name:`_demo4`,setup(e){let t=p([200]),n=p(`https://fantastic-mobile.hurui.me`),r=m(()=>t.value[0]);return(e,i)=>{let a=s,l=o;return u(),_(`div`,z,[g(`div`,B,[C(a,{modelValue:c(t),"onUpdate:modelValue":i[0]||(i[0]=e=>h(t)?t.value=e:null),min:100,max:400,step:100,class:`w-48`},null,8,[`modelValue`]),g(`span`,ee,x(c(r))+`px`,1)]),C(l,{value:c(n),size:c(r)},null,8,[`value`,`size`])])}}}),H=`<script setup lang="ts">
const sizeValue = ref([200])
const qrValue = ref('https://fantastic-mobile.hurui.me')

const size = computed(() => sizeValue.value[0])
<\/script>

<template>
  <div class="space-y-2">
    <div class="flex gap-4 items-center">
      <FmSlider v-model="sizeValue" :min="100" :max="400" :step="100" class="w-48" />
      <span class="text-sm text-muted-foreground w-16">{{ size }}px</span>
    </div>
    <FmQrcode
      :value="qrValue"
      :size="size"
    />
  </div>
</template>
`,U={class:`flex flex-wrap gap-6`},W={class:`flex flex-col gap-2 items-center`},G={class:`flex flex-col gap-2 items-center`},K={class:`flex flex-col gap-2 items-center`},q={class:`flex flex-col gap-2 items-center`},J={class:`flex flex-col gap-2 items-center`},Y=w({__name:`_demo5`,setup(e){let t=p(`https://fantastic-mobile.hurui.me`);return(e,n)=>{let r=o;return u(),_(`div`,U,[g(`div`,W,[n[0]||(n[0]=g(`span`,{class:`text-sm text-muted-foreground`},`经典黑白`,-1)),C(r,{value:c(t),size:120,"foreground-color":`#000000`,"background-color":`#ffffff`},null,8,[`value`])]),g(`div`,G,[n[1]||(n[1]=g(`span`,{class:`text-sm text-muted-foreground`},`品牌绿色`,-1)),C(r,{value:c(t),size:120,"foreground-color":`#059669`,"background-color":`#f0fdf4`},null,8,[`value`])]),g(`div`,K,[n[2]||(n[2]=g(`span`,{class:`text-sm text-muted-foreground`},`科技蓝`,-1)),C(r,{value:c(t),size:120,"foreground-color":`#2563eb`,"background-color":`#eff6ff`},null,8,[`value`])]),g(`div`,q,[n[3]||(n[3]=g(`span`,{class:`text-sm text-muted-foreground`},`活力橙`,-1)),C(r,{value:c(t),size:120,"foreground-color":`#ea580c`,"background-color":`#fff7ed`},null,8,[`value`])]),g(`div`,J,[n[4]||(n[4]=g(`span`,{class:`text-sm text-muted-foreground`},`暗色模式`,-1)),C(r,{value:c(t),size:120,"foreground-color":`#e5e5e5`,"background-color":`#171717`},null,8,[`value`])])])}}}),X=`<script setup lang="ts">
const qrValue = ref('https://fantastic-mobile.hurui.me')
<\/script>

<template>
  <div class="flex flex-wrap gap-6">
    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">经典黑白</span>
      <FmQrcode
        :value="qrValue"
        :size="120"
        foreground-color="#000000"
        background-color="#ffffff"
      />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">品牌绿色</span>
      <FmQrcode
        :value="qrValue"
        :size="120"
        foreground-color="#059669"
        background-color="#f0fdf4"
      />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">科技蓝</span>
      <FmQrcode
        :value="qrValue"
        :size="120"
        foreground-color="#2563eb"
        background-color="#eff6ff"
      />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">活力橙</span>
      <FmQrcode
        :value="qrValue"
        :size="120"
        foreground-color="#ea580c"
        background-color="#fff7ed"
      />
    </div>

    <div class="flex flex-col gap-2 items-center">
      <span class="text-sm text-muted-foreground">暗色模式</span>
      <FmQrcode
        :value="qrValue"
        :size="120"
        foreground-color="#e5e5e5"
        background-color="#171717"
      />
    </div>
  </div>
</template>
`,Z={class:`flex flex-col gap-4`},Q={key:0,class:`text-success flex flex-col gap-1 items-center`},$={key:1,class:`text-muted-foreground flex flex-col gap-1 items-center`},te={key:2,class:`text-destructive flex flex-col gap-1 items-center`},ne=w({__name:`_demo6`,setup(e){let r=p(`loading`),a=p(`https://fantastic-mobile.hurui.me`),s=[{label:`加载中`,value:`loading`},{label:`已扫描`,value:`success`},{label:`已过期`,value:`expired`},{label:`错误`,value:`error`}];function l(e){r.value=e}return(e,p)=>{let m=t,h=n,b=i,w=o;return u(),_(`div`,Z,[C(h,null,{default:S(()=>[(u(),_(v,null,d(s,e=>C(m,{key:e.value,variant:c(r)===e.value?`default`:`outline`,onClick:t=>l(e.value)},{default:S(()=>[f(x(e.label),1)]),_:2},1032,[`variant`,`onClick`])),64))]),_:1}),C(w,{value:c(a),size:200,status:c(r)},{statusRender:S(({status:e})=>[e===`success`?(u(),_(`div`,Q,[C(b,{name:`i-mdi:check-circle`,class:`size-6`}),p[0]||(p[0]=g(`span`,{class:`text-xs`},`已扫描`,-1))])):e===`expired`?(u(),_(`div`,$,[C(b,{name:`i-mdi:clock-alert`,class:`size-6`}),p[1]||(p[1]=g(`span`,{class:`text-xs`},`二维码已过期`,-1))])):e===`error`?(u(),_(`div`,te,[C(b,{name:`i-mdi:alert-circle`,class:`size-6`}),p[2]||(p[2]=g(`span`,{class:`text-xs`},`加载失败`,-1))])):y(``,!0)]),_:1},8,[`value`,`status`])])}}}),re=`<script setup lang="ts">
const status = ref<'loading' | 'success' | 'expired' | 'error'>('loading')
const qrValue = ref('https://fantastic-mobile.hurui.me')

const statuses = [
  { label: '加载中', value: 'loading' as const },
  { label: '已扫描', value: 'success' as const },
  { label: '已过期', value: 'expired' as const },
  { label: '错误', value: 'error' as const },
]

function setStatus(s: typeof status.value) {
  status.value = s
}
<\/script>

<template>
  <div class="flex flex-col gap-4">
    <FmButtonGroup>
      <FmButton
        v-for="item in statuses"
        :key="item.value"
        :variant="status === item.value ? 'default' : 'outline'"
        @click="setStatus(item.value)"
      >
        {{ item.label }}
      </FmButton>
    </FmButtonGroup>
    <FmQrcode :value="qrValue" :size="200" :status="status">
      <template #statusRender="{ status: s }">
        <template v-if="s === 'success'">
          <div class="text-success flex flex-col gap-1 items-center">
            <FmIcon name="i-mdi:check-circle" class="size-6" />
            <span class="text-xs">已扫描</span>
          </div>
        </template>
        <template v-else-if="s === 'expired'">
          <div class="text-muted-foreground flex flex-col gap-1 items-center">
            <FmIcon name="i-mdi:clock-alert" class="size-6" />
            <span class="text-xs">二维码已过期</span>
          </div>
        </template>
        <template v-else-if="s === 'error'">
          <div class="text-destructive flex flex-col gap-1 items-center">
            <FmIcon name="i-mdi:alert-circle" class="size-6" />
            <span class="text-xs">加载失败</span>
          </div>
        </template>
      </template>
    </FmQrcode>
  </div>
</template>
`,ie=w({__name:`index`,setup(t){return(t,n)=>{let r=a,i=e;return u(),b(i,{navbar:``,"navbar-start-side":`back`},{default:S(()=>[g(`div`,null,[C(r,{code:c(j)},{default:S(()=>[C(A)]),_:1},8,[`code`]),C(r,{title:`交互式操作`,code:c(F)},{default:S(()=>[C(P)]),_:1},8,[`code`]),C(r,{title:`纠错等级`,code:c(R)},{default:S(()=>[C(L)]),_:1},8,[`code`]),C(r,{title:`尺寸设置`,code:c(H)},{default:S(()=>[C(V)]),_:1},8,[`code`]),C(r,{title:`颜色定制`,code:c(X)},{default:S(()=>[C(Y)]),_:1},8,[`code`]),C(r,{title:`状态展示`,code:c(re)},{default:S(()=>[C(ne)]),_:1},8,[`code`])])]),_:1})}}});export{ie as default};