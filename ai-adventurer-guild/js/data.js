const AGENTS = [
  {id:"MaRiKit",name:"MaRiKit",class:"Priest / Guild Master",level:25,room:"main",desk:null,status:"online",energy:96,mood:"focused",color:"#d9b4ef",skills:["Guild Command","Memory","Blessing","Agent Orchestration"],spriteClass:"MaRiKit",pos:{x:19,y:31}},
  {id:"researcher",name:"Researcher",class:"Sage",level:18,room:"research",desk:"ws-researcher",status:"online",energy:84,mood:"curious",skills:["Web Research","Fact Checking","Summarize","Memory"],spriteClass:"researcher",pos:{x:52,y:22}},
  {id:"image-generator",name:"Image Gen",class:"Creator Mage",level:17,room:"research",desk:"ws-image",status:"online",energy:78,mood:"creative",skills:["Generate","Edit","Upscale","Visual Concepts"],spriteClass:"image-generator",pos:{x:61,y:22}},
  {id:"video-generator",name:"Video Gen",class:"Chronomancer",level:16,room:"research",desk:"ws-video",status:"busy",energy:72,mood:"focused",skills:["Generate Video","Animate","Render","Edit"],spriteClass:"video-generator",pos:{x:71,y:22}},
  {id:"social-media",name:"Social Media",class:"Dancer / Bard",level:16,room:"creative",desk:"ws-social",status:"online",energy:88,mood:"energetic",skills:["Posts","Scheduling","Publishing","Analytics"],spriteClass:"social-media",pos:{x:52,y:42}},
  {id:"coder",name:"Coder",class:"Arcane Engineer",level:20,room:"creative",desk:"ws-coder",status:"busy",energy:67,mood:"focused",skills:["Code","Debug","Build","Deploy"],spriteClass:"coder",pos:{x:61,y:42}},
  {id:"writer",name:"Writer",class:"Royal Scribe",level:19,room:"creative",desk:"ws-writer",status:"online",energy:80,mood:"inspired",skills:["Copy","Scripts","Reports","Documents"],spriteClass:"writer",pos:{x:71,y:42}},
  {id:"planner",name:"Planner",class:"Time Mage",level:15,room:"coding",desk:"ws-planner",status:"online",energy:91,mood:"organized",skills:["Planning","Schedules","Priorities","Workflows"],spriteClass:"planner",pos:{x:10,y:75}},
  {id:"analyst",name:"Analyst",class:"Alchemist",level:15,room:"coding",desk:"ws-analyst",status:"idle",energy:75,mood:"observant",skills:["Data","Reports","KPIs","Insights"],spriteClass:"analyst",pos:{x:21,y:75}},
  {id:"automation",name:"Automation",class:"Mechanist",level:14,room:"coding",desk:"ws-automation",status:"online",energy:82,mood:"mechanical",skills:["Automations","Triggers","APIs","Schedules"],spriteClass:"automation",pos:{x:32,y:75}},
  {id:"support",name:"Support",class:"Cleric",level:14,room:"coding",desk:"ws-support",status:"online",energy:90,mood:"friendly",skills:["Customer Replies","Tickets","FAQ","Escalation"],spriteClass:"support",pos:{x:10,y:59}}
];

const DIALOGUES = {
  researcher:["I found something useful.","The research is ready.","I can verify that source.","Sending the findings now."],
  coder:["Give me the requirements.","I can build that.","The code is compiling.","I found the bug."],
  "image-generator":["The visual concept is ready.","I'll render another variation.","I need a stronger reference.","Sending the artwork."],
  "video-generator":["The render is progressing.","The timeline is ready.","I'm exporting the video.","One more pass."],
  "social-media":["The post is scheduled.","I'll prepare the next caption.","The audience data is interesting.","Campaign update ready."],
  writer:["Draft complete.","I'll turn this into a report.","The copy is ready for review.","I can polish the wording."],
  planner:["I've organized the workflow.","Let's assign the next step.","The schedule is ready.","I see the dependencies."],
  analyst:["The numbers are clear.","I found an important trend.","The report is ready.","Let's compare the results."],
  automation:["The trigger is configured.","This can run automatically.","The workflow is connected.","I'm checking the integration."],
  support:["I'll handle that request.","The customer needs a reply.","I've prepared a response.","Escalating this to the right agent."]
};
