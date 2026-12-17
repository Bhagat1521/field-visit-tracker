import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import FieldVisitsApp from './src/screens/FieldVisitsApp';
import {colors} from './src/theme/colors';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <FieldVisitsApp />
    </SafeAreaProvider>
  );
}
