import {NitroSQLite} from 'react-native-nitro-sqlite';

const database = NitroSQLite.open({
  name: 'field-visits.db',
  location: 'default',
});

const databaseReady = database
  .executeAsync(`
    CREATE TABLE IF NOT EXISTS visits (
      id TEXT PRIMARY KEY NOT NULL,
      customer TEXT NOT NULL,
      location TEXT NOT NULL,
      contact TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      visited_at TEXT NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      last_error TEXT
    )
  `)
  .then(async () => {
    await database.executeAsync(
      'CREATE INDEX IF NOT EXISTS visits_sync_status_idx ON visits(sync_status)',
    );
    await database.executeAsync(`
    CREATE TABLE IF NOT EXISTS fake_api_receipts (
      visit_id TEXT PRIMARY KEY NOT NULL,
      accepted_at TEXT NOT NULL
    )
  `);
  });

export async function saveVisit(visit) {
  await databaseReady;
  await database.executeAsync(
    `INSERT INTO visits (id, customer, location, contact, notes, visited_at, sync_status)
     VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
    [visit.id, visit.customer, visit.location, visit.contact, visit.notes, visit.visitedAt],
  );
}

function mapVisit(row) {
  return {
    id: String(row.id),
    customer: String(row.customer),
    location: String(row.location),
    contact: String(row.contact ?? ''),
    notes: String(row.notes ?? ''),
    visitedAt: String(row.visited_at),
    syncStatus: String(row.sync_status),
    lastError: row.last_error == null ? null : String(row.last_error),
  };
}

export async function getVisits() {
  await databaseReady;
  const result = await database.executeAsync(
    'SELECT * FROM visits ORDER BY visited_at DESC, rowid DESC',
  );
  const rows = result.rows;
  return Array.from({length: rows?.length ?? 0}, (_, index) =>
    mapVisit(rows?.item(index) ?? {}),
  );
}

export async function getPendingVisits() {
  await databaseReady;
  const result = await database.executeAsync(
    "SELECT * FROM visits WHERE sync_status = 'pending' ORDER BY visited_at ASC",
  );
  const rows = result.rows;
  return Array.from({length: rows?.length ?? 0}, (_, index) =>
    mapVisit(rows?.item(index) ?? {}),
  );
}

export async function markVisitSynced(id) {
  await databaseReady;
  await database.executeAsync(
    "UPDATE visits SET sync_status = 'synced', last_error = NULL WHERE id = ?",
    [id],
  );
}

export async function recordSyncError(id, error) {
  await databaseReady;
  await database.executeAsync('UPDATE visits SET last_error = ? WHERE id = ?', [error, id]);
}

export async function recordFakeApiReceipt(id) {
  await databaseReady;
  await database.executeAsync(
    'INSERT OR IGNORE INTO fake_api_receipts (visit_id, accepted_at) VALUES (?, ?)',
    [id, new Date().toISOString()],
  );
}
