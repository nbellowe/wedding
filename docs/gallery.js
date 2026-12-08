const viewer = document.querySelector('.album-dialog');
const links = Array.from(document.querySelectorAll('.album-photo'));
const photo = document.getElementById('viewer-photo');
const caption = document.getElementById('viewer-caption');
let position = 0;
let opener;

function showPhoto(index) {
  position = (index + links.length) % links.length;
  const link = links[position];
  photo.src = link.href;
  photo.alt = link.querySelector('img').alt;
  const title = link.parentElement.querySelector('figcaption').textContent;
  const source = link.closest('.album-art') ? 'Artwork' : 'AI sample photograph';
  caption.textContent = `${position + 1} of ${links.length} · ${title} · ${source}`;
}

if (typeof viewer.showModal === 'function') {
  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      viewer.showModal();
    });
  });
  document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
  document.getElementById('viewer-prev').addEventListener('click', () => showPhoto(position - 1));
  document.getElementById('viewer-next').addEventListener('click', () => showPhoto(position + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(position + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => opener?.focus());
}
