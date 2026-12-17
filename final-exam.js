// Итоговый тест: 50 вопросов, по одному на каждую официальную тему из PDF.
const legacyFinalExamQuestions = [
["Какие четыре компонента относятся к основным компонентам Android-приложения?",["Activity, Service, BroadcastReceiver, ContentProvider","Button, TextView, EditText, ImageView","Gradle, XML, APK, SDK","Thread, Handler, Cursor, Adapter"],0,"Четыре базовых компонента приложения: Activity, Service, BroadcastReceiver и ContentProvider. Они решают разные задачи и объявляются в манифесте."],
["Для чего нужен AndroidManifest.xml?",["Для хранения всех строк интерфейса","Для объявления компонентов, разрешений и основных сведений о приложении","Для хранения таблиц SQLite","Для описания расположения кнопок"],1,"Манифест сообщает системе Android о компонентах приложения, разрешениях, настройках и точке входа."],
["Какой метод Activity обычно вызывается первым при создании её экземпляра?",["onResume()","onStop()","onCreate()","onDestroy()"],2,"onCreate() — начальная точка настройки Activity: здесь обычно загружают разметку и подготавливают элементы."],
["Какое утверждение о Fragment верное?",["Fragment — отдельный процесс Android","Fragment может существовать только без Activity","Fragment заменяет AndroidManifest.xml","Fragment — модульная часть интерфейса со своим жизненным циклом, размещаемая в Activity"],3,"Fragment представляет часть интерфейса внутри Activity. Его жизненный цикл связан с Activity, но имеет собственные этапы, включая создание и уничтожение View."],
["Какой метод обычно вызывается, когда Activity снова получает фокус и готова к взаимодействию?",["onResume()","onStop()","onDestroy()","onCreateOptionsMenu()"],0,"onResume() означает, что Activity находится на переднем плане и пользователь может взаимодействовать с ней."],
["Что обычно происходит, когда Activity полностью уходит с экрана в фон?",["Сразу обязательно вызывается onDestroy()","Вызывается onStop() после потери фокуса и onPause()","Вызывается onCreate() повторно","Система автоматически удаляет приложение"],1,"При потере фокуса обычно вызывается onPause(), а когда Activity перестаёт быть видимой — onStop(). Сам уход в фон не означает обязательное уничтожение."],
["Как правильно запустить вторую Activity из первой?",["Создать новый Thread и вызвать run()","Изменить AndroidManifest.xml во время работы","Создать Intent с целевым классом и вызвать startActivity()","Вызвать setContentView() для второго экрана"],2,"Для запуска Activity обычно создают явный Intent, указывают текущий Context и класс целевой Activity, затем вызывают startActivity()."],
["Что такое Intent?",["Только XML-файл разметки","Таблица базы данных","Обработчик нажатия кнопки","Объект-сообщение, описывающий действие и данные для взаимодействия компонентов"],3,"Intent используется для запуска компонентов и передачи действий/данных. Он бывает явным и неявным."],
["Чем Application Context отличается от Context Activity?",["Application Context живёт в течение процесса приложения и не привязан к одному экрану","Application Context существует только во время нажатия кнопки","Activity Context всегда живёт дольше приложения","Между ними нет различий"],0,"Activity Context связан с конкретным экраном и его темой. Application Context относится к приложению в целом и подходит для долгоживущих объектов, которым не нужен UI."],
["Что представляет собой класс R в Android-проекте?",["Главный класс для запуска Service","Автоматически генерируемый набор идентификаторов ресурсов","Класс для подключения к SQLite","Файл с настройками Gradle"],1,"R содержит ссылки на ресурсы: R.layout, R.string, R.drawable, R.id и другие. Его не редактируют вручную."],
["Для чего предназначен каталог res?",["Для хранения только Java-классов","Для хранения системных логов","Для хранения ресурсов: разметок, изображений, строк, цветов, меню и т.д.","Для хранения установочного APK"],2,"Каталог res содержит ресурсы приложения. Например, layout — разметки, drawable — графика, values — строки и значения, menu — XML-меню."],
["Что описывает XML-разметка пользовательского интерфейса?",["Алгоритм работы SQLite","Сетевой протокол приложения","Жизненный цикл Service","Дерево View и свойства элементов интерфейса"],3,"XML описывает элементы интерфейса, их вложенность, размеры и атрибуты. Логика обработки событий обычно находится в Java/Kotlin-коде."],
["Для чего в XML-элементе используются id, layout_width, layout_height и visibility?",["Для идентификации View, задания ширины, высоты и видимости","Для подключения библиотеки Gradle","Для чтения JSON-файла","Для запуска фонового потока"],0,"id позволяет обратиться к View, layout_width и layout_height задают размеры, visibility управляет отображением элемента."],
["Что означает значение wrap_content для размера View?",["Растянуть элемент на весь экран","Подобрать размер по содержимому элемента","Скрыть элемент","Установить размер 0 dp"],1,"wrap_content просит элемент занять столько места, сколько нужно его содержимому. match_parent растягивает его в пределах родителя."],
["Как обычно задают android:id элементу интерфейса в XML?",["android:id=\"button\"","android:id=\"@string/button\"","android:id=\"@+id/button\"","android:id=\"@drawable/button\""],2,"Запись @+id/button создаёт новый идентификатор ресурса, к которому затем можно обратиться, например через R.id.button."],
["В чём разница между margin и padding?",["Оба задают только цвет фона","Margin — внутренний отступ, padding — внешний","Margin задаёт размер текста, padding — размер картинки","Padding — внутренний отступ, margin — внешний отступ"],3,"Padding — расстояние от содержимого до границ самого View. Margin — расстояние снаружи View до соседних элементов или границ родителя."],
["Какой атрибут XML обычно задаёт фон элемента интерфейса?",["android:background","android:layout_weight","android:visibility","android:inputType"],0,"Фон View задаётся через android:background. В качестве значения можно использовать цвет или drawable-ресурс."],
["Что такое ViewGroup?",["Только текстовый элемент","Контейнер, который может содержать и размещать дочерние View","Файл конфигурации Gradle","Компонент для отправки уведомлений"],1,"ViewGroup — базовый тип контейнеров разметки. Он управляет расположением дочерних элементов, например LinearLayout или ConstraintLayout."],
["Как работает LinearLayout?",["Размещает элементы только поверх друг друга","Хранит данные в виде таблицы","Располагает дочерние элементы в одном направлении: вертикально или горизонтально","Автоматически создаёт отдельную Activity для каждого элемента"],2,"LinearLayout использует android:orientation со значениями vertical или horizontal. Также поддерживает layout_weight для распределения свободного места."],
["На чём основано позиционирование элементов в ConstraintLayout?",["Только на порядке объявления элементов в XML","Только на абсолютных координатах в пикселях","Только на вертикальной ориентации","На ограничениях (constraints), связывающих стороны элементов с другими элементами или родителем"],3,"ConstraintLayout размещает View с помощью связей сторон: например, start_toStartOf, top_toBottomOf. Для корректного положения обычно задают необходимые горизонтальные и вертикальные ограничения."],
["Для чего предназначен RecyclerView?",["Для эффективного отображения прокручиваемых списков с повторным использованием элементов","Для хранения строковых ресурсов","Для запуска системных служб","Для создания XML-меню"],0,"RecyclerView отображает большие или изменяющиеся наборы данных и повторно использует элементы, что помогает экономить ресурсы."],
["Какую роль выполняет Adapter в RecyclerView?",["Управляет разрешениями приложения","Связывает данные с элементами списка, создаёт и заполняет ViewHolder","Создаёт базу SQLite","Рисует системную строку состояния"],1,"Adapter создаёт ViewHolder, связывает данные с представлением и сообщает количество элементов через getItemCount()."],
["Какой набор соответствий методов и назначений правильный?",["findViewById() меняет текст; setText() запускает Activity; setOnClickListener() закрывает приложение","findViewById() создаёт файл; setText() подключает сеть; setOnClickListener() создаёт меню","findViewById() находит View по ID; setText() меняет текст; setOnClickListener() задаёт обработчик нажатия","Все три метода выполняют одинаковую задачу"],2,"findViewById() получает ссылку на элемент интерфейса, setText() меняет его текст, setOnClickListener() устанавливает реакцию на нажатие."],
["Какой метод используется для обработки долгого нажатия на View?",["setOnClickListener()","setText()","findViewById()","setOnLongClickListener()"],3,"setOnLongClickListener() обрабатывает долгое нажатие и возвращает boolean: true означает, что событие обработано."],
["Какой метод Activity обычно обрабатывает выбор пункта Options Menu?",["onOptionsItemSelected()","onCreateView()","doInBackground()","getItemCount()"],0,"onOptionsItemSelected() получает выбранный MenuItem. Само меню обычно создают/подключают через onCreateOptionsMenu()."],
["Что такое Toast?",["Постоянная запись в SQLite","Короткое всплывающее сообщение, которое автоматически исчезает","Системный канал уведомлений","Отдельный экран приложения"],1,"Toast подходит для краткой обратной связи, например «Сохранено». Это не то же самое, что системное Notification."],
["Для чего используют DialogFragment?",["Для выполнения SQL-запросов","Для создания RecyclerView","Для представления диалога как Fragment, управляемого FragmentManager","Для компиляции проекта"],2,"DialogFragment — фрагмент, предназначенный для отображения диалога. AlertDialog — класс построения самого диалогового окна."],
["Что важно помнить о Service?",["Каждый Service автоматически создаёт отдельный поток","Service всегда имеет собственный экран","Service предназначен только для хранения изображений","Service не имеет собственного UI, а его методы по умолчанию выполняются в главном потоке"],3,"Service — компонент без собственного интерфейса. Он сам по себе не создаёт рабочий поток; тяжёлую работу нужно выполнять отдельно. В лекции 27 важны onCreate(), onStartCommand(), onBind(), onDestroy()."],
["Какой метод BroadcastReceiver вызывается при получении подходящего broadcast?",["onReceive()","onCreateOptionsMenu()","onBind()","onUpgrade()"],0,"BroadcastReceiver принимает широковещательные сообщения. Основной callback обработки события — onReceive()."],
["Для чего нужен ContentProvider?",["Для отображения анимации","Для предоставления структурированных данных через стандартный интерфейс","Для настройки темы приложения","Для создания потока Thread"],1,"ContentProvider предоставляет данные другим компонентам/приложениям. Для обращения к нему используют ContentResolver и URI."],
["Что верно о Thread, Handler и AsyncTask?",["Thread — база данных, Handler — разметка, AsyncTask — разрешение","Все три класса предназначены только для рисования интерфейса","Thread выполняет код в отдельном потоке; Handler передаёт задачи через очередь потока; AsyncTask — устаревший механизм фоновых задач","Handler автоматически ускоряет любой SQL-запрос"],2,"Thread создаёт поток, Handler связан с Looper и очередью сообщений, AsyncTask раньше упрощал фоновую работу, но сейчас deprecated."],
["Где выполняется метод doInBackground() в AsyncTask?",["В главном UI-потоке","В XML-парсере","В AndroidManifest.xml","В фоновом потоке"],3,"doInBackground() выполняет фоновую работу. Результат обычно передаётся в onPostExecute(), который вызывается в UI-потоке."],
["Какое утверждение о HttpURLConnection верно?",["Он позволяет открыть HTTP-соединение и выполнить запрос, например GET или POST","Он предназначен для создания меню","Он хранит данные в SQLite","Он заменяет AndroidManifest.xml"],0,"HttpURLConnection используется для сетевого HTTP-взаимодействия. Запросы нужно выполнять не в главном UI-потоке, а ответ читать из потока."],
["Какой метод открывает внутренний файл приложения для чтения?",["openFileOutput()","openFileInput()","getItemCount()","startActivity()"],1,"openFileInput() открывает внутренний файл для чтения, openFileOutput() — для записи. В лекции 23 также рассматриваются fileList(), deleteFile(), getCacheDir() и getExternalFilesDir()."],
["Что такое SQLite?",["Облачный сервер для хранения изображений","Язык разметки Android","Встроенная реляционная база данных, которую приложение может использовать локально","Инструмент просмотра логов"],2,"SQLite — локальная реляционная БД. Она поддерживает таблицы и SQL-запросы и подходит для оффлайн-хранения данных."],
["Какие методы SQLiteOpenHelper имеют ключевое назначение при создании и обновлении базы?",["onStart() и onStop()","onResume() и onPause()","onBind() и onUnbind()","onCreate() и onUpgrade()"],3,"onCreate() вызывается при первом создании БД и обычно создаёт таблицы. onUpgrade() используется для изменения структуры при повышении версии."],
["Как обычно читают результат запроса SQLite в Android?",["Через Cursor, перемещаясь moveToFirst() и moveToNext()","Через NotificationManager","Через setOnClickListener()","Через AndroidManifest.xml"],0,"Cursor позволяет перемещаться по строкам результата. В лекции 24 указаны getCount(), moveToFirst(), moveToNext(), isAfterLast(), getString(), getLong()."],
["Для чего используется WebView?",["Для редактирования Gradle","Для отображения веб-страниц или HTML внутри Android-приложения","Для создания таблиц SQLite","Для запуска BroadcastReceiver"],1,"WebView показывает веб-контент внутри приложения. Для загрузки сайта используют loadUrl(), для HTML-строки — loadData()."],
["Что требуется для создания Notification на Android 8.0 и выше?",["Только вызов Toast.makeText()","Только создание Activity","Создать Notification Channel и построить уведомление","Добавить строку в strings.xml"],2,"Начиная с Android 8.0 уведомления приложения отправляются через каналы. Для Android 13+ также учитывается разрешение POST_NOTIFICATIONS."],
["Для чего используется Parcelable?",["Для создания XML-стилей","Для запуска Gradle","Для чтения Logcat","Для упаковки объекта и передачи его через Intent или Bundle"],3,"Parcelable — Android-механизм упаковки объектов для передачи между компонентами. В классе обычно реализуют writeToParcel() и CREATOR."],
["Что такое Gradle в Android-проекте?",["Система автоматизации сборки проекта и управления зависимостями","Компонент для показа уведомлений","Формат изображения","Класс для обработки касаний"],0,"Gradle автоматизирует сборку: компиляцию, обработку ресурсов, тестирование и создание APK/AAB."],
["Что обычно указывают в app/build.gradle?",["Только текст главного экрана","Плагины, SDK-параметры, настройки сборки и зависимости модуля","Только список контактов","Только системные разрешения пользователя во время запуска"],1,"Файл Gradle модуля задаёт параметры сборки, SDK и подключаемые библиотеки. Например, implementation добавляет зависимость."],
["Где обычно хранят строковые ресурсы и стили приложения?",["Строки в drawable, стили в layout","Оба вида данных только в AndroidManifest.xml","Строки и стили — в ресурсах каталога res/values","В каталоге .git"],2,"Строковые ресурсы обычно хранятся в res/values/strings.xml, стили — в res/values/styles.xml (или темах в themes.xml)."],
["Как правильно различить strings.xml и styles.xml?",["strings.xml хранит изображения, styles.xml — SQL-запросы","strings.xml запускает Activity, styles.xml запускает Service","Оба файла предназначены только для меню","strings.xml хранит текстовые ресурсы, styles.xml — оформление и наборы атрибутов"],3,"strings.xml содержит строки, которые можно локализовать. styles.xml задаёт оформление элементов и может переиспользоваться."],
["Как обычно добавляют новый пункт Options Menu?",["Добавляют item в XML-файл меню и обрабатывают его выбор в onOptionsItemSelected()","Добавляют новую таблицу SQLite","Создают новый Thread","Изменяют файл strings.xml вместо меню"],0,"Пункты меню описывают элементами <item> в res/menu, меню подключают через inflate(), выбор обрабатывают в onOptionsItemSelected()."],
["Для чего нужен Logcat?",["Для создания APK","Для просмотра системных сообщений, логов и ошибок приложения","Для хранения изображений","Для изменения ориентации экрана"],1,"Logcat помогает отлаживать приложение. Например, Log.d() выводит Debug, Log.i() — Info, Log.e() — Error."],
["Что обычно делает Activity при настройке пользовательского интерфейса?",["Создаёт SQL-таблицы вместо SQLiteOpenHelper","Запускает Gradle синхронизацию при каждом нажатии","Загружает разметку, находит View и назначает обработчики событий","Обязательно запускает отдельный процесс для каждой кнопки"],2,"Activity связывает экран и логику: setContentView() загружает XML, findViewById() находит элементы, listeners обрабатывают действия."],
["Как обычно организовано взаимодействие Activity и Fragment?",["Fragment запускает Gradle, а Activity только хранит строки","Activity и Fragment — одно и то же","Fragment не может содержать интерфейс","Activity может служить контейнером, а Fragment добавляют/заменяют через FragmentManager и FragmentTransaction"],3,"Activity может размещать один или несколько Fragment. FragmentManager управляет ими, а FragmentTransaction описывает add/replace/remove и завершается commit()."],
["Где находятся исходный код, ресурсы и манифест Android-модуля?",["В app/src/main: java или kotlin, res и AndroidManifest.xml","Только в папке .git","Только в build/outputs","Внутри strings.xml"],0,"Типичная структура модуля: app/src/main/java или kotlin — исходный код, res — ресурсы, AndroidManifest.xml — декларация приложения."],
["Какой набор этапов наиболее полно описывает разработку приложения?",["Только написать код и сразу опубликовать","Проанализировать требования, спроектировать UI, реализовать логику и данные, протестировать, исправить ошибки и собрать приложение","Сначала удалить манифест, затем создать APK","Только нарисовать интерфейс в XML"],1,"Разработка включает анализ требований, проектирование, реализацию, работу с данными, тестирование/отладку и сборку. Важны удобство, надёжность, производительность и безопасность."]
];

// Итоговый тест использует те же предметные вопросы, что и тематические проверки.
const finalExamQuestions = teacherQuizQuestions.map(q => [q.q, q.opts, q.opts.indexOf(q.a), q.why]);

(function initFinalExam(){
 const nav=document.getElementById("globalNav");
 const main=document.querySelector("main");
 if(!nav||!main)return;
 nav.innerHTML='<div class="nav-group">ПРОВЕРКА ЗНАНИЙ</div><button class="nav-item final-nav-item" id="finalExamNav"><span class="num">50</span><span>Итоговый экзамен</span></button>';
 const section=document.createElement("section");
 section.id="finalExam";
 section.className="hidden final-exam";
 section.innerHTML='<div class="eyebrow">ПРОВЕРКА ПО ОФИЦИАЛЬНОМУ СПИСКУ</div><div class="final-head"><div><h1>Итоговый экзамен</h1><p class="lead">50 вопросов — по одному на каждую тему из PDF. Выбери один ответ, переходи между заданиями и отправь работу в конце.</p></div><div class="final-count"><b id="finalAnswered">0 / 50</b><span>отвечено</span></div></div><div class="final-progress"><i id="finalProgress"></i></div><div class="final-layout"><aside class="final-map"><b>Номера вопросов</b><div id="finalQuestionMap"></div><p>Серый — без ответа. Синий — выбран ответ. Зелёный — верно после проверки, красный — ошибка.</p></aside><div class="final-work"><div id="finalQuestionCard"></div><div class="final-controls"><button class="secondary" id="finalPrev">← Назад</button><span id="finalPosition">Вопрос 1 из 50</span><button class="primary" id="finalNext">Далее →</button></div><div class="final-submit-wrap"><button class="primary" id="finalSubmit">Завершить и проверить тест</button><button class="secondary hidden" id="finalRetake">Пройти заново</button></div><div id="finalResult" class="hidden"></div></div></div>';
 main.appendChild(section);
 const landing=document.querySelector(".welcome .welcome-actions");
 if(landing){const btn=document.createElement("button");btn.className="secondary";btn.id="finalExamStart";btn.textContent="Пройти итоговый тест · 50 вопросов";landing.appendChild(btn);}
 const footer=document.querySelector(".lesson-footer");
 if(footer){const btn=document.createElement("button");btn.className="secondary final-footer-btn";btn.id="finalExamFooter";btn.textContent="Итоговый тест →";footer.insertBefore(btn,footer.lastElementChild);}
 const stateKey="androidFinalExamV3";
 let saved={};try{saved=JSON.parse(localStorage.getItem(stateKey)||"{}")}catch(e){saved={}}
 let current=0,submitted=!!saved.submitted,answers=saved.answers||{};
 const $=id=>document.getElementById(id);
 function persist(){localStorage.setItem(stateKey,JSON.stringify({answers,submitted}));}
 function answeredCount(){return Object.keys(answers).filter(k=>answers[k]!==undefined&&answers[k]!==null).length;}
 function openExam(){
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("lesson").classList.add("hidden");
  document.getElementById("plants").classList.add("hidden");
  section.classList.remove("hidden");
  document.getElementById("crumbTitle").textContent="Итоговый экзамен";
  render();
  window.scrollTo({top:0,behavior:"smooth"});
 }
 function renderMap(){
  $("finalQuestionMap").innerHTML=finalExamQuestions.map((q,i)=>{
   let cls=answers[i]===undefined?"": "answered";
   if(submitted)cls=answers[i]===q[2]?"right":"wrong";
   return '<button class="final-map-number '+cls+(i===current?' current':'')+'" data-final-index="'+i+'">'+(i+1)+'</button>';
  }).join("");
  $("finalQuestionMap").querySelectorAll("[data-final-index]").forEach(b=>b.onclick=()=>{current=+b.dataset.finalIndex;render()});
 }
 function render(){
  const q=finalExamQuestions[current],selected=answers[current];
  $("finalAnswered").textContent=answeredCount()+" / 50";
  $("finalProgress").style.width=(answeredCount()/50*100)+"%";
  $("finalPosition").textContent="Вопрос "+(current+1)+" из 50";
  $("finalPrev").disabled=current===0;
  $("finalNext").disabled=current===49||submitted;
  $("finalSubmit").classList.toggle("hidden",submitted);
  $("finalRetake").classList.toggle("hidden",!submitted);
  $("finalQuestionCard").innerHTML='<div class="final-q-meta">ВОПРОС '+String(current+1).padStart(2,"0")+' / 50 · ТЕМА '+String(current+1).padStart(2,"0")+'</div><h2>'+q[0]+'</h2><div class="final-options">'+q[1].map((opt,i)=>{
   const chosen=selected===i,correct=submitted&&i===q[2],wrong=submitted&&chosen&&i!==q[2];
   return '<button class="final-option '+(chosen?'selected ':'')+(correct?'correct ':'')+(wrong?'incorrect':'')+'" data-final-answer="'+i+'" '+(submitted?'disabled':'')+'><span class="final-letter">'+String.fromCharCode(65+i)+'</span><span>'+opt+'</span><span class="final-option-mark">'+(correct?'✓':wrong?'×':chosen?'●':'')+'</span></button>';
  }).join("")+'</div>'+(submitted?'<div class="final-explanation"><b>'+(selected===q[2]?'Правильно':'Правильный ответ: '+q[1][q[2]])+'</b><p>'+q[3]+'</p></div>':'<p class="final-hint">Выбери один вариант. После проверки появится объяснение правильного ответа.</p>');
  $("finalQuestionCard").querySelectorAll("[data-final-answer]").forEach(b=>b.onclick=()=>{if(submitted)return;answers[current]=+b.dataset.finalAnswer;persist();render()});
  renderMap();
  $("finalResult").classList.toggle("hidden",!submitted);
  if(submitted)renderResult();
 }
 function renderResult(){
  const score=finalExamQuestions.filter((q,i)=>answers[i]===q[2]).length;
  const percent=Math.round(score/50*100);
  const wrong=finalExamQuestions.map((q,i)=>({q,i})).filter(x=>answers[x.i]!==x.q[2]);
  $("finalResult").innerHTML='<div class="final-score"><div class="final-score-number">'+score+'<small> / 50</small></div><div><h2>'+ (percent>=90?'Отличный результат':percent>=75?'Хорошая подготовка':percent>=60?'Есть основа, но нужно повторить':'Нужно ещё потренироваться')+'</h2><p>'+percent+'% правильных ответов</p></div></div><div class="final-result-track"><i style="width:'+percent+'%"></i></div><h3>Темы, которые стоит повторить</h3>'+(wrong.length?'<div class="final-mistakes">'+wrong.map(x=>'<button data-review="'+x.i+'"><span>Вопрос '+(x.i+1)+'</span><b>'+x.q[0]+'</b><small>Посмотреть разбор →</small></button>').join("")+'</div>':'<p>Ошибок нет. Отличная работа — повтори сложные темы перед экзаменом.</p>')+'<p class="muted">Результат сохранён в этом браузере. Можно открыть любой вопрос слева и посмотреть объяснение.</p>';
  $("finalResult").querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>{current=+b.dataset.review;render();$("finalQuestionCard").scrollIntoView({behavior:"smooth",block:"start"})});
 }
 $("finalExamNav").onclick=openExam;
 ["finalExamStart","finalExamFooter"].forEach(id=>{const b=$(id);if(b)b.onclick=openExam});
 // Если пользователь возвращается к урокам или практическому заданию, закрываем режим итогового теста.
 document.addEventListener("click",event=>{
  if(event.target.closest("[data-topic],#practicalNavBtn,#startBtn,#plantBtn,#backLessons")){
   section.classList.add("hidden");
  }
 });
 $("finalPrev").onclick=()=>{current=Math.max(0,current-1);render()};
 $("finalNext").onclick=()=>{current=Math.min(49,current+1);render()};
 $("finalSubmit").onclick=()=>{
  const unanswered=50-answeredCount();
  if(unanswered&&!confirm("Осталось без ответа: "+unanswered+". Всё равно завершить тест?"))return;
  submitted=true;persist();render();
  $("finalResult").scrollIntoView({behavior:"smooth",block:"start"});
 };
 $("finalRetake").onclick=()=>{
  if(!confirm("Сбросить ответы и пройти все 50 вопросов заново?"))return;
  answers={};submitted=false;current=0;persist();render();
 };
 // Переход к итоговому тесту доступен из боковой навигации и с главной страницы.
})();
