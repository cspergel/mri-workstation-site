const tabs = document.querySelector('.viewer__tabs');
const views = Array.from(tabs.querySelectorAll('button'), (tab) => ({
  tab,
  panel: document.getElementById(tab.getAttribute('aria-controls')),
}));

function selectView(index) {
  views.forEach(({ tab, panel }, position) => {
    const selected = index === position;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panel.hidden = !selected;
  });
}

tabs.setAttribute('role', 'tablist');
tabs.setAttribute('aria-label', 'Demo study views');
views.forEach(({ tab, panel }, index) => {
  tab.setAttribute('role', 'tab');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => selectView(index));
  tab.addEventListener('keydown', (event) => {
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (index - 1 + views.length) % views.length; break;
      case 'ArrowRight': next = (index + 1) % views.length; break;
      case 'Home': next = 0; break;
      case 'End': next = views.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectView(next);
    views[next].tab.focus();
  });
});
selectView(0);
tabs.hidden = false;

const rotate = document.querySelector('.anatomy__rotate');
const label = rotate.querySelector('.anatomy__button-label');
const poster = document.querySelector('.anatomy__poster');
const film = document.querySelector('.anatomy__film');
const status = document.querySelector('.anatomy__status');

// Load the turntable only when a visitor asks to see it.
rotate.hidden = false;
rotate.addEventListener('click', async () => {
  if (!film.paused) {
    film.pause();
    label.textContent = 'Rotate anatomy';
    return;
  }

  status.textContent = '';
  if (!film.hasAttribute('src')) film.src = './media/peel-film.mp4';
  try {
    await film.play();
    film.hidden = false;
    poster.classList.add('visually-hidden');
    if (!film.paused) label.textContent = 'Pause rotation';
  } catch (error) {
    if (error.name === 'AbortError') return;
    status.textContent = 'The rotation could not be played.';
    film.removeAttribute('src');
    film.load();
  }
});
