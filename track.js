/* ボタン計測: クリックを判別して dataLayer へ送る。GA4 への送信は GTM 側で行う。
   イベント名: tel_click / contact_click / line_click / cta_click / contact_form_submit（thanks.html では generate_lead） */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];

  var AREAS = [
    ['.promo-bar', '告知バー'],
    ['.sticky-cta', 'スマホ固定ボタン'],
    ['.header', 'ヘッダー'],
    ['.hero-slider', 'ヒーロー'],
    ['.season-plans', '季節プラン'],
    ['.reserve-box', '予約ボックス'],
    ['.cta-banner', 'CTAバナー'],
    ['.footer', 'フッター'],
    ['main', '本文'],
    ['section', '本文']
  ];

  function areaOf(el) {
    var tagged = el.closest('[data-track-area]');
    if (tagged) return tagged.getAttribute('data-track-area');
    for (var i = 0; i < AREAS.length; i++) {
      if (el.closest(AREAS[i][0])) return AREAS[i][1];
    }
    return 'その他';
  }

  function labelOf(a) {
    var head = a.querySelector('.hs-title, h2, h3, h4');
    var t = a.getAttribute('data-track-label') || (head && head.textContent) || a.getAttribute('aria-label') || a.textContent || '';
    t = t.replace(/\s+/g, ' ').trim();
    return t.length > 60 ? t.slice(0, 60) : t;
  }

  function classify(a) {
    var href = a.getAttribute('href') || '';
    var low = href.toLowerCase();
    if (low.indexOf('tel:') === 0) return { ev: 'tel_click', type: 'tel' };
    if (low.indexOf('contact.html') !== -1) return { ev: 'contact_click', type: 'contact' };
    if (low.indexOf('line.me') !== -1) return { ev: 'line_click', type: 'line' };
    if (low.indexOf('instagram.com') !== -1) return { ev: 'cta_click', type: 'sns_instagram' };
    if (low.indexOf('facebook.com') !== -1) return { ev: 'cta_click', type: 'sns_facebook' };
    if (low.indexOf('x.com/') !== -1 || low.indexOf('twitter.com') !== -1) return { ev: 'cta_click', type: 'sns_x' };
    if (low.indexOf('maruji.jp') !== -1) return { ev: 'cta_click', type: 'stay' };
    if (/\.pdf(\?|#|$)/.test(low)) return { ev: 'cta_click', type: 'pdf' };
    if (low.indexOf('google.') !== -1 && low.indexOf('map') !== -1) return { ev: 'cta_click', type: 'map' };
    if (a.closest('.hero-slider, .season-plans, .promo-bar, .reserve-box, .cta-banner, .hub-grid')) {
      return { ev: 'cta_click', type: 'plan_nav' };
    }
    return null;
  }

  function planOf(href) {
    var m = /[?&]plan=([^&#]+)/.exec(href || '');
    if (!m) return '';
    try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return m[1]; }
  }

  function send(ev, data) {
    data.event = ev;
    window.dataLayer.push(data);
    if (typeof window.clarity === 'function') {
      try { window.clarity('event', ev); } catch (e) {}
    }
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var c = classify(a);
    if (!c) return;
    var href = a.getAttribute('href');
    send(c.ev, {
      cta_type: c.type,
      cta_area: areaOf(a),
      cta_label: labelOf(a),
      link_url: a.href || href,
      plan: planOf(href)
    });
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.matches || !f.matches('form.contact-form')) return;
    var typeEl = f.querySelector('input[type="radio"]:checked');
    var info = { form_type: typeEl ? (typeEl.value || '') : '', plan: '' };
    var msg = f.querySelector('#message');
    var m = msg && /^【(.+?)】/.exec(msg.value || '');
    if (m) info.plan = m[1];
    try { sessionStorage.setItem('marujiLead', JSON.stringify(info)); } catch (err) {}
    send('contact_form_submit', { cta_type: 'form', cta_area: 'お問い合わせフォーム', cta_label: '送信', form_type: info.form_type, plan: info.plan });
  }, true);
})();
