/* INVITA XALAPA: bloque discreto al final de la invitación
 * «¿Te gustó esta invitación?» → ventana con dos opciones:
 * página de Invita Xalapa o WhatsApp de Jorge Arreola (mensaje prellenado).
 * Solo se cambian los datos de PROMO; el resto es igual en cada invitación.
 */
(function () {
  'use strict';
  var PROMO = {
    cliente: 'Allison',
    evento: 'los XV años de Allison',
    pagina: 'https://invitaxalapa.jorge-arreola-fotografia.com/',
    whatsapp: '529613805924',
    tema: {
      fondo: 'linear-gradient(180deg, rgba(248,234,226,0) 0%, #f8eae2 38%, #f3ddd4 100%)',
      texto: '#8e4c50', suave: '#9a6f6c', oro: '#c99a70',
      boton: 'linear-gradient(135deg, #b96e72, #8e4d55)', botonTexto: '#fffaf4',
      boton2Borde: '#c99a70', boton2Texto: '#8e4c50',
      tarjeta: 'linear-gradient(145deg, #fff8f3, #f8e5df)',
      tarjetaBorde: '2px solid #c99a70', velo: 'rgba(35,20,22,.58)',
      fuente: 'Georgia, "Times New Roman", serif'
    }
  };

  var t = PROMO.tema;
  var css = '' +
    '.ix-promo{grid-column:1;position:relative;z-index:2;box-sizing:border-box;width:100%;padding:26px 18px calc(30px + env(safe-area-inset-bottom));background:' + t.fondo + ';text-align:center;font-family:' + t.fuente + '}' +
    '.ix-promo-btn{display:inline-flex;flex-direction:column;align-items:center;gap:3px;max-width:100%;min-height:44px;margin:0 auto;padding:10px 18px 11px;border:0;border-top:1px solid ' + t.oro + ';border-bottom:1px solid ' + t.oro + ';background:transparent;color:' + t.texto + ';font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s}' +
    '.ix-promo-btn:hover{opacity:.8}.ix-promo-btn:focus-visible{outline:2px solid ' + t.oro + ';outline-offset:4px}' +
    '.ix-promo-q1{font-style:italic;font-size:15px;line-height:1.3;letter-spacing:.01em}' +
    '.ix-promo-q2{font-size:12px;line-height:1.35;color:' + t.suave + ';letter-spacing:.02em}' +
    '.ix-promo-cta{margin-top:3px;font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:' + t.oro + '}' +
    '.ix-promo-logo{display:block;margin:12px auto 0;padding:4px 10px;min-height:44px;border:0;background:transparent;cursor:pointer;opacity:.9;-webkit-tap-highlight-color:transparent;transition:opacity .2s,transform .2s}' +
    '.ix-promo-logo:hover{opacity:1;transform:scale(1.03)}.ix-promo-logo:focus-visible{outline:2px solid ' + t.oro + ';outline-offset:3px;border-radius:8px}' +
    '.ix-promo-logo img{display:block;width:92px;height:auto}' +
    '.ix-promo-card-logo{display:block;width:104px;height:auto;margin:0 auto 2px}' +
    '.ix-promo-firma{margin:10px 0 0;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:' + t.suave + ';opacity:.85}' +
    '.ix-promo-velo{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;background:' + t.velo + ';-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .25s}' +
    '.ix-promo-velo[hidden]{display:none}.ix-promo-velo.is-open{opacity:1}' +
    '.ix-promo-card{position:relative;box-sizing:border-box;width:min(100%,360px);padding:30px 24px 22px;border:' + t.tarjetaBorde + ';border-radius:20px;background:' + t.tarjeta + ';color:' + t.texto + ';text-align:center;font-family:' + t.fuente + ';box-shadow:0 18px 60px rgba(0,0,0,.32);transform:translateY(10px) scale(.98);transition:transform .25s}' +
    '.ix-promo-velo.is-open .ix-promo-card{transform:none}.ix-promo-card:focus{outline:none}' +
    '.ix-promo-x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:transparent;color:' + t.suave + ';font:22px/1 ' + t.fuente + ';cursor:pointer}' +
    '.ix-promo-orn{color:' + t.oro + ';font-size:13px;letter-spacing:.4em}' +
    '.ix-promo-card h2{margin:6px 0 6px;font:italic 400 21px/1.25 ' + t.fuente + '}' +
    '.ix-promo-card p{margin:0 0 18px;color:' + t.suave + ';font-size:13px;line-height:1.5}' +
    '.ix-promo-acc{display:flex;flex-direction:column;gap:10px}' +
    '.ix-promo-a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 16px;border-radius:999px;font:600 12px/1.2 ' + t.fuente + ';letter-spacing:.12em;text-transform:uppercase;text-decoration:none;cursor:pointer}' +
    '.ix-promo-a svg{width:16px;height:16px;flex:none}' +
    '.ix-promo-wa{border:1px solid ' + t.oro + ';background:' + t.boton + ';color:' + t.botonTexto + '}' +
    '.ix-promo-web{border:1px solid ' + t.boton2Borde + ';background:transparent;color:' + t.boton2Texto + '}' +
    '.ix-promo-a:focus-visible{outline:2px solid ' + t.oro + ';outline-offset:3px}' +
    '.ix-promo-pie{margin:14px 0 0 !important;font-size:10px !important;letter-spacing:.16em;text-transform:uppercase}' +
    'body.ix-promo-lock{overflow:hidden}' +
    '@media (prefers-reduced-motion:reduce){.ix-promo-velo,.ix-promo-card{transition:none}}';

  var waMsg = 'Hola, vi la invitación de ' + PROMO.evento + ' y me interesa una invitación digital.';
  var waUrl = 'https://wa.me/' + PROMO.whatsapp + '?text=' + encodeURIComponent(waMsg);
  var icoWa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.4-.9 2.2.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7.5.2.9.4 1.4.5.5.2 1.1.2 1.6.1.6-.1 1.2-.5 1.5-1 .2-.3.2-.7.1-1.1l-.3-.3z"/></svg>';
  var icoWeb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-9 9h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/></svg>';

  var velo, lastFocus;
  function abrir() {
    lastFocus = document.activeElement;
    velo.hidden = false;
    document.body.classList.add('ix-promo-lock');
    requestAnimationFrame(function () { velo.classList.add('is-open'); });
    var card = velo.querySelector('.ix-promo-card');
    try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
  }
  function cerrar() {
    velo.classList.remove('is-open');
    document.body.classList.remove('ix-promo-lock');
    setTimeout(function () { velo.hidden = true; }, 250);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* sin foco */ }
  }

  function montar() {
    if (document.getElementById('ix-promo')) return;
    var col = document.getElementById('iv-column') || document.querySelector('.iv-column');
    if (!col) return;
    var st = document.createElement('style'); st.id = 'ix-promo-css'; st.textContent = css;
    document.head.appendChild(st);

    var bloque = document.createElement('section');
    bloque.id = 'ix-promo'; bloque.className = 'ix-promo'; bloque.setAttribute('aria-label', 'Invitaciones digitales Invita Xalapa');
    bloque.innerHTML = '<button type="button" class="ix-promo-btn" aria-haspopup="dialog">' +
      '<span class="ix-promo-q1">¿Te gustó esta invitación?</span>' +
      '<span class="ix-promo-q2">¿Necesitas una invitación digital?</span>' +
      '<span class="ix-promo-cta">Cotiza la tuya</span></button>' +
      '<button type="button" class="ix-promo-logo" aria-haspopup="dialog" aria-label="Invita Xalapa · invitaciones digitales">' +
      '<img src="assets/invita-xalapa-logo.webp" alt="Invita Xalapa" width="360" height="265" loading="lazy" decoding="async"></button>';
    col.appendChild(bloque);

    velo = document.createElement('div');
    velo.className = 'ix-promo-velo'; velo.hidden = true;
    velo.setAttribute('role', 'dialog'); velo.setAttribute('aria-modal', 'true'); velo.setAttribute('aria-labelledby', 'ix-promo-t');
    velo.innerHTML = '<div class="ix-promo-card" tabindex="-1">' +
      '<button type="button" class="ix-promo-x" aria-label="Cerrar">×</button>' +
      '<img class="ix-promo-card-logo" src="assets/invita-xalapa-logo.webp" alt="Invita Xalapa" width="360" height="265" loading="lazy" decoding="async">' +
      '<h2 id="ix-promo-t">Tu invitación digital</h2>' +
      '<p>Diseños como este para bodas, XV años y bautizos. Conoce los paquetes o escríbenos.</p>' +
      '<div class="ix-promo-acc">' +
      '<a class="ix-promo-a ix-promo-web" href="' + PROMO.pagina + '" target="_blank" rel="noopener">' + icoWeb + 'Ir a la página</a>' +
      '<a class="ix-promo-a ix-promo-wa" href="' + waUrl + '" target="_blank" rel="noopener">' + icoWa + 'Ir a WhatsApp</a>' +
      '</div><p class="ix-promo-pie">Invita Xalapa · Jorge Arreola</p></div>';
    document.body.appendChild(velo);

    bloque.querySelector('.ix-promo-btn').addEventListener('click', abrir);
    bloque.querySelector('.ix-promo-logo').addEventListener('click', abrir);
    velo.querySelector('.ix-promo-x').addEventListener('click', cerrar);
    velo.addEventListener('click', function (e) { if (e.target === velo) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !velo.hidden) cerrar(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
