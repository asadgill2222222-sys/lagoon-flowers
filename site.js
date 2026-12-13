'use strict';

const cover = document.querySelector('.hero');
const masthead = document.querySelector('header');
const launcher = masthead.querySelector('.toggle');
const directory = document.getElementById('menu');
const chat = document.querySelector('.float');

function mountDialog(box, exit) {
  const closer = box.querySelector('.dismiss');
  closer.onclick = () => box.close();
  box.onclose = exit;
  box.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = [...box.querySelectorAll('a[href],button:enabled')];
    const first = items[0], last = items.at(-1);
    const [edge, wrap] = event.shiftKey ? [first,last] : [last,first];
    if (document.activeElement === edge) {
      event.preventDefault();
      wrap.focus();
    }
  });
}
mountDialog(directory, () => {
  launcher.setAttribute('aria-expanded','false');
  launcher.focus({preventScroll:true});
});
launcher.hidden = false;
launcher.onclick = () => {
  directory.showModal();
  launcher.setAttribute('aria-expanded','true');
  directory.scrollTop = 0;
  const current = directory.querySelector('[aria-current]') || directory.querySelector('nav a');
  current.focus({preventScroll:true});
};

function positionHeader([entry]) {
  const outside = entry.boundingClientRect.bottom <= 0;
  masthead.classList.toggle('past-hero',outside);
  if (chat) {
    chat.hidden = !outside;
    chat.inert = !outside;
  }
}
new IntersectionObserver(positionHeader,{threshold:[0,.001]}).observe(cover);

const landscape = matchMedia('(min-width: 768px)');
const bouquet = cover.querySelector('img[data-wide-alt]');
if (bouquet) {
  const describe = () => bouquet.alt = landscape.matches ? bouquet.dataset.wideAlt : bouquet.dataset.mobileAlt;
  landscape.addEventListener('change',describe);
  describe();
}

// Without JavaScript the four plates and their links are all in reading order.
const choices = document.querySelector('.options');
if (choices) {
  const controls = [...choices.children];
  const targets = controls.map(item => document.getElementById(item.getAttribute('aria-controls')));
  function choose(selected,animate=true) {
    for (const [i,item] of controls.entries()) {
      const show = i === selected;
      item.setAttribute('aria-pressed',String(show));
      targets[i].hidden = !show;
      targets[i].classList.toggle('turning',animate && show);
    }
  }
  controls.forEach((button,i) => {
    button.addEventListener('click',() => choose(i));
    button.addEventListener('pointerenter',e => {
      if (e.pointerType === 'mouse' && matchMedia('(hover:hover)').matches) choose(i);
    });
    button.addEventListener('keydown',e => {
      if (!['ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const index = (i + (e.key==='ArrowUp' ? -1 : 1) + controls.length) % controls.length;
      controls[index].focus();
      choose(index);
    });
  });
  choose(0,false);
  choices.hidden = false;
}

const reel = document.querySelector('.reel');
if (reel) {
  const toolbar = reel.nextElementSibling;
  const [back,forward] = toolbar.children;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function refresh() {
    const max = reel.scrollWidth - reel.clientWidth;
    toolbar.hidden = max < 1;
    back.disabled = reel.scrollLeft <= 1;
    forward.disabled = reel.scrollLeft >= max - 1;
  }
  function pageThrough(direction) {
    const [a,b] = reel.children;
    const interval = b.offsetLeft - a.offsetLeft;
    const index = Math.round(reel.scrollLeft / interval) + direction;
    reel.scrollTo({left:index*interval,behavior:reduced.matches ? 'instant' : 'smooth'});
  }
  back.onclick = () => pageThrough(-1);
  forward.onclick = () => pageThrough(1);
  new ResizeObserver(refresh).observe(reel);
  reel.addEventListener('scroll',refresh,{passive:true});
}

// Each study has one picture. Move that same node between the page and reader.
const book = document.getElementById('album');
if (book) {
  const studies = [...document.querySelectorAll('.study')];
  const reader = book.querySelector('figure');
  const [previous,next] = book.querySelectorAll('.turn button');
  const close = book.querySelector('.dismiss');
  let current,returnTo;
  function putBack() {
    const photo = reader.querySelector('picture');
    if (!photo) return;
    const holder = studies[current];
    photo.firstElementChild.sizes = photo.dataset.originalSizes;
    holder.prepend(photo);
    holder.style.removeProperty('min-height');
  }
  function readAt(i) {
    putBack();
    current = (i+studies.length)%studies.length;
    const holder = studies[current];
    const photo = holder.querySelector('picture');
    holder.style.minHeight = holder.offsetHeight+'px';
    photo.dataset.originalSizes = photo.firstElementChild.sizes;
    photo.firstElementChild.sizes = '(min-width: 768px) 780px, 96vw';
    reader.prepend(photo);
    reader.querySelector('figcaption').textContent = holder.querySelector('figcaption').textContent;
  }
  mountDialog(book,() => {
    putBack();
    returnTo.focus({preventScroll:true});
  });
  book.querySelector('.turn').hidden = false;
  previous.onclick = () => readAt(current-1);
  next.onclick = () => readAt(current+1);
  book.addEventListener('keydown',e => {
    if (e.key === 'ArrowLeft') previous.click();
    if (e.key === 'ArrowRight') next.click();
  });
  studies.forEach((study,i) => {
    const zoom = study.querySelector('.zoom');
    zoom.hidden = false;
    zoom.onclick = () => {
      returnTo = zoom;
      book.showModal();
      readAt(i);
      close.focus({preventScroll:true});
    };
    study.querySelector('picture').onclick = () => {
      if (!book.open) zoom.click();
    };
  });
}
