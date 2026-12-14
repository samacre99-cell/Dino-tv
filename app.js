const WA = "https://wa.me/5568999812046?text=";
const categorias = [
  ["filmes", "🎬 Filmes", "Estreias e clássicos pra maratonar no sofá.", "Olá! Quero saber mais sobre os filmes da Dino TV."],
  ["series", "🍿 Séries", "Aquela série que todo mundo tá comentando, sem sair de casa.", "Olá! Quero saber mais sobre as séries da Dino TV."],
  ["futebol", "⚽ Futebol ao vivo", "Seu time em campo, ao vivo e em 4K.", "Olá! Quero assistir futebol ao vivo na Dino TV."],
  ["canais", "📺 Canais", "Canais pra todos os gostos, o dia todo.", "Olá! Quero saber mais sobre os canais da Dino TV."],
  ["infantil", "🧸 Infantil", "Desenhos e diversão segura pra criançada.", "Olá! Quero saber mais sobre o conteúdo infantil da Dino TV."],
  ["novelas", "💛 Novelas", "Sua novela favorita, capítulo a capítulo.", "Olá! Quero saber mais sobre as novelas da Dino TV."],
  ["variedades", "🎉 Variedades", "Shows, realities e entretenimento pra família toda.", "Olá! Quero saber mais sobre as variedades da Dino TV."]
];
document.getElementById("categorias").innerHTML = categorias.map(([img, titulo, texto, msg]) => `
  <article class="card">
    <img src="cat-${img}.jpg" alt="${titulo}" loading="lazy">
    <div class="card-corpo">
      <h3>${titulo}</h3>
      <p>${texto}</p>
      <a class="btn btn-wa" href="${WA}${encodeURIComponent(msg)}" target="_blank" rel="noopener">Chamar no WhatsApp</a>
    </div>
  </article>`).join("");

// Faixa de transmissão ao vivo
const faixaTexto = ' <span class="ponto-vivo"></span>AO VIVO &nbsp;•&nbsp; FUTEBOL AO VIVO EM 4K &nbsp;•&nbsp; FILMES E SÉRIES &nbsp;•&nbsp; CANAIS PRA TODA A FAMÍLIA &nbsp;•&nbsp; CHAMA NO WHATSAPP &nbsp;•&nbsp;';
document.getElementById("faixa").innerHTML = faixaTexto.repeat(4);

// Animações de entrada ao rolar
document.querySelectorAll(".secao, .card, .beneficio, .passos li").forEach(el => el.classList.add("revelar"));
const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach(el => obs.observe(el));

// Partículas douradas sutis no hero
const cv = document.getElementById("particulas"), ctx = cv.getContext("2d");
let W, H, pts = [];
function dimensiona() { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
  pts = Array.from({length: Math.min(70, W/12)}, () => ({x: Math.random()*W, y: Math.random()*H, r: Math.random()*2+0.6, v: Math.random()*0.35+0.1, o: Math.random()*0.7+0.2})); }
dimensiona(); addEventListener("resize", dimensiona);
(function anima() { ctx.clearRect(0,0,W,H);
  for (const p of pts) { ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fillStyle = `rgba(245,197,66,${p.o})`; ctx.fill();
    p.y -= p.v; if (p.y < -4) { p.y = H+4; p.x = Math.random()*W; } }
  requestAnimationFrame(anima); })();
