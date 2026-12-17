import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: {
    fetch: jest.fn(async () => ({isConnected: true, isInternetReachable: true})),
    addEventListener: jest.fn(() => jest.fn()),
  },
}));

jest.mock('../src/storage/database', () => ({
  getVisits: jest.fn(async () => []),
  saveVisit: jest.fn(async () => undefined),
}));

jest.mock('../src/services/syncService', () => ({
  startSyncMonitoring: jest.fn(() => jest.fn()),
  syncPendingVisits: jest.fn(async () => undefined),
}));

jest.mock('react-native-safe-area-context', () => {
  const ReactModule = require('react');
  const {View} = require('react-native');
  return {
    SafeAreaProvider: ({children}) => ReactModule.createElement(View, null, children),
    useSafeAreaInsets: () => ({top: 0, bottom: 0, left: 0, right: 0}),
  };
});

test('shows the visit form and both app screens', async () => {
  let renderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const tree = renderer.toJSON();
  const text = JSON.stringify(tree);
  expect(text).toContain('Visit tracker');
  expect(text).toContain('Log a field visit');
  expect(text).toContain('Customer / organization');
  expect(text).toContain('Visits');
}, 15000);
