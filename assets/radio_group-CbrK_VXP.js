
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{$ as t,A as n,At as r,Bt as i,F as a,G as o,I as s,Q as c,R as l,Rt as u,X as d,Z as f,dt as p,et as m,it as h,m as g,pt as _,q as v,st as y,tt as ee,vt as b,zt as x}from"./src-BhpFEWYq.js";import{Ct as S,Et as C,Gt as w,H as T,O as E,R as D,S as O,Ut as k,V as A,X as j,Y as te,Z as M,_t as N,d as P,dt as F,et as I,f as L,h as R,i as z,it as ne,k as B,m as V,p as H,qt as U,rt as W,v as G,y as K}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as q}from"./is-equal-DpdE2tV5.js";import{t as J}from"./Label-CI9QbEpJ.js";var Y=`radio.select`;function X(e,t,n){p(Y,n,{originalEvent:e,value:t})}var Z=K({inheritAttrs:!1,__name:`Radio`,props:{id:{type:String,required:!1},value:{type:null,required:!1},disabled:{type:Boolean,required:!1,default:!1},checked:{type:Boolean,required:!1,default:void 0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`},name:{type:String,required:!1},required:{type:Boolean,required:!1}},emits:[`update:checked`,`select`],setup(e,{emit:n}){let r=e,a=n,s=y(r,`checked`,a,{passive:r.checked===void 0}),{value:c}=S(r),{forwardRef:u,currentElement:f}=t(),p=m(f),h=d(),g=P(()=>r.id&&f.value?document.querySelector(`[for="${r.id}"]`)?.innerText:void 0);function _(e){r.disabled||X(e,r.value,e=>{a(`select`,e),e?.defaultPrevented||(s.value=!0,p.value&&e.stopPropagation())})}return(t,n)=>(D(),R(z,null,[G(C(o),B({id:e.id,ref:C(u),role:`radio`,type:e.as===`button`?`button`:void 0,as:e.as,"aria-checked":C(s)??!1,"aria-label":g.value,"as-child":e.asChild,disabled:e.disabled?``:void 0,"data-state":C(s)?`checked`:`unchecked`,"data-disabled":e.disabled?``:void 0,value:C(c),required:e.required,name:e.name},{...C(h),...t.$attrs},{onClick:i(_,[`stop`])}),{default:W(()=>[T(t.$slots,`default`,{checked:C(s)})]),_:3},16,[`id`,`type`,`as`,`aria-checked`,`aria-label`,`as-child`,`disabled`,`data-state`,`data-disabled`,`value`,`required`,`name`]),C(p)&&e.name?(D(),H(C(l),B({key:0,type:`radio`,tabindex:`-1`,value:C(c),checked:!!C(s),name:e.name,disabled:e.disabled,required:e.required},C(h)),null,16,[`value`,`checked`,`name`,`disabled`,`required`])):V(`v-if`,!0)],64))}}),[re,ie]=_(`RadioGroupRoot`),ae=K({__name:`RadioGroupRoot`,props:{modelValue:{type:null,required:!1},defaultValue:{type:null,required:!1},disabled:{type:Boolean,required:!1,default:!1},orientation:{type:String,required:!1,default:void 0},dir:{type:String,required:!1},loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1},name:{type:String,required:!1},required:{type:Boolean,required:!1,default:!1}},emits:[`update:modelValue`],setup(e,{emit:n}){let r=e,i=n,{forwardRef:a,currentElement:c}=t(),u=y(r,`modelValue`,i,{defaultValue:r.defaultValue,passive:r.modelValue===void 0}),{disabled:d,loop:f,orientation:p,name:h,required:g,dir:_}=S(r),v=ee(_),b=m(c);return ie({modelValue:u,changeModelValue:e=>{u.value=e},disabled:d,loop:f,orientation:p,name:h?.value,required:g}),(t,n)=>(D(),H(C(s),{"as-child":``,orientation:C(p),dir:C(v),loop:C(f)},{default:W(()=>[G(C(o),{ref:C(a),role:`radiogroup`,"data-disabled":C(d)?``:void 0,"as-child":e.asChild,as:e.as,"aria-orientation":C(p),"aria-required":C(g),dir:C(v)},{default:W(()=>[T(t.$slots,`default`,{modelValue:C(u)}),C(b)&&C(h)?(D(),H(C(l),{key:0,required:C(g),disabled:C(d),value:C(u),name:C(h)},null,8,[`required`,`disabled`,`value`,`name`])):V(`v-if`,!0)]),_:3},8,[`data-disabled`,`as-child`,`as`,`aria-orientation`,`aria-required`,`dir`])]),_:3},8,[`orientation`,`dir`,`loop`]))}}),[oe,se]=_(`RadioGroupItem`),ce=K({inheritAttrs:!1,__name:`RadioGroupItem`,props:{id:{type:String,required:!1},value:{type:null,required:!1},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`},name:{type:String,required:!1},required:{type:Boolean,required:!1}},emits:[`select`],setup(e,{emit:n}){let r=e,o=n,{forwardRef:s,currentElement:c}=t(),l=re(),u=P(()=>l.disabled.value||r.disabled),f=P(()=>l.required.value||r.required),p=P(()=>q(l.modelValue?.value,r.value));se({disabled:u,checked:p});let m=N(!1),g=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`];h(`keydown`,e=>{g.includes(e.key)&&(m.value=!0)}),h(`keyup`,()=>{m.value=!1});function _(){setTimeout(()=>{m.value&&c.value?.click()},0)}let v=d();return(t,n)=>(D(),H(C(a),{checked:p.value,disabled:u.value,"as-child":``,focusable:!u.value,active:p.value},{default:W(()=>[G(Z,B({...C(v),...t.$attrs,...r},{ref:C(s),checked:p.value,required:f.value,disabled:u.value,"onUpdate:checked":n[0]||(n[0]=t=>C(l).changeModelValue(e.value)),onSelect:n[1]||(n[1]=e=>o(`select`,e)),onKeydown:n[2]||(n[2]=x(i(()=>{},[`prevent`]),[`enter`])),onFocus:_}),{default:W(()=>[T(t.$slots,`default`,{checked:p.value,required:f.value,disabled:u.value})]),_:3},16,[`checked`,`required`,`disabled`])]),_:3},8,[`checked`,`disabled`,`focusable`,`active`]))}}),le=K({__name:`RadioGroupIndicator`,props:{forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`span`}},setup(e){let{forwardRef:n}=t(),r=oe();return(t,i)=>(D(),H(C(v),{present:e.forceMount||C(r).checked.value},{default:W(()=>[G(C(o),B({ref:C(n),"data-state":C(r).checked.value?`checked`:`unchecked`,"data-disabled":C(r).disabled.value?``:void 0,"as-child":e.asChild,as:e.as},t.$attrs),{default:W(()=>[T(t.$slots,`default`)]),_:3},16,[`data-state`,`data-disabled`,`as-child`,`as`])]),_:3},8,[`present`]))}}),ue=n({name:`circle`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]}),de=K({__name:`RadioGroup`,props:{modelValue:{},defaultValue:{},disabled:{type:Boolean},orientation:{},dir:{},loop:{type:Boolean},asChild:{type:Boolean},as:{type:[String,Object,Function]},name:{},required:{type:Boolean},class:{type:[Boolean,null,String,Object,Array]}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,i=t,a=r(n,`class`),o=f(a,i);return(e,t)=>(D(),H(C(ae),B({"data-slot":`radio-group`,class:C(b)(`grid gap-3`,n.class)},C(o)),{default:W(t=>[T(e.$slots,`default`,w(O(t)))]),_:3},16,[`class`]))}}),fe=K({__name:`RadioGroupItem`,props:{id:{},value:{},disabled:{type:Boolean},asChild:{type:Boolean},as:{type:[String,Object,Function]},name:{},required:{type:Boolean},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let t=e,n=r(t,`class`),i=c(n);return(e,n)=>(D(),H(C(ce),B({"data-slot":`radio-group-item`},C(i),{class:C(b)(`border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,t.class)}),{default:W(()=>[G(C(le),{"data-slot":`radio-group-indicator`,class:`flex items-center justify-center relative`},{default:W(()=>[T(e.$slots,`default`,{},()=>[G(C(ue),{class:`size-2 left-1/2 top-1/2 absolute fill-primary -translate-x-1/2 -translate-y-1/2`})])]),_:3})]),_:3},16,[`class`]))}}),pe={class:`gap-1 grid min-w-0`},me={class:`truncate`},he={key:0,class:`text-xs text-muted-foreground leading-5 font-normal`},Q=K({name:`BuiltInRadioGroup`,__name:`index`,props:E({options:{},disabled:{type:Boolean},dir:{},class:{type:[Boolean,null,String,Object,Array]},optionClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{},modelModifiers:{}}),emits:E([`change`],[`update:modelValue`]),setup(e,{emit:t}){let n=e,r=t,i=M(),a=j(e,`modelValue`),o=te();I(a,e=>{r(`change`,e)});function s(e,t){return e.id||`${o}-${t}`}function c(e,t){return e.id?e.id:typeof e.value==`string`||typeof e.value==`number`?e.value:t}function l(e){return!!(n.disabled||e.disabled)}function d(e){return Object.is(a.value,e.value)}return(t,r)=>(D(),H(C(de),{modelValue:a.value,"onUpdate:modelValue":r[0]||(r[0]=e=>a.value=e),disabled:e.disabled,dir:e.dir,class:k(n.class)},{default:W(()=>[(D(!0),R(z,null,A(n.options,(e,r)=>(D(),R(`div`,{key:c(e,r),class:k(C(b)(`flex gap-2`,e.description?`items-start`:`items-center`,n.optionClass))},[ne(G(C(fe),{id:s(e,r),value:e.value,disabled:l(e),class:k(n.itemClass)},null,8,[`id`,`value`,`disabled`,`class`]),[[u,!i.option]]),G(C(J),{for:s(e,r),class:k(C(b)(`min-w-0 flex-1 cursor-pointer gap-0`,e.description?`items-start`:`items-center`,l(e)&&`cursor-not-allowed opacity-60`))},{default:W(()=>[T(t.$slots,`option`,{id:s(e,r),option:e,checked:d(e),disabled:l(e)},()=>[L(`div`,pe,[L(`span`,me,U(e.label),1),e.description?(D(),R(`span`,he,U(e.description),1)):V(``,!0)])])]),_:2},1032,[`for`,`class`])],2))),128))]),_:3},8,[`modelValue`,`disabled`,`dir`,`class`]))}}),ge={class:`gap-4 grid`},_e={class:`text-sm text-muted-foreground`},ve=K({__name:`_demo1`,setup(e){let t=N(`comfortable`),n=[{label:`默认`,value:`default`},{label:`舒适`,value:`comfortable`},{label:`紧凑`,value:`compact`}];return(e,r)=>{let i=Q;return D(),R(`div`,ge,[G(i,{modelValue:C(t),"onUpdate:modelValue":r[0]||(r[0]=e=>F(t)?t.value=e:null),options:n},null,8,[`modelValue`]),G(i,{modelValue:C(t),"onUpdate:modelValue":r[1]||(r[1]=e=>F(t)?t.value=e:null),options:n,class:`flex`},null,8,[`modelValue`]),L(`div`,_e,` 当前值：`+U(C(t)),1)])}}}),ye=`<script setup lang="ts">
const value = ref('comfortable')

const options = [
  { label: '默认', value: 'default' },
  { label: '舒适', value: 'comfortable' },
  { label: '紧凑', value: 'compact' },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FmRadioGroup v-model="value" :options="options" />
    <FmRadioGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,be={class:`gap-4 grid`},xe={class:`text-sm text-muted-foreground`},Se=K({__name:`_demo2`,setup(e){let t=N(`growth`),n=[{label:`创业版`,value:`starter`,description:`适合 1-10 人小团队，保留核心能力。`},{label:`成长版`,value:`growth`,description:`适合多角色协作，支持审批与审计流程。`},{label:`企业版`,value:`enterprise`,description:`高级安全策略与 SSO 即将开放。`,disabled:!0}],r=P(()=>n.find(e=>e.value===t.value)?.label??``);return(e,i)=>{let a=Q;return D(),R(`div`,be,[G(a,{modelValue:C(t),"onUpdate:modelValue":i[0]||(i[0]=e=>F(t)?t.value=e:null),options:n},null,8,[`modelValue`]),L(`div`,xe,` 已选套餐：`+U(C(r)),1)])}}}),Ce=`<script setup lang="ts">
const value = ref('growth')

const options = [
  {
    label: '创业版',
    value: 'starter',
    description: '适合 1-10 人小团队，保留核心能力。',
  },
  {
    label: '成长版',
    value: 'growth',
    description: '适合多角色协作，支持审批与审计流程。',
  },
  {
    label: '企业版',
    value: 'enterprise',
    description: '高级安全策略与 SSO 即将开放。',
    disabled: true,
  },
]

const currentLabel = computed(() =>
  options.find(option => option.value === value.value)?.label ?? '',
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FmRadioGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      已选套餐：{{ currentLabel }}
    </div>
  </div>
</template>
`,we={class:`gap-4 grid`},Te={class:`gap-1 grid min-w-0`},$={class:`flex gap-2 items-center`},Ee={class:`text-sm font-medium truncate`},De={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},Oe={class:`text-xs text-muted-foreground leading-5`},ke={class:`text-sm text-muted-foreground`},Ae=K({__name:`_demo3`,setup(e){let t=N(`balanced`),n=[{label:`专注模式`,value:`focus`,badge:`录入`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,badge:`推荐`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,badge:`大屏`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,r)=>{let i=Q;return D(),R(`div`,we,[G(i,{modelValue:C(t),"onUpdate:modelValue":r[0]||(r[0]=e=>F(t)?t.value=e:null),options:n,class:`gap-2`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:W(({option:e,checked:t,disabled:n})=>[L(`div`,{class:k([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[L(`div`,Te,[L(`div`,$,[L(`span`,Ee,U(e.label),1),L(`span`,De,U(e.badge),1)]),L(`div`,Oe,U(e.description),1)]),L(`span`,{class:k([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},U(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),L(`div`,ke,` 当前值：`+U(C(t)),1)])}}}),je=`<script setup lang="ts">
const value = ref('balanced')

const options = [
  {
    label: '专注模式',
    value: 'focus',
    badge: '录入',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    badge: '推荐',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    badge: '大屏',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FmRadioGroup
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
                {{ option.badge }}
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
    </FmRadioGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,Me=K({__name:`index`,setup(t){return(t,n)=>{let r=g,i=e;return D(),H(i,{navbar:``,"navbar-start-side":`back`},{default:W(()=>[L(`div`,null,[G(r,{code:C(ye)},{default:W(()=>[G(ve)]),_:1},8,[`code`]),G(r,{title:`带描述和禁用态`,code:C(Ce)},{default:W(()=>[G(Se)]),_:1},8,[`code`]),G(r,{title:`自定义选项内容`,code:C(je)},{default:W(()=>[G(Ae)]),_:1},8,[`code`])])]),_:1})}}});export{Me as default};