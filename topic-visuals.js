// Наглядные схемы по каждой из 50 экзаменационных тем.
const topicVisuals = [
  [
    "Четыре основных компонента",
    "Activity (экран)|Service (работа без UI)|BroadcastReceiver (событие)|ContentProvider (данные)"
  ],
  [
    "Что описывает манифест",
    "Manifest|Application|Компоненты|Разрешения и intent-filter"
  ],
  [
    "Жизненный цикл Activity",
    "onCreate|onStart|onResume|onPause|onStop|onDestroy"
  ],
  [
    "Жизненный цикл Fragment",
    "onAttach|onCreate|onCreateView|onViewCreated|onDestroyView|onDetach"
  ],
  [
    "Основные callbacks Activity",
    "Создание|Видимость|Фокус|Пауза|Остановка|Уничтожение"
  ],
  [
    "Уход в фон и возврат",
    "Активна|onPause|onStop|onRestart|onStart|onResume"
  ],
  [
    "Запуск второго экрана",
    "Создать Intent|Указать Activity|startActivity()|Новый экран"
  ],
  [
    "Как работает Intent",
    "Источник|Intent + действие/данные|Android выбирает компонент|Получатель"
  ],
  [
    "Два вида Context",
    "Activity Context (экран)|Application Context (приложение)|Ресурсы и службы Android"
  ],
  [
    "Доступ к ресурсам через R",
    "res/layout|R.layout|res/values|R.string|res/drawable|R.drawable"
  ],
  [
    "Основные папки res",
    "layout|drawable / mipmap|values|menu|raw / xml"
  ],
  [
    "XML-интерфейс",
    "ViewGroup (контейнер)|TextView / Button / EditText|Атрибуты и размеры"
  ],
  [
    "Основные атрибуты View",
    "id|layout_width|layout_height|visibility"
  ],
  [
    "Размеры элементов",
    "match_parent (весь доступный размер)|wrap_content (по содержимому)|dp (точный размер)"
  ],
  [
    "Идентификаторы View",
    "@+id/button|R.id.button|findViewById()"
  ],
  [
    "Margin и Padding",
    "Граница View|Padding (внутри)|Содержимое|Margin (снаружи)|Соседний View"
  ],
  [
    "Фон элемента",
    "Цвет|drawable-ресурс|android:background"
  ],
  [
    "Иерархия разметки",
    "ViewGroup|Вложенный ViewGroup|Дочерние View"
  ],
  [
    "LinearLayout",
    "orientation=vertical / horizontal|Дочерние элементы по порядку|layout_weight"
  ],
  [
    "ConstraintLayout",
    "Элемент|Связи сторон|Другой элемент / parent|Цепочки и размеры"
  ],
  [
    "Список RecyclerView",
    "Источник данных|Adapter|ViewHolder|RecyclerView на экране"
  ],
  [
    "Обновление списка",
    "Изменить данные|notifyItemInserted / Removed / Changed|RecyclerView обновляет нужный элемент"
  ],
  [
    "Работа с View",
    "findViewById()|setText()|setOnClickListener()"
  ],
  [
    "События пользователя",
    "Нажатие|OnClickListener|Долгое нажатие|OnLongClickListener"
  ],
  [
    "Создание и выбор меню",
    "res/menu XML|inflate()|Показ меню|onOptionsItemSelected()"
  ],
  [
    "Toast и Notification",
    "Toast: краткое сообщение|Notification: системное уведомление|Notification Channel (Android 8+)"
  ],
  [
    "Диалоговое окно",
    "Действие пользователя|AlertDialog|DialogFragment|Результат выбора"
  ],
  [
    "Жизненный цикл Service",
    "onCreate()|onStartCommand() / onBind()|Работа сервиса|onDestroy()"
  ],
  [
    "BroadcastReceiver",
    "Системное событие|Broadcast Intent|onReceive()|Быстрая обработка"
  ],
  [
    "ContentProvider",
    "Данные|ContentProvider|ContentResolver|Cursor / результат"
  ],
  [
    "Потоки и UI",
    "UI Thread (интерфейс)|Фоновый Thread|Handler / очередь|Обновление UI"
  ],
  [
    "AsyncTask",
    "onPreExecute()|doInBackground()|onProgressUpdate()|onPostExecute()"
  ],
  [
    "HTTP-запрос",
    "URL|HttpURLConnection|GET / POST|HTTP-ответ|Чтение потока"
  ],
  [
    "Работа с файлами",
    "openFileInput()|Чтение|openFileOutput()|Запись / закрытие"
  ],
  [
    "SQLite и CRUD",
    "Таблица|INSERT (Create)|SELECT (Read)|UPDATE|DELETE"
  ],
  [
    "SQLiteOpenHelper",
    "Конструктор + версия БД|onCreate()|Таблицы|onUpgrade()"
  ],
  [
    "Чтение через Cursor",
    "rawQuery()|Cursor|moveToFirst()|moveToNext()|getString() / getLong()"
  ],
  [
    "WebView",
    "WebView в layout|loadUrl() / loadData()|Веб-страница внутри приложения"
  ],
  [
    "Создание Notification",
    "NotificationChannel|NotificationCompat.Builder|NotificationManager.notify()"
  ],
  [
    "Parcelable",
    "Объект|writeToParcel()|Parcel|CREATOR|Intent / Bundle"
  ],
  [
    "Сборка Gradle",
    "Исходный код + ресурсы|Gradle tasks|Компиляция и упаковка|APK / AAB"
  ],
  [
    "Файл build.gradle",
    "Plugins|android { SDK / config }|dependencies|Sync / Build"
  ],
  [
    "Строки и стили",
    "strings.xml|R.string|styles.xml|style с ресурсной ссылкой"
  ],
  [
    "strings.xml и styles.xml",
    "Текстовые ресурсы|strings.xml|Оформление|styles.xml"
  ],
  [
    "Добавление пункта меню",
    "item в menu XML|ID и title|onOptionsItemSelected()"
  ],
  [
    "Диагностика Logcat",
    "Log.d()|Log.i()|Log.w()|Log.e()|Поиск причины ошибки"
  ],
  [
    "Activity и интерфейс",
    "setContentView()|findViewById()|Обработчик события|Обновление View"
  ],
  [
    "Activity и Fragment",
    "Activity (контейнер)|FragmentManager|FragmentTransaction|Fragment"
  ],
  [
    "Структура проекта",
    "app/src/main/java|app/src/main/res|AndroidManifest.xml|app/build.gradle"
  ],
  [
    "Цикл разработки",
    "Требования|Проектирование UI|Код и данные|Тестирование|Сборка и проверка"
  ]
];
