(function () {
  const KEY = 'birdgamePortfolioProfile';
  const form = document.getElementById('profileForm');
  const photoInput = document.getElementById('photoInput');
  const preview = document.getElementById('photoPreview');
  const status = document.getElementById('saveStatus');
  let photo = '';
  function readProfile() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; } }
  function showPhoto(value) {
    photo = value || '';
    preview.replaceChildren();
    if (photo) { const img = document.createElement('img'); img.src = photo; img.alt = 'Selected profile photo'; preview.append(img); }
    else preview.textContent = '✦';
  }
  const saved = readProfile();
  ['name', 'headline', 'about', 'location', 'contact'].forEach((key) => { if (saved[key]) form.elements[key].value = saved[key]; });
  showPhoto(saved.photo);
  photoInput.addEventListener('change', () => {
    const file = photoInput.files && photoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { status.textContent = 'Choose an image file.'; photoInput.value = ''; return; }
    if (file.size > 3 * 1024 * 1024) { status.textContent = 'Choose an image smaller than 3 MB.'; photoInput.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { showPhoto(String(reader.result)); status.textContent = 'Photo ready. Save to keep it on this device.'; };
    reader.readAsDataURL(file);
  });
  document.getElementById('removePhoto').addEventListener('click', () => { showPhoto(''); photoInput.value = ''; status.textContent = 'Photo removed. Save to apply the change.'; });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()); data.photo = photo;
    try { localStorage.setItem(KEY, JSON.stringify(data)); status.textContent = 'Saved on this device. Open the portfolio to preview it.'; }
    catch (_) { status.textContent = 'Could not save. Try a smaller photo or clear browser storage.'; }
  });
  document.getElementById('resetProfile').addEventListener('click', () => { localStorage.removeItem(KEY); form.reset(); showPhoto(''); status.textContent = 'Saved profile cleared from this device.'; });
})();
