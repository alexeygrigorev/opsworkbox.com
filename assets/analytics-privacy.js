(function () {
  'use strict';

  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  var token = /^[a-z0-9][a-z0-9._~-]{0,79}$/i;
  var properties = ['page_type', 'entry_type', 'niche', 'source', 'campaign', 'resource', 'offer', 'placement'];
  var params = new URLSearchParams(location.search);
  var testing = params.get('utm_source') === 'test';
  try {
    if (testing) sessionStorage.setItem('owb_analytics_test', '1');
    testing = testing || sessionStorage.getItem('owb_analytics_test') === '1';
  } catch (error) { /* storage is optional */ }

  function referrerOrigin(value) {
    try {
      var referrer = new URL(value);
      if (referrer.hostname.replace(/^www\./, '') === location.hostname.replace(/^www\./, '')) return '';
      return ['https:', 'http:'].includes(referrer.protocol) ? referrer.origin : '';
    } catch (error) {
      return '';
    }
  }

  var campaign = new URLSearchParams();
  utmKeys.forEach(function (key) {
    var value = params.get(key);
    if (value && token.test(value)) campaign.set(key, value);
  });

  var entry = {
    source: campaign.get('utm_source') || campaign.get('utm_medium')
      || referrerOrigin(document.referrer).replace(/^https?:\/\/(www\.)?/, '') || 'direct',
    campaign: campaign.get('utm_campaign') || ''
  };
  try {
    var saved = sessionStorage.getItem('owb_analytics_entry');
    if (saved) entry = JSON.parse(saved);
    else sessionStorage.setItem('owb_analytics_entry', JSON.stringify(entry));
  } catch (error) { /* storage is optional */ }

  window.opsworkboxAnalyticsPayload = function (type, payload) {
    var canonical = document.querySelector('link[rel="canonical"]');
    if (testing || navigator.globalPrivacyControl === true || !canonical || type !== 'event') return false;

    var path = new URL(canonical.href).pathname;
    var safe = {
      website: payload.website,
      hostname: payload.hostname,
      screen: payload.screen,
      language: payload.language,
      url: path + (campaign.size ? '?' + campaign.toString() : ''),
      referrer: referrerOrigin(payload.referrer)
    };
    if (payload.name) {
      safe.name = payload.name;
      safe.data = {};
      properties.forEach(function (key) {
        var value = key === 'source' || key === 'campaign' ? entry[key] : payload.data && payload.data[key];
        if (typeof value === 'string' && token.test(value)) safe.data[key] = value;
      });
    }
    return safe;
  };
})();
