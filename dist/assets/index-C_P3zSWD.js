(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<section>
<h1>Parent page</h1>
<section>
  <iframe id="myIframe" width="100%" height="800px" src="https://www.ventia.com" frameborder="0"></iframe>
</section>
</section>
`;var e=document.getElementById(`myIframe`);e?.addEventListener(`load`,()=>{let t=e.contentDocument;console.log(`doc`,t),e.contentWindow.postMessage({type:`GET_DATA`},`https://www.ventia.com`),window.addEventListener(`message`,e=>{e.origin===`https://www.ventia.com`&&console.log(`Data received from iframe:`,e.data)}),window.addEventListener(`message`,e=>{e.origin===`http://localhost:5173`&&e.data.type===`GET_DATA`&&e.source.postMessage({result:`Hello from iframe!`},e.origin)})});