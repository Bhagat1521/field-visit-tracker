import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';

function Tab({label, active, onPress}) {
  return (
    <Pressable onPress={onPress} style={[styles.tab, active && styles.activeTab]}>
      {active ? <View pointerEvents="none" style={styles.activeSheen} /> : null}
      <Text style={[styles.tabText, active && styles.activeTabText]}>{label}</Text>
    </Pressable>
  );
}

export default function TabBar({screen, pendingCount, onChange}) {
  return (
    <View style={styles.tabs}>
      <View pointerEvents="none" style={styles.trackSheen} />
      <Tab label="New visit" active={screen === 'new'} onPress={() => onChange('new')} />
      <Tab
        label={`Visits${pendingCount ? `  ·  ${pendingCount} pending` : ''}`}
        active={screen === 'visits'}
        onPress={() => onChange('visits')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    overflow: 'hidden',
    padding: 5,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.48)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.78)',
    marginTop: 14,
    marginBottom: 18,
  },
  trackSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 14,
    overflow: 'hidden',
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  activeSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  tabText: {
    fontWeight: '700',
    color: colors.muted,
    fontSize: 13,
  },
  activeTabText: {
    color: colors.white,
  },
});
