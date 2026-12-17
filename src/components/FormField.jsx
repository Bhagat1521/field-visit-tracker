import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {colors} from '../theme/colors';

export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrap, multiline && styles.multilineWrap]}>
        <View pointerEvents="none" style={styles.inputSheen} />
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.faint}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          autoCapitalize={multiline ? 'sentences' : 'words'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    color: colors.ink,
    fontWeight: '700',
    marginBottom: 7,
  },
  inputWrap: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(47, 138, 104, 0.18)',
    borderRadius: 14,
    backgroundColor: colors.mintSoft,
  },
  multilineWrap: {
    minHeight: 112,
  },
  inputSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  input: {
    paddingHorizontal: 13,
    height: 48,
    fontSize: 14,
    color: colors.ink,
  },
  multilineInput: {
    height: 112,
    paddingTop: 12,
  },
});
