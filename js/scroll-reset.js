
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) {
      const pageUrl = new URL(location.href);
      pageUrl.hash = '';
      history.replaceState(history.state, '', pageUrl);
    }
    window.addEventListener('pageshow', () => window.scrollTo(0, 0));
  