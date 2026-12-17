import NetInfo from '@react-native-community/netinfo';
import {
  getPendingVisits,
  markVisitSynced,
  recordFakeApiReceipt,
  recordSyncError,
} from '../storage/database';

// Local fake endpoint. The stable visit ID acts as an idempotency key, so retries
// can safely submit the same visit without creating a second server record.
async function fakeApiSync(visit) {
  await new Promise(resolve => setTimeout(resolve, 300));
  await recordFakeApiReceipt(visit.id);
  return {ok: true, id: visit.id};
}

let syncInFlight = null;
let retryTimer = null;
let retryAttempt = 0;

export function syncPendingVisits() {
  if (syncInFlight) {
    return syncInFlight;
  }
  syncInFlight = runSync()
    .catch(() => {
      // Preserve pending rows if a local read/write fails and retry safely.
      scheduleRetry();
    })
    .finally(() => {
      syncInFlight = null;
    });
  return syncInFlight;
}

async function runSync() {
  const connection = await NetInfo.fetch();
  if (!connection.isConnected || connection.isInternetReachable === false) {
    return;
  }
  const pending = await getPendingVisits();
  let failed = false;
  for (const visit of pending) {
    try {
      await fakeApiSync(visit);
      await markVisitSynced(visit.id);
    } catch (error) {
      failed = true;
      await recordSyncError(visit.id, error instanceof Error ? error.message : 'Sync failed');
    }
  }
  if (failed) {
    scheduleRetry();
  } else {
    retryAttempt = 0;
  }
}

function scheduleRetry() {
  if (retryTimer) {
    clearTimeout(retryTimer);
  }
  const delay = Math.min(1000 * 2 ** retryAttempt, 30000);
  retryAttempt += 1;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    syncPendingVisits().catch(() => undefined);
  }, delay);
}

export function startSyncMonitoring(onSync) {
  const unsubscribe = NetInfo.addEventListener(state => {
    if (state.isConnected && state.isInternetReachable !== false) {
      syncPendingVisits()
        .catch(() => undefined)
        .finally(() => onSync?.());
    }
  });
  return unsubscribe;
}
