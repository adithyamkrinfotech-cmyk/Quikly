
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootLayout from './app/_layout';

function App() {
  return (
    <SafeAreaProvider>
      <RootLayout />
    </SafeAreaProvider>
  );
}

export default App;
