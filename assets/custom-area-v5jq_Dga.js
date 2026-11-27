
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,S as n}from"./src-BhpFEWYq.js";import{Et as r,R as i,U as a,_ as o,_t as s,dt as c,f as l,p as u,qt as d,rt as f,v as p,y as m}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{r as h}from"./index-Bg4HVQjX.js";import{_ as g}from"./useApi-SF8tY_yo-BDdhiIN2.js";var _={class:`p-4 flex flex-col gap-4`},v=m({__name:`custom-area`,setup(m){let v=s(!1),y=s(!1),b=[{name:`选项一`},{name:`选项二`},{name:`选项三`}];function x(e){y.value=!1,h(e.name)}let S=g();return(s,m)=>{let h=n,g=t,C=a(`van-action-sheet`),w=e;return i(),u(w,{navbar:``},{"navbar-start":f(()=>[p(h,{modelValue:r(v),"onUpdate:modelValue":m[0]||(m[0]=e=>c(v)?v.value=e:null)},null,8,[`modelValue`])]),"navbar-end":f(()=>[p(g,{size:`sm`,onClick:m[1]||(m[1]=e=>y.value=!0)},{default:f(()=>[...m[4]||(m[4]=[o(` 操作按钮 `,-1)])]),_:1}),p(C,{show:r(y),"onUpdate:show":m[2]||(m[2]=e=>c(y)?y.value=e:null),actions:b,onSelect:x},null,8,[`show`])]),default:f(()=>[l(`div`,_,[l(`div`,null,` Switch: `+d(r(v)),1),p(g,{onClick:m[3]||(m[3]=e=>r(S).back())},{default:f(()=>[...m[5]||(m[5]=[o(` 返回 `,-1)])]),_:1})])]),_:1})}}});export{v as default};