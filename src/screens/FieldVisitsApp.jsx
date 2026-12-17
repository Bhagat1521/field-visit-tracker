import React from 'react';
import {KeyboardAvoidingView, Platform, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import AmbientBackground from '../components/AmbientBackground';
import ConnectionPill from '../components/ConnectionPill';
import TabBar from '../components/TabBar';
import {useFieldVisits} from '../hooks/useFieldVisits';
import {colors} from '../theme/colors';
import NewVisitScreen from './NewVisitScreen';
import VisitsScreen from './VisitsScreen';

export default function FieldVisitsApp() {
  const insets = useSafeAreaInsets();
  const visitsState = useFieldVisits();

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <AmbientBackground>
        <View
          style={[
            styles.page,
            {
              paddingTop: Math.max(insets.top, 12),
              paddingBottom: Math.max(insets.bottom, 12),
            },
          ]}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.eyebrow}>FIELD OPERATIONS</Text>
              <Text style={styles.title}>Visit tracker</Text>
            </View>
            <ConnectionPill online={visitsState.online} />
          </View>

          <TabBar
            screen={visitsState.screen}
            pendingCount={visitsState.pendingCount}
            onChange={visitsState.setScreen}
          />

          {visitsState.screen === 'new' ? (
            <NewVisitScreen
              customer={visitsState.customer}
              setCustomer={visitsState.setCustomer}
              location={visitsState.location}
              setLocation={visitsState.setLocation}
              contact={visitsState.contact}
              setContact={visitsState.setContact}
              notes={visitsState.notes}
              setNotes={visitsState.setNotes}
              saving={visitsState.saving}
              submitVisit={visitsState.submitVisit}
            />
          ) : (
            <VisitsScreen
              visits={visitsState.visits}
              pendingCount={visitsState.pendingCount}
              syncedCount={visitsState.syncedCount}
              refreshing={visitsState.refreshing}
              syncing={visitsState.syncing}
              onRefresh={visitsState.onRefresh}
              handleSync={visitsState.handleSync}
              onCreate={() => visitsState.setScreen('new')}
            />
          )}
        </View>
      </AmbientBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  page: {
    flex: 1,
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  eyebrow: {
    color: colors.primaryDeep,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 3,
  },
});
