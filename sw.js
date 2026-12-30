// ASTRAL HEARTH PWA Service Worker (v15.0.0 GRANDMASTER AI 3.0 & FAIR COIN FLIP — ETag no-cache for code, instant updates!)
const CACHE_NAME = 'astral-hearth-v1500';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles/hearth.css?v=1500',
  './src/main.js?v=1500',
  './src/data/rankedDecks1000.js',
  './src/data/cataclysmSystem.js',
  './src/data/cataclysm60.js',
  './src/ui/CataclysmUI.js',
  './src/data/mythic100.js',
  './src/data/eternity1000.js',
  './src/data/pantheon1000.js',
  './src/data/shadowsSecrets60.js',
  './src/data/grimoireSpells100.js',
  './src/data/cosmos300_batchA.js',
  './src/data/cosmos300_batchB.js',
  './src/data/cosmos300_batchC.js',
  './src/data/cosmos300_batchD.js',
  './src/data/expeditionExpansion70.js',
  './src/data/greatDarkExpansion70.js',
  './src/data/twistSystem.js',
  './assets/custom/manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/art/hs_airlock_breach.jpg',
  './assets/art/hs_akali.jpg',
  './assets/art/hs_akama.jpg',
  './assets/art/hs_anima_extractor.jpg',
  './assets/art/hs_archimonde.jpg',
  './assets/art/hs_arkonite_crystal.jpg',
  './assets/art/hs_arkwing_pilot.jpg',
  './assets/art/hs_baited_arrow.jpg',
  './assets/art/hs_biopod.jpg',
  './assets/art/hs_black_hole.jpg',
  './assets/art/hs_bolide_behemoth.jpg',
  './assets/art/hs_ceaseless.jpg',
  './assets/art/hs_celestial_aura.jpg',
  './assets/art/hs_denathrius.jpg',
  './assets/art/hs_devourer.jpg',
  './assets/art/hs_dimensional_core.jpg',
  './assets/art/hs_dirdra.jpg',
  './assets/art/hs_ethereal_oracle.jpg',
  './assets/art/hs_exodar.jpg',
  './assets/art/hs_felfire_thrusters.jpg',
  './assets/art/hs_felfused_battery.jpg',
  './assets/art/hs_grav_displacer.jpg',
  './assets/art/hs_greatmace.jpg',
  './assets/art/hs_guiding_figure.jpg',
  './assets/art/hs_hataaru.jpg',
  './assets/art/hs_heart_legion.jpg',
  './assets/art/hs_kara_star.jpg',
  './assets/art/hs_kiljaeden.jpg',
  './assets/art/hs_kure_light.jpg',
  './assets/art/hs_linecracker.jpg',
  './assets/art/hs_lumia.jpg',
  './assets/art/hs_maladaar.jpg',
  './assets/art/hs_meteor_storm.jpg',
  './assets/art/hs_nebula.jpg',
  './assets/art/hs_nobundo.jpg',
  './assets/art/hs_parallax_cannon.jpg',
  './assets/art/hs_pelagos.jpg',
  './assets/art/hs_pocket_dim.jpg',
  './assets/art/hs_quasar.jpg',
  './assets/art/hs_red_giant.jpg',
  './assets/art/hs_remornia.jpg',
  './assets/art/hs_renathal.jpg',
  './assets/art/hs_saruun.jpg',
  './assets/art/hs_shatari_cloakfield.jpg',
  './assets/art/hs_shattershard_turret.jpg',
  './assets/art/hs_solar_flare.jpg',
  './assets/art/hs_soulbound_spire.jpg',
  './assets/art/hs_specimen_claw.jpg',
  './assets/art/hs_starlight_reactor.jpg',
  './assets/art/hs_starship_schematic.jpg',
  './assets/art/hs_starslicer.jpg',
  './assets/art/hs_sulthraze.jpg',
  './assets/art/hs_supernova.jpg',
  './assets/art/hs_velen.jpg',
  './assets/art/hs_xortoth.jpg',
  './assets/art/hs_yrel_beacon.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((u) => fetch(u, { cache: 'no-cache' }).then((r) => r.ok && cache.put(u, r)).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Images: Cache-first (fast & offline). HTML/JS/CSS/JSON: Network-first with cache:'no-cache' (bypasses GH Pages 10-min HTTP cache!)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isImage = /\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname);
  if (isImage) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(new Request(req.url, { cache: 'no-cache' }))
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
  );
});
