// IndexedDB + Local Folder Manifest Custom Illustration Store for ASTRAL HEARTH
// Allows replacing ANY Hero portrait, ANY Card art, or the Tavern Board backdrop with local PNG/JPG/WebP files!

const DB_NAME = 'astral_hearth_custom_art_v1';
const STORE_NAME = 'images';

class CustomArtStore {
  constructor() {
    this.db = null;
    this.urls = new Map();     // key -> blob URL ("hero:mage", "card:m_fireball", "board:bg")
    this.manifest = {};        // optional assets/custom/manifest.json overrides
    this.ready = this.init();
  }

  async init() {
    try {
      const resp = await fetch('./assets/custom/manifest.json', { cache: 'no-store' });
      if (resp.ok) {
        const j = await resp.json();
        if (j && typeof j === 'object') this.manifest = j;
      }
    } catch (_) {}

    try {
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(STORE_NAME)) req.result.createObjectStore(STORE_NAME);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const keys = await this.getAllKeys();
      for (const k of keys) {
        const rec = await this.getRec(k);
        if (rec?.blob) this.urls.set(k, URL.createObjectURL(rec.blob));
      }
    } catch (e) {
      console.warn('[CustomArtStore] IndexedDB unavailable:', e);
    }
  }

  getAllKeys() {
    if (!this.db) return Promise.resolve([]);
    return new Promise((res) => {
      const req = this.db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => res(req.result || []);
      req.onerror = () => res([]);
    });
  }

  getRec(key) {
    if (!this.db) return Promise.resolve(null);
    return new Promise((res) => {
      const req = this.db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(key);
      req.onsuccess = () => res(req.result || null);
      req.onerror = () => res(null);
    });
  }

  async setImage(key, file) {
    await this.ready;
    if (this.urls.has(key)) URL.revokeObjectURL(this.urls.get(key));
    const url = URL.createObjectURL(file);
    this.urls.set(key, url);
    if (this.db) {
      await new Promise((res, rej) => {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ name: file.name, blob: file, updatedAt: Date.now() }, key);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
    }
    return url;
  }

  async removeImage(key) {
    await this.ready;
    if (this.urls.has(key)) {
      URL.revokeObjectURL(this.urls.get(key));
      this.urls.delete(key);
    }
    if (this.db) {
      await new Promise((res) => {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = () => res();
        tx.onerror = () => res();
      });
    }
  }

  async clearAll() {
    await this.ready;
    for (const u of this.urls.values()) URL.revokeObjectURL(u);
    this.urls.clear();
    if (this.db) {
      await new Promise((res) => {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => res();
        tx.onerror = () => res();
      });
    }
  }

  resolveHeroArt(classId, fallback) {
    return this.urls.get(`hero:${classId}`) || (this.manifest[`hero:${classId}`] ? `./assets/custom/${this.manifest[`hero:${classId}`]}` : fallback);
  }

  resolveCardArt(cardId, fallback) {
    return this.urls.get(`card:${cardId}`) || (this.manifest[`card:${cardId}`] ? `./assets/custom/${this.manifest[`card:${cardId}`]}` : fallback);
  }

  resolveBoardBg() {
    return this.urls.get('board:bg') || (this.manifest['board:bg'] ? `./assets/custom/${this.manifest['board:bg']}` : null);
  }

  hasCustom(key) {
    return this.urls.has(key) || !!this.manifest[key];
  }
}

export const customArt = new CustomArtStore();
