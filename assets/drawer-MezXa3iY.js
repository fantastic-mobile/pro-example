
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,k as n,m as r}from"./src-BhpFEWYq.js";import{s as i}from"./index-Bg4HVQjX.js";import{Et as a,R as o,_ as s,_t as c,dt as l,et as u,f as d,h as f,i as p,p as m,rt as h,v as g,y as _}from"./runtime-core.esm-bundler-DBOCWPoU.js";var v={class:`flex-start-center flex-wrap gap-2`},y=_({__name:`_demo1`,setup(e){let r=c(!1),m=c({side:`right`,closable:!0,header:!0,footer:!0,loading:!1});return u(()=>m.value.loading,e=>{e&&setTimeout(()=>{m.value.loading=!1},3e3)}),(e,c)=>{let u=t,_=i,y=n;return o(),f(p,null,[g(u,{onClick:c[0]||(c[0]=e=>r.value=!0)},{default:h(()=>[...c[7]||(c[7]=[s(` 打开 `,-1)])]),_:1}),g(y,{modelValue:a(r),"onUpdate:modelValue":c[6]||(c[6]=e=>l(r)?r.value=e:null),title:`标题`,description:`这里是一段描述介绍`,side:a(m).side,closable:a(m).closable,header:a(m).header,footer:a(m).footer,loading:a(m).loading},{default:h(()=>[d(`div`,v,[g(_,{modelValue:a(m).side,"onUpdate:modelValue":c[1]||(c[1]=e=>a(m).side=e),options:[{label:`左侧`,value:`left`},{label:`右侧`,value:`right`},{label:`顶部`,value:`top`},{label:`底部`,value:`bottom`}],class:`w-full`},null,8,[`modelValue`]),g(u,{variant:a(m).closable?`default`:`outline`,class:`w-full`,onClick:c[2]||(c[2]=e=>a(m).closable=!a(m).closable)},{default:h(()=>[...c[8]||(c[8]=[s(` 关闭按钮 `,-1)])]),_:1},8,[`variant`]),g(u,{variant:a(m).header?`default`:`outline`,class:`w-full`,onClick:c[3]||(c[3]=e=>a(m).header=!a(m).header)},{default:h(()=>[...c[9]||(c[9]=[s(` 头部区域 `,-1)])]),_:1},8,[`variant`]),g(u,{variant:a(m).footer?`default`:`outline`,class:`w-full`,onClick:c[4]||(c[4]=e=>a(m).footer=!a(m).footer)},{default:h(()=>[...c[10]||(c[10]=[s(` 尾部区域 `,-1)])]),_:1},8,[`variant`]),g(u,{variant:`outline`,class:`w-full`,onClick:c[5]||(c[5]=e=>a(m).loading=!0)},{default:h(()=>[...c[11]||(c[11]=[s(` 显示加载中 `,-1)])]),_:1})])]),_:1},8,[`modelValue`,`side`,`closable`,`header`,`footer`,`loading`])],64)}}}),b=`<script setup lang="ts">
const drawer = ref(false)

const drawerInfo = ref({
  side: 'right' as const,
  closable: true,
  header: true,
  footer: true,
  loading: false,
})
watch(() => drawerInfo.value.loading, (loading) => {
  if (loading) {
    setTimeout(() => {
      drawerInfo.value.loading = false
    }, 3000)
  }
})
<\/script>

<template>
  <FmButton @click="drawer = true">
    打开
  </FmButton>
  <FmDrawer v-model="drawer" title="标题" description="这里是一段描述介绍" :side="drawerInfo.side" :closable="drawerInfo.closable" :header="drawerInfo.header" :footer="drawerInfo.footer" :loading="drawerInfo.loading">
    <div class="flex-start-center flex-wrap gap-2">
      <FmSelect
        v-model="drawerInfo.side" :options="[
          { label: '左侧', value: 'left' },
          { label: '右侧', value: 'right' },
          { label: '顶部', value: 'top' },
          { label: '底部', value: 'bottom' },
        ]" class="w-full"
      />
      <FmButton :variant="drawerInfo.closable ? 'default' : 'outline'" class="w-full" @click="drawerInfo.closable = !drawerInfo.closable">
        关闭按钮
      </FmButton>
      <FmButton :variant="drawerInfo.header ? 'default' : 'outline'" class="w-full" @click="drawerInfo.header = !drawerInfo.header">
        头部区域
      </FmButton>
      <FmButton :variant="drawerInfo.footer ? 'default' : 'outline'" class="w-full" @click="drawerInfo.footer = !drawerInfo.footer">
        尾部区域
      </FmButton>
      <FmButton variant="outline" class="w-full" @click="drawerInfo.loading = true">
        显示加载中
      </FmButton>
    </div>
  </FmDrawer>
</template>
`,x=_({__name:`index`,setup(t){return(t,n)=>{let i=r,s=e;return o(),m(s,{navbar:``,"navbar-start-side":`back`},{default:h(()=>[g(i,{code:a(b)},{default:h(()=>[g(y)]),_:1},8,[`code`])]),_:1})}}});export{x as default};