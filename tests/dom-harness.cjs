const fs=require("node:fs"),vm=require("node:vm");
function createUI(repo, page, script, options={}) {
  const html=fs.readFileSync(repo+"/"+page,"utf8");
  const elements=new Map(), classes=new Map();
  function element(markup="") {
    const state=new Set((markup.match(/class="([^"]*)"/)||[])[1]?.split(" ").filter(Boolean)||[]);
    const attrs={},listeners={};
    const obj={textContent:"",dataset:{},hidden:/\shidden(?:>|\s|$)/.test(markup),children:[],classList:{
      toggle(c,val){const next=val===undefined?!state.has(c):val;if(next)state.add(c);else state.delete(c);return next;},
      contains(c){return state.has(c)}}, getBoundingClientRect(){return{width:400,height:700}},getContext(){return options.canvas||null},
      addEventListener(e,f){listeners[e]=f},dispatch(e){listeners[e]?.({target:obj})},
      appendChild(o){obj.children.push(o)},setAttribute(k,v){attrs[k]=String(v)},getAttribute(k){return attrs[k]},
      focus(){ctx.focused=obj},pause(){obj.paused=true}};
    return obj;
  }
  for(const tag of html.match(/<[\w-]+\b[^>]*>/g)||[]) {
    const id=tag.match(/\bid="([^"]+)"/), cls=tag.match(/\bclass="([^"]+)"/);
    if(!id&&!cls)continue;
    const el=element(tag); if(id)elements.set(id[1],el); if(cls)for(const c of cls[1].split(/\s+/))if(!classes.has(c))classes.set(c,el);
  }
  const document={hidden:false,getElementById:id=>elements.get(id),querySelector:s=>s[0]==="#"?elements.get(s.slice(1)):classes.get(s.slice(1)),createElement:()=>element(),addEventListener(){}};
  const ctx={document,matchMedia:()=>({matches:!!options.reduced,addEventListener(){}}),window:{devicePixelRatio:1,addEventListener(){}},requestAnimationFrame:()=>1,cancelAnimationFrame(){},console};
  vm.createContext(ctx);vm.runInContext(fs.readFileSync(repo+"/"+script,"utf8"),ctx);
  return{ctx,el:id=>elements.get(id),classEl:c=>classes.get(c)};
}
module.exports={createUI};
