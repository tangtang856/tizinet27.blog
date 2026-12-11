(() => {
  const data = window.TIZINET_SEARCH_INDEX || [];
  const input = document.getElementById('search-input');
  const select = document.getElementById('section-filter');
  const form = document.getElementById('site-search-form');
  const resultsEl = document.getElementById('search-results');
  const statusEl = document.getElementById('search-status');
  if (!input || !select || !form || !resultsEl || !statusEl) return;

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(items, q) {
    if (!items.length) {
      statusEl.textContent = q ? '未找到与「' + q + '」匹配的内容，请尝试更换关键词或切换栏目。' : '当前筛选条件下暂无条目。';
      resultsEl.innerHTML = '';
      return;
    }
    const capped = items.slice(0, 60);
    statusEl.textContent = q
      ? '共找到 ' + items.length + ' 条与「' + q + '」相关的结果' + (items.length > 60 ? '（展示前 60 条）：' : '：')
      : '当前栏目共有 ' + items.length + ' 篇内容' + (items.length > 60 ? '（展示前 60 篇，输入关键词可进一步筛选）：' : '：');

    resultsEl.innerHTML = capped
      .map((item) =>
        '<article class="card">' +
        '<div class="badge-row"><span class="badge">' + esc(item.sectionLabel) + '</span>' +
        (item.categoryName ? '<span class="badge badge-neutral">' + esc(item.categoryName) + '</span>' : '') + '</div>' +
        '<h2 class="card-title" style="font-size: 1.02rem;"><a href="' + esc(item.href) + '">' + esc(item.title) + '</a></h2>' +
        '<p class="card-summary">' + esc(item.summary) + '</p>' +
        '<div class="card-meta"><span>更新：' + esc(item.updatedDate) + '</span></div></article>'
      )
      .join('');
  }

  function runFilter() {
    const q = input.value.trim().toLowerCase();
    const sec = select.value;
    const filtered = data.filter((item) => {
      if (sec !== 'all' && item.section !== sec) return false;
      if (!q) return true;
      return [item.title, item.summary, item.description, item.sectionLabel, item.categoryName].concat(item.tags || []).join(' ').toLowerCase().includes(q);
    });
    render(filtered, input.value.trim());
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); runFilter(); });
  input.addEventListener('input', runFilter);
  select.addEventListener('change', runFilter);

  const params = new URLSearchParams(window.location.search);
  const initQ = params.get('q') || '';
  const initSec = params.get('section') || 'all';
  if (initQ || initSec !== 'all') {
    input.value = initQ;
    select.value = initSec;
    runFilter();
  }
})();
