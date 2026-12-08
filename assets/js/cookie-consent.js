/* Aviso informativo: el sitio no usa cookies de seguimiento. Se muestra hasta que se cierra. */
(function(){
  try { if (localStorage.getItem('r420_aviso')) return; } catch(e){}
  const box = document.createElement('aside');
  box.className = 'cookie';
  box.innerHTML = `<p data-t="ck_text">${t('ck_text')}</p><div class="cta"><button class="btn" type="button" data-t="ck_ok">${t('ck_ok')}</button><a href="privacidad.html" data-t="ck_more">${t('ck_more')}</a></div>`;
  box.querySelector('button').onclick = () => { try { localStorage.setItem('r420_aviso','1'); } catch(e){} box.remove(); };
  document.body.appendChild(box);
})();
