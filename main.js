/* ホテル丸治 共通スクリプト（全ページで読み込む） */
(() => {
  'use strict';

  /* モバイルメニューの開閉 */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    const setMenu = (open) => {
      navMenu.classList.toggle('active', open);
      document.body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      menuToggle.innerHTML = open
        ? '<i class="fas fa-times" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    };

    menuToggle.addEventListener('click', () => {
      setMenu(!navMenu.classList.contains('active'));
    });

    // メニュー内のリンクを踏んだら閉じる
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* スクロールでヘッダーを白背景・ロゴを緑金に切り替える（トップページのみ。下層は常時白） */
  const header = document.getElementById('header');
  const siteLogo = document.getElementById('site-logo');
  if (header && !document.body.classList.contains('subpage')) {
    const onScroll = () => {
      const isScrolled = window.scrollY > 50;
      header.classList.toggle('scrolled', isScrolled);
      if (siteLogo) {
        siteLogo.src = isScrolled ? 'images/maruji_logo.svg' : 'images/maruji_logo_white.svg';
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* スクロールに応じたフェードイン */
  const fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });

    fadeElements.forEach((el) => observer.observe(el));

    // 画面内にある要素は即時表示
    requestAnimationFrame(() => {
      fadeElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('visible');
        }
      });
    });
  }

  /* 会席料理の自動スライダー（お料理ページ） */
  document.querySelectorAll('.auto-slider-track').forEach((track) => {
    const items = Array.from(track.children);
    if (items.length <= 1) return;

    items.forEach((item, i) => item.classList.toggle('is-active', i === 0));

    let index = 0;
    setInterval(() => {
      items[index].classList.remove('is-active');
      index = (index + 1) % items.length;
      items[index].classList.add('is-active');
    }, 3000);
  });

  /* ホテル丸治 オリジナル案内チャットボット */
  const initMarujiChatbot = () => {
    if (document.getElementById('mj-chat-launcher')) return;

    const MENU_OPTIONS = [
      { label: '🥂 宴会・忘年会/新年会', key: 'plan' },
      { label: '📅 12月の空き状況', key: 'availability' },
      { label: '🏛️ 会場・人数・個室', key: 'rooms' },
      { label: '🍱 お届けお弁当', key: 'bento' },
      { label: '🎍 お祝い・ご法要', key: 'celebration' },
      { label: '🚌 送迎バス・アクセス', key: 'access' },
      { label: '📞 お問い合わせ・予約', key: 'contact' }
    ];

    const RESPONSES = {
      welcome: {
        html: 'こんにちは！<strong>ホテル丸治（宇都宮）</strong>のご案内コンシェルジュです。<br>ご宴会・個室・お弁当・お祝いなど、知りたい項目をお選びいただくか、キーワード（例：忘年会、送迎バス、駐車場）をご入力ください。',
        options: MENU_OPTIONS
      },
      plan: {
        html: '<strong>【季節の宴会プラン】</strong><br>• <strong>忘年会</strong>（11/16〜12/28）：会席 4,500円～／大皿 4,000円～<br>• <strong>新年会</strong>（1/2〜2/28）：会席 4,500円～／大皿 4,000円～<br>• <strong>飲み放題（2時間）</strong>：お1人様 2,500円<br>• <strong>謝恩会・卒団式</strong>：大人 6,000円（お子様料金あり）',
        links: [
          { label: '宴会プラン一覧を見る', href: '/plan.html' },
          { label: '忘年会プランの詳細', href: '/bounenkai.html' },
          { label: '新年会プランの詳細', href: '/shinnenkai.html' }
        ],
        options: [
          { label: '📅 12月の空き状況', key: 'availability' },
          { label: '🚌 送迎バスについて', key: 'bus' },
          { label: '📞 空き確認・見積り依頼', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      availability: {
        html: '<strong>【12月の宴会御予約・空き状況】</strong><br>最新の空き状況カレンダー（12月14日現在）を新着情報に掲載しております。<br>金曜・土曜を中心に満席の日が増えておりますが、平日や日曜日は空きがあるお日にちもございます。',
        links: [
          { label: '12月 空き状況カレンダーを見る', href: '/news_banquet_availability/', accent: true },
          { label: '電話で最新の空き状況を確認 (028-621-2211)', href: 'tel:028-621-2211' }
        ],
        options: [
          { label: '🥂 忘年会プランを見る', key: 'plan' },
          { label: '📝 WEBお問い合わせへ', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      rooms: {
        html: '<strong>【宴会場・個室のご案内】</strong><br>少人数から最大180名様（立食250名様）まで対応可能です。<br>• <strong>7階 松竹梅</strong>：正餐150名／立食250名（分割利用可）<br>• <strong>3階 長生・鶴亀</strong>：和室椅子席<br>• <strong>2階 蓬莱・末広</strong>：正餐45名〜90名（会議最大170名）<br>• <strong>1階 池上・泉</strong>：各30名（池上は大谷石のお部屋）',
        links: [
          { label: '宴会場の写真・詳細を見る', href: '/banquet.html' }
        ],
        options: [
          { label: '🥂 宴会プランを見る', key: 'plan' },
          { label: '🎤 プロジェクター・設備', key: 'facility' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      facility: {
        html: '<strong>【設備・備品のご案内】</strong><br>BGM音響・高速Wi-Fiを完備しております。また、プロジェクター・スクリーンのご用意もございます（要予約）。会議・研修・謝恩会・卒団式での映像上映にもご好評いただいております。',
        links: [
          { label: '宴会場・設備の詳細を見る', href: '/banquet.html' },
          { label: '卒団式・壮行会プラン', href: '/sotsudan.html' }
        ],
        options: [
          { label: '📞 お問い合わせ・相談', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      bento: {
        html: '<strong>【お届けお弁当・仕出し】</strong><br>会議用からご法要・お祝いまで、ホテルメイドのお弁当をご指定の場所へお届けいたします。<br>例：ミヤリー弁当 1,500円／黄ぶな弁当 1,800円／銀鱈西京焼弁当 2,300円／四季彩幕の内 2,500円／黒毛和牛しぐれ焼 2,700円／うな重 3,300円〜（税込）',
        links: [
          { label: 'お弁当メニュー・写真を見る', href: '/bento.html' },
          { label: '電話でご注文・ご相談', href: 'tel:028-621-2211' }
        ],
        options: [
          { label: '📝 WEBでお問い合わせ', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      celebration: {
        html: '<strong>【お祝い・ご法要（完全個室）】</strong><br>「お祝い事は丸治で丸く治める」<br>七五三・お宮参り・お食い初め・初誕生・お顔合わせ・長寿のお祝いなど、完全個室と本格祝会席でお迎えいたします。ご法要後のお食事（お斎）も落ち着いた個室で承ります。',
        links: [
          { label: 'お祝いプランの詳細を見る', href: '/celebration.html' },
          { label: '月替わりお料理（会席）', href: '/food.html' }
        ],
        options: [
          { label: '🏛️ 個室（1階・3階）を見る', key: 'rooms' },
          { label: '📞 お問い合わせ・予約', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      bus: {
        html: '<strong>【無料送迎バスについて】</strong><br><strong>10名様以上</strong>のご宴会では、28名乗りマイクロバス（2台完備）による無料送迎を承っております（要予約）。台数に限りがございますので、お早めにご相談ください。',
        links: [
          { label: '送迎について問い合わせる', href: '/contact.html' }
        ],
        options: [
          { label: '🚃 アクセス・駐車場を見る', key: 'access' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      access: {
        html: '<strong>【アクセス・送迎バス】</strong><br>〒320-0034 栃木県宇都宮市泉1-22<br>• <strong>電車</strong>：東武宇都宮駅より徒歩圏内／JR宇都宮駅西口よりバス・車で約5分<br>• <strong>送迎バス</strong>：10名様以上のご宴会で無料送迎あり（28名乗り×2台・要予約）',
        links: [
          { label: 'アクセス・地図ページを見る', href: '/access.html' }
        ],
        options: [
          { label: '🚌 送迎バスの詳細', key: 'bus' },
          { label: '📞 電話する (028-621-2211)', key: 'contact' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      seasonal_item: {
        html: '<strong>【季節の特別商品】</strong><br>毎年ご好評をいただいている、板場手づくりの「2027年 おせち料理」および「特製恵方巻」のご予約も承っております。',
        links: [
          { label: '2027年 おせち料理のご案内', href: '/news_osechi/' },
          { label: '特製恵方巻のご案内', href: '/news_ehomaki/' }
        ],
        options: [
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      stay: {
        html: '<strong>【ご宿泊について】</strong><br>ご宿泊のご予約・お部屋案内は、ホテル丸治 宿泊公式サイトにて承っております。宴会後のご宿泊パックのご相談もお気軽にどうぞ。',
        links: [
          { label: '宿泊公式サイト (maruji.jp) へ', href: 'https://www.maruji.jp/', external: true }
        ],
        options: [
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      },
      contact: {
        html: '<strong>【ご予約・お問い合わせ】</strong><br>お電話またはWEBお問い合わせフォームにて承っております。<br>お電話：<strong>028-621-2211</strong>（代表）',
        links: [
          { label: '今すぐ電話する (028-621-2211)', href: 'tel:028-621-2211', accent: true },
          { label: 'お問い合わせフォームへ', href: '/contact.html' }
        ],
        options: [
          { label: '📅 12月の空き状況を見る', key: 'availability' },
          { label: '↩ 最初のメニューへ', key: 'welcome' }
        ]
      }
    };

    const matchKeyword = (text) => {
      const q = text.toLowerCase();
      if (/空き|空室|予約状況|カレンダー|12月/.test(q)) return 'availability';
      if (/忘年|新年|謝恩|卒園|卒団|壮行|飲み放題|プラン|料金|予算|宴会/.test(q)) return 'plan';
      if (/部屋|会場|広さ|人数|何名|松竹梅|長生|鶴亀|末広|蓬莱|池上|泉|個室|会議|研修/.test(q)) return 'rooms';
      if (/プロジェクタ|スクリーン|wi-?fi|音響|マイク/.test(q)) return 'facility';
      if (/弁当|仕出し|配達|宅配|ケータリング|うなぎ|鰻/.test(q)) return 'bento';
      if (/祝|七五三|お宮参り|食い初|初誕生|顔合わせ|長寿|還暦|法要|法事|お斎/.test(q)) return 'celebration';
      if (/バス|送迎/.test(q)) return 'bus';
      if (/アクセス|場所|住所|地図|駐車場|駅|行き方/.test(q)) return 'access';
      if (/おせち|恵方巻|ランチ/.test(q)) return 'seasonal_item';
      if (/宿泊|ホテル|泊ま/.test(q)) return 'stay';
      if (/電話|問い合|連絡|予約|見積/.test(q)) return 'contact';
      return null;
    };

    const launcher = document.createElement('button');
    launcher.id = 'mj-chat-launcher';
    launcher.className = 'mj-chat-launcher';
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'ホテル丸治 案内チャットを開く');
    launcher.innerHTML = '<i class="fas fa-comments" aria-hidden="true"></i><span>ご案内チャット</span>';

    const win = document.createElement('section');
    win.id = 'mj-chat-window';
    win.className = 'mj-chat-window';
    win.setAttribute('aria-label', 'ホテル丸治 ご案内チャット');
    win.innerHTML = `
      <div class="mj-chat-header">
        <div class="mj-chat-header-title">
          <div class="mj-chat-avatar"><i class="fas fa-concierge-bell" aria-hidden="true"></i></div>
          <div>
            <h3>ホテル丸治 ご案内窓口</h3>
            <span>宇都宮 宴会・お弁当・お祝い</span>
          </div>
        </div>
        <div class="mj-chat-header-actions">
          <button type="button" class="mj-chat-icon-btn" id="mj-chat-reset" title="最初からやり直す" aria-label="最初からやり直す"><i class="fas fa-redo" aria-hidden="true"></i></button>
          <button type="button" class="mj-chat-icon-btn" id="mj-chat-close" title="閉じる" aria-label="チャットを閉じる"><i class="fas fa-times" aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="mj-chat-messages" id="mj-chat-messages"></div>
      <form class="mj-chat-form" id="mj-chat-form">
        <input type="text" class="mj-chat-input" id="mj-chat-input" placeholder="質問を入力（例：忘年会、送迎バス）" aria-label="質問を入力">
        <button type="submit" class="mj-chat-send" aria-label="送信"><i class="fas fa-paper-plane" aria-hidden="true"></i></button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(win);

    const msgBox = document.getElementById('mj-chat-messages');
    const form = document.getElementById('mj-chat-form');
    const input = document.getElementById('mj-chat-input');
    const closeBtn = document.getElementById('mj-chat-close');
    const resetBtn = document.getElementById('mj-chat-reset');

    const scrollToBottom = () => {
      msgBox.scrollTop = msgBox.scrollHeight;
    };

    const appendUserMessage = (text) => {
      const wrap = document.createElement('div');
      wrap.className = 'mj-msg mj-msg--user';
      const bubble = document.createElement('div');
      bubble.className = 'mj-msg-bubble';
      bubble.textContent = text;
      wrap.appendChild(bubble);
      msgBox.appendChild(wrap);
      scrollToBottom();
    };

    const appendBotMessage = (res) => {
      const wrap = document.createElement('div');
      wrap.className = 'mj-msg mj-msg--bot';

      const bubble = document.createElement('div');
      bubble.className = 'mj-msg-bubble';
      bubble.innerHTML = res.html;

      if (res.links && res.links.length) {
        const linksEl = document.createElement('div');
        linksEl.className = 'mj-msg-links';
        res.links.forEach((lk) => {
          const a = document.createElement('a');
          a.href = lk.href;
          a.className = 'mj-msg-link' + (lk.accent ? ' mj-msg-link--accent' : '');
          if (lk.external) {
            a.target = '_blank';
            a.rel = 'noopener';
          }
          a.innerHTML = `<span>${lk.label}</span><i class="fas fa-chevron-right" aria-hidden="true"></i>`;
          linksEl.appendChild(a);
        });
        bubble.appendChild(linksEl);
      }
      wrap.appendChild(bubble);

      if (res.options && res.options.length) {
        const opts = document.createElement('div');
        opts.className = 'mj-chat-options';
        res.options.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'mj-chat-opt-btn';
          btn.textContent = opt.label;
          btn.addEventListener('click', () => {
            appendUserMessage(opt.label);
            const next = RESPONSES[opt.key] || RESPONSES.welcome;
            setTimeout(() => appendBotMessage(next), 180);
          });
          opts.appendChild(btn);
        });
        wrap.appendChild(opts);
      }

      msgBox.appendChild(wrap);
      scrollToBottom();
    };

    const resetChat = () => {
      msgBox.innerHTML = '';
      appendBotMessage(RESPONSES.welcome);
    };

    const setOpen = (open) => {
      win.classList.toggle('is-open', open);
      launcher.classList.toggle('is-open', open);
      if (open && msgBox.children.length === 0) {
        resetChat();
      }
      if (open) {
        setTimeout(() => input.focus(), 120);
      }
    };

    launcher.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    resetBtn.addEventListener('click', resetChat);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      appendUserMessage(val);
      const matchedKey = matchKeyword(val);
      setTimeout(() => {
        if (matchedKey && RESPONSES[matchedKey]) {
          appendBotMessage(RESPONSES[matchedKey]);
        } else {
          appendBotMessage({
            html: 'ご質問ありがとうございます。該当するご案内が見つかりませんでした。<br>下のメニューからお選びいただくか、お電話（<strong>028-621-2211</strong>）・お問い合わせフォームよりお気軽にご相談ください。',
            links: [
              { label: '電話で相談する (028-621-2211)', href: 'tel:028-621-2211' },
              { label: 'お問い合わせフォームへ', href: '/contact.html' }
            ],
            options: MENU_OPTIONS
          });
        }
      }, 200);
    });
  };

  initMarujiChatbot();

  /* 全ページ共通：下にスクロールできる余地があるとき右下にSCROLLバーを表示 */
  const initScrollIndicator = () => {
    if (document.getElementById('mj-scroll-indicator')) return;

    const btn = document.createElement('button');
    btn.id = 'mj-scroll-indicator';
    btn.className = 'mj-scroll-indicator';
    btn.type = 'button';
    btn.setAttribute('aria-label', '下へスクロール');
    btn.innerHTML = '<span class="mj-scroll-text">SCROLL</span><span class="mj-scroll-line" aria-hidden="true"></span>';
    document.body.appendChild(btn);

    const isSubpage = document.body.classList.contains('subpage');
    const updateScrollIndicator = () => {
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const remaining = docHeight - (scrollY + winHeight);
      const chatOpen = document.getElementById('mj-chat-window')?.classList.contains('is-open');

      const hasMoreBelow = docHeight > winHeight + 60 && remaining > 70 && !chatOpen;
      btn.classList.toggle('is-visible', hasMoreBelow);
      btn.classList.toggle('is-light', !isSubpage && scrollY < 220);
    };

    btn.addEventListener('click', () => {
      window.scrollBy({ top: Math.round(window.innerHeight * 0.78), behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateScrollIndicator, { passive: true });
    window.addEventListener('resize', updateScrollIndicator, { passive: true });
    window.addEventListener('load', updateScrollIndicator, { once: true });

    // チャット開閉に連動して再評価
    const chatWin = document.getElementById('mj-chat-window');
    if (chatWin && typeof MutationObserver !== 'undefined') {
      new MutationObserver(updateScrollIndicator).observe(chatWin, { attributes: true, attributeFilter: ['class'] });
    }

    updateScrollIndicator();
  };

  initScrollIndicator();

  /* Folder 1411 アクセス集計ビーコン */
  try {
    const payload = JSON.stringify({ site: 'maruji_info', path: location.pathname || '/' });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('https://share.centre-jihei.net/api/public/hp-hit', new Blob([payload], { type: 'application/json' }));
    } else {
      fetch('https://share.centre-jihei.net/api/public/hp-hit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch (e) {}
})();
