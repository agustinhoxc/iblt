/* ============================================================================
   IBLT — CONFIGURAÇÃO ÚNICA DOS DIAGNÓSTICOS
   ----------------------------------------------------------------------------
   Edite este arquivo UMA vez. Todos os formulários de diagnóstico
   (software, patente, desenho industrial, marca, base de dados, cultivar)
   leem estes valores. Basta manter o arquivo na MESMA pasta dos .html.
   ============================================================================ */
window.IBLT_CONFIG = {

  /* --- Contato --- */
  email:    "advogadolucasmorais@gmail.com",   // destino do botão "Enviar por e-mail"
  whatsapp: "5531998675400",         // internacional, sem +, sem espaços

  /* --- Google Sheets (onde os diagnósticos ficam guardados) ---
     URL do Web App do Google Apps Script que recebe cada diagnóstico e grava
     na planilha. Se publicar uma nova implantação, troque SÓ esta linha. */
  webAppUrl: "https://script.google.com/macros/s/AKfycbwxWQksW24v5OQGlX2fclmcYMS9kPFhOKUFHqPFiHUbd5tP4rvoQD02BHs9qp0r5dH8Bw/exec",

  /* --- Opcional: receber cada diagnóstico também por e-mail (Formspree) ---
     Deixe "" se for usar só a planilha. Se preencher, funciona em paralelo. */
  endpoint: ""   // ex.: "https://formspree.io/f/xxxxxxx"
};
