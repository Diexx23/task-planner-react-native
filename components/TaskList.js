import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Animated,
  Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import styles from '../styles/taskListStyles';

export default function TaskList({ tasks, onDelete, onEdit, darkMode }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [showPickerId, setShowPickerId] = useState(null);

  return (
    <View>
      {tasks.map((item) => {
        const fadeAnim = new Animated.Value(1);

        const handleDelete = () => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true
          }).start(() => onDelete(item.id));
        };

        return (
          <Animated.View
            key={item.id}
            style={[
              styles.taskContainer,
              { opacity: fadeAnim },
              darkMode && styles.darkTask
            ]}
          >

            {editingId === item.id ? (
              <TextInput
                style={styles.input}
                value={editText}
                onChangeText={setEditText}
                onSubmitEditing={() => {
                  onEdit(item.id, editText);
                  setEditingId(null);
                }}
              />
            ) : (
              <View>
                <Text style={[styles.taskText, darkMode && styles.darkText]}>
                  {item.text}
                </Text>

                {item.date && (
                  <Text style={styles.dateText}>
                    📅 {new Date(item.date).toLocaleDateString()}
                  </Text>
                )}
              </View>
            )}

            <View style={styles.actions}>

              <TouchableOpacity onPress={() => {
                setEditingId(item.id);
                setEditText(item.text);
              }}>
                <Text style={darkMode ? styles.editDark : styles.editLight}>
                  ✏️
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setShowPickerId(item.id)}>
                <Text style={darkMode ? styles.editDark : styles.editLight}>
                  📅
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleDelete}>
                <Text style={darkMode ? styles.deleteDark : styles.deleteLight}>
                  🗑
                </Text>
              </TouchableOpacity>

            </View>

            {showPickerId === item.id && Platform.OS !== 'web' && (
              <DateTimePicker
                value={item.date ? new Date(item.date) : new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  if (Platform.OS === 'android') {
                    setShowPickerId(null);
                  }

                  if (event?.type === 'dismissed') return;

                  if (selectedDate) {
                    onEdit(item.id, { date: selectedDate });
                  }
                }}
              />
            )}

          </Animated.View>
        );
      })}
    </View>
  );
}