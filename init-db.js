const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'prisma', 'dev.db');
const migrationPath = path.join(__dirname, 'prisma', 'migrations', '0_init', 'migration.sql');

// Удаляем старую базу, если существует
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

// Создаем новую базу
const db = new Database(dbPath);

// Читаем и выполняем миграцию
const migration = fs.readFileSync(migrationPath, 'utf8');

// Разделяем на отдельные SQL команды
const statements = migration
  .split(';')
  .map(s => s.trim())
  .filter(s => s.length > 0);

// Выполняем каждую команду
for (const statement of statements) {
  try {
    db.exec(statement);
  } catch (err) {
    console.error('Error executing statement:', statement);
    console.error(err);
  }
}

console.log('✅ Database created successfully!');
db.close();
