import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import AddTodoInput from '../components/add-todo-input';
import TodoItem from '../components/todo-item';
import type { Todo } from '../types/todo';

const STORAGE_KEY = '@todos';

const INITIAL_TODOS: Todo[] = [
  {
    id: '1',
    text: 'Belajar React Native',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '2',
    text: 'Membuat aplikasi To-Do List',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '3',
    text: 'Eksplorasi Expo dan AsyncStorage',
    completed: false,
    createdAt: Date.now(),
  },
];

export default function HomeScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveTodos();
    }
  }, [todos, loading]);

  const loadTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTodos !== null) {
        setTodos(JSON.parse(storedTodos));
      } else {
        setTodos(INITIAL_TODOS);
      }
    } catch (error) {
      console.error('Error loading todos:', error);
      setTodos(INITIAL_TODOS);
    } finally {
      setLoading(false);
    }
  };

  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  const addTodo = (
  text: string,
  category?: string,
  priority?: 'low' | 'medium' | 'high',
  deadline?: string
) => {
  const newTodo: Todo = {
    id: Date.now().toString(),
    text,
    completed: false,
    createdAt: Date.now(),
    category: category || 'Umum',
    priority: priority || 'medium',
    deadline: deadline || '',
  };
  setTodos([newTodo, ...todos]);
};


  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <TodoItem
      todo={item}
      onToggle={toggleTodo}
      onDelete={deleteTodo}
    />
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Memuat...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f8ff" />
      
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Feather name="check-circle" size={32} color="#6eb5c0" />
          <Text style={styles.title}>To-Do List</Text>
        </View>
        <Text style={styles.subtitle}>
          {activeTodosCount} tugas aktif
        </Text>
      </View>

      <View style={styles.content}>
        <AddTodoInput
          onAdd={(text, category, priority, deadline) =>
          addTodo(text, category, priority, deadline)
          }
/>


        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, filter === 'all' && styles.filterButtonActive]}
            onPress={() => setFilter('all')}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
              Semua ({todos.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, filter === 'active' && styles.filterButtonActive]}
            onPress={() => setFilter('active')}
          >
            <Text style={[styles.filterText, filter === 'active' && styles.filterTextActive]}>
              Aktif ({activeTodosCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, filter === 'completed' && styles.filterButtonActive]}
            onPress={() => setFilter('completed')}
          >
            <Text style={[styles.filterText, filter === 'completed' && styles.filterTextActive]}>
              Selesai ({completedTodosCount})
            </Text>
          </TouchableOpacity>
        </View>

        {filteredTodos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={64} color="#bdc3c7" />
            <Text style={styles.emptyText}>
              {filter === 'active' && 'Tidak ada tugas aktif'}
              {filter === 'completed' && 'Tidak ada tugas selesai'}
              {filter === 'all' && 'Belum ada tugas'}
            </Text>
            <Text style={styles.emptySubtext}>
              {filter === 'all' && 'Tambahkan tugas baru untuk memulai'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTodos}
            renderItem={renderTodoItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {completedTodosCount > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearCompleted}
            activeOpacity={0.7}
          >
            <Feather name="trash" size={18} color="#fff" />
            <Text style={styles.clearButtonText}>
              Hapus Tugas Selesai ({completedTodosCount})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#6eb5c0',
    fontWeight: '600',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginLeft: 44,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  filterButtonActive: {
    backgroundColor: '#6eb5c0',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  filterTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '600',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#95a5a6',
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  clearButton: {
    flexDirection: 'row',
    backgroundColor: '#ff6b6b',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
