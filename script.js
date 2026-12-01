const $ = (selector) => document.querySelector(selector);

const modal = $('#scanModal');
const toast = $('#toast');

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

$('#scanBtn').addEventListener('click', openModal);
$('#emptyAction').addEventListener('click', openModal);
$('#closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

$('#fileInput').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    $('.upload-zone b').textContent = file.name;
  }
});

$('#analyzeBtn').addEventListener('click', () => {
  closeModal();
  showToast('Analyse lancée avec succès');
});

$('#notifyBtn').addEventListener('click', () => showToast('2 alertes actives nécessitent votre attention'));

document.querySelectorAll('.task input').forEach((checkbox) => {
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) showToast('Tâche marquée comme terminée');
  });
});

const viewLabels = {
  fields: ['⌗', 'Mes champs', 'Gérez vos parcelles, cultures et surfaces.'],
  diagnostic: ['◎', 'Diagnostic', 'Analysez une feuille ou une plante pour détecter les problèmes.'],
  weather: ['☀', 'Météo', 'Consultez les prévisions pour planifier vos activités.'],
  calendar: ['□', 'Calendrier', 'Organisez vos irrigations, traitements et récoltes.']
};

document.querySelectorAll('.nav-item[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const view = button.dataset.view;

    if (view === 'dashboard') {
      $('#dashboardView').classList.remove('hidden');
      $('#otherView').classList.add('hidden');
      return;
    }

    $('#dashboardView').classList.add('hidden');
    $('#otherView').classList.remove('hidden');
    const [icon, title, text] = viewLabels[view];
    $('#emptyIcon').textContent = icon;
    $('#emptyTitle').textContent = title;
    $('#emptyText').textContent = text;
  });
});

document.querySelector('.text-btn').addEventListener('click', () => {
  document.querySelector('[data-view="fields"]').click();
});
