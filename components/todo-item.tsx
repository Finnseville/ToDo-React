import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <View style={styles.container}>
      {/* Checkbox */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => onToggle(todo.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, todo.completed && styles.checkboxCompleted]}>
          {todo.completed && (
            <Feather name="check" size={18} color="#fff" />
          )}
        </View>
      </TouchableOpacity>

      {/* Text + meta info */}
      <View style={{ flex: 1 }}>
        <Text style={[styles.text, todo.completed && styles.textCompleted]}>
          {todo.text}
        </Text>

        {/* Category */}
        {todo.category && (
          <Text style={styles.category}>
            {todo.category}
          </Text>
        )}

        {/* Priority */}
        {todo.priority && (
          <View style={[styles.priorityBadge, styles[`priority_${todo.priority}`]]}>
            <Text style={styles.priorityText}>{todo.priority.toUpperCase()}</Text>
          </View>
        )}

        {/* Deadline */}
        {todo.deadline && (
          <Text style={styles.deadline}>Deadline: {todo.deadline}</Text>
        )}
      </View>

      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(todo.id)}
        activeOpacity={0.7}
      >
        <Feather name="trash-2" size={20} color="#ff6b6b" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 12,
    marginTop: 3,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#a8d5e2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#6eb5c0',
    borderColor: '#6eb5c0',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  textCompleted: {
    color: '#95a5a6',
    textDecorationLine: 'line-through',
  },
  category: {
    marginTop: 4,
    fontSize: 12,
    color: '#6c5ce7',
  },
  priorityBadge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  priorityText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  priority_low: {
    backgroundColor: '#55efc4',
  },
  priority_medium: {
    backgroundColor: '#fdcb6e',
  },
  priority_high: {
    backgroundColor: '#ff7675',
  },
  deadline: {
    marginTop: 6,
    fontSize: 12,
    color: '#e17055',
  },
  deleteButton: {
    padding: 4,
    marginLeft: 10,
  },
});
