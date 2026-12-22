'use client';

import { useEffect } from 'react';

const CHECK_ICON = '/assets/38c306f70cb810c5.svg';

const ECOSYSTEM_TABS = [
  { id: '19:1620', key: 'all', label: 'All Courses' },
  { id: '19:1628', key: 'muslim', label: 'Muslim EdeX' },
  { id: '19:1634', key: 'healthcare', label: 'Healthcare EdeX' },
  { id: '19:1643', key: 'community', label: 'Community EdeX' },
  { id: '19:1650', key: 'professional', label: 'Professional EdeX' },
];

const ECOSYSTEM_CHECKS = [
  { id: '19:1703', key: 'all' },
  { id: '19:1708', key: 'muslim' },
  { id: '19:1711', key: 'healthcare' },
  { id: '19:1714', key: 'community' },
  { id: '19:1717', key: 'professional' },
];

const CREDIT_CHECKS = [
  { id: '19:1735', key: 'cme' },
  { id: '19:1738', key: 'ce' },
  { id: '19:1741', key: 'cle' },
  { id: '19:1744', key: 'cpd' },
  { id: '19:1747', key: 'non-credit' },
];

const FORMAT_CHECKS = [
  { id: '19:1755', key: 'online' },
  { id: '19:1758', key: 'live-virtual' },
  { id: '19:1761', key: 'in-person' },
  { id: '19:1764', key: 'blended' },
];

const DURATION_CHECKS = [
  { id: '19:1772', key: 'under-1' },
  { id: '19:1775', key: '1-3' },
  { id: '19:1778', key: '3-6' },
  { id: '19:1781', key: '6-plus' },
];

const LEVEL_CHECKS = [
  { id: '19:1789', key: 'all-levels' },
  { id: '19:1792', key: 'beginner' },
  { id: '19:1795', key: 'intermediate' },
  { id: '19:1798', key: 'advanced' },
];

const CATEGORY_OPTIONS = [
  { key: 'ethics-faith', label: 'Ethics & Faith' },
  { key: 'clinical-care', label: 'Clinical & Healthcare' },
  { key: 'leadership', label: 'Leadership & Management' },
  { key: 'community-family', label: 'Community & Family' },
  { key: 'law-policy', label: 'Law & Public Policy' },
];

const AUDIENCE_OPTIONS = [
  { key: 'clinicians', label: 'Healthcare Professionals' },
  { key: 'community-leaders', label: 'Community Leaders' },
  { key: 'executives', label: 'Business & Nonprofit Leaders' },
  { key: 'legal', label: 'Legal & Policy Professionals' },
  { key: 'families', label: 'Individuals & Families' },
];

function classifyEcosystem(text) {
  const t = text.toLowerCase();
  if (t.includes('muslim')) return 'muslim';
  if (t.includes('healthcare')) return 'healthcare';
  if (t.includes('community')) return 'community';
  if (t.includes('professional')) return 'professional';
  return 'all';
}

function classifyCredits(badges) {
  const out = new Set();
  badges.forEach((b) => {
    const t = b.toLowerCase().trim();
    if (t.includes('cme')) out.add('cme');
    if (t === 'ce' || t.includes(' ce')) out.add('ce');
    if (t.includes('cle')) out.add('cle');
    if (t.includes('cpd')) out.add('cpd');
    if (t.includes('non-credit') || t.includes('certificate')) out.add('non-credit');
  });
  return Array.from(out);
}

function classifyFormat(details) {
  const t = details.toLowerCase();
  if (t.includes('live')) return 'live-virtual';
  if (t.includes('in-person')) return 'in-person';
  if (t.includes('blended')) return 'blended';
  return 'online';
}

function parseHours(details) {
  const m = details.match(/([\d.]+)\s*hour/i);
  return m ? parseFloat(m[1]) : 2;
}

function classifyDuration(hours) {
  if (hours < 1) return 'under-1';
  if (hours <= 3) return '1-3';
  if (hours <= 6) return '3-6';
  return '6-plus';
}

function classifyLevel(details) {
  const t = details.toLowerCase();
  if (t.includes('beginner')) return 'beginner';
  if (t.includes('intermediate')) return 'intermediate';
  if (t.includes('advanced')) return 'advanced';
  return 'all-levels';
}

function classifyCategory(title) {
  const t = title.toLowerCase();
  if (t.includes('organ') || t.includes('end-of-life') || t.includes('ethics')) return 'ethics-faith';
  if (t.includes('care') || t.includes('cardio') || t.includes('patient') || t.includes('health')) return 'clinical-care';
  if (t.includes('law') || t.includes('policy')) return 'law-policy';
  if (t.includes('family') || t.includes('communit')) return 'community-family';
  if (t.includes('leader') || t.includes('business') || t.includes('nonprofit')) return 'leadership';
  return 'ethics-faith';
}

function classifyAudience(title, eco) {
  const t = title.toLowerCase();
  if (eco === 'healthcare' || t.includes('patient') || t.includes('cardio')) return 'clinicians';
  if (t.includes('law') || t.includes('policy')) return 'legal';
  if (t.includes('family') || t.includes('organ')) return 'families';
  if (t.includes('business') || t.includes('nonprofit') || t.includes('leader')) return 'executives';
  return 'community-leaders';
}

function setCheckboxVisual(rowEl, checked) {
  if (!rowEl) return;
  const box = rowEl.querySelector('[data-name="Checkbox"]');
  if (!box) return;
  if (checked) {
    box.style.backgroundColor = '#10685f';
    box.style.borderColor = '#10685f';
    box.style.display = 'flex';
    box.style.alignItems = 'center';
    box.style.justifyContent = 'center';
    if (!box.querySelector('img')) {
      box.innerHTML = `<img src="${CHECK_ICON}" alt="" style="width:14px;height:14px;display:block;" />`;
    }
  } else {
    box.style.backgroundColor = '#ffffff';
    box.style.borderColor = '#9fafc1';
    box.innerHTML = '';
  }
}

function buildCheckboxRow(key, labelText, groupAttr) {
  const row = document.createElement('div');
  row.className = 'ac-dynamic-filter-row';
  row.setAttribute('role', 'checkbox');
  row.setAttribute('aria-checked', 'false');
  row.setAttribute('tabindex', '0');
  row.dataset[groupAttr] = key;
  row.innerHTML = `
    <div data-name="Checkbox" style="width:19px;height:19px;border-radius:4px;border:1px solid #9fafc1;background:#ffffff;flex-shrink:0;display:flex;align-items:center;justify-content:center;"></div>
    <p style="font-family:'DM Sans',sans-serif;font-size:15px;line-height:22px;color:#102b50;margin:0;width:249px;">${labelText}</p>
  `;
  return row;
}

export default function AllCoursesInteractions() {
  useEffect(() => {
    const root = document.querySelector('[data-node-id="10:147"]');
    if (!root) return;

    const cleanups = [];
    const on = (el, evt, fn) => {
      if (!el) return;
      el.addEventListener(evt, fn);
      cleanups.push(() => el.removeEventListener(evt, fn));
    };

    // State
    const state = {
      ecosystems: new Set(), // empty = all
      credits: new Set(),
      formats: new Set(),
      durations: new Set(),
      levels: new Set(),
      categories: new Set(),
      audiences: new Set(),
      search: '',
      sort: 'relevant',
      view: 'grid',
    };

    // Collect course cards from the 3 Figma row containers
    const filteredCol = root.querySelector('[data-node-id="19:1801"]');
    const rowContainers = Array.from(
      root.querySelectorAll('[data-node-id="19:1805"], [data-name^="Courses /"]')
    );
    if (!filteredCol || rowContainers.length === 0) return;

    // Create a clean grid container replacing the rigid 3-row split
    const gridWrap = document.createElement('div');
    gridWrap.className = 'ac-courses-grid';
    gridWrap.setAttribute('data-view', 'grid');

    const cards = [];
    let origIndex = 0;
    rowContainers.forEach((row) => {
      Array.from(row.children).forEach((card) => {
        const title = card.getAttribute('data-name') || card.querySelector('p')?.textContent?.trim() || '';
        const badgeEl = card.querySelector('[data-name^="Category /"] p');
        const ecoLabel = badgeEl?.textContent?.trim() || '';
        const eco = classifyEcosystem(ecoLabel);
        const detailPs = Array.from(card.querySelectorAll('p'));
        const detailsText =
          detailPs.find((p) => /hour|online|live|in-person|blended|beginner|intermediate|advanced|all levels/i.test(p.textContent || ''))?.textContent?.trim() || '';
        const credBadges = Array.from(
          card.querySelectorAll('[data-name="Credentials"] > div p')
        ).map((p) => p.textContent?.trim() || '').filter(Boolean);
        const hours = parseHours(detailsText);

        card.classList.add('ac-course-card');

        // Make heart button interactive
        const heart = card.querySelector('[data-name="Icon / heart"]');
        if (heart) {
          heart.style.cursor = 'pointer';
          heart.setAttribute('role', 'button');
          heart.setAttribute('aria-label', 'Save course');
          heart.setAttribute('title', 'Save course');
          on(heart, 'click', (e) => {
            e.stopPropagation();
            const saved = heart.classList.toggle('is-saved');
            heart.setAttribute('aria-pressed', String(saved));
          });
        }

        cards.push({
          el: card,
          origIndex: origIndex++,
          title,
          eco,
          ecoLabel,
          detailsText,
          credits: classifyCredits(credBadges),
          format: classifyFormat(detailsText),
          hours,
          duration: classifyDuration(hours),
          level: classifyLevel(detailsText),
          category: classifyCategory(title),
          audience: classifyAudience(title, eco),
          searchBlob: `${title} ${ecoLabel} ${detailsText} ${credBadges.join(' ')}`.toLowerCase(),
        });
        gridWrap.appendChild(card);
      });
    });

    // Empty state
    const emptyEl = document.createElement('div');
    emptyEl.className = 'ac-empty-state';
    emptyEl.style.display = 'none';
    emptyEl.innerHTML = `
      <p class="ac-empty-title">No matching courses found</p>
      <p class="ac-empty-desc">Try clearing a filter or searching with different keywords.</p>
      <button type="button" class="ac-empty-btn">Clear All Filters</button>
    `;

    // Insert gridWrap before the first old row, remove old empty rows
    rowContainers[0].parentNode.insertBefore(gridWrap, rowContainers[0]);
    rowContainers[0].parentNode.insertBefore(emptyEl, gridWrap.nextSibling);
    rowContainers.forEach((r) => r.remove());

    const paginationEl = root.querySelector('[data-node-id="19:2048"]');
    const countTitle = root.querySelector('[data-node-id="19:1803"]');
    const countSub = root.querySelector('[data-node-id="19:1804"]');

    // Replace static search text with real <input>
    const searchWrap = root.querySelector('[data-node-id="19:1659"]');
    const searchPlaceholderP = root.querySelector('[data-node-id="19:1663"]');
    let searchInput = null;
    if (searchWrap && searchPlaceholderP) {
      searchInput = document.createElement('input');
      searchInput.type = 'search';
      searchInput.className = 'ac-search-input';
      searchInput.placeholder = 'Search courses by title, topic, or keyword…';
      searchInput.setAttribute('aria-label', 'Search courses');
      searchPlaceholderP.replaceWith(searchInput);
      on(searchInput, 'input', () => {
        state.search = searchInput.value.trim().toLowerCase();
        applyFilters();
      });
    }

    // Replace static Sort by display with real <select> inside exact Figma box
    const sortWrap = root.querySelector('[data-node-id="19:1666"]');
    const sortLabel = root.querySelector('[data-node-id="19:1667"]');
    let sortSelect = null;
    if (sortWrap && sortLabel) {
      sortWrap.style.position = 'relative';
      sortWrap.style.cursor = 'pointer';
      sortSelect = document.createElement('select');
      sortSelect.className = 'ac-sort-select';
      sortSelect.setAttribute('aria-label', 'Sort courses');
      sortSelect.innerHTML = `
        <option value="relevant">Most Relevant</option>
        <option value="az">Title: A – Z</option>
        <option value="za">Title: Z – A</option>
        <option value="short">Shortest First</option>
        <option value="long">Longest First</option>
      `;
      sortWrap.appendChild(sortSelect);
      on(sortSelect, 'change', () => {
        state.sort = sortSelect.value;
        const opt = sortSelect.options[sortSelect.selectedIndex];
        if (opt) sortLabel.textContent = opt.textContent;
        applyFilters();
      });
    }

    // View toggle buttons (Grid & List)
    const gridBtn = root.querySelector('[data-node-id="19:1670"]');
    const listIcon = root.querySelector('[data-node-id="19:1676"]');
    let listBtn = null;
    if (gridBtn) {
      gridBtn.style.cursor = 'pointer';
      gridBtn.setAttribute('role', 'button');
      gridBtn.setAttribute('aria-label', 'Grid view');
      gridBtn.classList.add('ac-view-btn', 'is-active');
    }
    if (listIcon) {
      listBtn = document.createElement('button');
      listBtn.type = 'button';
      listBtn.className = 'ac-view-btn ac-list-btn';
      listBtn.setAttribute('aria-label', 'List view');
      listIcon.parentNode.insertBefore(listBtn, listIcon);
      listBtn.appendChild(listIcon);
    }

    const syncViewButtons = () => {
      gridWrap.setAttribute('data-view', state.view);
      if (gridBtn) {
        gridBtn.classList.toggle('is-active', state.view === 'grid');
        gridBtn.style.backgroundColor = state.view === 'grid' ? '#102b50' : '#f4f7fa';
        const gImg = gridBtn.querySelector('img');
        if (gImg) gImg.style.filter = state.view === 'grid' ? 'none' : 'brightness(0) saturate(100%) invert(14%) sepia(36%) saturate(1234%) hue-rotate(184deg) brightness(93%) contrast(94%)';
      }
      if (listBtn) {
        listBtn.classList.toggle('is-active', state.view === 'list');
        listBtn.style.backgroundColor = state.view === 'list' ? '#102b50' : 'transparent';
        const lImg = listBtn.querySelector('img');
        if (lImg) lImg.style.filter = state.view === 'list' ? 'brightness(0) invert(1)' : 'none';
      }
    };

    if (gridBtn) {
      on(gridBtn, 'click', () => {
        state.view = 'grid';
        syncViewButtons();
      });
    }
    if (listBtn) {
      on(listBtn, 'click', () => {
        state.view = 'list';
        syncViewButtons();
      });
    }

    // Sync top ecosystem tabs
    const syncTabs = () => {
      const activeKey = state.ecosystems.size === 1 ? Array.from(state.ecosystems)[0] : 'all';
      ECOSYSTEM_TABS.forEach(({ id }) => {
        const tab = root.querySelector(`[data-node-id="${id}"]`);
        if (!tab) return;
        const isActive =
          (activeKey === 'all' && id === '19:1620') ||
          ECOSYSTEM_TABS.find((t) => t.id === id)?.key === activeKey;
        tab.classList.toggle('ac-eco-tab--active', isActive);
        tab.style.backgroundColor = isActive ? '#102b50' : '#ffffff';
        tab.style.borderColor = isActive ? '#d69d39' : '#dde4e9';
        tab.style.borderWidth = isActive ? '2px' : '1px';
        const ps = tab.querySelectorAll('p');
        if (ps[0]) ps[0].style.color = isActive ? '#ffffff' : '#102b50';
        if (ps[1]) ps[1].style.color = isActive ? '#c7d5e5' : '#344b63';
        const img = tab.querySelector('img');
        if (img) {
          if (id === '19:1620') {
            img.style.filter = isActive ? 'none' : 'brightness(0) saturate(100%) invert(14%) sepia(36%) saturate(1234%) hue-rotate(184deg) brightness(93%) contrast(94%)';
          } else {
            img.style.filter = isActive ? 'brightness(0) invert(1)' : 'none';
          }
        }
      });
    };

    ECOSYSTEM_TABS.forEach(({ id, key }) => {
      const tab = root.querySelector(`[data-node-id="${id}"]`);
      if (!tab) return;
      tab.style.cursor = 'pointer';
      tab.setAttribute('role', 'button');
      tab.setAttribute('tabindex', '0');
      const activate = () => {
        state.ecosystems.clear();
        if (key !== 'all') state.ecosystems.add(key);
        syncCheckboxes();
        syncTabs();
        applyFilters();
      };
      on(tab, 'click', activate);
      on(tab, 'keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    // Inject dynamic checkboxes for Category & Profession / Audience (initially collapsed)
    const injectAccordionRows = (headerId, options, groupAttr) => {
      const header = root.querySelector(`[data-node-id="${headerId}"]`);
      if (!header) return [];
      const rows = options.map((opt) => buildCheckboxRow(opt.key, opt.label, groupAttr));
      let anchor = header;
      rows.forEach((r) => {
        r.style.display = 'none';
        anchor.parentNode.insertBefore(r, anchor.nextSibling);
        anchor = r;
      });
      return rows;
    };

    const categoryRows = injectAccordionRows('19:1721', CATEGORY_OPTIONS, 'catKey');
    const audienceRows = injectAccordionRows('19:1726', AUDIENCE_OPTIONS, 'audKey');

    // Sync all checkboxes
    const syncCheckboxes = () => {
      ECOSYSTEM_CHECKS.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        const checked = key === 'all' ? state.ecosystems.size === 0 : state.ecosystems.has(key);
        setCheckboxVisual(el, checked);
        if (el) el.setAttribute('aria-checked', String(checked));
      });
      CREDIT_CHECKS.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        const checked = state.credits.has(key);
        setCheckboxVisual(el, checked);
        if (el) el.setAttribute('aria-checked', String(checked));
      });
      FORMAT_CHECKS.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        const checked = state.formats.has(key);
        setCheckboxVisual(el, checked);
        if (el) el.setAttribute('aria-checked', String(checked));
      });
      DURATION_CHECKS.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        const checked = state.durations.has(key);
        setCheckboxVisual(el, checked);
        if (el) el.setAttribute('aria-checked', String(checked));
      });
      LEVEL_CHECKS.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        const checked = state.levels.has(key);
        setCheckboxVisual(el, checked);
        if (el) el.setAttribute('aria-checked', String(checked));
      });
      categoryRows.forEach((row) => {
        const checked = state.categories.has(row.dataset.catKey);
        setCheckboxVisual(row, checked);
        row.setAttribute('aria-checked', String(checked));
      });
      audienceRows.forEach((row) => {
        const checked = state.audiences.has(row.dataset.audKey);
        setCheckboxVisual(row, checked);
        row.setAttribute('aria-checked', String(checked));
      });
    };

    // Bind checkboxes
    const bindGroup = (items, setRef, isEco = false) => {
      items.forEach(({ id, key }) => {
        const el = root.querySelector(`[data-node-id="${id}"]`);
        if (!el) return;
        el.style.cursor = 'pointer';
        el.setAttribute('role', 'checkbox');
        el.setAttribute('tabindex', '0');
        const toggle = () => {
          if (isEco && key === 'all') {
            setRef.clear();
          } else if (setRef.has(key)) {
            setRef.delete(key);
          } else {
            setRef.add(key);
          }
          syncCheckboxes();
          if (isEco) syncTabs();
          applyFilters();
        };
        on(el, 'click', toggle);
        on(el, 'keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
      });
    };

    bindGroup(ECOSYSTEM_CHECKS, state.ecosystems, true);
    bindGroup(CREDIT_CHECKS, state.credits);
    bindGroup(FORMAT_CHECKS, state.formats);
    bindGroup(DURATION_CHECKS, state.durations);
    bindGroup(LEVEL_CHECKS, state.levels);

    categoryRows.forEach((row) => {
      const toggle = () => {
        const k = row.dataset.catKey;
        if (state.categories.has(k)) state.categories.delete(k);
        else state.categories.add(k);
        syncCheckboxes();
        applyFilters();
      };
      on(row, 'click', toggle);
      on(row, 'keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    audienceRows.forEach((row) => {
      const toggle = () => {
        const k = row.dataset.audKey;
        if (state.audiences.has(k)) state.audiences.delete(k);
        else state.audiences.add(k);
        syncCheckboxes();
        applyFilters();
      };
      on(row, 'click', toggle);
      on(row, 'keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    // Collapsible Accordion Headers
    const bindAccordion = (headerId, rowIds, initialOpen, customRows = null) => {
      const header = root.querySelector(`[data-node-id="${headerId}"]`);
      if (!header) return;
      header.style.cursor = 'pointer';
      header.setAttribute('role', 'button');
      header.setAttribute('aria-expanded', String(initialOpen));
      const chev = header.querySelector('[data-name^="Icon / chevron"]');
      const isRightChevron = chev?.getAttribute('data-name') === 'Icon / chevron-right';
      let open = initialOpen;

      const rows = customRows || rowIds.map((rid) => root.querySelector(`[data-node-id="${rid}"]`)).filter(Boolean);
      const sync = () => {
        header.setAttribute('aria-expanded', String(open));
        rows.forEach((r) => {
          r.style.display = open ? 'flex' : 'none';
        });
        if (chev) {
          chev.style.transition = 'transform 0.2s ease';
          if (isRightChevron) {
            chev.style.transform = open ? 'rotate(90deg)' : 'rotate(0deg)';
          } else {
            chev.style.transform = open ? 'rotate(0deg)' : 'rotate(-90deg)';
          }
        }
      };
      sync();
      on(header, 'click', () => {
        open = !open;
        sync();
      });
    };

    bindAccordion('19:1699', ECOSYSTEM_CHECKS.map((x) => x.id), true);
    bindAccordion('19:1721', [], false, categoryRows);
    bindAccordion('19:1726', [], false, audienceRows);
    bindAccordion('19:1731', CREDIT_CHECKS.map((x) => x.id), true);
    bindAccordion('19:1751', FORMAT_CHECKS.map((x) => x.id), true);
    bindAccordion('19:1768', DURATION_CHECKS.map((x) => x.id), true);
    bindAccordion('19:1785', LEVEL_CHECKS.map((x) => x.id), true);

    // Clear All
    const clearAll = () => {
      state.ecosystems.clear();
      state.credits.clear();
      state.formats.clear();
      state.durations.clear();
      state.levels.clear();
      state.categories.clear();
      state.audiences.clear();
      state.search = '';
      state.sort = 'relevant';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'relevant';
      if (sortLabel) sortLabel.textContent = 'Most Relevant';
      syncCheckboxes();
      syncTabs();
      applyFilters();
    };

    const clearBtn = root.querySelector('[data-node-id="19:1697"]');
    if (clearBtn) {
      clearBtn.style.cursor = 'pointer';
      clearBtn.setAttribute('role', 'button');
      clearBtn.setAttribute('tabindex', '0');
      on(clearBtn, 'click', clearAll);
    }
    on(emptyEl.querySelector('.ac-empty-btn'), 'click', clearAll);

    // Apply filters + sorting
    const applyFilters = () => {
      const hasAnyFilter =
        state.ecosystems.size > 0 ||
        state.credits.size > 0 ||
        state.formats.size > 0 ||
        state.durations.size > 0 ||
        state.levels.size > 0 ||
        state.categories.size > 0 ||
        state.audiences.size > 0 ||
        state.search.length > 0;

      const matched = cards.filter((c) => {
        if (state.ecosystems.size > 0 && !state.ecosystems.has(c.eco)) return false;
        if (state.credits.size > 0 && !c.credits.some((cr) => state.credits.has(cr))) return false;
        if (state.formats.size > 0 && !state.formats.has(c.format)) return false;
        if (state.durations.size > 0 && !state.durations.has(c.duration)) return false;
        if (state.levels.size > 0 && !state.levels.has(c.level)) return false;
        if (state.categories.size > 0 && !state.categories.has(c.category)) return false;
        if (state.audiences.size > 0 && !state.audiences.has(c.audience)) return false;
        if (state.search && !c.searchBlob.includes(state.search)) return false;
        return true;
      });

      const sorted = [...matched].sort((a, b) => {
        if (state.sort === 'az') return a.title.localeCompare(b.title);
        if (state.sort === 'za') return b.title.localeCompare(a.title);
        if (state.sort === 'short') return a.hours - b.hours;
        if (state.sort === 'long') return b.hours - a.hours;
        return a.origIndex - b.origIndex;
      });

      const matchedSet = new Set(sorted.map((x) => x.el));
      cards.forEach((c) => {
        if (!matchedSet.has(c.el)) c.el.style.display = 'none';
      });
      sorted.forEach((c) => {
        c.el.style.display = '';
        gridWrap.appendChild(c.el);
      });

      emptyEl.style.display = sorted.length === 0 ? 'flex' : 'none';
      if (paginationEl) paginationEl.style.display = hasAnyFilter ? 'none' : '';

      if (countTitle && countSub) {
        if (!hasAnyFilter) {
          countTitle.textContent = '750+ Courses';
          countSub.textContent = `Showing 1–${cards.length} of 750 courses`;
        } else {
          countTitle.textContent = `${sorted.length} ${sorted.length === 1 ? 'Course' : 'Courses'}`;
          countSub.textContent =
            sorted.length === 0
              ? 'No courses match the selected filters'
              : `Showing ${sorted.length} of ${cards.length} featured catalog courses`;
        }
      }
    };

    syncViewButtons();
    syncTabs();
    syncCheckboxes();
    applyFilters();

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
