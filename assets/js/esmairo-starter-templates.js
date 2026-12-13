(function () {
  'use strict';
  document.addEventListener('click', async function (event) {
    var button = event.target.closest('[data-esd-import]');
    if (!button) return;
    var slug = button.getAttribute('data-esd-import');
    var mode = document.getElementById('esd-import-mode').value;
    if (mode === 'replace' && !window.confirm('Replace mode moves only imported pages to Trash and permanently deletes importer-created menus. Your posts, media and manually created pages remain. Continue?')) return;
    var status = document.getElementById('esd-import-status');
    button.disabled = true;
    status.classList.remove('is-error');
    status.textContent = 'Importing pages, menus and language variants…';
    var form = new URLSearchParams({ action: 'esmairo_starter_import', nonce: ESMAIRO_STARTER.nonce, demo: slug, mode: mode });
    try {
      var response = await fetch(ESMAIRO_STARTER.ajaxUrl, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, body: form.toString() });
      var result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.data && result.data.message ? result.data.message : 'The import could not be completed.');
      status.textContent = result.data.message + ' Visit the site to review it, then edit page content in Elementor when Elementor is installed.';
      window.setTimeout(function () { window.location.reload(); }, 1400);
    } catch (error) {
      button.disabled = false;
      status.classList.add('is-error');
      status.textContent = error.message || 'The import could not be completed.';
    }
  });
})();
