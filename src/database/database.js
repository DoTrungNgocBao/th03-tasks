import * as SQLite from 'expo-sqlite';

let dbPromise;

function getDB() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('baotask.db');
  }
  return dbPromise;
}

export async function initDatabase() {
  const db = await getDB();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT NOT NULL,
      priority TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  await db.withTransactionAsync(async () => {
    const seeded = await db.getFirstAsync(
      "SELECT value FROM settings WHERE key = 'seeded'"
    );

    if (!seeded) {
      const samples = [
        ['Hoàn thành bài TH03', 'Xây dựng ứng dụng SQLite', 'Học tập', 'Cao', 0],
        ['Ôn tập React Native', 'Ôn lại kiến thức component', 'Lập trình', 'Vừa', 1],
        ['Kiểm thử cơ sở dữ liệu', 'Kiểm tra chức năng lưu trữ', 'Lập trình', 'Cao', 0],
        ['Thiết kế giao diện', 'Hoàn thiện giao diện ứng dụng', 'Thiết kế', 'Vừa', 1],
        ['Chuẩn bị tài liệu', 'Viết báo cáo thực hành', 'Cá nhân', 'Thấp', 1],
      ];

      for (const item of samples) {
        await db.runAsync(
          `INSERT INTO tasks
          (title, description, category, priority, completed, createdAt)
          VALUES (?, ?, ?, ?, ?, ?)`,
          [...item, new Date().toISOString()]
        );
      }

      await db.runAsync(
        "INSERT INTO settings (key, value) VALUES ('seeded', '1')"
      );
    }
  });
}

export async function getTasks() {
  const db = await getDB();

  return db.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
}

export async function addTask(task) {
  const db = await getDB();

  return db.runAsync(
    `INSERT INTO tasks
    (title, description, category, priority, completed, createdAt)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      task.title,
      task.description,
      task.category,
      task.priority,
      0,
      new Date().toISOString(),
    ]
  );
}

export async function updateTask(task) {
  const db = await getDB();

  return db.runAsync(
    `UPDATE tasks
    SET title = ?, description = ?, category = ?, priority = ?
    WHERE id = ?`,
    [
      task.title,
      task.description,
      task.category,
      task.priority,
      task.id,
    ]
  );
}

export async function toggleTask(id, completed) {
  const db = await getDB();

  return db.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    [completed ? 0 : 1, id]
  );
}

export async function deleteTask(id) {
  const db = await getDB();

  return db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );
}