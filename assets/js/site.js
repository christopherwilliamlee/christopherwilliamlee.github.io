// site.js — página inicial e página do livro

// Ano no rodapé
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Vídeo do YouTube: mostra só a capa e carrega o player quando a pessoa clica.
// Usa youtube-nocookie.com, que não grava cookies antes do play.
document.querySelectorAll('.video[data-video-id]').forEach((btn) => {
  const id = btn.dataset.videoId;
  const thumb = btn.querySelector('.video-thumb');
  if (thumb) thumb.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    iframe.title = btn.dataset.videoTitle || 'Vídeo do YouTube';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    const frame = document.createElement('div');
    frame.className = 'video-frame';
    frame.append(iframe);
    btn.replaceWith(frame);
  }, { once: true });
});

// Botão "voltar ao topo"
const topBtn = document.getElementById('btn-top');
if (topBtn) {
  const toggle = () => topBtn.classList.toggle('show', window.scrollY > 600);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0 }));
}
