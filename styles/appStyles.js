import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#f5f7fb'
  },

  darkContainer: {
    backgroundColor: '#121212'
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222'
  },

  darkText: {
    color: '#fff'
  },

  counter: {
    marginBottom: 10,
    color: '#666'
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  darkInput: {
    backgroundColor: '#1e1e1e',
    color: '#fff'
  },

  addButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20
  },

  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  switchRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  switchText: {
    fontSize: 16,
    marginRight: 5
  },

  /* 🔥 NUEVO: BOTÓN DE FECHA */
  dateButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10
  },

  dateButtonText: {
    color: '#fff',
    fontSize: 14
  }
});