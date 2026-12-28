/* B AI — instalación PWA, independiente del sistema de gestión. */
(() => {
  'use strict';
  const banner = document.getElementById('pwaBanner');
  const button = document.getElementById('pwaInstallBtn');
  const guide = document.getElementById('pwaGuide');
  if (!banner || !button || !guide) return;
  let installPrompt = null;
  let installed = false;
  const mode = window.matchMedia('(display-mode: standalone)');
  const standalone = () => installed || mode.matches || navigator.standalone === true;
  const showBanner = () => { banner.hidden = standalone(); };
  const showGuide = text => {
    guide.textContent = text;
    guide.hidden = false;
    button.setAttribute('aria-expanded', 'true');
  };
  const showManualSteps = () => {
    if (!window.isSecureContext || !/^https?:$/.test(location.protocol)) {
      showGuide('Esta es una copia local. Publica la carpeta completa en una dirección HTTPS y abre ese enlace en Chrome para Android.');
      return;
    }
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) {
      showGuide('En Safari, toca Compartir y elige Añadir a pantalla de inicio.');
    } else if (/Android/i.test(ua)) {
      showGuide('En Chrome, toca los tres puntos ⋮, elige Instalar aplicación o Añadir a pantalla de inicio y confirma la instalación.');
    } else {
      showGuide('En Chrome, usa el menú ⋮ o el ícono de instalación de la barra de direcciones. En Android, abre esta misma dirección en Chrome y elige Instalar aplicación.');
    }
  };
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    guide.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    showBanner();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installed = true;
    showBanner();
  });
  if (mode.addEventListener) mode.addEventListener('change', showBanner);
  else if (mode.addListener) mode.addListener(showBanner);
  button.addEventListener('click', async () => {
    if (standalone()) { showBanner(); return; }
    if (!installPrompt) { showManualSteps(); return; }
    const prompt = installPrompt;
    installPrompt = null;
    button.disabled = true;
    try {
      await prompt.prompt();
      const result = await prompt.userChoice;
      if (result?.outcome === 'accepted') showGuide('Instalación solicitada. Sigue las instrucciones de Android.');
      else showGuide('Instalación cancelada. Puedes volver a instalar desde el menú de Chrome.');
    } catch {
      showManualSteps();
    } finally {
      button.disabled = false;
    }
  });
  showBanner();
  if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(error => {
      console.warn('B AI: no se pudo activar el modo sin conexión.', error);
    });
  }
})();
