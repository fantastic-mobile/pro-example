
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,b as n,m as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,_ as o,h as s,p as c,rt as l,v as u,y as d}from"./runtime-core.esm-bundler-DBOCWPoU.js";var f={class:`flex flex-col gap-2`},p=d({__name:`_demo1`,setup(e){function r(e){if(e){if(e===`loading1`)n.promise(()=>new Promise(e=>{setTimeout(e,2e3)}),{loading:`加载中`,success:()=>`加载成功`,error:()=>`加载失败`,position:`top-right`,duration:3e3});else if(e===`loading2`){let e=n.loading(`加载中`,{position:`top-right`,duration:1/0});setTimeout(()=>{n.dismiss(e),n(`Fantastic-mobile 自成一派的 H5 框架`,{description:`开箱即用，提供舒适开发体验`,position:`top-right`,duration:3e3})},2e3)}else n[e](`Fantastic-mobile 自成一派的 H5 框架`,{description:`开箱即用，提供舒适开发体验`,position:`top-right`,duration:3e3})}else n(`Fantastic-mobile 自成一派的 H5 框架`,{description:`开箱即用，提供舒适开发体验`,position:`top-right`,duration:3e3})}return(e,n)=>{let i=t;return a(),s(`div`,f,[u(i,{onClick:n[0]||(n[0]=e=>r())},{default:l(()=>[...n[7]||(n[7]=[o(` 默认 `,-1)])]),_:1}),u(i,{onClick:n[1]||(n[1]=e=>r(`success`))},{default:l(()=>[...n[8]||(n[8]=[o(` 成功 `,-1)])]),_:1}),u(i,{onClick:n[2]||(n[2]=e=>r(`error`))},{default:l(()=>[...n[9]||(n[9]=[o(` 错误 `,-1)])]),_:1}),u(i,{onClick:n[3]||(n[3]=e=>r(`info`))},{default:l(()=>[...n[10]||(n[10]=[o(` 信息 `,-1)])]),_:1}),u(i,{onClick:n[4]||(n[4]=e=>r(`warning`))},{default:l(()=>[...n[11]||(n[11]=[o(` 警告 `,-1)])]),_:1}),u(i,{onClick:n[5]||(n[5]=e=>r(`loading1`))},{default:l(()=>[...n[12]||(n[12]=[o(` 加载中 1 `,-1)])]),_:1}),u(i,{onClick:n[6]||(n[6]=e=>r(`loading2`))},{default:l(()=>[...n[13]||(n[13]=[o(` 加载中 2 `,-1)])]),_:1})])}}}),m=`<script setup lang="ts">
import { toast } from 'vue-sonner'

function showToast(type?: 'success' | 'error' | 'info' | 'warning' | 'loading1' | 'loading2') {
  if (type) {
    if (type === 'loading1') {
      toast.promise(() => new Promise((resolve) => {
        setTimeout(resolve, 2000)
      }), {
        loading: '加载中',
        success: () => '加载成功',
        error: () => '加载失败',
        position: 'top-right',
        duration: 3000,
      })
    }
    else if (type === 'loading2') {
      const loading = toast.loading('加载中', {
        position: 'top-right',
        duration: Infinity,
      })
      setTimeout(() => {
        toast.dismiss(loading)
        toast('Fantastic-mobile 自成一派的 H5 框架', {
          description: '开箱即用，提供舒适开发体验',
          position: 'top-right',
          duration: 3000,
        })
      }, 2000)
    }
    else {
      toast[type]('Fantastic-mobile 自成一派的 H5 框架', {
        description: '开箱即用，提供舒适开发体验',
        position: 'top-right',
        duration: 3000,
      })
    }
  }
  else {
    toast('Fantastic-mobile 自成一派的 H5 框架', {
      description: '开箱即用，提供舒适开发体验',
      position: 'top-right',
      duration: 3000,
    })
  }
}
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FmButton @click="showToast()">
      默认
    </FmButton>
    <FmButton @click="showToast('success')">
      成功
    </FmButton>
    <FmButton @click="showToast('error')">
      错误
    </FmButton>
    <FmButton @click="showToast('info')">
      信息
    </FmButton>
    <FmButton @click="showToast('warning')">
      警告
    </FmButton>
    <FmButton @click="showToast('loading1')">
      加载中 1
    </FmButton>
    <FmButton @click="showToast('loading2')">
      加载中 2
    </FmButton>
  </div>
</template>
`,h=d({__name:`index`,setup(t){return(t,n)=>{let o=r,s=e;return a(),c(s,{navbar:``,"navbar-start-side":`back`},{default:l(()=>[u(o,{code:i(m)},{default:l(()=>[u(p)]),_:1},8,[`code`])]),_:1})}}});export{h as default};