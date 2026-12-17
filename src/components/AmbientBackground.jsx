import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors} from '../theme/colors';

export default function AmbientBackground({children}) {
  return (
    <View style={styles.root}>
      <View style={styles.blobTop} />
      <View style={styles.blobRight} />
      <View style={styles.blobBottom} />
      <View style={styles.reflectionBand} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
    overflow: 'hidden',
  },
  blobTop: {
    position: 'absolute',
    top: -90,
    left: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: colors.blobSoft,
  },
  blobRight: {
    position: 'absolute',
    top: 120,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.blob,
  },
  blobBottom: {
    position: 'absolute',
    bottom: -70,
    left: 40,
    width: 280,
    height: 220,
    borderRadius: 140,
    backgroundColor: colors.blobDeep,
  },
  reflectionBand: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
});
