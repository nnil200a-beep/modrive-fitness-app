import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const WorkoutTrackingScreen = ({ navigation }) => {
  const [exercise, setExercise] = useState('');
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState([]);

  const logSet = () => {
    if (exercise && weight && reps) {
      const newSet = {
        id: Date.now().toString(),
        exercise,
        weight,
        reps,
        timestamp: new Date().toLocaleString(),
      };
      setSets([...sets, newSet]);
      setWeight('');
      setReps('');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.exercise}</Text>
      <Text style={styles.itemText}>{item.weight} kg x {item.reps} reps</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Tracker</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Exercise Name"
          value={exercise}
          onChangeText={setExercise}
        />
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Weight (kg)"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Reps"
            value={reps}
            onChangeText={setReps}
            keyboardType="numeric"
          />
        </View>
        <Button title="Log Set" onPress={logSet} />
      </View>

      <FlatList
        data={sets}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />

      <Button
        title="View Progress"
        onPress={() => navigation.navigate('Progress')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  list: {
    flex: 1,
    marginBottom: 20,
  },
  item: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 16,
  },
});

export default WorkoutTrackingScreen;
