import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const GoalSelectionScreen = ({ navigation }) => {
  const { setGoal } = useContext(AuthContext);

  const handleSelectGoal = (goal) => {
    setGoal(goal);
    // Navigate to next screen or update context state which triggers navigation
    // Assuming simple stack navigation for now
    navigation.navigate('WorkoutTracking');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What is your goal?</Text>
      <TouchableOpacity style={styles.button} onPress={() => handleSelectGoal('Muscle Gain')}>
        <Text style={styles.buttonText}>Muscle Gain</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => handleSelectGoal('Fat Loss')}>
        <Text style={styles.buttonText}>Fat Loss</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default GoalSelectionScreen;
