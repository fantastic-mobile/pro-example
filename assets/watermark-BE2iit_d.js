
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{t}from"./AppPageLayout-Dk3Kb_iP.js";import{M as n,Rt as r,S as i,n as a}from"./src-BhpFEWYq.js";import{Et as o,R as s,_ as c,d as l,dt as u,f as d,it as f,p,rt as m,v as h,y as g}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{O as _}from"./devtools-RytpElE1-EBJ-oAWQ.js";import{t as v}from"./index-Bg4HVQjX.js";var y=e(a(),1),b={class:`p-4 flex flex-col gap-4 items-center`},x=g({__name:`watermark`,setup(e){let a=_(),g=v(),x=l({get(){return a.settings.app.watermark},set(e){a.$patch(t=>{t.settings.app.watermark=e})}});function S(){g.update({content:(0,y.default)().format(`YYYY-MM-DD
HH:mm:ss`)})}function C(){g.update()}return(e,a)=>{let l=i,g=n,_=t;return s(),p(_,{navbar:``,"navbar-start-side":`back`},{default:m(()=>[d(`div`,b,[h(l,{modelValue:o(x),"onUpdate:modelValue":a[0]||(a[0]=e=>u(x)?x.value=e:null)},null,8,[`modelValue`]),f(h(g,{onClick:S},{default:m(()=>[...a[1]||(a[1]=[c(` 更新水印 `,-1)])]),_:1},512),[[r,o(x)]]),f(h(g,{onClick:C},{default:m(()=>[...a[2]||(a[2]=[c(` 重置水印 `,-1)])]),_:1},512),[[r,o(x)]])])]),_:1})}}});export{x as default};