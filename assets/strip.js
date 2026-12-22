/* Auto-scrolling strips that visitors can also swipe (touch) or drag (mouse). */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover=matchMedia('(hover: hover)').matches;
  function init(el){
    if(el._strip)return;el._strip=1;
    var tr=el.firstElementChild;if(!tr)return;
    tr.classList.add('js');
    var speed=el.classList.contains('imarq')?0.55:0.5; // px per 60fps frame
    var paused=false,timer=0,last=performance.now(),pos=0,drag=null,moved=false;
    function half(){return tr.scrollWidth/2}
    function wrap(){var h=half();if(h<=0)return;if(el.scrollLeft>=h)el.scrollLeft-=h;else if(el.scrollLeft<=0)el.scrollLeft+=h}
    function hold(ms){paused=true;clearTimeout(timer);if(ms)timer=setTimeout(function(){paused=false;pos=el.scrollLeft},ms)}
    function tick(t){
      if(!el.isConnected)return;
      var dt=Math.min(64,t-last);last=t;
      if(!paused&&!reduce&&el.offsetParent){var h=half();pos+=speed*dt/16.67;if(h>0&&pos>=h)pos-=h;el.scrollLeft=pos}
      requestAnimationFrame(tick);
    }
    el.addEventListener('touchstart',function(){hold(0)},{passive:true});
    el.addEventListener('touchend',function(){hold(2000)},{passive:true});
    el.addEventListener('touchcancel',function(){hold(2000)},{passive:true});
    el.addEventListener('wheel',function(){hold(2000)},{passive:true});
    el.addEventListener('scroll',function(){if(paused){wrap();pos=el.scrollLeft}},{passive:true});
    if(canHover){
      el.addEventListener('mouseenter',function(){if(!drag)hold(0)});
      el.addEventListener('mouseleave',function(){if(!drag)hold(1200)});
    }
    el.addEventListener('pointerdown',function(e){
      if(e.pointerType!=='mouse'||e.button!==0)return;
      drag={x:e.clientX};moved=false;el.classList.add('dragging');hold(0);
    });
    addEventListener('pointermove',function(e){
      if(!drag)return;var d=e.clientX-drag.x;
      if(Math.abs(d)>2){moved=true;el.scrollLeft-=d;wrap();drag.x=e.clientX}
    });
    addEventListener('pointerup',function(){
      if(!drag)return;drag=null;el.classList.remove('dragging');
      if(!canHover||!el.matches(':hover'))hold(1200);
    });
    el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
    el.addEventListener('dragstart',function(e){e.preventDefault()});
    el.scrollLeft=1;pos=1;requestAnimationFrame(tick);
  }
  function scan(){document.querySelectorAll('.marq,.imarq').forEach(init)}
  if(document.readyState!=='loading')scan();else document.addEventListener('DOMContentLoaded',scan);
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
})();
