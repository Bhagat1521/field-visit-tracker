import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import GlassCard from './GlassCard';
import {colors} from '../theme/colors';

export default function EmptyState({onCreate}) {
  return (
    <GlassCard style={styles.card} contentStyle={styles.content}>
      <View style={styles.icon}>
        <View pointerEvents="none" style={styles.iconSheen} />
        <Text style={styles.iconText}>＋</Text>
      </View>
      <Text style={styles.title}>No visits yet</Text>
      <Text style={styles.text}>
        Your saved visits will appear here, ready to sync when you are online.
      </Text>
      <Pressable onPress={onCreate}>
        <Text style={styles.link}>Log your first visit</Text>
      </Pressable>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 10,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 18,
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
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  iconText: {
    fontSize: 28,
    color: colors.primaryDeep,
    fontWeight: '400',
  },
  title: {
    fontSize: 17,
    color: colors.ink,
    fontWeight: '700',
    marginTop: 14,
  },
  text: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 6,
  },
  link: {
    color: colors.primaryDeep,
    fontWeight: '800',
    fontSize: 13,
    marginTop: 17,
  },
});
