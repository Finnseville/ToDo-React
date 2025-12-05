export interface Todo {
  id: string;
  text: string;                 // teks tugas
  completed: boolean;           // status selesai/belum
  createdAt: number;            // ← tambahkan ini
  category?: string;            // opsional
  priority?: 'low' | 'medium' | 'high'; // opsional
  deadline?: string;            // opsional
}
