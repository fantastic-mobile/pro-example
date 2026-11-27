
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{E as t,M as n,T as r,m as i}from"./src-BhpFEWYq.js";import{t as a}from"./toast-KEBIUSXd.js";import{Et as o,R as s,Ut as c,_ as l,_t as u,dt as d,et as f,f as p,h as m,i as h,p as g,rt as _,v,y}from"./runtime-core.esm-bundler-DBOCWPoU.js";var b={class:`flex-start-center flex-wrap gap-2`},x=y({__name:`_demo1`,setup(e){let i=u(!1),a=u({closable:!0,center:!1,header:!0,footer:!0,contentHeight:``,loading:!1});f(()=>a.value.loading,e=>{e&&setTimeout(()=>{a.value.loading=!1},3e3)});function g(e,t){e===`close`?r().confirm({title:`提示`,content:`确定要关闭吗？`,onConfirm:()=>{t()}}):t()}return(e,r)=>{let u=n,f=t;return s(),m(h,null,[v(u,{onClick:r[0]||(r[0]=e=>i.value=!0)},{default:_(()=>[...r[8]||(r[8]=[l(` 打开 `,-1)])]),_:1}),v(f,{modelValue:o(i),"onUpdate:modelValue":r[7]||(r[7]=e=>d(i)?i.value=e:null),title:`标题`,description:`这里是一段描述介绍`,closable:o(a).closable,center:o(a).center,loading:o(a).loading,header:o(a).header,footer:o(a).footer,"before-close":g},{default:_(()=>[p(`div`,{class:c(o(a).contentHeight)},[p(`div`,b,[v(u,{variant:o(a).closable?`default`:`outline`,class:`w-full`,onClick:r[1]||(r[1]=e=>o(a).closable=!o(a).closable)},{default:_(()=>[...r[9]||(r[9]=[l(` 关闭按钮 `,-1)])]),_:1},8,[`variant`]),v(u,{variant:o(a).center?`default`:`outline`,class:`w-full`,onClick:r[2]||(r[2]=e=>o(a).center=!o(a).center)},{default:_(()=>[...r[10]||(r[10]=[l(` 居中显示 `,-1)])]),_:1},8,[`variant`]),v(u,{variant:o(a).header?`default`:`outline`,class:`w-full`,onClick:r[3]||(r[3]=e=>o(a).header=!o(a).header)},{default:_(()=>[...r[11]||(r[11]=[l(` 头部区域 `,-1)])]),_:1},8,[`variant`]),v(u,{variant:o(a).footer?`default`:`outline`,class:`w-full`,onClick:r[4]||(r[4]=e=>o(a).footer=!o(a).footer)},{default:_(()=>[...r[12]||(r[12]=[l(` 尾部区域 `,-1)])]),_:1},8,[`variant`]),v(u,{variant:o(a).contentHeight?`default`:`outline`,class:`w-full`,onClick:r[5]||(r[5]=e=>o(a).contentHeight=o(a).contentHeight?``:`h-400`)},{default:_(()=>[...r[13]||(r[13]=[l(` 切换内容高度 `,-1)])]),_:1},8,[`variant`]),v(u,{variant:`outline`,class:`w-full`,onClick:r[6]||(r[6]=e=>o(a).loading=!0)},{default:_(()=>[...r[14]||(r[14]=[l(` 显示加载中 `,-1)])]),_:1})])],2)]),_:1},8,[`modelValue`,`closable`,`center`,`loading`,`header`,`footer`])],64)}}}),S=`<script setup lang="ts">
const modal = ref(false)
const modalInfo = ref({
  closable: true,
  center: false,
  header: true,
  footer: true,
  contentHeight: '',
  loading: false,
})
watch(() => modalInfo.value.loading, (loading) => {
  if (loading) {
    setTimeout(() => {
      modalInfo.value.loading = false
    }, 3000)
  }
})

function handleBeforeClose(action: 'confirm' | 'cancel' | 'close', done: () => void) {
  if (action === 'close') {
    useFmModal().confirm({
      title: '提示',
      content: '确定要关闭吗？',
      onConfirm: () => {
        done()
      },
    })
  }
  else {
    done()
  }
}
<\/script>

<template>
  <FmButton @click="modal = true">
    打开
  </FmButton>
  <FmModal v-model="modal" title="标题" description="这里是一段描述介绍" :closable="modalInfo.closable" :center="modalInfo.center" :loading="modalInfo.loading" :header="modalInfo.header" :footer="modalInfo.footer" :before-close="handleBeforeClose">
    <div :class="modalInfo.contentHeight">
      <div class="flex-start-center flex-wrap gap-2">
        <FmButton :variant="modalInfo.closable ? 'default' : 'outline'" class="w-full" @click="modalInfo.closable = !modalInfo.closable">
          关闭按钮
        </FmButton>
        <FmButton :variant="modalInfo.center ? 'default' : 'outline'" class="w-full" @click="modalInfo.center = !modalInfo.center">
          居中显示
        </FmButton>
        <FmButton :variant="modalInfo.header ? 'default' : 'outline'" class="w-full" @click="modalInfo.header = !modalInfo.header">
          头部区域
        </FmButton>
        <FmButton :variant="modalInfo.footer ? 'default' : 'outline'" class="w-full" @click="modalInfo.footer = !modalInfo.footer">
          尾部区域
        </FmButton>
        <FmButton :variant="!!modalInfo.contentHeight ? 'default' : 'outline'" class="w-full" @click="modalInfo.contentHeight = !!modalInfo.contentHeight ? '' : 'h-400'">
          切换内容高度
        </FmButton>
        <FmButton variant="outline" class="w-full" @click="modalInfo.loading = true">
          显示加载中
        </FmButton>
      </div>
    </div>
  </FmModal>
</template>
`,C={class:`flex flex-wrap gap-4`},w=y({__name:`_demo2`,setup(e){function t(){r().info({title:`温馨提醒`,content:`这是 info 弹窗`,onConfirm:()=>{a().info(`你点了确定`)}})}function i(){r().success({title:`温馨提醒`,content:`这是 success 弹窗`,onConfirm:()=>{a().info(`你点了确定`)}})}function o(){r().warning({title:`温馨提醒`,content:`这是 warning 弹窗`,onConfirm:()=>{a().info(`你点了确定`)}})}function c(){r().error({title:`温馨提醒`,content:`这是 confirm 弹窗`,onConfirm:()=>{a().info(`你点了确定`)}})}function u(){r().confirm({title:`温馨提醒`,content:`这是 confirm 弹窗`,onConfirm:()=>{a().info(`你点了确定`)}})}function d(){let{update:e}=r().confirm({title:`温馨提醒`,content:`这是 confirm 弹窗`,beforeClose:(t,n)=>{t===`confirm`?e({title:`二次确认`,content:`确定要关闭吗？`,confirmButtonText:`我确定`,cancelButtonText:`我取消`,beforeClose:e=>{n()}}):n()}})}function f(){r().confirm({title:`温馨提醒`,content:`这是 confirm 弹窗`,confirmButtonText:`确认（随机成功或失败）`,beforeClose:async(e,t)=>{e===`confirm`?(await new Promise(e=>setTimeout(e,1e3)),Math.random()>.5?(a().success(`成功了！`),t()):a().error(`失败了！`)):t()}})}return(e,r)=>{let a=n;return s(),m(`div`,C,[v(a,{onClick:t},{default:_(()=>[...r[0]||(r[0]=[l(` Info `,-1)])]),_:1}),v(a,{onClick:i},{default:_(()=>[...r[1]||(r[1]=[l(` Success `,-1)])]),_:1}),v(a,{onClick:o},{default:_(()=>[...r[2]||(r[2]=[l(` Warning `,-1)])]),_:1}),v(a,{onClick:c},{default:_(()=>[...r[3]||(r[3]=[l(` Error `,-1)])]),_:1}),v(a,{onClick:u},{default:_(()=>[...r[4]||(r[4]=[l(` Confirm `,-1)])]),_:1}),v(a,{onClick:d},{default:_(()=>[...r[5]||(r[5]=[l(` Double Confirm `,-1)])]),_:1}),v(a,{onClick:f},{default:_(()=>[...r[6]||(r[6]=[l(` Confirm with promise `,-1)])]),_:1})])}}}),T=`<script setup lang="ts">
function showModalInfo() {
  useFmModal().info({
    title: '温馨提醒',
    content: '这是 info 弹窗',
    onConfirm: () => {
      useFmToast().info('你点了确定')
    },
  })
}
function showModalSuccess() {
  useFmModal().success({
    title: '温馨提醒',
    content: '这是 success 弹窗',
    onConfirm: () => {
      useFmToast().info('你点了确定')
    },
  })
}
function showModalWarning() {
  useFmModal().warning({
    title: '温馨提醒',
    content: '这是 warning 弹窗',
    onConfirm: () => {
      useFmToast().info('你点了确定')
    },
  })
}
function showModalError() {
  useFmModal().error({
    title: '温馨提醒',
    content: '这是 confirm 弹窗',
    onConfirm: () => {
      useFmToast().info('你点了确定')
    },
  })
}
function showModalConfirm() {
  useFmModal().confirm({
    title: '温馨提醒',
    content: '这是 confirm 弹窗',
    onConfirm: () => {
      useFmToast().info('你点了确定')
    },
  })
}
function showModalDoubleConfirm() {
  const { update } = useFmModal().confirm({
    title: '温馨提醒',
    content: '这是 confirm 弹窗',
    beforeClose: (action, done) => {
      if (action === 'confirm') {
        update({
          title: '二次确认',
          content: '确定要关闭吗？',
          confirmButtonText: '我确定',
          cancelButtonText: '我取消',
          beforeClose: (action) => {
            if (action === 'confirm') {
              done()
            }
            else {
              done()
            }
          },
        })
      }
      else {
        done()
      }
    },
  })
}
function showModalPromiseConfirm() {
  useFmModal().confirm({
    title: '温馨提醒',
    content: '这是 confirm 弹窗',
    confirmButtonText: '确认（随机成功或失败）',
    beforeClose: async (action, done) => {
      if (action === 'confirm') {
        await new Promise(resolve => setTimeout(resolve, 1000))
        if (Math.random() > 0.5) {
          useFmToast().success('成功了！')
          done()
        }
        else {
          useFmToast().error('失败了！')
        }
      }
      else {
        done()
      }
    },
  })
}
<\/script>

<template>
  <div class="flex flex-wrap gap-4">
    <FmButton @click="showModalInfo">
      Info
    </FmButton>
    <FmButton @click="showModalSuccess">
      Success
    </FmButton>
    <FmButton @click="showModalWarning">
      Warning
    </FmButton>
    <FmButton @click="showModalError">
      Error
    </FmButton>
    <FmButton @click="showModalConfirm">
      Confirm
    </FmButton>
    <FmButton @click="showModalDoubleConfirm">
      Double Confirm
    </FmButton>
    <FmButton @click="showModalPromiseConfirm">
      Confirm with promise
    </FmButton>
  </div>
</template>
`,E=y({__name:`index`,setup(t){return(t,n)=>{let r=i,a=e;return s(),g(a,{navbar:``,"navbar-start-side":`back`},{default:_(()=>[p(`div`,null,[v(r,{title:`弹窗`,code:o(S)},{default:_(()=>[v(x)]),_:1},8,[`code`]),v(r,{title:`对话框`,code:o(T)},{default:_(()=>[v(w)]),_:1},8,[`code`])])]),_:1})}}});export{E as default};