
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{D as t,M as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,U as o,_ as s,_t as c,dt as l,h as u,i as d,p as f,rt as p,v as m,y as h}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{t as g}from"./VanFieldPicker-RZ_uBRsU.js";var _=h({__name:`_demo1`,setup(e){let r=c(`plane`),f=c(50),h=c(`加载中...`);function _(){let{close:e}=t({type:r.value,size:f.value,text:h.value});setTimeout(()=>{e()},2e3)}return(e,t)=>{let c=g,v=o(`VanSlider`),y=o(`VanField`),b=o(`VanCellGroup`),x=o(`VanForm`),S=n;return a(),u(d,null,[m(x,null,{default:p(()=>[m(b,null,{default:p(()=>[m(c,{modelValue:i(r),"onUpdate:modelValue":t[0]||(t[0]=e=>l(r)?r.value=e:null),label:`类型`,columns:[{text:`Plane`,value:`plane`},{text:`Chase`,value:`chase`},{text:`Bounce`,value:`bounce`},{text:`Wave`,value:`wave`},{text:`Pulse`,value:`pulse`},{text:`Flow`,value:`flow`},{text:`Swing`,value:`swing`},{text:`Circle`,value:`circle`},{text:`Circle Fade`,value:`circle-fade`},{text:`Grid`,value:`grid`},{text:`Fold`,value:`fold`},{text:`Wander`,value:`wander`}]},null,8,[`modelValue`]),m(y,{label:`尺寸`},{input:p(()=>[m(v,{modelValue:i(f),"onUpdate:modelValue":t[1]||(t[1]=e=>l(f)?f.value=e:null),min:20,max:200,step:10},null,8,[`modelValue`])]),_:1}),m(y,{modelValue:i(h),"onUpdate:modelValue":t[2]||(t[2]=e=>l(h)?h.value=e:null),label:`提示文字`},null,8,[`modelValue`])]),_:1})]),_:1}),m(S,{onClick:_},{default:p(()=>[...t[3]||(t[3]=[s(` 加载 Loading（演示控制在 2 秒后关闭） `,-1)])]),_:1})],64)}}}),v=`<script setup lang="ts">
const type = ref<'plane' | 'chase' | 'bounce' | 'wave' | 'pulse' | 'flow' | 'swing' | 'circle' | 'circle-fade' | 'grid' | 'fold' | 'wander'>('plane')
const size = ref(50)
const text = ref('加载中...')

function loading() {
  // 提供 3 个参数
  const { close } = useFmLoading({
    type: type.value,
    size: size.value,
    text: text.value,
  })
  setTimeout(() => {
    close()
  }, 2000)
}
<\/script>

<template>
  <VanForm>
    <VanCellGroup>
      <VanFieldPicker
        v-model="type"
        label="类型"
        :columns="[
          { text: 'Plane', value: 'plane' },
          { text: 'Chase', value: 'chase' },
          { text: 'Bounce', value: 'bounce' },
          { text: 'Wave', value: 'wave' },
          { text: 'Pulse', value: 'pulse' },
          { text: 'Flow', value: 'flow' },
          { text: 'Swing', value: 'swing' },
          { text: 'Circle', value: 'circle' },
          { text: 'Circle Fade', value: 'circle-fade' },
          { text: 'Grid', value: 'grid' },
          { text: 'Fold', value: 'fold' },
          { text: 'Wander', value: 'wander' },
        ]"
      />
      <VanField label="尺寸">
        <template #input>
          <VanSlider v-model="size" :min="20" :max="200" :step="10" />
        </template>
      </VanField>
      <VanField v-model="text" label="提示文字" />
    </VanCellGroup>
  </VanForm>
  <FmButton @click="loading">
    加载 Loading（演示控制在 2 秒后关闭）
  </FmButton>
</template>
`,y=h({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),f(s,{navbar:``,"navbar-start-side":`back`},{default:p(()=>[m(o,{code:i(v)},{default:p(()=>[m(_)]),_:1},8,[`code`])]),_:1})}}});export{y as default};