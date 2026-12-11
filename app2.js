import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'NOTES_LIST';

export default function App() {
  const [notes, setNotes] = useState([]); 
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null); 
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved !== null) {
          setNotes(JSON.parse(saved)); 
        }
      } catch (error) {
        console.log('Failed to load notes:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, []);

  
  const persistNotes = async (newNotes) => {
    setNotes(newNotes);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
    } catch (error) {
      console.log('Failed to save notes:', error);
    }
  };


  const handleSave = () => {
    const text = input.trim();
    if (text === '') return;

    if (editingId === null) {
      
      const newNote = { id: Date.now().toString(), text };
      persistNotes([...notes, newNote]);
    } else {
      
      const updated = notes.map((note) =>
        note.id === editingId ? { ...note, text } : note
      );
      persistNotes(updated);
      setEditingId(null);
    }
    setInput('');
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setInput(note.text);
  };

  const handleDelete = (id) => {
    persistNotes(notes.filter((note) => note.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setInput('');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Write a note..."
        value={input}
        onChangeText={setInput}
      />
      <Button
        title={editingId === null ? 'Add Note' : 'Save Changes'}
        onPress={handleSave}
      />

      <FlatList
        style={styles.list}
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No notes yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.text}</Text>
            <View style={styles.buttons}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <Button
                title="Delete"
                color="red"
                onPress={() => handleDelete(item.id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  list: { marginTop: 16 },
  empty: { textAlign: 'center', color: '#777', marginTop: 20 },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  itemText: { fontSize: 16, marginBottom: 6 },
  buttons: { flexDirection: 'row', justifyContent: 'flex-start', gap: 12 },
});