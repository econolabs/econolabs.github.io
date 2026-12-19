let quizesSets = [

 // ==================== ТЕСТЫ: КИТ в документоведении и архивном деле ====================

{
  "id": "kit_crud_001",
  "type": "multiplechoices",
  "header": "CRUD",
  "title": "Расшифровка аббревиатуры CRUD",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Что означает аббревиатура CRUD?",
  "choices": [
    "Create, Read, Update, Delete",
    "Copy, Read, Update, Delete",
    "Create, Read, Upload, Download",
    "Create, Retrieve, Update, Destroy",
    "Connect, Read, Update, Delete"
  ],
  "answers": [
    "Create, Read, Update, Delete"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 CRUD</h5><p><strong>C</strong>reate — создать, <strong>R</strong>ead — прочитать, <strong>U</strong>pdate — обновить, <strong>D</strong>elete — удалить. Четыре базовые операции над данными в любой информационной системе.</p></div></div>"
},
{
  "id": "kit_crud_002",
  "type": "multiplechoices",
  "header": "CRUD",
  "title": "Операция Read в архиве",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какая операция CRUD соответствует поиску документа по его заголовку в архиве?",
  "choices": [
    "Create",
    "Read",
    "Update",
    "Delete",
    "Sync"
  ],
  "answers": [
    "Read"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Read</h5><p>Поиск, фильтрация, сортировка и просмотр записей — это операция <strong>Read</strong>.</p></div></div>"
},
{
  "id": "kit_crud_003",
  "type": "multiplechoices",
  "header": "CRUD",
  "title": "Идентификатор записи",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Зачем записи CRUD-приложения нужен уникальный идентификатор (id)?",
  "choices": [
    "Чтобы отличать записи друг от друга при обновлении и удалении",
    "Чтобы сортировать записи по алфавиту",
    "Чтобы хранить данные в localStorage",
    "Чтобы подключить Bootstrap",
    "Чтобы ускорить работу браузера"
  ],
  "answers": [
    "Чтобы отличать записи друг от друга при обновлении и удалении"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 id</h5><p>Без уникального id невозможно однозначно указать, какую именно запись нужно обновить (<strong>Update</strong>) или удалить (<strong>Delete</strong>).</p></div></div>"
},
{
  "id": "kit_ls_001",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Формат хранения в localStorage",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "В каком формате localStorage хранит значения?",
  "choices": [
    "Только строки",
    "Только числа",
    "Только JSON-объекты",
    "Бинарные файлы",
    "Любые типы JavaScript без преобразования"
  ],
  "answers": [
    "Только строки"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 localStorage</h5><p>localStorage хранит пары «ключ → строка». Объекты сериализуют через <span class='keyword'>JSON.stringify</span> и восстанавливают через <span class='keyword'>JSON.parse</span>.</p></div></div>"
},
{
  "id": "kit_ls_002",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Область видимости localStorage",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "К чему привязано хранилище localStorage?",
  "choices": [
    "К origin (домен + протокол + порт)",
    "К пользователю операционной системы",
    "К файлу index.html",
    "К браузеру в целом, без привязки к сайту",
    "К IP-адресу устройства"
  ],
  "answers": [
    "К origin (домен + протокол + порт)"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Origin</h5><p><span class='keyword'>http://localhost:5500</span> и <span class='keyword'>http://localhost:3000</span> — разные origin, поэтому у них разные хранилища localStorage.</p></div></div>"
},
{
  "id": "kit_ls_003",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Объём localStorage",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Каков典型ный объём localStorage на один origin?",
  "choices": [
    "Около 5–10 МБ",
    "Около 100 КБ",
    "Около 1 ГБ",
    "Без ограничений",
    "Около 50 МБ"
  ],
  "answers": [
    "Около 5–10 МБ"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Квота</h5><p>Объём localStorage — примерно <strong>5–10 МБ</strong> на origin. При превышении возникает ошибка <span class='keyword'>QuotaExceededError</span>.</p></div></div>"
},
{
  "id": "kit_ls_004",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Время жизни данных",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Сколько хранятся данные в localStorage?",
  "choices": [
    "Бессрочно, пока пользователь сам не очистит",
    "До закрытия вкладки",
    "До закрытия браузера",
    "24 часа",
    "7 дней"
  ],
  "answers": [
    "Бессрочно, пока пользователь сам не очистит"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Срок хранения</h5><p>В отличие от <span class='keyword'>sessionStorage</span> (живёт до закрытия вкладки), localStorage хранит данные бессрочно, пока пользователь не очистит хранилище.</p></div></div>"
},
{
  "id": "kit_ls_005",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Как посмотреть localStorage в Chrome",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Где в Chrome DevTools посмотреть содержимое localStorage?",
  "choices": [
    "Application → Local Storage",
    "Network → XHR",
    "Elements → Styles",
    "Sources → Snippets",
    "Console → Memory"
  ],
  "answers": [
    "Application → Local Storage"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 DevTools</h5><p>В Chrome/Edge: <strong>F12 → Application → Local Storage → выбор origin</strong>. В Firefox: <strong>Storage → Local Storage</strong>.</p></div></div>"
},
{
  "id": "kit_ls_006",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "Риск XSS и localStorage",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Почему опасно хранить токены и пароли в localStorage?",
  "choices": [
    "Любой скрипт на том же origin может их прочитать при XSS",
    "localStorage слишком медленный",
    "localStorage не поддерживает строки",
    "localStorage очищается каждую минуту",
    "localStorage доступен только серверу"
  ],
  "answers": [
    "Любой скрипт на том же origin может их прочитать при XSS"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 XSS</h5><p>При XSS-атаке вредоносный скрипт выполняет <span class='keyword'>localStorage.getItem()</span> и отправляет данные злоумышленнику. Для сессий используют <span class='keyword'>HttpOnly</span>-cookie.</p></div></div>"
},
{
  "id": "kit_ls_007",
  "type": "multiplechoices",
  "header": "localStorage",
  "title": "localStorage на file://",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Почему приложение на localStorage лучше запускать через локальный сервер (Live Server), а не открывать через file://?",
  "choices": [
    "На file:// поведение localStorage нестабильно в разных браузерах",
    "На file:// localStorage вообще не существует",
    "На file:// нельзя подключить Bootstrap",
    "На file:// запрещён JavaScript",
    "На file:// не работает HTML"
  ],
  "answers": [
    "На file:// поведение localStorage нестабильно в разных браузерах"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Live Server</h5><p>На <span class='keyword'>file://</span> origin считается «непрозрачным», и браузеры по-разному обрабатывают localStorage. Расширение <strong>Live Server</strong> в VS Code поднимает <span class='keyword'>http://127.0.0.1:5500</span>.</p></div></div>"
},
{
  "id": "kit_sql_001",
  "type": "multiplechoices",
  "header": "SQLite.js",
  "title": "Что такое SQLite.js",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Что представляет собой SQLite.js (sql.js)?",
  "choices": [
    "SQLite, скомпилированный в WebAssembly и работающий в браузере",
    "Облачная база данных от Google",
    "Библиотека для работы с localStorage",
    "СУБД, требующая установки на сервер",
    "Формат JSON для хранения документов"
  ],
  "answers": [
    "SQLite, скомпилированный в WebAssembly и работающий в браузере"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 sql.js</h5><p><strong>sql.js</strong> — порт SQLite на WebAssembly. Позволяет выполнять настоящий SQL прямо в браузере: таблицы, JOIN, индексы, транзакции.</p></div></div>"
},
{
  "id": "kit_sql_002",
  "type": "multiplechoices",
  "header": "SQLite.js",
  "title": "Сохранение базы sql.js",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Как сохранить базу sql.js в файл .sqlite?",
  "choices": [
    "Вызвать db.export() и сохранить Uint8Array как Blob",
    "Вызвать localStorage.setItem('db', db)",
    "Вызвать db.save()",
    "Скопировать объект db в JSON",
    "Вызвать JSON.stringify(db)"
  ],
  "answers": [
    "Вызвать db.export() и сохранить Uint8Array как Blob"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Экспорт</h5><p><span class='keyword'>db.export()</span> возвращает <span class='keyword'>Uint8Array</span> — байты файла SQLite. Их оборачивают в <span class='keyword'>Blob</span> и скачивают через <span class='keyword'>URL.createObjectURL</span>.</p></div></div>"
},
{
  "id": "kit_sql_003",
  "type": "multiplechoices",
  "header": "SQLite.js",
  "title": "Персистентность sql.js",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Где sql.js может хранить базу между перезагрузками страницы?",
  "choices": [
    "В IndexedDB или в экспортированном файле .sqlite",
    "Только в оперативной памяти",
    "Только в localStorage",
    "Только на сервере",
    "Только в cookie"
  ],
  "answers": [
    "В IndexedDB или в экспортированном файле .sqlite"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Персистентность</h5><p>База sql.js живёт в памяти. Чтобы она сохранилась, её экспортируют в <strong>IndexedDB</strong> или в файл <span class='keyword'>.sqlite</span>.</p></div></div>"
},
{
  "id": "kit_sql_004",
  "type": "multiplechoices",
  "header": "SQLite.js",
  "title": "SQL-запрос для чтения",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какой SQL-запрос вернёт все документы, отсортированные по дате по убыванию?",
  "choices": [
    "SELECT * FROM documents ORDER BY doc_date DESC",
    "GET * FROM documents SORT doc_date",
    "SELECT documents ORDER BY date",
    "READ ALL FROM documents",
    "SELECT * FROM documents WHERE doc_date DESC"
  ],
  "answers": [
    "SELECT * FROM documents ORDER BY doc_date DESC"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 SQL</h5><p><span class='keyword'>SELECT * FROM documents ORDER BY doc_date DESC</span> — выбрать все поля, отсортировать по дате по убыванию.</p></div></div>"
},
{
  "id": "kit_sql_005",
  "type": "multiplechoices",
  "header": "SQLite.js",
  "title": "Просмотр файла .sqlite",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "В какой программе удобно открыть экспортированный файл .sqlite?",
  "choices": [
    "DB Browser for SQLite",
    "Microsoft Word",
    "Adobe Photoshop",
    "Блокнот",
    "Excel"
  ],
  "answers": [
    "DB Browser for SQLite"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Инструмент</h5><p><strong>DB Browser for SQLite</strong> — бесплатная программа для просмотра и редактирования файлов SQLite (Windows/macOS/Linux).</p></div></div>"
},
{
  "id": "kit_sb_001",
  "type": "multiplechoices",
  "header": "Supabase",
  "title": "База данных Supabase",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какая СУБД лежит в основе Supabase?",
  "choices": [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "SQLite",
    "Oracle"
  ],
  "answers": [
    "PostgreSQL"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Supabase</h5><p>Supabase — облачный <strong>PostgreSQL</strong> с автосгенерированным REST API, JS SDK, аутентификацией и RLS.</p></div></div>"
},
{
  "id": "kit_sb_002",
  "type": "multiplechoices",
  "header": "Supabase",
  "title": "RLS в Supabase",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Что означает RLS в Supabase?",
  "choices": [
    "Row Level Security — правила доступа на уровне строк",
    "Real-time Login System",
    "Relational Local Storage",
    "Remote Link Service",
    "Read Load Synchronization"
  ],
  "answers": [
    "Row Level Security — правила доступа на уровне строк"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 RLS</h5><p><strong>Row Level Security</strong> — механизм PostgreSQL, позволяющий задать правила доступа к отдельным строкам таблицы для разных пользователей.</p></div></div>"
},
{
  "id": "kit_fb_001",
  "type": "multiplechoices",
  "header": "Firebase",
  "title": "Тип БД Firestore",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какой тип базы данных используется в Cloud Firestore?",
  "choices": [
    "Документная NoSQL (коллекции и документы)",
    "Реляционная (таблицы и строки)",
    "Графовая",
    "Ключ-значение",
    "Колоночная"
  ],
  "answers": [
    "Документная NoSQL (коллекции и документы)"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Firestore</h5><p>Firestore — <strong>документная NoSQL</strong>: данные хранятся в коллекциях документов, документы могут содержать подколлекции.</p></div></div>"
},
{
  "id": "kit_fb_002",
  "type": "multiplechoices",
  "header": "Firebase",
  "title": "Добавление документа в Firestore",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какая функция модульного SDK Firestore создаёт новый документ с автоматическим id?",
  "choices": [
    "addDoc()",
    "insertDoc()",
    "createDoc()",
    "pushDoc()",
    "newDoc()"
  ],
  "answers": [
    "addDoc()"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 addDoc</h5><p><span class='keyword'>addDoc(collection(db, 'documents'), data)</span> создаёт документ с автоматическим id. Для явного id используют <span class='keyword'>setDoc(doc(db, 'documents', id), data)</span>.</p></div></div>"
},
{
  "id": "kit_fb_003",
  "type": "multiplechoices",
  "header": "Firebase",
  "title": "Правила безопасности Firestore",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Что произойдёт, если в Security Rules Firestore стоит allow read, write: if true?",
  "choices": [
    "Любой пользователь сможет читать и записывать данные",
    "Доступ будет только у администратора",
    "Данные будут зашифрованы",
    "Приложение перестанет работать",
    "Доступ будет только у анонимных пользователей"
  ],
  "answers": [
    "Любой пользователь сможет читать и записывать данные"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Security Rules</h5><p><span class='keyword'>allow read, write: if true</span> открывает базу всем. В учебных проектах это допустимо, в реальных — нужно ограничивать по <span class='keyword'>request.auth.uid</span>.</p></div></div>"
},
{
  "id": "kit_cloud_001",
  "type": "multiplechoices",
  "header": "Облачные API",
  "title": "Главное преимущество облачных API",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какое главное преимущество облачных API (Supabase, Firebase) перед localStorage?",
  "choices": [
    "Синхронизация данных между устройствами и пользователями",
    "Более быстрый JavaScript",
    "Меньший размер страницы",
    "Отсутствие необходимости в интернете",
    "Бесплатность без ограничений"
  ],
  "answers": [
    "Синхронизация данных между устройствами и пользователями"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Облако</h5><p>Облачные API хранят данные на сервере, поэтому они доступны с любого устройства и нескольким пользователям одновременно.</p></div></div>"
},
{
  "id": "kit_cloud_002",
  "type": "multiplechoices",
  "header": "Облачные API",
  "title": "Недостаток облачных API",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какой недостаток характерен для облачных API?",
  "choices": [
    "Зависимость от интернета и привязка к провайдеру",
    "Невозможность хранить строки",
    "Отсутствие аутентификации",
    "Максимальный объём 5 МБ",
    "Работа только в одном браузере"
  ],
  "answers": [
    "Зависимость от интернета и привязка к провайдеру"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Недостатки</h5><p>Без интернета облачное приложение может не работать (если не настроен offline-кэш). Переезд на другого провайдера требует миграции данных и кода.</p></div></div>"
},
{
  "id": "kit_cloud_003",
  "type": "multiplechoices",
  "header": "Облачные API",
  "title": "Российские облачные аналоги",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какое российское решение позиционируется как BaaS и включено в реестр российского ПО?",
  "choices": [
    "Platform V DataSpace (СберТех)",
    "Firebase",
    "Supabase",
    "AWS Amplify",
    "MongoDB Atlas"
  ],
  "answers": [
    "Platform V DataSpace (СберТех)"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Российские BaaS</h5><p><strong>Platform V DataSpace</strong> (СберТех) — BaaS + low-code, в реестре российского ПО. Также используют Yandex Cloud, VK Cloud, Scorocode и self-hosted Appwrite/PocketBase на российском VPS.</p></div></div>"
},
{
  "id": "kit_cloud_004",
  "type": "multiplechoices",
  "header": "Облачные API",
  "title": "Белые списки и облака",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Что такое «белые списки» применительно к облачным API?",
  "choices": [
    "Перечни разрешённых ресурсов, которые не блокируются в сети",
    "Список бесплатных тарифов",
    "Список пользователей с правами администратора",
    "Список поддерживаемых браузеров",
    "Список языков программирования"
  ],
  "answers": [
    "Перечни разрешённых ресурсов, которые не блокируются в сети"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 Белые списки</h5><p>В корпоративных сетях админ может запретить доступ к <span class='keyword'>firebase.google.com</span> или <span class='keyword'>supabase.co</span>. Российские облака (Yandex Cloud, VK Cloud) обычно входят в белые списки крупных организаций.</p></div></div>"
},
{
  "id": "kit_http_001",
  "type": "multiplechoices",
  "header": "HTTP/REST",
  "title": "HTTP-метод для создания",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какой HTTP-метод обычно используется для создания новой записи в REST API?",
  "choices": [
    "POST",
    "GET",
    "PUT",
    "DELETE",
    "PATCH"
  ],
  "answers": [
    "POST"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 REST</h5><p><strong>POST</strong> — создать, <strong>GET</strong> — прочитать, <strong>PUT/PATCH</strong> — обновить, <strong>DELETE</strong> — удалить.</p></div></div>"
},
{
  "id": "kit_http_002",
  "type": "multiplechoices",
  "header": "HTTP/REST",
  "title": "HTTP-метод для удаления",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Какой HTTP-метод соответствует операции Delete в REST API?",
  "choices": [
    "DELETE",
    "GET",
    "POST",
    "PUT",
    "HEAD"
  ],
  "answers": [
    "DELETE"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 REST</h5><p><strong>DELETE</strong> — удалить ресурс. В Firebase аналог — <span class='keyword'>deleteDoc()</span>, в Supabase — <span class='keyword'>.delete().eq()</span>.</p></div></div>"
},
{
  "id": "kit_sec_001",
  "type": "multiplechoices",
  "header": "Безопасность",
  "title": "152-ФЗ и облачные API",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Почему для реальных персональных данных важно учитывать 152-ФЗ при выборе облачного API?",
  "choices": [
    "Закон требует локализации ПДн на серверах в РФ",
    "Закон запрещает использовать JavaScript",
    "Закон требует хранить данные только в localStorage",
    "Закон обязывает использовать Firebase",
    "Закон запрещает шифрование"
  ],
  "answers": [
    "Закон требует локализации ПДн на серверах в РФ"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 152-ФЗ</h5><p>Для реальных ПДн данные должны храниться на серверах в РФ. Firebase/Supabase хранят данные за рубежом, поэтому для учебных прототипов это допустимо, а для реальных проектов — нужны Yandex Cloud, VK Cloud или Platform V DataSpace.</p></div></div>"
},
{
  "id": "kit_sec_002",
  "type": "multiplechoices",
  "header": "Безопасность",
  "title": "apiKey Firebase в клиентском коде",
  "theme": "Компьютерные информационные технологии в документоведении и архивном деле",
  "text": "Можно ли хранить apiKey Firebase в клиентском JavaScript?",
  "choices": [
    "Да, это нормально, но ключ нужно ограничить в Google Cloud Console",
    "Нет, это всегда утечка и взлом",
    "Да, и никаких ограничений не нужно",
    "Нет, Firebase вообще не работает из браузера",
    "Только в localStorage"
  ],
  "answers": [
    "Да, это нормально, но ключ нужно ограничить в Google Cloud Console"
  ],
  "hint": "<div class='container-fluid p-0'><div class='alert alert-secondary mb-2'><h5>📘 apiKey</h5><p><span class='keyword'>apiKey</span> Firebase виден в клиентском коде — это нормально. Но его нужно ограничить (HTTP referrers) и включить App Check, а доступ к данным регулировать Security Rules.</p></div></div>"
},

]

window.quizesSets = quizesSets;