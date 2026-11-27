const App = {
  init(){
    World.init();
    document.getElementById("agentCount").textContent=AGENTS.length;
    this.selectAgent("MaRiKit");
    this.bind();
    this.log("Guild initialized. AI agents are online.");
    this.log("Prototype world simulation is active.");
    this.renderQuests();
    setInterval(()=>this.updateClock(),1000);
    setInterval(()=>AgentSystem.randomLife(),7000);
    this.updateClock();
  },

  selectAgent(id){
    const a=AGENTS.find(x=>x.id===id); if(!a)return;
    AgentSystem.selected=id;
    World.highlight(id);
    document.getElementById("selectedName").textContent=a.name;
    const status=document.getElementById("selectedStatus");
    status.textContent=a.status.toUpperCase();
    status.className=`status ${a.status==="busy"?"busy":a.status==="idle"?"idle":"online"}`;
    document.getElementById("agentCard").innerHTML=`
      <h2>${a.name}</h2>
      <div class="class">Lv.${a.level} · ${a.class}</div>
      <p style="color:#a99eae;font-size:10px">${this.description(a)}</p>
      <div class="statline"><span>Energy</span><b>${a.energy}%</b></div>
      <div class="bar"><i style="width:${a.energy}%"></i></div>
      <div class="statline"><span>Mood</span><b>${a.mood}</b></div>
      <div class="statline"><span>Location</span><b>${this.locationName(a)}</b></div>
      <div class="skills">${a.skills.map(s=>`<span class="skill">${s}</span>`).join("")}</div>
      <div style="margin-top:12px;font-size:10px;color:#9e93a5">Current quest</div>
      <div style="margin-top:4px;font-size:11px;color:#f1d38d">${a.currentTask||"No active quest"}</div>`;
  },

  description(a){
    const d={
      MaRiKit:"Guild Master and Priest. Orchestrates the real-world AI team.",
      researcher:"Researches information, validates sources and prepares knowledge.",
      "image-generator":"Creates visual assets, concepts and image variations.",
      "video-generator":"Creates, animates, edits and renders video assets.",
      "social-media":"Plans, writes, schedules and manages social content.",
      coder:"Builds websites, applications, automations and technical systems.",
      writer:"Creates copy, scripts, reports, emails and documents.",
      planner:"Turns goals into plans, schedules, dependencies and workflows.",
      analyst:"Turns data into reports, KPIs, comparisons and insights.",
      automation:"Connects tools, APIs, triggers and recurring processes.",
      support:"Handles customer messages, tickets, FAQs and escalation."
    };
    return d[a.id]||"Specialized AI agent.";
  },

  locationName(a){
    if(a.pos.y>78)return "Council Room";
    if(a.pos.x>78)return "Pantry";
    if(a.id==="MaRiKit")return "Main Hall";
    return a.room;
  },

  bind(){
    document.querySelectorAll(".tab").forEach(btn=>btn.onclick=()=>{
      document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab+"Tab").classList.add("active");
    });
    document.getElementById("assignBtn").onclick=()=>{
      const id=AgentSystem.selected;
      const task=prompt("What real-world task should this agent handle?");
      if(task)QuestSystem.createForAgent?.(id,task) || AgentSystem.assign(id,task);
    };
    document.getElementById("meetingBtn").onclick=()=>AgentSystem.callMeeting();
    document.getElementById("talkBtn").onclick=()=>AgentSystem.talk(AgentSystem.selected);
    document.getElementById("breakBtn").onclick=()=>AgentSystem.break(AgentSystem.selected);
    document.getElementById("createQuestBtn").onclick=()=>this.createQuest();
    document.getElementById("questInput").addEventListener("keydown",e=>{if(e.key==="Enter")this.createQuest()});
    document.getElementById("commandBtn").onclick=()=>this.command();
    document.getElementById("commandInput").addEventListener("keydown",e=>{if(e.key==="Enter")this.command()});
  },

  createQuest(){
    const input=document.getElementById("questInput");
    QuestSystem.create(input.value);
    input.value="";
  },

  command(){
    const input=document.getElementById("commandInput");
    const text=input.value.trim(); if(!text)return;
    this.log(`Guild command received: "${text}"`);
    QuestSystem.create(text);
    input.value="";
  },

  renderQuests(){
    const list=document.getElementById("questList");
    document.getElementById("questCount").textContent=QuestSystem.quests.length;
    list.innerHTML=QuestSystem.quests.length?QuestSystem.quests.map(q=>{
      const a=AGENTS.find(x=>x.id===q.agent);
      return `<div class="quest"><strong>⚔ ${q.title}</strong><small>${a.name} · ${q.status.toUpperCase()}</small></div>`;
    }).join(""):`<div class="log">No quests yet. Give the guild a real-world task.</div>`;
  },

  log(message){
    const box=document.getElementById("activityLog");
    const row=document.createElement("div");
    row.className="log";
    row.textContent=`${new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})} — ${message}`;
    box.prepend(row);
    while(box.children.length>30)box.lastChild.remove();
  },

  updateClock(){
    document.getElementById("clock").textContent=new Date().toLocaleString([],{
      weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"
    });
  }
};

window.addEventListener("DOMContentLoaded",()=>App.init());
