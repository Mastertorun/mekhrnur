/* Готовые шаблоны страниц и целых альбомов. Тексты парами «русский~узбекский». */
// Макеты со свободным местом под текст: доли страницы [x, y, ширина, высота]
const LAYN = {
  n1: [[.08, .07, .84, .6]], n2: [[.07, .09, .42, .5], [.51, .09, .42, .5]], n3: [[.06, .1, .5, .8]], n4: [0, 1, 2].map(i => [.06 + i * .3, .12, .28, .42]),
  n5: [[.06, .07, .56, .56], [.65, .07, .29, .27], [.65, .36, .29, .27]], n6: [[.07, .08, .42, .4], [.51, .52, .42, .4]], n7: [[.27, .08, .46, .46]],
  n8: [[.12, .07, .32, .33], [.56, .07, .32, .33], [.12, .52, .32, .33], [.56, .52, .32, .33]], n9: [[.08, .2, .84, .5]] };
// n имя, g раздел, lay макет, m форма снимков, bg фон, pt узор, st наклейки [вид, цвет, x, y, размер, поворот]
// f места для подписи: [x, y, ширина, подсказка, размер, строк, заголовок, линии для ручки]
const Q = { day: 'В этот день мы…~Shu kuni biz…', who: 'Кто на снимке~Suratda kim', fun: 'Смешнее всего было, когда…~Eng kulgilisi…', rem: 'Запомнить навсегда:~Abadiy esda qolsin:', here: 'Здесь тебе…~Bu yerda sen…', love: 'Люблю тебя за…~Seni sevaman, chunki…', name: 'Имя~Ism' };
const TPL = {
  story: { n: 'История~Hikoya', g: 'note', lay: 'n1', f: [[.5, .81, .8, Q.day, .16, 3]] },
  letter: { n: 'Письмо рядом~Yonida xat', g: 'note', lay: 'n3', f: [[.77, .5, .34, Q.here, .15, 8]] },
  pair: { n: 'Двое и слова~Ikki surat va soʻz', g: 'note', lay: 'n2', f: [[.5, .77, .8, Q.fun, .16, 3]] },
  strip: { n: 'Три кадра~Uch kadr', g: 'note', lay: 'n4', m: 'r', f: [[.5, .74, .8, Q.day, .16, 3]] },
  main: { n: 'Главное и детали~Asosiysi va mayda-chuyda', g: 'note', lay: 'n5', f: [[.5, .8, .84, Q.rem, .16, 3]] },
  chess: { n: 'Шахматы~Shaxmat', g: 'note', lay: 'n6', f: [[.72, .28, .36, Q.who, .15, 4], [.28, .72, .36, Q.fun, .15, 4]] },
  cards: { n: 'Подписи к каждому~Har biriga izoh', g: 'note', lay: 'n8', f: [[.28, .445, .38, Q.who, .12, 1], [.72, .445, .38, Q.who, .12, 1], [.28, .895, .38, Q.who, .12, 1], [.72, .895, .38, Q.who, .12, 1]] },
  hand: { n: 'Для письма от руки~Qoʻlda yozish uchun', g: 'note', lay: 'text', f: [[.5, .5, .78, 'Можно оставить пустым и написать ручкой~Boʻsh qoldirib, ruchkada yozish mumkin', .16, 9, 'Напиши здесь~Shu yerga yoz', 1]] },
  words: { n: 'Три фразы~Uch ibora', g: 'note', lay: 'text', f: [[.5, .24, .74, 'Первая фраза, которую все помнят~Hamma eslaydigan birinchi ibora', .19, 2], [.5, .5, .74, 'Ещё одна~Yana biri', .19, 2], [.5, .76, .74, 'И самая смешная~Eng kulgilisi', .19, 2]] },
  polar: { n: 'Карточки~Kartochkalar', g: 'deco', lay: 'g4', m: 'p', bg: 7, st: [['tape', 4, .28, .07, .16, -6], ['tape', 1, .72, .51, .16, 5]] },
  arch: { n: 'Две арки~Ikki ravoq', g: 'deco', lay: 'v2', m: 'a', st: [['sprig', 3, .5, .89, .16, 0]] },
  oval: { n: 'Портрет в овале~Oval portret', g: 'deco', lay: 'sm', m: 'o', st: [['flower', 4, .27, .7, .15, 0], ['flower', 1, .74, .24, .1, 20]] },
  film: { n: 'Плёнка~Plyonka', g: 'deco', lay: 'w3', bg: 8, pt: '', st: [['camera', 1, .88, .06, .09, 8]] },
  confetti: { n: 'Конфетти~Konfetti', g: 'deco', lay: 'c2', m: 'r', st: [['confetti', 1, .82, .26, .26, 0], ['confetti', 0, .18, .74, .24, 30]] },
  hearts: { n: 'Сердца~Yuraklar', g: 'deco', lay: 'l3', m: 'r', st: [['heart', 0, .56, .1, .12, 12], ['heart', 4, .6, .9, .08, -14]] },
  snowy: { n: 'Снежная~Qorli', g: 'deco', lay: 'c2', m: 'r', bg: 12, pt: 'snow', st: [['snow', 5, .81, .26, .2, 0], ['snow', 5, .19, .74, .15, 0]] },
  suzani: { n: 'Сюзане~Soʻzana', g: 'deco', lay: 'n9', bg: 7, pt: 'ros', st: [['ros', 0, .5, .85, .2, 0]] },
  vows: { n: 'Он и она~U va u', g: 'theme', lay: 'n6', m: 'a', st: [['rings', 1, .5, .5, .13, 0]], f: [[.72, .27, .36, 'Что он сказал~U nima dedi', .15, 4], [.28, .75, .36, 'Что она ответила~U nima deb javob berdi', .15, 4]] },
  wishes: { n: 'Пожелания гостей~Mehmonlar tilagi', g: 'theme', lay: 'text', st: [['heart', 0, .86, .1, .1, 12]], f: [[.5, .27, .78, 'Гости напишут ручкой прямо в книге~Mehmonlar kitobga ruchkada yozadi', .15, 3, 'Пожелания~Tilaklar', 1], [.5, .7, .78, '~', .15, 4, 'Нам на память~Bizga esdalik', 1]] },
  baby: { n: 'Мой месяц~Mening oyim', g: 'theme', lay: 'n7', m: 'o', st: [['star', 1, .8, .14, .1, 12], ['cloud', 4, .18, .2, .14, 0]], f: [[.25, .7, .36, 'Например: 6 200 г~Masalan: 6 200 g', .15, 1, 'Вес~Vazn'], [.75, .7, .36, 'Например: 61 см~Masalan: 61 sm', .15, 1, 'Рост~Boʻy'], [.5, .87, .8, 'Первая улыбка, первый зуб…~Ilk tabassum, ilk tish…', .15, 2, 'Чему научился~Nimani oʻrgandi']] },
  route: { n: 'День пути~Yoʻl kuni', g: 'theme', lay: 'n1', st: [['plane', 2, .88, .72, .1, 0]], f: [[.24, .77, .32, 'Где мы~Qayerdamiz', .15, 1, 'Место~Joy'], [.62, .77, .32, 'Число~Sana', .15, 1, 'Дата~Sana'], [.5, .9, .82, 'Что видели, что ели, кого встретили~Nima koʻrdik, nima yedik, kimni uchratdik', .15, 2]] },
  recipe: { n: 'Семейный рецепт~Oilaviy retsept', g: 'theme', lay: 'n3', m: 'r', st: [['tea', 0, .78, .12, .13, 0]], f: [[.77, .37, .35, 'Рис, морковь, мясо…~Guruch, sabzi, goʻsht…', .13, 6, 'Что нужно~Kerakli narsalar'], [.77, .72, .35, 'Секрет бабушки…~Buvijonning siri…', .13, 7, 'Как готовим~Qanday tayyorlaymiz']] },
  tree: { n: 'Наша родня~Qarindoshlarimiz', g: 'theme', lay: 'n8', m: 'o', st: [['sprig', 3, .5, .46, .16, 0]], f: [[.28, .445, .3, Q.name, .14, 1], [.72, .445, .3, Q.name, .14, 1], [.28, .895, .3, Q.name, .14, 1], [.72, .895, .3, Q.name, .14, 1]] },
  pet: { n: 'Паспорт питомца~Uy hayvoni pasporti', g: 'theme', lay: 'n7', m: 'r', st: [['paw', 4, .85, .16, .14, 14], ['paw', 4, .14, .46, .1, -14]], f: [[.25, .69, .36, 'Как зовут~Ismi nima', .15, 1, 'Имя~Ismi'], [.75, .69, .36, 'Рыба и тёплый стул~Baliq va issiq stul', .15, 1, 'Любит~Yaxshi koʻradi'], [.5, .87, .8, 'Пылесос~Changyutgich', .15, 1, 'Не любит~Yoqtirmaydi']] },
  mates: { n: 'Весь класс~Butun sinf', g: 'theme', lay: 'g9', m: 'r', f: [[.5, .955, .84, 'Имена по порядку~Ismlar tartib bilan', .12, 1]] },
  cake: { n: 'Сколько свечей~Nechta sham', g: 'theme', lay: 'n1', m: 'r', st: [['cake', 0, .16, .82, .17, 0], ['balloon', 4, .9, .74, .11, 8]], f: [[.54, .82, .54, 'Загадал желание и…~Tilak tiladi va…', .16, 3]] },
  spring: { n: 'Весенний стол~Bahor dasturxoni', g: 'theme', lay: 'n2', m: 'a', st: [['tulip', 0, .14, .8, .15, -6], ['tulip', 1, .86, .8, .15, 6]], f: [[.5, .79, .52, 'Кто варил сумаляк~Sumalakni kim pishirdi', .16, 3]] } };
// Целые альбомы: главы, в каждой три страницы. Ключ из TPL или обычный макет
const PLAN = {
  wed: { n: 'Свадьба~Toʻy', i: 2, ch: [['Утро~Tong', 'story', 'h2', 'arch'], ['Церемония~Marosim', 'full', 'vows', 't3'], ['Мы вдвоём~Ikkimiz', 'oval', 'frame', 'letter'], ['Наши гости~Mehmonlarimiz', 'g6', 'm4', 'cards'], ['Праздник~Bayram', 'full', 'confetti', 'wishes']] },
  baby: { n: 'Первый год~Birinchi yil', i: 6, ch: [['Здравствуй, мир~Salom, dunyo', 'baby', 'frame', 'story'], ['Первые месяцы~Ilk oylar', 'baby', 'g4', 'pair'], ['Первые победы~Ilk gʻalabalar', 'main', 'oval', 'strip'], ['Вся семья рядом~Butun oila yonida', 'tree', 'h2', 't3'], ['Мне годик~Bir yoshman', 'cake', 'confetti', 'hand']] },
  fam: { n: 'Семья~Oila', i: 0, ch: [['Наш дом~Uyimiz', 'full', 'story', 'h2'], ['Кто есть кто~Kim kimligi', 'tree', 'g4', 'letter'], ['За одним столом~Bir dasturxonda', 'recipe', 't3', 'pair'], ['Наши праздники~Bayramlarimiz', 'confetti', 'g6', 'main'], ['Обычные дни~Oddiy kunlar', 'polar', 'words', 'frame']] },
  trip: { n: 'Путешествие~Sayohat', i: 1, ch: [['Дорога~Yoʻl', 'route', 'full', 'h2'], ['Первый день~Birinchi kun', 'route', 'm4', 'story'], ['Виды~Manzaralar', 'full', 'wide', 'big2'], ['Вкусно~Mazali', 'g4', 'chess', 'polar'], ['Пора домой~Uyga vaqt', 'main', 'letter', 'hand']] },
  love: { n: 'Двое~Ikkimiz', i: 5, ch: [['Как всё началось~Hammasi qanday boshlandi', 'story', 'frame', 'pair'], ['Наши места~Bizning joylar', 'route', 'full', 'h2'], ['Только мы знаем~Faqat biz bilamiz', 'hearts', 'words', 'polar'], ['Обычные дни~Oddiy kunlar', 'g4', 'strip', 'arch'], ['Тебе~Senga', 'letter', 'oval', 'hand']] },
  bday: { n: 'День рождения~Tugʻilgan kun', i: 13, ch: [['Виновник торжества~Tugʻilgan kun egasi', 'oval', 'story', 'full'], ['Как это было раньше~Avval qanday edi', 'polar', 'pair', 'g4'], ['Гости~Mehmonlar', 'g6', 'cards', 'm4'], ['Торт~Tort', 'cake', 'confetti', 'h2'], ['Пожелания~Tilaklar', 'wishes', 't3', 'hand']] },
  school: { n: 'Выпускной~Bitiruv', i: 10, ch: [['Наш класс~Bizning sinf', 'mates', 'full', 'story'], ['Учителя~Oʻqituvchilar', 'cards', 'frame', 'letter'], ['Перемена~Tanaffus', 'polar', 'words', 'g6'], ['Последний звонок~Soʻnggi qoʻngʻiroq', 'big2', 'main', 'h2'], ['Кем мы станем~Kim boʻlamiz', 'strip', 'm4', 'hand']] },
  kid: { n: 'Детский сад~Bogʻcha', i: 14, ch: [['Наша группа~Bizning guruh', 'mates', 'full', 'story'], ['Лучшие друзья~Eng yaqin doʻstlar', 'cards', 'polar', 'pair'], ['Утренники~Bayram ertaliklari', 'confetti', 'g6', 'main'], ['Сделали сами~Oʻzimiz yasadik', 'g4', 'strip', 'h2'], ['До свидания, сад~Xayr, bogʻcha', 'oval', 'm4', 'hand']] },
  pet: { n: 'Питомец~Uy hayvoni', i: 9, ch: [['Знакомьтесь~Tanishing', 'pet', 'full', 'frame'], ['Характер~Feʼl-atvori', 'words', 'g4', 'story'], ['Приключения~Sarguzashtlar', 'main', 'polar', 'h2'], ['Лучшие друзья~Eng yaqin doʻstlar', 'hearts', 'pair', 'm4'], ['Сладкие сны~Shirin tushlar', 'wide', 'g6', 'letter']] },
  gran: { n: 'Бабушке и дедушке~Buvi va boboga', i: 11, ch: [['Молодость~Yoshlik', 'oval', 'polar', 'story'], ['Большая семья~Katta oila', 'tree', 'full', 'cards'], ['На кухне~Oshxonada', 'recipe', 'h2', 'g4'], ['Внуки~Nabiralar', 'g6', 'hearts', 'pair'], ['Спасибо тебе~Senga rahmat', 'letter', 'frame', 'hand']] },
  navruz: { n: 'Навруз~Navroʻz', i: 4, ch: [['Весна пришла~Bahor keldi', 'full', 'story', 'arch'], ['Готовимся~Tayyorgarlik', 'recipe', 'g4', 'h2'], ['Сумаляк~Sumalak', 'spring', 'big2', 'strip'], ['Гости~Mehmonlar', 'cards', 'g6', 'suzani'], ['Наши пожелания~Tilaklarimiz', 'main', 'polar', 'wishes']] },
  year: { n: 'Год в кадрах~Suratlardagi yil', i: 3, ch: [['Зима~Qish', 'snowy', 'story', 'full'], ['Весна~Bahor', 'arch', 'pair', 'g4'], ['Лето~Yoz', 'full', 'polar', 'm4'], ['Осень~Kuz', 'main', 'h2', 'g6'], ['Лучшее за год~Yilning eng yaxshisi', 'words', 'confetti', 'letter']] },
  free: { n: 'Свободный~Erkin', ch: [['', 'frame', 'story', 'h2', 'g4'], ['', 'full', 'pair', 'l3', 'main'], ['', 'wide', 'polar', 't3', 'letter'], ['', 'm4', 'strip', 'v2', 'chess'], ['', 'full', 'arch']] } };
const IPLAN = ['fam', 'trip', 'wed', 'year', 'navruz', 'love', 'baby', 'bday', 'trip', 'pet', 'school', 'gran', 'trip', 'bday', 'kid', 'fam'];
