// Popup: Subscribe sa FLX Mods YouTube
(() => {
  const CHANNEL = 'https://youtube.com/@felixmodder67?sub_confirmation=1'; // dito palitan ang link
  const android = /Android/i.test(navigator.userAgent);
  // Android: diretso sa YouTube app; kung walang app, sa browser
  const href = android
    ? `intent://${CHANNEL.replace('https://', '')}#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=${encodeURIComponent(CHANNEL)};end`
    : CHANNEL;
  const get = (s, k) => { try { return window[s].getItem(k); } catch { return null; } };
  const set = (s, k) => { try { window[s].setItem(k, '1'); } catch {} };
  let hide = false;

  const css = document.createElement('style');
  css.textContent = `
#flxsub{box-sizing:border-box;width:min(90vw,340px);border:0;border-radius:14px;padding:24px 20px;text-align:center;background:#fff;color:#0b1f3f;font:600 17px/1.4 Barlow,system-ui,sans-serif}
#flxsub *{box-sizing:border-box}
#flxsub::backdrop{background:#0b1f3fcc}
#flxsub .play{width:72px;height:50px;margin:0 auto 14px;border-radius:12px;display:grid;place-items:center;background:#e00;color:#fff;font-size:24px}
#flxsub h2{margin:0 0 18px;font:italic 800 1.4rem/1.25 Saira,'Arial Narrow',sans-serif;outline:0}
#flxsub a,#flxsub button{display:block;width:100%;margin:10px 0 0;padding:13px;border-radius:8px;font:inherit;text-decoration:none;cursor:pointer}
#flxsub a{border:2px solid #e00;background:#e00;color:#fff}
#flxsub button{border:2px solid #cfe0f7;background:#fff;color:#0b1f3f}
#flxsub button.done{border:0;padding:8px;background:none;color:#4f5b6e;font-size:.9rem;text-decoration:underline}
#flxsub button.done.main{border:2px solid #e00;padding:13px;background:#e00;color:#fff;font-size:inherit;text-decoration:none}
#flxsub [hidden]{display:none}`;
  document.head.append(css);

  const box = document.createElement('dialog');
  box.id = 'flxsub';
  box.setAttribute('aria-labelledby', 'flxsubTitle');
  box.innerHTML = `<div class="play" aria-hidden="true">▶\uFE0E</div>
<h2 id="flxsubTitle" tabindex="-1" autofocus>SUBSCRIBE TO FLX MODS YOUTUBE CHANNEL</h2>
<a href="${href}"${android ? '' : ' target="_blank" rel="noopener"'}>SUBSCRIBE NOW</a>
<button type="button" class="later">NEXT TIME</button>
<button type="button" class="done">Naka-subscribe na ako</button>`;
  document.body.append(box);
  const $ = s => box.querySelector(s);

  // Pagkatapos pindutin ang Subscribe: itanong kung naka-subscribe na
  const ask = () => {
    $('h2').textContent = 'NAKA-SUBSCRIBE KA NA BA?';
    $('a').hidden = true;
    $('.done').textContent = 'OO, NAKA-SUBSCRIBE NA';
    $('.done').classList.add('main');
    $('.later').before($('.done'));
  };
  const show = () => {
    if (hide || box.open || get('localStorage', 'flxSubscribed') || get('sessionStorage', 'flxLater')) return;
    if (get('sessionStorage', 'flxAsk')) ask();
    box.showModal();
  };
  const later = () => { hide = true; set('sessionStorage', 'flxLater'); box.close(); }; // tahimik muna sa visit na ito
  $('.later').onclick = later;
  box.addEventListener('cancel', later);
  $('.done').onclick = () => { hide = true; set('localStorage', 'flxSubscribed'); box.close(); }; // hindi na lalabas
  $('a').onclick = () => { set('sessionStorage', 'flxAsk'); setTimeout(ask, 500); };

  show();
  addEventListener('pageshow', e => { if (e.persisted) show(); });
  // Kada lipat sa mod page o balik sa main page
  const view = url => { const h = new URL(url).hash.slice(1); return ['', 'mods', 'other'].includes(h) ? 'home' : h; };
  addEventListener('hashchange', e => { if (view(e.oldURL) !== view(e.newURL)) show(); });
})();
