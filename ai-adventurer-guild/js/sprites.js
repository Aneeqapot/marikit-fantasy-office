function spriteMarkup(agent){
  const extra = agent.id === "MaRiKit" || ["researcher","writer","analyst","support"].includes(agent.id)
    ? '<div class="agent-book">✦</div>' : '<div class="agent-staff"></div>';
  return `
    <div class="agent-head"><div class="agent-hair"></div><div class="agent-eye eye1"></div><div class="agent-eye eye2"></div><div class="agent-mouth"></div></div>
    <div class="agent-body"></div>
    ${extra}
    <div class="nameplate">${agent.name}</div>
    <div class="bubble-mini">...</div>
  `;
}
