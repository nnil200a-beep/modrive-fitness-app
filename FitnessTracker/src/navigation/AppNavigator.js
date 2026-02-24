import React, { useContext } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';

import LoginScreen from '../screens/LoginScreen';
import GoalSelectionScreen from '../screens/GoalSelectionScreen';
import WorkoutTrackingScreen from '../screens/WorkoutTrackingScreen';
import ProgressScreen from '../screens/ProgressScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen
              name="GoalSelection"
              component={GoalSelectionScreen}
              options={{ title: 'Select Goal' }}
            />
            <Stack.Screen
              name="WorkoutTracking"
              component={WorkoutTrackingScreen}
              options={{ title: 'Track Workout' }}
            />
            <Stack.Screen
              name="Progress"
              component={ProgressScreen}
              options={{ title: 'Your Progress' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
