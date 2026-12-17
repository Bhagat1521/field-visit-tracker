import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import FormField from '../components/FormField';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import {colors} from '../theme/colors';

export default function NewVisitScreen({
  customer,
  setCustomer,
  location,
  setLocation,
  contact,
  setContact,
  notes,
  setNotes,
  saving,
  submitVisit,
}) {
  return (
    <ScrollView contentContainerStyle={styles.formScroll} keyboardShouldPersistTaps="handled">
      <View style={styles.intro}>
        <Text style={styles.heading}>Log a field visit</Text>
        <Text style={styles.subheading}>
          Capture the details now. Your notes save locally and sync when connected.
        </Text>
      </View>
      <GlassCard>
        <FormField
          label="Customer / organization *"
          value={customer}
          onChangeText={setCustomer}
          placeholder="e.g. Northstar Supplies"
        />
        <FormField
          label="Visit location *"
          value={location}
          onChangeText={setLocation}
          placeholder="Address, branch or site"
        />
        <FormField
          label="Contact person"
          value={contact}
          onChangeText={setContact}
          placeholder="Name or phone number"
        />
        <FormField
          label="Visit notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Topics discussed, follow-up items…"
          multiline
        />
        <Text style={styles.requiredNote}>* Required fields</Text>
      </GlassCard>
      <PrimaryButton label="Save visit" onPress={submitVisit} loading={saving} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  formScroll: {
    paddingBottom: 28,
  },
  intro: {
    marginBottom: 16,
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
  requiredNote: {
    fontSize: 11,
    color: colors.faint,
    marginTop: -1,
  },
});
