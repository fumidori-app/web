(function(){
var ja=null;function pick(){var v=speechSynthesis.getVoices();ja=v.filter(function(x){return /^ja/i.test(x.lang)})[0]||null}
if(window.speechSynthesis){pick();speechSynthesis.onvoiceschanged=pick}else{document.querySelectorAll('[data-say]').forEach(function(b){if(b.classList.contains('say'))b.hidden=true})}
var last={t:'',at:0};
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-say]');
  if(b&&window.speechSynthesis){var t=b.getAttribute('data-say'),now=Date.now(),u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';if(ja)u.voice=ja;u.rate=(last.t===t&&now-last.at<7000)?.55:.9;last={t:t,at:now};speechSynthesis.cancel();speechSynthesis.speak(u);return}
  var r=e.target.closest('.replay');if(r){var g=r.parentNode.querySelector('.kvg .draw');if(g){var c=g.cloneNode(true);g.parentNode.replaceChild(c,g)}return}
  var ch=e.target.closest('.chip');if(ch){document.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',x===ch)});filter();}
});
var q=document.getElementById('q'),st=document.getElementById('st');if(!q)return;
var kh=function(s){return s.replace(/[\u30a1-\u30f6]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-96)})};
function filter(){
  var v=kh(q.value.trim().toLowerCase()),s=st.value,lvb=document.querySelector('.chip.on'),lv=lvb?lvb.getAttribute('data-lv'):'',any=false;
  document.querySelectorAll('.lv').forEach(function(sec){
    var on=!lv||sec.getAttribute('data-lv')===lv,secAny=false;
    sec.querySelectorAll('.th').forEach(function(th){var thAny=false;
      th.querySelectorAll('.tile').forEach(function(t){var ok=on&&(!s||t.getAttribute('data-s')===s)&&(!v||t.getAttribute('data-q').indexOf(v)>=0);t.hidden=!ok;if(ok)thAny=true});
      th.hidden=!thAny;if(thAny)secAny=true});
    sec.hidden=!secAny;if(secAny)any=true});
  document.getElementById('none').hidden=any;
}
q.addEventListener('input',filter);st.addEventListener('change',filter);
if(location.hash){var el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
})();