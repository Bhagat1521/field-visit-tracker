import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';

export default function ConnectionPill({online}) {
  return (
    <View style={styles.pill}>
      <View style={styles.sheen} />
      <View style={[styles.dot, {backgroundColor: online ? colors.green : colors.amber}]} />
      <Text style={styles.label}>{online ? 'Online' : 'Offline'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    overflow: 'hidden',
    backgroundColor: colors.glassStrong,
    borderColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '700',
  },
});
