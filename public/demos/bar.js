// Injects the "concept demo" disclosure bar on every demo page.
(function(){
  var it=(navigator.language||"").toLowerCase().indexOf("it")===0;
  var b=document.createElement("div");b.className="lv-bar";b.setAttribute("role","note");
  b.innerHTML=(it
    ?'<span><b>LEKAVOX DIGITAL</b> · Demo dimostrativa <span class="long">— azienda e dati fittizi, non è un lavoro per un cliente</span></span><a href="../../it/portfolio/" target="_top">← Portfolio</a>'
    :'<span><b>LEKAVOX DIGITAL</b> · Concept demo <span class="long">— fictional company and data, not a client project</span></span><a href="../../en/portfolio/" target="_top">← Portfolio</a>');
  if(!/[?&]shot=1/.test(location.search))document.body.prepend(b);
})();
