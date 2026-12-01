var C='sig-v2';
function put(r,q){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)});return r}
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html','manifest.json','https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js'])}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!=='GET')return;
var page=/\/(index\.html)?$/.test(q.url.split('?')[0]);
e.respondWith(page?fetch(q).then(function(r){return put(r,q)}).catch(function(){return caches.match(q)}):caches.match(q).then(function(h){return h||fetch(q).then(function(r){return put(r,q)})}))});
