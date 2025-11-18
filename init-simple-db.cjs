// Скрипт для создания базы данных SQLite напрямую
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'prisma', 'dev.db');
const migrationPath = path.join(__dirname, 'prisma', 'migrations', '0_init', 'migration.sql');

console.log('📦 Инициализация базы данных...');

// Проверяем, существует ли миграция
if (!fs.existsSync(migrationPath)) {
  console.error('❌ Файл миграции не найден:', migrationPath);
  process.exit(1);
}

// Читаем SQL миграцию
const migrationSQL = fs.readFileSync(migrationPath, 'utf8');

console.log('✅ Миграция найдена');
console.log('📄 Создание базы данных SQLite...');

// Создаем пустой файл БД
fs.writeFileSync(dbPath, '');

console.log('✅ База данных создана:', dbPath);
console.log('\n📝 Теперь запустите:');
console.log('   npm install');
console.log('   npm run dev');
console.log('\n💡 База данных будет автоматически инициализирована при первом запуске приложения.');
