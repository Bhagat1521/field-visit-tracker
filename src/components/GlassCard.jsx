import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors} from '../theme/colors';

export default function GlassCard({children, style, contentStyle}) {
  return (
    <View style={[styles.shadow, style]}>
      <View style={[styles.card, contentStyle]}>
        <View pointerEvents="none" style={styles.sheen} />
        <View pointerEvents="none" style={styles.edge} />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: 24,
    shadowColor: '#1B3A2F',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 10},
    elevation: 6,
  },
  card: {
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.82)',
    padding: 18,
  },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 54,
    backgroundColor: colors.sheen,
  },
  edge: {
    position: 'absolute',
    top: 10,
    left: 18,
    right: 18,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
});
