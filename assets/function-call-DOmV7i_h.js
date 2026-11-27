
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{k as e,v as t}from"./runtime-core.esm-bundler-DBOCWPoU.js";import{St as n,kt as r,n as i,t as a,wt as o}from"./mount-component-uALOt5dO.js";import{n as s}from"./index-Bg4HVQjX.js";var c,l,u=e=>r(e)?e:{message:e};function d(){({instance:l}=a({setup(){let{state:n,toggle:r}=i();return()=>t(s,e(n,{"onUpdate:show":r}),null)}}))}var f={type:`danger`,color:void 0,message:``,onClose:void 0,onClick:void 0,onOpened:void 0,duration:3e3,position:void 0,className:``,lockScroll:!1,background:void 0},p=()=>{l&&l.toggle(!1)};function m(e){if(o)return l||d(),e=n({},f,u(e)),l.open(e),clearTimeout(c),e.duration>0&&(c=setTimeout(p,e.duration)),l}export{m as t};