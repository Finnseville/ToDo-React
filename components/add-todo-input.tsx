import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';

interface AddTodoInputProps {
  onAdd: (
    text: string,
    category: string,
    priority: 'low' | 'medium' | 'high',
    deadline: string
  ) => void;
}

export default function AddTodoInput({ onAdd }: AddTodoInputProps) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [deadline, setDeadline] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;

    onAdd(text, category, priority, deadline);

    setText('');
    setCategory('');
    setDeadline('');
    setPriority('medium');
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <TextInput
        placeholder="Tambah tugas..."
        value={text}
        onChangeText={setText}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
          marginBottom: 8,
        }}
      />

      <TextInput
        placeholder="Kategori (optional)"
        value={category}
        onChangeText={setCategory}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
          marginBottom: 8,
        }}
      />

      <TextInput
        placeholder="Deadline (yyyy-mm-dd)"
        value={deadline}
        onChangeText={setDeadline}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
          marginBottom: 8,
        }}
      />

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TouchableOpacity onPress={() => setPriority('low')}>
          <Text style={{ padding: 8, backgroundColor: '#eef', borderRadius: 6 }}>
            Low
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setPriority('medium')}>
          <Text style={{ padding: 8, backgroundColor: '#ddf', borderRadius: 6 }}>
            Medium
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setPriority('high')}>
          <Text style={{ padding: 8, backgroundColor: '#fdd', borderRadius: 6 }}>
            High
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleAdd}
        style={{
          marginTop: 12,
          backgroundColor: '#007bff',
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}
