const groups = [
["Основы Android и компоненты",0,9],["Ресурсы и интерфейс",10,19],["Списки и взаимодействие",20,26],["Компоненты и фоновые задачи",27,32],["Данные, сеть и хранение",33,39],["Сборка, ресурсы и отладка",40,49]
];
const $ = id => document.getElementById(id);
const state = JSON.parse(localStorage.getItem("androidExamProgress") || "{}");
let current = 0, currentTab = "theory", quizAnswers = {}, matchAnswers = {};
const save = () => localStorage.setItem("androidExamProgress", JSON.stringify(state));
// Версия 2: старые ответы были построены из ошибочных фрагментов памятки.
// Сбрасываем только результаты теста/соотнесения, сохраняя текст кода и чек-лист.
if(localStorage.getItem("androidQuizVersion")!=="2"){
 Object.keys(state).forEach(k=>{if(state[k]&&typeof state[k]==="object"){delete state[k].quizAnswers;delete state[k].matchAnswers;delete state[k].match;delete state[k].done;}});
 localStorage.setItem("androidQuizVersion","2");save();
}
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function progressCount(){return Object.values(state).filter(x=>x&&x.done).length}
function updateProgress(){
 const n=progressCount(), pct=Math.round(n/topics.length*100);
 $("progressText").textContent=pct+"%"; $("progressBar").style.width=pct+"%"; $("doneText").textContent=n+" из "+topics.length+" тем изучено";
}
function buildNav(){
 let html="";
 groups.forEach(([name,a,b])=>{
  html+=`<div class="nav-group">${name}</div>`;
  for(let i=a;i<=b;i++){const t=topics[i];html+=`<button class="nav-item ${i===current?'active':''} ${state[i]?.done?'done':''}" data-topic="${i}"><span class="num">${state[i]?.done?'✓':String(i+1).padStart(2,'0')}</span><span>${esc(t[0])}</span></button>`}
 });
 // Отдельный вход в практический экзамен — не входит в нумерацию 50 тем.
 html+=`<div class="nav-group practical-nav-caption">ПРАКТИКА</div><button class="nav-item practical-nav-item" id="practicalNavBtn" type="button"><span class="num">★</span><span>Практический экзамен</span></button>`;
 $("topicNav").innerHTML=html;
 $("topicNav").querySelectorAll("[data-topic]").forEach(b=>b.onclick=()=>{openTopic(+b.dataset.topic);if(window.innerWidth<=800)$("sidebar").classList.add("closed")});
 const practicalBtn=$("practicalNavBtn");
 if(practicalBtn) practicalBtn.onclick=()=>{showPlants();if(window.innerWidth<=800)$("sidebar").classList.add("closed")};
 updateProgress();
}
function showPage(which){
 $("welcome").classList.toggle("hidden",which!=="welcome");
 $("lesson").classList.toggle("hidden",which!=="lesson");
 $("plants").classList.toggle("hidden",which!=="plants");
}
function openTopic(i){
 current=Math.max(0,Math.min(topics.length-1,i));quizAnswers={...(state[current]?.quizAnswers||{})};matchAnswers={...(state[current]?.matchAnswers||{})};currentTab="theory";
 showPage("lesson");const t=topics[current];
 $("crumbTitle").textContent=t[0];$("topicNumber").textContent="ТЕМА "+String(current+1).padStart(2,"0")+" / 50";
 $("topicTitle").textContent=t[0];$("topicLead").textContent="Разберём смысл, практическое применение и то, что важно объяснить преподавателю.";
 $("topicStatus").textContent=state[current]?.done?"Изучено":"В процессе";$("topicStatus").classList.toggle("done",!!state[current]?.done);
 $("footerCount").textContent=(current+1)+" / 50";
 $("prevBtn").disabled=current===0;$("nextBtn").textContent=current===49?"К завершению →":"Следующая тема →";
 document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab==="theory"));
 renderTheory(t);renderQuiz(t);renderMatch(t);renderCode(t);switchTab("theory");buildNav();checkDone();
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderTheory(t){
 const [title,theory,analogy,key,task,sample,required]=t;
 $("tab-theory").innerHTML=`
 <article class="theory-card"><div class="q-meta">СУТЬ ТЕМЫ</div><h3>Что это и зачем нужно</h3><p>${esc(theory)}</p></article>
 <article class="theory-card"><div class="analogy"><b>АНАЛОГИЯ ДЛЯ ЗАПОМИНАНИЯ</b><p>${esc(analogy)}</p></div><div class="remember"><b>Главное, что стоит запомнить</b><br>${esc(key)}</div></article>
 <article class="theory-card"><h3>Как объяснить на экзамене</h3><p>Начни с назначения: какую задачу решает эта технология. Затем назови основные элементы и объясни, как они связаны между собой. В конце приведи небольшой пример из приложения для растений. Не ограничивайся названием класса — объясни, почему он нужен и когда его используют.</p></article>
 <div class="info-card"><p><b>Проверка понимания:</b> попробуй своими словами объяснить тему за 30–40 секунд, не подглядывая в текст. Если получается — переходи к заданиям.</p></div>
 <button class="primary" onclick="switchTab('quiz')">Перейти к тесту →</button>`;
}
function getQuiz(t){
 const currentTerms=getMatches(t);
 const allTerms=topics.flatMap(topic=>getMatches(topic));
 const uniqueTerms=[...new Map(allTerms.map(x=>[x.term.toLowerCase(),x])).values()];
 const questions=[];
 currentTerms.forEach((item,index)=>{
   const distractors=currentTerms.filter(x=>x.term.toLowerCase()!==item.term.toLowerCase()).map(x=>x.term);
   for(let step=0;step<uniqueTerms.length&&distractors.length<3;step++){
     const candidate=uniqueTerms[(current*5+index*9+step)%uniqueTerms.length];
     if(candidate.term.toLowerCase()!==item.term.toLowerCase()&&!distractors.some(x=>x.toLowerCase()===candidate.term.toLowerCase()))distractors.push(candidate.term);
   }
   const options=shuffle([item.term,...distractors.slice(0,3)]);
   if(options.length===4)questions.push({q:"Какой термин соответствует описанию: «"+item.def+"»?",a:item.term,opts:options,why:item.term+" — "+item.def});
 });
 return questions;
}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function renderQuiz(t){
 const qs=getQuiz(t);
 $("tab-quiz").innerHTML=`<div class="test-summary"><span>Проверка понятий · ${qs.length} вопросов</span><b id="quizScore">0 / ${qs.length}</b></div><p class="muted">Прочитай описание и выбери соответствующий термин. Все варианты относятся к Android; после ответа появится пояснение.</p>`+qs.map((q,i)=>`<div class="question-card" data-q="${i}"><div class="q-meta">ВОПРОС ${i+1} ИЗ ${qs.length}</div><h3>${esc(q.q)}</h3><div class="answers">${q.opts.map(o=>`<button class="answer" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}</div><div class="feedback hidden"></div></div>`).join("");
 $("tab-quiz").querySelectorAll(".question-card").forEach((card,i)=>{
  const q=qs[i];if(quizAnswers[i]!==undefined){card.querySelectorAll(".answer").forEach(x=>{if(x.dataset.answer===q.a)x.classList.add("correct");if(x.dataset.answer===quizAnswers[i]&&quizAnswers[i]!==q.a)x.classList.add("wrong")});const fb=card.querySelector(".feedback");fb.classList.remove("hidden");fb.textContent=(quizAnswers[i]===q.a?"Верно. ":"Не совсем. Правильный ответ: "+q.a+". ")+q.why;}card.querySelectorAll(".answer").forEach(btn=>btn.onclick=()=>{
   card.querySelectorAll(".answer").forEach(x=>{x.classList.remove("correct","wrong");x.disabled=false});
   btn.classList.add(btn.dataset.answer===q.a?"correct":"wrong");
   card.querySelectorAll(".answer").forEach(x=>{if(x.dataset.answer===q.a)x.classList.add("correct")});
   const fb=card.querySelector(".feedback");fb.classList.remove("hidden");fb.textContent=(btn.dataset.answer===q.a?"Верно. ":"Не совсем. Правильный ответ: "+q.a+". ")+q.why;
   quizAnswers[i]=btn.dataset.answer;state[current]={...(state[current]||{}),quizAnswers:{...quizAnswers}};save(); $("quizScore").textContent=qs.filter((x,n)=>quizAnswers[n]===x.a).length+" / "+qs.length;checkDone();
  });
 });
 $("quizScore").textContent=qs.filter((x,n)=>quizAnswers[n]===x.a).length+" / "+qs.length;
}
function getMatches(t){
 const terms=(t[4]||"").split(",").map(x=>x.trim()).filter(Boolean).slice(0,4);
 const dictionary={
 "Activity":"Компонент, представляющий отдельный экран приложения и управляющий его пользовательским сценарием.",
 "Service":"Компонент для выполнения операций без собственного пользовательского интерфейса; сам по себе не создаёт отдельный поток.",
 "BroadcastReceiver":"Компонент, который принимает и обрабатывает широковещательные сообщения системы или приложений.",
 "ContentProvider":"Компонент, который предоставляет структурированные данные другим приложениям через установленный контракт.",
 "Intent":"Объект-сообщение, описывающий действие и, при необходимости, получателя и передаваемые данные.",
 "Context":"Доступ к ресурсам, системным службам и операциям среды Android.",
 "Fragment":"Переиспользуемая часть интерфейса, размещаемая внутри Activity.",
 "RecyclerView":"Компонент для эффективного отображения больших или изменяющихся списков с повторным использованием View.",
 "Adapter":"Связывает набор данных с элементами RecyclerView и заполняет ViewHolder.",
 "ViewHolder":"Хранит ссылки на элементы одной строки списка, чтобы не искать их заново при прокрутке.",
 "LayoutManager":"Определяет, как RecyclerView размещает элементы: списком, сеткой или другим способом.",
 "SQLite":"Встроенная реляционная база данных для локального хранения данных на устройстве.",
 "SQLiteOpenHelper":"Помощник для создания базы SQLite и обновления её схемы между версиями.",
 "Cursor":"Указатель на строки результата SQL-запроса, по которому читают значения столбцов.",
 "WebView":"Элемент интерфейса, который отображает веб-страницы или HTML внутри приложения.",
 "Toast":"Короткое автоматически исчезающее сообщение, не требующее ответа пользователя.",
 "AlertDialog":"Диалог для показа сообщения, подтверждения или выбора действия.",
 "DialogFragment":"Фрагмент, который управляет диалоговым окном с учётом жизненного цикла.",
 "AsyncTask":"Устаревший API для выполнения фоновой операции и передачи результата обратно в UI-поток.",
 "Thread":"Отдельный поток выполнения, позволяющий не блокировать главный поток интерфейса.",
 "Handler":"Механизм отправки сообщений и Runnable в очередь потока с соответствующим Looper.",
 "HttpURLConnection":"Класс для настройки HTTP-соединения, отправки запроса и чтения ответа сервера.",
 "Parcelable":"Android-механизм упаковки объекта для передачи через Bundle, Intent или IPC.",
 "Gradle":"Система автоматизации сборки, которая компилирует код, обрабатывает ресурсы и собирает приложение.",
 "Logcat":"Инструмент просмотра сообщений приложения и системы, включая ошибки и stack trace.",
 "XML":"Формат разметки, описывающий дерево View и свойства элементов интерфейса.",
 "ViewGroup":"Контейнер, который содержит дочерние View и определяет правила их размещения.",
 "LinearLayout":"Контейнер, который последовательно размещает дочерние элементы по вертикали или горизонтали.",
 "ConstraintLayout":"Контейнер, который позиционирует элементы с помощью ограничений относительно родителя и соседних View.",
 "match_parent":"Режим размера, при котором View занимает доступное пространство родителя.",
 "wrap_content":"Режим размера, при котором View занимает место, необходимое для своего содержимого.",
 "android:id":"Идентификатор View, по которому элемент можно найти в разметке или коде.",
 "layout_margin":"Внешний отступ элемента от соседей и границ родительского контейнера.",
 "padding":"Внутренний отступ между границей View и его содержимым.",
 "R.layout":"Сгенерированный идентификатор XML-разметки из каталога res/layout.",
 "R.string":"Сгенерированный идентификатор строкового ресурса из values/strings.xml.",
 "NotificationChannel":"Канал уведомлений, задающий категорию и настройки уведомлений на Android 8.0 и новее.",
 "NotificationManager":"Системная служба, через которую приложение публикует и отменяет уведомления.",
 "PendingIntent":"Токен, позволяющий другой части системы выполнить заранее подготовленное действие от имени приложения.",
 "WorkManager":"Библиотека для надёжного выполнения отложенной и периодической фоновой работы.",
 "onCreate()":"Callback начальной настройки компонента или создания таблиц базы данных.",
 "onPause()":"Callback, вызываемый, когда Activity теряет фокус и переходит в менее активное состояние.",
 "onResume()":"Callback, после которого Activity находится на переднем плане и готова к взаимодействию.",
 "onDestroy()":"Callback перед уничтожением экземпляра компонента; не гарантирован при убийстве процесса.",
 "findViewById":"Метод поиска элемента интерфейса по его идентификатору.",
 "setOnClickListener":"Назначает обработчик короткого нажатия на View.",
 "setText":"Меняет отображаемый текст TextView или EditText.",
 "doInBackground()":"Метод старого AsyncTask, выполнявшийся в фоновом потоке.",
 "onPostExecute()":"Метод AsyncTask, получавший результат после фоновой операции на UI-потоке.",
 "getReadableDatabase()":"Открывает SQLite-базу для чтения; при необходимости может создать её.",
 "onUpgrade()":"Callback SQLiteOpenHelper для миграции структуры базы при изменении версии.",
"AndroidManifest.xml":"Файл, в котором объявляют компоненты приложения, запрашиваемые разрешения и основные параметры для системы Android.",
"application":"Корневой элемент манифеста для настроек приложения и объявления его компонентов.",
"activity":"Элемент AndroidManifest.xml, которым объявляют конкретный экран приложения.",
"uses-permission":"Элемент манифеста, которым приложение запрашивает системное разрешение.",
"onCreate":"Callback, который вызывается при создании Activity и используется для начальной настройки.",
"onStart":"Callback, после которого Activity становится видимой пользователю.",
"onResume":"Callback, после которого Activity готова к взаимодействию с пользователем.",
"onPause":"Callback, который вызывается при потере Activity фокуса.",
"onViewCreated()":"Callback Fragment, который вызывается после создания его View и подходит для настройки элементов интерфейса.",
"onDestroyView()":"Callback Fragment, который вызывается при уничтожении его иерархии View.",
"ACTION_SEND":"Действие Intent для передачи текста или другого содержимого в совместимое приложение.",
"putExtra()":"Метод добавления дополнительных данных в Intent по ключу.",
"startActivity()":"Метод запуска Activity с помощью переданного Intent.",
"applicationContext":"Контекст всего приложения, который не привязан к конкретному экрану Activity.",
"getSystemService()":"Метод получения системной службы Android, например службы уведомлений.",
"res/layout":"Каталог XML-файлов, описывающих расположение элементов интерфейса.",
"drawable":"Каталог изображений и графических XML-ресурсов приложения.",
"mipmap":"Каталог ресурсов значка запуска приложения.",
"values":"Каталог XML-ресурсов со строками, цветами, размерами и стилями.",
"@+id":"XML-синтаксис создания нового идентификатора элемента интерфейса.",
"R.id":"Сгенерированный идентификатор View, объявленного в ресурсах.",
"dp":"Независимая от плотности единица измерения размеров интерфейса Android.",
"android:background":"XML-атрибут или свойство, задающее фон элемента интерфейса.",
"color":"Ресурс или значение цвета, которое можно применять к фону и другим элементам.",
"orientation":"Параметр LinearLayout, задающий вертикальное или горизонтальное направление размещения дочерних View.",
"layout_weight":"Параметр LinearLayout, распределяющий свободное место между дочерними элементами пропорционально их весам.",
"constraintStart_toStartOf":"Ограничение ConstraintLayout, связывающее начальную сторону View с начальной стороной другого элемента или родителя.",
"constraintTop_toBottomOf":"Ограничение ConstraintLayout, размещающее верхнюю сторону View относительно нижней стороны другого элемента.",
"onCreateViewHolder":"Метод Adapter, который создаёт ViewHolder для элемента списка.",
"onBindViewHolder":"Метод Adapter, который связывает данные конкретной позиции с ViewHolder.",
"getItemCount":"Метод Adapter, возвращающий количество элементов набора данных.",
"notifyItemChanged":"Метод Adapter, сообщающий RecyclerView об изменении элемента на указанной позиции.",
"setOnLongClickListener":"Метод назначения обработчика длительного нажатия на View.",
"onCreateOptionsMenu":"Callback Activity, в котором создают или подключают меню приложения.",
"onOptionsItemSelected":"Callback обработки выбора пункта меню по его идентификатору.",
"MenuInflater":"Объект, который создаёт меню из XML-ресурса.",
"makeText()":"Метод Toast для создания короткого текстового сообщения с указанием контекста и длительности.",
"show()":"Метод отображения подготовленного Toast или диалогового окна.",
"FragmentManager":"Компонент, который управляет добавлением, удалением и состоянием Fragment.",
"onStartCommand()":"Callback Service, вызываемый при поступлении запроса на запуск сервиса.",
"startForeground()":"Метод перевода Service в режим foreground с обязательным системным уведомлением.",
"WorkManager":"Библиотека AndroidX для надёжной отложенной и периодической фоновой работы.",
"onReceive()":"Callback BroadcastReceiver, который вызывается при получении broadcast-сообщения.",
"registerReceiver()":"Метод динамической регистрации BroadcastReceiver для получения выбранных событий.",
"ContentResolver":"Клиентский интерфейс приложения для обращения к данным через ContentProvider.",
"URI":"Идентификатор ресурса или набора данных, к которому обращаются через ContentProvider.",
"query()":"Метод запроса данных у ContentProvider или базы данных с заданными параметрами.",
"Thread":"Отдельный поток выполнения, позволяющий вынести работу из главного UI-потока.",
"Executor":"Интерфейс для запуска задач с управлением выполнением, часто через пул потоков.",
"AsyncTask":"Устаревший Android API, который связывал фоновую операцию с callback-методами UI-потока.",
"onPreExecute()":"Callback AsyncTask, который выполнялся перед фоновой операцией в UI-потоке.",
"onPostExecute()":"Callback AsyncTask, который получал результат фоновой операции в UI-потоке.",
"URL":"Объект адреса сетевого ресурса, к которому приложение может открыть соединение.",
"getResponseCode()":"Метод HttpURLConnection, возвращающий HTTP-код ответа сервера.",
"InputStream":"Поток для последовательного чтения байтов из файла, сети или другого источника.",
"openFileOutput()":"Метод Context для создания или открытия файла во внутреннем хранилище приложения для записи.",
"filesDir":"Каталог внутреннего хранилища файлов, принадлежащий приложению.",
"OutputStream":"Поток для последовательной записи байтов в файл или другой получатель.",
"SQLiteDatabase":"Класс для выполнения операций чтения и изменения локальной базы SQLite.",
"INSERT":"SQL-команда добавления новой строки в таблицу.",
"SELECT":"SQL-команда выборки данных из таблицы.",
"UPDATE":"SQL-команда изменения значений в существующих строках таблицы.",
"rawQuery()":"Метод SQLiteDatabase для выполнения SQL-запроса, заданного строкой.",
"loadUrl()":"Метод WebView для загрузки веб-страницы по указанному адресу.",
"WebSettings":"Объект настроек WebView, управляющий параметрами отображения веб-контента.",
"INTERNET":"Разрешение AndroidManifest.xml, позволяющее приложению открывать сетевые соединения.",
"NotificationCompat":"Класс библиотеки AndroidX для построения уведомлений с поддержкой разных версий Android.",
"Parcel":"Контейнер Android для упаковки и распаковки данных при передаче объектов.",
"Bundle":"Контейнер пар ключ-значение для передачи небольших порций данных между компонентами.",
"@Parcelize":"Аннотация Kotlin, с которой плагин Parcelize генерирует реализацию Parcelable.",
"Android Gradle Plugin":"Плагин Gradle, который добавляет задачи и настройки сборки Android-приложений.",
"build":"Задача Gradle, запускающая этапы сборки проекта или модуля.",
"APK":"Установочный пакет Android-приложения.",
"build.gradle":"Файл конфигурации Gradle, задающий параметры сборки и зависимости проекта или модуля.",
"plugins":"Блок Gradle, в котором подключают плагины сборки.",
"android":"Блок Gradle-конфигурации Android-модуля: SDK, варианты сборки и другие параметры.",
"dependencies":"Блок Gradle, в котором объявляют библиотеки и модули, необходимые проекту.",
"strings.xml":"XML-файл в values, в котором хранят строковые ресурсы приложения.",
"colors.xml":"XML-файл в values, в котором хранят именованные значения цветов.",
"getString()":"Метод Context для получения строкового ресурса по его идентификатору.",
"style":"Набор визуальных атрибутов, который можно применять к View.",
"theme":"Набор общих визуальных настроек приложения или окна.",
"res/menu":"Каталог XML-ресурсов, в котором описывают меню приложения.",
"itemId":"Идентификатор пункта меню, по которому обработчик определяет выбранное действие.",
"Log.d()":"Метод Log для записи отладочного сообщения в Logcat.",
"Log.e()":"Метод Log для записи сообщения об ошибке в Logcat.",
"stack trace":"Последовательность вызовов методов, помогающая найти место возникновения исключения.",
"setContentView()":"Метод Activity, который устанавливает разметку пользовательского интерфейса.",
"listener":"Объект-обработчик, который реагирует на событие интерфейса, например нажатие.",
"FragmentTransaction":"Набор операций для добавления, замены или удаления Fragment через FragmentManager.",
"ViewModel":"Компонент архитектуры AndroidX для хранения данных интерфейса при изменениях конфигурации.",
"app/src/main":"Каталог исходного набора Android-модуля, в котором находятся код, ресурсы и манифест.",
"java или kotlin":"Каталог исходного кода, содержащий классы и логику приложения на Java или Kotlin.",
"res":"Каталог ресурсов Android-приложения: разметки, изображения, строки, цвета и другие файлы.",
"требования":"Ожидаемые функции и ограничения, которым должно соответствовать разрабатываемое приложение.",
"UI":"Пользовательский интерфейс, через который человек видит информацию и взаимодействует с приложением.",
"данные":"Информация приложения, которую нужно получать, обрабатывать, передавать или сохранять.",
"жизненный цикл":"Последовательность состояний и callback-методов, через которые проходит компонент Android."
 };
 const defs=terms.map(term=>{
   if(dictionary[term])return dictionary[term];
   const sources=[t[1],t[2],t[3],t[5]||""].filter(Boolean);
   const sentences=sources.flatMap(value=>value.split(/(?<=[.!?])\s+|\n+/));
   const needle=term.toLowerCase();
   const sentence=sentences.find(value=>value.toLowerCase().includes(needle));
   if(sentence){
     const at=sentence.toLowerCase().indexOf(needle);
     const masked=sentence.slice(0,at)+"этот термин"+sentence.slice(at+term.length);
     return masked.replace(/этот термин\(\)/g,"этот метод");
   }
   return "В теоретическом описании этой темы рассматривается назначение данного элемента Android и его связь с другими компонентами.";
 });
 return terms.map((term,i)=>({term,def:defs[i]||t[1]}));
}
function renderMatch(t){
 const m=getMatches(t),base=m.map(x=>x.def),shift=m.length?(current+1)%m.length:0,opts=base.slice(shift).concat(base.slice(0,shift));
 $("tab-match").innerHTML=`<div class="theory-card"><h3>Соедини термин и объяснение</h3><p>Для каждого понятия выбери подходящее описание. Варианты перемешаны.</p>${m.map((x,i)=>`<div class="match-row"><label><b>${esc(x.term)}</b></label><select data-match="${i}" value="${matchAnswers[i]??''}"><option value="">Выбери определение…</option>${opts.map((d,j)=>`<option value="${j}" ${String(matchAnswers[i])===String(j)?'selected':''}>${esc(d.slice(0,105))}${d.length>105?'…':''}</option>`).join("")}</select></div>`).join("")}<div class="code-actions"><button class="primary" id="checkMatch">Проверить соответствия</button><span id="matchResult" class="feedback"></span></div></div>`;
 $("tab-match").querySelectorAll('[data-match]').forEach(sel=>sel.onchange=()=>{matchAnswers[sel.dataset.match]=sel.value;state[current]={...(state[current]||{}),matchAnswers:{...matchAnswers}};save()});
 $("checkMatch").onclick=()=>{let score=0;m.forEach((x,i)=>{const v=$("tab-match").querySelector('[data-match="'+i+'"]').value;if(v!==""&&opts[+v]===x.def)score++});$("matchResult").textContent="Результат: "+score+" из "+m.length+". "+(score===m.length?"Отлично!":"Посмотри на смысл терминов в теории.");if(score===m.length){state[current]={...(state[current]||{}),match:true};save();checkDone()}};
}
function renderCode(t){
 const sample=t[5],required=t[6].split(/[\s,]+/).filter(Boolean);
 $("tab-code").innerHTML=`<div class="code-card"><div class="q-meta">МИНИ-ПРАКТИКА</div><h3>Попробуй написать фрагмент кода</h3><p class="code-task">${esc(t[4])}. Напиши небольшой пример, в котором используются ключевые элементы темы. Можно использовать Kotlin, Java или XML — проверка ищет обязательные названия API и базовую структуру, а не запускает Android-код.</p><textarea id="codeInput" class="code-editor" spellcheck="false" placeholder="// Напиши решение здесь…">${esc(state[current]?.codeText||'')}</textarea><div class="code-actions"><button class="primary" id="checkCode">Проверить код</button><button class="secondary" id="showSample">Показать пример</button><button class="secondary hidden" id="hideSample">Скрыть пример</button></div><div id="codeResult" class="code-result">Проверка анализирует наличие ключевых конструкций. Это учебная проверка, не полноценная компиляция.</div><div id="sampleWrap" class="hidden"><p class="muted">Пример решения — сначала попробуй самостоятельно.</p><pre class="sample">${esc(sample)}</pre></div></div>`;
 $("codeInput").oninput=()=>{state[current]={...(state[current]||{}),codeText:$("codeInput").value};save()};
 $("checkCode").onclick=()=>{const val=$("codeInput").value;const matched=required.filter(w=>val.toLowerCase().includes(w.toLowerCase()));const missing=required.filter(w=>!val.toLowerCase().includes(w.toLowerCase()));const hasStructure=/[{}<>]/.test(val);const needed=Math.min(2,required.length);const ok=matched.length>=needed&&hasStructure&&val.trim().length>20;const box=$("codeResult");box.className="code-result "+(ok?"good":"bad");box.textContent=ok?"Похоже, ключевые элементы на месте (найдено "+matched.length+" из "+required.length+"). Отличная работа! Помни: эта проверка не компилирует код и не проверяет его запуск.": "Пока не хватает ключевых элементов. Найдено "+matched.length+" из требуемых "+needed+". Попробуй добавить: "+missing.slice(0,4).join(", ")+" и проверь структуру кода.";if(ok){state[current]={...(state[current]||{}),code:true};save();checkDone()}};
 $("showSample").onclick=()=>{$("sampleWrap").classList.remove("hidden");$("showSample").classList.add("hidden");$("hideSample").classList.remove("hidden")};
 $("hideSample").onclick=()=>{$("sampleWrap").classList.add("hidden");$("hideSample").classList.add("hidden");$("showSample").classList.remove("hidden")};
}
function checkDone(){
 const quiz=getQuiz(topics[current]),score=quiz.filter((q,i)=>quizAnswers[i]===q.a).length;
 if(score>=Math.ceil(quiz.length*0.8)&&state[current]?.match&&state[current]?.code){state[current].done=true;save();$("topicStatus").textContent="Изучено";$("topicStatus").classList.add("done");buildNav()}
}
function switchTab(tab){
 currentTab=tab;
 document.querySelectorAll("#lesson .tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab));
 ["theory","quiz","match","code"].forEach(x=>{const panel=$("tab-"+x);if(panel)panel.classList.toggle("hidden",x!==tab)});
}
window.switchTab=switchTab;
document.querySelectorAll("#lesson .tab").forEach(x=>{x.type="button";x.onclick=()=>switchTab(x.dataset.tab)});
document.addEventListener("click",event=>{const tab=event.target.closest&&event.target.closest("#lesson .tab[data-tab]");if(tab){event.preventDefault();switchTab(tab.dataset.tab)}});
$("startBtn").onclick=()=>openTopic(0);$("prevBtn").onclick=()=>openTopic(current-1);$("nextBtn").onclick=()=>current===49?showPlants():openTopic(current+1);
$("navToggle").onclick=()=>$("sidebar").classList.toggle("closed");
$("resetProgress").onclick=()=>{if(confirm("Сбросить весь сохранённый прогресс?")){localStorage.removeItem("androidExamProgress");Object.keys(state).forEach(k=>delete state[k]);buildNav();if(!$("lesson").classList.contains("hidden"))openTopic(current)}};
$("plantBtn").onclick=showPlants;
function showPlants(){
 showPage("plants");$("crumbTitle").textContent="Практический экзамен";
 const steps=[
 ["1. Главный экран и RecyclerView","Создай модель Plant (id, name, description, lastWatered, intervalDays). Главный экран должен показывать список растений и статус: «Полито» или «Требует полива». Получи исходные записи из JSON-файла, преобразуй их в список объектов и передай в Adapter RecyclerView."],
 ["2. Экран редактирования","При выборе карточки открой отдельную Activity через явный Intent. Передай идентификатор растения через putExtra. На экране покажи подробности и поле для изменения интервала полива в днях. После сохранения верни или обнови данные списка."],
 ["3. SQLite для оффлайн-доступа","Создай таблицу plants с полями id, name, description, last_watered и interval_days. Используй SQLiteOpenHelper: onCreate создаёт таблицу, onUpgrade отвечает за миграции. Сохраняй добавление и изменения, а при запуске загружай данные из базы."],
 ["4. Фоновая проверка и уведомление","Реализуй проверку даты последнего полива и интервала. Если срок наступил, покажи уведомление «Пора полить фикус!». Для реального современного проекта предпочтительнее WorkManager для периодической отложенной работы; если по заданию нужен Service, объясни его роль и ограничения. Создай NotificationChannel и запроси POST_NOTIFICATIONS на Android 13+."],
 ["5. Поделиться советом через Intent","Собери название растения и краткий совет в текст. Создай неявный Intent ACTION_SEND с type text/plain и EXTRA_TEXT. Запусти Intent.createChooser(), чтобы пользователь выбрал мессенджер или Email."],
 ["6. Резервная копия JSON","Преобразуй список растений в JSON и сохрани его в файл. Для внутренней резервной копии можно использовать filesDir/openFileOutput; если пользователь должен сам выбрать место, примени Storage Access Framework. Предусмотри обработку ошибок чтения и записи."],
 ["7. Проверка готовности","Протестируй пустой список, несколько растений, неверный интервал, перезапуск приложения, редактирование, отсутствие сети, наступивший срок полива, запрет уведомлений и восстановление из резервной копии."]
 ];
 $("plants").innerHTML=`<div class="eyebrow">ПРАКТИЧЕСКАЯ ЧАСТЬ · ПО ИСХОДНОМУ ДОКУМЕНТУ</div><h1>Приложение для ухода за растениями</h1><p class="lead">Это практическое задание из третьей страницы твоего PDF. Иди по этапам и отмечай выполненное. Чек-лист сохраняется локально.</p><div class="info-card"><b>Что должно получиться</b><p>Оффлайн-приложение: список растений, экран редактирования, SQLite, проверка полива и уведомление, отправка совета через Intent, резервная копия JSON.</p></div>`+steps.map((s,i)=>`<div class="plant-step"><div class="q-meta">ЭТАП ${i+1} ИЗ ${steps.length}</div><h3>${s[0]}</h3><p>${s[1]}</p><label class="plant-check"><input type="checkbox" data-plant="${i}" ${state.plants?.[i]?'checked':''}> Выполнено</label></div>`).join("")+`<button class="secondary" id="backLessons">← Вернуться к вопросам</button>`;
 $("plants").querySelectorAll("[data-plant]").forEach(c=>c.onchange=()=>{state.plants=state.plants||{};state.plants[c.dataset.plant]=c.checked;save()});
 $("backLessons").onclick=()=>openTopic(current);
}
buildNav();updateProgress();if(window.innerWidth<=800)$("sidebar").classList.add("closed");
