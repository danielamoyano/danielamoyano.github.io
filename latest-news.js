/* ── LATEST NEWS (sidebar) ──
   Renders the NEWS list defined in data.js. No detail pages.
   To add or edit news, edit NEWS in data.js (newest at the top).
*/

const LATEST_NEWS_COUNT = 4; // how many are visible before "Older news"

function buildLatestNews() {
  const list = document.getElementById('latestNewsList');
  const toggle = document.getElementById('latestNewsToggle');
  if (!list || typeof NEWS === 'undefined') return;

  list.innerHTML = NEWS.map((n, i) => `
    <li class="${i >= LATEST_NEWS_COUNT ? 'older' : ''}">
      <span class="latest-news-when">${n.when}</span>
      <span class="latest-news-text">${n.text}</span>
    </li>`).join('');

  if (!toggle) return;
  if (NEWS.length <= LATEST_NEWS_COUNT) {
    toggle.style.display = 'none';
    return;
  }

  toggle.addEventListener('click', e => {
    e.preventDefault();
    const expanded = list.classList.toggle('show-older');
    toggle.textContent = expanded ? 'Less news' : 'Older news';
  });
}

buildLatestNews();