'use strict';

// Each take has one header (piece 0) followed by numbered audio checkpoints.
// Removing the header also prevents late recorder events from reviving a deleted take.
const speakingRecordings = (() => {
  let opening;
  async function database() {
    if (!opening) opening = new Promise((resolve, reject) => {
      const request = indexedDB.open('ielts-speaking-recordings', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('takes', {keyPath:['scope','id','piece']});
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); opening = null; };
        resolve(db);
      };
    }).catch(error => { opening = null; throw error; });
    return opening;
  }

  async function access(mode, operation) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('takes',mode);
      const request = operation(tx.objectStore('takes'));
      tx.oncomplete = () => resolve(request?.result);
      tx.onabort = () => reject(tx.error || new Error('Recording storage interrupted'));
    });
  }

  function range(prefix) {
    return IDBKeyRange.bound(prefix,[...prefix,[]]);
  }

  function update(take, write) {
    return access('readwrite', store => {
      const header = store.get([take.scope,take.id,0]);
      header.onsuccess = () => { if (header.result) write(store); };
      return header;
    }).then(Boolean);
  }

  return {
    start(take) { return access('readwrite', store => store.add({...take,piece:0})); },
    checkpoint(take, piece, blob, seconds) {
      return update(take, store => store.put({scope:take.scope,id:take.id,piece,blob,seconds}));
    },
    finish(take, blob, seconds) {
      return update(take, store => {
        store.delete(range([take.scope,take.id]));
        store.put({...take,piece:0,blob,seconds});
      });
    },
    clear(scopes) {
      return access('readwrite', store => { for (const scope of scopes) store.delete(range([scope])); });
    },
    remove(scope, id) {
      return access('readwrite', store => store.delete(range([scope,id])));
    },
    async load(scope) {
      const rows = await access('readonly', store => store.getAll(range([scope])));
      const takes = new Map();
      for (const row of rows) {
        if (row.piece === 0) takes.set(row.id,{...row,chunks:[]});
        else {
          const take = takes.get(row.id);
          if (take) { take.chunks.push(row.blob); take.seconds = row.seconds; }
        }
      }
      return [...takes.values()].filter(take => take.blob || take.chunks.length).map(take => ({
        ...take, partial:!take.blob, blob:take.blob || new Blob(take.chunks,{type:take.chunks[0]?.type || take.mime})
      })).sort((a,b) => a.created - b.created);
    }
  };
})();
