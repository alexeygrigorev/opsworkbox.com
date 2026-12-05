/*
 * OpsWorkbox funnel plumbing (collector contract v1, aws-infra sandbox/opsworkbox).
 *
 * 1. Attribution: on the first page of a browser session, store the entry
 *    path, the referrer origin (external sites only) and UTM values in
 *    sessionStorage as the first touch. A page opened with UTM values becomes
 *    the last touch. Internal links never carry UTM parameters.
 * 2. Events: anonymous funnel actions go to the collector's /event endpoint
 *    and, when configured, to Umami. No email, name or free text.
 * 3. Notify me: post the waitlist signup to /signup. Leads are counted only
 *    by the collector (waitlist_saved); the client never reports a saved lead.
 */
(function () {
  'use strict';

  var FIRST_KEY = 'owb_first_touch_v1';
  var LAST_KEY = 'owb_last_touch_v1';
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var SLUG = /^[a-z0-9][a-z0-9_-]{0,39}$/;
  var COLLECTOR_ACTIONS = {
    workflow_guide_view: 'guide_view',
    worksheet_download_click: 'worksheet_download_click',
    workflow_tool_completed: 'workflow_tool_completed',
    course_preview_click: 'course_preview_click',
    course_preview_view: 'course_preview_view',
    starter_offer_click: 'starter_offer_click',
    maven_cohort_click: 'maven_cohort_click'
  };

  var script = document.currentScript;
  var collector = script && script.getAttribute('data-collector');
  if (!collector || collector.indexOf('https://') !== 0) collector = null; // never send to an insecure endpoint

  function store(key, value) {
    try { window.sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
  }

  function load(key) {
    try { return JSON.parse(window.sessionStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }

  // Collector rule: 1-100 chars of letters, digits, space and _ - + . % / : ~
  function cleanValue(value) {
    if (typeof value !== 'string') return '';
    // Must start with a letter, digit or underscore.
    return value.replace(/[^A-Za-z0-9 _+.%\/:~-]/g, '').replace(/^[^A-Za-z0-9_]+/, '').slice(0, 100).trim();
  }

  function cleanPath(path) {
    // Collector rule: lowercase segments of a-z 0-9 _ ~ . -, no "..", max 120.
    var p = (path || '/').toLowerCase().replace(/[^a-z0-9\/._~-]/g, '').replace(/\/{2,}/g, '/');
    if (p.charAt(0) !== '/' || p.indexOf('..') !== -1 || p.length > 120) return '/';
    return p;
  }

  function utmFromUrl() {
    var found = {};
    try {
      var params = new URLSearchParams(window.location.search);
      for (var i = 0; i < UTM.length; i++) {
        var v = cleanValue(params.get(UTM[i]) || '');
        if (v) found[UTM[i]] = v;
      }
    } catch (e) { /* old browser */ }
    return found;
  }

  // Origin of an external referrer ("https://www.google.com/"), else "".
  function externalReferrer() {
    try {
      if (!document.referrer) return '';
      var url = new URL(document.referrer);
      if (url.hostname === window.location.hostname) return '';
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
      return url.protocol + '//' + url.hostname + '/';
    } catch (e) {
      return '';
    }
  }

  function pageType(path) {
    if (path === '/' || path === '/index.html') return 'home';
    if (path === '/systemology/') return 'method';
    var m = /^\/(industries|workflows|guides|compare|course|cohort)\/(.*)$/.exec(path);
    if (!m) return 'other';
    if (m[1] === 'industries') return 'industry';
    if (m[1] === 'workflows') return m[2] ? 'workflow' : 'workflows';
    if (m[1] === 'guides') return m[2] ? 'guide' : 'guides';
    return m[1];
  }

  var currentUtm = utmFromUrl();
  var firstTouch = load(FIRST_KEY);
  if (!firstTouch || typeof firstTouch !== 'object') {
    firstTouch = { path: cleanPath(window.location.pathname), referrer: externalReferrer() };
    for (var u in currentUtm) firstTouch[u] = currentUtm[u];
    store(FIRST_KEY, firstTouch);
  }
  if (Object.keys(currentUtm).length) store(LAST_KEY, currentUtm);
  var lastUtm = load(LAST_KEY) || currentUtm;

  // Attribution fields shared by /signup and /event (contract v1).
  function attribution() {
    var a = { path: cleanPath(window.location.pathname), referrer: externalReferrer() };
    for (var i = 0; i < UTM.length; i++) if (lastUtm[UTM[i]]) a[UTM[i]] = lastUtm[UTM[i]];
    var ft = { path: firstTouch.path || '/', referrer: firstTouch.referrer || '' };
    for (var j = 0; j < UTM.length; j++) if (firstTouch[UTM[j]]) ft[UTM[j]] = firstTouch[UTM[j]];
    a.first_touch = ft;
    return a;
  }

  function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    var b = new Uint8Array(16);
    window.crypto.getRandomValues(b);
    b[6] = (b[6] & 15) | 64;
    b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  function trackUmami(name, niche, context) {
    var props = {
      entry_type: pageType(firstTouch.path || '/'),
      page_type: funnelPage || pageType(window.location.pathname),
      niche: niche && SLUG.test(niche) ? niche : 'none'
    };
    Object.keys(context || {}).forEach(function (key) { props[key] = context[key]; });
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, props);
  }

  var UMAMI_ACTIONS = {
    workflow_tool_completed: 'tool_completed',
    worksheet_download_click: 'resource_click',
    course_preview_click: 'offer_cta_click',
    course_preview_view: 'offer_view',
    starter_offer_click: 'buy_click',
    maven_cohort_click: 'cohort_click'
  };

  function track(name, niche, context) {
    var action = COLLECTOR_ACTIONS[name];
    if (collector && action) {
      var body = attribution();
      body.event_id = uuid();
      body.action = action;
      if (niche && SLUG.test(niche)) body.niche = niche;
      try {
        fetch(collector + '/event', {
          method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
        }).catch(function () { /* analytics only: ignore */ });
      } catch (e) { /* ignore */ }
    }

    if (UMAMI_ACTIONS[name]) trackUmami(UMAMI_ACTIONS[name], niche, context);
  }

  var funnelPage = document.body.getAttribute('data-funnel-page');
  var pageNiche = document.body.getAttribute('data-niche') || '';
  var courseNiche = '';
  var contentPage = /^(?:\/industries\/[^/]+\/|\/workflows\/[^/]+\/|\/guides\/[^/]+\/|\/compare\/[^/]+\/|\/systemology\/)$/;
  if (contentPage.test(window.location.pathname)) trackUmami('content_view', pageNiche);

  if (funnelPage === 'workflow' && pageNiche) track('workflow_guide_view', pageNiche);

  if (funnelPage === 'workflow' && SLUG.test(pageNiche)) {
    document.addEventListener('opsworkbox:tool-completed', function () {
      track('workflow_tool_completed', pageNiche);
    }, { once: true });
  }

  // The selector includes published guides and can add one known campaign job.
  if (funnelPage === 'course') {
    var preselect = document.querySelector('[data-workflow-select]');
    var requested = new URLSearchParams(window.location.search).get('workflow') || '';
    if (preselect && SLUG.test(requested)) {
      var exists = Array.prototype.some.call(preselect.options, function (option) {
        return option.value === requested;
      });
      var jobs = document.getElementById('course-workflows');
      var campaignJobs = jobs ? JSON.parse(jobs.textContent) : {};
      if (!exists && Object.prototype.hasOwnProperty.call(campaignJobs, requested)) {
        preselect.add(new Option(campaignJobs[requested], requested));
        exists = true;
      }
      if (exists) {
        courseNiche = requested;
        preselect.value = requested;
        preselect.closest('[data-workflow-picker]').hidden = false;
      }
    }
    var courseCases = document.getElementById('course-cases');
    var projects = courseCases ? JSON.parse(courseCases.textContent) : {};
    var project = courseNiche && projects[courseNiche];
    if (project) {
      document.querySelectorAll('[data-course-field]').forEach(function (element) {
        var value = project[element.getAttribute('data-course-field')];
        if (value) element.textContent = value;
      });
      var audience = document.querySelector('[data-course-audience]');
      if (project.audience && audience) audience.textContent = 'For ' + project.audience;
      var artwork = document.getElementById('course-project-art');
      if (artwork) {
        artwork.querySelector('img').src = '/assets/illustrations/' + courseNiche + '.webp';
        artwork.hidden = false;
      }
    }
    if (courseNiche && preselect) preselect.closest('[data-workflow-picker]').hidden = true;

    var buy = document.querySelector('[data-course-buy]');
    var enrollment = document.getElementById('course-enrollment');
    if (buy && enrollment) {
      var offerTracked = false;
      buy.addEventListener('click', function () {
        enrollment.showModal();
        enrollment.querySelector('h2').focus();
        if (!offerTracked) {
          offerTracked = true;
          track('starter_offer_click', courseNiche, { offer: 'starter_course' });
        }
      });
      enrollment.addEventListener('close', function () { buy.focus(); });
    }
    track('course_preview_view', courseNiche, { offer: 'starter_course' });
  }

  document.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('[data-funnel-event]') : null;
    if (!el) return;
    var name = el.getAttribute('data-funnel-event');
    if (name === 'course_preview_click') {
      var articleNiche = el.getAttribute('data-event-workflow');
      track(name, articleNiche && SLUG.test(articleNiche) ? articleNiche : pageNiche, { offer: 'starter_course' });
    }
    else if (name === 'worksheet_download_click') track(name, pageNiche, { resource: 'worksheet' });
    else if (name === 'tool_preview_click') trackUmami('resource_click', el.getAttribute('data-event-workflow') || pageNiche, { resource: 'tool' });
    else if (name === 'maven_cohort_click') track(name, courseNiche || pageNiche, { offer: 'maven_cohort' });
  });

  // Waitlist forms.
  var MESSAGES = {
    offline: "You look offline, so nothing was saved. Press Notify me again once you're connected.",
    // Ambiguous failures: the save may have happened, so do not claim it didn't.
    network: "We couldn't reach the server so we don't know if your email got saved, press Notify me to try again.",
    rate: "That's a lot of tries in a row, wait a minute and press Notify me again.",
    server: "Something went wrong on our end and we can't tell if your email got saved, press Notify me to try again.",
    rejected: "The sign-up wasn't accepted, check the email address and press Notify me again."
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-lead-form]'), function (form) {
    if (!collector) return; // form stays hidden: no dead CTA
    form.hidden = false;
    var fallback = form.parentNode.querySelector('[data-lead-fallback]');
    if (fallback) fallback.hidden = true;

    var button = form.querySelector('[data-notify-submit]');
    var status = form.querySelector('[data-notify-status]');
    var emailError = form.querySelector('[data-field-error=email]');
    var consentError = form.querySelector('[data-field-error=consent]');
    var done = form.parentNode.querySelector('[data-notify-done]');
    var email = form.querySelector('input[name=email]');
    var consent = form.querySelector('input[name=consent]');
    var submitConsent = form.hasAttribute('data-submit-consent');
    var trap = form.querySelector('input[name=website]');
    var select = form.querySelector('[data-workflow-select]');
    var list = form.getAttribute('data-intent');
    var signupEvent = list === 'maven_cohort' ? 'cohort_signup_' : 'signup_';
    var consentVersion = form.getAttribute('data-consent-version') || '';
    var label = button.textContent;
    var eventId = uuid(); // kept across retries of the same signup
    var busy = false;
    var submitTracked = false;

    function setBusy(on) {
      busy = on;
      // aria-disabled rather than disabled keeps keyboard focus on the button.
      if (on) {
        button.setAttribute('aria-disabled', 'true');
        button.setAttribute('aria-busy', 'true');
        button.textContent = 'Saving…';
      } else {
        button.removeAttribute('aria-disabled');
        button.removeAttribute('aria-busy');
        button.textContent = label;
      }
    }

    function showError(key) {
      status.textContent = '';
      var box = document.createElement('div');
      box.className = 'callout callout--danger';
      box.setAttribute('role', 'alert');
      var p = document.createElement('p');
      p.textContent = MESSAGES[key];
      box.appendChild(p);
      status.appendChild(box);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (busy) return;
      status.textContent = '';
      var value = (email.value || '').trim();
      var validEmail = value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      // Each error sits next to its own field; no summary callout.
      emailError.hidden = validEmail;
      email.setAttribute('aria-invalid', validEmail ? 'false' : 'true');
      var validConsent = submitConsent || (consent && consent.checked);
      if (consent && consentError) {
        consentError.hidden = validConsent;
        consent.setAttribute('aria-invalid', validConsent ? 'false' : 'true');
      }
      if (!validEmail || !validConsent) {
        (validEmail && consent ? consent : email).focus();
        return;
      }
      if (navigator.onLine === false) {
        showError('offline');
        return;
      }

      var niche = (select && select.value) || pageNiche || '';
      var payload = attribution();
      payload.email = value;
      payload.list = list;
      payload.consent = true;
      payload.event_id = eventId;
      payload.website = trap ? trap.value : '';
      if (consentVersion) payload.consent_version = consentVersion;
      if (niche && SLUG.test(niche)) payload.niche = niche;

      if (!submitTracked) {
        submitTracked = true;
        trackUmami(signupEvent + 'submit', niche, { offer: list });
      }
      setBusy(true);
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = window.setTimeout(function () { if (controller) controller.abort(); }, 15000);
      fetch(collector + '/signup', {
        method: 'POST', mode: 'cors', credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        window.clearTimeout(timer);
        return response.json().catch(function () { return {}; }).then(function (data) {
          setBusy(false);
          if (response.ok && data && data.ok === true) {
            form.hidden = true;
            Array.prototype.forEach.call(document.querySelectorAll('[data-hide-on-success]'), function (el) { el.hidden = true; });
            if (done) { done.hidden = false; done.focus(); }
            // An acknowledgement includes already registered addresses. Only AWS counts new leads.
            if (!payload.website) {
              var key = 'owb_accepted_' + list;
              if (!load(key)) {
                store(key, true);
                trackUmami(signupEvent + 'accepted', niche, { offer: list });
              }
            }
            return;
          }
          if (response.status === 429) { showError('rate'); return; }
          if (response.ok || response.status >= 500) { showError('server'); return; }
          var code = data && (data.error || data.code);
          if (code === 'invalid_email') {
            emailError.hidden = false;
            email.setAttribute('aria-invalid', 'true');
            email.focus();
          } else {
            showError('rejected');
          }
        });
      }).catch(function () {
        window.clearTimeout(timer);
        setBusy(false);
        showError(navigator.onLine === false ? 'offline' : 'network');
      });
    });
  });
})();
