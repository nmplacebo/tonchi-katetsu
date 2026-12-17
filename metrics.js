
(() => {
  const box = document.querySelector('#metrics');
  const settings = document.querySelector('#preferences');
  const id = 'G-HBVZ6GKYP7', key = 'tonchi:analytics:v1';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function start() {
    if (location.hostname !== 'nmplacebo.github.io' || !location.pathname.startsWith('/tonchi-katetsu/')) return;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag('consent','default',{analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:'/tonchi-katetsu/',cookie_domain:'none',cookie_prefix:'tonchi',page_location:location.origin+location.pathname.replace(/index[.]html$/,'')});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  }
  settings.hidden=false;
  settings.onclick=()=>{box.hidden=false;box.querySelector('button').focus();};
  for(const b of box.querySelectorAll('button')) b.onclick=()=>{
    const next=b.value;
    try { localStorage.setItem(key,next); } catch {}
    box.hidden=true;
    if(next==='yes' && choice!=='yes') start();
    if(next==='no' && choice==='yes'){
      window['ga-disable-'+id]=true;
      for (const item of document.cookie.split(';')){
        const name=item.trim().split('=')[0];
        if(name.startsWith('tonchi')) document.cookie=name+'=; Max-Age=0; Path=/tonchi-katetsu/; Secure';
      }
      location.reload();
    }
    choice=next;
  };
  if(choice==='yes') start();
  else if(choice!=='no') box.hidden=false;
})();
