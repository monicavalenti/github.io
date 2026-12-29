(() => {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const incoming = new URLSearchParams(window.location.search);
  const links = document.querySelectorAll('a[href^="https://app.lava.top/products/"]');

  const gate = document.getElementById('age-gate');
  const sites = {youtube:['youtube.com','youtu.be'],vk:['vk.com','vk.ru'],ok:['ok.ru'],pinterest:['pinterest.com','pin.it'],rutube:['rutube.ru'],dzen:['dzen.ru'],tiktok:['tiktok.com'],instagram:['instagram.com'],threads:['threads.net','threads.com'],tumblr:['tumblr.com'],telegram:['t.me']};
  const qa = window.location.hash === '#mv-check-30' && incoming.get('utm_source')==='qa';
  const tag=(incoming.get('utm_source')||'').toLowerCase();
  let host='';
  try {host=new URL(document.referrer).hostname} catch {}
  const source=qa?'qa':tag==='odnoklassniki'?'ok':Object.keys(sites).find(k=>k===tag) || (tag?'other':Object.keys(sites).find(k=>sites[k].some(d=>host===d || host.endsWith('.'+d))) || (host?'other':'direct'));
  const products={'20fe9d42-fa2b-4794-a75b-3680c7d34074':'bundle','9a879318-dee7-4d9d-b25e-bc8ecd758dd9':'text','e8e73f73-e90a-444f-b5a0-2748fcbc1820':'audio'};
  const totals={visit:0,bundle:0,text:0,audio:0};
  const opt=document.getElementById('stats-in'), toggle=document.getElementById('stats-switch');
  const disabled=navigator.globalPrivacyControl || navigator.doNotTrack==='1';
  opt.disabled=toggle.disabled=!!disabled;
  let consent=false;
  try {consent=!disabled && localStorage.getItem('mv_stats_v1')==='yes'}catch{}
  if(qa){
    consent=false;
    const label=document.createElement('strong');
    label.textContent='Тест аналитики · без перехода к оплате';
    document.querySelector('.book-choice').prepend(label);
    document.querySelector('.book-choice').append(toggle.parentElement);
  }
  opt.checked=toggle.checked=consent;
  function choose(ok){
    consent=ok && !disabled;
    toggle.checked=consent;
    if(!qa)try{if(consent)localStorage.setItem('mv_stats_v1','yes');else localStorage.removeItem('mv_stats_v1')}catch{}
    if(consent && !totals.visit) count('visit');
  }
  toggle.addEventListener('change',()=>choose(toggle.checked));
  window.addEventListener('storage',e=>{if(!e.key||e.key==='mv_stats_v1') consent=toggle.checked=!disabled&&e.newValue==='yes'});
  function count(event){
    if (!consent) return;
    if (!gate.hidden || navigator.globalPrivacyControl || navigator.doNotTrack==='1') return;
    totals[event]++;
    fetch('https://script.google.com/macros/s/AKfycbyq1K-KCwSO-gV9QQDkRXIAJKGou6fP2P5tOqcqAV5_EBICZwpaBvMfAnIp6Jb1FbTE/exec',{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:event+'.'+source}).catch(()=>{});
  }
  if(gate.hidden) count('visit');
  else document.getElementById('age-gate-yes').addEventListener('click',()=>choose(opt.checked),{once:true});
  for (const link of links) {
    const destination = new URL(link.href);
    for (const key of keys) {
      const value = incoming.get(key);
      if (value && /^[\p{L}\p{N}_.~-]{1,100}$/u.test(value) && !/^chatgpt\.com$/i.test(value)) destination.searchParams.set(key, value);
    }
    link.href = destination.href;
    const product=products[destination.pathname.split('/').pop()];
    if(product){
      link.addEventListener('click',e=>{if(qa)e.preventDefault();count(product)});
      link.addEventListener('auxclick',e=>{if(e.button===1) count(product)});
    }
  }
})();
