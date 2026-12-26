/* ZMS 56 service worker — keeps the site shell usable offline, and never
   drops the working copy until a complete new one is in place */
/* The cache name comes from the page that registers the worker: ./sw.js?b=<BUILD>.
   The page's BUILD and this CACHE therefore move together on every push, and a new
   BUILD is a new script URL, which is what makes the browser install a new worker. */
var BUILD = (function () {
  try { return new URL(self.location.href).searchParams.get('b') || ''; } catch (e) { return ''; }
})();
var CACHE = BUILD || 'zms56-v35';

var SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
var HEAVY = ['./data.js', './data-prevbank.json', './media-images.js', './media-audio.js'];

function isSectionCache(k) { return k.indexOf('zms56-sec') === 0; }

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      /* cache: 'reload' so a device that already holds the old shell really gets
         the new index.html instead of a copy sitting in the HTTP cache */
      .then(function (c) {
        return Promise.all(SHELL.map(function (url) {
          return fetch(url, { cache: 'reload' }).then(function (res) {
            if (res && res.ok) return c.put(url, res.clone());
          }).catch(function () {});
        }));
      })
      /* no skipWaiting here: a new worker must WAIT, so the page can offer the update */
  );
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    self.clients.claim()
      /* warm() copies whatever the old caches still hold into this one before
         fetching, so once it finishes nothing is lost by dropping them */
      .then(function () { return warm(); })
      .then(function () { return dropOld(); })
  );
});

function fromOldCaches(url, c) {
  return caches.keys().then(function (keys) {
    var others = keys.filter(function (k) { return k !== CACHE && !isSectionCache(k); });
    return Promise.all(others.map(function (k) {
      return caches.open(k).then(function (oc) {
        return oc.match(url, { ignoreSearch: true }).then(function (hit) {
          if (hit) return c.put(url, hit);
        });
      }).catch(function () {});
    }));
  }).catch(function () {});
}

function one(url, c) {
  return c.match(url, { ignoreSearch: true }).then(function (hit) {
    if (hit) return null;
    return fromOldCaches(url, c).then(function () {
      return c.match(url, { ignoreSearch: true });
    }).then(function (still) {
      if (still) return null;
      return fetch(url, { cache: 'no-store' })
        .then(function (res) { if (res && res.ok) return c.put(url, res.clone()); })
        .catch(function () { return null; });
    });
  });
}

function fresh(url, c) {
  return fetch(url, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) return c.put(url, res.clone());
    throw new Error('bad ' + url);
  }).catch(function () {
    return fromOldCaches(url, c).then(function () {
      return c.match(url, { ignoreSearch: true });
    }).then(function (hit) {
      if (!hit) return one(url, c);
    });
  });
}

function warm() {
  return caches.open(CACHE).then(function (c) {
    return Promise.all(HEAVY.map(function (url) {
      return (url === './data.js' || url === './data-prevbank.json') ? fresh(url, c) : one(url, c);
    }));
  }).catch(function () {});
}

function dropOld() {
  return caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return (k === CACHE || isSectionCache(k)) ? null : caches.delete(k);
    }));
  }).catch(function () {});
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        if (res && res.status >= 500) {
          return caches.match('./index.html').then(function (hit) { return hit || res; });
        }
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        }
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req, { cache: 'no-store' }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return caches.match(req, { ignoreSearch: true }); });
    })
  );
});
