// main.js: interactions (dark mode, ticker clone, lazy loading, share, local view count)
(function(){
  // Dark Mode
  const root = document.documentElement;
  const btns = document.querySelectorAll('#toggleDark');
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') root.setAttribute('data-theme','dark');
  btns.forEach(btn=>btn.addEventListener('click', ()=>{
    const cur = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if(cur === 'dark') root.setAttribute('data-theme','dark'); else root.removeAttribute('data-theme');
    localStorage.setItem('theme', cur);
    btn.setAttribute('aria-pressed', cur==='dark');
  }));

  // Ticker: duplicate items for seamless scroll
  const tick = document.querySelector('.ticker-items');
  if(tick) tick.innerHTML = tick.innerHTML + tick.innerHTML;

  // Lazy load images
  const imgs = document.querySelectorAll('img.lazy');
  if('IntersectionObserver' in window){
    const obs = new IntersectionObserver((entries, observer)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          const img = e.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      });
    }, {rootMargin:'200px'});
    imgs.forEach(i=>obs.observe(i));
  } else {
    imgs.forEach(i=> i.src = i.dataset.src);
  }

  // Share button
  document.addEventListener('click', function(e){
    if(e.target.classList.contains('share-btn')){
      const url = location.href;
      const title = document.title;
      if(navigator.share){
        navigator.share({title, url}).catch(()=>{});
      } else {
        const shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
        window.open(shareUrl, 'sharewin','width=600,height=400');
      }
    }
  });

  // Simple local views counter per page
  (function(){
    try{
      const key = 'views_' + location.pathname;
      let v = Number(localStorage.getItem(key) || 0);
      v = v + 1;
      localStorage.setItem(key, v);
      const els = document.querySelectorAll('.views');
      els.forEach(el => el.textContent = v + ' مشاهدة');
    }catch(e){}
  })();

})();
