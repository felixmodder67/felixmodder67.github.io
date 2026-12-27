// Google AdSense. Dalawang linya lang ang papalitan mo:
const PUB = 'ca-pub-6820010864242024'; // Publisher ID mo
const SLOT = '';                       // Ad unit ID (iwang blangko kung Auto ads lang)

if (PUB) {
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + PUB;
  document.head.append(s);
  if (SLOT) {
    const box = document.createElement('aside');
    box.className = 'flxad';
    // nasa ibaba, malayo sa Download button (bawal ang aksidenteng click)
    box.style.cssText = 'max-width:900px;margin:48px auto 24px;padding:0 16px;text-align:center';
    box.innerHTML = `<small>Advertisements</small><ins class="adsbygoogle" style="display:block" data-ad-client="${PUB}" data-ad-slot="${SLOT}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
    const css = document.createElement('style');
    css.textContent = '.flxad:has(ins[data-ad-status="unfilled"]){display:none}';
    document.head.append(css);
    const foot = document.querySelector('footer');
    foot ? foot.before(box) : document.body.append(box);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
