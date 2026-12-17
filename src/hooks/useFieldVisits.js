import {useCallback, useEffect, useMemo, useState} from 'react';
import {Alert} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {getVisits, saveVisit} from '../storage/database';
import {startSyncMonitoring, syncPendingVisits} from '../services/syncService';
import {makeId} from '../utils/format';

export function useFieldVisits() {
  const [screen, setScreen] = useState('new');
  const [visits, setVisits] = useState([]);
  const [customer, setCustomer] = useState('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [online, setOnline] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const refreshVisits = useCallback(async () => {
    try {
      setVisits(await getVisits());
    } catch {
      Alert.alert(
        'Could not load visits',
        'Your saved visits remain on this device. Please try again.',
      );
    }
  }, []);

  useEffect(() => {
    refreshVisits().catch(() => undefined);
    const unsubscribe = NetInfo.addEventListener(state => setOnline(Boolean(state.isConnected)));
    const stopSync = startSyncMonitoring(() => {
      refreshVisits().catch(() => undefined);
    });
    return () => {
      unsubscribe();
      stopSync();
    };
  }, [refreshVisits]);

  const pendingCount = useMemo(
    () => visits.filter(item => item.syncStatus === 'pending').length,
    [visits],
  );
  const syncedCount = useMemo(
    () => visits.filter(item => item.syncStatus === 'synced').length,
    [visits],
  );

  const submitVisit = async () => {
    if (!customer.trim() || !location.trim()) {
      Alert.alert('Add visit details', 'Customer and location are required.');
      return;
    }
    setSaving(true);
    try {
      await saveVisit({
        id: makeId(),
        customer: customer.trim(),
        location: location.trim(),
        contact: contact.trim(),
        notes: notes.trim(),
        visitedAt: new Date().toISOString(),
      });
      setCustomer('');
      setLocation('');
      setContact('');
      setNotes('');
      await refreshVisits();
      if (online) {
        syncPendingVisits()
          .catch(() => undefined)
          .finally(() => refreshVisits());
      }
      Alert.alert(
        'Visit saved',
        online
          ? 'Your visit is saved and syncing.'
          : 'Saved on this device. It will sync when you are back online.',
      );
      setScreen('visits');
    } catch {
      Alert.alert('Could not save visit', 'The visit was not saved. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncPendingVisits();
      await refreshVisits();
    } catch {
      Alert.alert('Sync paused', 'Your visits are safe on this device. We will retry automatically.');
    } finally {
      setSyncing(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshVisits();
    setRefreshing(false);
  };

  return {
    screen,
    setScreen,
    visits,
    customer,
    setCustomer,
    location,
    setLocation,
    contact,
    setContact,
    notes,
    setNotes,
    saving,
    refreshing,
    online,
    syncing,
    pendingCount,
    syncedCount,
    submitVisit,
    handleSync,
    onRefresh,
  };
}
