const prizeWinChance = 0.4;
const initialPrizeStock = Object.freeze({
  keychain: 50,
  backpack: 40,
  bag: 40,
  umbrella: 20,
  lime: 50,
});
const initialGameCounts = Object.freeze({total: 0, wins: 0});

function choosePrize(stock, winDraw = Math.random(), stockDraw = Math.random()) {
  if (winDraw >= prizeWinChance) return null;

  const entries = Object.entries(stock);
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  let ticket = Math.floor(stockDraw * total);
  for (const [prizeId, count] of entries) {
    if (ticket < count) return prizeId;
    ticket -= count;
  }
  return null;
}

function openPrizeStock() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('cockta-prize-stock', 2);
    request.onupgradeneeded = event => {
      const db = request.result;
      if (event.oldVersion < 1) db.createObjectStore('inventory');
      db.createObjectStore('spins', {keyPath: 'number'});
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  });
}

async function reserveSpinPrize() {
  const playedAt = Date.now();
  const db = await openPrizeStock();
  try {
    return await new Promise((resolve, reject) => {
      // Record the game and decrement its prize in the same transaction.
      const transaction = db.transaction(['inventory', 'spins'], 'readwrite');
      const inventory = transaction.objectStore('inventory');
      const stockRequest = inventory.get('remaining');
      const countsRequest = inventory.get('game-counts');
      let prizeId = null;

      countsRequest.onsuccess = () => {
        const remaining = stockRequest.result ?? { ...initialPrizeStock };
        const counts = countsRequest.result ?? initialGameCounts;
        prizeId = choosePrize(remaining);
        const number = counts.total + 1;
        inventory.put({
          total: number,
          wins: counts.wins + Number(prizeId !== null),
        }, 'game-counts');
        transaction.objectStore('spins').add({number, playedAt, prizeId});
        if (prizeId !== null) {
          remaining[prizeId] -= 1;
          inventory.put(remaining, 'remaining');
        }
      };
      transaction.oncomplete = () => resolve(prizeId);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}
