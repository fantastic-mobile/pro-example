
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{j as t,m as n,t as r}from"./src-BhpFEWYq.js";import{Et as i,R as a,_ as o,f as s,h as c,m as l,p as u,qt as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";var h={key:0,class:`flex-center-end flex-1`},g=m({__name:`_demo1`,setup(e){let n=[{datetime:`2025/03/23`,content:`请假申请`,name:`张三`},{datetime:`2025/03/23`,content:`部门主管审批`,name:`李四`},{datetime:`2025/03/24`,content:`人事审批`,name:`王五`},{datetime:`2025/03/24`,content:`完成`}];return(e,i)=>{let o=t,m=r;return a(),u(m,{data:n},{default:f(({item:e})=>[p(o,{class:`h-full`},{header:f(()=>[s(`div`,null,d(e.content),1)]),footer:f(()=>[e.name?(a(),c(`div`,h,[s(`div`,null,`操作人：`+d(e.name),1)])):l(``,!0)]),_:2},1024)]),_:1})}}}),_=`<script setup lang="ts">
const data = [
  { datetime: '2025/03/23', content: '请假申请', name: '张三' },
  { datetime: '2025/03/23', content: '部门主管审批', name: '李四' },
  { datetime: '2025/03/24', content: '人事审批', name: '王五' },
  { datetime: '2025/03/24', content: '完成' },
]
<\/script>

<template>
  <FmTimeline :data="data">
    <template #default="{ item }">
      <FmCard class="h-full">
        <template #header>
          <div>{{ item.content }}</div>
        </template>
        <template #footer>
          <div v-if="item.name" class="flex-center-end flex-1">
            <div>操作人：{{ item.name }}</div>
          </div>
        </template>
      </FmCard>
    </template>
  </FmTimeline>
</template>
`,v={key:0,class:`flex-center-end flex-1`},y=m({__name:`_demo2`,setup(e){let n=[{datetime:`2025/03/23`,content:`请假申请`,name:`张三`},{datetime:`2025/03/23`,content:`部门主管审批`,name:`李四`},{datetime:`2025/03/24`,content:`人事审批`,name:`王五`},{datetime:`2025/03/24`,content:`完成`}];return(e,i)=>{let o=t,m=r;return a(),u(m,{data:n,merge:``},{default:f(({item:e})=>[p(o,{class:`h-full`},{header:f(()=>[s(`div`,null,d(e.content),1)]),footer:f(()=>[e.name?(a(),c(`div`,v,[s(`div`,null,`操作人：`+d(e.name),1)])):l(``,!0)]),_:2},1024)]),_:1})}}}),b=`<script setup lang="ts">
const data = [
  { datetime: '2025/03/23', content: '请假申请', name: '张三' },
  { datetime: '2025/03/23', content: '部门主管审批', name: '李四' },
  { datetime: '2025/03/24', content: '人事审批', name: '王五' },
  { datetime: '2025/03/24', content: '完成' },
]
<\/script>

<template>
  <FmTimeline :data="data" merge>
    <template #default="{ item }">
      <FmCard class="h-full">
        <template #header>
          <div>{{ item.content }}</div>
        </template>
        <template #footer>
          <div v-if="item.name" class="flex-center-end flex-1">
            <div>操作人：{{ item.name }}</div>
          </div>
        </template>
      </FmCard>
    </template>
  </FmTimeline>
</template>
`,x=m({__name:`_demo3`,setup(e){let n=[{datetime:`2022/05/08`,title:`Element Plus`,content:`4000.00`},{datetime:`2022/07/06`,title:`Element Plus`,content:`4000.00`},{datetime:`2022/08/08`,title:`Element Plus`,content:`4000.00`},{datetime:`2024/01/09`,title:`condorheroblog`,content:`100.00`},{datetime:`2024/01/12`,title:`antfu`,content:`1024.00`},{datetime:`2024/01/12`,title:`sxzz`,content:`256.00`},{datetime:`2024/02/04`,title:`Vue.js`,content:`15000.00`},{datetime:`2024/05/06`,title:`Element Plus`,content:`2000.00`},{datetime:`2024/07/17`,title:`Vxe Table`,content:`800.00`},{datetime:`2024/10/18`,title:`Element Plus`,content:`2000.00`},{datetime:`2025/02/28`,title:`hyoban`,content:`60.00`},{datetime:`2025/03/19`,title:`Element Plus`,content:`10000.00`}];return(e,i)=>{let c=t,l=r;return a(),u(l,{data:n,class:`h-100`},{default:f(({item:e})=>[p(c,null,{header:f(()=>[s(`p`,null,[i[0]||(i[0]=o(`向 `,-1)),s(`b`,null,d(e.title),1),i[1]||(i[1]=o(` 赞助`,-1))])]),default:f(()=>[s(`div`,null,d(e.content)+` 元`,1)]),_:2},1024)]),_:1})}}}),S=`<script setup lang="ts">
const data = [
  { datetime: '2022/05/08', title: 'Element Plus', content: '4000.00' },
  { datetime: '2022/07/06', title: 'Element Plus', content: '4000.00' },
  { datetime: '2022/08/08', title: 'Element Plus', content: '4000.00' },
  { datetime: '2024/01/09', title: 'condorheroblog', content: '100.00' },
  { datetime: '2024/01/12', title: 'antfu', content: '1024.00' },
  { datetime: '2024/01/12', title: 'sxzz', content: '256.00' },
  { datetime: '2024/02/04', title: 'Vue.js', content: '15000.00' },
  { datetime: '2024/05/06', title: 'Element Plus', content: '2000.00' },
  { datetime: '2024/07/17', title: 'Vxe Table', content: '800.00' },
  { datetime: '2024/10/18', title: 'Element Plus', content: '2000.00' },
  { datetime: '2025/02/28', title: 'hyoban', content: '60.00' },
  { datetime: '2025/03/19', title: 'Element Plus', content: '10000.00' },
]
<\/script>

<template>
  <FmTimeline :data="data" class="h-100">
    <template #default="{ item }">
      <FmCard>
        <template #header>
          <p>向 <b>{{ item.title }}</b> 赞助</p>
        </template>
        <div>{{ item.content }} 元</div>
      </FmCard>
    </template>
  </FmTimeline>
</template>
`,C=m({__name:`index`,setup(t){return(t,r)=>{let o=n,c=e;return a(),u(c,{navbar:``,"navbar-start-side":`back`},{default:f(()=>[s(`div`,null,[p(o,{code:i(_)},{default:f(()=>[p(g)]),_:1},8,[`code`]),p(o,{code:i(b),title:`合并时间线`},{default:f(()=>[p(y)]),_:1},8,[`code`]),p(o,{code:i(S),title:`设置高度并出现滚动条`},{default:f(()=>[p(x)]),_:1},8,[`code`])])]),_:1})}}});export{C as default};