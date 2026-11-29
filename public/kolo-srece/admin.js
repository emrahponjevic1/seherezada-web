const prizeLabels = {
  keychain: 'Obesek za ključe',
  backpack: 'Zložljiv nahrbtnik',
  bag: 'Mrežasta torba',
  umbrella: 'Dežnik',
  lime: 'Cockta Lime',
};

const login = document.querySelector('#login');
const loginTitle = document.querySelector('#login-title');
const loginIntro = document.querySelector('#login-intro');
const loginStatus = document.querySelector('#login-status');
const form = document.querySelector('#pin-form');
const pin = document.querySelector('#pin');
const confirmation = document.querySelector('#confirm-pin');
const confirmationField = document.querySelector('#pin-confirmation');
const loginButton = document.querySelector('#login-button');
const stockPanel = document.querySelector('#stock-panel');
const stockStatus = document.querySelector('#stock-status');
const stockRows = document.querySelector('#stock-rows');
const refreshButton = document.querySelector('#refresh-stock');
const resetButton = document.querySelector('#request-reset');
const resetDialog = document.querySelector('#reset-dialog');
const resetForm = document.querySelector('#reset-form');
const historyRows = document.querySelector('#history-rows');
const historyNewer = document.querySelector('#history-newer');
const historyOlder = document.querySelector('#history-older');
const historyStatus = document.querySelector('#history-status');
const historyResetButton = document.querySelector('#request-history-reset');
const historyResetDialog = document.querySelector('#history-reset-dialog');
const pdfButton = document.querySelector('#export-pdf');
const xlsxButton = document.querySelector('#export-xlsx');

const historyPageSize = 25;
const historyTimeFormat = new Intl.DateTimeFormat('sl-SI', {
  dateStyle: 'medium',
  timeStyle: 'medium',
  timeZone: 'Europe/Ljubljana',
});
const historyBoundaries = [];
let oldestShown;

let credential;
let unlocked = false;

async function readDashboard({allSpins = false} = {}) {
  const db = await openPrizeStock();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(['inventory', 'spins'], 'readonly');
      const store = transaction.objectStore('inventory');
      const stock = store.get('remaining');
      const counts = store.get('game-counts');
      const boundary = historyBoundaries[historyBoundaries.length - 1];
      const range = boundary === undefined ? null : IDBKeyRange.upperBound(boundary, true);
      const log = transaction.objectStore('spins');
      const request = allSpins ? log.getAll() : log.openCursor(range, 'prev');
      const spins = [];
      if (!allSpins) {
        request.onsuccess = () => {
          const cursor = request.result;
          if (!cursor) return;
          spins.push(cursor.value);
          if (spins.length <= historyPageSize) cursor.continue();
        };
      }
      transaction.oncomplete = () => resolve({
        remaining: stock.result ?? initialPrizeStock,
        games: counts.result ?? initialGameCounts,
        spins: allSpins ? request.result : spins,
      });
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

async function inventoryRequest(mode, getRequest) {
  const db = await openPrizeStock();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('inventory', mode);
      const request = getRequest(transaction.objectStore('inventory'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

async function pinDigest(value, salt) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(value), 'PBKDF2', false, ['deriveBits'],
  );
  const digest = await crypto.subtle.deriveBits(
    {name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000},
    key, 256,
  );
  return new Uint8Array(digest).join('.');
}

function showLogin() {
  unlocked = false;
  stockPanel.hidden = true;
  login.hidden = false;
  form.reset();
  historyBoundaries.length = 0;
  const setup = !credential;
  confirmationField.hidden = !setup;
  confirmation.disabled = !setup;
  pin.autocomplete = setup ? 'new-password' : 'current-password';
  loginTitle.textContent = setup ? 'Nastavi skrbniški PIN' : 'Prijava za skrbnika';
  loginIntro.textContent = setup
    ? 'Na tej napravi izberi PIN s 6 do 12 številkami.'
    : 'Vnesi PIN za pregled in ponastavitev zaloge.';
  loginButton.textContent = setup ? 'Shrani PIN in se prijavi' : 'Prijava';
  form.hidden = false;
  pin.focus();
}

function renderHistory(spins) {
  const entries = spins.slice(0, historyPageSize);
  oldestShown = entries[entries.length - 1]?.number;
  document.querySelector('#history-empty').hidden = entries.length > 0;
  document.querySelector('#history-table').hidden = entries.length === 0;
  document.querySelector('#history-actions').hidden =
    historyBoundaries.length === 0 && spins.length <= historyPageSize;
  historyNewer.disabled = historyBoundaries.length === 0;
  historyOlder.disabled = spins.length <= historyPageSize;

  historyRows.replaceChildren(...entries.map(spin => {
    const row = document.createElement('tr');
    const number = document.createElement('th');
    number.scope = 'row';
    number.textContent = spin.number;
    row.append(number);
    const time = document.createElement('time');
    time.dateTime = new Date(spin.playedAt).toISOString();
    time.textContent = historyTimeFormat.format(spin.playedAt);
    row.insertCell().append(time);
    row.insertCell().textContent = prizeLabels[spin.prizeId] ?? 'Več sreče prihodnjič';
    return row;
  }));
}

async function refreshStock() {
  if (!unlocked || refreshButton.disabled) return;
  refreshButton.disabled = true;
  resetButton.disabled = true;
  try {
    const {remaining, games, spins} = await readDashboard();
    if (!unlocked) return;
    document.querySelector('#games-total').textContent = games.total;
    document.querySelector('#games-won').textContent = games.wins;
    document.querySelector('#games-missed').textContent = games.total - games.wins;
    let initialTotal = 0;
    let remainingTotal = 0;
    const rows = Object.entries(initialPrizeStock).map(([id, initial]) => {
      initialTotal += initial;
      remainingTotal += remaining[id];
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = prizeLabels[id];
      row.append(heading);
      row.insertCell().textContent = initial;
      row.insertCell().textContent = remaining[id];
      return row;
    });
    stockRows.replaceChildren(...rows);
    document.querySelector('#initial-total').textContent = initialTotal;
    document.querySelector('#remaining-total').textContent = remainingTotal;
    renderHistory(spins);
    resetButton.disabled = false;
  } catch {
    stockStatus.textContent = 'Zaloge ni bilo mogoče prebrati. Poskusi znova.';
  } finally {
    refreshButton.disabled = false;
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  loginStatus.textContent = '';
  loginButton.disabled = true;
  try {
    if (!credential) {
      if (pin.value !== confirmation.value) {
        loginStatus.textContent = 'Vnesena PIN-a se ne ujemata.';
        return;
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const newCredential = {salt, digest: await pinDigest(pin.value, salt)};
      try {
        await inventoryRequest('readwrite', store => store.add(newCredential, 'admin-pin'));
        credential = newCredential;
      } catch (error) {
        if (error?.name !== 'ConstraintError') throw error;
        credential = await inventoryRequest('readonly', store => store.get('admin-pin'));
        showLogin();
        return;
      }
    } else if (await pinDigest(pin.value, credential.salt) !== credential.digest) {
      loginStatus.textContent = 'Napačen PIN.';
      pin.select();
      return;
    }

    unlocked = true;
    form.reset();
    login.hidden = true;
    stockPanel.hidden = false;
    stockStatus.textContent = '';
    historyStatus.textContent = '';
    document.querySelector('#stock-title').focus();
    await refreshStock();
  } catch {
    loginStatus.textContent = 'Prijava trenutno ni mogoča. Poskusi znova.';
  } finally {
    loginButton.disabled = false;
  }
});

document.querySelector('#logout').addEventListener('click', showLogin);
refreshButton.addEventListener('click', () => {
  stockStatus.textContent = '';
  refreshStock();
});
historyNewer.addEventListener('click', () => {
  if (refreshButton.disabled) return;
  historyBoundaries.pop();
  refreshStock();
});
historyOlder.addEventListener('click', () => {
  if (refreshButton.disabled || oldestShown === undefined) return;
  historyBoundaries.push(oldestShown);
  refreshStock();
});
window.addEventListener('focus', refreshStock);
window.setInterval(() => {
  if (!document.hidden) refreshStock();
}, 3000);
resetButton.addEventListener('click', () => {
  if (unlocked) resetDialog.showModal();
});
resetForm.addEventListener('submit', async event => {
  if (event.submitter?.value !== 'reset') return;
  event.preventDefault();
  if (!unlocked || resetButton.disabled) return;
  resetButton.disabled = true;
  refreshButton.disabled = true;
  resetDialog.close();
  try {
    await inventoryRequest('readwrite', store => store.put({...initialPrizeStock}, 'remaining'));
    stockStatus.textContent = 'Zaloga je ponastavljena na 200 nagrad.';
  } catch {
    stockStatus.textContent = 'Ponastavitev ni uspela. Poskusi znova.';
  } finally {
    refreshButton.disabled = false;
    await refreshStock();
  }
});

historyResetButton.addEventListener('click', () => {
  if (unlocked && !refreshButton.disabled) historyResetDialog.showModal();
});
document.querySelector('#history-reset-form').addEventListener('submit', async event => {
  if (event.submitter?.value !== 'reset') return;
  event.preventDefault();
  if (!unlocked || refreshButton.disabled) return;
  refreshButton.disabled = true;
  resetButton.disabled = true;
  historyResetButton.disabled = true;
  historyResetDialog.close();
  let db;
  try {
    db = await openPrizeStock();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(['inventory', 'spins'], 'readwrite');
      transaction.objectStore('inventory').put(initialGameCounts, 'game-counts');
      transaction.objectStore('spins').clear();
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(transaction.error);
    });
    historyBoundaries.length = 0;
    historyStatus.textContent = 'Zgodovina je ponastavljena. Naslednje vrtenje bo igra 1.';
  } catch {
    historyStatus.textContent = 'Ponastavitev zgodovine ni uspela. Poskusi znova.';
  } finally {
    db?.close();
    historyResetButton.disabled = false;
    refreshButton.disabled = false;
    await refreshStock();
  }
});

async function exportReport(format) {
  if (!unlocked || pdfButton.disabled) return;
  pdfButton.disabled = true;
  xlsxButton.disabled = true;
  historyStatus.textContent = 'Priprava poročila …';
  try {
    const {remaining, games, spins} = await readDashboard({allSpins: true});
    const {downloadReport} = await import('./reports.js');
    if (!unlocked) return;
    await downloadReport(format, {
      createdAt: Date.now(),
      games,
      stock: Object.entries(initialPrizeStock).map(([id, initial]) =>
        [prizeLabels[id], initial, remaining[id]]),
      spins: spins.map(spin => ({
        number: spin.number,
        playedAt: spin.playedAt,
        result: prizeLabels[spin.prizeId] ?? 'Več sreče prihodnjič',
      })),
    }, historyTimeFormat);
    historyStatus.textContent = 'Poročilo je pripravljeno za prenos.';
  } catch (error) {
    console.error('Report export failed', error);
    historyStatus.textContent = 'Izvoz ni uspel. Poskusi znova.';
  } finally {
    pdfButton.disabled = false;
    xlsxButton.disabled = false;
  }
}
pdfButton.addEventListener('click', () => exportReport('pdf'));
xlsxButton.addEventListener('click', () => exportReport('xlsx'));

try {
  credential = await inventoryRequest('readonly', store => store.get('admin-pin'));
  showLogin();
} catch {
  loginIntro.textContent = 'Podatkov ni bilo mogoče odpreti. Osveži stran.';
}
