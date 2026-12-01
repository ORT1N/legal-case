(() => {
  'use strict';

  const glossary = typeof LC_GLOSSARY !== 'undefined' && Array.isArray(LC_GLOSSARY) ? LC_GLOSSARY : [];
  const search = document.getElementById('codeSearch');
  const categorySelect = document.getElementById('codeCategory');
  const results = document.getElementById('codeResults');
  const count = document.getElementById('codeCount');
  const empty = document.getElementById('codeEmpty');
  const clear = document.getElementById('codeClear');
  const root = document.documentElement;

  if (!search || !categorySelect || !results || !count || !empty || !clear) return;

  const categories = {
    labor: { kk: '�?��� ???�?�', ru: '��㤮��� �ࠢ�' },
    civil: { kk: '��������? ???�?', ru: '�ࠦ���᪮� �ࠢ�' },
    privacy: { kk: '��ࡥ� ��४��', ru: '���ᮭ���� �����' },
    constitutional: { kk: '����������? ???�?', ru: '�������樮���� �ࠢ�' },
    family: { kk: '�⡠�� ???�?�', ru: '�������� �ࠢ�' },
    land: { kk: '��� ???�?�', ru: '�����쭮� �ࠢ�' },
    environmental: { kk: '���������? ???�?', ru: '��������᪮� �ࠢ�' },
    tax: { kk: '����? ???�?�', ru: '��������� �ࠢ�' },
    procedure: { kk: '�����?� ???�?', ru: '�����㠫쭮� �ࠢ�' },
    ip: { kk: '���⪥�?� ����?�', ru: '��⥫����㠫쭠� ᮡ�⢥������' }
  };
  const categoryByTerm = [
    'labor', 'labor', 'civil', 'civil', 'civil', 'civil', 'privacy', 'privacy',
    'constitutional', 'constitutional', 'constitutional', 'civil', 'family',
    'land', 'environmental', 'tax', 'procedure', 'civil', 'ip', 'civil'
  ];
  const copy = {
    kk: {
      notice: '�?� ���ਠ�� � �ᬨ ???�?��? ��?�� ����', kicker: 'LEGAL CODE � KZ / RU',
      title: '???�?��? ??묤�� ������?', lead: '???�?��? �ନ����? ?���? �?�� ���� �?����?��� ?���??�.',
      searchLabel: '?����', placeholder: '��ନ��? ����� ���?⠬��� ����?�', clear: '�������',
      categoryLabel: '???�? ᠫ���', all: '����? ᠫ����', privacy: '?���� �?�? ⥪ ��� ���� ??�����? �?�� �ࢥࣥ �?���?�����?.',
      count: n => `${n} ??� �?���?��?`, empty: '�?� �?��?� �?���� ??� ⠡뫬���.',
      disclaimer: '���?⠬���� �?� ��?��뭤� ���?����, ???�?��? ��?�� ���� ᠭ�������. ��?�� ��?����� ?��������?� ��?������ �ᬨ ��४�?���� ⥪��???�.',
      source: '?���?�⠭ ���㡫����� ��ଠ⨢�?� ???�?��? ���?���?�?? �⠫����? ��?뫠� ����? - ?�?���', home: '����� ���',
      pageTitle: '???�?��? ??묤�� ������? - LEGAL CASE', toolsLabel: '?���� �?�� �?��?'
    },
    ru: {
      notice: '�祡�� ���ਠ� � �� ���� �ਤ��᪮� �������樥�', kicker: 'LEGAL CODE � KZ / RU',
      title: '������ �ࠢ���� ����⨩', lead: '��� �ࠢ��� �ନ�� �� �����᪮� � ���᪮� �몠�.',
      searchLabel: '����', placeholder: '������ �ନ� ��� ��।������', clear: '������',
      categoryLabel: '����� �ࠢ�', all: '�� ���᫨', privacy: '���᪮�� ����� ��ࠡ��뢠���� ⮫쪮 �� �⮩ ��࠭�� � �� ��ࠢ����� �� �ࢥ�.',
      count: n => `�������� ����⨩: ${n}`, empty: '�� �⮬� ������ ��祣� �� �������.',
      disclaimer: '��।������ ���� � �祡��� 楫�� � �� ����� �ਤ��᪮� �������樥�. ��� �����⭮� ���樨 �஢���� �������饥 ��������⥫��⢮ �� ��樠�쭮�� ���筨��.',
      source: '�⠫���� ����஫�� ���� ��ଠ⨢��� �ࠢ���� ��⮢ ���㡫��� ������⠭ - ?�?���', home: '�������',
      pageTitle: '������ �ࠢ���� ����⨩ - LEGAL CASE', toolsLabel: '���� � 䨫���'
    }
  };

  const lang = () => root.lang === 'ru' ? 'ru' : 'kk';
  const normalize = value => String(value || '').toLocaleLowerCase(lang()).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').trim();

  function fillCategories() {
    const language = lang();
    const previous = categorySelect.value;
    categorySelect.replaceChildren();
    const all = document.createElement('option');
    all.value = 'all';
    all.textContent = copy[language].all;
    categorySelect.append(all);
    Object.entries(categories).forEach(([key, labels]) => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = labels[language];
      categorySelect.append(option);
    });
    categorySelect.value = categories[previous] ? previous : 'all';
  }

  function translateStatic() {
    const language = lang();
    document.title = copy[language].pageTitle;
    document.querySelectorAll('[data-code-copy]').forEach(element => {
      const value = copy[language][element.dataset.codeCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelector('[data-code-aria="tools"]')?.setAttribute('aria-label', copy[language].toolsLabel);
    search.placeholder = copy[language].placeholder;
    fillCategories();
  }

  function render() {
    const language = lang();
    const term = normalize(search.value);
    const chosenCategory = categorySelect.value;
    const visible = glossary.filter((entry, index) => {
      const category = categoryByTerm[index] || 'civil';
      if (chosenCategory !== 'all' && chosenCategory !== category) return false;
      const haystack = normalize([entry.ru, entry.kk, entry.desc?.ru, entry.desc?.kk].join(' '));
      return !term || haystack.includes(term);
    });

    results.replaceChildren();
    visible.forEach(entry => {
      const sourceIndex = glossary.indexOf(entry);
      const category = categories[categoryByTerm[sourceIndex] || 'civil'];
      const article = document.createElement('article');
      article.className = 'code-card';
      const heading = document.createElement('h2');
      heading.textContent = entry[language] || entry.ru || entry.kk || '';
      const description = document.createElement('p');
      description.textContent = entry.desc?.[language] || entry.desc?.ru || entry.desc?.kk || '';
      const tag = document.createElement('span');
      tag.className = 'code-category';
      tag.textContent = category[language];
      article.append(heading, description, tag);
      results.append(article);
    });

    count.textContent = copy[language].count(visible.length);
    empty.hidden = visible.length > 0;
  }

  search.addEventListener('input', render);
  categorySelect.addEventListener('change', render);
  clear.addEventListener('click', () => {
    search.value = '';
    categorySelect.value = 'all';
    render();
    search.focus();
  });
  new MutationObserver(() => { translateStatic(); render(); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  translateStatic();
  render();
})();

