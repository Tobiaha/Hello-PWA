(async () => {
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('js/sw.js');
      console.log('Service Worker Registered');
    } catch (e) {
      console.log(e.message);
    }
  }
})();
