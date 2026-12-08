(() => {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const incoming = new URLSearchParams(window.location.search);
  const links = document.querySelectorAll('#offer a[href^="https://app.lava.top/products/"]');

  for (const link of links) {
    const destination = new URL(link.href);
    for (const key of keys) {
      const value = incoming.get(key);
      if (value) destination.searchParams.set(key, value);
    }
    link.href = destination.href;
  }
})();
