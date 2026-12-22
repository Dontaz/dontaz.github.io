const NEWS = [
    {
        date: "2027-03-01",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 3.1)",
        description: "Глобальная переработка текста и исправление пунктуации в тексте.",
        categories: ["Планы", "Моды"]
    },
    {
        date: "2027-02-25",
        title: "Новая страница на сайте: Tier List (Movies)",
        description: 'Сделать Tier List — список просмотренных мною фильмов, мультфильмов, сериалов с моими оценками <a href="https://dontaz.com/top/movies" target="_blank" rel="noopener">dontaz.com/top/movies</a> (<a href="https://dontaz.com/top" target="_blank" rel="noopener">dontaz.com/top</a>)',
        categories: ["Планы", "Сайты"]
    },
    {
        date: "2027-02-20",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.1)",
        description: "Сделать фильную редактуру всего текста, перейти из категории «машинный перевод» в «ручной перевод».",
        categories: ["Планы", "Моды"]
    },
    {
        date: "2027-01-26",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.09)",
        description: "Отредактировать все строки диалогов персонажа Nana и с Nana; Отредактировать все строки диалогов персонажа Zenith и с Zenith.",
        categories: ["Планы", "Моды"]
    },
    {
        date: "2026-12-26",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.08)",
        description: "Отредактировать все строки диалогов персонажа Ren и с Ren; Отредактировать все строки диалогов персонажа Rando и с Rando.",
        categories: ["Планы", "Моды"]
    },
    {
        date: "2026-12-20",
        title: "Обновление Userscript — «SteamDB & PCGamingWiki for Steam» (Версия 1.8)",
        description: 'Описание скрипта теперь на английском. Изменены ссылки на обновление скрипта. <a href="https://github.com/Dontaz/dontaz-user_scripts#steamdb--pcgamingwiki--howlongtobeat-for-steam" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2026-12-19",
        title: "Обновление Userscript — «SteamDB & PCGamingWiki for Steam» (Версия 1.7)",
        description: 'Исправление отображения рейтинга по формуле SteamDB в связи обновлением кода страниц Steam. <a href="https://github.com/Dontaz/dontaz-user_scripts#steamdb--pcgamingwiki--howlongtobeat-for-steam" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2026-12-18",
        title: "Фикс для сайта «Тест декодера видео (Video Support Test)»",
        description: 'Исправлен тест на многих смартфонах. Сайт: <a href="https://dontaz.com/video-support" target="_blank" rel="noopener">dontaz.com/video-support</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-12-16",
        title: "Иконки у карточек на главной странице",
        description: 'У карточек в Хабе теперь вместо эмодзи отображаются иконки/логотипы сайтов. Ссылка на главную страницу: <a href="https://dontaz.com" target="_blank" rel="noopener">dontaz.com</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-12-15",
        title: "Новый способ поддержать меня",
        description: 'Зарегистрировался на платформе «Donatty» для принятия финансовых пожертвований. Ссылка на страницу для донатов: <a href="https://donatty.com/dontaz" target="_blank" rel="noopener">donatty.com/dontaz</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-12-15",
        title: "Новая страница на сайте: /mods",
        description: 'Новая страница на сайте со списком всех моих модов. Ссылка на страницу: <a href="https://dontaz.com/mods" target="_blank" rel="noopener">dontaz.com/mods</a>',
        categories: ["Сайты", "Моды"]
    },
    {
        date: "2026-12-14",
        title: "Обновление некоторых изображений на карточках персональной страницы",
        description: 'Изменены изображения у некоторых карточек. Ссылка на страницу: <a href="https://dontaz.com/personal-page" target="_blank" rel="noopener">dontaz.com/personal-page</a>; Зеркало: <a href="https://dontaz.github.io/personal-page" target="_blank" rel="noopener">dontaz.github.io/personal-page</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-12-13",
        title: "Улучшение страниц с модами",
        description: 'Улучшение дизайна страниц; Ускорение загрузки страниц; Страницы теперь корректно индексируются поисковыми системами (теперь их можно найти в поисковой выдаче. Пример страницы: <a href="https://dontaz.com/mods/the-midnight-walk" target="_blank" rel="noopener">dontaz.com/mods/the-midnight-walk</a>',
        categories: ["Сайты", "Моды"]
    },
    {
        date: "2026-12-12",
        title: "Закрытие зеркала сайта на vercel",
        description: 'Зеркало <a href="https://dontaz.vercel.app/" target="_blank" rel="noopener">dontaz.vercel.app/</a> условно удалено. Из-за частых проблем с деплоем стало сложно сохранять работоспособность сайта. Само зеркало будет продолжать работать, но стабильность не гарантирована (база знаний постоянно отваливается на vercel). Текущие рабочие ссылки: <a href="https://dontaz.com/" target="_blank" rel="noopener">dontaz.com/</a>, <a href="https://dontaz.github.io/" target="_blank" rel="noopener">dontaz.github.io/</a>, <a href="https://dontaz.pages.dev/" target="_blank" rel="noopener">dontaz.pages.dev/</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-12-04",
        title: "Обновление перевода основной страницы",
        description: 'Вынес английскую версию сайта на отдельную страницу. Русская версия: <a href="https://dontaz.com/" target="_blank" rel="noopener">dontaz.com/</a>; Английская версия: <a href="https://dontaz.com/en.html" target="_blank" rel="noopener">dontaz.com/en.html</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-12-02",
        title: "ПЕРЕЕЗД сайта «База знаний» на зеркалах",
        description: 'Ссылка на базу знаний изменена у зеркал сайта (dontaz.com не затронут). Список: <a href="https://dontaz.github.io/" target="_blank" rel="noopener">dontaz.github.io/</a> → <a href="https://dontaz.github.io/knowledge-base" target="_blank" rel="noopener">dontaz.github.io/knowledge-base</a>; <a href="https://dontaz.vercel.app/" target="_blank" rel="noopener">dontaz.vercel.app/</a> → <a href="https://dontaz.vercel.app/knowledge-base" target="_blank" rel="noopener">dontaz.vercel.app/knowledge-base</a>; <a href="https://dontaz.pages.dev/" target="_blank" rel="noopener">dontaz.pages.dev/</a> → <a href="https://dontaz.pages.dev/knowledge-base" target="_blank" rel="noopener">dontaz.pages.dev/knowledge-base</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-12-02",
        title: "Улучшение сайта «База знаний»",
        description: 'Улучшена кнопка «убрать из избранного»: на смартфонах она теперь видна всегда и увеличена в размерах; Изменён дизайн кнопки. Индикатор избранного уменьшен и перенесён в левый-верхний угол. Изменена иконка сайта. <a href="https://dontaz.com/knowledge-base" target="_blank" rel="noopener">dontaz.com/knowledge-base</a> / <a href="https://dontaz.github.io/knowledge-base" target="_blank" rel="noopener">dontaz.github.io/knowledge-base</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-11-27",
        title: "Новый инструмент: Дайс-роллер (Dice Roller)",
        description: 'Бросок кубиков для D&D и настольных игр: d4, d6, d8, d10, d12, d20, d100 и кастомные дайсы. Найти можно тут: <a href="https://dontaz.com/dice" target="_blank" rel="noopener">dontaz.com/dice</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-11-26",
        title: "Новый инструмент: Тест декодера видео (Video Support Test)",
        description: 'Проверьте, какие форматы видео декодирует ваш браузер. Локальный тест, мгновенный результат и проверка собственного файла. Ничего не отправляется на сервер. Найти можно тут: <a href="https://dontaz.com/video-support" target="_blank" rel="noopener">dontaz.com/video-support</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-11-17",
        title: "Улучшение персональной страницы",
        description: 'Повышена стабильность и скорость загрузки сайта. <a href="https://dontaz.com/personal-page" target="_blank" rel="noopener">dontaz.com/personal-page</a> / <a href="https://dontaz.github.io/personal-page" target="_blank" rel="noopener">dontaz.github.io/personal-page</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-11-13",
        title: "Новый инструмент: Тест декодера изображений (Image Support Test)",
        description: 'Проверьте, какие форматы изображений декодирует ваш браузер. Локальный тест, мгновенный результат и проверка собственного файла. Ничего не отправляется на сервер. Найти можно тут: <a href="https://dontaz.com/image-support" target="_blank" rel="noopener">dontaz.com/image-support</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-11-08",
        title: "Обновление русификатора для игры «Gloomy Eyes» (Версия 1.1)",
        description: 'Название корейского языка в настройках игры было не на русском — исправлено; Автоматический установщик не удалял некоторые файлы русификатора после удаления через программу — исправлено; Новый файл «Возможные ошибки.txt», который добавляется в папку с игрой при установке русификатора. В нём можно найти решения проблем с русификатором; В архив для ручной установки добавлен файл «Возможные ошибки.txt» и «Удалить русификатор.exe» (для быстрого удаления файлов русификатора). Если не хотите доверять «.exe» файлу, то не копируйте его в папку с игрой из архива; Для установщика изменена иконка.\n\nСкачать можно тут <a href="https://dontaz.com/mods/gloomy-eyes" target="_blank" rel="noopener">dontaz.com/mods/gloomy-eyes</a> или тут <a href="https://github.com/Dontaz/GloomyEyes-RU" target="_blank" rel="noopener">github.com/Dontaz/GloomyEyes-RU</a>',
        categories: ["Моды"]
    },
    {
        date: "2026-11-06",
        title: "Новый русификатор для игры «Gloomy Eyes» (Версия 1.0)",
        description: 'Скачать можно тут <a href="https://dontaz.com/mods/gloomy-eyes" target="_blank" rel="noopener">dontaz.com/mods/gloomy-eyes</a> или тут <a href="https://github.com/Dontaz/GloomyEyes-RU" target="_blank" rel="noopener">github.com/Dontaz/GloomyEyes-RU</a>',
        categories: ["Моды"]
    },
    {
        date: "2026-10-29",
        title: "Улучшение иконок всех страниц на сайтах",
        description: 'Исправление, улучшение, изменение и оптимизация иконок станиц на сайтах. Это коснулось основной страницы, /knowledge-base, /news, /personal-page, /reader, /timer, /top, /top/games, /games/chess, /games/2048, /alt-codes. <a href="https://dontaz.com/" target="_blank" rel="noopener">dontaz.com</a> / <a href="https://dontaz.github.io" target="_blank" rel="noopener">dontaz.github.io</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-10-24",
        title: "Обновление для главной страницы сайта",
        description: 'Улучшены шрифты. Улучшен дизайн сайта на смартфонах и компьютерах с небольшими экранами. <a href="https://dontaz.com/" target="_blank" rel="noopener">dontaz.com</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-10-23",
        title: "Новая игра на сайте: шахматы",
        description: '<a href="https://dontaz.com/games/chess" target="_blank" rel="noopener">dontaz.com/games/chess</a>',
        categories: ["Сайты", "Игры"]
    },
    {
        date: "2026-10-18",
        title: "Новый инструмент: Таймер и секундомер (Timer & Stopwatch)",
        description: '<a href="https://dontaz.com/timer" target="_blank" rel="noopener">dontaz.com/timer</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-10-20",
        title: "Новая игра на сайте: 2048",
        description: '<a href="https://dontaz.com/games/2048" target="_blank" rel="noopener">dontaz.com/games/2048</a>',
        categories: ["Сайты", "Игры"]
    },
    {
        date: "2026-10-19",
        title: "Новая страница на сайте: Новости моих проектов",
        description: '<a href="https://dontaz.com/news" target="_blank" rel="noopener">dontaz.com/news</a> / <a href="https://dontaz.github.io/news" target="_blank" rel="noopener">dontaz.github.io/news</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-10-18",
        title: "Новый инструмент: Шпаргалка с Alt кодами (Alt Codes Cheat Sheet)",
        description: '<a href="https://dontaz.com/alt-codes" target="_blank" rel="noopener">dontaz.com/alt-codes</a> / <a href="https://dontaz.github.io/alt-codes" target="_blank" rel="noopener">dontaz.github.io/alt-codes</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-10-18",
        title: "Обновление для главной страницы сайта",
        description: 'Добавлены различные визуальные темы, выбрать можно в правом-верхнем углу сайта. <a href="https://dontaz.com/" target="_blank" rel="noopener">dontaz.com</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-10-10",
        title: "Новая страница на сайте: Tier List (Games)",
        description: 'Сделал Tier List — список пройденных мною игр с моими оценками <a href="https://dontaz.com/top/games" target="_blank" rel="noopener">dontaz.com/top/games</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-10-03",
        title: "Новый инструмент: Читалка книг (Book Reader)",
        description: '<a href="https://dontaz.com/reader" target="_blank" rel="noopener">dontaz.com/reader</a> / <a href="https://dontaz.github.io/reader" target="_blank" rel="noopener">dontaz.github.io/reader</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-09-27",
        title: "Портирование русификатора для игры «Wanderstop» на Switch",
        categories: ["Моды"]
    },
    {
        date: "2026-09-27",
        title: "Новый инструмент: Генератор QR кодов (QR Code Generator)",
        description: '<a href="https://dontaz.com/qr-generator" target="_blank" rel="noopener">dontaz.com/qr-generator</a> / <a href="https://dontaz.github.io/qr-generator" target="_blank" rel="noopener">dontaz.github.io/qr-generator</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-09-26",
        title: "Отдельные страницы для модов",
        description: 'У каждого моего русификатора теперь есть отдельная страница на сайте (<a href="https://dontaz.com" target="_blank" rel="noopener">dontaz.com</a>) и в карточках модов на персональной странице (<a href="https://dontaz.com/personal-page" target="_blank" rel="noopener">dontaz.com/personal-page</a> / <a href="https://dontaz.github.io/personal-page" target="_blank" rel="noopener">dontaz.github.io/personal-page</a>)',
        categories: ["Моды", "Сайты"]
    },
    {
        date: "2026-09-23",
        title: "Удалён goatcounter (счётчик посетителей) со всех страниц",
        categories: ["Сайты"]
    },
    {
        date: "2026-09-22",
        title: "Новый сайт и домен",
        description: '<a href="https://dontaz.com" target="_blank" rel="noopener">dontaz.com</a>',
        categories: ["Сайты"]
    },
    {
        date: "2026-09-22",
        title: "Новый инструмент: Randomizer",
        description: 'Генератор случайных чисел. Найти можно тут: <a href="https://dontaz.com/randomizer" target="_blank" rel="noopener">dontaz.com/randomizer</a> / <a href="https://dontaz.github.io/randomizer" target="_blank" rel="noopener">dontaz.github.io/randomizer</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-09-12",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 3.0)",
        description: "Переведены текстуры и незначительные улучшения текста.",
        categories: ["Моды"]
    },
    {
        date: "2026-09-12",
        title: "Новый русификатор для демо версии игры «Catfall» (Версия 1.0)",
        categories: ["Моды"]
    },
    {
        date: "2026-09-05",
        title: "Обновление сайта «База знаний» (Knowledge Base)",
        description: "Новый логотип, фикс якоря, фикс прокрутки при открытой карточке.",
        categories: ["Сайты"]
    },
    {
        date: "2026-08-19",
        title: "Обновление русификатора для «Tukoni: Forest Keepers» (Версия 1.2)",
        categories: ["Моды"]
    },
    {
        date: "2026-08-18",
        title: "Новый русификатор для игры «Tukoni: Forest Keepers» (Версия 1.0)",
        categories: ["Моды"]
    },
    {
        date: "2026-08-18",
        title: "Обновление русификатора для «Tukoni: Forest Keepers» (Версия 1.1)",
        categories: ["Моды"]
    },
    {
        date: "2026-06-12",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.07)",
        description: "Отредактированы все строки диалогов персонажа CloudKid и с CloudKid; Отредактированы все строки диалогов персонажа Monster и с Monster; Небольшие исправления диалогов у персонажа Gerald; Добавлена возможность ставить русификатор вручную через архив без установщика; Исправлен шрифт для дислексиков, теперь он работает, если его включить в настройках игры; Обновлён код установщика до новой версии (немного другая структура кода, обновлён дизайн); Установщик теперь имеет цифровую подпись (Digital Signature) для подтверждения подлинности и целостности файлов.",
        categories: ["Моды"]
    },
    {
        date: "2026-05-26",
        title: "Обновление Userscript — «SteamDB & PCGamingWiki for Steam» (Версия 1.6)",
        description: 'Добавлена новая возможность — HowLongToBeat. Скрипт переименован в «SteamDB & PCGamingWiki & HowLongToBeat for Steam». Фикс отсутствия названия и скриншотов region locked игры. <a href="https://github.com/Dontaz/dontaz-user_scripts#steamdb--pcgamingwiki--howlongtobeat-for-steam" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2026-05-13",
        title: "Обновление дизайна сайта «База знаний» (Knowledge Base)",
        categories: ["Сайты"]
    },
    {
        date: "2026-04-29",
        title: "Обновление дизайна сайта «Персональная страница» (Personal Page)",
        categories: ["Сайты"]
    },
    {
        date: "2026-03-06",
        title: "Обновление Userscript — «SteamDB & PCGamingWiki for Steam» (Версия 1.4)",
        description: '<a href="https://github.com/Dontaz/dontaz-user_scripts#steamdb--pcgamingwiki--howlongtobeat-for-steam" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2026-01-28",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.06)",
        description: "Отредактированы все строки диалогов персонажа DemonHunter и с DemonHunter; Отредактированы все строки диалогов персонажа Gerald и с Gerald; Изменено название одного растения; Улучшен перевод у Boro; Улучшен перевод в начальной заставке игры.",
        categories: ["Моды"]
    },
    {
        date: "2026-01-21",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.05)",
        description: "Отредактированы все строки диалогов персонажа Birdperson (Bird) и с Birdperson (Bird); Улучшен перевод интерфейса во многих местах; Отредактированы дополнительные части интерфейса; Отредактированы дополнительные монологи главной героини; Отредактированы все строки диалогов персонажа Jerry (Business) и с Jerry (Business); Отредактированы все строки диалогов персонажа Larry (Business) и с Larry (Business); Отредактированы все строки диалогов персонажа Terry (Business) и с Terry (Business); Отредактированы все строки диалогов персонажа Harry (Business) и с Harry (Business); Отредактированы все строки TeaLoop.",
        categories: ["Моды"]
    },
    {
        date: "2026-01-20",
        title: "Новый инструмент: Конструктор графиков (Simple Chart Builder)",
        description: '<a href="https://dontaz.com/simple-chart-builder" target="_blank" rel="noopener">dontaz.com/simple-chart-builder</a> / <a href="https://dontaz.github.io/simple-chart-builder" target="_blank" rel="noopener">dontaz.github.io/simple-chart-builder</a>',
        categories: ["Сайты", "Инструменты"]
    },
    {
        date: "2026-01-20",
        title: "Добавление на сайт GoatCounter",
        description: "Добавление счётчика посетителей на сайт — GoatCounter, не собирает никаких персональных данных.",
        categories: ["Сайты"]
    },
    {
        date: "2026-01-16",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.04)",
        description: "Отредактированы все строки диалогов персонажа Боро и с Боро; Улучшен перевод интерфейса в некоторых местах; Изменено имя одного из персонажей; Заменён шрифт, чтобы текст лучше вмещался в проблемных местах игры.",
        categories: ["Моды"]
    },
    {
        date: "2025-12-26",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.03.8)",
        description: "Отредактировано 80% строк диалогов персонажа Боро и с Боро; Улучшен перевод интерфейса в некоторых местах.",
        categories: ["Моды"]
    },
    {
        date: "2025-12-20",
        title: "Новый Userscript — «SteamDB & PCGamingWiki for Steam»",
        description: '<a href="https://github.com/Dontaz/dontaz-user_scripts#steamdb--pcgamingwiki--howlongtobeat-for-steam" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2025-12-13",
        title: "Новый Userscript — «Kinopoisk & IMDb Search + Cross-Site Links»",
        description: '<a href="https://github.com/Dontaz/dontaz-user_scripts#kinopoisk--imdb-search--cross-site-links" target="_blank" rel="noopener">Страница на GitHub</a>',
        categories: ["Инструменты", "Userscript"]
    },
    {
        date: "2025-12-13",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.03)",
        description: "Отредактированы все строки интерфейса, внутренних монологов, названий растений, текстов книг и писем; Добавлен кириллический шрифт для дислексиков (включается в настройках игры).",
        categories: ["Моды"]
    },
    {
        date: "2025-12-10",
        title: "Обновил дизайн сайта «Персональная страница» (Personal Page)",
        categories: ["Сайты"]
    },
    {
        date: "2025-12-03",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.02)",
        description: "Отредактировано 70% строк от интерфейса, внутренних монологов, текста книг, названий растений и имён. Диалоги почти не задеты.",
        categories: ["Моды"]
    },
    {
        date: "2025-12-03",
        title: "Обновление русификатора для игры «Wanderstop» (Версия 1.01)",
        description: "Переведён весь интерфейс; Переведены некоторые имена; Небольшая частичная редактура; Подобраны шрифты.",
        categories: ["Моды"]
    },
    {
        date: "2025-11-30",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.9)",
        categories: ["Моды"]
    },
    {
        date: "2025-11-25",
        title: "Запуск персональной страницы (Personal page)",
        description: 'Новый сайт по ссылке <a href="https://dontaz.github.io/personal-page" target="_blank" rel="noopener">dontaz.github.io/personal-page</a> с личными проектами',
        categories: ["Сайты"]
    },
    {
        date: "2025-10-29",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.8)",
        categories: ["Моды"]
    },
    {
        date: "2025-08-30",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.7)",
        categories: ["Моды"]
    },
    {
        date: "2025-08-19",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.6)",
        categories: ["Моды"]
    },
    {
        date: "2025-08-01",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.5)",
        categories: ["Моды"]
    },
    {
        date: "2025-07-13",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.4)",
        categories: ["Моды"]
    },
    {
        date: "2025-07-03",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.3)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-25",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.2)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-20",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.1)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-14",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 2.0)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-13",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.9.1)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-12",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.9)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-09",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.8)",
        categories: ["Моды"]
    },
    {
        date: "2025-06-06",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.7)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-25",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.6)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-19",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.5)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-17",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.4)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-16",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.3)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-15",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.2)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-14",
        title: "Обновление русификатора для игры «The Midnight Walk» (Версия 1.1)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-12",
        title: "Новый русификатор для игры «The Midnight Walk» (Версия 1.0)",
        categories: ["Моды"]
    },
    {
        date: "2025-05-10",
        title: "Новый русификатор для игры «Wanderstop» (Версия 1.0)",
        categories: ["Моды"]
    },
    {
        date: "2024-11-13",
        title: "Запуск сайта «База знаний» (Knowledge Base)",
        description: 'В свет вышла первая версия базы знаний. Ссылка была <a href="https://dontaz.github.io/" target="_blank" rel="noopener">dontaz.github.io</a>, теперь служит зеркалом основного сайта. Новые ссылки: <a href="https://dontaz.github.io/knowledge-base" target="_blank" rel="noopener">dontaz.github.io/knowledge-base</a> и <a href="https://dontaz.com/knowledge-base" target="_blank" rel="noopener">dontaz.com/knowledge-base</a>',
        categories: ["Сайты", "Инструменты"],
    }
];
