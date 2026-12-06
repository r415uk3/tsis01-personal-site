# 05. Translation review (T5)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.1 |
| Date | 2026-12-06 |
| Status | Drafted by Claude Code (a subagent, model Claude Fable 5.2). NOT yet reviewed by the author. The Russian and Kazakh strings are published only after the author's review (R-03, NFR-10). |
| Covers | `FR-02`, `NFR-10`, `AC-06`, `AC-08`; backlog `B-12`; risks `R-03`, `E-4` |
| Files | `content/en.json` (source), `content/ru.json`, `content/kk.json` |

## 1. How to review

Read section 3 first, then section 4 row by row, and correct a string directly in
`content/ru.json` or `content/kk.json` (keep the keys, the token `{year}` and the technology
names as they are). Run `npm run build`: it fails if a key is missing or empty. Then tick
the row in the `Reviewed` column here; a string without a tick counts as not reviewed.

**Status on 2026-12-06, about 22:43, as stated by the author:** he reviewed the Russian
texts and named no correction; Tester 1, a native speaker of Kazakh, read the Kazakh
version on the public site and named none either (`docs/06-testing.md`, 2.5 and N-05).
The column `Reviewed` below was not ticked row by row.

## 2. Glossary

One term, one translation, on every page. Status: **A** = official, supplied by the author;
**C** = official name, confirm; **D** = draft already shown to the author; blank = proposed
by the tool.

| EN | RU | KK | Status |
|---|---|---|---|
| Yergali Ussibaliyev | Ергали Усибалиев (genitive: Ергали Усибалиева) | Ерғали Усибалиев (genitive: Ерғали Усибалиевтің) | A |
| Computer Systems and Software (programme) | «Вычислительная техника и программное обеспечение» | «Есептеу техникасы және бағдарламалық қамтамасыз ету» | A |
| School of Information Technologies and Engineering | Школа информационных технологий и инженерии | Ақпараттық технологиялар және инженерия мектебі | A: confirmed by the author on 2026-12-06 |
| Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz (full name, Education page) | Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз | Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ. | A: official name, confirmed by the author on 2026-12-06 |
| Bilim-Innovation Lyceum, Taraz (short form: photo credit, running text) | «Білім-Инновация», Тараз (in a sentence: лицей «Білім-Инновация») | «Білім-Инновация» лицейі, Тараз | A: short forms given by the author on 2026-12-06 |
| Kazakh-British Technical University (KBTU) | Казахстанско-Британский технический университет (КБТУ) | Қазақстан-Британ техникалық университеті (ҚБТУ) | A: confirmed by the author on 2026-12-06 ("verified against public KBTU coverage") |
| KBTU | КБТУ | ҚБТУ | C (I-01) |
| Home | Главная | Басты бет | D |
| About | Обо мне | Мен туралы | D |
| Education | Образование | Білім | D |
| Projects | Проекты | Жобалар | D |
| Plans | Планы | Жоспарлар | D |
| Contact | Контакты | Байланыс | D |
| Menu | Меню | Мәзір | D |
| theme (light, dark, system) | тема (светлая, тёмная, как в системе) | тақырып (жарық, қараңғы, жүйедегідей) | D |
| stylised portrait / original photo | стилизованный портрет / исходное фото | стильдендірілген портрет / түпнұсқа фото | D |
| junior backend developer | младший backend-разработчик | кіші backend-әзірлеуші | A |
| mid-level backend engineer | backend-инженер среднего уровня (middle) | орта деңгейдегі (middle) backend-инженер | A |
| backend service | backend-сервис | backend-сервис | |
| programme | программа | бағдарлама | |
| subject (completed subjects) | дисциплина (пройденные дисциплины) | пән (аяқталған пәндер) | |
| third year | третий курс | үшінші курс | |
| project | проект | жоба | |
| own project / side projects | собственный проект / свои проекты | өз жобам / өз жобаларым | |
| team project | командный проект | командалық жоба | |
| course project | учебный проект | оқу жобасы | |
| role | роль | рөл | |
| technologies | технологии | технологиялар | |
| status | статус | күйі | |
| in progress | в разработке | әзірленуде | |
| app / web app / mobile app | приложение / веб-приложение / мобильное приложение | қолданба / веб-қолданба / мобильді қолданба | |
| skills | навыки | дағдылар | |
| achievements | достижения | жетістіктер | |
| hobbies | хобби | хобби | |
| competitive games | соревновательные игры | бәсекелі ойындар | |
| bachelor's degree | бакалавриат | бакалавриат | |
| career | карьера | мансап | |
| expected | ожидается | күтілуде | |
| privacy | конфиденциальность | құпиялылық | |
| form | форма | форма | |
| field | поле | өріс | |
| name | имя | аты (атыңыз) | |
| email / email address | электронная почта / адрес электронной почты | электрондық пошта / электрондық пошта мекенжайы | |
| message | сообщение | хабарлама | |
| send | отправить | жіберу | |
| character (in length messages) | символ | таңба | |
| link | ссылка | сілтеме | |
| page / site | страница / сайт | бет / сайт | |
| you (the visitor) | вы (lower case) | сіз (polite form) | |

Latin stays Latin in all three languages: the names of technologies, tools, games, tests
and services, the project names Tether, Lost & Found and Sandyq, Invictus, TSIS #01, and
the words backend, frontend, middle and cookie.

## 3. Strings the author must check first (flagged)

82 rows. These are the strings where the tool was not sure, chose between two
readings, or used a name that the author has not confirmed. Lines of `home.intro` and
`closing.say` are shown joined with " / ".

<!-- BEGIN FLAGGED -->
| # | Key | EN | RU | KK | Why flagged |
|---|---|---|---|---|---|
| I-01 | `education.university` | Kazakh-British Technical University (KBTU) | Казахстанско-Британский технический университет (КБТУ) | Қазақстан-Британ техникалық университеті (ҚБТУ) | **Resolved 2026-12-06.** The full names of the university and of the school in Russian and Kazakh are confirmed by the author ("Verified against public KBTU coverage; mark them confirmed"). The abbreviations КБТУ / ҚБТУ were not named in that message; they are the usual ones. |
| I-02 | `education.lyceum` | Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz | Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз | Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ. | **Resolved 2026-12-06.** Source: official name, confirmed by the author ("official name, confirmed by me"). Full names on the Education page; the short forms stay in the photo credit and in running text. |
| I-03 | `home.portraitCredit` | Photo: graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024. | Фото: выпускная фотосессия, лицей «Білім-Инновация», Тараз, 2024. | Фото: бітірушілердің фототүсірілімі, «Білім-Инновация» лицейі, Тараз, 2024. | Photo credit wording, open item 6 of docs/02. Short form of the lyceum name. KK «бітірушілердің фототүсірілімі» for "graduation photo session" is a guess (also possible: «бітіру фотосессиясы»). |
| I-04 | `teaser.education` | KBTU, the lyceum in Taraz, and six completed subjects. | КБТУ, лицей в Таразе и шесть пройденных дисциплин. | ҚБТУ, Тараздағы лицей және аяқталған алты пән. | Short reference to the lyceum ("the lyceum in Taraz"). "Completed subjects": RU «пройденные дисциплины» or «предметы»; KK «аяқталған пәндер» or «өтілген пәндер». |
| I-05 | `education.metaDescription` | Education of Yergali Ussibaliyev: Computer Systems and Software at KBTU, Bilim-Innovation Lyceum in Taraz, and six completed subjects with what each one taught. | Образование Ергали Усибалиева: «Вычислительная техника и программное обеспечение» в КБТУ, лицей «Білім-Инновация» в Таразе и шесть пройденных дисциплин с тем, чему научила каждая. | Ерғали Усибалиевтің білімі: ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, Тараздағы «Білім-Инновация» лицейі және аяқталған алты пән, әрқайсысының не үйреткені. | Short form of the lyceum name in running text. Long sentence; KK ending «әрқайсысының не үйреткені» may read heavy. |
| I-06 | `education.subjectsTitle` | Completed subjects | Пройденные дисциплины | Аяқталған пәндер | "Completed subjects": two possible words in each language (see I-04). |
| I-07 | `education.subjects[0].title` | Principles of Programming 1 | Принципы программирования 1 | Бағдарламалау қағидаттары 1 | Course name. The official RU and KK names of the KBTU courses were not supplied; these are translations. Also «Принципы» or «Основы», «қағидаттары» or «негіздері». |
| I-08 | `education.subjects[1].title` | Principles of Programming 2 | Принципы программирования 2 | Бағдарламалау қағидаттары 2 | Course name, as I-07. |
| I-09 | `education.subjects[2].title` | Algorithms and Data Structures | Алгоритмы и структуры данных | Алгоритмдер және деректер құрылымдары | Course name, as I-07. |
| I-10 | `education.subjects[3].title` | Object-Oriented Programming | Объектно-ориентированное программирование | Объектіге бағытталған бағдарламалау | Course name, as I-07. KK also «Объектіге бағдарланған бағдарламалау». |
| I-11 | `education.subjects[4].title` | Web Development | Веб-разработка | Веб-әзірлеу | Course name, as I-07. KK «Веб-әзірлеу» or «Веб-бағдарламалау». |
| I-12 | `education.subjects[5].title` | Operating Systems and Systems Programming | Операционные системы и системное программирование | Операциялық жүйелер және жүйелік бағдарламалау | Course name, as I-07. |
| I-13 | `projects.list[4].text` | My personal website in Kazakh, Russian and English, made for the course Software Engineering at KBTU (TSIS #01). | Мой личный сайт на казахском, русском и английском языках, сделанный для курса «Программная инженерия» в КБТУ (TSIS #01). | ҚБТУ-дағы «Бағдарламалық инженерия» курсы үшін жасалған қазақ, орыс және ағылшын тілдеріндегі жеке сайтым (TSIS #01). | The course name "Software Engineering" is translated («Программная инженерия» / «Бағдарламалық инженерия»); the official name may differ or the author may want it in English. KK sentence is long and verb-final. |
| I-14 | `home.intro[0]` | I build backend services / with Node.js and NestJS, / and I enjoy learning / new technologies early, / especially breakthroughs in AI. | Я разрабатываю / backend-сервисы / на Node.js и NestJS, / и мне нравится изучать / новые технологии / на раннем этапе, / особенно прорывы в ИИ. | Мен Node.js және NestJS / арқылы backend-сервистер / жасаймын және жаңа / технологияларды, әсіресе / жасанды интеллекттегі / серпілістерді, ерте / үйренгенді ұнатамын. | Line breaks (shown with " / "). "Learning early": RU «на раннем этапе», KK «ерте үйренгенді» are approximations. "Breakthroughs in AI": RU «прорывы в ИИ», KK «жасанды интеллекттегі серпілістер» (also «жетістіктер», «жаңалықтар»). KK lines do not all break at phrase boundaries. |
| I-15 | `home.intro[1]` | Outside of work / I build side projects, / train at the gym, / play competitive games / (CS2 on FACEIT, PUBG, Dota 2), / and watch and edit anime. | Вне работы / я делаю свои проекты, / тренируюсь в спортзале, / играю в соревновательные / игры (CS2 на FACEIT, / PUBG, Dota 2), / смотрю и монтирую аниме. | Жұмыстан тыс уақытта / өз жобаларымды жасаймын, / спорт залында жаттығамын, / бәсекелі ойындар / (FACEIT-те CS2, PUBG, Dota 2) / ойнаймын, аниме көремін / және монтаждаймын. | Line breaks. "Side projects": RU «свои проекты» (also «пет-проекты»), KK «өз жобаларым». "Competitive games": RU «соревновательные игры», KK «бәсекелі ойындар» (also «жарыс ойындары»). "Watch and edit anime": RU keeps the short English form; KK one line is 29 characters. |
| I-16 | `about.bio[2].text` | I enjoy learning new technologies early, especially breakthroughs in AI. Outside of work I build side projects. | Мне нравится изучать новые технологии на раннем этапе, особенно прорывы в ИИ. Вне работы я делаю свои проекты. | Жаңа технологияларды, әсіресе жасанды интеллекттегі серпілістерді, ерте үйренгенді ұнатамын. Жұмыстан тыс уақытта өз жобаларымды жасаймын. | Same terms as I-14 and I-15 in running text; KK word order with the inserted «әсіресе …» phrase. |
| I-17 | `about.hobbies[0].text` | I watch anime and edit anime videos. | Смотрю аниме и монтирую видео по аниме. | Аниме көремін және аниме бейнелерін монтаждаймын. | "Edit anime videos": RU «монтирую видео по аниме», KK «аниме бейнелерін монтаждаймын» (also «видеоларын»). |
| I-18 | `about.hobbies[1].title` | Competitive gaming | Соревновательные игры | Бәсекелі ойындар | "Competitive gaming", see I-15. |
| I-19 | `about.hobbies[2].text` | I train at the gym. | Тренируюсь в спортзале. | Спорт залында жаттығамын. | "Gym": KK «спорт залында» or «жаттығу залында». |
| I-20 | `home.nowJobWhen` | Since January {year} | С января {year} года | {year} жылдың қаңтарынан бері | Position of {year}: RU "С января" above and "года" below the year; KK everything below the year. |
| I-21 | `home.nowJob` | junior backend developer at Invictus, a fitness club network. | младший backend-разработчик в Invictus, сети фитнес-клубов. | Invictus фитнес-клубтар желісінде кіші backend-әзірлеушімін. | Read together with I-20. KK is a full sentence with «-мін» ("I am …") because «… бері» needs a predicate; RU continues the line in lower case as in English. |
| I-22 | `education.lyceumWhen` | Graduated {year} | Выпуск {year} года | {year} жылы бітірдім | Position of {year}. RU uses the neutral «Выпуск … года» instead of «Окончил в … году»; KK «… жылы бітірдім» (also «… жылғы түлек»). |
| I-23 | `plans.studyWhen` | by {year} | к {year} году | {year} жылға қарай | Position of {year}. RU has one letter «к» above the year. KK «жылға қарай» ("by") or «жылға дейін» ("until"). |
| I-24 | `site.yearsTo` | to | – | – | A dash instead of a word in both languages ("2024 – 2028"). |
| I-25 | `site.yearsExpected` | (expected) | (ожидается) | (күтілуде) | "(expected)": RU «(ожидается)» or «(план)»; KK «(күтілуде)» or «(жоспар бойынша)». |
| I-26 | `home.nowProject` | Sandyq, a warehouse cell booking app. I am the mobile lead on a small team. | Sandyq, приложение для бронирования складских ячеек. Я веду мобильную разработку в небольшой команде. | Sandyq, қойма ұяшықтарын брондауға арналған қолданба. Шағын командада мобильді әзірлеуге жетекшілік етемін. | "Warehouse cell booking": it is not clear from the English whether these are cells of a warehouse or self-storage units; RU «складских ячеек», KK «қойма ұяшықтары». "Mobile lead": RU «веду мобильную разработку», KK «мобильді әзірлеуге жетекшілік етемін»; a title such as «лид» was avoided. |
| I-27 | `projects.list[3].text` | A warehouse cell booking app. | Приложение для бронирования складских ячеек. | Қойма ұяшықтарын брондауға арналған қолданба. | As I-26. |
| I-28 | `projects.list[3].role` | I am the mobile lead on a small team. | Я веду мобильную разработку в небольшой команде. | Шағын командада мобильді әзірлеуге жетекшілік етемін. | As I-26. |
| I-29 | `projects.list[3].status` | In progress, not public yet | В разработке, пока не опубликован | Әзірленуде, әлі жарияланған жоқ | "In progress": RU «в разработке», KK «әзірленуде». "Not public yet": RU «пока не опубликован», KK «әлі жарияланған жоқ». |
| I-30 | `home.nowProjectWhen` | In progress | В разработке | Әзірленуде | "In progress", drawn where the other rows have a year; must stay short. |
| I-31 | `education.subjects[4].text` | A lost-and-found web app for students: Angular frontend, Django REST Framework backend. | Веб-приложение бюро находок для студентов: frontend на Angular, backend на Django REST Framework. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы: frontend Angular-да, backend Django REST Framework-те. | "Lost-and-found": RU «бюро находок», KK «жоғалған және табылған заттар» (descriptive; no fixed Kazakh term known to me). Frontend and backend stay in Latin, like «backend-разработчик». |
| I-32 | `projects.list[1].text` | A lost-and-found web app for students. | Веб-приложение бюро находок для студентов. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы. | As I-31. |
| I-33 | `projects.list[1].role` | Team project. I was the team lead and wrote most of the code. | Командный проект. Я руководил командой и написал большую часть кода. | Командалық жоба. Команданың жетекшісі болдым және кодтың көп бөлігін жаздым. | "Team lead": RU «руководил командой», KK «команданың жетекшісі болдым». RU masculine past forms. |
| I-34 | `projects.list[1].status` | Finished course project (Web Development) | Завершённый учебный проект («Веб-разработка») | Аяқталған оқу жобасы («Веб-әзірлеу») | "Course project" is written as «учебный проект» / «оқу жобасы», because «курсовой проект» / «курстық жоба» means a graded term paper. |
| I-35 | `projects.list[2].text` | A course project in object-oriented programming, designed with UML. | Учебный проект по объектно-ориентированному программированию, спроектированный с помощью UML. | Объектіге бағытталған бағдарламалау пәні бойынша UML арқылы жобаланған оқу жобасы. | As I-34; KK word order. |
| I-36 | `projects.list[2].role` | Team project. My part was users and authentication. | Командный проект. Моя часть — пользователи и аутентификация. | Командалық жоба. Менің бөлігім — пайдаланушылар және аутентификация. | "Users and authentication": checked for meaning only. |
| I-37 | `projects.list[0].text` | A native macOS app for transferring files to and from Android phones over USB (MTP). | Нативное приложение для macOS для передачи файлов на телефоны Android и с них по USB (MTP). | Android телефондарына және олардан USB (MTP) арқылы файл тасымалдауға арналған macOS-тың нативті қолданбасы. | "Native app" and "to and from": RU «на телефоны Android и с них», KK «телефондарына және олардан»; KK «macOS-тың нативті қолданбасы» may sound Russian-influenced. |
| I-38 | `projects.list[0].status` | Public on GitHub under the MIT licence | Опубликован на GitHub под лицензией MIT | GitHub-та MIT лицензиясымен жарияланған | "Public on GitHub": RU «Опубликован», KK «жарияланған». |
| I-39 | `projects.list[4].status` | Online | В сети | Желіде | "Online": RU «В сети» (also «Онлайн», «Опубликован»), KK «Желіде». |
| I-40 | `projects.list[4].tech` | HTML, CSS, JavaScript, a build script on Node.js | HTML, CSS, JavaScript, скрипт сборки на Node.js | HTML, CSS, JavaScript, Node.js-тегі құрастыру скрипті | "Build script": RU «скрипт сборки», KK «құрастыру скрипті». |
| I-41 | `projects.statusLabel` | Status | Статус | Күйі | KK «Күйі» or «Мәртебесі» or «Статус». |
| I-42 | `projects.metaDescription` | Projects of Yergali Ussibaliyev: Tether, Lost & Found, a university information system, Sandyq and this website, with the role, the technologies and the status of each. | Проекты Ергали Усибалиева: Tether, Lost & Found, информационная система университета, Sandyq и этот сайт; для каждого указаны роль, технологии и статус. | Ерғали Усибалиевтің жобалары: Tether, Lost & Found, университеттің ақпараттық жүйесі, Sandyq және осы сайт; әрқайсысындағы рөлі, технологиялары мен күйі көрсетілген. | KK: third person («рөлі») in the description, first person on the page. |
| I-43 | `education.subjects[1].text` | OOP basics, file handling, regular expressions, PostgreSQL, and small Pygame games (Snake, Racer, Paint): my first multi-file projects. | Основы ООП, работа с файлами, регулярные выражения, PostgreSQL и небольшие игры на Pygame (Snake, Racer, Paint): мои первые проекты из нескольких файлов. | Объектіге бағытталған бағдарламалау негіздері, файлдармен жұмыс, тұрақты өрнектер, PostgreSQL және Pygame-дегі шағын ойындар (Snake, Racer, Paint): бірнеше файлдан тұратын алғашқы жобаларым. | KK «тұрақты өрнектер» for "regular expressions" (also «регулярлы өрнектер»); OOP is written out in Kazakh and abbreviated ООП in Russian. |
| I-44 | `education.subjects[2].text` | Core data structures (lists, stacks, queues, hash tables, heaps, binary search trees, graphs) and algorithms (sorting, binary search, BFS and DFS, shortest paths, dynamic programming), with attention to time and space complexity. | Основные структуры данных (списки, стеки, очереди, хеш-таблицы, кучи, двоичные деревья поиска, графы) и алгоритмы (сортировка, двоичный поиск, BFS и DFS, кратчайшие пути, динамическое программирование), с вниманием к временной и пространственной сложности. | Негізгі деректер құрылымдары (тізімдер, стектер, кезектер, хеш-кестелер, үйінділер, екілік іздеу ағаштары, графтар) және алгоритмдер (сұрыптау, екілік іздеу, BFS пен DFS, ең қысқа жолдар, динамикалық бағдарламалау), уақыт пен жад бойынша күрделілікке назар аудара отырып. | Terms: "heaps" KK «үйінділер» (also «үйме», «хип»); "time and space complexity" RU «временной и пространственной сложности», KK «уақыт пен жад бойынша күрделілік» (literally "by time and memory"). |
| I-45 | `education.subjects[3].text` | A university information system designed with UML (StarUML), built as a Maven multi-module project with JUnit tests. | Информационная система университета, спроектированная с помощью UML (StarUML) и собранная как многомодульный проект Maven с тестами JUnit. | UML (StarUML) арқылы жобаланған және JUnit тесттері бар көпмодульді Maven жобасы ретінде жасалған университеттің ақпараттық жүйесі. | KK: one long noun phrase with two participles; may need to be split. |
| I-46 | `education.subjects[5].text` | How the operating system manages processes, memory and files; C programs on Linux using system calls, pipes and signals; concurrency with threads, mutexes and semaphores. | Как операционная система управляет процессами, памятью и файлами; программы на C под Linux с системными вызовами, каналами и сигналами; многопоточность: потоки, мьютексы и семафоры. | Операциялық жүйе процестерді, жадты және файлдарды қалай басқарады; Linux-те жүйелік шақыруларды, арналарды және сигналдарды қолданатын C бағдарламалары; ағындар, мьютекстер және семафорлар арқылы параллель орындау. | Terms: "pipes" RU «каналы», KK «арналар»; "threads" KK «ағындар»; "concurrency" RU «многопоточность» (narrower than the English word), KK «параллель орындау». |
| I-47 | `education.lyceumProfile` | Informatics and mathematics profile. | Профиль: информатика и математика. | Информатика-математика бағыты. | RU «Профиль: информатика и математика» or «Информатико-математическое направление»; KK «бағыты». |
| I-48 | `about.bioTitle` | Bio | О себе | Өзім туралы | "Bio": RU «О себе» (not «Биография»), KK «Өзім туралы» (not «Өмірбаян»); close to the page title «Обо мне» / «Мен туралы». |
| I-49 | `about.lead` | What I do, what I enjoy, what I have achieved so far, and what I do outside class. | Чем я занимаюсь, что мне нравится, чего я уже достиг и что делаю вне занятий. | Немен айналысамын, маған не ұнайды, осы уақытқа дейін неге қол жеткіздім және сабақтан тыс не істеймін. | RU masculine past («достиг»); the same in education.lead («учился»), about.achievements[2].text («начал»), projects.lead («сделал», «использовал»), projects.list[1].role, projects.skillsLead («работал»). |
| I-50 | `about.achievements[0].text` | Score: 7.5. | Балл: 7.5. | Балл: 7.5. | The score keeps the point ("7.5") in Russian and Kazakh, where a decimal comma is usual. |
| I-51 | `about.achievements[2].text` | I started working as a junior backend developer in January 2026, in my second year at KBTU. | Я начал работать младшим backend-разработчиком в январе 2026 года, на втором курсе КБТУ. | 2026 жылдың қаңтарында, ҚБТУ-дың екінші курсында оқып жүргенде, кіші backend-әзірлеуші болып жұмыс істей бастадым. | KK: long sentence, «оқып жүргенде» added for grammar ("while studying in the second year"); no new fact. |
| I-52 | `about.outside[0].text` | I am not a member of any formal club. Outside study I work and build side projects. | Я не состою ни в одном официальном клубе. Вне учёбы я работаю и делаю свои проекты. | Ешқандай ресми клубтың мүшесі емеспін. Оқудан тыс уақытта жұмыс істеймін және өз жобаларымды жасаймын. | "Formal club": RU «официальном клубе», KK «ресми клубтың». |
| I-53 | `plans.lead` | What I plan to study, and where I want to be as an engineer in one to two years and in the long term. | Что я планирую изучать и каким инженером хочу стать через один-два года и в долгосрочной перспективе. | Не оқуды жоспарлаймын және бір-екі жылдан кейін әрі ұзақ мерзімде қандай инженер болғым келеді. | "Where I want to be as an engineer" is turned into "what kind of engineer I want to become" in both languages. |
| I-54 | `plans.studyText` | Computer Systems and Software at KBTU. I started in 2024 and expect to graduate in 2028. | «Вычислительная техника и программное обеспечение» в КБТУ. Учусь с 2024 года и рассчитываю окончить в 2028 году. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы. 2024 жылы бастадым, 2028 жылы бітіремін деп күтемін. | RU «Учусь с 2024 года» (neutral) for "I started in 2024"; "expect to graduate": RU «рассчитываю окончить», KK «бітіремін деп күтемін». |
| I-55 | `plans.career[0].text` | Grow from a junior into a mid-level backend engineer. | Вырасти из младшего разработчика в backend-инженера среднего уровня (middle). | Кіші әзірлеушіден орта деңгейдегі (middle) backend-инженерге дейін өсу. | "From a junior": RU «из младшего разработчика», KK «кіші әзірлеушіден» (the word "developer" is added to both). |
| I-56 | `teaser.plans` | Finish the degree in 2028, grow into a mid-level backend engineer, then build my own products. | Окончить бакалавриат в 2028 году, вырасти до backend-инженера среднего уровня (middle), затем создавать собственные продукты. | 2028 жылы бакалавриатты аяқтау, орта деңгейдегі (middle) backend-инженерге дейін өсу, содан кейін өз өнімдерімді жасау. | "The degree" is written as «бакалавриат», as on the Plans page; RU and KK add "(middle)" as in the confirmed term. |
| I-57 | `home.status` | Third year at KBTU · Junior backend developer · Almaty | Третий курс КБТУ · Младший backend-разработчик · Алматы | ҚБТУ, үшінші курс · Кіші backend-әзірлеуші · Алматы | Mono line; KK changes the order («ҚБТУ, үшінші курс»). |
| I-58 | `home.role` | Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus. | Студент третьего курса КБТУ в Алматы по программе «Вычислительная техника и программное обеспечение» и младший backend-разработчик в Invictus. | Алматыдағы ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының үшінші курс студенті және Invictus-тағы кіші backend-әзірлеуші. | KK endings on Latin names and on the abbreviation: «ҚБТУ-дың», «Invictus-тағы». The same in home.metaDescription and about.bio[0].text. |
| I-59 | `home.nowStudy` | Computer Systems and Software at KBTU, now in the third year. | «Вычислительная техника и программное обеспечение» в КБТУ, сейчас на третьем курсе. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, қазір үшінші курстамын. | KK «қазір үшінші курстамын». |
| I-60 | `home.nextTitle` | Where to go next | Куда перейти дальше | Әрі қарай қайда өту керек | KK «Әрі қарай қайда өту керек» ("where one should go next"). |
| I-61 | `home.portraitShowStylised` | Show the stylised portrait | Показать стилизованный портрет | Стильдендірілген портретті көрсету | "Stylised portrait": draft already shown to the author; KK «стильдендірілген» is a loan formation. |
| I-62 | `site.themeSystem` | Theme: system. Switch to light. | Тема: как в системе. Переключить на светлую. | Тақырып: жүйедегідей. Жарық тақырыпқа ауыстыру. | "Theme": KK «тақырып» also means "topic"; draft already shown to the author. The same in site.themeLight, site.themeDark and contact.privacy[4]. |
| I-63 | `site.navLabel` | Main | Основная | Негізгі | Read by a screen reader together with the word "navigation"; RU «Основная», KK «Негізгі». |
| I-64 | `site.updated` | Last updated | Последнее обновление | Соңғы жаңарту | Stands before a date; RU «Последнее обновление» or «Обновлено», KK «Соңғы жаңарту» or «Жаңартылған күні». |
| I-65 | `site.shareImageAlt` | Yergali Ussibaliyev, the name in white letters on black. | Ергали Усибалиев, имя белыми буквами на чёрном фоне. | Ерғали Усибалиев, қара фонда ақ әріптермен жазылған есім. | KK word order. |
| I-66 | `chooser.line` | Read the site in English | Читать сайт на русском | Сайтты қазақ тілінде оқу | RU «на русском», KK «қазақ тілінде» (also «қазақша»). |
| I-67 | `chooser.suggested` | Suggested for you | Предложено для вас | Сізге ұсынылады | RU «Предложено для вас» or «Рекомендуем вам»; KK «Сізге ұсынылады». |
| I-68 | `closing.say` | GitHub, LinkedIn, Telegram, / or a short form. | GitHub, LinkedIn, Telegram / или короткая форма. | GitHub, LinkedIn, Telegram / немесе қысқа форма. | Two display lines; the comma before "or" is dropped in both languages. |
| I-69 | `contact.formIntro` | All three fields are required. Please read the privacy statement below before you send. | Все три поля обязательны. Перед отправкой, пожалуйста, прочитайте раздел «Конфиденциальность» ниже. | Үш өрістің барлығы міндетті. Жібермес бұрын төмендегі «Құпиялылық» бөлімін оқып шығуыңызды сұраймын. | "The privacy statement below" is written as "the section «Конфиденциальность» / «Құпиялылық» below", the heading the visitor sees. KK «сұраймын» for "please". |
| I-70 | `contact.nameLabel` | Name | Имя | Атыңыз | KK «Атыңыз» ("your name"), to match the messages; RU «Имя». |
| I-71 | `contact.emailLabel` | Email | Электронная почта | Электрондық пошта | "Email" is written as «Электронная почта» / «Электрондық пошта»; shorter: «Email». |
| I-72 | `contact.nameShort` | The name must be at least 2 characters long. | Имя должно содержать не менее 2 символов. | Атыңыз кемінде 2 таңбадан тұруы керек. | KK pattern «кемінде … таңбадан тұруы керек» / «… таңбадан аспауы керек», used in all six length messages. |
| I-73 | `contact.success` | Thank you. Your message was sent. I will reply to the email address you gave. | Спасибо. Ваше сообщение отправлено. Я отвечу на указанный вами адрес электронной почты. | Рақмет. Хабарламаңыз жіберілді. Сіз көрсеткен электрондық пошта мекенжайына жауап беремін. | KK «Рақмет» (current spelling; older «Рахмет»). The same in thanks.lead. |
| I-74 | `contact.privacy[0]` | The form asks only for your name, an email address for the reply, and your message. | Форма запрашивает только ваше имя, адрес электронной почты для ответа и ваше сообщение. | Форма тек атыңызды, жауап беруге арналған электрондық пошта мекенжайын және хабарламаңызды сұрайды. | Privacy statement, paragraph 1. |
| I-75 | `contact.privacy[1]` | Nothing is sent until you press Send. Then the three fields go to Formspree, a form service run by another company on servers in the United States. It forwards the message to my mailbox and may keep a copy. | Ничего не отправляется, пока вы не нажмёте «Отправить». После этого три поля передаются в Formspree — сервис форм, которым управляет другая компания и серверы которого находятся в США. Он пересылает сообщение на мой почтовый ящик и может сохранить копию. | Сіз «Жіберу» түймесін баспайынша ештеңе жіберілмейді. Содан кейін үш өріс Formspree қызметіне жіберіледі: бұл — басқа компания басқаратын, серверлері Америка Құрама Штаттарында орналасқан форма қызметі. Ол хабарламаны менің пошта жәшігіме жолдайды және оның көшірмесін сақтауы мүмкін. | Privacy statement, paragraph 2. KK sentence about Formspree is restructured with a colon and a dash; "run by another company" RU «которым управляет другая компания», KK «басқа компания басқаратын». |
| I-76 | `contact.privacy[2]` | Only I read the message, and I use it only to reply. It is not shared, published or used for anything else. | Сообщение читаю только я и использую его только для ответа. Оно не передаётся другим, не публикуется и не используется ни для чего другого. | Хабарламаны тек мен оқимын және оны тек жауап беру үшін пайдаланамын. Ол ешкімге берілмейді, жарияланбайды және басқа ешбір мақсатта қолданылмайды. | Privacy statement, paragraph 3. "Not shared": RU «не передаётся другим», KK «ешкімге берілмейді». |
| I-77 | `contact.privacy[3]` | I delete a message after I have replied, and at the latest 90 days after it was sent. You can ask me to delete it earlier through any of the links above. | Я удаляю сообщение после ответа на него и не позднее чем через 90 дней после отправки. Вы можете попросить меня удалить его раньше через любую из ссылок выше. | Жауап бергеннен кейін хабарламаны өшіремін, ал ең кеш дегенде ол жіберілгеннен кейін 90 күн өткен соң өшіремін. Жоғарыдағы кез келген сілтеме арқылы оны ертерек өшіруді сұрай аласыз. | Privacy statement, paragraph 4. KK repeats «өшіремін»; "at the latest" KK «ең кеш дегенде». |
| I-78 | `contact.privacy[4]` | This site has no analytics and no advertising, and its pages load nothing from other sites. To remember your language and theme it saves two small values in your browser; they are never sent anywhere. | На этом сайте нет аналитики и рекламы, а его страницы ничего не загружают с других сайтов. Чтобы запомнить ваш язык и тему, сайт сохраняет в вашем браузере два небольших значения; они никуда не отправляются. | Бұл сайтта аналитика да, жарнама да жоқ, ал оның беттері басқа сайттардан ештеңе жүктемейді. Тіліңіз бен тақырыбыңызды есте сақтау үшін сайт браузеріңізде екі шағын мәнді сақтайды; олар ешқайда жіберілмейді. | Privacy statement, paragraph 5. "Two small values": RU «два небольших значения», KK «екі шағын мән». |
| I-79 | `contact.privacy[5]` | The hosting provider keeps its own technical logs and sets one technical cookie for its browser check. I control neither. | Хостинг-провайдер ведёт собственные технические журналы и устанавливает один технический файл cookie для своей проверки браузера. Ни тем, ни другим я не управляю. | Хостинг провайдері өзінің техникалық журналдарын жүргізеді және браузерді тексеру үшін бір техникалық cookie файлын орнатады. Бұл екеуін де мен басқармаймын. | Privacy statement, paragraph 6. "Cookie" stays in Latin. "Its browser check": RU «своей проверки браузера», KK «браузерді тексеру үшін» (the word "its" is lost in Kazakh). |
| I-80 | `contact.metaDescription` | Contact Yergali Ussibaliyev through GitHub, LinkedIn, Telegram or a short form. With a short statement on what happens to your message. | Связаться с Ергали Усибалиевым можно через GitHub, LinkedIn, Telegram или короткую форму. С кратким объяснением того, что происходит с вашим сообщением. | Ерғали Усибалиевпен GitHub, LinkedIn, Telegram немесе қысқа форма арқылы байланысуға болады. Хабарламаңызбен не болатыны туралы қысқа түсіндірме бар. | Second sentence is a fragment in English; KK adds «бар» ("there is") to make a sentence. |
| I-81 | `thanks.backContact` | Back to Contact | Назад к странице «Контакты» | «Байланыс» бетіне оралу | RU «Назад к странице «Контакты»», KK ««Байланыс» бетіне оралу». |
| I-82 | `notFound.lead` | This address does not exist on the site. The link may be old or mistyped. | Такого адреса на сайте нет. Возможно, ссылка устарела или в ней опечатка. | Сайтта мұндай мекенжай жоқ. Сілтеме ескірген немесе қате терілген болуы мүмкін. | "Mistyped": RU «в ней опечатка», KK «қате терілген». |
| I-83 | `projects.list[0].note` | Built with AI assistance (Claude Code) | Сделано с помощью ИИ (Claude Code) | ЖИ көмегімен жасалған (Claude Code) | Added 2026-12-06 on the author's request: a short neutral note. RU «Сделано с помощью ИИ (Claude Code)» (also «при помощи ИИ-ассистента»); KK «ЖИ көмегімен жасалған» uses the abbreviation ЖИ (жасанды интеллект), which may need to be written out. The same text in projects.list[3].note. |
| I-84 | `projects.list[3].tech` | Flutter, mobile app | Flutter, мобильное приложение | Flutter, мобильді қолданба | Added 2026-12-06: "Flutter, mobile app" (the author named the stack). |
<!-- END FLAGGED -->

## 4. Full side-by-side table

Every string of the three files, 223 rows, in the order of `content/en.json`. The
table is generated from the files, not typed. The two sentences of `home.intro` have a
different number of lines in each language; "(no line)" marks a line that one language
does not have. Values of `repository` keys are identifiers and are the same on purpose.
In `contact.emailInvalid` the sign "@" of the example address is written as `&#64;` in
this table only, because the pre-commit check of `docs/` treats every address as private.

<!-- BEGIN FULL -->
| Key | EN | RU | KK | Reviewed |
|---|---|---|---|---|
| `site.name` | Yergali Ussibaliyev | Ергали Усибалиев | Ерғали Усибалиев | |
| `site.skip` | Skip to content | Перейти к содержимому | Мазмұнға өту | |
| `site.menu` | Menu | Меню | Мәзір | |
| `site.navLabel` | Main | Основная | Негізгі | |
| `site.langLabel` | Language | Язык | Тіл | |
| `site.nextLabel` | Next page | Следующая страница | Келесі бет | |
| `site.updated` | Last updated | Последнее обновление | Соңғы жаңарту | |
| `site.themeSystem` | Theme: system. Switch to light. | Тема: как в системе. Переключить на светлую. | Тақырып: жүйедегідей. Жарық тақырыпқа ауыстыру. | |
| `site.themeLight` | Theme: light. Switch to dark. | Тема: светлая. Переключить на тёмную. | Тақырып: жарық. Қараңғы тақырыпқа ауыстыру. | |
| `site.themeDark` | Theme: dark. Switch to system. | Тема: тёмная. Переключить на системную. | Тақырып: қараңғы. Жүйелік тақырыпқа ауыстыру. | |
| `site.shareImageAlt` | Yergali Ussibaliyev, the name in white letters on black. | Ергали Усибалиев, имя белыми буквами на чёрном фоне. | Ерғали Усибалиев, қара фонда ақ әріптермен жазылған есім. | |
| `site.yearsTo` | to | – | – | |
| `site.yearsExpected` | (expected) | (ожидается) | (күтілуде) | |
| `nav.home` | Home | Главная | Басты бет | |
| `nav.about` | About | Обо мне | Мен туралы | |
| `nav.education` | Education | Образование | Білім | |
| `nav.projects` | Projects | Проекты | Жобалар | |
| `nav.plans` | Plans | Планы | Жоспарлар | |
| `nav.contact` | Contact | Контакты | Байланыс | |
| `teaser.home` | Who I am, what I do now, and where to go next. | Кто я, чем занимаюсь сейчас и куда перейти дальше. | Мен кіммін, қазір немен айналысамын және әрі қарай қайда өту керек. | |
| `teaser.about` | Hobbies, achievements and what I do outside class. | Хобби, достижения и то, чем я занимаюсь вне занятий. | Хобби, жетістіктер және сабақтан тыс уақытта немен айналысатыным. | |
| `teaser.education` | KBTU, the lyceum in Taraz, and six completed subjects. | КБТУ, лицей в Таразе и шесть пройденных дисциплин. | ҚБТУ, Тараздағы лицей және аяқталған алты пән. | |
| `teaser.projects` | Tether, Lost & Found, a university information system, Sandyq and this website. | Tether, Lost & Found, информационная система университета, Sandyq и этот сайт. | Tether, Lost & Found, университеттің ақпараттық жүйесі, Sandyq және осы сайт. | |
| `teaser.plans` | Finish the degree in 2028, grow into a mid-level backend engineer, then build my own products. | Окончить бакалавриат в 2028 году, вырасти до backend-инженера среднего уровня (middle), затем создавать собственные продукты. | 2028 жылы бакалавриатты аяқтау, орта деңгейдегі (middle) backend-инженерге дейін өсу, содан кейін өз өнімдерімді жасау. | |
| `teaser.contact` | GitHub, LinkedIn, Telegram, or a short form. | GitHub, LinkedIn, Telegram или короткая форма. | GitHub, LinkedIn, Telegram немесе қысқа форма. | |
| `closing.title` | Contact | Контакты | Байланыс | |
| `closing.say[0]` | GitHub, LinkedIn, Telegram, | GitHub, LinkedIn, Telegram | GitHub, LinkedIn, Telegram | |
| `closing.say[1]` | or a short form. | или короткая форма. | немесе қысқа форма. | |
| `closing.form` | Contact form | Форма для связи | Байланыс формасы | |
| `chooser.line` | Read the site in English | Читать сайт на русском | Сайтты қазақ тілінде оқу | |
| `chooser.suggested` | Suggested for you | Предложено для вас | Сізге ұсынылады | |
| `home.metaTitle` | Yergali Ussibaliyev: KBTU student and junior backend developer | Ергали Усибалиев: студент КБТУ и младший backend-разработчик | Ерғали Усибалиев: ҚБТУ студенті және кіші backend-әзірлеуші | |
| `home.metaDescription` | Personal website of Yergali Ussibaliyev: third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus. | Личный сайт Ергали Усибалиева: студент третьего курса КБТУ в Алматы по программе «Вычислительная техника и программное обеспечение» и младший backend-разработчик в Invictus. | Ерғали Усибалиевтің жеке сайты: Алматыдағы ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының үшінші курс студенті және Invictus-тағы кіші backend-әзірлеуші. | |
| `home.status` | Third year at KBTU · Junior backend developer · Almaty | Третий курс КБТУ · Младший backend-разработчик · Алматы | ҚБТУ, үшінші курс · Кіші backend-әзірлеуші · Алматы | |
| `home.role` | Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus. | Студент третьего курса КБТУ в Алматы по программе «Вычислительная техника и программное обеспечение» и младший backend-разработчик в Invictus. | Алматыдағы ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының үшінші курс студенті және Invictus-тағы кіші backend-әзірлеуші. | |
| `home.portraitAlt` | Portrait of Yergali Ussibaliyev. | Портрет Ергали Усибалиева. | Ерғали Усибалиевтің портреті. | |
| `home.portraitCredit` | Photo: graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024. | Фото: выпускная фотосессия, лицей «Білім-Инновация», Тараз, 2024. | Фото: бітірушілердің фототүсірілімі, «Білім-Инновация» лицейі, Тараз, 2024. | |
| `home.portraitShowOriginal` | Show the original photo | Показать исходное фото | Түпнұсқа фотоны көрсету | |
| `home.portraitShowStylised` | Show the stylised portrait | Показать стилизованный портрет | Стильдендірілген портретті көрсету | |
| `home.introTitle` | In short | Коротко | Қысқаша | |
| `home.intro[0][0]` | I build backend services | Я разрабатываю | Мен Node.js және NestJS | |
| `home.intro[0][1]` | with Node.js and NestJS, | backend-сервисы | арқылы backend-сервистер | |
| `home.intro[0][2]` | and I enjoy learning | на Node.js и NestJS, | жасаймын және жаңа | |
| `home.intro[0][3]` | new technologies early, | и мне нравится изучать | технологияларды, әсіресе | |
| `home.intro[0][4]` | especially breakthroughs in AI. | новые технологии | жасанды интеллекттегі | |
| `home.intro[0][5]` | (no line) | на раннем этапе, | серпілістерді, ерте | |
| `home.intro[0][6]` | (no line) | особенно прорывы в ИИ. | үйренгенді ұнатамын. | |
| `home.intro[1][0]` | Outside of work | Вне работы | Жұмыстан тыс уақытта | |
| `home.intro[1][1]` | I build side projects, | я делаю свои проекты, | өз жобаларымды жасаймын, | |
| `home.intro[1][2]` | train at the gym, | тренируюсь в спортзале, | спорт залында жаттығамын, | |
| `home.intro[1][3]` | play competitive games | играю в соревновательные | бәсекелі ойындар | |
| `home.intro[1][4]` | (CS2 on FACEIT, PUBG, Dota 2), | игры (CS2 на FACEIT, | (FACEIT-те CS2, PUBG, Dota 2) | |
| `home.intro[1][5]` | and watch and edit anime. | PUBG, Dota 2), | ойнаймын, аниме көремін | |
| `home.intro[1][6]` | (no line) | смотрю и монтирую аниме. | және монтаждаймын. | |
| `home.nowTitle` | Now | Сейчас | Қазір | |
| `home.nowJobWhen` | Since January {year} | С января {year} года | {year} жылдың қаңтарынан бері | |
| `home.nowJob` | junior backend developer at Invictus, a fitness club network. | младший backend-разработчик в Invictus, сети фитнес-клубов. | Invictus фитнес-клубтар желісінде кіші backend-әзірлеушімін. | |
| `home.nowStudy` | Computer Systems and Software at KBTU, now in the third year. | «Вычислительная техника и программное обеспечение» в КБТУ, сейчас на третьем курсе. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, қазір үшінші курстамын. | |
| `home.nowProjectWhen` | In progress | В разработке | Әзірленуде | |
| `home.nowProject` | Sandyq, a warehouse cell booking app. I am the mobile lead on a small team. | Sandyq, приложение для бронирования складских ячеек. Я веду мобильную разработку в небольшой команде. | Sandyq, қойма ұяшықтарын брондауға арналған қолданба. Шағын командада мобильді әзірлеуге жетекшілік етемін. | |
| `home.nextTitle` | Where to go next | Куда перейти дальше | Әрі қарай қайда өту керек | |
| `about.metaTitle` | About · Yergali Ussibaliyev | Обо мне · Ергали Усибалиев | Мен туралы · Ерғали Усибалиев | |
| `about.metaDescription` | About Yergali Ussibaliyev: study and work, hobbies, achievements and activity outside class. | О Ергали Усибалиеве: учёба и работа, хобби, достижения и занятия вне учёбы. | Ерғали Усибалиев туралы: оқу мен жұмыс, хобби, жетістіктер және сабақтан тыс істер. | |
| `about.title` | About | Обо мне | Мен туралы | |
| `about.lead` | What I do, what I enjoy, what I have achieved so far, and what I do outside class. | Чем я занимаюсь, что мне нравится, чего я уже достиг и что делаю вне занятий. | Немен айналысамын, маған не ұнайды, осы уақытқа дейін неге қол жеткіздім және сабақтан тыс не істеймін. | |
| `about.bioTitle` | Bio | О себе | Өзім туралы | |
| `about.bio[0].title` | Study | Учёба | Оқу | |
| `about.bio[0].text` | Third-year Computer Systems and Software student at KBTU in Almaty. | Студент третьего курса КБТУ в Алматы, программа «Вычислительная техника и программное обеспечение». | Алматыдағы ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының үшінші курс студентімін. | |
| `about.bio[1].title` | Work | Работа | Жұмыс | |
| `about.bio[1].text` | Junior backend developer at Invictus, a fitness club network, since January 2026. I build backend services with Node.js and NestJS. | С января 2026 года — младший backend-разработчик в Invictus, сети фитнес-клубов. Разрабатываю backend-сервисы на Node.js и NestJS. | 2026 жылдың қаңтарынан бері Invictus фитнес-клубтар желісінде кіші backend-әзірлеушімін. Node.js және NestJS арқылы backend-сервистер жасаймын. | |
| `about.bio[2].title` | Interests | Интересы | Қызығушылықтар | |
| `about.bio[2].text` | I enjoy learning new technologies early, especially breakthroughs in AI. Outside of work I build side projects. | Мне нравится изучать новые технологии на раннем этапе, особенно прорывы в ИИ. Вне работы я делаю свои проекты. | Жаңа технологияларды, әсіресе жасанды интеллекттегі серпілістерді, ерте үйренгенді ұнатамын. Жұмыстан тыс уақытта өз жобаларымды жасаймын. | |
| `about.hobbiesTitle` | Hobbies | Хобби | Хобби | |
| `about.hobbies[0].title` | Anime | Аниме | Аниме | |
| `about.hobbies[0].text` | I watch anime and edit anime videos. | Смотрю аниме и монтирую видео по аниме. | Аниме көремін және аниме бейнелерін монтаждаймын. | |
| `about.hobbies[1].title` | Competitive gaming | Соревновательные игры | Бәсекелі ойындар | |
| `about.hobbies[1].text` | CS2 on FACEIT, PUBG and Dota 2. | CS2 на FACEIT, PUBG и Dota 2. | FACEIT-те CS2, PUBG және Dota 2. | |
| `about.hobbies[2].title` | Fitness | Фитнес | Фитнес | |
| `about.hobbies[2].text` | I train at the gym. | Тренируюсь в спортзале. | Спорт залында жаттығамын. | |
| `about.achievementsTitle` | Achievements | Достижения | Жетістіктер | |
| `about.achievements[0].title` | IELTS Academic | IELTS Academic | IELTS Academic | |
| `about.achievements[0].year` | 2023 | 2023 | 2023 | |
| `about.achievements[0].text` | Score: 7.5. | Балл: 7.5. | Балл: 7.5. | |
| `about.achievements[1].title` | SAT | SAT | SAT | |
| `about.achievements[1].year` | 2023 | 2023 | 2023 | |
| `about.achievements[1].text` | Score: 1500. | Балл: 1500. | Балл: 1500. | |
| `about.achievements[2].title` | First job as a developer | Первая работа разработчиком | Әзірлеуші ретіндегі алғашқы жұмыс | |
| `about.achievements[2].year` | 2026 | 2026 | 2026 | |
| `about.achievements[2].text` | I started working as a junior backend developer in January 2026, in my second year at KBTU. | Я начал работать младшим backend-разработчиком в январе 2026 года, на втором курсе КБТУ. | 2026 жылдың қаңтарында, ҚБТУ-дың екінші курсында оқып жүргенде, кіші backend-әзірлеуші болып жұмыс істей бастадым. | |
| `about.outsideTitle` | Outside class | Вне занятий | Сабақтан тыс | |
| `about.outside[0].title` | Work and side projects | Работа и свои проекты | Жұмыс және өз жобаларым | |
| `about.outside[0].text` | I am not a member of any formal club. Outside study I work and build side projects. | Я не состою ни в одном официальном клубе. Вне учёбы я работаю и делаю свои проекты. | Ешқандай ресми клубтың мүшесі емеспін. Оқудан тыс уақытта жұмыс істеймін және өз жобаларымды жасаймын. | |
| `education.metaTitle` | Education · Yergali Ussibaliyev | Образование · Ергали Усибалиев | Білім · Ерғали Усибалиев | |
| `education.metaDescription` | Education of Yergali Ussibaliyev: Computer Systems and Software at KBTU, Bilim-Innovation Lyceum in Taraz, and six completed subjects with what each one taught. | Образование Ергали Усибалиева: «Вычислительная техника и программное обеспечение» в КБТУ, лицей «Білім-Инновация» в Таразе и шесть пройденных дисциплин с тем, чему научила каждая. | Ерғали Усибалиевтің білімі: ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, Тараздағы «Білім-Инновация» лицейі және аяқталған алты пән, әрқайсысының не үйреткені. | |
| `education.title` | Education | Образование | Білім | |
| `education.lead` | Where I study, where I studied before, and what each completed subject taught me. | Где я учусь, где учился раньше и чему меня научила каждая пройденная дисциплина. | Қайда оқимын, бұрын қайда оқыдым және аяқталған әр пән маған не үйретті. | |
| `education.university` | Kazakh-British Technical University (KBTU) | Казахстанско-Британский технический университет (КБТУ) | Қазақстан-Британ техникалық университеті (ҚБТУ) | |
| `education.universitySchool` | School of Information Technologies and Engineering, Almaty. | Школа информационных технологий и инженерии, Алматы. | Ақпараттық технологиялар және инженерия мектебі, Алматы. | |
| `education.universityProgramme` | Programme: Computer Systems and Software. | Программа: «Вычислительная техника и программное обеспечение». | Бағдарлама: «Есептеу техникасы және бағдарламалық қамтамасыз ету». | |
| `education.universityYear` | Third year. | Третий курс. | Үшінші курс. | |
| `education.subjectsTitle` | Completed subjects | Пройденные дисциплины | Аяқталған пәндер | |
| `education.subjects[0].title` | Principles of Programming 1 | Принципы программирования 1 | Бағдарламалау қағидаттары 1 | |
| `education.subjects[0].tool` | C++ | C++ | C++ | |
| `education.subjects[0].text` | My first programming course: variables, conditions, loops, functions, arrays and strings. It built the habit of breaking a problem into small steps and testing them. | Мой первый курс по программированию: переменные, условия, циклы, функции, массивы и строки. Он выработал привычку разбивать задачу на маленькие шаги и проверять их. | Бағдарламалау бойынша алғашқы курсым: айнымалылар, шарттар, циклдер, функциялар, массивтер және жолдар. Есепті шағын қадамдарға бөліп, оларды тексеру дағдысын қалыптастырды. | |
| `education.subjects[1].title` | Principles of Programming 2 | Принципы программирования 2 | Бағдарламалау қағидаттары 2 | |
| `education.subjects[1].tool` | Python | Python | Python | |
| `education.subjects[1].text` | OOP basics, file handling, regular expressions, PostgreSQL, and small Pygame games (Snake, Racer, Paint): my first multi-file projects. | Основы ООП, работа с файлами, регулярные выражения, PostgreSQL и небольшие игры на Pygame (Snake, Racer, Paint): мои первые проекты из нескольких файлов. | Объектіге бағытталған бағдарламалау негіздері, файлдармен жұмыс, тұрақты өрнектер, PostgreSQL және Pygame-дегі шағын ойындар (Snake, Racer, Paint): бірнеше файлдан тұратын алғашқы жобаларым. | |
| `education.subjects[2].title` | Algorithms and Data Structures | Алгоритмы и структуры данных | Алгоритмдер және деректер құрылымдары | |
| `education.subjects[2].tool` | C++ | C++ | C++ | |
| `education.subjects[2].text` | Core data structures (lists, stacks, queues, hash tables, heaps, binary search trees, graphs) and algorithms (sorting, binary search, BFS and DFS, shortest paths, dynamic programming), with attention to time and space complexity. | Основные структуры данных (списки, стеки, очереди, хеш-таблицы, кучи, двоичные деревья поиска, графы) и алгоритмы (сортировка, двоичный поиск, BFS и DFS, кратчайшие пути, динамическое программирование), с вниманием к временной и пространственной сложности. | Негізгі деректер құрылымдары (тізімдер, стектер, кезектер, хеш-кестелер, үйінділер, екілік іздеу ағаштары, графтар) және алгоритмдер (сұрыптау, екілік іздеу, BFS пен DFS, ең қысқа жолдар, динамикалық бағдарламалау), уақыт пен жад бойынша күрделілікке назар аудара отырып. | |
| `education.subjects[3].title` | Object-Oriented Programming | Объектно-ориентированное программирование | Объектіге бағытталған бағдарламалау | |
| `education.subjects[3].tool` | Java | Java | Java | |
| `education.subjects[3].text` | A university information system designed with UML (StarUML), built as a Maven multi-module project with JUnit tests. | Информационная система университета, спроектированная с помощью UML (StarUML) и собранная как многомодульный проект Maven с тестами JUnit. | UML (StarUML) арқылы жобаланған және JUnit тесттері бар көпмодульді Maven жобасы ретінде жасалған университеттің ақпараттық жүйесі. | |
| `education.subjects[3].repository` | universitySystem | universitySystem | universitySystem | |
| `education.subjects[3].linkText` | University information system | Информационная система университета | Университеттің ақпараттық жүйесі | |
| `education.subjects[4].title` | Web Development | Веб-разработка | Веб-әзірлеу | |
| `education.subjects[4].text` | A lost-and-found web app for students: Angular frontend, Django REST Framework backend. | Веб-приложение бюро находок для студентов: frontend на Angular, backend на Django REST Framework. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы: frontend Angular-да, backend Django REST Framework-те. | |
| `education.subjects[4].repository` | lostAndFound | lostAndFound | lostAndFound | |
| `education.subjects[4].linkText` | Lost & Found | Lost & Found | Lost & Found | |
| `education.subjects[5].title` | Operating Systems and Systems Programming | Операционные системы и системное программирование | Операциялық жүйелер және жүйелік бағдарламалау | |
| `education.subjects[5].text` | How the operating system manages processes, memory and files; C programs on Linux using system calls, pipes and signals; concurrency with threads, mutexes and semaphores. | Как операционная система управляет процессами, памятью и файлами; программы на C под Linux с системными вызовами, каналами и сигналами; многопоточность: потоки, мьютексы и семафоры. | Операциялық жүйе процестерді, жадты және файлдарды қалай басқарады; Linux-те жүйелік шақыруларды, арналарды және сигналдарды қолданатын C бағдарламалары; ағындар, мьютекстер және семафорлар арқылы параллель орындау. | |
| `education.lyceumWhen` | Graduated {year} | Выпуск {year} года | {year} жылы бітірдім | |
| `education.lyceum` | Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz | Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз | Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ. | |
| `education.lyceumProfile` | Informatics and mathematics profile. | Профиль: информатика и математика. | Информатика-математика бағыты. | |
| `projects.metaTitle` | Projects · Yergali Ussibaliyev | Проекты · Ергали Усибалиев | Жобалар · Ерғали Усибалиев | |
| `projects.metaDescription` | Projects of Yergali Ussibaliyev: Tether, Lost & Found, a university information system, Sandyq and this website, with the role, the technologies and the status of each. | Проекты Ергали Усибалиева: Tether, Lost & Found, информационная система университета, Sandyq и этот сайт; для каждого указаны роль, технологии и статус. | Ерғали Усибалиевтің жобалары: Tether, Lost & Found, университеттің ақпараттық жүйесі, Sandyq және осы сайт; әрқайсысындағы рөлі, технологиялары мен күйі көрсетілген. | |
| `projects.title` | Projects | Проекты | Жобалар | |
| `projects.lead` | What I built, what my part was, which technologies I used, and where the code is. | Что я сделал, какой была моя часть работы, какие технологии я использовал и где находится код. | Не жасадым, менің үлесім қандай болды, қандай технологияларды қолдандым және код қайда орналасқан. | |
| `projects.listTitle` | Projects | Проекты | Жобалар | |
| `projects.roleLabel` | My role | Моя роль | Менің рөлім | |
| `projects.techLabel` | Technologies | Технологии | Технологиялар | |
| `projects.statusLabel` | Status | Статус | Күйі | |
| `projects.codeLabel` | Code on GitHub | Код на GitHub | GitHub-тағы код | |
| `projects.list[0].title` | Tether | Tether | Tether | |
| `projects.list[0].text` | A native macOS app for transferring files to and from Android phones over USB (MTP). | Нативное приложение для macOS для передачи файлов на телефоны Android и с них по USB (MTP). | Android телефондарына және олардан USB (MTP) арқылы файл тасымалдауға арналған macOS-тың нативті қолданбасы. | |
| `projects.list[0].role` | My own project. | Мой собственный проект. | Өз жобам. | |
| `projects.list[0].tech` | Swift, macOS, MTP over USB | Swift, macOS, MTP по USB | Swift, macOS, USB арқылы MTP | |
| `projects.list[0].note` | Built with AI assistance (Claude Code) | Сделано с помощью ИИ (Claude Code) | ЖИ көмегімен жасалған (Claude Code) | |
| `projects.list[0].status` | Public on GitHub under the MIT licence | Опубликован на GitHub под лицензией MIT | GitHub-та MIT лицензиясымен жарияланған | |
| `projects.list[0].repository` | tether | tether | tether | |
| `projects.list[1].title` | Lost & Found | Lost & Found | Lost & Found | |
| `projects.list[1].text` | A lost-and-found web app for students. | Веб-приложение бюро находок для студентов. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы. | |
| `projects.list[1].role` | Team project. I was the team lead and wrote most of the code. | Командный проект. Я руководил командой и написал большую часть кода. | Командалық жоба. Команданың жетекшісі болдым және кодтың көп бөлігін жаздым. | |
| `projects.list[1].tech` | Angular, Django REST Framework | Angular, Django REST Framework | Angular, Django REST Framework | |
| `projects.list[1].status` | Finished course project (Web Development) | Завершённый учебный проект («Веб-разработка») | Аяқталған оқу жобасы («Веб-әзірлеу») | |
| `projects.list[1].repository` | lostAndFound | lostAndFound | lostAndFound | |
| `projects.list[2].title` | University information system | Информационная система университета | Университеттің ақпараттық жүйесі | |
| `projects.list[2].text` | A course project in object-oriented programming, designed with UML. | Учебный проект по объектно-ориентированному программированию, спроектированный с помощью UML. | Объектіге бағытталған бағдарламалау пәні бойынша UML арқылы жобаланған оқу жобасы. | |
| `projects.list[2].role` | Team project. My part was users and authentication. | Командный проект. Моя часть — пользователи и аутентификация. | Командалық жоба. Менің бөлігім — пайдаланушылар және аутентификация. | |
| `projects.list[2].tech` | Java, UML (StarUML), Maven, JUnit | Java, UML (StarUML), Maven, JUnit | Java, UML (StarUML), Maven, JUnit | |
| `projects.list[2].status` | Finished course project (Object-Oriented Programming) | Завершённый учебный проект («Объектно-ориентированное программирование») | Аяқталған оқу жобасы («Объектіге бағытталған бағдарламалау») | |
| `projects.list[2].repository` | universitySystem | universitySystem | universitySystem | |
| `projects.list[3].title` | Sandyq | Sandyq | Sandyq | |
| `projects.list[3].text` | A warehouse cell booking app. | Приложение для бронирования складских ячеек. | Қойма ұяшықтарын брондауға арналған қолданба. | |
| `projects.list[3].role` | I am the mobile lead on a small team. | Я веду мобильную разработку в небольшой команде. | Шағын командада мобильді әзірлеуге жетекшілік етемін. | |
| `projects.list[3].tech` | Flutter, mobile app | Flutter, мобильное приложение | Flutter, мобильді қолданба | |
| `projects.list[3].note` | Built with AI assistance (Claude Code) | Сделано с помощью ИИ (Claude Code) | ЖИ көмегімен жасалған (Claude Code) | |
| `projects.list[3].status` | In progress, not public yet | В разработке, пока не опубликован | Әзірленуде, әлі жарияланған жоқ | |
| `projects.list[4].title` | This website | Этот сайт | Осы сайт | |
| `projects.list[4].text` | My personal website in Kazakh, Russian and English, made for the course Software Engineering at KBTU (TSIS #01). | Мой личный сайт на казахском, русском и английском языках, сделанный для курса «Программная инженерия» в КБТУ (TSIS #01). | ҚБТУ-дағы «Бағдарламалық инженерия» курсы үшін жасалған қазақ, орыс және ағылшын тілдеріндегі жеке сайтым (TSIS #01). | |
| `projects.list[4].role` | My own project. | Мой собственный проект. | Өз жобам. | |
| `projects.list[4].tech` | HTML, CSS, JavaScript, a build script on Node.js | HTML, CSS, JavaScript, скрипт сборки на Node.js | HTML, CSS, JavaScript, Node.js-тегі құрастыру скрипті | |
| `projects.list[4].status` | Online | В сети | Желіде | |
| `projects.skillsTitle` | Skills | Навыки | Дағдылар | |
| `projects.skillsLead` | Technologies I have worked with and can explain. | Технологии, с которыми я работал и которые могу объяснить. | Мен жұмыс істеген және түсіндіре алатын технологиялар. | |
| `plans.metaTitle` | Plans · Yergali Ussibaliyev | Планы · Ергали Усибалиев | Жоспарлар · Ерғали Усибалиев | |
| `plans.metaDescription` | Study and career plans of Yergali Ussibaliyev: finish the bachelor's degree at KBTU in 2028, grow into a mid-level backend engineer, then build own products. | Учебные и карьерные планы Ергали Усибалиева: окончить бакалавриат в КБТУ в 2028 году, вырасти до backend-инженера среднего уровня (middle), затем создавать собственные продукты. | Ерғали Усибалиевтің оқу және мансап жоспарлары: 2028 жылы ҚБТУ-да бакалавриатты аяқтау, орта деңгейдегі (middle) backend-инженерге дейін өсу, содан кейін өз өнімдерін жасау. | |
| `plans.title` | Plans | Планы | Жоспарлар | |
| `plans.lead` | What I plan to study, and where I want to be as an engineer in one to two years and in the long term. | Что я планирую изучать и каким инженером хочу стать через один-два года и в долгосрочной перспективе. | Не оқуды жоспарлаймын және бір-екі жылдан кейін әрі ұзақ мерзімде қандай инженер болғым келеді. | |
| `plans.studyWhen` | by {year} | к {year} году | {year} жылға қарай | |
| `plans.studyTitle` | Finish the bachelor's degree | Окончить бакалавриат | Бакалавриатты аяқтау | |
| `plans.studyText` | Computer Systems and Software at KBTU. I started in 2024 and expect to graduate in 2028. | «Вычислительная техника и программное обеспечение» в КБТУ. Учусь с 2024 года и рассчитываю окончить в 2028 году. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы. 2024 жылы бастадым, 2028 жылы бітіремін деп күтемін. | |
| `plans.careerTitle` | Career | Карьера | Мансап | |
| `plans.career[0].title` | The next one to two years | Ближайшие один-два года | Алдағы бір-екі жыл | |
| `plans.career[0].text` | Grow from a junior into a mid-level backend engineer. | Вырасти из младшего разработчика в backend-инженера среднего уровня (middle). | Кіші әзірлеушіден орта деңгейдегі (middle) backend-инженерге дейін өсу. | |
| `plans.career[1].title` | Long term | В долгосрочной перспективе | Ұзақ мерзімде | |
| `plans.career[1].text` | Build my own products. | Создавать собственные продукты. | Өз өнімдерімді жасау. | |
| `contact.metaTitle` | Contact · Yergali Ussibaliyev | Контакты · Ергали Усибалиев | Байланыс · Ерғали Усибалиев | |
| `contact.metaDescription` | Contact Yergali Ussibaliyev through GitHub, LinkedIn, Telegram or a short form. With a short statement on what happens to your message. | Связаться с Ергали Усибалиевым можно через GitHub, LinkedIn, Telegram или короткую форму. С кратким объяснением того, что происходит с вашим сообщением. | Ерғали Усибалиевпен GitHub, LinkedIn, Telegram немесе қысқа форма арқылы байланысуға болады. Хабарламаңызбен не болатыны туралы қысқа түсіндірме бар. | |
| `contact.title` | Contact | Контакты | Байланыс | |
| `contact.lead` | Three links, a short form, and a plain statement of what happens to your message. | Три ссылки, короткая форма и простое объяснение того, что происходит с вашим сообщением. | Үш сілтеме, қысқа форма және хабарламаңызбен не болатыны туралы қарапайым түсіндірме. | |
| `contact.linksTitle` | Links | Ссылки | Сілтемелер | |
| `contact.githubText` | My code and projects. | Мой код и проекты. | Менің кодым мен жобаларым. | |
| `contact.linkedinText` | My professional profile. | Мой профессиональный профиль. | Менің кәсіби профилім. | |
| `contact.telegramText` | The quickest way to reach me. | Самый быстрый способ связаться со мной. | Менімен байланысудың ең жылдам жолы. | |
| `contact.formTitle` | Form | Форма | Форма | |
| `contact.formIntro` | All three fields are required. Please read the privacy statement below before you send. | Все три поля обязательны. Перед отправкой, пожалуйста, прочитайте раздел «Конфиденциальность» ниже. | Үш өрістің барлығы міндетті. Жібермес бұрын төмендегі «Құпиялылық» бөлімін оқып шығуыңызды сұраймын. | |
| `contact.nameLabel` | Name | Имя | Атыңыз | |
| `contact.emailLabel` | Email | Электронная почта | Электрондық пошта | |
| `contact.emailHint` | Used only to reply to you. | Используется только для ответа вам. | Тек сізге жауап беру үшін қолданылады. | |
| `contact.messageLabel` | Message | Сообщение | Хабарлама | |
| `contact.send` | Send | Отправить | Жіберу | |
| `contact.sending` | Sending… | Отправка… | Жіберілуде… | |
| `contact.subject` | New message from yergali-ussibaliyev.great-site.net | Новое сообщение с сайта yergali-ussibaliyev.great-site.net | yergali-ussibaliyev.great-site.net сайтынан жаңа хабарлама | |
| `contact.errorSummary` | The message was not sent. Please correct the marked fields. | Сообщение не отправлено. Исправьте отмеченные поля. | Хабарлама жіберілген жоқ. Белгіленген өрістерді түзетіңіз. | |
| `contact.nameRequired` | Enter your name. | Введите имя. | Атыңызды енгізіңіз. | |
| `contact.nameShort` | The name must be at least 2 characters long. | Имя должно содержать не менее 2 символов. | Атыңыз кемінде 2 таңбадан тұруы керек. | |
| `contact.nameLong` | The name must be at most 80 characters long. | Имя должно содержать не более 80 символов. | Атыңыз 80 таңбадан аспауы керек. | |
| `contact.emailRequired` | Enter your email address. | Введите адрес электронной почты. | Электрондық пошта мекенжайын енгізіңіз. | |
| `contact.emailInvalid` | Enter a valid email address, for example name&#64;example.com. | Введите правильный адрес электронной почты, например name&#64;example.com. | Дұрыс электрондық пошта мекенжайын енгізіңіз, мысалы name&#64;example.com. | |
| `contact.emailLong` | The email address must be at most 120 characters long. | Адрес электронной почты должен содержать не более 120 символов. | Электрондық пошта мекенжайы 120 таңбадан аспауы керек. | |
| `contact.messageRequired` | Enter your message. | Введите сообщение. | Хабарламаңызды енгізіңіз. | |
| `contact.messageShort` | The message must be at least 10 characters long. | Сообщение должно содержать не менее 10 символов. | Хабарлама кемінде 10 таңбадан тұруы керек. | |
| `contact.messageLong` | The message must be at most 2000 characters long. | Сообщение должно содержать не более 2000 символов. | Хабарлама 2000 таңбадан аспауы керек. | |
| `contact.success` | Thank you. Your message was sent. I will reply to the email address you gave. | Спасибо. Ваше сообщение отправлено. Я отвечу на указанный вами адрес электронной почты. | Рақмет. Хабарламаңыз жіберілді. Сіз көрсеткен электрондық пошта мекенжайына жауап беремін. | |
| `contact.failure` | The message was not sent. Please try again later or use one of the links above. | Сообщение не отправлено. Попробуйте позже или воспользуйтесь одной из ссылок выше. | Хабарлама жіберілген жоқ. Кейінірек қайталап көріңіз немесе жоғарыдағы сілтемелердің бірін пайдаланыңыз. | |
| `contact.privacyTitle` | Privacy | Конфиденциальность | Құпиялылық | |
| `contact.privacy[0]` | The form asks only for your name, an email address for the reply, and your message. | Форма запрашивает только ваше имя, адрес электронной почты для ответа и ваше сообщение. | Форма тек атыңызды, жауап беруге арналған электрондық пошта мекенжайын және хабарламаңызды сұрайды. | |
| `contact.privacy[1]` | Nothing is sent until you press Send. Then the three fields go to Formspree, a form service run by another company on servers in the United States. It forwards the message to my mailbox and may keep a copy. | Ничего не отправляется, пока вы не нажмёте «Отправить». После этого три поля передаются в Formspree — сервис форм, которым управляет другая компания и серверы которого находятся в США. Он пересылает сообщение на мой почтовый ящик и может сохранить копию. | Сіз «Жіберу» түймесін баспайынша ештеңе жіберілмейді. Содан кейін үш өріс Formspree қызметіне жіберіледі: бұл — басқа компания басқаратын, серверлері Америка Құрама Штаттарында орналасқан форма қызметі. Ол хабарламаны менің пошта жәшігіме жолдайды және оның көшірмесін сақтауы мүмкін. | |
| `contact.privacy[2]` | Only I read the message, and I use it only to reply. It is not shared, published or used for anything else. | Сообщение читаю только я и использую его только для ответа. Оно не передаётся другим, не публикуется и не используется ни для чего другого. | Хабарламаны тек мен оқимын және оны тек жауап беру үшін пайдаланамын. Ол ешкімге берілмейді, жарияланбайды және басқа ешбір мақсатта қолданылмайды. | |
| `contact.privacy[3]` | I delete a message after I have replied, and at the latest 90 days after it was sent. You can ask me to delete it earlier through any of the links above. | Я удаляю сообщение после ответа на него и не позднее чем через 90 дней после отправки. Вы можете попросить меня удалить его раньше через любую из ссылок выше. | Жауап бергеннен кейін хабарламаны өшіремін, ал ең кеш дегенде ол жіберілгеннен кейін 90 күн өткен соң өшіремін. Жоғарыдағы кез келген сілтеме арқылы оны ертерек өшіруді сұрай аласыз. | |
| `contact.privacy[4]` | This site has no analytics and no advertising, and its pages load nothing from other sites. To remember your language and theme it saves two small values in your browser; they are never sent anywhere. | На этом сайте нет аналитики и рекламы, а его страницы ничего не загружают с других сайтов. Чтобы запомнить ваш язык и тему, сайт сохраняет в вашем браузере два небольших значения; они никуда не отправляются. | Бұл сайтта аналитика да, жарнама да жоқ, ал оның беттері басқа сайттардан ештеңе жүктемейді. Тіліңіз бен тақырыбыңызды есте сақтау үшін сайт браузеріңізде екі шағын мәнді сақтайды; олар ешқайда жіберілмейді. | |
| `contact.privacy[5]` | The hosting provider keeps its own technical logs and sets one technical cookie for its browser check. I control neither. | Хостинг-провайдер ведёт собственные технические журналы и устанавливает один технический файл cookie для своей проверки браузера. Ни тем, ни другим я не управляю. | Хостинг провайдері өзінің техникалық журналдарын жүргізеді және браузерді тексеру үшін бір техникалық cookie файлын орнатады. Бұл екеуін де мен басқармаймын. | |
| `contact.privacyLink` | Privacy policy of Formspree | Политика конфиденциальности Formspree | Formspree құпиялылық саясаты | |
| `thanks.metaTitle` | Message sent · Yergali Ussibaliyev | Сообщение отправлено · Ергали Усибалиев | Хабарлама жіберілді · Ерғали Усибалиев | |
| `thanks.metaDescription` | Your message to Yergali Ussibaliyev was sent. | Ваше сообщение для Ергали Усибалиева отправлено. | Ерғали Усибалиевке жазған хабарламаңыз жіберілді. | |
| `thanks.title` | Message sent | Сообщение отправлено | Хабарлама жіберілді | |
| `thanks.lead` | Thank you. Your message was sent. I will reply to the email address you gave. | Спасибо. Ваше сообщение отправлено. Я отвечу на указанный вами адрес электронной почты. | Рақмет. Хабарламаңыз жіберілді. Сіз көрсеткен электрондық пошта мекенжайына жауап беремін. | |
| `thanks.backContact` | Back to Contact | Назад к странице «Контакты» | «Байланыс» бетіне оралу | |
| `thanks.backHome` | To the home page | На главную | Басты бетке | |
| `notFound.metaTitle` | Page not found · Yergali Ussibaliyev | Страница не найдена · Ергали Усибалиев | Бет табылмады · Ерғали Усибалиев | |
| `notFound.metaDescription` | This address does not exist on the website of Yergali Ussibaliyev. | Такого адреса нет на сайте Ергали Усибалиева. | Ерғали Усибалиевтің сайтында мұндай мекенжай жоқ. | |
| `notFound.title` | Page not found | Страница не найдена | Бет табылмады | |
| `notFound.lead` | This address does not exist on the site. The link may be old or mistyped. | Такого адреса на сайте нет. Возможно, ссылка устарела или в ней опечатка. | Сайтта мұндай мекенжай жоқ. Сілтеме ескірген немесе қате терілген болуы мүмкін. | |
| `notFound.backHome` | To the home page | На главную | Басты бетке | |
<!-- END FULL -->

## 5. Not verified

No native speaker has read these strings: they were drafted by an AI tool in one pass and
checked only by a script for structure (same keys, no empty string, the token `{year}`,
line length). The Kazakh text is the weakest part: AI tools are known to be weaker and
more literal in Kazakh than in Russian or English, and to produce Russian-influenced
phrasing (risk `E-4`), so every Kazakh string needs the author's reading, not only the
flagged ones. The official Russian and Kazakh names of the university and of the six
courses were not supplied and are translations until the author confirms them.
