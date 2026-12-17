import NetInfo from '@react-native-community/netinfo';
import {getPendingVisits, markVisitSynced, recordFakeApiReceipt} from '../src/storage/database';
import {syncPendingVisits} from '../src/services/syncService';

jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: {
    fetch: jest.fn(),
    addEventListener: jest.fn(),
  },
}));

jest.mock('../src/storage/database', () => ({
  getPendingVisits: jest.fn(),
  markVisitSynced: jest.fn(),
  recordFakeApiReceipt: jest.fn(),
  recordSyncError: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test('does not dequeue visits while offline', async () => {
  NetInfo.fetch.mockResolvedValue({isConnected: false});

  await syncPendingVisits();

  expect(getPendingVisits).not.toHaveBeenCalled();
  expect(markVisitSynced).not.toHaveBeenCalled();
});

test('records an idempotent receipt before marking a visit synced', async () => {
  NetInfo.fetch.mockResolvedValue({isConnected: true, isInternetReachable: true});
  getPendingVisits.mockResolvedValue([
    {
      id: 'visit-1',
      customer: 'Northstar',
      location: 'Main office',
      contact: '',
      notes: '',
      visitedAt: '2026-12-17T08:00:00.000Z',
      syncStatus: 'pending',
    },
  ]);

  await syncPendingVisits();

  expect(recordFakeApiReceipt).toHaveBeenCalledWith('visit-1');
  expect(markVisitSynced).toHaveBeenCalledWith('visit-1');
  expect(recordFakeApiReceipt.mock.invocationCallOrder[0]).toBeLessThan(
    markVisitSynced.mock.invocationCallOrder[0],
  );
});
