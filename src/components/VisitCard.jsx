import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import GlassCard from './GlassCard';
import {colors} from '../theme/colors';
import {formatDate} from '../utils/format';

export default function VisitCard({visit}) {
  const synced = visit.syncStatus === 'synced';
  return (
    <GlassCard style={styles.wrap} contentStyle={styles.card}>
      <View style={styles.visitTop}>
        <View style={styles.visitIcon}>
          <View pointerEvents="none" style={styles.iconSheen} />
          <Text style={styles.visitIconText}>{visit.customer.slice(0, 1).toUpperCase()}</Text>
        </View>
        <View style={styles.visitMain}>
          <Text style={styles.customer}>{visit.customer}</Text>
          <Text style={styles.date}>{formatDate(visit.visitedAt)}</Text>
        </View>
        <View style={[styles.status, synced ? styles.syncedStatus : styles.pendingStatus]}>
          <Text style={[styles.statusText, synced ? styles.syncedText : styles.pendingText]}>
            {synced ? 'Synced' : 'Pending'}
          </Text>
        </View>
      </View>
      <View style={styles.visitDivider} />
      <Text style={styles.detailLabel}>LOCATION</Text>
      <Text style={styles.visitDetail}>{visit.location}</Text>
      {visit.contact ? (
        <>
          <Text style={styles.detailLabel}>CONTACT</Text>
          <Text style={styles.visitDetail}>{visit.contact}</Text>
        </>
      ) : null}
      {visit.notes ? (
        <>
          <Text style={styles.detailLabel}>NOTES</Text>
          <Text style={styles.notes}>{visit.notes}</Text>
        </>
      ) : null}
      {!synced && visit.lastError ? (
        <Text style={styles.errorText}>Will retry automatically: {visit.lastError}</Text>
      ) : null}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 12,
  },
  card: {
    padding: 16,
  },
  visitTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  visitIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  iconSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  visitIconText: {
    fontSize: 16,
    color: colors.primaryDeep,
    fontWeight: '800',
  },
  visitMain: {
    flex: 1,
    marginLeft: 11,
  },
  customer: {
    fontSize: 16,
    color: colors.ink,
    fontWeight: '700',
  },
  date: {
    fontSize: 11,
    color: colors.muted,
    marginTop: 3,
  },
  status: {
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 9,
  },
  syncedStatus: {
    backgroundColor: colors.paleGreen,
  },
  pendingStatus: {
    backgroundColor: colors.paleAmber,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  syncedText: {
    color: colors.green,
  },
  pendingText: {
    color: colors.amber,
  },
  visitDivider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 13,
  },
  detailLabel: {
    fontSize: 9,
    color: colors.faint,
    letterSpacing: 0.8,
    fontWeight: '800',
    marginTop: 7,
  },
  visitDetail: {
    fontSize: 13,
    color: colors.ink,
    marginTop: 3,
  },
  notes: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 19,
    marginTop: 3,
  },
  errorText: {
    color: colors.amber,
    fontSize: 11,
    marginTop: 9,
  },
});
