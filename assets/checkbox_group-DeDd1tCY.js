
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{Bt as t,Rt as n,m as r,vt as i,zt as a}from"./src-BhpFEWYq.js";import{Et as o,H as s,O as c,R as l,Ut as u,V as d,X as f,Y as p,Z as m,_t as h,d as g,dt as _,et as v,f as y,h as b,i as x,it as S,m as C,p as w,qt as T,rt as E,v as D,y as O}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as k}from"./Checkbox-DFzHeSc6.js";import{t as A}from"./Label-CI9QbEpJ.js";var j=[`dir`],M=[`tabindex`,`role`,`aria-checked`,`aria-disabled`,`onClick`,`onKeydown`],N={class:`gap-1 grid min-w-0`},P={class:`truncate`},F={key:0,class:`text-xs text-muted-foreground leading-5 font-normal`},I=O({name:`BuiltInCheckboxGroup`,__name:`index`,props:c({options:{},disabled:{type:Boolean},min:{},max:{},dir:{},class:{type:[Boolean,null,String,Object,Array]},optionClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:c([`change`],[`update:modelValue`]),setup(e,{emit:r}){let c=e,h=r,_=m(),w=f(e,`modelValue`),O=p(),I=g(()=>w.value.length);v(w,e=>{h(`change`,e)});function L(e,t){return e.id||`${O}-${t}`}function R(e,t){return e.id?e.id:typeof e.value==`string`||typeof e.value==`number`?e.value:t}function z(e){if(c.disabled||e.disabled)return!0;let t=V(e);return!!(t&&c.min!==void 0&&I.value<=c.min||!t&&c.max!==void 0&&I.value>=c.max)}function B(e){return w.value.findIndex(t=>Object.is(t,e.value))}function V(e){return B(e)>-1}function H(e,t){let n=[...w.value],r=n.findIndex(t=>Object.is(t,e.value));t?r===-1&&n.push(e.value):r>-1&&n.splice(r,1),w.value=n}function U(e,t){z(e)||H(e,t===!0)}function W(e){_.option&&!z(e)&&H(e,!V(e))}function G(e){_.option&&!z(e)&&H(e,!V(e))}return(r,f)=>(l(),b(`div`,{role:`group`,dir:e.dir,class:u(o(i)(`grid gap-3`,c.class))},[(l(!0),b(x,null,d(c.options,(e,d)=>(l(),b(`div`,{key:R(e,d),tabindex:_.option&&!z(e)?0:void 0,role:_.option?`checkbox`:void 0,"aria-checked":_.option?`${V(e)}`:void 0,"aria-disabled":_.option?`${z(e)}`:void 0,class:u(o(i)(`flex gap-2`,e.description?`items-start`:`items-center`,_.option&&`outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] rounded-xl`,c.optionClass)),onClick:t=>W(e),onKeydown:[a(t(t=>G(e),[`prevent`]),[`enter`]),a(t(t=>G(e),[`prevent`]),[`space`])]},[S(D(o(k),{id:L(e,d),"model-value":V(e),disabled:z(e),class:u(c.itemClass),"onUpdate:modelValue":t=>U(e,t)},null,8,[`id`,`model-value`,`disabled`,`class`,`onUpdate:modelValue`]),[[n,!_.option]]),D(o(A),{for:_.option?void 0:L(e,d),class:u(o(i)(`min-w-0 flex-1 cursor-pointer gap-0`,e.description?`items-start`:`items-center`,z(e)&&`cursor-not-allowed opacity-60`,c.labelClass))},{default:E(()=>[s(r.$slots,`option`,{id:L(e,d),option:e,checked:V(e),disabled:z(e)},()=>[y(`div`,N,[y(`span`,P,T(e.label),1),e.description?(l(),b(`span`,F,T(e.description),1)):C(``,!0)])])]),_:2},1032,[`for`,`class`])],42,M))),128))],10,j))}}),L={class:`gap-4 grid`},R={class:`text-sm text-muted-foreground`},z=O({__name:`_demo1`,setup(e){let t=h([`music`]),n=[{label:`阅读`,value:`reading`},{label:`音乐`,value:`music`},{label:`运动`,value:`sports`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>{let a=I;return l(),b(`div`,L,[D(a,{modelValue:o(t),"onUpdate:modelValue":i[0]||(i[0]=e=>_(t)?t.value=e:null),options:n},null,8,[`modelValue`]),D(a,{modelValue:o(t),"onUpdate:modelValue":i[1]||(i[1]=e=>_(t)?t.value=e:null),options:n,class:`flex`},null,8,[`modelValue`]),y(`div`,R,` 当前值：`+T(o(r)),1)])}}}),B=`<script setup lang="ts">
const value = ref(['music'])

const options = [
  { label: '阅读', value: 'reading' },
  { label: '音乐', value: 'music' },
  { label: '运动', value: 'sports' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FmCheckboxGroup v-model="value" :options="options" />
    <FmCheckboxGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText }}
    </div>
  </div>
</template>
`,V={class:`gap-4 grid`},H={class:`text-sm text-muted-foreground`},U=O({__name:`_demo2`,setup(e){let t=h([`dashboard`,`report`]),n=[{label:`看板订阅`,value:`dashboard`,description:`每天 8:00 推送核心经营指标。`},{label:`周报摘要`,value:`report`,description:`每周一汇总关键数据变化。`},{label:`系统告警`,value:`alarm`,description:`异常波动时立即通知处理人。`,disabled:!0}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>{let a=I;return l(),b(`div`,V,[D(a,{modelValue:o(t),"onUpdate:modelValue":i[0]||(i[0]=e=>_(t)?t.value=e:null),options:n},null,8,[`modelValue`]),y(`div`,H,` 当前值：`+T(o(r)),1)])}}}),W=`<script setup lang="ts">
const value = ref(['dashboard', 'report'])

const options = [
  {
    label: '看板订阅',
    value: 'dashboard',
    description: '每天 8:00 推送核心经营指标。',
  },
  {
    label: '周报摘要',
    value: 'report',
    description: '每周一汇总关键数据变化。',
  },
  {
    label: '系统告警',
    value: 'alarm',
    description: '异常波动时立即通知处理人。',
    disabled: true,
  },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FmCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText }}
    </div>
  </div>
</template>
`,G={class:`gap-4 grid`},K={class:`gap-1 grid min-w-0`},q={class:`flex gap-2 items-center`},J={class:`text-sm font-medium truncate`},Y={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},X={class:`text-xs text-muted-foreground leading-5`},Z={class:`text-sm text-muted-foreground`},Q=O({__name:`_demo3`,setup(e){let t=h([`focus`,`balanced`]),n=[{label:`专注模式`,value:`focus`,summary:`任务优先`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,summary:`默认体验`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,summary:`信息看板`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,r)=>{let i=I;return l(),b(`div`,G,[D(i,{modelValue:o(t),"onUpdate:modelValue":r[0]||(r[0]=e=>_(t)?t.value=e:null),options:n,class:`gap-2`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:E(({option:e,checked:t,disabled:n})=>[y(`div`,{class:u([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[y(`div`,K,[y(`div`,q,[y(`span`,J,T(e.label),1),y(`span`,Y,T(e.summary),1)]),y(`div`,X,T(e.description),1)]),y(`span`,{class:u([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},T(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),y(`div`,Z,` 当前值：`+T(o(t).join(`、`)),1)])}}}),$=`<script setup lang="ts">
const value = ref(['focus', 'balanced'])

const options = [
  {
    label: '专注模式',
    value: 'focus',
    summary: '任务优先',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    summary: '默认体验',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    summary: '信息看板',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FmCheckboxGroup
      v-model="value"
      :options="options"
      class="gap-2"
      option-class="rounded-xl border border-transparent px-1 py-1"
    >
      <template #option="{ option, checked, disabled }">
        <div
          class="px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between" :class="[
            checked ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
            disabled && 'opacity-60',
          ]"
        >
          <div class="gap-1 grid min-w-0">
            <div class="flex gap-2 items-center">
              <span class="text-sm font-medium truncate">{{ option.label }}</span>
              <span class="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                {{ option.summary }}
              </span>
            </div>
            <div class="text-xs text-muted-foreground leading-5">
              {{ option.description }}
            </div>
          </div>
          <span class="text-xs font-medium shrink-0" :class="checked ? 'text-primary' : 'text-muted-foreground'">
            {{ checked ? '已选中' : '可选择' }}
          </span>
        </div>
      </template>
    </FmCheckboxGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value.join('、') }}
    </div>
  </div>
</template>
`,ee={class:`gap-4 grid`},te={class:`text-sm text-muted-foreground`},ne=O({__name:`_demo4`,setup(e){let t=h([`dashboard`]),n=[{label:`看板订阅`,value:`dashboard`},{label:`周报摘要`,value:`report`},{label:`系统告警`,value:`alarm`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>{let a=I;return l(),b(`div`,ee,[D(a,{modelValue:o(t),"onUpdate:modelValue":i[0]||(i[0]=e=>_(t)?t.value=e:null),options:n,min:1,max:2},null,8,[`modelValue`]),y(`div`,te,` 当前值：`+T(o(r)),1),i[1]||(i[1]=y(`div`,{class:`text-xs text-muted-foreground leading-5`},` 已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。 `,-1))])}}}),re=`<script setup lang="ts">
const value = ref(['dashboard'])

const options = [
  { label: '看板订阅', value: 'dashboard' },
  { label: '周报摘要', value: 'report' },
  { label: '系统告警', value: 'alarm' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FmCheckboxGroup
      v-model="value"
      :options="options"
      :min="1"
      :max="2"
    />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText }}
    </div>
    <div class="text-xs text-muted-foreground leading-5">
      已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。
    </div>
  </div>
</template>
`,ie=O({__name:`index`,setup(t){return(t,n)=>{let i=r,a=e;return l(),w(a,{navbar:``,"navbar-start-side":`back`},{default:E(()=>[y(`div`,null,[D(i,{code:o(B)},{default:E(()=>[D(z)]),_:1},8,[`code`]),D(i,{title:`带描述和禁用态`,code:o(W)},{default:E(()=>[D(U)]),_:1},8,[`code`]),D(i,{title:`自定义选项内容`,code:o($)},{default:E(()=>[D(Q)]),_:1},8,[`code`]),D(i,{title:`最少 / 最多选择`,code:o(re)},{default:E(()=>[D(ne)]),_:1},8,[`code`])])]),_:1})}}});export{ie as default};