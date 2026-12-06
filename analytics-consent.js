(()=>{
'use strict';
const id='G-2KKFZQYBFM', key='bukubuku.analytics.consent.v1', disable='ga-disable-'+id;
let choice=null, loaded=false;
try { const v=localStorage.getItem(key); if(v==='yes'||v==='no') choice=v; } catch(_) {}
window[disable]=true;
const denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
function start(){
 if(loaded||choice!=='yes')return;
 loaded=true; window[disable]=false;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',denied);
 window.gtag('consent','update',{...denied,analytics_storage:'granted'});
 window.gtag('js',new Date());
 window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:'/bukubuku-diver/'});
 const tag=document.createElement('script'); tag.async=true; tag.src='https://www.googletagmanager.com/gtag/js?id='+id; document.head.appendChild(tag);
}
function clearCookies(){
 const names=['_ga','_ga_'+id.slice(2)];
 for(const name of names) for(const path of ['/bukubuku-diver/','/bukubuku-diver']) for(const domain of ['', '; Domain='+location.hostname]) document.cookie=name+'=; Max-Age=0; Path='+path+domain+'; SameSite=Lax; Secure';
}
const box=document.createElement('section'); box.className='privacy-consent'; box.hidden=true; box.setAttribute('aria-label','アクセス解析の設定');
box.innerHTML='<div><h2>アクセス解析の設定</h2><p>サイト改善のため、同意した場合のみ Google Analytics を使用します。拒否しても全機能を利用できます。</p><p><a href="privacy.html">プライバシーポリシー</a> <span class="privacy-state" aria-live="polite"></span></p><div class="privacy-actions"><button type="button" data-choice="no">拒否する</button><button type="button" data-choice="yes">同意する</button></div></div>';
(document.querySelector('main')||document.body).prepend(box);
function show(){box.hidden=false;box.querySelector('.privacy-state').textContent=choice==='yes'?'現在：同意済み':choice==='no'?'現在：拒否済み':'現在：未選択';}
function choose(v){
 const wasLoaded=loaded; choice=v;
 try{localStorage.setItem(key,v)}catch(_){}
 if(v==='no'){
  window[disable]=true;
  if(wasLoaded&&window.gtag)window.gtag('consent','update',denied);
  clearCookies();
 }else if(wasLoaded){window[disable]=false;window.gtag('consent','update',{...denied,analytics_storage:'granted'});}
 else start();
 box.hidden=true;
}
box.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)choose(b.dataset.choice)});
document.querySelectorAll('[data-privacy-open]').forEach(b=>b.addEventListener('click',()=>{show();box.scrollIntoView({block:'center'});box.querySelector('button').focus()}));
window.addEventListener('storage',e=>{if(e.key===key){choice=e.newValue==='yes'?'yes':e.newValue==='no'?'no':null;if(choice==='yes'){if(loaded){window[disable]=false;window.gtag('consent','update',{...denied,analytics_storage:'granted'})}else start();box.hidden=true}else{window[disable]=true;if(loaded&&window.gtag)window.gtag('consent','update',denied);clearCookies();if(choice===null)show();else box.hidden=true;}}});
if(choice==='yes')start();else if(choice===null)show();
})();
