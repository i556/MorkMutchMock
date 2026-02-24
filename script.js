(function () {
  'use strict';

  // モックデータ: サービス一覧
  const SERVICES = [
    { id: 1, title: 'ブログ記事・SEOライティング（3000字）', category: 'writing', seller: 'ライター田中', rating: 4.9, reviewCount: 128, price: 5000, icon: '✍️' },
    { id: 2, title: 'ロゴデザイン・ブランドビジュアル', category: 'design', seller: 'デザイン工房', rating: 5.0, reviewCount: 89, price: 15000, icon: '🎨' },
    { id: 3, title: '英語→日本語 ビジネス文書翻訳', category: 'translation', seller: '翻訳オフィス', rating: 4.8, reviewCount: 256, price: 8000, icon: '🌐' },
    { id: 4, title: '起業・副業コンサル（60分）', category: 'consulting', seller: '経営アドバイザー', rating: 4.7, reviewCount: 45, price: 10000, icon: '💼' },
    { id: 5, title: 'Webサイト制作（LP 1ページ）', category: 'programming', seller: 'Web制作Y', rating: 4.9, reviewCount: 72, price: 30000, icon: '💻' },
    { id: 6, title: 'SNS運用・投稿文案作成（月10本）', category: 'writing', seller: 'SNSマーケター', rating: 4.6, reviewCount: 34, price: 12000, icon: '✍️' },
    { id: 7, title: '名刺・チラシデザイン', category: 'design', seller: 'グラフィックM', rating: 4.8, reviewCount: 156, price: 6000, icon: '🎨' },
    { id: 8, title: '中国語→日本語 技術翻訳', category: 'translation', seller: '技術翻訳所', rating: 5.0, reviewCount: 62, price: 12000, icon: '🌐' },
    { id: 9, title: 'キャリア相談・転職アドバイス', category: 'consulting', seller: 'キャリアコーチ', rating: 4.9, reviewCount: 98, price: 7000, icon: '💼' },
    { id: 10, title: '簡単な業務効率化ツール（Excel/VBA）', category: 'programming', seller: '自動化Lab', rating: 4.7, reviewCount: 41, price: 20000, icon: '💻' },
    { id: 11, title: 'プレゼン資料・パワポデザイン', category: 'design', seller: '資料デザイナー', rating: 4.8, reviewCount: 88, price: 9000, icon: '🎨' },
    { id: 12, title: 'メール文案・ビジネス文書作成', category: 'writing', seller: '文書作成サポート', rating: 4.5, reviewCount: 52, price: 3500, icon: '✍️' },
  ];

  const CATEGORY_LABELS = {
    writing: 'ライティング',
    design: 'デザイン',
    translation: '翻訳',
    consulting: 'コンサル',
    programming: 'プログラミング',
    other: 'その他',
  };

  const grid = document.getElementById('serviceGrid');
  const heroSearch = document.getElementById('heroSearch');
  const heroCategory = document.getElementById('heroCategory');
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  const sortSelect = document.getElementById('sortSelect');
  const categoryFilter = document.getElementById('categoryFilter');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  let displayedCount = 6;
  const INITIAL_COUNT = 6;
  const LOAD_MORE_COUNT = 6;

  function formatPrice(n) {
    return '¥' + Number(n).toLocaleString();
  }

  function renderCard(service) {
    const card = document.createElement('a');
    card.href = '#';
    card.className = 'service-card';
    card.setAttribute('data-category', service.category);
    card.setAttribute('data-title', service.title.toLowerCase());
    card.innerHTML =
      '<div class="service-card-thumb">' + service.icon + '</div>' +
      '<div class="service-card-body">' +
        '<h3 class="service-card-title">' + escapeHtml(service.title) + '</h3>' +
        '<div class="service-card-meta">' +
          '<span class="service-card-seller">' + escapeHtml(service.seller) + '</span>' +
          '<span class="service-card-rating">★ ' + service.rating + ' (' + service.reviewCount + ')</span>' +
        '</div>' +
        '<p class="service-card-price">' + formatPrice(service.price) + ' <span>〜</span></p>' +
      '</div>';
    return card;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function sortServices(list, sortBy) {
    const arr = list.slice();
    switch (sortBy) {
      case 'new':
        return arr.reverse();
      case 'price-low':
        return arr.sort(function (a, b) { return a.price - b.price; });
      case 'price-high':
        return arr.sort(function (a, b) { return b.price - a.price; });
      case 'popular':
      default:
        return arr.sort(function (a, b) { return (b.reviewCount || 0) - (a.reviewCount || 0); });
    }
  }

  function filterAndSort() {
    const category = (categoryFilter && categoryFilter.value) || '';
    const sort = (sortSelect && sortSelect.value) || 'popular';
    let list = SERVICES.filter(function (s) {
      return !category || s.category === category;
    });
    list = sortServices(list, sort);
    return list;
  }

  function applySearchKeyword(list, keyword) {
    if (!keyword || !keyword.trim()) return list;
    const k = keyword.trim().toLowerCase();
    return list.filter(function (s) {
      return s.title.toLowerCase().includes(k) ||
        (CATEGORY_LABELS[s.category] && CATEGORY_LABELS[s.category].toLowerCase().includes(k));
    });
  }

  function renderGrid(options) {
    if (!grid) return;
    const keyword = options && options.keyword !== undefined ? options.keyword : null;
    const useKeyword = keyword !== null;

    let list = filterAndSort();
    if (useKeyword) list = applySearchKeyword(list, keyword);

    const toShow = useKeyword ? list.length : Math.min(displayedCount, list.length);
    const slice = list.slice(0, toShow);

    grid.innerHTML = '';
    slice.forEach(function (service) {
      grid.appendChild(renderCard(service));
    });

    if (loadMoreBtn) {
      const hasMore = !useKeyword && list.length > displayedCount;
      loadMoreBtn.style.display = hasMore ? 'inline-flex' : 'none';
    }

    if (list.length === 0) {
      grid.innerHTML = '<p class="no-results" style="grid-column:1/-1;text-align:center;color:var(--color-text-muted);padding:40px 20px;">該当するサービスがありません。</p>';
      if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    }
  }

  function doHeroSearch() {
    const keyword = heroSearch ? heroSearch.value : '';
    const category = heroCategory ? heroCategory.value : '';
    if (category && categoryFilter) categoryFilter.value = category;
    renderGrid({ keyword: keyword || undefined });
    if (keyword && document.getElementById('services')) {
      document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function loadMore() {
    displayedCount += LOAD_MORE_COUNT;
    renderGrid({});
  }

  if (heroSearchBtn) heroSearchBtn.addEventListener('click', doHeroSearch);
  if (heroSearch) heroSearch.addEventListener('keydown', function (e) { if (e.key === 'Enter') doHeroSearch(); });
  if (sortSelect) sortSelect.addEventListener('change', function () { renderGrid({}); });
  if (categoryFilter) categoryFilter.addEventListener('change', function () { renderGrid({}); });
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMore);

  // カテゴリカードクリックでフィルター
  document.querySelectorAll('.category-card').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const cat = el.getAttribute('data-category');
      if (categoryFilter && cat) {
        categoryFilter.value = cat;
        renderGrid({});
      }
      var section = document.getElementById('services');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 初期表示
  renderGrid({});
})();
