# Translation review checklist (2026-12-06)

For the author and a native Kazakh speaker, during the user test. It holds the 84 strings
that the translator (Claude Code) was not sure of, Russian and Kazakh side by side: the 82
of the first review and two that were added on 2026-12-06 (I-83, I-84). All 225 strings of
the site are in `docs/05-i18n-review.md`. Generated from that file, so the numbers I-01 …
are the same.

**Status on 2026-12-06, 22:10, as reported by the author:** Tester 1, a native speaker of
Kazakh, read the Kazakh version on the public site during the user test and named no
correction ("checked everything, all good"; `docs/06-testing.md`, 2.5). The rows below
were not filled in one by one, so their cells stay empty.

**Added about 22:43, as stated by the author:** he reviewed the Russian texts himself and
named no correction. The cells below stay empty for the same reason.

**How to use it.** Tick "OK" when a string can stay. Otherwise write the better wording
into the last table of this file, with the number. A cell stays empty until a person has
read the string: nobody ticks a box for someone else.

The seven groups that are least certain come first. Each string is listed once.

## 1. Official names

Confirmed by the author on 2026-12-06. Nothing to decide; only look at the abbreviations КБТУ / ҚБТУ.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-01 | Kazakh-British Technical University (KBTU) | Казахстанско-Британский технический университет (КБТУ) | Қазақстан-Британ техникалық университеті (ҚБТУ) | **Resolved 2026-12-06.** The full names of the university and of the school in Russian and Kazakh are confirmed by the author ("Verified against public KBTU coverage; mark them confirmed"). The abbreviations КБТУ / ҚБТУ were not named in that message; they are the usual ones. |
| ☐ | ☐ | I-02 | Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz | Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз | Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ. | **Resolved 2026-12-06.** Source: official name, confirmed by the author ("official name, confirmed by me"). Full names on the Education page; the short forms stay in the photo credit and in running text. |

## 2. The six subject titles and the course name

The official Russian and Kazakh course names were not supplied; these are translations.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-07 | Principles of Programming 1 | Принципы программирования 1 | Бағдарламалау қағидаттары 1 | Course name. The official RU and KK names of the KBTU courses were not supplied; these are translations. Also «Принципы» or «Основы», «қағидаттары» or «негіздері». |
| ☐ | ☐ | I-08 | Principles of Programming 2 | Принципы программирования 2 | Бағдарламалау қағидаттары 2 | Course name, as I-07. |
| ☐ | ☐ | I-09 | Algorithms and Data Structures | Алгоритмы и структуры данных | Алгоритмдер және деректер құрылымдары | Course name, as I-07. |
| ☐ | ☐ | I-10 | Object-Oriented Programming | Объектно-ориентированное программирование | Объектіге бағытталған бағдарламалау | Course name, as I-07. KK also «Объектіге бағдарланған бағдарламалау». |
| ☐ | ☐ | I-11 | Web Development | Веб-разработка | Веб-әзірлеу | Course name, as I-07. KK «Веб-әзірлеу» or «Веб-бағдарламалау». |
| ☐ | ☐ | I-12 | Operating Systems and Systems Programming | Операционные системы и системное программирование | Операциялық жүйелер және жүйелік бағдарламалау | Course name, as I-07. |
| ☐ | ☐ | I-13 | My personal website in Kazakh, Russian and English, made for the course Software Engineering at KBTU (TSIS #01). | Мой личный сайт на казахском, русском и английском языках, сделанный для курса «Программная инженерия» в КБТУ (TSIS #01). | ҚБТУ-дағы «Бағдарламалық инженерия» курсы үшін жасалған қазақ, орыс және ағылшын тілдеріндегі жеке сайтым (TSIS #01). | The course name "Software Engineering" is translated («Программная инженерия» / «Бағдарламалық инженерия»); the official name may differ or the author may want it in English. KK sentence is long and verb-final. |
| ☐ | ☐ | I-06 | Completed subjects | Пройденные дисциплины | Аяқталған пәндер | "Completed subjects": two possible words in each language (see I-04). |
| ☐ | ☐ | I-04 | KBTU, the lyceum in Taraz, and six completed subjects. | КБТУ, лицей в Таразе и шесть пройденных дисциплин. | ҚБТУ, Тараздағы лицей және аяқталған алты пән. | Short reference to the lyceum ("the lyceum in Taraz"). "Completed subjects": RU «пройденные дисциплины» or «предметы»; KK «аяқталған пәндер» or «өтілген пәндер». |

## 3. The introduction on Home: wording and line breaks

The large lines; " / " marks a line break. Hobbies use the same words.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-14 | I build backend services / with Node.js and NestJS, / and I enjoy learning / new technologies early, / especially breakthroughs in AI. | Я разрабатываю / backend-сервисы / на Node.js и NestJS, / и мне нравится изучать / новые технологии / на раннем этапе, / особенно прорывы в ИИ. | Мен Node.js және NestJS / арқылы backend-сервистер / жасаймын және жаңа / технологияларды, әсіресе / жасанды интеллекттегі / серпілістерді, ерте / үйренгенді ұнатамын. | Line breaks (shown with " / "). "Learning early": RU «на раннем этапе», KK «ерте үйренгенді» are approximations. "Breakthroughs in AI": RU «прорывы в ИИ», KK «жасанды интеллекттегі серпілістер» (also «жетістіктер», «жаңалықтар»). KK lines do not all break at phrase boundaries. |
| ☐ | ☐ | I-15 | Outside of work / I build side projects, / train at the gym, / play competitive games / (CS2 on FACEIT, PUBG, Dota 2), / and watch and edit anime. | Вне работы / я делаю свои проекты, / тренируюсь в спортзале, / играю в соревновательные / игры (CS2 на FACEIT, / PUBG, Dota 2), / смотрю и монтирую аниме. | Жұмыстан тыс уақытта / өз жобаларымды жасаймын, / спорт залында жаттығамын, / бәсекелі ойындар / (FACEIT-те CS2, PUBG, Dota 2) / ойнаймын, аниме көремін / және монтаждаймын. | Line breaks. "Side projects": RU «свои проекты» (also «пет-проекты»), KK «өз жобаларым». "Competitive games": RU «соревновательные игры», KK «бәсекелі ойындар» (also «жарыс ойындары»). "Watch and edit anime": RU keeps the short English form; KK one line is 29 characters. |
| ☐ | ☐ | I-16 | I enjoy learning new technologies early, especially breakthroughs in AI. Outside of work I build side projects. | Мне нравится изучать новые технологии на раннем этапе, особенно прорывы в ИИ. Вне работы я делаю свои проекты. | Жаңа технологияларды, әсіресе жасанды интеллекттегі серпілістерді, ерте үйренгенді ұнатамын. Жұмыстан тыс уақытта өз жобаларымды жасаймын. | Same terms as I-14 and I-15 in running text; KK word order with the inserted «әсіресе …» phrase. |
| ☐ | ☐ | I-17 | I watch anime and edit anime videos. | Смотрю аниме и монтирую видео по аниме. | Аниме көремін және аниме бейнелерін монтаждаймын. | "Edit anime videos": RU «монтирую видео по аниме», KK «аниме бейнелерін монтаждаймын» (also «видеоларын»). |
| ☐ | ☐ | I-18 | Competitive gaming | Соревновательные игры | Бәсекелі ойындар | "Competitive gaming", see I-15. |
| ☐ | ☐ | I-19 | I train at the gym. | Тренируюсь в спортзале. | Спорт залында жаттығамын. | "Gym": KK «спорт залында» or «жаттығу залында». |

## 4. Sandyq, and the note about AI assistance

"Warehouse cell booking", "mobile lead", "in progress"; the note and the stack were added on 2026-12-06.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-26 | Sandyq, a warehouse cell booking app. I am the mobile lead on a small team. | Sandyq, приложение для бронирования складских ячеек. Я веду мобильную разработку в небольшой команде. | Sandyq, қойма ұяшықтарын брондауға арналған қолданба. Шағын командада мобильді әзірлеуге жетекшілік етемін. | "Warehouse cell booking": it is not clear from the English whether these are cells of a warehouse or self-storage units; RU «складских ячеек», KK «қойма ұяшықтары». "Mobile lead": RU «веду мобильную разработку», KK «мобильді әзірлеуге жетекшілік етемін»; a title such as «лид» was avoided. |
| ☐ | ☐ | I-27 | A warehouse cell booking app. | Приложение для бронирования складских ячеек. | Қойма ұяшықтарын брондауға арналған қолданба. | As I-26. |
| ☐ | ☐ | I-28 | I am the mobile lead on a small team. | Я веду мобильную разработку в небольшой команде. | Шағын командада мобильді әзірлеуге жетекшілік етемін. | As I-26. |
| ☐ | ☐ | I-29 | In progress, not public yet | В разработке, пока не опубликован | Әзірленуде, әлі жарияланған жоқ | "In progress": RU «в разработке», KK «әзірленуде». "Not public yet": RU «пока не опубликован», KK «әлі жарияланған жоқ». |
| ☐ | ☐ | I-30 | In progress | В разработке | Әзірленуде | "In progress", drawn where the other rows have a year; must stay short. |
| ☐ | ☐ | I-84 | Flutter, mobile app | Flutter, мобильное приложение | Flutter, мобильді қолданба | Added 2026-12-06: "Flutter, mobile app" (the author named the stack). |
| ☐ | ☐ | I-83 | Built with AI assistance (Claude Code) | Сделано с помощью ИИ (Claude Code) | ЖИ көмегімен жасалған (Claude Code) | Added 2026-12-06 on the author's request: a short neutral note. RU «Сделано с помощью ИИ (Claude Code)» (also «при помощи ИИ-ассистента»); KK «ЖИ көмегімен жасалған» uses the abbreviation ЖИ (жасанды интеллект), which may need to be written out. The same text in projects.list[3].note. |

## 5. The photo credit

The Kazakh wording for "graduation photo session" is a guess.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-03 | Photo: graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024. | Фото: выпускная фотосессия, лицей «Білім-Инновация», Тараз, 2024. | Фото: бітірушілердің фототүсірілімі, «Білім-Инновация» лицейі, Тараз, 2024. | Photo credit wording, open item 6 of docs/02. Short form of the lyceum name. KK «бітірушілердің фототүсірілімі» for "graduation photo session" is a guess (also possible: «бітіру фотосессиясы»). |
| ☐ | ☐ | I-05 | Education of Yergali Ussibaliyev: Computer Systems and Software at KBTU, Bilim-Innovation Lyceum in Taraz, and six completed subjects with what each one taught. | Образование Ергали Усибалиева: «Вычислительная техника и программное обеспечение» в КБТУ, лицей «Білім-Инновация» в Таразе и шесть пройденных дисциплин с тем, чему научила каждая. | Ерғали Усибалиевтің білімі: ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, Тараздағы «Білім-Инновация» лицейі және аяқталған алты пән, әрқайсысының не үйреткені. | Short form of the lyceum name in running text. Long sentence; KK ending «әрқайсысының не үйреткені» may read heavy. |

## 6. Kazakh computer-science terms, "lost-and-found"

Terms with no fixed Kazakh form known to the translator.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-31 | A lost-and-found web app for students: Angular frontend, Django REST Framework backend. | Веб-приложение бюро находок для студентов: frontend на Angular, backend на Django REST Framework. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы: frontend Angular-да, backend Django REST Framework-те. | "Lost-and-found": RU «бюро находок», KK «жоғалған және табылған заттар» (descriptive; no fixed Kazakh term known to me). Frontend and backend stay in Latin, like «backend-разработчик». |
| ☐ | ☐ | I-32 | A lost-and-found web app for students. | Веб-приложение бюро находок для студентов. | Студенттерге арналған жоғалған және табылған заттар веб-қолданбасы. | As I-31. |
| ☐ | ☐ | I-43 | OOP basics, file handling, regular expressions, PostgreSQL, and small Pygame games (Snake, Racer, Paint): my first multi-file projects. | Основы ООП, работа с файлами, регулярные выражения, PostgreSQL и небольшие игры на Pygame (Snake, Racer, Paint): мои первые проекты из нескольких файлов. | Объектіге бағытталған бағдарламалау негіздері, файлдармен жұмыс, тұрақты өрнектер, PostgreSQL және Pygame-дегі шағын ойындар (Snake, Racer, Paint): бірнеше файлдан тұратын алғашқы жобаларым. | KK «тұрақты өрнектер» for "regular expressions" (also «регулярлы өрнектер»); OOP is written out in Kazakh and abbreviated ООП in Russian. |
| ☐ | ☐ | I-44 | Core data structures (lists, stacks, queues, hash tables, heaps, binary search trees, graphs) and algorithms (sorting, binary search, BFS and DFS, shortest paths, dynamic programming), with attention to time and space complexity. | Основные структуры данных (списки, стеки, очереди, хеш-таблицы, кучи, двоичные деревья поиска, графы) и алгоритмы (сортировка, двоичный поиск, BFS и DFS, кратчайшие пути, динамическое программирование), с вниманием к временной и пространственной сложности. | Негізгі деректер құрылымдары (тізімдер, стектер, кезектер, хеш-кестелер, үйінділер, екілік іздеу ағаштары, графтар) және алгоритмдер (сұрыптау, екілік іздеу, BFS пен DFS, ең қысқа жолдар, динамикалық бағдарламалау), уақыт пен жад бойынша күрделілікке назар аудара отырып. | Terms: "heaps" KK «үйінділер» (also «үйме», «хип»); "time and space complexity" RU «временной и пространственной сложности», KK «уақыт пен жад бойынша күрделілік» (literally "by time and memory"). |
| ☐ | ☐ | I-45 | A university information system designed with UML (StarUML), built as a Maven multi-module project with JUnit tests. | Информационная система университета, спроектированная с помощью UML (StarUML) и собранная как многомодульный проект Maven с тестами JUnit. | UML (StarUML) арқылы жобаланған және JUnit тесттері бар көпмодульді Maven жобасы ретінде жасалған университеттің ақпараттық жүйесі. | KK: one long noun phrase with two participles; may need to be split. |
| ☐ | ☐ | I-46 | How the operating system manages processes, memory and files; C programs on Linux using system calls, pipes and signals; concurrency with threads, mutexes and semaphores. | Как операционная система управляет процессами, памятью и файлами; программы на C под Linux с системными вызовами, каналами и сигналами; многопоточность: потоки, мьютексы и семафоры. | Операциялық жүйе процестерді, жадты және файлдарды қалай басқарады; Linux-те жүйелік шақыруларды, арналарды және сигналдарды қолданатын C бағдарламалары; ағындар, мьютекстер және семафорлар арқылы параллель орындау. | Terms: "pipes" RU «каналы», KK «арналар»; "threads" KK «ағындар»; "concurrency" RU «многопоточность» (narrower than the English word), KK «параллель орындау». |
| ☐ | ☐ | I-37 | A native macOS app for transferring files to and from Android phones over USB (MTP). | Нативное приложение для macOS для передачи файлов на телефоны Android и с них по USB (MTP). | Android телефондарына және олардан USB (MTP) арқылы файл тасымалдауға арналған macOS-тың нативті қолданбасы. | "Native app" and "to and from": RU «на телефоны Android и с них», KK «телефондарына және олардан»; KK «macOS-тың нативті қолданбасы» may sound Russian-influenced. |
| ☐ | ☐ | I-40 | HTML, CSS, JavaScript, a build script on Node.js | HTML, CSS, JavaScript, скрипт сборки на Node.js | HTML, CSS, JavaScript, Node.js-тегі құрастыру скрипті | "Build script": RU «скрипт сборки», KK «құрастыру скрипті». |

## 7. Words around a year: "since", "graduated", "by", "expected"

The year is drawn large; the words stand above and below it.

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-20 | Since January {year} | С января {year} года | {year} жылдың қаңтарынан бері | Position of {year}: RU "С января" above and "года" below the year; KK everything below the year. |
| ☐ | ☐ | I-21 | junior backend developer at Invictus, a fitness club network. | младший backend-разработчик в Invictus, сети фитнес-клубов. | Invictus фитнес-клубтар желісінде кіші backend-әзірлеушімін. | Read together with I-20. KK is a full sentence with «-мін» ("I am …") because «… бері» needs a predicate; RU continues the line in lower case as in English. |
| ☐ | ☐ | I-22 | Graduated {year} | Выпуск {year} года | {year} жылы бітірдім | Position of {year}. RU uses the neutral «Выпуск … года» instead of «Окончил в … году»; KK «… жылы бітірдім» (also «… жылғы түлек»). |
| ☐ | ☐ | I-23 | by {year} | к {year} году | {year} жылға қарай | Position of {year}. RU has one letter «к» above the year. KK «жылға қарай» ("by") or «жылға дейін» ("until"). |
| ☐ | ☐ | I-24 | to | – | – | A dash instead of a word in both languages ("2024 – 2028"). |
| ☐ | ☐ | I-25 | (expected) | (ожидается) | (күтілуде) | "(expected)": RU «(ожидается)» or «(план)»; KK «(күтілуде)» or «(жоспар бойынша)». |
| ☐ | ☐ | I-54 | Computer Systems and Software at KBTU. I started in 2024 and expect to graduate in 2028. | «Вычислительная техника и программное обеспечение» в КБТУ. Учусь с 2024 года и рассчитываю окончить в 2028 году. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы. 2024 жылы бастадым, 2028 жылы бітіремін деп күтемін. | RU «Учусь с 2024 года» (neutral) for "I started in 2024"; "expect to graduate": RU «рассчитываю окончить», KK «бітіремін деп күтемін». |

## The other flagged strings, page by page

### Home

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-57 | Third year at KBTU · Junior backend developer · Almaty | Третий курс КБТУ · Младший backend-разработчик · Алматы | ҚБТУ, үшінші курс · Кіші backend-әзірлеуші · Алматы | Mono line; KK changes the order («ҚБТУ, үшінші курс»). |
| ☐ | ☐ | I-58 | Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus. | Студент третьего курса КБТУ в Алматы по программе «Вычислительная техника и программное обеспечение» и младший backend-разработчик в Invictus. | Алматыдағы ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының үшінші курс студенті және Invictus-тағы кіші backend-әзірлеуші. | KK endings on Latin names and on the abbreviation: «ҚБТУ-дың», «Invictus-тағы». The same in home.metaDescription and about.bio[0].text. |
| ☐ | ☐ | I-59 | Computer Systems and Software at KBTU, now in the third year. | «Вычислительная техника и программное обеспечение» в КБТУ, сейчас на третьем курсе. | ҚБТУ-дағы «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы, қазір үшінші курстамын. | KK «қазір үшінші курстамын». |
| ☐ | ☐ | I-60 | Where to go next | Куда перейти дальше | Әрі қарай қайда өту керек | KK «Әрі қарай қайда өту керек» ("where one should go next"). |
| ☐ | ☐ | I-61 | Show the stylised portrait | Показать стилизованный портрет | Стильдендірілген портретті көрсету | "Stylised portrait": draft already shown to the author; KK «стильдендірілген» is a loan formation. |

### About

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-48 | Bio | О себе | Өзім туралы | "Bio": RU «О себе» (not «Биография»), KK «Өзім туралы» (not «Өмірбаян»); close to the page title «Обо мне» / «Мен туралы». |
| ☐ | ☐ | I-49 | What I do, what I enjoy, what I have achieved so far, and what I do outside class. | Чем я занимаюсь, что мне нравится, чего я уже достиг и что делаю вне занятий. | Немен айналысамын, маған не ұнайды, осы уақытқа дейін неге қол жеткіздім және сабақтан тыс не істеймін. | RU masculine past («достиг»); the same in education.lead («учился»), about.achievements[2].text («начал»), projects.lead («сделал», «использовал»), projects.list[1].role, projects.skillsLead («работал»). |
| ☐ | ☐ | I-50 | Score: 7.5. | Балл: 7.5. | Балл: 7.5. | The score keeps the point ("7.5") in Russian and Kazakh, where a decimal comma is usual. |
| ☐ | ☐ | I-51 | I started working as a junior backend developer in January 2026, in my second year at KBTU. | Я начал работать младшим backend-разработчиком в январе 2026 года, на втором курсе КБТУ. | 2026 жылдың қаңтарында, ҚБТУ-дың екінші курсында оқып жүргенде, кіші backend-әзірлеуші болып жұмыс істей бастадым. | KK: long sentence, «оқып жүргенде» added for grammar ("while studying in the second year"); no new fact. |
| ☐ | ☐ | I-52 | I am not a member of any formal club. Outside study I work and build side projects. | Я не состою ни в одном официальном клубе. Вне учёбы я работаю и делаю свои проекты. | Ешқандай ресми клубтың мүшесі емеспін. Оқудан тыс уақытта жұмыс істеймін және өз жобаларымды жасаймын. | "Formal club": RU «официальном клубе», KK «ресми клубтың». |

### Education

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-47 | Informatics and mathematics profile. | Профиль: информатика и математика. | Информатика-математика бағыты. | RU «Профиль: информатика и математика» or «Информатико-математическое направление»; KK «бағыты». |

### Projects

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-33 | Team project. I was the team lead and wrote most of the code. | Командный проект. Я руководил командой и написал большую часть кода. | Командалық жоба. Команданың жетекшісі болдым және кодтың көп бөлігін жаздым. | "Team lead": RU «руководил командой», KK «команданың жетекшісі болдым». RU masculine past forms. |
| ☐ | ☐ | I-34 | Finished course project (Web Development) | Завершённый учебный проект («Веб-разработка») | Аяқталған оқу жобасы («Веб-әзірлеу») | "Course project" is written as «учебный проект» / «оқу жобасы», because «курсовой проект» / «курстық жоба» means a graded term paper. |
| ☐ | ☐ | I-35 | A course project in object-oriented programming, designed with UML. | Учебный проект по объектно-ориентированному программированию, спроектированный с помощью UML. | Объектіге бағытталған бағдарламалау пәні бойынша UML арқылы жобаланған оқу жобасы. | As I-34; KK word order. |
| ☐ | ☐ | I-36 | Team project. My part was users and authentication. | Командный проект. Моя часть — пользователи и аутентификация. | Командалық жоба. Менің бөлігім — пайдаланушылар және аутентификация. | "Users and authentication": checked for meaning only. |
| ☐ | ☐ | I-38 | Public on GitHub under the MIT licence | Опубликован на GitHub под лицензией MIT | GitHub-та MIT лицензиясымен жарияланған | "Public on GitHub": RU «Опубликован», KK «жарияланған». |
| ☐ | ☐ | I-39 | Online | В сети | Желіде | "Online": RU «В сети» (also «Онлайн», «Опубликован»), KK «Желіде». |
| ☐ | ☐ | I-41 | Status | Статус | Күйі | KK «Күйі» or «Мәртебесі» or «Статус». |
| ☐ | ☐ | I-42 | Projects of Yergali Ussibaliyev: Tether, Lost & Found, a university information system, Sandyq and this website, with the role, the technologies and the status of each. | Проекты Ергали Усибалиева: Tether, Lost & Found, информационная система университета, Sandyq и этот сайт; для каждого указаны роль, технологии и статус. | Ерғали Усибалиевтің жобалары: Tether, Lost & Found, университеттің ақпараттық жүйесі, Sandyq және осы сайт; әрқайсысындағы рөлі, технологиялары мен күйі көрсетілген. | KK: third person («рөлі») in the description, first person on the page. |

### Plans

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-53 | What I plan to study, and where I want to be as an engineer in one to two years and in the long term. | Что я планирую изучать и каким инженером хочу стать через один-два года и в долгосрочной перспективе. | Не оқуды жоспарлаймын және бір-екі жылдан кейін әрі ұзақ мерзімде қандай инженер болғым келеді. | "Where I want to be as an engineer" is turned into "what kind of engineer I want to become" in both languages. |
| ☐ | ☐ | I-55 | Grow from a junior into a mid-level backend engineer. | Вырасти из младшего разработчика в backend-инженера среднего уровня (middle). | Кіші әзірлеушіден орта деңгейдегі (middle) backend-инженерге дейін өсу. | "From a junior": RU «из младшего разработчика», KK «кіші әзірлеушіден» (the word "developer" is added to both). |

### Contact

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-69 | All three fields are required. Please read the privacy statement below before you send. | Все три поля обязательны. Перед отправкой, пожалуйста, прочитайте раздел «Конфиденциальность» ниже. | Үш өрістің барлығы міндетті. Жібермес бұрын төмендегі «Құпиялылық» бөлімін оқып шығуыңызды сұраймын. | "The privacy statement below" is written as "the section «Конфиденциальность» / «Құпиялылық» below", the heading the visitor sees. KK «сұраймын» for "please". |
| ☐ | ☐ | I-70 | Name | Имя | Атыңыз | KK «Атыңыз» ("your name"), to match the messages; RU «Имя». |
| ☐ | ☐ | I-71 | Email | Электронная почта | Электрондық пошта | "Email" is written as «Электронная почта» / «Электрондық пошта»; shorter: «Email». |
| ☐ | ☐ | I-72 | The name must be at least 2 characters long. | Имя должно содержать не менее 2 символов. | Атыңыз кемінде 2 таңбадан тұруы керек. | KK pattern «кемінде … таңбадан тұруы керек» / «… таңбадан аспауы керек», used in all six length messages. |
| ☐ | ☐ | I-73 | Thank you. Your message was sent. I will reply to the email address you gave. | Спасибо. Ваше сообщение отправлено. Я отвечу на указанный вами адрес электронной почты. | Рақмет. Хабарламаңыз жіберілді. Сіз көрсеткен электрондық пошта мекенжайына жауап беремін. | KK «Рақмет» (current spelling; older «Рахмет»). The same in thanks.lead. |
| ☐ | ☐ | I-74 | The form asks only for your name, an email address for the reply, and your message. | Форма запрашивает только ваше имя, адрес электронной почты для ответа и ваше сообщение. | Форма тек атыңызды, жауап беруге арналған электрондық пошта мекенжайын және хабарламаңызды сұрайды. | Privacy statement, paragraph 1. |
| ☐ | ☐ | I-75 | Nothing is sent until you press Send. Then the three fields go to Web3Forms, a form service run by another company on servers in the United States. It forwards the message to my mailbox and may keep a copy. | Ничего не отправляется, пока вы не нажмёте «Отправить». После этого три поля передаются в Web3Forms — сервис форм, которым управляет другая компания и серверы которого находятся в США. Он пересылает сообщение на мой почтовый ящик и может сохранить копию. | Сіз «Жіберу» түймесін баспайынша ештеңе жіберілмейді. Содан кейін үш өріс Web3Forms қызметіне жіберіледі: бұл — басқа компания басқаратын, серверлері Америка Құрама Штаттарында орналасқан форма қызметі. Ол хабарламаны менің пошта жәшігіме жолдайды және оның көшірмесін сақтауы мүмкін. | Privacy statement, paragraph 2. KK sentence about Web3Forms is restructured with a colon and a dash; "run by another company" RU «которым управляет другая компания», KK «басқа компания басқаратын». |
| ☐ | ☐ | I-76 | Only I read the message, and I use it only to reply. It is not shared, published or used for anything else. | Сообщение читаю только я и использую его только для ответа. Оно не передаётся другим, не публикуется и не используется ни для чего другого. | Хабарламаны тек мен оқимын және оны тек жауап беру үшін пайдаланамын. Ол ешкімге берілмейді, жарияланбайды және басқа ешбір мақсатта қолданылмайды. | Privacy statement, paragraph 3. "Not shared": RU «не передаётся другим», KK «ешкімге берілмейді». |
| ☐ | ☐ | I-77 | I delete a message after I have replied, and at the latest 90 days after it was sent. You can ask me to delete it earlier through any of the links above. | Я удаляю сообщение после ответа на него и не позднее чем через 90 дней после отправки. Вы можете попросить меня удалить его раньше через любую из ссылок выше. | Жауап бергеннен кейін хабарламаны өшіремін, ал ең кеш дегенде ол жіберілгеннен кейін 90 күн өткен соң өшіремін. Жоғарыдағы кез келген сілтеме арқылы оны ертерек өшіруді сұрай аласыз. | Privacy statement, paragraph 4. KK repeats «өшіремін»; "at the latest" KK «ең кеш дегенде». |
| ☐ | ☐ | I-78 | This site has no analytics and no advertising, and its pages load nothing from other sites. To remember your language and theme it saves two small values in your browser; they are never sent anywhere. | На этом сайте нет аналитики и рекламы, а его страницы ничего не загружают с других сайтов. Чтобы запомнить ваш язык и тему, сайт сохраняет в вашем браузере два небольших значения; они никуда не отправляются. | Бұл сайтта аналитика да, жарнама да жоқ, ал оның беттері басқа сайттардан ештеңе жүктемейді. Тіліңіз бен тақырыбыңызды есте сақтау үшін сайт браузеріңізде екі шағын мәнді сақтайды; олар ешқайда жіберілмейді. | Privacy statement, paragraph 5. "Two small values": RU «два небольших значения», KK «екі шағын мән». |
| ☐ | ☐ | I-79 | The hosting provider keeps its own technical logs and sets one technical cookie for its browser check. I control neither. | Хостинг-провайдер ведёт собственные технические журналы и устанавливает один технический файл cookie для своей проверки браузера. Ни тем, ни другим я не управляю. | Хостинг провайдері өзінің техникалық журналдарын жүргізеді және браузерді тексеру үшін бір техникалық cookie файлын орнатады. Бұл екеуін де мен басқармаймын. | Privacy statement, paragraph 6. "Cookie" stays in Latin. "Its browser check": RU «своей проверки браузера», KK «браузерді тексеру үшін» (the word "its" is lost in Kazakh). |
| ☐ | ☐ | I-80 | Contact Yergali Ussibaliyev through GitHub, LinkedIn, Telegram or a short form. With a short statement on what happens to your message. | Связаться с Ергали Усибалиевым можно через GitHub, LinkedIn, Telegram или короткую форму. С кратким объяснением того, что происходит с вашим сообщением. | Ерғали Усибалиевпен GitHub, LinkedIn, Telegram немесе қысқа форма арқылы байланысуға болады. Хабарламаңызбен не болатыны туралы қысқа түсіндірме бар. | Second sentence is a fragment in English; KK adds «бар» ("there is") to make a sentence. |

### Contact: confirmation page

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-81 | Back to Contact | Назад к странице «Контакты» | «Байланыс» бетіне оралу | RU «Назад к странице «Контакты»», KK ««Байланыс» бетіне оралу». |

### Page not found

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-82 | This address does not exist on the site. The link may be old or mistyped. | Такого адреса на сайте нет. Возможно, ссылка устарела или в ней опечатка. | Сайтта мұндай мекенжай жоқ. Сілтеме ескірген немесе қате терілген болуы мүмкін. | "Mistyped": RU «в ней опечатка», KK «қате терілген». |

### Every page (labels)

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-62 | Theme: system. Switch to light. | Тема: как в системе. Переключить на светлую. | Тақырып: жүйедегідей. Жарық тақырыпқа ауыстыру. | "Theme": KK «тақырып» also means "topic"; draft already shown to the author. The same in site.themeLight, site.themeDark and contact.privacy[4]. |
| ☐ | ☐ | I-63 | Main | Основная | Негізгі | Read by a screen reader together with the word "navigation"; RU «Основная», KK «Негізгі». |
| ☐ | ☐ | I-64 | Last updated | Последнее обновление | Соңғы жаңарту | Stands before a date; RU «Последнее обновление» or «Обновлено», KK «Соңғы жаңарту» or «Жаңартылған күні». |
| ☐ | ☐ | I-65 | Yergali Ussibaliyev, the name in white letters on black. | Ергали Усибалиев, имя белыми буквами на чёрном фоне. | Ерғали Усибалиев, қара фонда ақ әріптермен жазылған есім. | KK word order. |

### Language chooser

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-66 | Read the site in English | Читать сайт на русском | Сайтты қазақ тілінде оқу | RU «на русском», KK «қазақ тілінде» (also «қазақша»). |
| ☐ | ☐ | I-67 | Suggested for you | Предложено для вас | Сізге ұсынылады | RU «Предложено для вас» or «Рекомендуем вам»; KK «Сізге ұсынылады». |

### Closing sheet

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-68 | GitHub, LinkedIn, Telegram, / or a short form. | GitHub, LinkedIn, Telegram / или короткая форма. | GitHub, LinkedIn, Telegram / немесе қысқа форма. | Two display lines; the comma before "or" is dropped in both languages. |

### Home: links to the pages

| OK RU | OK KK | # | English | Russian | Kazakh | What to look at |
|:-:|:-:|---|---|---|---|---|
| ☐ | ☐ | I-56 | Finish the degree in 2028, grow into a mid-level backend engineer, then build my own products. | Окончить бакалавриат в 2028 году, вырасти до backend-инженера среднего уровня (middle), затем создавать собственные продукты. | 2028 жылы бакалавриатты аяқтау, орта деңгейдегі (middle) backend-инженерге дейін өсу, содан кейін өз өнімдерімді жасау. | "The degree" is written as «бакалавриат», as on the Plans page; RU and KK add "(middle)" as in the confirmed term. |

## Corrections

| # | Language | Better wording | Who |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

## Who read it

| Reader | Language read | Date | Strings read (all, or the numbers) |
|---|---|---|---|
| | | | |
| | | | |
