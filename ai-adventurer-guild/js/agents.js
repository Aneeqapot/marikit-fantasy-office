const AgentSystem = {
  selected: "MaRiKit",

  get(id){ return AGENTS.find(a=>a.id===id); },

  setStatus(id,status){
    const a=this.get(id); if(!a)return;
    a.status=status;
    const el=World.elements.get(id);
    if(el)el.title=`${a.name}: ${status}`;
  },

  goTo(id,x,y,callback){
    this.setStatus(id,"walking");
    World.move(id,x,y,900+Math.random()*800,()=>{
      this.setStatus(id,"online");
      if(callback)callback();
    });
  },

  work(id){
    const a=this.get(id); if(!a)return;
    this.setStatus(id,"busy");
    World.state(id,"working");
    World.say(id,"Working on my current quest.",1800);
    App.log(`${a.name} started working.`);
  },

  break(id){
    const a=this.get(id); if(!a)return;
    this.setStatus(id,"idle");
    World.state(id,"");
    this.goTo(id,84+Math.random()*5,82+Math.random()*5,()=>{
      World.say(id,"I needed a little break. ☕",2200);
      App.log(`${a.name} went to the pantry.`);
    });
  },

  callMeeting(){
    App.log("Guild meeting called.");
    const seats=[
      [47,82],[53,82],[59,82],[65,82],[50,88],
      [56,88],[62,88],[68,88]
    ];
    AGENTS.slice(1,9).forEach((a,i)=>{
      this.setStatus(a.id,"walking");
      this.goTo(a.id,seats[i][0],seats[i][1],()=>{
        this.setStatus(a.id,"online");
      });
    });
    setTimeout(()=>{
      World.say("MaRiKit","Everyone, let's review the quest.",3000);
      World.effect(50,77,"✦");
    },1800);
  },

  talk(id){
    const a=this.get(id); if(!a)return;
    const others=AGENTS.filter(x=>x.id!==id);
    const target=others[Math.floor(Math.random()*others.length)];
    const tx=target.pos.x+4,ty=target.pos.y;
    this.goTo(id,tx,ty,()=>{
      const lines=DIALOGUES[id]||["Hello!"];
      const line=lines[Math.floor(Math.random()*lines.length)];
      World.say(id,line,3000);
      setTimeout(()=>{
        const reply=(DIALOGUES[target.id]||["Sounds good!"])[Math.floor(Math.random()*(DIALOGUES[target.id]?.length||1))];
        World.say(target.id,reply,3000);
        App.log(`${a.name} talked with ${target.name}.`);
      },1600);
    });
  },

  assign(id,task){
    const a=this.get(id); if(!a)return;
    a.currentTask=task;
    this.setStatus(id,"busy");
    World.say(id,`Quest accepted: ${task}`,2500);
    setTimeout(()=>this.work(id),800);
  },

  randomLife(){
    const candidates=AGENTS.filter(a=>a.id!=="MaRiKit" && a.status!=="busy");
    if(!candidates.length)return;
    const a=candidates[Math.floor(Math.random()*candidates.length)];
    const roll=Math.random();
    if(roll<.35)this.talk(a.id);
    else if(roll<.55)this.break(a.id);
    else{
      World.say(a.id,(DIALOGUES[a.id]||["Working..."])[0],1600);
    }
  }
};
