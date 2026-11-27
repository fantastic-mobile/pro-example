
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-Dk3Kb_iP.js";import{M as t,w as n}from"./src-BhpFEWYq.js";import{R as r,_ as i,p as a,rt as o,v as s,y as c}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{_ as l,g as u}from"./useApi-SF8tY_yo-BDdhiIN2.js";import{O as d}from"./devtools-RytpElE1-EBJ-oAWQ.js";function f(){let e=u(),t=l(),n=d();function r(){t.push({name:`reload`})}function i(t){n.setCustomTitle(e.fullPath,t)}function a(){n.resetCustomTitle(e.fullPath)}return{reload:r,setCustomTitle:i,resetCustomTitle:a}}var p=c({__name:`title`,setup(c){let l=f();function u(){l.setCustomTitle(`测试标题`)}function d(){l.resetCustomTitle()}return(c,l)=>{let f=t,p=n,m=e;return r(),a(m,{navbar:``,"navbar-start-side":`back`},{default:o(()=>[s(p,{"main-class":`flex gap-2`},{default:o(()=>[s(f,{onClick:u},{default:o(()=>[...l[0]||(l[0]=[i(` 标题设置为「 测试标题 」 `,-1)])]),_:1}),s(f,{onClick:d},{default:o(()=>[...l[1]||(l[1]=[i(` 标题重置 `,-1)])]),_:1})]),_:1})]),_:1})}}});export{p as default};