
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{E as t,M as n,m as r}from"./src-BhpFEWYq.js";import{s as i}from"./index-Bg4HVQjX.js";import{Et as a,R as o,_ as s,_t as c,bt as l,dt as u,f as d,h as f,p,qt as m,rt as h,v as g,y as _}from"./runtime-core.esm-bundler-DBOCWPoU.js";var v=_({__name:`_demo1`,setup(e){let t=c(`1`);return(e,n)=>{let r=i;return o(),p(r,{modelValue:a(t),"onUpdate:modelValue":n[0]||(n[0]=e=>u(t)?t.value=e:null),options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`,disabled:!0},{label:`Option 3`,value:`3`}]},null,8,[`modelValue`])}}}),y=`<script setup lang="ts">
const select = ref('1')
<\/script>

<template>
  <FmSelect
    v-model="select"
    :options="[
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2', disabled: true },
      { label: 'Option 3', value: '3' },
    ]"
  />
</template>
`,b=_({__name:`_demo2`,setup(e){let t=c(`1`);return(e,n)=>{let r=i;return o(),p(r,{modelValue:a(t),"onUpdate:modelValue":n[0]||(n[0]=e=>u(t)?t.value=e:null),options:[{label:`Group 1`,options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`}]},{label:`Group 2`,options:[{label:`Option 3`,value:`3`},{label:`Option 4`,value:`4`}]}]},null,8,[`modelValue`])}}}),x=`<script setup lang="ts">
const select = ref('1')
<\/script>

<template>
  <FmSelect
    v-model="select"
    :options="[
      {
        label: 'Group 1',
        options: [
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ],
      },
      {
        label: 'Group 2',
        options: [
          { label: 'Option 3', value: '3' },
          { label: 'Option 4', value: '4' },
        ],
      },
    ]"
  />
</template>
`,S=_({__name:`_demo3`,setup(e){let t=c([]);return(e,n)=>{let r=i;return o(),p(r,{modelValue:a(t),"onUpdate:modelValue":n[0]||(n[0]=e=>u(t)?t.value=e:null),options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}],multiple:``},null,8,[`modelValue`])}}}),C=`<script setup lang="ts">
const select = ref([])
<\/script>

<template>
  <FmSelect
    v-model="select"
    :options="[
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' },
    ]"
    multiple
  />
</template>
`,w={class:`space-y-2`},T=_({__name:`_demo4`,setup(e){let t=c(`2`),n=c(`2`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,s)=>{let c=i;return o(),f(`div`,w,[g(c,{modelValue:a(t),"onUpdate:modelValue":s[0]||(s[0]=e=>u(t)?t.value=e:null),options:r,position:`popper`},null,8,[`modelValue`]),g(c,{modelValue:a(n),"onUpdate:modelValue":s[1]||(s[1]=e=>u(n)?n.value=e:null),options:r,position:`item-aligned`},null,8,[`modelValue`])])}}}),E=`<script setup lang="ts">
const popperValue = ref('2')
const itemAlignedValue = ref('2')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FmSelect
      v-model="popperValue"
      :options="options"
      position="popper"
    />
    <FmSelect
      v-model="itemAlignedValue"
      :options="options"
      position="item-aligned"
    />
  </div>
</template>
`,D={class:`flex gap-2`},O={class:`py-4 flex flex-col gap-4`},k={class:`text-sm text-muted-foreground`},A=_({__name:`_demo5`,setup(e){let r=l(!1),c=l(`shanghai`),p=[{label:`Beijing`,value:`beijing`},{label:`Shanghai`,value:`shanghai`},{label:`Shenzhen`,value:`shenzhen`}];return(e,l)=>{let _=n,v=i,y=t;return o(),f(`div`,null,[d(`div`,D,[g(_,{onClick:l[0]||(l[0]=e=>r.value=!0)},{default:h(()=>[...l[3]||(l[3]=[s(` 打开 FaModal `,-1)])]),_:1})]),g(y,{modelValue:a(r),"onUpdate:modelValue":l[2]||(l[2]=e=>u(r)?r.value=e:null),title:`FaModal 中的选择器`,description:`在模态框内容区内使用 FmSelect`,footer:!1,class:`sm:max-w-lg`,"content-class":`min-h-auto`},{default:h(()=>[d(`div`,O,[g(v,{modelValue:a(c),"onUpdate:modelValue":l[1]||(l[1]=e=>u(c)?c.value=e:null),options:p,placeholder:`请选择城市`,class:`w-full`},null,8,[`modelValue`]),d(`div`,k,` 当前值：`+m(a(c)),1)])]),_:1},8,[`modelValue`])])}}}),j=`<script setup lang="ts">
const modal = shallowRef(false)
const cityInFaModal = shallowRef('shanghai')

const options = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Shenzhen', value: 'shenzhen' },
]
<\/script>

<template>
  <div>
    <div class="flex gap-2">
      <FmButton @click="modal = true">
        打开 FaModal
      </FmButton>
    </div>
    <FmModal
      v-model="modal"
      title="FaModal 中的选择器"
      description="在模态框内容区内使用 FmSelect"
      :footer="false"
      class="sm:max-w-lg"
      content-class="min-h-auto"
    >
      <div class="py-4 flex flex-col gap-4">
        <FmSelect
          v-model="cityInFaModal"
          :options="options"
          placeholder="请选择城市"
          class="w-full"
        />
        <div class="text-sm text-muted-foreground">
          当前值：{{ cityInFaModal }}
        </div>
      </div>
    </FmModal>
  </div>
</template>
`,M=_({__name:`index`,setup(t){return(t,n)=>{let i=r,s=e;return o(),p(s,{navbar:``,"navbar-start-side":`back`},{default:h(()=>[d(`div`,null,[g(i,{code:a(y)},{default:h(()=>[g(v)]),_:1},8,[`code`]),g(i,{title:`组`,code:a(x)},{default:h(()=>[g(b)]),_:1},8,[`code`]),g(i,{title:`多选`,code:a(C)},{default:h(()=>[g(S)]),_:1},8,[`code`]),g(i,{title:`定位模式`,code:a(E)},{default:h(()=>[g(T)]),_:1},8,[`code`]),g(i,{title:`在 FaModal 里展示`,code:a(j)},{default:h(()=>[g(A)]),_:1},8,[`code`])])]),_:1})}}});export{M as default};