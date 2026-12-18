import React from 'react';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';

// Point d'entrée de l'application.
// La navigation (RootNavigator) et le contexte (AuthContext) seront ajoutés par Charaf.
export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <LoginScreen />
    </>
  );
}
