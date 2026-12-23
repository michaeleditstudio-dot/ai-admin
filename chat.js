(function() {
  let niche = "dental";
  const box = document.createElement("div");
  box.innerHTML = `
    <button id="ai-btn" onclick="var w=document.getElementById('ai-win');w.style.display=w.style.display==='block'?'none':'block';" style="position:fixed;bottom:24px;right:24px;z-index:999999;background:linear-gradient(135deg,#00f2fe,#4facfe);color:#050811;border:none;padding:14px 20px;border-radius:30px;font-weight:700;font-size:15px;cursor:pointer;box-shadow:0 4px 20px rgba(0,242,254,0.5);">💬 Тест ШІ-адміна</button>
    <div id="ai-win" style="display:none;position:fixed;bottom:85px;right:24px;width:350px;max-width:92vw;z-index:999999;background:#0d1326;border:1px solid #1e2a4a;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.8);font-family:sans-serif;color:#fff;">
      <div style="background:#131b33;padding:12px 15px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e2a4a;">
        <b style="font-size:14px;">⚡ Демо ШІ-адміністратор</b>
        <span onclick="document.getElementById('ai-win').style.display='none'" style="cursor:pointer;font-size:18px;color:#8a9bb8;padding:0 5px;">✕</span>
      </div>
      <div id="ai-tabs" style="display:flex;gap:4px;padding:8px;background:#090d1a;overflow-x:auto;"></div>
      <div id="ai-msgs" style="height:230px;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:14px;">
        <div style="background:#1a2442;color:#e2e8f0;padding:8px 12px;border-radius:12px;max-width:85%;">Вітаю! Оберіть нішу зверху та напишіть будь-яке питання щодо цін або запису.</div>
      </div>
      <div style="display:flex;padding:8px;background:#131b33;border-top:1px solid #1e2a4a;gap:6px;">
        <input id="ai-in" type="text" placeholder="Напишіть питання..." style="flex:1;background:#090d1a;border:1px solid #1e2a4a;border-radius:8px;padding:8px 10px;color:#fff;font-size:16px;outline:none;">
        <button id="ai-send" style="background:#00f2fe;color:#050811;border:none;border-radius:8px;padding:0 14px;font-weight:700;cursor:pointer;">➤</button>
      </div>
    </div>`;
  document.body.appendChild(box);

  const msgs = document.getElementById("ai-msgs"), inp = document.getElementById("ai-in"), tabs = document.getElementById("ai-tabs");
  const addMsg = (txt, isUser) => {
    const d = document.createElement("div");
    d.style.cssText = `padding:8px 12px;border-radius:12px;max-width:85%;line-height:1.4;${isUser ? "background:#00f2fe;color:#050811;align-self:flex-end;" : "background:#1a2442;color:#e2e8f0;align-self:flex-start;"}`;
    d.textContent = txt; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  };

  Object.entries(window.AI_NICHES || {}).forEach(([k, v]) => {
    const b = document.createElement("button");
    b.textContent = v.name;
    b.style.cssText = "background:#1a2442;color:#fff;border:1px solid #2b3a67;border-radius:8px;padding:5px 8px;font-size:12px;cursor:pointer;white-space:nowrap;";
    b.onclick = () => { niche = k; msgs.innerHTML = ""; addMsg(`Вітаю! Я ШІ-адмін (${v.name}). Запитайте ціну або запишіться!`, false); };
    tabs.appendChild(b);
  });

  const send = async () => {
    const txt = inp.value.trim(); if (!txt) return;
    inp.value = ""; addMsg(txt, true);
    const ans = window.askDemoAI ? await window.askDemoAI(niche, txt) : "Демо готове до роботи!";
    addMsg(ans, false);
  };

  document.getElementById("ai-send").onclick = send;
  inp.onkeypress = (e) => { if (e.key === "Enter") send(); };
})();
