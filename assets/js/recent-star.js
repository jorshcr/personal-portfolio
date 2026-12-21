(() => {
 function apply(){const heading=document.querySelector('.home-projects .featured-project h3');if(!heading)return;heading.classList.add('recent-project-title');heading.style.setProperty('--recent-star','url("' + new URL('assets/custom-star-gold.svg', document.baseURI).href + '")');heading.title='Most recent project';}
 window.initRecentStar=apply;document.addEventListener('DOMContentLoaded',apply);apply();new MutationObserver(apply).observe(document.body,{childList:true});
})();
