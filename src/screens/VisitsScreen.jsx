import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import EmptyState from '../components/EmptyState';
import VisitCard from '../components/VisitCard';
import {colors} from '../theme/colors';

export default function VisitsScreen({
  visits,
  pendingCount,
  syncedCount,
  refreshing,
  syncing,
  onRefresh,
  handleSync,
  onCreate,
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.listScroll}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }>
      <View style={styles.listHeadingRow}>
        <View style={styles.headingBlock}>
          <Text style={styles.heading}>Your visits</Text>
          <Text style={styles.subheading}>
            {visits.length} {visits.length === 1 ? 'visit' : 'visits'} saved on this device
          </Text>
        </View>
        {pendingCount > 0 && (
          <Pressable
            style={({pressed}) => [styles.syncButton, pressed && styles.pressed]}
            onPress={handleSync}
            disabled={syncing}>
            <ViewPointerSheen />
            {syncing ? (
              <ActivityIndicator size="small" color={colors.primaryDeep} />
            ) : (
              <Text style={styles.syncButtonText}>Sync now</Text>
            )}
          </Pressable>
        )}
      </View>

      <View style={styles.statsRow}>
        <StatChip label="Saved" value={visits.length} />
        <StatChip label="Pending" value={pendingCount} />
        <StatChip label="Synced" value={syncedCount} />
      </View>

      {visits.length === 0 ? (
        <EmptyState onCreate={onCreate} />
      ) : (
        visits.map(visit => <VisitCard key={visit.id} visit={visit} />)
      )}
    </ScrollView>
  );
}

function StatChip({label, value}) {
  return (
    <View style={styles.statChip}>
      <View pointerEvents="none" style={styles.statSheen} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ViewPointerSheen() {
  return <View pointerEvents="none" style={styles.syncSheen} />;
}

const styles = StyleSheet.create({
  listScroll: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  listHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  headingBlock: {
    flex: 1,
    paddingRight: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
  },
  subheading: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
    marginTop: 5,
  },
  syncButton: {
    overflow: 'hidden',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.86)',
    borderRadius: 14,
    backgroundColor: colors.glassStrong,
    minWidth: 88,
    alignItems: 'center',
  },
  syncSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  syncButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.primaryDeep,
  },
  pressed: {
    opacity: 0.78,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  statChip: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  statSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
    color: colors.muted,
  },
});
