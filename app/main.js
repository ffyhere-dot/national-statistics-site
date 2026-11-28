// China in Numbers: the router and the working controls.
//
// Routes (hash-based, so the site works from plain static files):
//   #/            overview        #/trade       trade
//   #/population  population      #/regions     regions
//   #/economy     economy         #/sources     sources
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { economy, missing, overview, population, regions, sources, trade } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');
let currency = 'CNY';

const ROUTES = {
  '': overview,
  population,
  economy,
  trade,
  regions,
  sources,
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  return hash.split('/')[0].split('?')[0];
}

// ---- controls: search boxes, sort buttons, filters, currency switch ------

function wireControls() {
  // Currency pills re-render the current page in the other currency.
  app.querySelectorAll('[data-currency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.getAttribute('data-currency');
      render();
    });
  });

  // Live search on the cities table.
  const citySearch = document.getElementById('city-search');
  if (citySearch) {
    citySearch.addEventListener('input', () => {
      const q = citySearch.value.trim().toLowerCase();
      document.querySelectorAll('#city-table tbody tr').forEach((row) => {
        row.style.display = row.getAttribute('data-city').includes(q) ? '' : 'none';
      });
    });
  }

  // Live search + region filter + column sort on the provinces table.
  const regionSearch = document.getElementById('region-search');
  const regionTable = document.getElementById('region-table');
  const count = document.getElementById('region-count');
  let activeRegion = 'All';
  let sortKey = 'gdp';
  let sortDir = -1; // GDP starts highest first

  function applyRegionFilter() {
    const q = regionSearch ? regionSearch.value.trim().toLowerCase() : '';
    let shown = 0;
    regionTable.querySelectorAll('tbody tr').forEach((row) => {
      const okRegion = activeRegion === 'All' || row.getAttribute('data-region') === activeRegion;
      const okQuery = !q || row.getAttribute('data-name').includes(q);
      const show = okRegion && okQuery;
      row.style.display = show ? '' : 'none';
      if (show) shown += 1;
    });
    if (count) count.textContent = `Showing ${shown} of 10 provinces.`;
  }

  if (regionSearch) regionSearch.addEventListener('input', applyRegionFilter);
  document.querySelectorAll('#region-filters [data-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#region-filters [data-region]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeRegion = btn.getAttribute('data-region');
      applyRegionFilter();
    });
  });

  // Clicking a column header sorts the table by that column; clicking again
  // reverses it. GDP and share sort numerically, the rest alphabetically.
  document.querySelectorAll('#region-table [data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (key === sortKey) sortDir = -sortDir;
      else {
        sortKey = key;
        sortDir = key === 'gdp' || key === 'share' ? -1 : 1;
      }
      const body = regionTable.querySelector('tbody');
      const rows = [...body.querySelectorAll('tr')];
      const cellIndex = { name: 0, gdp: 1, share: 2, region: 3 }[key];
      rows.sort((a, b) => {
        const ta = a.children[cellIndex].textContent.trim();
        const tb = b.children[cellIndex].textContent.trim();
        if (key === 'gdp') {
          return (Number(a.children[1].getAttribute('data-gdp')) - Number(b.children[1].getAttribute('data-gdp'))) * sortDir;
        }
        if (key === 'share') {
          return (parseFloat(ta) - parseFloat(tb)) * sortDir;
        }
        return ta.localeCompare(tb) * sortDir;
      });
      rows.forEach((r) => body.appendChild(r));
      applyRegionFilter();
    });
  });
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const view = ROUTES[route];
  document.querySelectorAll('#nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${route}`);
  });
  if (!view) {
    document.title = 'Not found | China in Numbers';
    app.innerHTML = missing();
  } else {
    const titles = {
      '': 'China in Numbers — National Statistics 2024',
      population: 'Population | China in Numbers',
      economy: 'Economy | China in Numbers',
      trade: 'Trade | China in Numbers',
      regions: 'Regions | China in Numbers',
      sources: 'Sources & Method | China in Numbers',
    };
    document.title = titles[route];
    // The overview and economy pages take the currency; the rest ignore it.
    app.innerHTML = route === '' || route === 'economy' ? view(currency) : view();
  }
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
