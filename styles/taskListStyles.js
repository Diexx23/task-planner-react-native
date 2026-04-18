import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  taskContainer: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  darkTask: {
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#333'
  },

  taskText: {
    fontSize: 16,
    color: '#222'
  },

  darkText: {
    color: '#fff'
  },

  dateText: {
    fontSize: 12,
    color: '#888',
    marginTop: 3
  },

  actions: {
    flexDirection: 'row',
    marginTop: 8
  },

  input: {
    backgroundColor: '#eee',
    padding: 8,
    borderRadius: 8
  },

  editLight: {
    fontSize: 18,
    color: '#000',
    marginRight: 12
  },

  editDark: {
    fontSize: 18,
    color: '#4dabf7',
    marginRight: 12
  },

  deleteLight: {
    fontSize: 18,
    color: '#000'
  },

  deleteDark: {
    fontSize: 18,
    color: '#ff4d4d',
    fontWeight: 'bold'
  }
});