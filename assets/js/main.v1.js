(function(){
  'use strict';
var BASE='<rect x="120" y="138" width="200" height="46" rx="10" fill="#7B2B33"/><path d="M195 138 V100 h85 v38" fill="#7B2B33"/><rect x="205" y="106" width="65" height="26" rx="4" fill="#DCE7EA"/><rect x="300" y="118" width="12" height="22" rx="3" fill="#171A1C"/><circle cx="150" cy="184" r="46" fill="#171A1C"/><circle cx="150" cy="184" r="17" fill="#E3B23C"/><circle cx="332" cy="196" r="32" fill="#171A1C"/><circle cx="332" cy="196" r="12" fill="#E3B23C"/><path d="M0 220h520" stroke="#C9B9A3" stroke-width="4"/>';
var BRUSH='<rect x="352" y="168" width="46" height="10" rx="4" fill="#171A1C"/><circle cx="424" cy="196" r="34" fill="#171A1C"/><circle cx="424" cy="196" r="12" fill="#E3B23C"/><circle cx="424" cy="196" r="46" fill="none" stroke="#E3B23C" stroke-width="3" stroke-dasharray="6 7"/>';
var BLADE='<rect x="352" y="172" width="42" height="10" rx="4" fill="#171A1C"/><path d="M392 146 h16 q32 42 8 80 h-30 q24-40-10-64 z" fill="#7B2B33"/><path d="M390 226 h64" stroke="#E3B23C" stroke-width="4"/>';
var BOTH=BRUSH+BLADE;
var artBrush='<svg viewBox="0 0 520 260" role="img" aria-label="Трактор со щёткой">'+BASE+BRUSH+'</svg>';
var artBlade='<svg viewBox="0 0 520 260" role="img" aria-label="Трактор с отвалом">'+BASE+BLADE+'</svg>';
var artBoth='<svg viewBox="0 0 520 260" role="img" aria-label="Трактор со щёткой и отвалом">'+BASE+BOTH+'</svg>';
  var dr=document.querySelector('[data-drawer]'),open=document.querySelector('[data-open-drawer]'),
      close=document.querySelector('[data-close-drawer]'),lastFocus=null;

  function openDr(){ if(!dr)return; lastFocus=document.activeElement; dr.hidden=false;
    document.body.style.overflow='hidden'; var f=dr.querySelector('a,button'); if(f)f.focus(); }
  function closeDr(){ if(!dr)return; dr.hidden=true; document.body.style.overflow='';
    if(lastFocus&&lastFocus.focus)lastFocus.focus(); }
  if(open)open.addEventListener('click',openDr);
  if(close)close.addEventListener('click',closeDr);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&dr&&!dr.hidden)closeDr();
    if(e.key==='Tab'&&dr&&!dr.hidden){
      var it=dr.querySelectorAll('a[href],button:not([disabled])');
      if(!it.length)return;
      var f=it[0],l=it[it.length-1];
      if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus();}
      else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus();}
    }
  });

  document.querySelectorAll('.qa details').forEach(function(d){
    d.addEventListener('toggle',function(){
      if(!d.open)return;
      var p=d.parentElement;
      p.querySelectorAll('details').forEach(function(o){ if(o!==d)o.open=false; });
    });
  });

  var frm=document.querySelector('[data-form]');
  if(frm){
    frm.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var el=frm.querySelector('[name="'+n+'"]');return el?el.value.trim():'';};
      var txt='Заявка с сайта БугАрбо\n'+
        'Имя: '+(g('name')||'—')+'\n'+
        'Телефон: '+(g('tel')||'—')+'\n'+
        'Адрес или объект: '+(g('place')||'—')+'\n'+
        'Что нужно: '+(g('task')||'—')+'\n'+
        'Комментарий: '+(g('note')||'—');
      var ok=frm.querySelector('[data-form-ok]');
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){
          if(ok){ok.style.display='block';ok.textContent='Текст заявки скопирован. Вставьте его в Viber — откроем чат по кнопке ниже.';}
          window.location.href='viber://chat?number=%2B375257148729';
        }).catch(function(){
          if(ok){ok.style.display='block';ok.textContent=txt;}
        });
      } else if(ok){ ok.style.display='block'; ok.textContent=txt; }
    });
  }

  var dev=document.querySelector('[data-dev]');
  if(dev){
    var tabs=[].slice.call(dev.querySelectorAll('[data-dev-tab]')),
        art=dev.querySelector('[data-dev-art]'),
        ttl=dev.querySelector('[data-dev-title]'),
        txt=dev.querySelector('[data-dev-text]'),
        lst=dev.querySelector('[data-dev-list]');
    var DATA={
      brush:{t:'Щётка: снег, грязь и листья',
        d:'Быстровращающаяся щётка сметает снег до 10–15 см, сгребает листья и грязь, подметает мокрый асфальт. Хороша там, где нельзя оставлять валы у борта.',
        l:['Свежий снег на стоянках и тротуарах','Листья и песок после зимы','Территории предприятий и паркинги'],
        art:artBrush},
      blade:{t:'Отвал: снег и подъездные пути',
        d:'Отвал сдвигает снег широкой полосой и формирует вал в стороне. Быстрее щётки на больших площадях и на подъездных путях.',
        l:['Дороги и проезды внутри территории','Подъездные пути стройплощадок','Стоянки с большим объёмом снега'],
        art:artBlade},
      both:{t:'Щётка и отвал вместе',
        d:'Сначала отвал убирает основную массу, потом щётка проходит по остатку и подметает поверхность. Так делают комплексную уборку за один выезд.',
        l:['Комплексная уборка после снегопада','Уборка с последующей подметкой','Сложные участки с бортами и въездами'],
        art:artBoth}
    };
    function render(k){
      var d=DATA[k]||DATA.both;
      ttl.textContent=d.t; txt.textContent=d.d;
      lst.innerHTML=d.l.map(function(x){return '<li>'+x+'</li>';}).join('');
      art.innerHTML=d.art;
      tabs.forEach(function(b){b.setAttribute('aria-selected',String(b.getAttribute('data-dev-tab')===k));});
    }
    tabs.forEach(function(b){ b.addEventListener('click',function(){render(b.getAttribute('data-dev-tab'));}); });
    render('both');
  }
})();
