// Готовые слова к фото: [по-русски, по-узбекски]. Троеточие в конце ждёт продолжения от человека
window.WORDS = {
  any: { n: 'На любой случай~Har qanday holatga', t: [
    ['Просто хороший день', 'Shunchaki yaxshi kun'], ['Запомнить навсегда', 'Abadiy yodda qolsin'], ['Вот так и выглядит счастье', 'Baxt aynan shunday koʻrinadi'], ['Момент, ради которого всё и было', 'Hammasi shu lahza uchun edi'],
    ['Мы тогда ещё не знали, что…', 'Oʻshanda biz hali bilmasdik…'], ['Смешнее всего было, когда…', 'Eng kulgilisi shu boʻldiki…'], ['За кадром остались смех и суета', 'Kadr ortida kulgi va shovqin qoldi'], ['Хочется вернуться сюда ещё раз', 'Bu yerga yana qaytgim keladi'],
    ['Маленькие радости большого года', 'Katta yilning kichik quvonchlari'], ['Никто не позировал, честно', 'Hech kim ataylab turmadi, rost'], ['Один кадр, сто воспоминаний', 'Bitta surat, yuzta xotira'], ['Спасибо этому дню', 'Shu kun uchun rahmat']] },
  fam: { n: 'Семья~Oila', t: [
    ['Все свои', 'Hamma oʻzimizniki'], ['Дом там, где мы вместе', 'Uy biz birga boʻlgan joyda'], ['Главное, что все в сборе', 'Eng muhimi, hamma jam'], ['Три поколения в одном кадре', 'Bitta suratda uch avlod'],
    ['За этим столом решается всё', 'Hamma gap shu dasturxonda hal boʻladi'], ['Любимые лица', 'Sevimli chehralar'], ['Наша традиция:', 'Bizning anʼanamiz:'], ['Чай остыл, а мы всё говорим', 'Choy sovidi, gapimiz tugamadi'],
    ['Похожи, правда?', 'Oʻxshaymiz, toʻgʻrimi?'], ['Больше всего мы любим…', 'Biz eng yaxshi koʻradigan narsa…']] },
  love: { n: 'Двое~Ikkimiz', t: [
    ['Ты и я', 'Sen va men'], ['С тобой всегда хорошо', 'Sen bilan doim yaxshi'], ['Наш день номер один', 'Bizning birinchi kunimiz'], ['Идём рядом', 'Yonma-yon boramiz'],
    ['Люблю, когда ты так смеёшься', 'Shunday kulishingni yaxshi koʻraman'], ['Лучшее место на земле: рядом с тобой', 'Yerdagi eng yaxshi joy sening yoningda'], ['Я понял, что это ты, когда…', 'Bu sen ekaningni shunda angladimki…'], ['И так каждый год', 'Har yili shunday boʻlsin'],
    ['Просто мы', 'Shunchaki biz'], ['Дальше только вместе', 'Bundan keyin faqat birga']] },
  wed: { n: 'Свадьба~Toʻy', t: [
    ['День, которого мы ждали', 'Biz kutgan kun'], ['Да', 'Ha'], ['Утро, с которого всё началось', 'Hammasi boshlangan tong'], ['Теперь мы семья', 'Endi biz bir oilamiz'],
    ['Мама старалась не плакать', 'Onam yigʻlamaslikka harakat qildi'], ['Первый танец', 'Birinchi raqs'], ['Рядом были самые близкие', 'Yonimizda eng yaqinlarimiz edi'], ['Спасибо, что были с нами', 'Biz bilan boʻlganingiz uchun rahmat'],
    ['Счастья на двоих', 'Ikki kishilik baxt'], ['Самые важные слова', 'Eng muhim soʻzlar']] },
  baby: { n: 'Малыш~Chaqaloq', t: [
    ['Здравствуй, мир', 'Salom, dunyo'], ['Маленькие ладошки', 'Jajji kaftchalar'], ['Первая улыбка', 'Birinchi tabassum'], ['Первые шаги', 'Birinchi qadamlar'],
    ['Мне сегодня … месяцев', 'Bugun men … oylik boʻldim'], ['Спи, моя радость', 'Uxla, quvonchim'], ['Самый важный человек в доме', 'Uydagi eng muhim odam'], ['Бешик-туй', 'Beshik toʻyi'],
    ['Папин нос, мамины глаза', 'Burni dadasiniki, koʻzi onasiniki'], ['Сегодня ты научился…', 'Bugun sen oʻrganding…'], ['Мы так тебя ждали', 'Seni juda kutgandik'], ['Расти счастливым', 'Baxtli boʻlib ulgʻay']] },
  trip: { n: 'Поездка~Sayohat', t: [
    ['Дорога зовёт', 'Yoʻl chorlaydi'], ['Мы здесь были', 'Biz shu yerda edik'], ['Ради этого вида стоило идти', 'Shu manzara uchun yurishga arzidi'], ['Заблудились и не пожалели', 'Adashdik, lekin afsuslanmadik'],
    ['Самое вкусное за всю поездку:', 'Safardagi eng mazali taom:'], ['Билет в один конец не продали', 'Bir tomonga chipta sotishmadi'], ['Небо тут другое', 'Bu yerning osmoni boshqacha'], ['Вернёмся обязательно', 'Albatta qaytamiz'],
    ['Синие купола и тёплый вечер', 'Moviy gumbazlar va iliq oqshom'], ['Километров позади:', 'Ortda qolgan kilometrlar:'], ['Море, ветер и мы', 'Dengiz, shamol va biz']] },
  bday: { n: 'День рождения~Tugʻilgan kun', t: [
    ['Загадай желание', 'Tilak tila'], ['Ещё на год интереснее', 'Yana bir yilga qiziqarliroq'], ['Свечи, торт и любимые люди', 'Shamlar, tort va yaqin insonlar'], ['Сегодня твой день', 'Bugun sening kuning'],
    ['Мне сегодня …', 'Bugun men … yoshga toʻldim'], ['Подарок угадали', 'Sovgʻani topib olishdi'], ['Будь здоров и счастлив', 'Sogʻ va baxtli boʻl'], ['За столом все, кого люблю', 'Dasturxonda sevganlarim jam'],
    ['Желаю тебе…', 'Senga tilagim…']] },
  beshik: { n: 'Бешик-туй~Beshik toʻyi', t: [
    ['Добро пожаловать в наш дом, малыш', 'Xonadonimizga xush kelibsan, chaqaloq'], ['Первый сон в бешике', 'Beshikdagi ilk uyqu'], ['Бешик муборак!', 'Beshik muborak boʻlsin!'], ['Бабушка запеленала сама', 'Buvijon oʻzi yoʻrgakladi'],
    ['Этот бешик качал ещё папу', 'Bu beshikda dadasi ham uxlagan'], ['Алла, алла, спи, мой свет', 'Alla, alla, uxla, nurim'], ['Гости приехали с подарками', 'Mehmonlar sovgʻalar bilan keldi'], ['Имя малышу выбрал…', 'Chaqaloqqa ism tanlagan…'],
    ['Расти здоровым, всем на радость', 'Sogʻ-salomat ulgʻay, hammaning quvonchi boʻl'], ['Пусть жизнь будет долгой и счастливой', 'Umring uzoq, baxting butun boʻlsin']] },
  hol: { n: 'Праздник~Bayram', t: [
    ['С праздником!', 'Bayram muborak!'], ['Навруз в нашем доме', 'Uyimizda Navroʻz'], ['Сумаляк варили всю ночь', 'Tun boʻyi sumalak pishirdik'], ['Хайит муборак!', 'Hayit muborak!'],
    ['С Новым годом!', 'Yangi yilingiz bilan!'], ['До полуночи пять минут', 'Yarim tunga besh daqiqa qoldi'], ['Дом пахнет праздником', 'Uydan bayram hidi keladi'], ['Гостей много не бывает', 'Mehmonning koʻpi boʻlmaydi'],
    ['Мира и достатка каждому дому', 'Har bir xonadonga tinchlik va baraka']] },
  school: { n: 'Школа и сад~Maktab va bogʻcha', t: [
    ['Наш класс', 'Bizning sinf'], ['Первый звонок', 'Birinchi qoʻngʻiroq'], ['Последний звонок', 'Soʻnggi qoʻngʻiroq'], ['Первые друзья', 'Ilk doʻstlar'],
    ['Учителя, спасибо вам', 'Ustozlar, sizga rahmat'], ['Мы ещё увидимся', 'Hali koʻrishamiz'], ['На перемене', 'Tanaffusda'], ['Когда вырасту, стану…', 'Katta boʻlsam … boʻlaman'], ['Лучшие одиннадцать лет', 'Eng yaxshi oʻn bir yil']] },
  gran: { n: 'Бабушке и дедушке~Buvi va boboga', t: [
    ['Спасибо за ваши руки и сердце', 'Mehnatkash qoʻllaringiz va mehringiz uchun rahmat'], ['С любовью от внуков', 'Nabiralardan mehr bilan'], ['Самый вкусный плов на свете', 'Dunyodagi eng mazali osh'], ['Вы научили нас…', 'Siz bizga oʻrgatdingiz…'],
    ['Будьте здоровы, живите долго', 'Sogʻ boʻling, umringiz uzoq boʻlsin'], ['Дом, где нас всегда ждут', 'Bizni doim kutadigan uy'], ['Молодые и красивые', 'Yosh va chiroyli paytlar']] },
  rod: { n: 'Книга рода~Shajara', t: [
    ['Отсюда начались мы', 'Biz shu yerdan boshlanganmiz'], ['Имя, которое носят внуки', 'Nabiralar ham shu ismda'], ['Он построил этот дом', 'Bu uyni u qurgan'], ['Она помнила всех по именам', 'U hammani ismi bilan eslardi'], ['Мы похожи, правда?', 'Oʻxshaymiz, toʻgʻrimi?'], ['Год на обороте: …', 'Orqasidagi yil: …'], ['Рассказала бабушка', 'Buvim aytib bergan'], ['Кто это? Спросите у …', 'Bu kim? Buni … biladi']] },
  umra: { n: 'Умра и хадж~Umra va haj', t: [
    ['День, к которому я шёл всю жизнь', 'Umrim davomida kutgan kunim'], ['Тишина перед рассветом', 'Tong oldidagi sukunat'], ['Мы дошли', 'Yetib keldik'], ['За родителей', 'Ota-onam haqqiga'], ['Мои спутники: …', 'Yoʻldoshlarim: …'], ['Хочу вернуться сюда', 'Bu yerga yana qaytmoqchiman'], ['Дома нас ждали', 'Uyda bizni kutishdi'], ['Да примет Аллах', 'Alloh qabul qilsin']] },
  pet: { n: 'Питомец~Uy hayvoni', t: [
    ['Хозяин дома', 'Uyning xoʻjayini'], ['Это не я', 'Bu men emasman'], ['Занят: сплю', 'Bandman: uxlayapman'], ['Лучший друг', 'Eng yaxshi doʻst'], ['Лапы, усы и хитрый взгляд', 'Panjalar, moʻylov va ayyor nigoh'], ['Ты обещал погулять', 'Sayr qilamiz degandingiz']] } };
