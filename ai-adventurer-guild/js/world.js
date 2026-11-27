const World = {
  world: null,
  layer: null,
  effects: null,
  speech: null,
  elements: new Map(),

  init(){
    this.world=document.getElementById("world");
    this.layer=document.getElementById("agentsLayer");
    this.effects=document.getElementById("effectsLayer");
    this.speech=document.getElementById("speechLayer");
    AGENTS.forEach(a=>this.spawn(a));
    window.addEventListener("resize",()=>this.refreshPositions());
  },

  spawn(agent){
    const el=document.createElement("div");
    el.className=`agent ${agent.spriteClass}`;
    el.dataset.id=agent.id;
    el.innerHTML=spriteMarkup(agent);
    el.addEventListener("click",(e)=>{
      e.stopPropagation();
      App.selectAgent(agent.id);
    });
    this.layer.appendChild(el);
    this.elements.set(agent.id,el);
    this.setPosition(agent.id,agent.pos.x,agent.pos.y);
  },

  setPosition(id,x,y){
    const el=this.elements.get(id);
    if(!el)return;
    el.style.left=`${x}%`;
    el.style.top=`${y}%`;
  },

  move(id,x,y,duration=1200,cb){
    const el=this.elements.get(id);
    const agent=AGENTS.find(a=>a.id===id);
    if(!el||!agent)return;
    el.classList.add("walking");
    const startX=agent.pos.x,startY=agent.pos.y;
    const t0=performance.now();
    const step=(now)=>{
      const p=Math.min(1,(now-t0)/duration);
      const eased=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      agent.pos.x=startX+(x-startX)*eased;
      agent.pos.y=startY+(y-startY)*eased;
      this.setPosition(id,agent.pos.x,agent.pos.y);
      if(p<1)requestAnimationFrame(step);
      else{
        el.classList.remove("walking");
        if(cb)cb();
      }
    };
    requestAnimationFrame(step);
  },

  state(id,state){
    const el=this.elements.get(id); if(!el)return;
    ["walking","working","talking","celebrating"].forEach(c=>el.classList.remove(c));
    if(state)el.classList.add(state);
  },

  say(id,text,ms=2600){
    const el=this.elements.get(id); if(!el)return;
    const rect=el.getBoundingClientRect(), wr=this.world.getBoundingClientRect();
    const bubble=document.createElement("div");
    bubble.className="speech";
    bubble.textContent=text;
    bubble.style.left=`${rect.left-wr.left+10}px`;
    bubble.style.top=`${rect.top-wr.top-42}px`;
    this.speech.appendChild(bubble);
    this.state(id,"talking");
    setTimeout(()=>{bubble.remove();this.state(id,"")},ms);
  },

  effect(x,y,icon="✦"){
    const e=document.createElement("div");
    e.className="effect"; e.textContent=icon;
    e.style.left=x+"%";e.style.top=y+"%";
    this.effects.appendChild(e);
    setTimeout(()=>e.remove(),1000);
  },

  refreshPositions(){
    AGENTS.forEach(a=>this.setPosition(a.id,a.pos.x,a.pos.y));
  },

  highlight(id){
    this.elements.forEach(e=>e.classList.remove("selected"));
    this.elements.get(id)?.classList.add("selected");
  }
};
