(() => {
  'use strict';
  const list = document.querySelector('#page-stories .stories-list');
  if (!list) return;
  const cards = [...list.querySelectorAll('.story-card')].map(element => ({
    element, id: Number(element.querySelector('[data-story]')?.dataset.story || element.querySelector('.ep-num')?.textContent)
  })).sort((a, b) => b.id - a.id);
  const pageSize = 12;
  const pages = Math.max(1, Math.ceil(cards.length / pageSize));
  let page = 1, order = 'newest', language = 'en', renderedOrder = null;
  const copy = {
    en: {order: 'Story order', newest: 'Newest first', oldest: 'Oldest first', previous: 'Previous', next: 'Next', navigation: 'Story pages', page: 'Page', of: 'of', stories: 'Stories'},
    gr: {order: 'Σειρά ιστοριών', newest: 'Νεότερες πρώτα', oldest: 'Παλαιότερες πρώτα', previous: 'Προηγούμενη', next: 'Επόμενη', navigation: 'Σελίδες ιστοριών', page: 'Σελίδα', of: 'από', stories: 'Ιστορίες'}
  };
  function restore() {
    const url = new URL(location.href);
    page = Math.min(pages, Math.max(1, Math.floor(Number(url.searchParams.get('storiesPage'))) || 1));
    order = url.searchParams.get('order') === 'oldest' ? 'oldest' : 'newest';
    render();
  }
  function orderedCards() { return order === 'oldest' ? [...cards].reverse() : cards; }
  function range(index, ordered) {
    const batch = ordered.slice((index - 1) * pageSize, index * pageSize);
    return batch.length ? batch[0].id + '–' + batch.at(-1).id : '';
  }
  function render() {
    const text = copy[language], ordered = orderedCards();
    const first = (page - 1) * pageSize;
    if (renderedOrder !== order) {
      ordered.forEach(card => list.appendChild(card.element));
      renderedOrder = order;
    }
    ordered.forEach((card, index) => {
      card.element.hidden = index < first || index >= first + pageSize;
    });
    document.getElementById('stories-range').textContent = text.stories + ' ' + range(page, ordered) + ' ' + text.of + ' ' + cards.length;
    document.getElementById('stories-order-label').textContent = text.order;
    const select = document.getElementById('stories-order');
    select.options[0].textContent = text.newest;
    select.options[1].textContent = text.oldest;
    select.value = order;
    document.querySelectorAll('.stories-pagination').forEach(nav => {
      nav.setAttribute('aria-label', text.navigation);
      nav.hidden = pages <= 1;
      nav.replaceChildren();
      function button(label, destination, aria, disabled = false) {
        const element = document.createElement('button');
        element.type = 'button'; element.textContent = label;
        element.dataset.storiesPage = String(destination);
        element.setAttribute('aria-label', aria);
        element.disabled = disabled;
        if (destination === page && !disabled && label === String(page)) element.setAttribute('aria-current', 'page');
        nav.appendChild(element);
      }
      button('←', page - 1, text.previous, page === 1);
      for (let index = 1; index <= pages; index++) {
        button(String(index), index, text.page + ' ' + index + ': ' + text.stories + ' ' + range(index, ordered));
      }
      button('→', page + 1, text.next, page === pages);
      const position = document.createElement('span');
      position.className = 'stories-page-position';
      position.textContent = text.page + ' ' + page + ' ' + text.of + ' ' + pages;
      nav.appendChild(position);
    });
  }
  function applyUrl(url, name) {
    if (name === 'stories') {
      if (page > 1) url.searchParams.set('storiesPage', String(page)); else url.searchParams.delete('storiesPage');
      if (order === 'oldest') url.searchParams.set('order', order); else url.searchParams.delete('order');
    } else {
      url.searchParams.delete('storiesPage'); url.searchParams.delete('order');
    }
  }
  function navigate() {
    render();
    const url = new URL(location.href);
    url.searchParams.set('page', 'stories'); url.searchParams.delete('story');
    applyUrl(url, 'stories');
    const target = url.pathname + url.search + url.hash;
    if (target !== location.pathname + location.search + location.hash) history.pushState({orfeasPage: 'stories'}, '', target);
    const heading = document.getElementById('stories-heading');
    heading.focus({preventScroll: true});
    heading.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('.stories-pagination button[data-stories-page]');
    if (!button || button.disabled) return;
    const next = Math.min(pages, Math.max(1, Number(button.dataset.storiesPage)));
    if (next === page) return;
    page = next; navigate();
  });
  document.getElementById('stories-order').addEventListener('change', event => {
    order = event.target.value === 'oldest' ? 'oldest' : 'newest'; page = 1; navigate();
  });
  window.orfeasStoriesBrowser = {render, restore, applyUrl, setLanguage(next) {language = next === 'gr' ? 'gr' : 'en'; render();}};
  restore();
})();
