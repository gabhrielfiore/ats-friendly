const form = document.querySelector('#resume-form');
const preview = document.querySelector('#resume-preview');

const definitions = {
  experiences: { template: 'experience-template', label: 'experiência' },
  education: { template: 'education-template', label: 'formação' },
  languages: { template: 'language-template', label: 'idioma' },
};

function escapeHtml(value = '') {
  return value.replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
}

function addItem(sectionName) {
  const definition = definitions[sectionName];
  const template = document.querySelector(`#${definition.template}`);
  const container = document.querySelector(`#${sectionName}`);
  container.querySelector('.empty-message')?.remove();
  container.append(template.content.cloneNode(true));
  updatePreview();
}

function valuesFrom(sectionName) {
  return [...document.querySelectorAll(`#${sectionName} .item-card`)].map(card =>
    Object.fromEntries([...card.querySelectorAll('[data-field]')].map(field => [field.dataset.field, field.value.trim()]))
  ).filter(item => Object.values(item).some(Boolean));
}

function setText(selector, value, fallback = '') {
  preview.querySelector(selector).textContent = value || fallback;
}

function renderList(sectionName, items) {
  const target = preview.querySelector(`[data-preview-list="${sectionName}"]`);
  const block = preview.querySelector(`[data-block="${sectionName}"]`);
  block.hidden = items.length === 0;

  if (sectionName === 'experiences') {
    target.innerHTML = items.map(item => `<div class="resume-item"><h3><span>${escapeHtml(item.role || 'Cargo')}${item.company ? ` — ${escapeHtml(item.company)}` : ''}</span><span>${escapeHtml(item.period)}</span></h3>${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}</div>`).join('');
  } else if (sectionName === 'education') {
    target.innerHTML = items.map(item => `<div class="resume-item"><h3><span>${escapeHtml(item.course || 'Curso')}</span><span>${escapeHtml(item.period)}</span></h3>${item.institution ? `<p class="subline">${escapeHtml(item.institution)}</p>` : ''}</div>`).join('');
  } else {
    target.innerHTML = items.map(item => `<p>${escapeHtml(item.language)}${item.level ? ` — ${escapeHtml(item.level)}` : ''}</p>`).join('');
  }
}

function updatePreview() {
  const data = new FormData(form);
  setText('[data-preview="name"]', data.get('name')?.trim(), 'Seu Nome Completo');

  const contact = ['email', 'phone', 'linkedin', 'location'].map(key => data.get(key)?.trim()).filter(Boolean).join('  •  ');
  setText('[data-preview="contact"]', contact);

  for (const field of ['summary', 'skills']) {
    const value = data.get(field)?.trim() || '';
    setText(`[data-preview="${field}"]`, value);
    preview.querySelector(`[data-block="${field}"]`).hidden = !value;
  }

  Object.keys(definitions).forEach(sectionName => renderList(sectionName, valuesFrom(sectionName)));
}

form.addEventListener('input', updatePreview);
form.addEventListener('change', updatePreview);

form.addEventListener('click', event => {
  const addButton = event.target.closest('.add-item');
  if (addButton) addItem(addButton.closest('[data-section]').dataset.section);

  const removeButton = event.target.closest('.remove-item');
  if (removeButton) {
    const section = removeButton.closest('[data-section]');
    removeButton.closest('.item-card').remove();
    const items = section.querySelector('.items');
    if (section.dataset.section === 'languages' && !items.querySelector('.item-card')) {
      items.innerHTML = '<p class="empty-message">Nenhum idioma adicionado.</p>';
    }
    updatePreview();
  }
});

document.querySelector('#download-pdf').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  const previousTitle = document.title;
  const candidateName = new FormData(form).get('name')?.trim() || 'curriculo';
  document.title = `Currículo - ${candidateName}`;
  window.print();
  document.title = previousTitle;
});

addItem('experiences');
addItem('education');
updatePreview();
