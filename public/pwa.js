(function () {
  'use strict';
  var hasSW = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  var regPromise = null;
  var lastCheck = 0;
  var refreshing = false;
  var cueHadControllerAtStart = hasSW && !!navigator.serviceWorker.controller;

  function registerAndUpdate() {
    if (!hasSW) return Promise.resolve(null);
    if (!regPromise) {
      regPromise = navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
        .then(function (reg) {
          if (typeof reg.update === 'function') {
            lastCheck = Date.now();
            return reg.update().catch(function () {}).then(function () { return reg; });
          }
          return reg;
        })
        .catch(function () { return null; });
    }
    return regPromise;
  }

  function checkUpdate(force) {
    if (!hasSW || (!force && Date.now() - lastCheck < 30000)) return;
    registerAndUpdate().then(function (reg) {
      if (!reg || typeof reg.update !== 'function') return;
      lastCheck = Date.now();
      reg.update().catch(function () {});
    });
  }

  function installEntryCheck() {
    // The app-shell response is network-first; registering again plus update() asks
    // the browser to check the Worker script on every entry, with HTTP cache bypassed.
    registerAndUpdate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installEntryCheck, { once: true });
  else installEntryCheck();
  var cueHiddenAt = 0;
  var cueDeferredRefresh = false;
  window.addEventListener('pageshow', function (event) { if (event.persisted) cueHandleResume(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { cueHiddenAt = Date.now(); return; }
    if (document.visibilityState === 'visible') {
      if (cueHiddenAt && Date.now() - cueHiddenAt >= 800) { cueHiddenAt = 0; cueHandleResume(); }
      else checkUpdate(false);
    }
  });
  function cueSafeToRefresh() {
    var gate = document.getElementById('cue-auth-gate');
    if (gate && !gate.hidden) return false;
    if (document.querySelector('[aria-modal="true"], .scrim')) return false;
    var pane = document.querySelector('.pane:not([hidden])');
    if (pane && pane.querySelector('#stage, #opts, #rvBack, .study-nav, .story-reader, [data-story-reader="true"]')) return false;
    var media = Array.prototype.slice.call(document.querySelectorAll('audio,video'));
    if (media.some(function (item) { return !item.paused && !item.ended; })) return false;
    return true;
  }
  function cueHandleControllerChange() {
    if (!cueHadControllerAtStart) {
      cueHadControllerAtStart = true;
      return;
    }
    cueDeferredRefresh = true;
    if (cueSafeToRefresh()) setRefreshing(true, true);
  }
  if (hasSW) navigator.serviceWorker.addEventListener('controllerchange', cueHandleControllerChange);
  function cueHandleResume() {
    if (cueDeferredRefresh && cueSafeToRefresh()) { setRefreshing(true, true); return; }
    checkUpdate(true);
  }
  document.addEventListener('click', function () {
    if (!cueDeferredRefresh) return;
    setTimeout(function () { if (cueDeferredRefresh && cueSafeToRefresh()) setRefreshing(true); }, 180);
  }, true);

  var indicator = document.createElement('div');
  indicator.id = 'cue-pull-refresh';
  indicator.setAttribute('role', 'status');
  indicator.setAttribute('aria-live', 'polite');
  indicator.textContent = 'اسحب للأسفل للتحديث';
  indicator.style.cssText = 'position:fixed;z-index:2147483000;top:env(safe-area-inset-top,0px);left:50%;transform:translate(-50%,-130%);opacity:0;pointer-events:none;padding:9px 15px;border-radius:999px;background:#1d2b2a;color:#fff;font:600 14px/1.3 system-ui,sans-serif;box-shadow:0 5px 18px #0003;transition:transform .15s ease,opacity .15s ease;white-space:nowrap';
  function showIndicator(text, visible) {
    indicator.textContent = text;
    indicator.style.transform = visible ? 'translate(-50%,10px)' : 'translate(-50%,-130%)';
    indicator.style.opacity = visible ? '1' : '0';
  }
  function setRefreshing(silent) {
    if (refreshing) return;
    refreshing = true;
    if (!silent) showIndicator('جارٍ التحقق والتحديث…', true);
    cueDeferredRefresh = false;
    var update = Promise.resolve(null);
    if (hasSW) {
      update = Promise.race([
        navigator.serviceWorker.ready.then(function (reg) {
          if (reg && typeof reg.update === 'function') { lastCheck = Date.now(); return reg.update().catch(function () {}); }
        }).catch(function () {}),
        new Promise(function (resolve) { setTimeout(resolve, 1200); })
      ]);
    }
    Promise.resolve(update).finally(function () { setTimeout(function () { location.reload(); }, 120); });
  }

  /* CUE_STORY_NATIVE_TOUCH_V1: opened readers use native scrolling; CSS keeps pull-refresh disabled. */
  function cueIsOpenedStory() {
    if (document.body && document.body.classList.contains('is-story')) return true;
    var pane = document.getElementById('pane-stories');
    var stories = window.__cueIntegratedStoriesV1;
    return !!(pane && !pane.hidden && stories && typeof stories.view === 'function' && stories.view() === 'story');
  }

  function cueIsStoriesView() {
    var body = document.body;
    var pane = document.getElementById('pane-stories');
    if (pane && !pane.hidden && window.getComputedStyle(pane).display !== 'none') return true;
    var tab = document.querySelector('#tabbar .tab[data-tab="stories"].on, #tabbar .tab[data-tab="stories"][aria-current="page"]');
    if (tab) return true;
    return !!(body && (body.classList.contains('story') || body.classList.contains('path')));
  }

  /* CUE_BRANCH_AWARE_PULL_REFRESH_V1: preserve main selectors; stop only nested branches. */
  function cueIsMainPullRefreshScreen() {
    var body = document.body;
    if (!body) return false;
    var gate = document.getElementById('cue-auth-gate');
    if (gate) {
      var gateStyle = window.getComputedStyle(gate);
      var gateRect = gate.getBoundingClientRect();
      if (!gate.hidden && gateStyle.display !== 'none' && gateStyle.visibility !== 'hidden' && gateRect.width > 0 && gateRect.height > 0) return false;
    }
    if (body.classList.contains('cue-home-visible')) return true;
    // Standalone Stories level selector remains on its previous top-level behavior.
    if (body.classList.contains('is-levels') && !body.classList.contains('is-path') && !body.classList.contains('is-story')) return true;
    function visible(el) {
      if (!el || !el.isConnected) return false;
      var style = window.getComputedStyle(el);
      var rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    }
    var tab = document.querySelector('#tabbar .tab.on[data-tab], #tabbar .tab[aria-current="page"][data-tab]');
    if (!tab) return false;
    if (tab.dataset.tab === 'stories') {
      var stories = window.__cueIntegratedStoriesV1;
      var storiesPane = document.getElementById('pane-stories');
      return !!(visible(storiesPane) && stories && typeof stories.view === 'function' && stories.view() === 'levels');
    }
    if (tab.dataset.tab === 'conversations') {
      return Array.prototype.filter.call(document.querySelectorAll('#pane-conversations .cc-level-card'), visible).length === 6;
    }
    if (tab.dataset.tab === 'vocab') {
      return Array.prototype.filter.call(document.querySelectorAll('#pane-vocab .lvl'), visible).length === 6;
    }
    if (tab.dataset.tab === 'settings') {
      var settingsPane = document.getElementById('pane-settings');
      if (!visible(settingsPane)) return false;
      var nestedSettingsPage = Array.prototype.some.call(settingsPane.querySelectorAll('[id]'), function (el) {
        return /settings-(?:page|panel|modal)$/i.test(el.id) && visible(el);
      });
      return !nestedSettingsPage;
    }
    return false;
  }
  function cueSyncStoriesPullGuard() {
    if (!document.documentElement) return;
    var storiesView = cueIsStoriesView();
    var openedStory = cueIsOpenedStory();
    document.documentElement.classList.toggle('cue-stories-no-pull-refresh', storiesView);
    document.documentElement.classList.toggle('cue-nested-no-pull-refresh', !storiesView && !openedStory && !cueIsMainPullRefreshScreen());
  }

  function cueStoriesScrollAtTop(target) {
    var node = target && target.nodeType === 1 ? target : target && target.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      var style = window.getComputedStyle(node);
      if (/(auto|scroll|overlay)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1 && node.scrollTop > 1) return false;
      node = node.parentElement;
    }
    var scrolling = document.scrollingElement || document.documentElement;
    return !(scrolling && scrolling.scrollTop > 1) && !(window.scrollY > 1);
  }

  var cueStoriesOverscrollStyle = document.createElement('style');
  cueStoriesOverscrollStyle.textContent = 'html.cue-stories-no-pull-refresh,html.cue-stories-no-pull-refresh body,html.cue-stories-no-pull-refresh #pane-stories,html.cue-stories-no-pull-refresh #pane-stories #road,html.cue-stories-no-pull-refresh #pane-stories .story-reader{overscroll-behavior-y:none!important}html.cue-nested-no-pull-refresh,html.cue-nested-no-pull-refresh body{overscroll-behavior-y:none!important}';
  (document.head || document.documentElement).appendChild(cueStoriesOverscrollStyle);

  function cueWatchStoriesPullMode() {
    cueSyncStoriesPullGuard();
    if (typeof MutationObserver === 'undefined') return;
    if (document.body) new MutationObserver(cueSyncStoriesPullGuard).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    var tabbar = document.getElementById('tabbar');
    if (tabbar) new MutationObserver(cueSyncStoriesPullGuard).observe(tabbar, { attributes: true, childList: true, subtree: true, attributeFilter: ['class', 'aria-current', 'hidden'] });
    var storiesPane = document.getElementById('pane-stories');
    if (storiesPane) new MutationObserver(cueSyncStoriesPullGuard).observe(storiesPane, { attributes: true, attributeFilter: ['class', 'hidden'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cueWatchStoriesPullMode, { once: true });
  else cueWatchStoriesPullMode();
  document.addEventListener('click', function () { setTimeout(cueSyncStoriesPullGuard, 0); }, true);
  window.addEventListener('popstate', function () { setTimeout(cueSyncStoriesPullGuard, 0); });
  window.addEventListener('pageshow', function () { setTimeout(cueSyncStoriesPullGuard, 0); });

  // Touch-event path is supported by iOS Safari and mobile Chromium; desktop
  // browsers continue to use their native reload controls.
  if ('ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0) {
    document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(indicator); }, { once: true });
    var startY = null, startX = null, pull = 0;
    document.addEventListener('touchstart', function (event) {
      cueSyncStoriesPullGuard();
      if (cueIsOpenedStory()) { startY = null; startX = null; pull = 0; return; }
      if (!cueIsStoriesView() && !cueIsMainPullRefreshScreen()) { startY = null; startX = null; pull = 0; showIndicator('اسحب للأسفل للتحديث', false); return; }
      if (event.touches.length !== 1 || (cueIsMainPullRefreshScreen() && !cueStoriesScrollAtTop(event.composedPath ? event.composedPath()[0] : event.target))) { startY = null; startX = null; pull = 0; return; }
      if (event.target && event.target.closest && event.target.closest('input,textarea,select,button,[contenteditable="true"]')) { startY = null; startX = null; pull = 0; return; }
      startY = event.touches[0].clientY;
      startX = event.touches[0].clientX;
      pull = 0;
    }, { passive: true });
    document.addEventListener('touchmove', function (event) {
      if (cueIsOpenedStory()) return;
      cueSyncStoriesPullGuard();
      if (cueIsStoriesView() && !cueIsMainPullRefreshScreen()) {
        if (startY === null || event.touches.length !== 1) return;
        var storyDy = event.touches[0].clientY - startY;
        var storyDx = event.touches[0].clientX - startX;
        if (storyDy > 0 && Math.abs(storyDx) <= 48 && cueStoriesScrollAtTop(event.composedPath ? event.composedPath()[0] : event.target)) event.preventDefault();
        return;
      }
      if (!cueIsMainPullRefreshScreen()) {
        if (startY !== null && event.touches.length === 1) {
          var branchDy = event.touches[0].clientY - startY;
          var branchDx = event.touches[0].clientX - startX;
          if (branchDy > 0 && Math.abs(branchDx) <= 48 && cueStoriesScrollAtTop(event.composedPath ? event.composedPath()[0] : event.target)) event.preventDefault();
        }
        pull = 0;
        showIndicator('اسحب للأسفل للتحديث', false);
        return;
      }
      if (startY === null || event.touches.length !== 1 || !cueStoriesScrollAtTop(event.composedPath ? event.composedPath()[0] : event.target)) return;
      var dy = event.touches[0].clientY - startY;
      var dx = event.touches[0].clientX - startX;
      if (dy <= 0 || Math.abs(dx) > 48) return;
      pull = dy;
      if (dy > 12) event.preventDefault();
      showIndicator(dy >= 88 ? 'أفلت للتحديث' : 'اسحب للأسفل للتحديث', true);
    }, { passive: false });
    document.addEventListener('touchend', function () {
      if (cueIsOpenedStory() || (cueIsStoriesView() && !cueIsMainPullRefreshScreen())) { startY = null; startX = null; pull = 0; showIndicator('اسحب للأسفل للتحديث', false); return; }
      cueSyncStoriesPullGuard();
      if (!cueIsMainPullRefreshScreen()) { startY = null; startX = null; pull = 0; showIndicator('اسحب للأسفل للتحديث', false); return; }
      if (startY === null) return;
      var shouldRefresh = pull >= 88;
      startY = null; startX = null; pull = 0;
      if (shouldRefresh) setRefreshing();
      else showIndicator('اسحب للأسفل للتحديث', false);
    }, { passive: true });
    document.addEventListener('touchcancel', function () { startY = null; startX = null; pull = 0; showIndicator('اسحب للأسفل للتحديث', false); }, { passive: true });
  }
  /* CUE_SILENT_RESUME_AND_BACK_V1 */
  (function cueInstallBackNavigation(){
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    if (window.__cueBackHandlingV1) return;
    window.__cueBackHandlingV1 = true;
    var tabTrail = [];
    var handlingBack = false;
    function activeTab(){
      var button = document.querySelector('#tabbar .tab.on, #tabbar .tab[aria-current="page"]');
      if (button && button.dataset.tab) return button.dataset.tab;
      var pane = document.querySelector('.pane:not([hidden])');
      return pane && pane.id ? pane.id.replace(/^pane-/, '') : 'home';
    }
    var lastTab = activeTab();
    function visible(el){
      if (!el || el.disabled) return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none';
    }
    function findBackButton(){/*cue-root-explicit-step-back-v1*/for(var cueBackId of ["rvBack2","rvBack","backStudy","backPath","backLevels","back"]){var cueBackElement=document.getElementById(cueBackId);if(cueBackElement&&visible(cueBackElement))return cueBackElement;}
      var dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      if (dialog) {
        var cancel = dialog.querySelector('.big-btn.ghost, button[aria-label*="إغلاق"], button[aria-label*="رجوع"]');
        if (cancel && visible(cancel)) return cancel;
        var first = dialog.querySelector('button'); if (first && visible(first)) return first;
      }
      var pane = document.querySelector('.pane:not([hidden])') || document;
      var resultGo = pane.querySelector('.result #go'); if (resultGo && visible(resultGo)) return resultGo;
      var candidates = Array.prototype.slice.call(pane.querySelectorAll('button,a,[role="button"]')).filter(visible);
      var ranked = candidates.map(function(el){
        var label = ((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '') + ' ' + (el.textContent || '')).replace(/\s+/g,' ').trim();
        var cls = String(el.className || '');
        var rank = -1;
        if (el.matches('.back-chip, [data-phonics-mode="hub"]')) rank = 0;
        else if (/^(رجوع|الرجوع|عودة|العودة|رجوع إلى|العودة إلى|المستويات|الأقسام)(\b|\s|$)/u.test(label)) rank = 1;
        else if (/x-btn|back|close/i.test(cls) || /العودة إلى|إغلاق/i.test(el.getAttribute('aria-label') || '')) rank = 2;
        if (el.matches('.tab')) rank = -1;
        return {el:el,rank:rank};
      }).filter(function(x){return x.rank >= 0;}).sort(function(a,b){return a.rank-b.rank;});
      return ranked.length ? ranked[0].el : null;
    }
    function pushBackMarker(){try{history.pushState({__cueRootBack:true},'',location.href)}catch(_){}}
    document.addEventListener('click',function(event){
      var button = event.target && event.target.closest ? event.target.closest('#tabbar .tab[data-tab]') : null;
      if (!button || handlingBack) return;
      var before = lastTab;
      setTimeout(function(){
        var after = activeTab();
        if (after && after !== before) { tabTrail.push(before); lastTab = after; try{history.pushState({__cueRootBack:true},'',location.href)}catch(_){} }
      },0);
    },false);
    window.addEventListener('popstate',function(){
      if (activeTab()==='stories' && window.__cueIntegratedStoriesV1 && window.__cueIntegratedStoriesV1.back()) { setTimeout(pushBackMarker,0); return; }
      var back = findBackButton();
      if (back) { back.click(); setTimeout(pushBackMarker,0); return; }
      var current = activeTab();
      var destination = tabTrail.length ? tabTrail.pop() : (current !== 'home' ? 'home' : null);
      if (destination) {
        var tab = document.querySelector('#tabbar .tab[data-tab="'+destination+'"]');
        if (tab) { handlingBack = true; tab.click(); handlingBack = false; lastTab = destination; pushBackMarker(); return; }
      }
      if (window.confirm('هل تريد الخروج من الموقع فعلًا؟ اضغط موافق للخروج أو إلغاء للبقاء.')) { history.back(); return; }
      pushBackMarker();
    });
    try { var state = history.state || {}; if (!state.__cueRootBack) history.pushState({__cueRootBack:true},'',location.href); } catch (_) {}
  })();
})();

;(()=>{/*cue-story-step-back-v1*/
    if(!['/stories','/stories/','/stories/index.html','/stories.html'].includes(location.pathname)||window.__cueStoryStepBackV1)return;
    window.__cueStoryStepBackV1=true;
    var key='__cueStoryScrollV1',handlingPop=false;
    var view=function(){var c=document.body&&document.body.classList;return c&&c.contains('is-story')?'story':c&&c.contains('is-path')?'path':'levels'};
    var restore=function(){var y=0;try{y=Number(sessionStorage.getItem(key)||0)||0}catch(_){}var done=function(){if(view()==='path')window.scrollTo(0,y)};if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){requestAnimationFrame(done)});else setTimeout(done,80)};
    try{if(!history.state||!history.state.__cueStoryStepBackV1)history.pushState({__cueStoryStepBackV1:true},'',location.href)}catch(_){}
    document.addEventListener('click',function(e){
      var target=e.target&&e.target.closest?e.target.closest('#road [data-i]'):null;
      if(target&&view()==='path'){var y=window.scrollY||window.pageYOffset||0;try{sessionStorage.setItem(key,String(y))}catch(_){}}
      var before=view(),isBackPath=!!(e.target&&e.target.closest&&e.target.closest('#backPath'));
      if(isBackPath&&before==='story'&&!handlingPop)setTimeout(restore,0);
      setTimeout(function(){if(handlingPop)return;var after=view();if((before==='levels'&&after==='path')||(before==='path'&&after==='story')){try{history.pushState({__cueStoryStepBackV1:true},'',location.href)}catch(_){}}},0);
    },true);
    window.addEventListener('popstate',function(){
      if(handlingPop)return;
      var current=view();
      if(current==='story'){var b=document.getElementById('backPath');if(b){handlingPop=true;b.click();setTimeout(function(){handlingPop=false;restore()},0);try{history.pushState({__cueStoryStepBackV1:true},'',location.href)}catch(_){};return}}
      if(current==='path'){var b=document.getElementById('backLevels');if(b){handlingPop=true;b.click();setTimeout(function(){handlingPop=false},0);try{history.pushState({__cueStoryStepBackV1:true},'',location.href)}catch(_){};return}}
      location.assign('/');
    });
  })();


/* CUE_READ_TAB_V1: mount the standalone reading game as an isolated app pane. */
(function cueInstallReadTabV1() {
  'use strict';
  function install() {
    var app = document.getElementById('app');
    var bar = document.getElementById('tabbar');
    if (!app || !bar || bar.querySelector('[data-tab="read"]')) return;

    var pane = document.createElement('section');
    pane.id = 'pane-read';
    pane.className = 'pane';
    pane.hidden = true;
    pane.setAttribute('aria-label', 'Read');
    pane.style.cssText = 'position:fixed;inset:0 0 var(--tabh, 4.6rem) 0;min-height:0;z-index:5;background:#050814;overflow:hidden;';

    function fitPane() {
      pane.style.bottom = (bar.hidden ? 0 : bar.getBoundingClientRect().height) + 'px';
    }
    if (typeof ResizeObserver === 'function') new ResizeObserver(fitPane).observe(bar);
    else window.addEventListener('resize', fitPane);

    var frame = document.createElement('iframe');
    frame.title = 'Read — CyberFlow English Reading Game';
    frame.setAttribute('allow', 'autoplay');
    frame.setAttribute('loading', 'lazy');
    frame.style.cssText = 'display:block;width:100%;height:100%;min-height:0;border:0;background:#050814;';
    var gameLoaded = false;
    function loadGame() {
      if (gameLoaded) return;
      gameLoaded = true;
      frame.src = '/read/';
      pane.appendChild(frame);
    }

    var vocabPane = document.getElementById('pane-vocab');
    if (vocabPane && vocabPane.parentNode === app) vocabPane.before(pane);
    else app.appendChild(pane);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'tab';
    button.dataset.tab = 'read';
    button.setAttribute('aria-label', 'Read');
    button.title = 'Read';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10.3 5.2 8 4.6 4.5 4.6v13.8c3.5 0 5.8 0.6 7.5 1.9 1.7-1.3 4-1.9 7.5-1.9V4.6c-3.5 0-5.8 0.6-7.5 1.9Z"/><path d="M12 6.5v13.8"/></svg><span>Read</span>';
    var conversationsButton = bar.querySelector('[data-tab="conversations"]');
    var storiesButton = bar.querySelector('[data-tab="stories"]');
    if (storiesButton) storiesButton.before(button);
    else if (conversationsButton) conversationsButton.after(button);
    else bar.appendChild(button);

    bar.addEventListener('click', function (event) {
      var target = event.target && event.target.closest ? event.target.closest('.tab') : null;
      if (!target) return;
      if (target === button) {
        loadGame();
        pane.hidden = false;
        fitPane();
      } else {
        pane.hidden = true;
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();

/* Load the dedicated grammar-card presentation only on the learning home. */
(function () {
  'use strict';
  function loadGrammarCards() {
    if (!document.getElementById('pane-home') || document.getElementById('cue-grammar-cards-script')) return false;
    var script = document.createElement('script');
    script.id = 'cue-grammar-cards-script';
    script.src = '/grammar-cards.js?v=20261225-sequence-1';
    script.async = true;
    document.head.appendChild(script);
    var seq = document.createElement('script');
    seq.id = 'cue-english-teacher-sequence-script';
    seq.src = '/english-teacher-sequence.js?v=20261225-14';
    seq.async = true;
    document.head.appendChild(seq);
    return true;
  }
  if (loadGrammarCards()) return;
  var observer = new MutationObserver(function () {
    if (loadGrammarCards()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
/* INLINE_SEQUENCE_V1 */
/* English Teacher: basics path design + grammar sequence links. */
(function(){var s=document.createElement('style');s.id='cue-grammar-sequence-v1';s.textContent="\n.cue-path-map{margin:14px 0 18px;padding:16px;border:1px solid var(--edge,#d8e2ef);border-radius:20px;background:var(--surface,#fff);text-align:right}\n.cue-path-map h2{margin:0 0 4px;font-size:20px;line-height:1.5}\n.cue-path-map p{margin:0 0 12px;color:var(--muted,#5b6b7f);line-height:1.8;font-size:14.5px}\n.cue-path-phases{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.cue-path-phase{padding:7px 11px;border-radius:99px;background:var(--surface,#fff);border:1px solid var(--edge,#d8e2ef);font-weight:750;font-size:13.5px;line-height:1.5}\n.cue-path-arrow{opacity:.55;font-weight:900}\n.cue-lesson-bridge{display:block;margin-top:7px;padding-top:7px;border-top:1px dashed rgba(90,110,140,.28);color:var(--muted,#5b6b7f);font-size:12.5px;line-height:1.75;font-weight:600}\n.cue-study-bridge{margin:12px 0 0;padding:12px 14px;border:1px solid var(--edge,#d8e2ef);border-radius:16px;background:rgba(8,107,237,.055);text-align:right;line-height:1.85;font-size:14.5px}\n.cue-study-bridge b{color:var(--brand,#086bed)}\n.cue-lesson-nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}\n.cue-lesson-nav button{min-height:52px;padding:10px 12px;border-radius:15px;border:2px solid var(--brand,#086bed);background:var(--surface,#fff);color:var(--ink,#17233b);font:inherit;font-weight:800;line-height:1.55;cursor:pointer}\n.cue-lesson-nav button:last-child{background:var(--brand,#086bed);color:#fff}\n.cue-lesson-nav button:disabled{opacity:.42;cursor:default}\n/* Grammar cards: full width, small safety margin, clearer spacing. Original colors untouched. */\n.gr{max-width:none!important;width:100%!important;margin-inline:0!important;padding-inline:8px;box-sizing:border-box}\n.gr .gr-card{width:100%;box-sizing:border-box}\n.gr .gr-card.cue-a1-pronoun-card{display:flex!important;flex-direction:column!important;gap:14px!important;padding:22px 18px!important;text-align:right!important;align-items:stretch!important;justify-content:start!important}\n.gr .cue-a1-pronoun-card .cue-a1-title{font-size:26px!important;line-height:1.45!important}\n.gr .cue-a1-pronoun-card .cue-a1-copy{font-size:17px!important;line-height:2!important}\n.gr .cue-a1-pronoun-card .cue-a1-rule{padding:16px!important;font-size:clamp(18px,4.6vw,22px)!important;line-height:1.75!important}\n.gr .cue-a1-pronoun-card .cue-a1-example{padding:14px 16px!important;gap:5px!important}\n.gr .cue-a1-pronoun-card .cue-a1-en{font-size:18px!important;line-height:1.6!important}\n.gr .cue-a1-pronoun-card .cue-a1-ar{font-size:16px!important;line-height:1.85!important}\n.gr .cue-a1-pronoun-card .cue-a1-note{padding:14px 16px!important;font-size:15.5px!important;line-height:1.95!important}\n.gr .gr-nav .gr-btn{min-height:56px;font-size:17px}\n\n.gr .cue-a1-pronoun-card .cue-a1-rule{background:var(--brand-soft)!important;color:var(--brand)!important;border:1px solid var(--edge)!important;border-radius:16px!important;text-align:center!important}\n.cue-hl{color:var(--brand);font-weight:900}\n\n/* Design 1 on ALL lessons: native cards (B1/B2/C1 + practice) same as cue-a1 cards */\n.gr .gr-card{padding:22px 18px!important;border-radius:22px!important;text-align:right!important;align-items:stretch!important;justify-content:start!important;gap:14px!important;min-height:0!important;height:auto!important}\n.gr .gr-card h2,.gr .gr-card h3{font-size:26px!important;line-height:1.45!important;margin:0!important}\n.gr .gr-card p{font-size:17px;line-height:2}\n.gr .gr-card .gr-rule,.gr .gr-card .gr-box{background:var(--brand-soft)!important;color:var(--brand)!important;border:1px solid var(--edge)!important;border-radius:16px!important;padding:16px!important;text-align:center!important;font-size:clamp(18px,4.6vw,22px)!important;line-height:1.75!important}\n.gr .gr-card .gr-erow{padding:14px 16px!important;border-radius:16px!important}\n.gr .gr-card .gr-p-en,.gr .gr-card .gr-en{font-size:18px!important;line-height:1.6!important}\n.gr .gr-card .gr-p-ar,.gr .gr-card .gr-ar{font-size:16px!important;line-height:1.85!important}\n.gr .gr-card .gr-note{padding:14px 16px!important;border-radius:16px!important;font-size:15.5px!important;line-height:1.95!important}\n\n.gr.cue-grammar-study{max-width:none!important;width:100%!important}\n.gr .cue-a1-pronoun-card .cue-a1-rule,.gr .gr-card .gr-rule,.gr .gr-card .gr-box{background:#e9f1fe!important}\n\n/* Phone first, beautiful on computer too */\n@media(max-width:767px){.gr{padding-inline:8px!important}}\n@media(min-width:768px){.gr{max-width:880px!important;margin-inline:auto!important;padding-inline:24px!important}}\n.gr .gr-card .gr-sdef,.gr .gr-card .gr-prons{background:#e9f1fe!important;border:1px solid var(--edge)!important;border-radius:16px!important;padding:16px!important}\n.gr .gr-card .gr-pill{max-width:100%;box-sizing:border-box}\n\n/* Red and blue are the approved colors. Note at the bottom is red. */\n.gr .gr-card .gr-note,.gr .cue-a1-pronoun-card .cue-a1-note{background:#fdecec!important;border:1px solid #f3b8b8!important;color:#7a1f1f!important}\n.gr .gr-card .gr-note b,.gr .cue-a1-pronoun-card .cue-a1-note b{color:#c62828!important}\n.cue-hl{color:var(--cue-hl,#086bed)!important}\n.cue-say-btn{flex:none;display:inline-grid;place-items:center;width:42px;height:42px;margin-inline-start:10px;border:1px solid var(--edge);border-radius:50%;background:transparent;color:inherit;cursor:pointer;vertical-align:middle}\n.cue-say-btn svg{width:21px;height:21px}\n.cue-a1-en-row{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:ltr}\n\n@media(max-width:520px){.cue-lesson-nav{grid-template-columns:1fr}.cue-path-map{padding:14px}}\n";document.head.appendChild(s);})();

(function(){
'use strict';
var ORDER=[{"i": 0, "ar": "الضمائر الشخصية", "lvl": 0}, {"i": 1, "ar": "أقسام الضمائر الشخصية", "lvl": 0}, {"i": 2, "ar": "الأفعال المساعدة", "lvl": 0}, {"i": 3, "ar": "إضافة كلمة بعد am / is / are", "lvl": 0}, {"i": 4, "ar": "تمارين على ما سبق", "lvl": 0}, {"i": 5, "ar": "أدوات التعريف والتنكير", "lvl": 0}, {"i": 6, "ar": "الصفة مع أدوات التعريف والتنكير", "lvl": 0}, {"i": 7, "ar": "تطبيقات عملية على ما سبق", "lvl": 0}, {"i": 8, "ar": "الجمع بإضافة s و es", "lvl": 0}, {"i": 9, "ar": "تغيير الضمير والصفة وغير المعدود", "lvl": 0}, {"i": 10, "ar": "اختبار مراجعة لكل ما سبق", "lvl": 0}, {"i": 11, "ar": "أدوات الإشارة", "lvl": 0}, {"i": 12, "ar": "صفات الملكية", "lvl": 0}, {"i": 13, "ar": "النفي بـ not", "lvl": 0}, {"i": 14, "ar": "السؤال بالفعل المساعد", "lvl": 0}, {"i": 15, "ar": "أدوات الاستفهام", "lvl": 0}, {"i": 16, "ar": "الأعداد والمعدود وغير المعدود", "lvl": 0}, {"i": 17, "ar": "المضاف إليه", "lvl": 0}, {"i": 18, "ar": "مراجعة تطور الجملة", "lvl": 0}, {"i": 19, "ar": "الاختبار الشامل", "lvl": 0}, {"i": 20, "ar": "الجملة الفعلية", "lvl": 0}, {"i": 21, "ar": "المفعول به", "lvl": 0}, {"i": 22, "ar": "أدوات الربط الشائعة", "lvl": 0}, {"i": 23, "ar": "حروف الجر", "lvl": 0}, {"i": 24, "ar": "مراجعة تسلسل الجملة", "lvl": 0}, {"i": 25, "ar": "ضمائر المفعول به", "lvl": 0}, {"i": 26, "ar": "النفي في المضارع البسيط", "lvl": 0}, {"i": 27, "ar": "السؤال في المضارع البسيط", "lvl": 0}, {"i": 28, "ar": "الجملة الفعلية في الماضي", "lvl": 0}, {"i": 29, "ar": "النفي والسؤال في الماضي", "lvl": 0}, {"i": 30, "ar": "to · for · about", "lvl": 0}, {"i": 31, "ar": "مراجعة الدروس 26 – 31", "lvl": 0}, {"i": 32, "ar": "اختبار المستوى الأول A1", "lvl": 0}, {"i": 33, "ar": "الأمر والنهي", "lvl": 1}, {"i": 34, "ar": "الضمائر الانعكاسية", "lvl": 1}, {"i": 35, "ar": "المستقبل البسيط", "lvl": 1}, {"i": 36, "ar": "السؤال بأدوات الاستفهام", "lvl": 1}, {"i": 37, "ar": "الجملة الاسمية في الماضي", "lvl": 1}, {"i": 38, "ar": "أدوات الربط: but, so, because ...", "lvl": 1}, {"i": 39, "ar": "المضارع المستمر", "lvl": 1}, {"i": 40, "ar": "الماضي المستمر", "lvl": 1}, {"i": 41, "ar": "السؤال في الزمنين المستمرين", "lvl": 1}, {"i": 42, "ar": "مقارنة البسيط والمستمر", "lvl": 1}, {"i": 43, "ar": "اختبار شامل على ما سبق", "lvl": 1}, {"i": 44, "ar": "الأفعال الناقصة", "lvl": 1}, {"i": 45, "ar": "have / has للملكية", "lvl": 1}, {"i": 46, "ar": "ضمائر الملكية", "lvl": 1}, {"i": 47, "ar": "الأسماء الموصولة", "lvl": 1}, {"i": 48, "ar": "المضارع التام", "lvl": 1}, {"i": 49, "ar": "since و for والفرق عن الماضي", "lvl": 1}, {"i": 50, "ar": "المضارع التام أم الماضي البسيط؟", "lvl": 1}, {"i": 51, "ar": "المستقبل بـ going to", "lvl": 1}, {"i": 52, "ar": "اختبار على الدروس 12 – 19", "lvl": 1}, {"i": 53, "ar": "الواجب: have to", "lvl": 1}, {"i": 54, "ar": "المقارنة وصيغة التفضيل", "lvl": 1}, {"i": 55, "ar": "كلمات الكمية و too / enough", "lvl": 1}, {"i": 56, "ar": "الفعل بعد الفعل: to و ing", "lvl": 1}, {"i": 57, "ar": "الجملة الشرطية: صفر وأولى", "lvl": 1}, {"i": 58, "ar": "something و anyone و so / neither", "lvl": 1}, {"i": 59, "ar": "الظروف", "lvl": 1}, {"i": 60, "ar": "اختبار المستوى الثاني A2", "lvl": 1}, {"i": 61, "ar": "المضارع التام المستمر", "lvl": 2}, {"i": 62, "ar": "الماضي التام", "lvl": 2}, {"i": 63, "ar": "الماضي التام المستمر", "lvl": 2}, {"i": 64, "ar": "اختبار على الدروس 1 – 3", "lvl": 2}, {"i": 65, "ar": "used to و be used to و get used to", "lvl": 2}, {"i": 66, "ar": "المستقبل المستمر والمستقبل التام", "lvl": 2}, {"i": 67, "ar": "جمل الوقت في المستقبل", "lvl": 2}, {"i": 68, "ar": "الجملة الشرطية الثانية", "lvl": 2}, {"i": 69, "ar": "الجملة الشرطية الثالثة", "lvl": 2}, {"i": 70, "ar": "الشرطية المختلطة و wish", "lvl": 2}, {"i": 71, "ar": "اختبار على الدروس 5 – 10", "lvl": 2}, {"i": 72, "ar": "المبني للمجهول (1)", "lvl": 2}, {"i": 73, "ar": "المبني للمجهول (2)", "lvl": 2}, {"i": 74, "ar": "الكلام المنقول (1): الجمل الخبرية", "lvl": 2}, {"i": 75, "ar": "الكلام المنقول (2): الأسئلة والأوامر", "lvl": 2}, {"i": 76, "ar": "اختبار على الدروس 12 – 15", "lvl": 2}, {"i": 77, "ar": "أفعال الاستنتاج", "lvl": 2}, {"i": 78, "ar": "الأفعال الناقصة في الماضي", "lvl": 2}, {"i": 79, "ar": "الجمل الموصولة", "lvl": 2}, {"i": 80, "ar": "الفعل بعد الفعل (ing أو to)", "lvl": 2}, {"i": 81, "ar": "الأسئلة الذيلية وغير المباشرة", "lvl": 2}, {"i": 82, "ar": "أدوات التعريف والمحددات", "lvl": 2}, {"i": 83, "ar": "أدوات الربط", "lvl": 2}, {"i": 84, "ar": "الأفعال المركبة وحروف الجر", "lvl": 2}, {"i": 85, "ar": "الاختبار الشامل لمستوى B1", "lvl": 2}, {"i": 86, "ar": "السببي", "lvl": 3}, {"i": 87, "ar": "المبني للمجهول المتقدم", "lvl": 3}, {"i": 88, "ar": "الجمل الشرطية المتقدمة", "lvl": 3}, {"i": 89, "ar": "اختبار على الدروس 1 – 3", "lvl": 3}, {"i": 90, "ar": "الأفعال الناقصة المتقدمة", "lvl": 3}, {"i": 91, "ar": "أفعال النقل وأنماطها", "lvl": 3}, {"i": 92, "ar": "الجمل الموصولة المتقدمة", "lvl": 3}, {"i": 93, "ar": "اختبار على الدروس 5 – 7", "lvl": 3}, {"i": 94, "ar": "المستقبل في الماضي وأشكال المستقبل", "lvl": 3}, {"i": 95, "ar": "أفعال يتغير معناها", "lvl": 3}, {"i": 96, "ar": "المقارنات المتقدمة", "lvl": 3}, {"i": 97, "ar": "الصفات المتقدمة", "lvl": 3}, {"i": 98, "ar": "اختبار على الدروس 9 – 12", "lvl": 3}, {"i": 99, "ar": "المحددات والكميات والمطابقة", "lvl": 3}, {"i": 100, "ar": "الروابط المتقدمة", "lvl": 3}, {"i": 101, "ar": "الأفعال المركبة وحروف الجر التابعة", "lvl": 3}, {"i": 102, "ar": "التراكيب الثابتة والتعابير", "lvl": 3}, {"i": 103, "ar": "اختبار على الدروس 14 – 17", "lvl": 3}, {"i": 104, "ar": "الرسمي وغير الرسمي والأخطاء الشائعة", "lvl": 3}, {"i": 105, "ar": "الاختبار الشامل لمستوى B2", "lvl": 3}, {"i": 106, "ar": "جمل الفاعل المختصرة", "lvl": 4}, {"i": 107, "ar": "العكس في الجملة", "lvl": 4}, {"i": 108, "ar": "الجمل المشطورة والتأكيد", "lvl": 4}, {"i": 109, "ar": "الحذف والاستبدال", "lvl": 4}, {"i": 110, "ar": "التفضيل والصيغة الأمرية المضمرة", "lvl": 4}, {"i": 111, "ar": "اختبار على الدروس 1 – 5", "lvl": 4}, {"i": 112, "ar": "التسمية الاسمية", "lvl": 4}, {"i": 113, "ar": "التحوّط والتلطيف", "lvl": 4}, {"i": 114, "ar": "العبارات الاسمية المعقدة", "lvl": 4}, {"i": 115, "ar": "التنازل والتعميم", "lvl": 4}, {"i": 116, "ar": "الأزمنة المتقدمة في السرد", "lvl": 4}, {"i": 117, "ar": "اختبار على الدروس 7 – 10", "lvl": 4}, {"i": 118, "ar": "الروابط الأكاديمية", "lvl": 4}, {"i": 119, "ar": "أنماط الأفعال المتقدمة", "lvl": 4}, {"i": 120, "ar": "أدوات التعريف المتقدمة", "lvl": 4}, {"i": 121, "ar": "علامات الترقيم والأسلوب", "lvl": 4}, {"i": 122, "ar": "اختبار على الدروس 12 – 15", "lvl": 4}, {"i": 123, "ar": "التراكيب والتعابير المتقدمة", "lvl": 4}, {"i": 124, "ar": "الأفعال المركبة المتقدمة", "lvl": 4}, {"i": 125, "ar": "كلمات متشابهة وفروق دقيقة", "lvl": 4}, {"i": 126, "ar": "اختبار على الدروس 17 – 19", "lvl": 4}, {"i": 127, "ar": "الأسلوب الأكاديمي", "lvl": 4}, {"i": 128, "ar": "الاختبار الشامل لمستوى C1", "lvl": 4}];
var PHASES={
 'A1':['الضمائر والجملة الاسمية','الأدوات والصفات والجمع','الإشارة والملكية','النفي والسؤال','الأعداد والملكية','الجملة الفعلية والمفعول به','المضارع ثم الماضي','مراجعة واختبار A1'],
 'A2':['الأمر والضمائر الانعكاسية','المستقبل وأسئلة Wh','was / were والروابط','المستمر ومقارنته بالبسيط','الأفعال الناقصة وhave / has','الموصول والمضارع التام','going to والواجب والمقارنة','الكمية والشرط والظروف','مراجعة واختبار A2'],
 'B1':['الأزمنة التامة','العادات والمستقبل','الشرطية','المبني للمجهول','الكلام المنقول','الاستنتاج والروابط','مراجعة واختبار B1'],
 'B2':['السببي والمجهول المتقدم','الشرطية والأفعال الناقصة','النقل والموصول المتقدم','المقارنات والصفات','الكمية والروابط والأفعال المركبة','الأسلوب واختبار B2'],
 'C1':['الجمل المختصرة والعكس والتأكيد','الأسماء المعقدة والتحوّط','السرد والروابط الأكاديمية','التراكيب والأسلوب الأكاديمي','مراجعة واختبار C1']
};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function pane(){return document.getElementById('pane-home');}
function currentIndex(){
 var v=null;try{v=sessionStorage.getItem('cueGrammarLessonIndex');}catch(e){}
 var n=Number(v);return Number.isInteger(n)&&ORDER[n]?n:-1;
}
function openLesson(i){
 if(!ORDER[i])return;
 try{sessionStorage.setItem('cueGrammarLessonIndex',String(i));}catch(e){}
 var p=pane();if(!p)return;
 var list=p.querySelector('[data-act="list"]');
 if(list)list.click();
 setTimeout(function(){
   var p2=pane();if(!p2)return;
   var b=p2.querySelector('[data-act="open"][data-i="'+i+'"]');
   if(b){b.click();window.scrollTo(0,0);}
 },90);
}
function enhanceList(p){
 var buttons=[].slice.call(p.querySelectorAll('button.gr-lesson[data-act="open"][data-i]'));
 if(buttons.length<3)return;
 var h1=p.querySelector('h1');var heading=h1?h1.textContent.trim():'';
 var code=(heading.match(/A1|A2|B1|B2|C1/)||[])[0];
 if(code&&PHASES[code]&&!p.querySelector('.cue-path-map')){
   var map=document.createElement('section');map.className='cue-path-map';
   map.innerHTML='<h2>خريطة الطريق في '+code+'</h2><p>الدروس مرتبة من الأسهل، وكل درس يبني على ما قبله ويمهّد لما بعده. اتبع الترتيب، ولا تنتقل إلى مرحلة جديدة قبل مراجعة ما قبلها.</p><div class="cue-path-phases">'+PHASES[code].map(function(x,i){return (i?'<span class="cue-path-arrow" aria-hidden="true">←</span>':'')+'<span class="cue-path-phase">'+esc(x)+'</span>';}).join('')+'</div>';
   var sub=p.querySelector('.gr-sub');
   if(sub&&sub.parentNode)sub.parentNode.insertBefore(map,sub.nextSibling);
   else if(h1&&h1.parentNode)h1.parentNode.insertBefore(map,h1.nextSibling);
 }
 p.querySelectorAll('.cue-lesson-bridge').forEach(function(x){x.remove();});
}
function enhanceStudy(p){
 var count=p.querySelector('.gr-count'),nav=p.querySelector('.gr-nav');
 if(!count||!nav)return;
 var m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;
 var cardNo=+m[1],total=+m[2],idx=currentIndex();if(idx<0)return;
 var cur=ORDER[idx],prev=ORDER[idx-1]&&ORDER[idx-1].lvl===cur.lvl?ORDER[idx-1]:null,next=ORDER[idx+1]&&ORDER[idx+1].lvl===cur.lvl?ORDER[idx+1]:null;
 var key=idx+':'+cardNo+':'+total;
 if(p.dataset.cueBridgeKey===key)return;
 p.querySelectorAll('.cue-study-bridge,.cue-lesson-nav').forEach(function(x){x.remove();});
 p.dataset.cueBridgeKey=key;
 if(cardNo===total){
   var row=document.createElement('div');row.className='cue-lesson-nav';
   row.innerHTML='<button type="button" data-cue-lesson-go="'+(prev?prev.i:'')+'" '+(prev?'':'disabled')+'>الدرس السابق'+(prev?'<br>'+esc(prev.ar):'')+'</button><button type="button" data-cue-lesson-go="'+(next?next.i:'')+'" '+(next?'':'disabled')+'>الدرس التالي'+(next?'<br>'+esc(next.ar):'')+'</button>';
   nav.parentNode.insertBefore(row,nav.nextSibling);
 }
}

function addSound(p){
 var sels='.gr-card .cue-a1-en,.gr-card .gr-en,.gr-card .gr-p-en,.gr-card .gr-r-en,.gr-card .gr-phrase-en,.gr-card .ex-en';
 p.querySelectorAll(sels).forEach(function(en){
   if(en.dataset.cueSay)return;
   var text=en.textContent.trim();if(!/[A-Za-z]/.test(text))return;
   en.dataset.cueSay='1';
   if(!en.querySelector('.cue-hl')){
     var MAP={am:['أكون'],is:['يكون','تكون','هو','هي'],are:['يكونون','نكون','هم','نحن','أنتم'],was:['كان','كانت','كنت'],were:['كانوا','كنا','كنتم','كنت'],do:['هل'],does:['هل'],did:['هل'],will:['سوف','سأ','سي','ست'],have:['لدي','لدينا','لديهم','لديك','قد'],has:['لديه','لديها','قد'],had:['كان لديه','كان لديها','قد'],can:['يستطيع','أستطيع','تستطيع','نستطيع','يستطيعون'],could:['يمكنك','يستطيع','أستطيع'],must:['يجب'],should:['ينبغي'],may:['يمكنني','قد'],might:['ربما','قد'],would:['سوف','لو'],shall:['سوف'],in:['في'],on:['على'],at:['في','عند'],to:['إلى'],from:['من'],with:['مع'],without:['بدون','دون'],before:['قبل'],after:['بعد'],because:['لأن'],but:['لكن'],and:['و'],or:['أو'],if:['إذا','لو'],when:['عندما','متى'],where:['أين','حيث'],what:['ما','ماذا'],who:['من'],why:['لماذا'],how:['كيف'],some:['بعض'],any:['أي'],much:['كثير'],many:['كثير','عديد'],more:['أكثر'],most:['الأكثر','معظم'],than:['من'],very:['جدًا','جدا'],always:['دائمًا','دائما'],never:['أبدًا','أبدا'],often:['غالبًا','غالبا'],usually:['عادة'],sometimes:['أحيانًا','أحيانا'],already:['بالفعل','قد'],yet:['بعد','حتى الآن'],just:['للتو','فقط'],still:['ما زال','لا يزال'],again:['مرة أخرى','مجددًا'],there:['هناك'],here:['هنا'],this:['هذا','هذه'],that:['ذلك','تلك','أن'],these:['هؤلاء','هذه'],those:['أولئك','تلك'],my:['ي','خاصتي'],your:['ك','خاصتك'],his:['ه','خاصته'],her:['ها','خاصتها'],our:['نا','خاصتنا'],their:['هم','خاصتهم'],me:['ني','إياي'],him:['ه','إياه'],us:['نا','إيانا'],them:['هم','إياهم'],not:['لا','ليس','لم','لن'],no:['لا'],yes:['نعم'],a:[''],an:[''],the:['ال']};
     var found=[];
     en.innerHTML=en.innerHTML.replace(/\b(am|is|are|was|were|do|does|did|will|would|shall|have|has|had|can|could|must|should|may|might|in|on|at|to|from|with|without|before|after|because|but|if|when|where|what|who|why|how|some|any|much|many|more|most|than|very|always|never|often|usually|sometimes|already|yet|just|still|again|there|here|this|that|these|those|not|no|yes)\b/gi,function(m){found.push(m.toLowerCase());return '<span class="cue-hl">'+m+'</span>';});
     var box=en.closest('.cue-a1-example,.gr-erow')||en.parentNode;
     var ar=box?box.querySelector('.cue-a1-ar,.gr-p-ar,.gr-ar,.gr-p-under'):null; if(!ar){var card=en.closest('.gr-card'); if(card)ar=card.querySelector('.cue-a1-ar,.gr-p-ar,.gr-ar,.gr-p-under');}
     if(ar&&found.length&&!ar.querySelector('.cue-hl')){
       var words=[];found.forEach(function(k){(MAP[k]||[]).forEach(function(w){if(words.indexOf(w)<0)words.push(w);});});
       words.sort(function(a,b){return b.length-a.length;});
       if(words.length){
         var rx=new RegExp('('+words.join('|')+')','g');
         ar.innerHTML=ar.innerHTML.replace(rx,'<span class="cue-hl">$1</span>');
       }
     }
   }
   var pill=en.closest('.gr-pill');
   var row=null;
   if(!pill){row=document.createElement('div');row.className='cue-a1-en-row';en.parentNode.insertBefore(row,en);row.appendChild(en);}
   var b=document.createElement('button');b.type='button';b.className='say cue-say-btn';
   b.setAttribute('aria-label','استمع');b.title='استمع';b.dataset.say=text;
   b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';
   if(pill){pill.parentNode.insertBefore(b,pill.nextSibling);}else{row.appendChild(b);}
 });
 var card=p.querySelector('.gr-card');
 if(card&&!card.querySelector('.say')){
   var all=card.textContent.match(/[A-Za-z][A-Za-z'’ ,.!?\-]{2,80}/);
   if(all){
     var b2=document.createElement('button');b2.type='button';b2.className='say cue-say-btn cue-say-main';
     b2.setAttribute('aria-label','استمع');b2.title='استمع';b2.dataset.say=all[0].trim();
     b2.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';
     card.insertBefore(b2,card.firstChild);
   }
 }
}
function run(){var p=pane();if(!p)return;var idx=currentIndex();p.style.setProperty('--cue-hl',(idx>=0&&idx%2===1)?'#c62828':'#086bed');enhanceList(p);enhanceStudy(p);addSound(p);}
document.addEventListener('click',function(e){
 var open=e.target&&e.target.closest?e.target.closest('button.gr-lesson[data-act="open"][data-i]'):null;
 if(open){try{sessionStorage.setItem('cueGrammarLessonIndex',open.dataset.i);}catch(err){}}
 var say=e.target&&e.target.closest?e.target.closest('[data-cue-say-text]'):null;
 if(say){e.preventDefault();try{var u=new SpeechSynthesisUtterance(say.dataset.cueSayText);u.lang='en-US';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(err){}return;}
 var go=e.target&&e.target.closest?e.target.closest('[data-cue-lesson-go]'):null;
 if(go&&go.dataset.cueLessonGo!==''){e.preventDefault();openLesson(Number(go.dataset.cueLessonGo));}
},true);
var queued=false;
function schedule(){if(queued)return;queued=true;setTimeout(function(){queued=false;run();},60);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule);else schedule();
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
})();


/* Basics: design + sequence of the four sections only. Lesson content untouched. */
(function(){
'use strict';
var STEPS=[['تعرّف على شكل الحرف','ابدأ هنا'],['اسمع صوت كل حرف وميّزه','بعد معرفة الشكل'],['اجمع الحروف في صوت واحد','بعد نطق الحروف'],['قسّم الكلمة ثم اقرأها','الخطوة الأخيرة']];
var CSS='.cue-basics-head{max-width:34rem;margin:6px auto 4px;text-align:center}'
+'.cue-basics-head h2{margin:0 0 4px;font-size:clamp(24px,6vw,34px);line-height:1.35}'
+'.cue-basics-head p{margin:0;color:var(--mut);font-size:15px;line-height:1.8}'
+'.hub.cue-basics-path{display:grid!important;grid-template-columns:1fr!important;grid-template-rows:none!important;grid-auto-rows:auto!important;flex:none!important;height:auto!important;min-height:0!important;align-content:start!important;gap:16px!important;max-width:34rem;margin:18px auto 30px!important;padding:0 2px;justify-items:stretch!important}'
+'.hub.cue-basics-path .hub-card{position:relative;display:grid!important;grid-template-columns:74px minmax(0,1fr);align-items:center;gap:14px;width:100%!important;max-width:none!important;min-height:118px;padding:18px;border-radius:24px;text-align:right;overflow:hidden;box-shadow:0 5px 0 rgba(0,0,0,.24),0 18px 32px -18px rgba(0,0,0,.55);transition:transform .16s ease,box-shadow .16s ease}'
+'.hub.cue-basics-path .hub-card:hover{transform:translateY(-3px)}'
+'.hub.cue-basics-path .hub-card:active{transform:translateY(2px)}'
+'.hub.cue-basics-path .hub-g{position:relative;z-index:1;display:grid;place-items:center;width:74px;min-width:74px;min-height:64px;padding:8px 4px;border:1px solid rgba(255,255,255,.35);border-radius:18px;background:rgba(255,255,255,.2);font-size:27px;line-height:1.15;overflow-wrap:anywhere}'
+'.hub.cue-basics-path .hub-t{position:relative;z-index:1;display:grid;gap:2px;min-width:0}'
+'.hub.cue-basics-path .hub-t b{font-size:clamp(21px,5.4vw,27px);line-height:1.35}'
+'.hub.cue-basics-path .hub-t small{font-size:14.5px;line-height:1.65;opacity:.94}'
+'.hub.cue-basics-path .hub-goal{font-weight:700;opacity:1}'
+'.hub.cue-basics-path .hub-step{position:relative;z-index:1;display:grid;place-items:center;gap:1px;min-width:58px;padding:8px 6px;border-radius:16px;background:rgba(0,0,0,.18);color:#fff;text-align:center}'
+'.hub.cue-basics-path .hub-step b{font-size:23px;line-height:1}'
+'.hub.cue-basics-path .hub-step small{font-size:11px;line-height:1.45;opacity:.95}'
+'@media(max-width:430px){.hub.cue-basics-path .hub-card{grid-template-columns:62px minmax(0,1fr);min-height:112px;padding:15px 14px}.hub.cue-basics-path .hub-g{width:62px;min-width:62px;font-size:23px}.hub.cue-basics-path .hub-step{grid-column:2;justify-self:start;display:flex;align-items:center;gap:7px;min-width:0;padding:4px 10px;border-radius:99px}.hub.cue-basics-path .hub-step b{font-size:15px}}'
+'@media(prefers-reduced-motion:reduce){.hub.cue-basics-path .hub-card{transition:none}}';
function enhance(doc){
 if(!doc||!doc.body)return;
 var hub=doc.querySelector('.hub');
 if(!hub)return;
 var cards=[].slice.call(hub.querySelectorAll('.hub-card[data-phonics-mode]'));
 if(cards.length!==4)return;
 if(!doc.getElementById('cue-basics-path-style')){
   var st=doc.createElement('style');st.id='cue-basics-path-style';st.textContent=CSS;doc.head.appendChild(st);
 }
 hub.classList.add('cue-basics-path');
}
function watchFrame(frame){
 if(!frame||frame.dataset.cueBasicsWatch)return;
 frame.dataset.cueBasicsWatch='1';
 function go(){
   try{
     var doc=frame.contentDocument;if(!doc)return;
     enhance(doc);
     if(doc.body&&!doc.body.dataset.cueBasicsObserver){
       doc.body.dataset.cueBasicsObserver='1';
       new MutationObserver(function(){enhance(doc);}).observe(doc.body,{childList:true,subtree:true});
     }
   }catch(e){}
 }
 frame.addEventListener('load',go);go();
}
function scan(){document.querySelectorAll('iframe').forEach(watchFrame);}
scan();
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
})();


