(() => {
  const grid = document.querySelector('.document-grid');
  if (!grid) return;

  const escapeText = (value) => String(value ?? '');
  fetch('documents/documents.json', { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error('Le catalogue des documents est momentanément indisponible.');
      return response.json();
    })
    .then((documents) => {
      if (!Array.isArray(documents)) return;
      documents.forEach((documentInfo) => {
        if (!documentInfo || typeof documentInfo.file !== 'string') return;
        const card = document.createElement('article');
        card.className = 'document-card';
        const icon = document.createElement('div');
        icon.className = 'document-icon report-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = (documentInfo.file.split('.').pop() || 'DOC').slice(0, 4).toUpperCase();
        const details = document.createElement('div');
        const type = document.createElement('span');
        type.className = 'document-type';
        type.textContent = 'DOCUMENT';
        const heading = document.createElement('h3');
        heading.textContent = escapeText(documentInfo.title || documentInfo.file);
        const description = document.createElement('p');
        description.textContent = escapeText(documentInfo.description || 'Document partagé par EcoTerra Mine.');
        const link = document.createElement('a');
        link.href = `documents/${documentInfo.file.split('/').map(encodeURIComponent).join('/')}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.append(document.createTextNode('Ouvrir le document '));
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        link.append(arrow);
        details.append(type, heading, description, link);
        card.append(icon, details);
        grid.append(card);
      });
    })
    .catch((error) => console.warn('Ressources EcoTerra :', error.message));
})();
