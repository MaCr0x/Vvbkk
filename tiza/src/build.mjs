// node src/build.mjs → genera ../index.html (un solo archivo) y ../sw.js
import{readFileSync as r,writeFileSync as w}from'fs';import{createHash}from'crypto';
const u=f=>new URL(f,import.meta.url),t=f=>r(u(f),'utf8');
const ff=(n,wt,f)=>`@font-face{font-family:"${n}";font-weight:${wt};font-display:swap;src:url(data:font/woff2;base64,${r(u('fonts/'+f)).toString('base64')}) format("woff2")}`;
const css=ff('Barlow',400,'barlow-400.woff2')+ff('Barlow',600,'barlow-600.woff2')+ff('Barlow Condensed',600,'condensed-600.woff2')+ff('Barlow Condensed',700,'condensed-700.woff2')+t('style.css');
const html=`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Tiza</title>
<meta name="description" content="Diario de gimnasio que funciona sin conexión y guarda todo en tu teléfono."><meta name="theme-color" content="#E3E9EC"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tiza"><meta name="format-detection" content="telephone=no">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-512.png">
<style>${css}</style></head><body><main></main><div id="resume"></div><div id="rest"></div><nav aria-label="Principal"></nav><dialog></dialog><div id="toast" role="status"></div>
<script>${t('data.js')}\n${t('logic.js')}\n${t('app.js').replace("'use strict';",'')}</script></body></html>`;
w(u('../index.html'),html);
const v=createHash('sha1').update(html).digest('hex').slice(0,10);
w(u('../sw.js'),`const C='tiza-${v}',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiza-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
`);console.log('index.html',Math.round(html.length/1024)+' KB',v);
