const QuestSystem = {
  quests: [],

  create(title){
    const text=title.trim();
    if(!text)return;
    const best=this.route(text);
    const q={
      id:crypto.randomUUID(),
      title:text,
      agent:best.id,
      status:"active",
      created:new Date()
    };
    this.quests.unshift(q);
    best.currentTask=text;
    AgentSystem.assign(best.id,text);
    App.renderQuests();
    App.log(`New quest assigned to ${best.name}: ${text}`);
    document.getElementById("questBoardText").textContent=text.slice(0,42);
  },

  route(text){
    const t=text.toLowerCase();
    const rules=[
      [["research","find","compare","competitor","information","look up"],"researcher"],
      [["image","design","graphic","logo","picture","visual"],"image-generator"],
      [["video","reel","animation","movie"],"video-generator"],
      [["social","instagram","facebook","post","caption","content calendar"],"social-media"],
      [["code","website","app","bug","github","program"],"coder"],
      [["write","article","script","email","copy","document"],"writer"],
      [["plan","schedule","calendar","workflow"],"planner"],
      [["data","analytics","report","numbers","kpi"],"analyst"],
      [["automate","automation","trigger","zap","api"],"automation"],
      [["customer","support","reply","ticket"],"support"]
    ];
    for(const [words,id] of rules) if(words.some(w=>t.includes(w))) return AGENTS.find(a=>a.id===id);
    return AGENTS.find(a=>a.id==="planner");
  }
};
