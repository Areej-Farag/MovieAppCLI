import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTapNavigation from './src/navigation/BottomTapNavigation';
import DetailsScreen from './src/screens/DetailesScreen';
import BookingSeatScreen from './src/screens/SeatBookingScreen';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const Stack = createNativeStackNavigator();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeAreaContainer} edges={['bottom', 'left', 'right']}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="BottomTapNavigation"
              component={BottomTapNavigation}
              options={{ animation: 'flip' }}
            />
            <Stack.Screen
              name="Details"
              component={DetailsScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="BookingSeat"
              component={BookingSeatScreen}
              options={{ animation: 'slide_from_right' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
  },
});
