import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Switch,
  Alert,
  Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import TaskList from './components/TaskList';
import styles from './styles/appStyles';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.9, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();
  };

  const addTask = () => {
    if (task.trim() === '') {
      Alert.alert('Error', 'La tarea no puede estar vacía');
      return;
    }

    animateButton();

    const newTask = {
      id: Date.now().toString(),
      text: task,
      date: selectedDate
    };

    setTasks([...tasks, newTask]);
    setTask('');
    setSelectedDate(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, newData) => {
    setTasks(tasks.map(t =>
      t.id === id
        ? typeof newData === 'string'
          ? { ...t, text: newData }
          : { ...t, ...newData }
        : t
    ));
  };

  const handleDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (event?.type === 'dismissed') return;

    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>

      <View style={styles.headerRow}>
        <Text style={[styles.title, darkMode && styles.darkText]}>
          Task Planner
        </Text>

        <View style={styles.switchRow}>
          <Text style={[styles.switchText, darkMode && styles.darkText]}>
            🌙
          </Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <Text style={[styles.counter, darkMode && styles.darkText]}>
        {tasks.length} tareas
      </Text>

      <TextInput
        style={[styles.input, darkMode && styles.darkInput]}
        placeholder="Nueva tarea..."
        placeholderTextColor={darkMode ? '#aaa' : '#666'}
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateButtonText}>
          {selectedDate
            ? selectedDate.toLocaleDateString()
            : '📅 Agregar fecha (opcional)'}
        </Text>
      </TouchableOpacity>

      {showDatePicker && Platform.OS !== 'web' && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>＋ Agregar</Text>
        </TouchableOpacity>
      </Animated.View>

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onEdit={editTask}
        darkMode={darkMode}
      />

    </View>
  );
}