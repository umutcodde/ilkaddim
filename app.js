/* İlkAddım MVP - client-side planner + demo subscription */
const STORAGE_KEYS = { lang: 'ilkaddim_lang', plan: 'ilkaddim_plan', user: 'ilkaddim_user', sub: 'ilkaddim_subscription' };

const I18N = {
  az: {
    brandTag:'Sağlamlığa ilk addım', navStart:'Başla', navPrograms:'Proqramlar', navPricing:'Qiymət', navTips:'Məsləhətlər', navAccount:'Hesab',
    heroEyebrow:'14–60 yaş • Azərbaycan üçün', heroTitle:'Spora haradan başlayacağını bilmək çətin olmasın.',
    heroLead:'Boyunu, çəkinizi, yaşınızı və hədəfinizi daxil edin. İlkAddım sizə uyğun başlanğıc məşq proqramını, yemək planını və təhlükəsiz məsləhətləri göstərsin.',
    heroCta:'Planımı tap', heroSecondary:'Premium-a bax', statTraining:'pulsuz proqram', statPremium:'aylıq premium', statLang:'dil dəstəyi',
    panelTitle:'Fərdi başlanğıc planı', metricAge:'Yaş aralığı', metricFocus:'Fokus', metricFocusValue:'Təhlükəsiz başlanğıc', metricLocal:'Lokal yanaşma', metricLocalValue:'AZ mətbəxi + vərdişlər',
    panelItem1:'BMI və kalori hesablaması', panelItem2:'Hərəkət izahları: niyə edilir?', panelItem3:'Premium detallı 4 həftəlik plan',
    assessEyebrow:'Qiymətləndirmə', assessTitle:'Məlumatlarını daxil et, planını gör', assessLead:'Bu alət tibbi diaqnoz vermir. O, yeni başlayanlar üçün təhlükəsiz və praktik başlanğıc istiqaməti göstərir.',
    fieldName:'Ad (istəyə görə)', fieldAge:'Yaş', fieldGender:'Cins', fieldHeight:'Boy (sm)', fieldWeight:'Çəki (kq)', fieldBodyFat:'Yağ faizi (%) — istəyə görə', fieldGoal:'Hədəf', fieldActivity:'Aktivlik səviyyəsi',
    genderFemale:'Qadın', genderMale:'Kişi', goalLose:'Arıqlamaq', goalMaintain:'Formda qalmaq', goalGain:'Əzələ/artım',
    activitySedentary:'Az hərəkətli', activityLight:'Yüngül aktiv', activityModerate:'Orta aktiv', activityActive:'Çox aktiv',
    fieldHealth:'Xroniki xəstəlik, zədə, hamiləlik və ya həkim məhdudiyyəti var. Mənə yalnız ümumi təhlükəsiz tövsiyə göstər.',
    formSubmit:'Plan yarat', formReset:'Təmizlə', formNote:'14–17 yaş və ya sağlamlıq vəziyyəti olan istifadəçilər üçün planlar daha ehtiyatlı və ümumi olur.',
    emptyTitle:'Nəticəniz burada görünəcək', emptyLead:'Formu doldurun. Biz BMI, kalori hədəfi, su norması və sizə uyğun proqramları hesablayacağıq.',
    resultTitle:'Sizin başlanğıc planınız', savePlan:'Planı saxla', calorieLabel:'Günlük kalori', waterLabel:'Su hədəfi', waterNote:'Gün ərzində bölüşdürün', ageGroupLabel:'Yaş qrupu',
    trainingRec:'Məşq proqramı', mealRec:'Yemək planı', programsEyebrow:'Proqramlar', programsTitle:'Detallı məşq və yemək planları',
    programsLead:'Hər hərəkətin nə üçün edildiyini görün. Premium ilə daha ciddi 4 həftəlik inkişaf planlarına keçin.',
    tabTraining:'Məşq', tabMeal:'Yemək', tabPremium:'Premium', premiumEyebrow:'Premium', premiumLockTitle:'Daha ciddi proqramlar kilidlidir',
    premiumLockDesc:'4 həftəlik progressiya, detallı texnika izahları, inkişaf cədvəli və geniş yemək planı üçün Standard abunəliyə qoşulun.',
    perMonth:'/ay', unlockPremium:'Premium-u aç', pricingEyebrow:'Abunəlik', pricingTitle:'Sadə qiymət, daha ciddi nəticə',
    pricingLead:'Başlanğıc üçün pulsuz planlar kifayətdir. Daha sistemli və detallı inkişaf üçün Standard abunəlik.',
    freePlanName:'Pulsuz', freePlanDesc:'Başlamaq istəyənlər üçün əsas alətlər.', freePlanCta:'Pulsuz başla',
    standardBadge:'Standart', standardPlanName:'Standard', standardPlanDesc:'Daha ciddi və təkmilləşdirilmiş proqramlar üçün.', standardPlanCta:'7 AZN / ay abunə ol',
    pricingNote:'Demo MVP: ödəniş axını simulyasiya olunur. Real ödəniş üçün backend/payment inteqrasiyası lazımdır.',
    tipsEyebrow:'Başlanğıc məsləhətləri', tipsTitle:'Kiçik, davamlı addımlar',
    accountEyebrow:'Hesab', accountTitle:'Planını və abunəliyini izlə', accountLead:'MVP versiyada hesab və abunəlik statusu bu cihazda lokal saxlanılır. Real ödəniş/hesab sistemi üçün backend lazımdır.',
    authName:'Ad', authEmail:'E-poçt', authPassword:'Şifrə', authCreate:'Hesab yarat', authOr:'və ya',
    footerDesc:'Azərbaycanda yeni başlayanlar üçün təhlükəsiz, sadə və lokal idman başlanğıcı.',
    footerDisclaimer:'Xəbərdarlıq: Bu sayt ümumi məlumat üçündür və tibbi məsləhət əvəz etmir. Xroniki xəstəlik, zədə, hamiləlik və ya 14–17 yaş hallarında həkim və ya peşəkar mütəxəssislə məsləhətləşin.',
    footerPrivacy:'Məxfilik: MVP versiyada məlumatlar brauzerinizin localStorage yaddaşında saxlanıla bilər. Real məhsulda məxfilik siyasəti və təhlükəsiz backend tələb olunur.',
    modalDefault:'Demo rejimi.', modalGoAccount:'Hesab bölməsinə get',
    subscribeTitle:'Standard abunəlik — 7 AZN/ay', subscribeLead:'Detallı 4 həftəlik proqramlar, hərəkət izahları və inkişaf planı. Bu MVP-də ödəniş demo kimi təsdiqlənir.',
    paymentMethod:'Ödəniş üsulu', payCard:'Kartla ödəniş (demo)', payLeobank:'Leobank köçürməsi (manual)',
    planLabel:'Plan', priceLabel:'Qiymət', monthUnit:'ay', confirmSubscribe:'Abunəliyi aktiv et (demo)',
    subscribeLegal:'Real Leobank/kart ödənişi üçün payment gateway, backend, istifadəçi hesabı və təhlükəsiz ödəniş yoxlaması tələb olunur. Bu düymə yalnız MVP demo aktivləşdirməsidir.',
    greeting:'Salam', greetingGuest:'Planınız hazırdır',
    bmiUnder:'Aşağı çəki', bmiNormal:'Normal', bmiOver:'Artıq çəki', bmiObese:'Piylənmə riski',
    ageTeen:'14–17', ageAdult:'18–39', ageMid:'40–60',
    caloriesMaintain:'saxlama üçün təxmini', caloriesLose:'arıqlamaq üçün təxmini', caloriesGain:'artım üçün təxmini',
    bodyFatUnknown:'Yağ faizi daxil edilməyib', bodyFatEntered:'Daxil edilən yağ faizi',
    errorRequired:'Zəhmət olmasa yaş, boy, çəki və hədəf sahələrini düzgün doldurun.', errorAge:'Yaş 14 ilə 60 arasında olmalıdır.', errorMetrics:'Boy və çəki real dəyərlərdə olmalıdır.',
    savedPlanMsg:'Plan bu cihazda saxlandı. Hesab bölməsindən onu görə bilərsiniz.', saveNeedPlan:'Əvvəlcə plan yaradın, sonra saxlaya bilərsiniz.',
    accountCreated:'Hesab yaradıldı (demo). Məlumatlar bu cihazda saxlandı.', accountExists:'Bu e-poçt üçün lokal demo hesab artıq var.', socialDemo:'demo girişi: real inteqrasiya üçün backend lazımdır.',
    savedPlanTitle:'Son saxlanan plan', noSavedPlan:'Hələ saxlanan plan yoxdur. Plan yaratdıqdan sonra “Planı saxla” seçin.', planFor:'İstifadəçi',
    safetyGeneral:'<strong>Təhlükəsizlik:</strong> Ağrı, başgicəllənmə, nəfəs darlığı olarsa dayandırın. Yeni başlayanda yavaş irəliləyin və bərpa günlərini buraxmayın.',
    safetyHealth:'<strong>Sağlamlıq xəbərdarlığı:</strong> Göstərdiyiniz vəziyyətə görə bu plan yalnız ümumi məlumatdır. Başlamazdan əvvəl həkim və ya sertifikatlı mütəxəssislə məsləhətləşin.',
    safetyTeen:'<strong>14–17 yaş:</strong> Bu yaş qrupu üçün plan ümumi və ehtiyatlıdır. Ağır yüklər, kəskin pəhriz və ekstrem kalori məhdudiyyətindən çəkinin.',
    recommended:'Tövsiyə olunan', whyLabel:'Niyə:', week:'Həftə',
    subActive:'Standard abunəlik aktivdir', subActiveDesc:'Premium proqramlar açıqdır. Demo aktivasiya tarixi:', subInactive:'Abunəlik: Pulsuz plan', subInactiveDesc:'Premium proqramları açmaq üçün 7 AZN/ay Standard abunəliyə keçin.',
    subActivated:'Abunəlik aktiv edildi (demo). Premium proqramlar indi açıqdır!', subAlready:'Abunəliyiniz artıq aktivdir.',
    payCardInfo:'<strong>Kartla ödəniş (demo):</strong> Real məhsulda burada təhlükəsiz payment gateway (məs. kart formu/redirect) olacaq. MVP-də "Aktiv et" düyməsi demo aktivasiya edir.',
    payLeobankInfo:'<strong>Leobank köçürməsi (manual):</strong> Real məhsulda sizə unikal ödəniş kodu və Leobank köçürmə təlimatı göstəriləcək. Ödəniş təsdiqləndikdən sonra backend abunəliyi aktiv edəcək. <br><br><em>MVP demo:</em> Bu axın hələ avtomatik deyil. Aşağıdakı düymə yalnız demo üçün premium-u açır. Canlı sistem üçün backend və ödəniş yoxlaması əlavə edilməlidir.',
    lockedTitle:'Premium məzmun', lockedDesc:'Bu proqramı görmək üçün Standard abunəliyi aktiv edin.',
    exercise:'Hərəkət', setsReps:'Set/Təkrar'
  },
  en: {
    brandTag:'Your first step', navStart:'Start', navPrograms:'Programs', navPricing:'Pricing', navTips:'Tips', navAccount:'Account',
    heroEyebrow:'Ages 14–60 • Built for Azerbaijan', heroTitle:'Starting fitness should not feel confusing.',
    heroLead:'Enter your height, weight, age, and goal. İlkAddım suggests a beginner workout program, a meal plan, and safe tips tailored to you.',
    heroCta:'Find my plan', heroSecondary:'See Premium', statTraining:'free programs', statPremium:'monthly premium', statLang:'language support',
    panelTitle:'Personal starter plan', metricAge:'Age range', metricFocus:'Focus', metricFocusValue:'Safe beginning', metricLocal:'Local approach', metricLocalValue:'AZ cuisine + habits',
    panelItem1:'BMI and calorie estimate', panelItem2:'Exercise explanations: why it works', panelItem3:'Premium detailed 4-week plan',
    assessEyebrow:'Assessment', assessTitle:'Enter your details, see your plan', assessLead:'This tool does not provide medical diagnosis. It gives beginners a safe and practical starting direction.',
    fieldName:'Name (optional)', fieldAge:'Age', fieldGender:'Gender', fieldHeight:'Height (cm)', fieldWeight:'Weight (kg)', fieldBodyFat:'Body fat % (optional)', fieldGoal:'Goal', fieldActivity:'Activity level',
    genderFemale:'Female', genderMale:'Male', goalLose:'Lose weight', goalMaintain:'Stay fit', goalGain:'Build muscle/gain',
    activitySedentary:'Sedentary', activityLight:'Lightly active', activityModerate:'Moderately active', activityActive:'Very active',
    fieldHealth:'I have a chronic condition, injury, pregnancy, or doctor restriction. Show only general safe guidance.',
    formSubmit:'Create plan', formReset:'Reset', formNote:'Plans are more cautious and general for users aged 14–17 or with health considerations.',
    emptyTitle:'Your result will appear here', emptyLead:'Fill out the form. We will estimate BMI, calorie target, water intake, and suitable programs.',
    resultTitle:'Your starter plan', savePlan:'Save plan', calorieLabel:'Daily calories', waterLabel:'Water target', waterNote:'Spread throughout the day', ageGroupLabel:'Age group',
    trainingRec:'Workout program', mealRec:'Meal plan', programsEyebrow:'Programs', programsTitle:'Detailed workout and meal plans',
    programsLead:'See why each exercise is used. Upgrade to Premium for serious 4-week progression plans.',
    tabTraining:'Workout', tabMeal:'Meals', tabPremium:'Premium', premiumEyebrow:'Premium', premiumLockTitle:'Advanced programs are locked',
    premiumLockDesc:'Get 4-week progression, detailed technique cues, progression schedule, and expanded meal plans with Standard subscription.',
    perMonth:'/mo', unlockPremium:'Unlock Premium', pricingEyebrow:'Pricing', pricingTitle:'Simple price, more serious results',
    pricingLead:'Free plans are enough to start. Standard subscription is for structured, detailed progress.',
    freePlanName:'Free', freePlanDesc:'Essential tools for getting started.', freePlanCta:'Start free',
    standardBadge:'Standard', standardPlanName:'Standard', standardPlanDesc:'For more serious and refined programs.', standardPlanCta:'Subscribe 7 AZN / mo',
    pricingNote:'Demo MVP: payment flow is simulated. Real payments require backend/payment integration.',
    tipsEyebrow:'Starter tips', tipsTitle:'Small, consistent steps',
    accountEyebrow:'Account', accountTitle:'Track your plan and subscription', accountLead:'In this MVP, account and subscription status are stored locally on this device. Real payments/accounts require backend.',
    authName:'Name', authEmail:'Email', authPassword:'Password', authCreate:'Create account', authOr:'or',
    footerDesc:'A safe, simple, local fitness starting point for beginners in Azerbaijan.',
    footerDisclaimer:'Disclaimer: This site provides general information and does not replace medical advice. Consult a doctor or qualified professional for chronic conditions, injuries, pregnancy, or ages 14–17.',
    footerPrivacy:'Privacy: In this MVP, data may be stored in browser localStorage. A real product requires privacy policy and secure backend.',
    modalDefault:'Demo mode.', modalGoAccount:'Go to account section',
    subscribeTitle:'Standard subscription — 7 AZN/mo', subscribeLead:'Detailed 4-week programs, exercise explanations, and progression plan. Payment is demo-confirmed in this MVP.',
    paymentMethod:'Payment method', payCard:'Card payment (demo)', payLeobank:'Leobank transfer (manual)',
    planLabel:'Plan', priceLabel:'Price', monthUnit:'month', confirmSubscribe:'Activate subscription (demo)',
    subscribeLegal:'Real Leobank/card payments require a payment gateway, backend, user accounts, and secure payment verification. This button is MVP demo activation only.',
    greeting:'Hello', greetingGuest:'Your plan is ready',
    bmiUnder:'Underweight', bmiNormal:'Normal', bmiOver:'Overweight', bmiObese:'Obesity risk',
    ageTeen:'14–17', ageAdult:'18–39', ageMid:'40–60',
    caloriesMaintain:'estimated to maintain', caloriesLose:'estimated for fat loss', caloriesGain:'estimated for gain',
    bodyFatUnknown:'Body fat not provided', bodyFatEntered:'Body fat entered',
    errorRequired:'Please fill in age, height, weight, and goal with valid values.', errorAge:'Age must be between 14 and 60.', errorMetrics:'Height and weight must be realistic values.',
    savedPlanMsg:'Plan saved on this device. You can view it in the account section.', saveNeedPlan:'Create a plan first, then save it.',
    accountCreated:'Account created (demo). Data saved on this device.', accountExists:'A local demo account for this email already exists.', socialDemo:'demo sign-in: real integration requires a backend.',
    savedPlanTitle:'Last saved plan', noSavedPlan:'No saved plan yet. Create a plan and click “Save plan”.', planFor:'User',
    safetyGeneral:'<strong>Safety:</strong> Stop if you feel pain, dizziness, or shortness of breath. Start gradually and keep recovery days.',
    safetyHealth:'<strong>Health note:</strong> Because of the condition you indicated, this is general information only. Consult a doctor or certified professional before starting.',
    safetyTeen:'<strong>Ages 14–17:</strong> This plan is general and cautious for this age group. Avoid heavy maximal lifting, crash diets, and extreme calorie restriction.',
    recommended:'Recommended', whyLabel:'Why:', week:'Week',
    subActive:'Standard subscription active', subActiveDesc:'Premium programs are unlocked. Demo activation date:', subInactive:'Subscription: Free plan', subInactiveDesc:'Upgrade to Standard for 7 AZN/mo to unlock premium programs.',
    subActivated:'Subscription activated (demo). Premium programs are now unlocked!', subAlready:'Your subscription is already active.',
    payCardInfo:'<strong>Card payment (demo):</strong> In a real product, a secure payment gateway would appear here. In this MVP, the button performs demo activation.',
    payLeobankInfo:'<strong>Leobank transfer (manual):</strong> In a real product, you would receive unique payment instructions and backend would activate after confirmation.<br><br><em>MVP demo:</em> This flow is not automatic yet. The button below only unlocks premium for demo. Live system needs backend and payment verification.',
    lockedTitle:'Premium content', lockedDesc:'Activate Standard subscription to view this program.', exercise:'Exercise', setsReps:'Sets/Reps'
  },
  ru: {
    brandTag:'Первый шаг', navStart:'Начать', navPrograms:'Программы', navPricing:'Цены', navTips:'Советы', navAccount:'Аккаунт',
    heroEyebrow:'14–60 лет • Для Азербайджана', heroTitle:'Начать заниматься спортом не должно быть сложно.',
    heroLead:'Введите рост, вес, возраст и цель. İlkAddım подберет стартовую программу тренировок, план питания и безопасные советы.',
    heroCta:'Найти мой план', heroSecondary:'Смотреть Premium', statTraining:'бесплатных программы', statPremium:'премиум в месяц', statLang:'языка поддержки',
    panelTitle:'Персональный стартовый план', metricAge:'Возраст', metricFocus:'Фокус', metricFocusValue:'Безопасный старт', metricLocal:'Локальный подход', metricLocalValue:'AZ кухня + привычки',
    panelItem1:'Расчет BMI и калорий', panelItem2:'Объяснения упражнений: зачем', panelItem3:'Детальный 4-недельный Premium план',
    assessEyebrow:'Оценка', assessTitle:'Введите данные и получите план', assessLead:'Этот инструмент не ставит диагноз. Он дает новичкам безопасное и практичное направление.',
    fieldName:'Имя (необязательно)', fieldAge:'Возраст', fieldGender:'Пол', fieldHeight:'Рост (см)', fieldWeight:'Вес (кг)', fieldBodyFat:'Процент жира (%) — необязательно', fieldGoal:'Цель', fieldActivity:'Уровень активности',
    genderFemale:'Женский', genderMale:'Мужской', goalLose:'Похудеть', goalMaintain:'Поддерживать форму', goalGain:'Набор массы/мышц',
    activitySedentary:'Малоподвижный', activityLight:'Легкая активность', activityModerate:'Средняя активность', activityActive:'Высокая активность',
    fieldHealth:'Есть хроническое заболевание, травма, беременность или ограничения врача. Показывать только общие безопасные рекомендации.',
    formSubmit:'Создать план', formReset:'Очистить', formNote:'Для пользователей 14–17 лет или при ограничениях по здоровью планы более осторожные и общие.',
    emptyTitle:'Ваш результат появится здесь', emptyLead:'Заполните форму. Мы рассчитаем BMI, калории, норму воды и подходящие программы.',
    resultTitle:'Ваш стартовый план', savePlan:'Сохранить план', calorieLabel:'Калории в день', waterLabel:'Норма воды', waterNote:'Распределите в течение дня', ageGroupLabel:'Возрастная группа',
    trainingRec:'Программа тренировок', mealRec:'План питания', programsEyebrow:'Программы', programsTitle:'Детальные планы тренировок и питания',
    programsLead:'Смотрите, зачем делается каждое упражнение. Premium дает серьезные 4-недельные планы прогрессии.',
    tabTraining:'Тренировки', tabMeal:'Питание', tabPremium:'Premium', premiumEyebrow:'Premium', premiumLockTitle:'Продвинутые программы закрыты',
    premiumLockDesc:'Получите 4-недельную прогрессию, детальную технику, расписание развития и расширенные планы питания со Standard подпиской.',
    perMonth:'/мес', unlockPremium:'Открыть Premium', pricingEyebrow:'Подписка', pricingTitle:'Простая цена, серьезный результат',
    pricingLead:'Бесплатных планов достаточно для старта. Standard — для структурного и детального прогресса.',
    freePlanName:'Бесплатно', freePlanDesc:'Основные инструменты для старта.', freePlanCta:'Начать бесплатно',
    standardBadge:'Standard', standardPlanName:'Standard', standardPlanDesc:'Для более серьезных и проработанных программ.', standardPlanCta:'Подписка 7 AZN / мес',
    pricingNote:'Демо MVP: платежный поток симулирован. Реальные платежи требуют backend/payment интеграции.',
    tipsEyebrow:'Советы для старта', tipsTitle:'Маленькие, стабильные шаги',
    accountEyebrow:'Аккаунт', accountTitle:'Отслеживайте план и подписку', accountLead:'В MVP аккаунт и статус подписки хранятся локально на устройстве. Реальные платежи/аккаунты требуют backend.',
    authName:'Имя', authEmail:'Email', authPassword:'Пароль', authCreate:'Создать аккаунт', authOr:'или',
    footerDesc:'Безопасный, простой и локальный старт в фитнесе для новичков в Азербайджане.',
    footerDisclaimer:'Предупреждение: Сайт дает общую информацию и не заменяет медицинскую консультацию. При хронических заболеваниях, травмах, беременности или возрасте 14–17 проконсультируйтесь со специалистом.',
    footerPrivacy:'Конфиденциальность: В MVP данные могут храниться в localStorage браузера. Реальный продукт требует политики конфиденциальности и безопасного backend.',
    modalDefault:'Демо режим.', modalGoAccount:'Перейти к аккаунту',
    subscribeTitle:'Подписка Standard — 7 AZN/мес', subscribeLead:'Детальные 4-недельные программы, объяснения упражнений и план прогрессии. В MVP оплата подтверждается как демо.',
    paymentMethod:'Способ оплаты', payCard:'Оплата картой (демо)', payLeobank:'Перевод Leobank (вручную)',
    planLabel:'План', priceLabel:'Цена', monthUnit:'мес', confirmSubscribe:'Активировать подписку (демо)',
    subscribeLegal:'Реальные платежи Leobank/картой требуют payment gateway, backend, аккаунты пользователей и проверку оплаты. Эта кнопка — только демо-активация MVP.',
    greeting:'Здравствуйте', greetingGuest:'Ваш план готов',
    bmiUnder:'Недостаточный вес', bmiNormal:'Норма', bmiOver:'Избыточный вес', bmiObese:'Риск ожирения',
    ageTeen:'14–17', ageAdult:'18–39', ageMid:'40–60',
    caloriesMaintain:'примерно для поддержания', caloriesLose:'примерно для снижения веса', caloriesGain:'примерно для набора',
    bodyFatUnknown:'Процент жира не указан', bodyFatEntered:'Указанный процент жира',
    errorRequired:'Пожалуйста, корректно заполните возраст, рост, вес и цель.', errorAge:'Возраст должен быть от 14 до 60 лет.', errorMetrics:'Рост и вес должны быть реалистичными.',
    savedPlanMsg:'План сохранен на этом устройстве. Его можно посмотреть в разделе аккаунта.', saveNeedPlan:'Сначала создайте план, затем сохраните его.',
    accountCreated:'Аккаунт создан (демо). Данные сохранены на этом устройстве.', accountExists:'Локальный демо-аккаунт для этого email уже существует.', socialDemo:'демо-вход: для реальной интеграции нужен backend.',
    savedPlanTitle:'Последний сохраненный план', noSavedPlan:'Сохраненного плана пока нет. Создайте план и нажмите «Сохранить план».', planFor:'Пользователь',
    safetyGeneral:'<strong>Безопасность:</strong> Остановитесь при боли, головокружении или одышке. Начинайте постепенно и не пропускайте дни восстановления.',
    safetyHealth:'<strong>Здоровье:</strong> Учитывая указанное состояние, это только общая информация. Перед началом проконсультируйтесь с врачом или сертифицированным специалистом.',
    safetyTeen:'<strong>14–17 лет:</strong> Для этой группы план общий и осторожный. Избегайте максимальных весов, жестких диет и резкого дефицита калорий.',
    recommended:'Рекомендуем', whyLabel:'Зачем:', week:'Неделя',
    subActive:'Подписка Standard активна', subActiveDesc:'Premium программы открыты. Дата демо-активации:', subInactive:'Подписка: Бесплатный план', subInactiveDesc:'Перейдите на Standard за 7 AZN/мес, чтобы открыть premium программы.',
    subActivated:'Подписка активирована (демо). Premium программы теперь открыты!', subAlready:'Ваша подписка уже активна.',
    payCardInfo:'<strong>Оплата картой (демо):</strong> В реальном продукте здесь будет безопасный платежный шлюз. В MVP кнопка выполняет демо-активацию.',
    payLeobankInfo:'<strong>Перевод Leobank (вручную):</strong> В реальном продукте вы получите уникальные инструкции, а backend активирует подписку после подтверждения.<br><br><em>MVP демо:</em> Этот поток пока не автоматический. Кнопка ниже только открывает premium для демо. Для живой системы нужен backend и проверка оплаты.',
    lockedTitle:'Premium контент', lockedDesc:'Активируйте подписку Standard, чтобы увидеть эту программу.', exercise:'Упражнение', setsReps:'Подх./Повт.'
  },
  tr: {
    brandTag:'Sağlığa ilk adım', navStart:'Başla', navPrograms:'Programlar', navPricing:'Fiyat', navTips:'İpuçları', navAccount:'Hesap',
    heroEyebrow:'14–60 yaş • Azerbaycan için', heroTitle:'Spora nereden başlayacağını bilmek zor olmasın.',
    heroLead:'Boyunu, kilonu, yaşını ve hedefini gir. İlkAddım sana uygun başlangıç antrenman programını, yemek planını ve güvenli ipuçlarını göstersin.',
    heroCta:'Planımı bul', heroSecondary:'Premium’a bak', statTraining:'ücretsiz program', statPremium:'aylık premium', statLang:'dil desteği',
    panelTitle:'Kişisel başlangıç planı', metricAge:'Yaş aralığı', metricFocus:'Odak', metricFocusValue:'Güvenli başlangıç', metricLocal:'Yerel yaklaşım', metricLocalValue:'AZ mutfağı + alışkanlıklar',
    panelItem1:'BMI ve kalori hesabı', panelItem2:'Hareket açıklamaları: neden yapılır?', panelItem3:'Premium detaylı 4 haftalık plan',
    assessEyebrow:'Değerlendirme', assessTitle:'Bilgilerini gir, planını gör', assessLead:'Bu araç tıbbi teşhis vermez. Yeni başlayanlar için güvenli ve pratik bir başlangıç yönü sunar.',
    fieldName:'Ad (isteğe bağlı)', fieldAge:'Yaş', fieldGender:'Cinsiyet', fieldHeight:'Boy (cm)', fieldWeight:'Kilo (kg)', fieldBodyFat:'Yağ oranı (%) — isteğe bağlı', fieldGoal:'Hedef', fieldActivity:'Aktivite seviyesi',
    genderFemale:'Kadın', genderMale:'Erkek', goalLose:'Kilo vermek', goalMaintain:'Formda kalmak', goalGain:'Kas/kilo almak',
    activitySedentary:'Az hareketli', activityLight:'Hafif aktif', activityModerate:'Orta aktif', activityActive:'Çok aktif',
    fieldHealth:'Kronik hastalık, sakatlık, hamilelik veya doktor kısıtı var. Sadece genel güvenli öneri göster.',
    formSubmit:'Plan oluştur', formReset:'Temizle', formNote:'14–17 yaş veya sağlık durumu olan kullanıcılar için planlar daha temkinli ve geneldir.',
    emptyTitle:'Sonucun burada görünecek', emptyLead:'Formu doldur. BMI, kalori hedefi, su ihtiyacı ve sana uygun programları hesaplayalım.',
    resultTitle:'Başlangıç planın', savePlan:'Planı kaydet', calorieLabel:'Günlük kalori', waterLabel:'Su hedefi', waterNote:'Güne yay', ageGroupLabel:'Yaş grubu',
    trainingRec:'Antrenman programı', mealRec:'Yemek planı', programsEyebrow:'Programlar', programsTitle:'Detaylı antrenman ve yemek planları',
    programsLead:'Her hareketin neden yapıldığını gör. Daha ciddi 4 haftalık gelişim için Premium’a geç.',
    tabTraining:'Antrenman', tabMeal:'Yemek', tabPremium:'Premium', premiumEyebrow:'Premium', premiumLockTitle:'Daha ciddi programlar kilitli',
    premiumLockDesc:'4 haftalık ilerleme, detaylı teknik açıklamalar, gelişim takvimi ve geniş yemek planları için Standard abone ol.',
    perMonth:'/ay', unlockPremium:'Premium’u aç', pricingEyebrow:'Abonelik', pricingTitle:'Basit fiyat, daha ciddi sonuç',
    pricingLead:'Başlamak için ücretsiz planlar yeterli. Daha sistemli ve detaylı gelişim için Standard abonelik.',
    freePlanName:'Ücretsiz', freePlanDesc:'Başlamak isteyenler için temel araçlar.', freePlanCta:'Ücretsiz başla',
    standardBadge:'Standart', standardPlanName:'Standard', standardPlanDesc:'Daha ciddi ve geliştirilmiş programlar için.', standardPlanCta:'7 AZN / ay abone ol',
    pricingNote:'Demo MVP: ödeme akışı simüle edilir. Gerçek ödeme için backend/payment entegrasyonu gerekir.',
    tipsEyebrow:'Başlangıç ipuçları', tipsTitle:'Küçük, sürdürülebilir adımlar',
    accountEyebrow:'Hesap', accountTitle:'Planını ve aboneliğini takip et', accountLead:'MVP’de hesap ve abonelik durumu bu cihazda yerel saklanır. Gerçek ödeme/hesap sistemi için backend gerekir.',
    authName:'Ad', authEmail:'E-posta', authPassword:'Şifre', authCreate:'Hesap oluştur', authOr:'veya',
    footerDesc:'Azerbaycan’da yeni başlayanlar için güvenli, basit ve yerel bir fitness başlangıcı.',
    footerDisclaimer:'Uyarı: Bu site genel bilgi sunar ve tıbbi tavsiye yerine geçmez. Kronik hastalık, sakatlık, hamilelik veya 14–17 yaş durumlarında doktor/uzmana danışın.',
    footerPrivacy:'Gizlilik: MVP’de veriler tarayıcı localStorage alanında saklanabilir. Gerçek üründe gizlilik politikası ve güvenli backend gerekir.',
    modalDefault:'Demo modu.', modalGoAccount:'Hesap bölümüne git',
    subscribeTitle:'Standard abonelik — 7 AZN/ay', subscribeLead:'Detaylı 4 haftalık programlar, hareket açıklamaları ve ilerleme planı. Bu MVP’de ödeme demo olarak onaylanır.',
    paymentMethod:'Ödeme yöntemi', payCard:'Kartla ödeme (demo)', payLeobank:'Leobank havalesi (manuel)',
    planLabel:'Plan', priceLabel:'Fiyat', monthUnit:'ay', confirmSubscribe:'Aboneliği aktif et (demo)',
    subscribeLegal:'Gerçek Leobank/kart ödemeleri için payment gateway, backend, kullanıcı hesabı ve güvenli ödeme doğrulaması gerekir. Bu düğme sadece MVP demo aktivasyonudur.',
    greeting:'Merhaba', greetingGuest:'Planın hazır',
    bmiUnder:'Zayıf', bmiNormal:'Normal', bmiOver:'Fazla kilo', bmiObese:'Obezite riski',
    ageTeen:'14–17', ageAdult:'18–39', ageMid:'40–60',
    caloriesMaintain:'koruma için tahmini', caloriesLose:'kilo vermek için tahmini', caloriesGain:'kilo almak için tahmini',
    bodyFatUnknown:'Yağ oranı girilmedi', bodyFatEntered:'Girilen yağ oranı',
    errorRequired:'Lütfen yaş, boy, kilo ve hedef alanlarını geçerli doldurun.', errorAge:'Yaş 14 ile 60 arasında olmalıdır.', errorMetrics:'Boy ve kilo gerçekçi değerlerde olmalıdır.',
    savedPlanMsg:'Plan bu cihaza kaydedildi. Hesap bölümünden görebilirsiniz.', saveNeedPlan:'Önce plan oluşturun, sonra kaydedin.',
    accountCreated:'Hesap oluşturuldu (demo). Veriler bu cihaza kaydedildi.', accountExists:'Bu e-posta için yerel demo hesap zaten var.', socialDemo:'demo girişi: gerçek entegrasyon için backend gerekir.',
    savedPlanTitle:'Son kaydedilen plan', noSavedPlan:'Henüz kaydedilen plan yok. Plan oluşturup “Planı kaydet”e tıklayın.', planFor:'Kullanıcı',
    safetyGeneral:'<strong>Güvenlik:</strong> Ağrı, baş dönmesi veya nefes darlığında durun. Yavaş ilerleyin ve dinlenme günlerini atlamayın.',
    safetyHealth:'<strong>Sağlık notu:</strong> Belirttiğiniz duruma göre bu plan sadece genel bilgidir. Başlamadan önce doktor veya sertifikalı uzmana danışın.',
    safetyTeen:'<strong>14–17 yaş:</strong> Bu yaş grubu için plan genel ve temkinlidir. Ağır maksimal kaldırışlardan, sert diyetlerden ve aşırı kalori kısıtlamasından kaçının.',
    recommended:'Önerilen', whyLabel:'Neden:', week:'Hafta',
    subActive:'Standard abonelik aktif', subActiveDesc:'Premium programlar açık. Demo aktivasyon tarihi:', subInactive:'Abonelik: Ücretsiz plan', subInactiveDesc:'Premium programları açmak için 7 AZN/ay Standard aboneliğe geçin.',
    subActivated:'Abonelik aktif edildi (demo). Premium programlar artık açık!', subAlready:'Aboneliğiniz zaten aktif.',
    payCardInfo:'<strong>Kartla ödeme (demo):</strong> Gerçek üründe burada güvenli payment gateway olur. MVP’de düğme demo aktivasyon yapar.',
    payLeobankInfo:'<strong>Leobank havalesi (manuel):</strong> Gerçek üründe size özel ödeme talimatı verilir ve ödeme onayından sonra backend aboneliği açar.<br><br><em>MVP demo:</em> Bu akış henüz otomatik değil. Aşağıdaki düğme sadece demo için premium’u açar. Canlı sistem için backend ve ödeme doğrulaması gerekir.',
    lockedTitle:'Premium içerik', lockedDesc:'Bu programı görmek için Standard aboneliği aktif edin.', exercise:'Hareket', setsReps:'Set/Tekrar'
  }
};


const PROGRAMS = {
  training: [
    { id:'home', free:true,
      tag:{az:'Başlanğıc',en:'Beginner',ru:'Начальный',tr:'Başlangıç'},
      meta:{az:['Ev','3 gün/həftə','25-35 dəq'],en:['Home','3 days/week','25-35 min'],ru:['Дома','3 дня/нед','25-35 мин'],tr:['Ev','3 gün/hafta','25-35 dk']},
      name:{az:'Ev Başlanğıc Proqramı',en:'Home Starter Program',ru:'Домашняя стартовая программа',tr:'Ev Başlangıç Programı'},
      desc:{az:'Avadanlıqsız, təhlükəsiz və davamlı başlanğıc. Hərəkət forması və vərdiş qurmaq əsasdır.',en:'No equipment, safe and sustainable start. Focus on form and habit building.',ru:'Без оборудования, безопасный и устойчивый старт. Фокус на технику и привычку.',tr:'Ekipmansız, güvenli ve sürdürülebilir başlangıç. Form ve alışkanlık odaklı.'},
      exercises:[
        {n:{az:'İsinmə: yerində yürüş + oynaq açma',en:'Warm-up: march in place + mobility',ru:'Разминка: ходьба на месте + мобильность',tr:'Isınma: yerinde yürüş + mobilite'}, d:'5 dəq', w:{az:'Bədəni hərəkətə hazırlayır, zədə riskini azaldır.',en:'Prepares body for movement and reduces injury risk.',ru:'Готовит тело к нагрузке и снижает риск травм.',tr:'Vücudu harekete hazırlar, sakatlık riskini azaltır.'}},
        {n:{az:'Oturub-durma (Squat)',en:'Bodyweight Squat',ru:'Приседания',tr:'Squat'}, d:'2-3 x 8-12', w:{az:'Ayaq və bud əzələlərini gücləndirir, gündəlik hərəkəti asanlaşdırır.',en:'Strengthens legs and glutes, makes daily movement easier.',ru:'Укрепляет ноги и ягодицы, облегчает повседневные движения.',tr:'Bacak ve kalçayı güçlendirir, günlük hareketi kolaylaştırır.'}},
        {n:{az:'Divar şınavı (Wall Push-up)',en:'Wall Push-up',ru:'Отжимания от стены',tr:'Duvar Şınavı'}, d:'2-3 x 8-10', w:{az:'Sinə, çiyin və qol əzələlərini təhlükəsiz şəkildə işlədir.',en:'Safely works chest, shoulders, and arms.',ru:'Безопасно нагружает грудь, плечи и руки.',tr:'Göğüs, omuz ve kolları güvenli şekilde çalıştırır.'}},
        {n:{az:'Glute Bridge',en:'Glute Bridge',ru:'Ягодичный мост',tr:'Glute Bridge'}, d:'2-3 x 10-12', w:{az:'Kalça əzələlərini aktivləşdirir, belə dəstək və duruşa kömək edir.',en:'Activates glutes that support the lower back and posture.',ru:'Активирует ягодицы, поддерживающие поясницу и осанку.',tr:'Bel desteği sağlayan kalçayı aktive eder, duruşa yardımcı olur.'}},
        {n:{az:'Dead Bug / Bird Dog',en:'Dead Bug / Bird Dog',ru:'Dead Bug / Bird Dog',tr:'Dead Bug / Bird Dog'}, d:'2 x 8/tərəf', w:{az:'Kors stabilik verir, bel nəzarətini yaxşılaşdırır.',en:'Builds core stability and improves lower-back control.',ru:'Укрепляет кор и улучшает контроль поясницы.',tr:'Core stabilitesi sağlar, bel kontrolünü artırır.'}}
      ]
    },
    { id:'gym', free:true,
      tag:{az:'Zal',en:'Gym',ru:'Зал',tr:'Salon'},
      meta:{az:['Zal','3 gün/həftə','45-60 dəq'],en:['Gym','3 days/week','45-60 min'],ru:['Зал','3 дня/нед','45-60 мин'],tr:['Salon','3 gün/hafta','45-60 dk']},
      name:{az:'Zal Başlanğıc Proqramı',en:'Gym Starter Program',ru:'Стартовая программа в зале',tr:'Salon Başlangıç Programı'},
      desc:{az:'Zalda əsas maşın və dumbbell hərəkətləri ilə təhlükəsiz güc bazası qurur.',en:'Builds a safe strength base with basic machine and dumbbell exercises.',ru:'Создает безопасную силовую базу с базовыми тренажерами и гантелями.',tr:'Temel makine ve dambıl hareketleriyle güvenli güç temeli kurar.'},
      exercises:[
        {n:{az:'Lat Pulldown',en:'Lat Pulldown',ru:'Тяга верхнего блока',tr:'Lat Pulldown'}, d:'3 x 8-12', w:{az:'Lat əzələsini gücləndirir; çəkmə gücü və duruş üçün vacibdir. Çiyinləri aşağı saxla, çubuğu nəzarətlə çək.',en:'Strengthens lats; important for pulling strength and posture. Keep shoulders down, pull with control.',ru:'Укрепляет широчайшие; важно для тяги и осанки. Плечи вниз, тяните контролируемо.',tr:'Lat kaslarını güçlendirir; çekiş gücü ve duruş için önemli. Omuzlar aşağı, kontrollü çek.'}},
        {n:{az:'Seated Cable Row',en:'Seated Cable Row',ru:'Горизонтальная тяга блока',tr:'Oturarak Kablo Çekiş'}, d:'3 x 8-12', w:{az:'Orta kürəyi işlədir, çiyinlərin irəli düşməsinin qarşısını alır. Kürək sümüklərini sıx.',en:'Works mid-back and helps prevent rounded shoulders. Squeeze shoulder blades.',ru:'Работает над средней спиной и помогает предотвратить сутулость. Сводите лопатки.',tr:'Orta sırtı çalıştırır, omuzların öne düşmesini önler. Kürek kemiklerini sık.'}},
        {n:{az:'Leg Press',en:'Leg Press',ru:'Жим ногами',tr:'Leg Press'}, d:'3 x 10-12', w:{az:'Ayaq gücünü təhlükəsiz artırır. Dizi tam kilidləmə, topuğu platformada saxla.',en:'Builds leg strength safely. Don’t lock knees, keep heels on platform.',ru:'Безопасно развивает силу ног. Не блокируйте колени, пятки на платформе.',tr:'Bacak gücünü güvenli artırır. Dizleri kilitleme, topuklar platformda.'}},
        {n:{az:'Incline Dumbbell Press',en:'Incline Dumbbell Press',ru:'Жим гантелей на наклонной',tr:'Incline Dumbbell Press'}, d:'3 x 8-10', w:{az:'Üst sinə və ön çiyinləri gücləndirir; itələmə gücünü artırır. Dirsəklər ~45°.',en:'Strengthens upper chest and front shoulders; improves pushing strength. Elbows ~45°.',ru:'Укрепляет верх груди и передние дельты; улучшает жим. Локти ~45°.',tr:'Üst göğüs ve ön omuzları güçlendirir; itme gücünü artırır. Dirsekler ~45°.'}},
        {n:{az:'Dumbbell Shoulder Press',en:'Dumbbell Shoulder Press',ru:'Жим гантелей над головой',tr:'Dumbbell Shoulder Press'}, d:'2-3 x 8-10', w:{az:'Çiyin gücü və stabilizasiyasını inkişaf etdirir. Belini çox qövs etmə.',en:'Builds shoulder strength and stability. Avoid over-arching lower back.',ru:'Развивает силу и стабильность плеч. Не переразгибайте поясницу.',tr:'Omuz gücü ve stabilitesini geliştirir. Belini aşırı kamburlaştırma.'}},
        {n:{az:'Plank',en:'Plank',ru:'Планка',tr:'Plank'}, d:'2-3 x 20-40 san', w:{az:'Kors əzələlərini gücləndirir, bel üçün dayaq yaradır. Bədəni düz saxla.',en:'Strengthens core and supports lower back. Keep body straight.',ru:'Укрепляет кор и поддерживает поясницу. Держите тело прямо.',tr:'Core’u güçlendirir, bele destek sağlar. Vücudu düz tut.'}}
      ]
    },
    { id:'fatloss', free:true,
      tag:{az:'Kondisiya',en:'Conditioning',ru:'Кондиция',tr:'Kondisyon'},
      meta:{az:['Ev/Zal','3-4 gün/həftə','30-45 dəq'],en:['Home/Gym','3-4 days/week','30-45 min'],ru:['Дом/Зал','3-4 дня/нед','30-45 мин'],tr:['Ev/Salon','3-4 gün/hafta','30-45 dk']},
      name:{az:'Yağ Azaltma və Kondisiya',en:'Fat Loss & Conditioning',ru:'Снижение жира и кондиция',tr:'Yağ Azaltma ve Kondisyon'},
      desc:{az:'Gündəlik addım, yüngül intervallar və güc məşqləri ilə təhlükəsiz yağ azaltma.',en:'Safe fat loss with daily steps, light intervals, and strength work.',ru:'Безопасное снижение жира с шагами, легкими интервалами и силовой работой.',tr:'Günlük adım, hafif intervaller ve güç çalışmasıyla güvenli yağ azaltma.'},
      exercises:[
        {n:{az:'Gündəlik addım',en:'Daily steps',ru:'Шаги за день',tr:'Günlük adım'}, d:'7000-10000', w:{az:'Aşağı təsirlə kalori yandırmağa və ürək sağlamlığına kömək edir.',en:'Supports calorie burn and heart health with low impact.',ru:'Помогает сжигать калории и поддерживать сердце с низкой нагрузкой.',tr:'Düşük etkiyle kalori yakımı ve kalp sağlığını destekler.'}},
        {n:{az:'İnterval gəzinti',en:'Interval walk',ru:'Интервальная ходьба',tr:'İnterval yürüyüş'}, d:'1 dəq sürətli/2 dəq yavaş x6', w:{az:'Kondisiyanı artırır, sadə amma effektiv kardio verir.',en:'Improves conditioning with simple but effective cardio.',ru:'Улучшает выносливость простым, но эффективным кардио.',tr:'Basit ama etkili kardio ile kondisyonu artırır.'}},
        {n:{az:'Goblet Squat',en:'Goblet Squat',ru:'Гоблет-присед',tr:'Goblet Squat'}, d:'3 x 8-10', w:{az:'Böyük əzələ qruplarını işlədir, gündəlik gücü artırır.',en:'Works large muscle groups and builds practical strength.',ru:'Работает над большими мышцами и развивает практическую силу.',tr:'Büyük kas gruplarını çalıştırır, pratik güç kazandırır.'}},
        {n:{az:'Band/Cable Row',en:'Band/Cable Row',ru:'Тяга резинки/блока',tr:'Band/Cable Row'}, d:'3 x 10-12', w:{az:'Arxa əzələləri gücləndirir, duruşu qoruyur.',en:'Strengthens back muscles and protects posture.',ru:'Укрепляет спину и защищает осанку.',tr:'Sırt kaslarını güçlendirir, duruşu korur.'}}
      ]
    }
  ],
  meal: [
    { id:'loss', free:true,
      tag:{az:'Kilo azaltma',en:'Fat loss',ru:'Снижение веса',tr:'Kilo verme'},
      meta:{az:['Kalori açığı','Protein fokus'],en:['Calorie deficit','Protein focus'],ru:['Дефицит калорий','Фокус на белок'],tr:['Kalori açığı','Protein odağı']},
      name:{az:'Arıqlama Yemək Planı',en:'Weight Loss Meal Plan',ru:'План питания для снижения веса',tr:'Kilo Verme Yemek Planı'},
      desc:{az:'Doyurucu və sadə seçimlərlə yüngül kalori açığı.',en:'Mild calorie deficit with filling, simple choices.',ru:'Небольшой дефицит калорий с сытными и простыми выборами.',tr:'Tok tutan, basit seçimlerle hafif kalori açığı.'},
      exercises:[
        {n:{az:'Səhər',en:'Breakfast',ru:'Завтрак',tr:'Kahvaltı'}, d:'350-450 kcal', w:{az:'Yumurta/pendir + tərəvəz + az çörək/yulaf. Protein aclığı azaldır.',en:'Eggs/cottage cheese + veg + small bread/oats. Protein reduces hunger.',ru:'Яйца/творог + овощи + немного хлеба/овсянки. Белок снижает голод.',tr:'Yumurta/lor + sebze + az ekmek/yulaf. Protein açlığı azaltır.'}},
        {n:{az:'Günorta',en:'Lunch',ru:'Обед',tr:'Öğle'}, d:'450-550 kcal', w:{az:'Toyuq/balıq + salat + az bulqur/düyü. Balanslı enerji verir.',en:'Chicken/fish + salad + small bulgur/rice. Balanced energy.',ru:'Курица/рыба + салат + немного булгура/риса. Сбалансированная энергия.',tr:'Tavuk/balık + salata + az bulgur/pirinç. Dengeli enerji.'}},
        {n:{az:'Axşam',en:'Dinner',ru:'Ужин',tr:'Akşam'}, d:'350-450 kcal', w:{az:'Tərəvəz şorbası + qatıq/kefir. Gecə yüngül qalmağa kömək edir.',en:'Vegetable soup + yogurt/kefir. Helps keep dinner lighter.',ru:'Овощной суп + йогурт/кефир. Помогает сделать ужин легче.',tr:'Sebze çorbası + yoğurt/kefir. Akşamı hafif tutar.'}}
      ]
    },
    { id:'maintain', free:true,
      tag:{az:'Balans',en:'Balance',ru:'Баланс',tr:'Denge'},
      meta:{az:['Sabit enerji','Balanslı boşqab'],en:['Steady energy','Balanced plate'],ru:['Стабильная энергия','Сбалансированная тарелка'],tr:['Dengeli enerji','Dengeli tabak']},
      name:{az:'Balanslı Saxlama Planı',en:'Balanced Maintenance Plan',ru:'Сбалансированный план поддержания',tr:'Dengeli Koruma Planı'},
      desc:{az:'Enerjini sabit saxlamaq və sağlam vərdiş qurmaq üçün.',en:'For steady energy and building healthy habits.',ru:'Для стабильной энергии и здоровых привычек.',tr:'Sabit enerji ve sağlıklı alışkanlıklar için.'},
      exercises:[
        {n:{az:'Səhər',en:'Breakfast',ru:'Завтрак',tr:'Kahvaltı'}, d:'400-500 kcal', w:{az:'Yulaf/süd + meyvə. Günü sabit enerji ilə başladır.',en:'Oats/dairy + fruit. Starts day with steady energy.',ru:'Овсянка/молочное + фрукт. Стабильная энергия с утра.',tr:'Yulaf/süt + meyve. Güne sabit enerjiyle başlatır.'}},
        {n:{az:'Günorta',en:'Lunch',ru:'Обед',tr:'Öğle'}, d:'500-650 kcal', w:{az:'Protein + tərəvəz + kompleks karbohidrat. Uzun doyum verir.',en:'Protein + veg + complex carbs. Keeps you full longer.',ru:'Белок + овощи + сложные углеводы. Долгое насыщение.',tr:'Protein + sebze + kompleks karbonhidrat. Uzun tok tutar.'}},
        {n:{az:'Axşam',en:'Dinner',ru:'Ужин',tr:'Akşam'}, d:'400-550 kcal', w:{az:'Yüngül protein + salat/tərəvəz. Gecə balansı qoruyur.',en:'Light protein + salad/veg. Balanced evening meal.',ru:'Легкий белок + салат/овощи. Сбалансированный ужин.',tr:'Hafif protein + salata/sebze. Dengeli akşam yemeği.'}}
      ]
    },
    { id:'gain', free:true,
      tag:{az:'Artım',en:'Gain',ru:'Набор',tr:'Artış'},
      meta:{az:['Kalori artımı','Protein fokus'],en:['Calorie surplus','Protein focus'],ru:['Профицит калорий','Фокус на белок'],tr:['Kalori fazlası','Protein odağı']},
      name:{az:'Əzələ və Artım Planı',en:'Muscle & Gain Plan',ru:'План для набора массы',tr:'Kas ve Kilo Alma Planı'},
      desc:{az:'Keyfiyyətli kalori artımı və proteinlə güc inkişafını dəstəkləyir.',en:'Supports strength progress with quality surplus and protein.',ru:'Поддерживает силовой прогресс качественным профицитом и белком.',tr:'Kaliteli fazlalık ve proteinle güç gelişimini destekler.'},
      exercises:[
        {n:{az:'Səhər',en:'Breakfast',ru:'Завтрак',tr:'Kahvaltı'}, d:'500-650 kcal', w:{az:'Yumurta + yulaf/çörək + meyvə. Enerji və protein başlanğıcı.',en:'Eggs + oats/bread + fruit. Energy and protein start.',ru:'Яйца + овсянка/хлеб + фрукт. Энергия и белок.',tr:'Yumurta + yulaf/ekmek + meyve. Enerji ve protein başlangıcı.'}},
        {n:{az:'Günorta',en:'Lunch',ru:'Обед',tr:'Öğle'}, d:'650-800 kcal', w:{az:'Toyuq/ət/balıq + düyü/makaron + tərəvəz. Bərpa üçün yanacaq.',en:'Chicken/meat/fish + rice/pasta + veg. Fuel for recovery.',ru:'Курица/мясо/рыба + рис/паста + овощи. Топливо для восстановления.',tr:'Tavuk/et/balık + pirinç/makarna + sebze. Toparlanma yakıtı.'}},
        {n:{az:'Məşqdən sonra',en:'Post-workout',ru:'После тренировки',tr:'Antrenman sonrası'}, d:'150-300 kcal', w:{az:'Qatıq/kefir və ya süd + banan. Bərpanı dəstəkləyir.',en:'Yogurt/kefir or milk + banana. Supports recovery.',ru:'Йогурт/кефир или молоко + банан. Поддерживает восстановление.',tr:'Yoğurt/kefir veya süt + muz. Toparlanmayı destekler.'}}
      ]
    }
  ],
  premium: [
    { id:'p_gym', type:'training',
      tag:{az:'Premium Zal',en:'Premium Gym',ru:'Premium Зал',tr:'Premium Salon'},
      meta:{az:['4 həftə','3-4 gün/həftə','60 dəq'],en:['4 weeks','3-4 days/week','60 min'],ru:['4 недели','3-4 дня/нед','60 мин'],tr:['4 hafta','3-4 gün/hafta','60 dk']},
      name:{az:'4 Həftəlik Zal Güc Proqramı',en:'4-Week Gym Strength Program',ru:'4-недельная силовая программа в зале',tr:'4 Haftalık Salon Güç Programı'},
      desc:{az:'Başlanğıc üçün ciddi, amma təhlükəsiz güc bazası. Əsas hərəkətlər, düzgün texnika və progressiya.',en:'Serious but safe strength base. Core lifts, proper technique, progression.',ru:'Серьезная, но безопасная силовая база. Базовые движения, техника, прогрессия.',tr:'Ciddi ama güvenli güç temeli. Temel hareketler, teknik, ilerleme.'},
      exercises:[
        {n:{az:'Lat Pulldown',en:'Lat Pulldown',ru:'Тяга верхнего блока',tr:'Lat Pulldown'}, d:'3 x 8-12', w:{az:'Lat əzələsini hədəfləyir; çəkmə gücü və arxa forma üçün əsasdır. Çiyinləri aşağı-sabit saxla.',en:'Targets lats; key for pulling strength and back shape. Keep shoulders down and stable.',ru:'Целит широчайшие; ключ для тяги и формы спины. Плечи вниз и стабильно.',tr:'Lat’ı hedefler; çekiş gücü ve sırt formu için temel. Omuzlar aşağı ve sabit.'}},
        {n:{az:'Incline Dumbbell Press',en:'Incline Dumbbell Press',ru:'Жим гантелей на наклонной',tr:'Incline Dumbbell Press'}, d:'3 x 8-10', w:{az:'Üst sinəni işlədir; düz bench-dən daha çox yuxarı sinə liflərini aktivləşdirir. Dirsəklər ~45°.',en:'Works upper chest more than flat bench. Elbows ~45°.',ru:'Работает над верхом груди больше, чем жим лежа. Локти ~45°.',tr:'Düz bench’e göre üst göğsü daha çok çalıştırır. Dirsekler ~45°.'}},
        {n:{az:'Leg Press / Goblet Squat',en:'Leg Press / Goblet Squat',ru:'Жим ногами / Гоблет-присед',tr:'Leg Press / Goblet Squat'}, d:'3 x 10', w:{az:'Kvadriseps və glute gücü qurur. Dizləri ayaq istiqamətində saxla, bel neytral.',en:'Builds quad and glute strength. Track knees over toes, neutral spine.',ru:'Строит силу квадрицепсов и ягодиц. Колени по носкам, спина нейтральна.',tr:'Quadriceps ve glute gücü kurar. Dizler ayak yönünde, sırt nötr.'}},
        {n:{az:'Seated Cable Row',en:'Seated Cable Row',ru:'Горизонтальная тяга',tr:'Oturarak Kablo Çekiş'}, d:'3 x 10-12', w:{az:'Orta kürək və romboidləri gücləndirir; duruşu düzəldir. Dirsəklə çək, kürəyi sıx.',en:'Strengthens mid-back/rhomboids; improves posture. Pull with elbows, squeeze blades.',ru:'Укрепляет среднюю спину; улучшает осанку. Тяните локтями, сводите лопатки.',tr:'Orta sırtı güçlendirir; duruşu düzeltir. Dirsekle çek, kürekleri sık.'}},
        {n:{az:'Romanian Deadlift (yüngül)',en:'Romanian Deadlift (light)',ru:'Румынская тяга (легкая)',tr:'Romanian Deadlift (hafif)'}, d:'2-3 x 8', w:{az:'Hamstring və glute gücü, kalça menteşəsi öyrədir. Bel düz, hərəkət kalçadan.',en:'Teaches hip hinge, builds hamstrings/glutes. Neutral spine, hinge from hips.',ru:'Учит тазобедренному шарниру, укрепляет заднюю цепь. Движение из бедер.',tr:'Kalça menteşesini öğretir, arka zinciri güçlendirir. Hareket kalçadan.'}},
        {n:{az:'Plank + Dead Bug',en:'Plank + Dead Bug',ru:'Планка + Dead Bug',tr:'Plank + Dead Bug'}, d:'2-3 dövrə', w:{az:'Core stabilizasiyası bel qorunması və güc ötürməsi üçün vacibdir.',en:'Core stability protects the back and transfers force.',ru:'Стабильность кора защищает спину и передает силу.',tr:'Core stabilitesi beli korur ve güç aktarır.'}}
      ],
      weeks:[
        {k:{az:'Həftə 1',en:'Week 1',ru:'Нед. 1',tr:'Hafta 1'}, v:{az:'Texnika öyrən: yüngül çəki, hərəkəti hiss et.',en:'Learn technique: light weight, feel the movement.',ru:'Техника: легкий вес, почувствуйте движение.',tr:'Teknik: hafif ağırlık, hareketi hisset.'}},
        {k:{az:'Həftə 2',en:'Week 2',ru:'Нед. 2',tr:'Hafta 2'}, v:{az:'Təkrarları yuxarı diapazona çatdır, formanı qoru.',en:'Push reps to top range while keeping form.',ru:'Повторы до верха диапазона, сохраняя технику.',tr:'Tekrarları üst aralığa çıkar, formu koru.'}},
        {k:{az:'Həftə 3',en:'Week 3',ru:'Нед. 3',tr:'Hafta 3'}, v:{az:'Form yaxşıdırsa çəKini az artır (+2-5%).',en:'If form is good, add small weight (+2-5%).',ru:'При хорошей технике добавьте вес (+2-5%).',tr:'Form iyiyse ağırlığı az artır (+%2-5).'}},
        {k:{az:'Həftə 4',en:'Week 4',ru:'Нед. 4',tr:'Hafta 4'}, v:{az:'Deload: çəKini ~20% azalt, bərpa ver.',en:'Deload: reduce weight ~20%, recover.',ru:'Разгрузка: вес -20%, восстановление.',tr:'Deload: ağırlık ~%20 azalt, toparlan.'}}
      ]
    },
    { id:'p_home', type:'training',
      tag:{az:'Premium Ev',en:'Premium Home',ru:'Premium Дом',tr:'Premium Ev'},
      meta:{az:['4 həftə','3 gün/həftə','30-40 dəq'],en:['4 weeks','3 days/week','30-40 min'],ru:['4 недели','3 дня/нед','30-40 мин'],tr:['4 hafta','3 gün/hafta','30-40 dk']},
      name:{az:'4 Həftəlik Ev Transformasiya',en:'4-Week Home Transformation',ru:'4-недельная домашняя трансформация',tr:'4 Haftalık Ev Dönüşümü'},
      desc:{az:'Avadanlıqsız, amma strukturlaşdırılmış güc və kondisyon planı.',en:'Structured strength and conditioning plan with no equipment.',ru:'Структурированный план силы и кондиции без оборудования.',tr:'Ekipmansız yapılandırılmış güç ve kondisyon planı.'},
      exercises:[
        {n:{az:'Tempo Squat',en:'Tempo Squat',ru:'Темповый присед',tr:'Tempo Squat'}, d:'3 x 8', w:{az:'Yavaş eniş nəzarəti öyrədir, diz/kalça stabilizasiyasını artırır.',en:'Slow descent teaches control and improves knee/hip stability.',ru:'Медленное опускание учит контролю и стабильности.',tr:'Yavaş iniş kontrol ve stabilite kazandırır.'}},
        {n:{az:'Incline Push-up',en:'Incline Push-up',ru:'Наклонные отжимания',tr:'Eğimli Şınav'}, d:'3 x 6-10', w:{az:'Sinə və qol gücünü səviyyəyə uyğun qurur.',en:'Builds chest/arm strength at your level.',ru:'Строит силу груди/рук на вашем уровне.',tr:'Göğüs/kol gücünü seviyene göre kurar.'}},
        {n:{az:'Reverse Lunge',en:'Reverse Lunge',ru:'Обратный выпад',tr:'Geri Lunge'}, d:'2-3 x 8/hər tərəf', w:{az:'Tək ayaq gücü və balansı inkişaf etdirir.',en:'Builds single-leg strength and balance.',ru:'Развивает силу одной ноги и баланс.',tr:'Tek bacak gücü ve denge geliştirir.'}},
        {n:{az:'Side Plank',en:'Side Plank',ru:'Боковая планка',tr:'Yan Plank'}, d:'2 x 20-30s', w:{az:'Yan core əzələlərini gücləndirir, bel/çanağı stabil saxlayır.',en:'Strengthens lateral core, stabilizes spine and pelvis.',ru:'Укрепляет боковой кор, стабилизирует позвоночник и таз.',tr:'Yan core’u güçlendirir, omurga ve pelvisi stabilize eder.'}}
      ],
      weeks:[
        {k:{az:'Həftə 1',en:'Week 1',ru:'Нед. 1',tr:'Hafta 1'}, v:{az:'Formaya fokuslan, 2 setlə başla.',en:'Focus on form, start with 2 sets.',ru:'Фокус на технике, начните с 2 подходов.',tr:'Forma odaklan, 2 setle başla.'}},
        {k:{az:'Həftə 2',en:'Week 2',ru:'Нед. 2',tr:'Hafta 2'}, v:{az:'3 setə keç, fasilələri nəzarətdə saxla.',en:'Move to 3 sets, control rest.',ru:'Перейдите к 3 подходам, контролируйте отдых.',tr:'3 sete geç, dinlenmeyi kontrol et.'}},
        {k:{az:'Həftə 3',en:'Week 3',ru:'Нед. 3',tr:'Hafta 3'}, v:{az:'Temponu yavaşlat və ya təkrar əlavə et.',en:'Slow tempo or add reps.',ru:'Замедлите темп или добавьте повторы.',tr:'Tempoyu yavaşlat veya tekrar ekle.'}},
        {k:{az:'Həftə 4',en:'Week 4',ru:'Нед. 4',tr:'Hafta 4'}, v:{az:'Yüngül həftə: texnikanı möhkəmləndir.',en:'Light week: reinforce technique.',ru:'Легкая неделя: закрепите технику.',tr:'Hafif hafta: tekniği pekiştir.'}}
      ]
    },
    { id:'p_meal', type:'meal',
      tag:{az:'Premium Yemək',en:'Premium Meal',ru:'Premium Питание',tr:'Premium Yemek'},
      meta:{az:['4 həftə','Lokal menyu','Porsiya bələdçisi'],en:['4 weeks','Local menu','Portion guide'],ru:['4 недели','Локальное меню','Гид по порциям'],tr:['4 hafta','Yerel menü','Porsiyon rehberi']},
      name:{az:'4 Həftəlik Azərbaycan Menyu Planı',en:'4-Week Azerbaijan Menu Plan',ru:'4-недельный азербайджанский план меню',tr:'4 Haftalık Azerbaycan Menü Planı'},
      desc:{az:'Lokal mətbəxə uyğun, sadə və davamlı yemək strukturu.',en:'Simple, sustainable meal structure adapted to local cuisine.',ru:'Простая и устойчивая структура питания, адаптированная к местной кухне.',tr:'Yerel mutfağa uyarlanmış, basit ve sürdürülebilir yemek yapısı.'},
      exercises:[
        {n:{az:'Səhər',en:'Breakfast',ru:'Завтрак',tr:'Kahvaltı'}, d:'350-500 kcal', w:{az:'Yumurta/pendir+tərəvəz və ya yulaf+qatıq+meyvə. Səhər proteini aclığı azaldır.',en:'Eggs/cheese+veg or oats+yogurt+fruit. Morning protein reduces hunger.',ru:'Яйца/сыр+овощи или овсянка+йогурт+фрукт. Утренний белок снижает голод.',tr:'Yumurta/peynir+sebze veya yulaf+yoğurt+meyve. Sabah proteini açlığı azaltır.'}},
        {n:{az:'Günorta',en:'Lunch',ru:'Обед',tr:'Öğle'}, d:'450-650 kcal', w:{az:'Toyuq/balıq + salat + az düyü/bulqur. Porsiya nəzarəti vacibdir.',en:'Chicken/fish + salad + small rice/bulgur. Portion control matters.',ru:'Курица/рыба + салат + немного риса/булгура. Важен контроль порций.',tr:'Tavuk/balık + salata + az pirinç/bulgur. Porsiyon kontrolü önemli.'}},
        {n:{az:'Axşam',en:'Dinner',ru:'Ужин',tr:'Akşam'}, d:'350-500 kcal', w:{az:'Tərəvəz şorbası, qatıq və ya yüngül protein+salat. Gecə yüngül qal.',en:'Vegetable soup, yogurt, or light protein+salad. Keep dinner light.',ru:'Овощной суп, йогурт или легкий белок+салат. Легкий ужин.',tr:'Sebze çorbası, yoğurt veya hafif protein+salata. Akşam hafif olsun.'}}
      ],
      weeks:[
        {k:{az:'Həftə 1',en:'Week 1',ru:'Нед. 1',tr:'Hafta 1'}, v:{az:'Şəkərli içkiləri azalt, su vərdişi qur.',en:'Cut sugary drinks, build water habit.',ru:'Уберите сладкие напитки, пейте воду.',tr:'Şekerli içecekleri azalt, su alışkanlığı kur.'}},
        {k:{az:'Həftə 2',en:'Week 2',ru:'Нед. 2',tr:'Hafta 2'}, v:{az:'Hər yeməyə protein əlavə et.',en:'Add protein to each meal.',ru:'Добавьте белок в каждый прием пищи.',tr:'Her öğüne protein ekle.'}},
        {k:{az:'Həftə 3',en:'Week 3',ru:'Нед. 3',tr:'Hafta 3'}, v:{az:'Boşqab metodu: 1/2 tərəvəz, 1/4 protein, 1/4 karbohidrat.',en:'Plate method: 1/2 veg, 1/4 protein, 1/4 carbs.',ru:'Метод тарелки: 1/2 овощи, 1/4 белок, 1/4 углеводы.',tr:'Tabak metodu: 1/2 sebze, 1/4 protein, 1/4 karbonhidrat.'}},
        {k:{az:'Həftə 4',en:'Week 4',ru:'Нед. 4',tr:'Hafta 4'}, v:{az:'80/20 qaydası ilə davamlılığı qur.',en:'Build consistency with the 80/20 rule.',ru:'Последовательность по правилу 80/20.',tr:'80/20 kuralıyla süreklilik kur.'}}
      ]
    }
  ],
  tips: [
    {icon:'1', title:{az:'Kiçik başla',en:'Start small',ru:'Начните с малого',tr:'Küçük başla'}, text:{az:'Həftədə 3 gün, 20-30 dəqiqə ilə başlamaq daha davamlı olur.',en:'3 days/week, 20-30 min is often more sustainable.',ru:'3 дня в неделю по 20-30 минут обычно устойчивее.',tr:'Haftada 3 gün, 20-30 dk daha sürdürülebilir.'}},
    {icon:'2', title:{az:'Formaya diqqət et',en:'Focus on form',ru:'Следите за техникой',tr:'Forma odaklan'}, text:{az:'Ağır çəki yox, düzgün texnika önəmlidir. Ağrı varsa dayandır.',en:'Technique matters more than heavy weight. Stop if painful.',ru:'Техника важнее веса. При боли остановитесь.',tr:'Form ağır ağırlıktan önemli. Ağrı varsa dur.'}},
    {icon:'3', title:{az:'Yuxu və su',en:'Sleep and water',ru:'Сон и вода',tr:'Uyku ve su'}, text:{az:'Bərpa olmadan nəticə yavaşlayır. Yuxu və su planın hissəsidir.',en:'Results slow without recovery. Sleep and water matter.',ru:'Без восстановления прогресс замедляется.',tr:'Toparlanma olmadan sonuç yavaşlar.'}},
    {icon:'4', title:{az:'İzləmə et',en:'Track progress',ru:'Отслеживайте прогресс',tr:'Takip et'}, text:{az:'Çəki tək göstərici deyil. Enerji, güc və özünü hissini izləyin.',en:'Weight isn’t the only metric. Track energy and strength.',ru:'Вес — не единственный показатель. Следите за энергией и силой.',tr:'Kilo tek gösterge değil. Enerji ve gücü izle.'}}
  ]
};

const PRICING_FEATURES = {
  free: {
    az:['BMI/kalori/su hesablaması','3 pulsuz məşq proqramı','3 pulsuz yemək planı','Hərəkətlərin əsas izahı','Lokal saxlanan plan (demo)'],
    en:['BMI/calorie/water calculator','3 free workout programs','3 free meal plans','Basic exercise explanations','Locally saved plan (demo)'],
    ru:['Расчет BMI/калорий/воды','3 бесплатные программы тренировок','3 бесплатных плана питания','Базовые объяснения упражнений','Локально сохраненный план (демо)'],
    tr:['BMI/kalori/su hesaplama','3 ücretsiz antrenman programı','3 ücretsiz yemek planı','Temel hareket açıklamaları','Yerel kaydedilen plan (demo)']
  },
  standard: {
    az:['Pulsuzdakı hər şey','4 həftəlik detallı zal proqramı','4 həftəlik ev proqramı','4 həftəlik Azərbaycan menyu planı','Hər hərəkət: nə edir, niyə edilir','Həftəlik progressiya (deload daxil)'],
    en:['Everything in Free','4-week detailed gym program','4-week home program','4-week Azerbaijan menu plan','Each exercise: what & why','Weekly progression (incl. deload)'],
    ru:['Все из бесплатного','4-недельная программа в зале','4-недельная домашняя программа','4-недельный азербайджанский план меню','Каждое упражнение: что и зачем','Недельная прогрессия (вкл. разгрузку)'],
    tr:['Ücretsizdeki her şey','4 haftalık detaylı salon programı','4 haftalık ev programı','4 haftalık Azerbaycan menü planı','Her hareket: ne yapar, neden','Haftalık ilerleme (deload dahil)']
  }
};

const state = { lang: localStorage.getItem(STORAGE_KEYS.lang) || 'az', lastPlan: null, subscription: loadSub() };
function loadSub(){ try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.sub)||'null'); } catch { return null; } }
function isPremium(){ return !!(state.subscription && state.subscription.active); }
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
function t(key){ return (I18N[state.lang] && I18N[state.lang][key]) || I18N.az[key] || key; }
function loc(obj){ if(!obj) return ''; return obj[state.lang] || obj.az || Object.values(obj)[0] || ''; }

function applyI18n(){
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); const v=t(k); if(el.tagName==='INPUT'||el.tagName==='TEXTAREA') el.placeholder=v; else el.textContent=v; });
  $$('option[data-i18n]').forEach(o=>o.textContent=t(o.getAttribute('data-i18n')));
  const namePh={az:'Aysel',en:'Alex',ru:'Алия',tr:'Ayşe'}; const n=$('#name'); if(n) n.placeholder=namePh[state.lang]||'Aysel';
  renderPricingFeatures(); renderPrograms(); renderTips(); renderSavedPlan(); renderSubStatus(); updatePaymentInfo();
  if(state.lastPlan) renderResult(state.lastPlan);
}
function setLang(lang){ if(!I18N[lang]) return; state.lang=lang; localStorage.setItem(STORAGE_KEYS.lang,lang); $$('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang)); applyI18n(); }
function getAgeGroup(age){ if(age<=17) return 'teen'; if(age<=39) return 'adult'; return 'mid'; }
function calcBMI(w,h){ return w/((h/100)**2); }
function bmiCategory(bmi){ if(bmi<18.5) return 'bmiUnder'; if(bmi<25) return 'bmiNormal'; if(bmi<30) return 'bmiOver'; return 'bmiObese'; }
function calcCalories({gender,weight,height,age,activity,goal}){
  let bmr = 10*weight + 6.25*height - 5*age + (gender==='male'?5:-161);
  const factors={sedentary:1.2,light:1.375,moderate:1.55,active:1.725};
  let tdee=bmr*(factors[activity]||1.2); let target=tdee; let noteKey='caloriesMaintain';
  if(goal==='lose'){ target=tdee-350; noteKey='caloriesLose'; }
  if(goal==='gain'){ target=tdee+300; noteKey='caloriesGain'; }
  const floor=gender==='male'?1500:1300; target=Math.max(floor,target);
  return {tdee:Math.round(tdee), target:Math.round(target), noteKey};
}
function pickTraining(input, ageGroup){
  const {goal,activity,healthFlag,age}=input;
  if(healthFlag||ageGroup==='teen'||age>=55||activity==='sedentary') return 'home';
  if(goal==='gain') return 'gym';
  if(goal==='lose' && (activity==='moderate'||activity==='active')) return 'fatloss';
  if(activity==='moderate'||activity==='active') return 'gym';
  return 'home';
}
function pickMeal(goal){ if(goal==='lose') return 'loss'; if(goal==='gain') return 'gain'; return 'maintain'; }
function validate(input){
  const {age,height,weight,goal,activity,gender}=input;
  if(!age||!height||!weight||!goal||!activity||!gender) return t('errorRequired');
  if(age<14||age>60) return t('errorAge');
  if(height<120||height>230||weight<30||weight>250) return t('errorMetrics');
  return '';
}
function buildPlan(input){
  const ageGroup=getAgeGroup(input.age); const bmi=calcBMI(input.weight,input.height);
  return { ...input, ageGroup, bmi:Number(bmi.toFixed(1)), bmiKey:bmiCategory(bmi), calories:calcCalories(input), water:Math.round(input.weight*33), trainingId:pickTraining(input,ageGroup), mealId:pickMeal(input.goal), createdAt:new Date().toISOString() };
}
function byId(list,id){ return list.find(x=>x.id===id); }

function renderResult(plan){
  state.lastPlan=plan;
  $('#resultEmpty').classList.add('hidden'); $('#resultContent').classList.remove('hidden');
  $('#saveFeedback').textContent=''; $('#saveFeedback').className='save-feedback';
  $('#resultGreeting').textContent = plan.name ? `${t('greeting')}, ${plan.name}!` : t('greetingGuest');
  $('#bmiValue').textContent=plan.bmi; $('#bmiCategory').textContent=t(plan.bmiKey);
  $('#calorieValue').textContent=`${plan.calories.target} kcal`;
  $('#calorieNote').textContent=`${t(plan.calories.noteKey)} (${plan.calories.tdee} kcal)`;
  $('#waterValue').textContent=`${(plan.water/1000).toFixed(2)} L`;
  const ageLabels={teen:t('ageTeen'),adult:t('ageAdult'),mid:t('ageMid')};
  $('#ageGroupValue').textContent=ageLabels[plan.ageGroup];
  $('#bodyFatValue').textContent = plan.bodyFat ? `${t('bodyFatEntered')}: ${plan.bodyFat}%` : t('bodyFatUnknown');
  const tr=byId(PROGRAMS.training,plan.trainingId); const ml=byId(PROGRAMS.meal,plan.mealId);
  $('#trainingName').textContent=loc(tr.name); $('#trainingDesc').textContent=loc(tr.desc); renderBullets($('#trainingBullets'), tr.exercises.slice(0,4).map(e=>loc(e.n)));
  $('#mealName').textContent=loc(ml.name); $('#mealDesc').textContent=loc(ml.desc); renderBullets($('#mealBullets'), ml.exercises.slice(0,4).map(e=>loc(e.n)));
  const safety=[t('safetyGeneral')]; if(plan.healthFlag) safety.push(t('safetyHealth')); if(plan.ageGroup==='teen') safety.push(t('safetyTeen'));
  $('#safetyBox').innerHTML=safety.map(s=>`<p style="margin:.35rem 0">${s}</p>`).join('');
  renderPrograms(plan.trainingId, plan.mealId);
}
function renderBullets(ul, items){ ul.innerHTML=''; items.forEach(it=>{ const li=document.createElement('li'); li.textContent=it; ul.appendChild(li); }); }

function detailCard(p, kind, recommendedId, locked=false){
  const rec = p.id===recommendedId;
  const tagText = rec ? `${t('recommended')} ? ${loc(p.tag)}` : loc(p.tag);
  const meta = (p.meta[state.lang]||p.meta.az).map(m=>`<span class="meta-chip">${m}</span>`).join('');
  const ex = (p.exercises||[]).map(e=>`<div class="exercise"><div class="exercise-top"><span class="exercise-name">${loc(e.n)}</span><span class="exercise-dose">${e.d||''}</span></div><p class="exercise-why"><strong>${t('whyLabel')}</strong> ${loc(e.w)}</p></div>`).join('');
  const weeks = (p.weeks||[]).map(w=>`<div class="week-row"><div class="week-label">${loc(w.k)}</div><div class="week-text">${loc(w.v)}</div></div>`).join('');
  const lock = locked ? `<div class="lock-overlay"><div class="lock-icon">??</div><h4>${t('lockedTitle')}</h4><p>${t('lockedDesc')}</p><button class="btn btn-primary btn-small" data-unlock="1">${t('unlockPremium')}</button></div>` : '';
  return `<article class="detail-card ${rec?'recommended':''} ${locked?'locked':''}" data-kind="${kind}" data-id="${p.id}">
    ${lock}
    <div class="card-body">
      <div class="program-tag ${p.id.startsWith('p_')?'premium-tag':''}">${tagText}</div>
      <h3>${loc(p.name)}</h3>
      <p>${loc(p.desc)}</p>
      <div class="program-meta">${meta}</div>
      <div class="exercise-list">${ex}</div>
      ${weeks ? `<div class="week-plan">${weeks}</div>` : ''}
    </div>
  </article>`;
}

function renderPrograms(recTraining, recMeal){
  const rt = recTraining || (state.lastPlan && state.lastPlan.trainingId);
  const rm = recMeal || (state.lastPlan && state.lastPlan.mealId);
  $('#trainingGrid').innerHTML = PROGRAMS.training.map(p=>detailCard(p,'training',rt,false)).join('');
  $('#mealGrid').innerHTML = PROGRAMS.meal.map(p=>detailCard(p,'meal',rm,false)).join('');
  const locked = !isPremium();
  $('#premiumGrid').innerHTML = PROGRAMS.premium.map(p=>detailCard(p,p.type,null,locked)).join('');
  $('#premiumBanner').style.display = locked ? 'flex' : 'none';
  $$('#premiumGrid [data-unlock]').forEach(btn=>btn.addEventListener('click', openSubscribe));
}

function renderPricingFeatures(){
  $('#freeFeatures').innerHTML = (PRICING_FEATURES.free[state.lang]||PRICING_FEATURES.free.az).map(f=>`<li>${f}</li>`).join('');
  const std = (PRICING_FEATURES.standard[state.lang]||PRICING_FEATURES.standard.az).map(f=>`<li>${f}</li>`).join('');
  $('#standardFeatures').innerHTML = std;
}

function renderTips(){
  $('#tipsGrid').innerHTML = PROGRAMS.tips.map(tip=>`<article class="tip-card reveal visible"><div class="tip-icon">${tip.icon}</div><h3>${loc(tip.title)}</h3><p>${loc(tip.text)}</p></article>`).join('');
}

function getFormInput(){
  const age=parseInt($('#age').value,10), height=parseFloat($('#height').value), weight=parseFloat($('#weight').value);
  const bfRaw=$('#bodyFat').value; const bodyFat = bfRaw===''?null:parseFloat(bfRaw);
  return { name:$('#name').value.trim(), age, gender:$('#gender').value, height, weight, bodyFat:Number.isFinite(bodyFat)?bodyFat:null, goal:$('#goal').value, activity:$('#activity').value, healthFlag:$('#healthFlag').checked };
}
function onSubmit(e){
  e.preventDefault(); const input=getFormInput(); const err=validate(input); $('#formError').textContent=err; if(err) return;
  renderResult(buildPlan(input)); document.getElementById('resultCard').scrollIntoView({behavior:'smooth', block:'nearest'});
}
function onReset(){
  $('#assessmentForm').reset(); $('#formError').textContent=''; $('#saveFeedback').textContent='';
  state.lastPlan=null; $('#resultContent').classList.add('hidden'); $('#resultEmpty').classList.remove('hidden'); renderPrograms();
}
function savePlan(){
  const fb=$('#saveFeedback');
  if(!state.lastPlan){ fb.textContent=t('saveNeedPlan'); fb.className='save-feedback error'; return; }
  localStorage.setItem(STORAGE_KEYS.plan, JSON.stringify(state.lastPlan));
  fb.textContent=t('savedPlanMsg'); fb.className='save-feedback'; renderSavedPlan();
}
function renderSavedPlan(){
  const el=$('#savedPlanPreview'); const raw=localStorage.getItem(STORAGE_KEYS.plan);
  if(!raw){ el.textContent=t('noSavedPlan'); return; }
  try{
    const p=JSON.parse(raw); const tr=byId(PROGRAMS.training,p.trainingId); const ml=byId(PROGRAMS.meal,p.mealId);
    const name=p.name||t('planFor'); const d=new Date(p.createdAt); const ds=isNaN(d)?'':d.toLocaleDateString();
    el.innerHTML=`<strong>${t('savedPlanTitle')}</strong><br>${name} ? ${p.age} ? BMI ${p.bmi} ? ${p.calories.target} kcal<br>${tr?loc(tr.name):''} / ${ml?loc(ml.name):''} ${ds?'? '+ds:''}`;
  }catch{ el.textContent=t('noSavedPlan'); }
}


function renderSubStatus(){
  const el = $('#subscriptionStatus');
  if(isPremium()){
    const d = state.subscription.activatedAt ? new Date(state.subscription.activatedAt).toLocaleDateString() : '';
    el.className = 'subscription-status status-active';
    el.innerHTML = `<strong>${t('subActive')}</strong><br>${t('subActiveDesc')} ${d}`;
  } else {
    el.className = 'subscription-status';
    el.innerHTML = `<strong>${t('subInactive')}</strong><br>${t('subInactiveDesc')}`;
  }
}

function openModal(msg){ $('#modalMessage').textContent = msg || t('modalDefault'); $('#authModal').classList.remove('hidden'); }
function closeModal(){ $('#authModal').classList.add('hidden'); }
function openSubscribe(){
  $('#subscribeFeedback').textContent=''; $('#subscribeFeedback').className='auth-feedback';
  const uRaw = localStorage.getItem(STORAGE_KEYS.user);
  if(uRaw){ try{ const u=JSON.parse(uRaw); $('#payName').value=u.name||''; $('#payEmail').value=u.email||''; }catch{} }
  updatePaymentInfo();
  $('#subscribeModal').classList.remove('hidden');
}
function closeSubscribe(){ $('#subscribeModal').classList.add('hidden'); }

function updatePaymentInfo(){
  const val = (document.querySelector('input[name="paymentMethod"]:checked')||{}).value || 'card';
  $('#paymentInfo').innerHTML = val === 'leobank' ? t('payLeobankInfo') : t('payCardInfo');
}

function activateSubscription(){
  const fb = $('#subscribeFeedback');
  if(isPremium()){ fb.textContent=t('subAlready'); fb.className='auth-feedback'; return; }
  const name = $('#payName').value.trim(); const email = $('#payEmail').value.trim().toLowerCase();
  const method = (document.querySelector('input[name="paymentMethod"]:checked')||{}).value || 'card';
  const sub = { active:true, plan:'standard', price:7, currency:'AZN', method, activatedAt:new Date().toISOString(), email, name };
  state.subscription = sub; localStorage.setItem(STORAGE_KEYS.sub, JSON.stringify(sub));
  fb.textContent = t('subActivated'); fb.className='auth-feedback';
  renderSubStatus(); renderPrograms();
  setTimeout(()=>{ closeSubscribe(); document.getElementById('programs').scrollIntoView({behavior:'smooth'}); }, 900);
}

function setupAuth(){
  $('#signupForm').addEventListener('submit', (e)=>{
    e.preventDefault(); const email=$('#signupEmail').value.trim().toLowerCase(); const name=$('#signupName').value.trim();
    const fb=$('#authFeedback'); const existing=localStorage.getItem(STORAGE_KEYS.user);
    if(existing){ try{ const u=JSON.parse(existing); if(u.email===email){ fb.textContent=t('accountExists'); fb.className='auth-feedback error'; return; } }catch{} }
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify({name,email,createdAt:new Date().toISOString()}));
    fb.textContent=t('accountCreated'); fb.className='auth-feedback'; $('#signupForm').reset();
  });
  $$('.btn-social').forEach(btn=>btn.addEventListener('click',()=>{ const fb=$('#authFeedback'); fb.textContent=`${btn.dataset.provider} ${t('socialDemo')}`; fb.className='auth-feedback'; }));
}

function setupModal(){
  $('#openAuthBtn').addEventListener('click', ()=>openModal());
  $('#closeAuthBtn').addEventListener('click', closeModal);
  $('#modalGoAccount').addEventListener('click', closeModal);
  $('#authModal').addEventListener('click', e=>{ if(e.target.id==='authModal') closeModal(); });
  $('#openSubscribeBtn').addEventListener('click', openSubscribe);
  $('#openSubscribeFromBanner').addEventListener('click', openSubscribe);
  $('#closeSubscribeBtn').addEventListener('click', closeSubscribe);
  $('#subscribeModal').addEventListener('click', e=>{ if(e.target.id==='subscribeModal') closeSubscribe(); });
  $('#confirmSubscribeBtn').addEventListener('click', activateSubscription);
  $$('input[name="paymentMethod"]').forEach(r=>r.addEventListener('change', updatePaymentInfo));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeModal(); closeSubscribe(); } });
}

function setupTabs(){
  $$('.tab-btn').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.tab-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
    const tab=btn.dataset.tab; $$('.tab-panel').forEach(p=>p.classList.toggle('active', p.id===`tab-${tab}`));
  }));
}

function setupReveal(){
  const obs = new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); obs.unobserve(en.target); } }); }, {threshold:0.12});
  $$('.reveal').forEach(el=>obs.observe(el));
}

function init(){
  $$('.lang-btn').forEach(b=>b.addEventListener('click', ()=>setLang(b.dataset.lang)));
  $('#assessmentForm').addEventListener('submit', onSubmit);
  $('#resetBtn').addEventListener('click', onReset);
  $('#savePlanBtn').addEventListener('click', savePlan);
  setupAuth(); setupModal(); setupTabs(); setupReveal();
  setLang(state.lang); renderSavedPlan(); renderSubStatus();
}
document.addEventListener('DOMContentLoaded', init);
