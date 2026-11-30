/* ============================================================================
   IBLT — LAYOUT COMPARTILHADO
   Injeta o cabeçalho, o rodapé, o botão de WhatsApp e o aviso de privacidade
   em todas as páginas. Para mudar o MENU ou o RODAPÉ, edite só este arquivo.

   O WhatsApp e o e-mail vêm de /iblt-config.js (window.IBLT_CONFIG).
   O conteúdo de cada página fica sempre no HTML da própria página.
   ============================================================================ */
(function () {
  "use strict";

  var cfg = window.IBLT_CONFIG || {};
  var WHATS = cfg.whatsapp || "5531998675400";
  var EMAIL = cfg.email || "";
  var LINKEDIN = "https://www.linkedin.com/company/iblt";
  var YOUTUBE = "https://www.youtube.com/@praticandoainovacao";

  /* Itens do menu. "chave" casa com <body data-pagina="..."> */
  var MENU = [
    { chave: "sobre",        rotulo: "Sobre o IBLT",     href: "/sobre.html" },
    { chave: "servicos",     rotulo: "Serviços",         href: "/servicos.html" },
    { chave: "casos",        rotulo: "Casos de sucesso", href: "/casos.html" },
    { chave: "diagnosticos", rotulo: "Diagnósticos",     href: "/diagnosticos.html" },
    { chave: "contato",      rotulo: "Contato",          href: "/contato.html" }
  ];

  /* Serviços listados no rodapé (os seis da home) */
  var SERVICOS_RODAPE = [
    ["Lei do Bem", "/servicos/lei-do-bem.html"],
    ["Captação de Recursos", "/servicos/captacao-de-recursos.html"],
    ["Lei de Informática", "/servicos/lei-de-informatica.html"],
    ["ICT e Centro de P&D", "/servicos/ict-e-centro-de-pd.html"],
    ["Propriedade Intelectual", "/servicos/propriedade-intelectual.html"],
    ["Sites e Aplicativos", "/servicos/sites-e-aplicativos.html"]
  ];

  var MSG_PADRAO = "Olá! Vim pelo site do IBLT e quero falar com um especialista.";
  var body = document.body;
  var pagina = body.getAttribute("data-pagina") || "";
  document.documentElement.classList.add("js");

  function wa(msg) {
    return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg || MSG_PADRAO);
  }
  function telefone() {
    var n = WHATS.replace(/^55/, "");
    return n.length === 11 ? "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7) : "+" + WHATS;
  }
  function amp(t) { return String(t).replace(/&/g, "&amp;"); }

  var SIMBOLO =
    '<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="currentColor" stroke-linecap="round" fill="none">' +
    '<line x1="60.5" y1="16" x2="66.5" y2="104" stroke-width="2.4"/><line x1="19.5" y1="56.8" x2="101.5" y2="43.2" stroke-width="2.4"/>' +
    '<line x1="66.5" y1="104" x2="77.2" y2="70.4" stroke-width="1.4"/><line x1="77.2" y1="70.4" x2="101.5" y2="43.2" stroke-width="1.4"/></g>' +
    '<g fill="currentColor"><circle cx="66.5" cy="104" r="5.8"/><circle cx="19.5" cy="56.8" r="5"/><circle cx="60.5" cy="16" r="4.5"/>' +
    '<circle cx="101.5" cy="43.2" r="3.9"/><circle cx="77.2" cy="70.4" r="2.9"/></g></svg>';
  var ICO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.69 5.514l-.999 3.648 3.808-.999zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>';

  function marca() {
    return '<a class="ib-marca" href="/" aria-label="IBLT — página inicial">' + SIMBOLO +
      '<span><span class="ib-marca-nome">IBLT</span><span class="ib-marca-sub">Liderança Tecnológica</span></span></a>';
  }

  /* ---------- cabeçalho ---------- */
  function cabecalho() {
    var alvo = document.getElementById("iblt-header");
    if (!alvo) return;
    var itens = MENU.map(function (m) {
      return '<a class="ib-item" href="' + m.href + '"' + (m.chave === pagina ? ' aria-current="page"' : "") + ">" + m.rotulo + "</a>";
    }).join("");
    alvo.innerHTML =
      '<a class="ib-pular" href="#conteudo">Pular para o conteúdo</a>' +
      '<div class="ib-header"><div class="ib-wrap">' + marca() +
      '<button class="ib-menu-botao" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="ib-menu">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '<nav class="ib-menu" id="ib-menu" aria-label="Principal">' + itens +
      '<a class="ib-botao ib-no-menu" href="' + wa() + '" target="_blank" rel="noopener">Falar com especialista</a>' +
      "</nav></div></div>";
    alvo.style.display = "contents";
    var botao = alvo.querySelector(".ib-menu-botao");
    var menu = alvo.querySelector(".ib-menu");
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("ib-aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
      botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      body.style.overflow = aberto ? "hidden" : "";
    });
  }

  /* ---------- rodapé, WhatsApp flutuante ---------- */
  function rodape() {
    var alvo = document.getElementById("iblt-footer");
    if (!alvo) return;
    var nav = [["Início", "/"]].concat(MENU.map(function (m) { return [m.rotulo, m.href]; }));
    function lista(pares) {
      return pares.map(function (p) { return '<li><a href="' + p[1] + '">' + amp(p[0]) + "</a></li>"; }).join("");
    }
    var msg = body.getAttribute("data-wa") || MSG_PADRAO;
    alvo.innerHTML =
      '<footer class="ib-footer"><div class="ib-wrap"><div class="ib-footer-grade">' +
      "<div>" + marca() + "<p>IBLT — Instituto Brasileiro de Liderança Tecnológica. Onde universidade, empresa e governo se encontram, a inovação vira resultado.</p></div>" +
      "<div><h2>Navegação</h2><ul>" + lista(nav) + "</ul></div>" +
      "<div><h2>Serviços</h2><ul>" + lista(SERVICOS_RODAPE) + '<li><a href="/servicos.html">Ver todos</a></li></ul></div>' +
      "<div><h2>Contato</h2><ul>" +
      '<li><a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp ' + telefone() + "</a></li>" +
      (EMAIL ? '<li><a href="mailto:' + EMAIL + '">' + EMAIL + "</a></li>" : "") +
      '<li><a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a></li>' +
      '<li><a href="' + YOUTUBE + '" target="_blank" rel="noopener">YouTube · Praticando a Inovação</a></li>' +
      "<li>Belo Horizonte, MG</li></ul></div>" +
      "</div>" +
      '<div class="ib-footer-fim"><span>© ' + new Date().getFullYear() + " IBLT — CNPJ 59.053.393/0001-44</span>" +
      '<a href="/privacidade.html">Política de Privacidade</a>' +
      "<span>Os diagnósticos deste site são orientativos e não substituem análise técnica ou jurídica individual.</span></div>" +
      "</div></footer>" +
      '<a class="ib-wa" href="' + wa(msg) + '" target="_blank" rel="noopener" aria-label="Falar com o IBLT no WhatsApp">' + ICO_WA + "</a>";
  }

  /* ---------- aviso de privacidade (uma vez) ---------- */
  function aviso() {
    var visto = false;
    try { visto = localStorage.getItem("iblt_aviso_ok") === "1"; } catch (e) {}
    if (visto || pagina === "privacidade") return;
    var el = document.createElement("div");
    el.className = "ib-aviso";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Aviso de privacidade");
    el.innerHTML = '<div class="ib-wrap"><p><strong>Este site não usa cookies de publicidade nem rastreadores.</strong> ' +
      "Guardamos só uma preferência no seu navegador para não mostrar este aviso de novo. " +
      '<a href="/privacidade.html">Ler a Política de Privacidade</a></p>' +
      '<button class="ib-botao" type="button">Entendi</button></div>';
    body.appendChild(el);
    el.querySelector("button").addEventListener("click", function () {
      try { localStorage.setItem("iblt_aviso_ok", "1"); } catch (e) {}
      el.remove();
    });
  }

  /* ---------- links com data-wa / data-email ---------- */
  function ligarContatos() {
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.href = wa(a.getAttribute("data-wa"));
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("a[data-email]").forEach(function (a) {
      if (!EMAIL) return;
      a.href = "mailto:" + EMAIL + (a.getAttribute("data-email") ? "?subject=" + encodeURIComponent(a.getAttribute("data-email")) : "");
      if (a.hasAttribute("data-email-texto")) a.textContent = EMAIL;
    });
    document.querySelectorAll("[data-telefone]").forEach(function (e) { e.textContent = telefone(); });
  }

  /* ---------- filtro da grade de serviços ---------- */
  function filtro() {
    var botoes = document.querySelectorAll(".filtro button");
    if (!botoes.length) return;
    botoes.forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-filtro");
        botoes.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        document.querySelectorAll(".card-servico").forEach(function (c) {
          c.hidden = !(cat === "todos" || c.getAttribute("data-categoria") === cat);
        });
      });
    });
  }

  /* ---------- formulário de contato: monta a mensagem e abre o WhatsApp ---------- */
  function formulario() {
    var f = document.getElementById("form-contato");
    if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nome = f.nome.value.trim();
      var erro = document.getElementById("erro-nome");
      if (!nome) { erro.style.display = "block"; f.nome.focus(); return; }
      erro.style.display = "none";
      var empresa = f.empresa.value.trim(), assunto = f.assunto.value, msg = f.mensagem.value.trim();
      var texto = "Olá! Sou " + nome + (empresa ? ", da " + empresa : "") + "." +
        (assunto ? " Assunto: " + assunto + "." : "") + (msg ? " " + msg : "");
      window.open(wa(texto), "_blank", "noopener");
    });
  }

  /* ---------- revelação suave ao rolar ---------- */
  function revelar() {
    var itens = document.querySelectorAll(".revela");
    if (!itens.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      itens.forEach(function (i) { i.classList.add("visto"); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    itens.forEach(function (i) { io.observe(i); });
  }

  cabecalho();
  rodape();
  ligarContatos();
  filtro();
  formulario();
  revelar();
  aviso();
})();
