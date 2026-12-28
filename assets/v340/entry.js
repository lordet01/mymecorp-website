// Carry only the campaign tags we publish. Never attach a browser ID to a store visit.
(function () {
  'use strict';
  const search = new URLSearchParams(location.search);
  const source = search.get('utm_source');
  const campaign = search.get('utm_campaign');
  if (!['instagram', 'threads', 'facebook', 'creator', 'myme', 'google', 'youtube', 'tiktok'].includes(source)
      || !/^myme_(kr|jp|br|us|gb|ca|au|nz|ie|in|ph|sg|my|za|es|mx|co|ar|cl|pe|ec|de|at|ch|ee|ww)_(profile|hair|style)(_[0-9]{1,4})?$/.test(campaign)) return;
  const tags = new URLSearchParams({utm_source: source, utm_campaign: campaign});
  function store(url) {
    if (url.protocol !== 'https:') return;
    if (url.hostname === 'apps.apple.com' && url.pathname.endsWith('/id6759363960')) return 'ios';
    if (url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.mymecorp.myme') return 'android';
  }
  function destination(url) {
    if (store(url) === 'android') url.searchParams.set('referrer', tags.toString());
    return url.href;
  }
  function record(platform) {
    if (!platform) return;
    try {
      fetch('https://myme-https.external.intflow.dev/api/growth/country/store', {
        method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer',
        keepalive: true, body: JSON.stringify({source, campaign, platform})
      }).catch(() => {});
    } catch (_) { /* Store navigation remains available. */ }
  }
  window.mymeStoreRedirect = function (href) {
    const url = new URL(href);
    record(store(url));
    return destination(url);
  };
  function prepare() {
    for (const anchor of document.links) {
      const url = new URL(anchor.href);
      if (!store(url)) continue;
      anchor.href = destination(url);
      anchor.addEventListener('click', function () { record(store(url)); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepare, {once:true});
  else prepare();
})();
