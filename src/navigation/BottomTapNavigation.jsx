import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import TicketsScreen from '../screens/TicketsScreen';
import UserScreen from '../screens/UserScreen';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';
import CustomIcon from '../components/CustomIcon';

const Tab = createBottomTabNavigator();

const BottomTapNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: COLORS.Black,
          height: SPACING.space_10 * 8,
          borderTopWidth: 0,
          paddingTop: SPACING.space_15,
        },
        tabBarActiveTintColor: COLORS.White,
        tabBarInactiveTintColor: COLORS.lightGray,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={[
                styles.activeTabBackground,
                { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
              ]}
            >
              <CustomIcon
                name="video"
                size={FONTSIZE.size_24}
                color={focused ? COLORS.White : COLORS.WhiteRGBA75}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={[
                styles.activeTabBackground,
                { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
              ]}
            >
              <CustomIcon
                name="search"
                size={FONTSIZE.size_24}
                color={focused ? COLORS.White : COLORS.WhiteRGBA75}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Tickets"
        component={TicketsScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={[
                styles.activeTabBackground,
                { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
              ]}
            >
              <CustomIcon
                name="ticket"
                size={FONTSIZE.size_24}
                color={focused ? COLORS.White : COLORS.WhiteRGBA75}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="User"
        component={UserScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={[
                styles.activeTabBackground,
                { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
              ]}
            >
              <CustomIcon
                name="user"
                size={FONTSIZE.size_24}
                color={focused ? COLORS.White : COLORS.WhiteRGBA75}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTapNavigation;

const styles = StyleSheet.create({
  activeTabBackground: {
    borderRadius: BORDERRADIUS.radius_20,
    padding: SPACING.space_8,
    height: SPACING.space_10 * 4,
    width: SPACING.space_10 * 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
