// General educational meal examples (not personalised prescriptions).
// Images come from Unsplash; if one fails to load the UI shows a fallback.
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=70`

const m = (id, photo, kcal, en, fa, enDesc, faDesc) => ({
  id, image: img(photo), kcal,
  name: { en, fa }, desc: { en: enDesc, fa: faDesc },
})

export const GOALS = ['lose', 'maintain', 'gain']
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snacks']

export const MEAL_PLANS = {
  lose: {
    breakfast: [
      m('lose-b1', 'photo-1488477181946-6428a0291777', 280, 'Greek yogurt with berries and chia', 'ماست یونانی با توت و دانه چیا', 'High in protein, with fibre from berries and seeds.', 'سرشار از پروتئین، با فیبر توت‌ها و دانه‌ها.'),
      m('lose-b2', 'photo-1482049016688-2d3e1b311543', 320, 'Veggie omelette with whole-grain toast', 'املت سبزیجات با نان سبوس‌دار', 'Eggs, spinach and tomato with one slice of toast.', 'تخم‌مرغ، اسفناج و گوجه با یک برش نان.'),
    ],
    lunch: [
      m('lose-l1', 'photo-1512621776951-a57141f2eefd', 420, 'Grilled chicken salad with olive oil', 'سالاد مرغ گریل‌شده با روغن زیتون', 'Lean protein on mixed greens, cucumber and peppers.', 'پروتئین کم‌چرب روی سبزیجات برگی، خیار و فلفل.'),
      m('lose-l2', 'photo-1547592180-85f173990554', 350, 'Lentil and vegetable soup', 'سوپ عدس و سبزیجات', 'Warm, filling and rich in plant protein and fibre.', 'گرم و سیرکننده، سرشار از پروتئین گیاهی و فیبر.'),
    ],
    dinner: [
      m('lose-d1', 'photo-1467003909585-2f8a72700288', 480, 'Baked salmon with steamed vegetables', 'ماهی سالمون کبابی با سبزیجات بخارپز', 'Omega-3 rich fish with broccoli and carrots.', 'ماهی سرشار از امگا۳ با بروکلی و هویج.'),
      m('lose-d2', 'photo-1498837167922-ddd27525d352', 430, 'Chicken and broccoli stir-fry', 'مرغ و بروکلی سرخ‌شده', 'Stir-fried with a little oil and a small portion of brown rice.', 'با کمی روغن و مقدار کمی برنج قهوه‌ای.'),
    ],
    snacks: [
      m('lose-s1', 'photo-1505576399279-565b52d4ac71', 150, 'Apple slices with peanut butter', 'برش‌های سیب با کره بادام‌زمینی', 'One apple with a teaspoon or two of peanut butter.', 'یک سیب با یک یا دو قاشق چای‌خوری کره بادام‌زمینی.'),
      m('lose-s2', 'photo-1541529086526-db283c563270', 120, 'Carrot and cucumber sticks with hummus', 'هویج و خیار با حمص', 'Crunchy vegetables with a light chickpea dip.', 'سبزیجات تردِ همراه با سس نخود سبک.'),
    ],
  },
  maintain: {
    breakfast: [
      m('keep-b1', 'photo-1517673132405-a56a62b18caf', 380, 'Oatmeal with banana and walnuts', 'جو دوسر با موز و گردو', 'Slow-release carbs with healthy fats.', 'کربوهیدرات آهسته‌جذب همراه با چربی سالم.'),
      m('keep-b2', 'photo-1541519227354-08fa5d50c44d', 400, 'Avocado toast with a boiled egg', 'نان آووکادو با تخم‌مرغ آب‌پز', 'Whole-grain toast, avocado and egg.', 'نان سبوس‌دار، آووکادو و تخم‌مرغ.'),
    ],
    lunch: [
      m('keep-l1', 'photo-1540189549336-e6e99c3679fe', 520, 'Quinoa bowl with chickpeas and roasted vegetables', 'کینوا با نخود و سبزیجات کبابی', 'A colourful bowl with plant protein and whole grains.', 'کاسه‌ای رنگارنگ با پروتئین گیاهی و غلات کامل.'),
      m('keep-l2', 'photo-1546069901-ba9599a7e63c', 500, 'Chicken whole-grain wrap with salad', 'رپ مرغ با نان سبوس‌دار و سالاد', 'Grilled chicken, lettuce and yogurt sauce.', 'مرغ گریل‌شده، کاهو و سس ماست.'),
    ],
    dinner: [
      m('keep-d1', 'photo-1555939594-58d7cb561ad1', 560, 'Grilled fish with brown rice and salad', 'ماهی کبابی با برنج قهوه‌ای و سالاد', 'A balanced plate with lean protein and fibre.', 'بشقابی متعادل با پروتئین کم‌چرب و فیبر.'),
      m('keep-d2', 'photo-1473093295043-cdd812d0e601', 580, 'Whole-wheat pasta with vegetables and lean meat sauce', 'پاستای سبوس‌دار با سبزیجات و سس گوشت کم‌چرب', 'A comforting dinner with plenty of vegetables.', 'شامی دلچسب با سبزیجات فراوان.'),
    ],
    snacks: [
      m('keep-s1', 'photo-1508061253366-f7da158b6d46', 200, 'Mixed nuts and a piece of fruit', 'مخلوط آجیل و یک عدد میوه', 'A small handful of unsalted nuts with fresh fruit.', 'یک مشت کوچک آجیل بدون نمک با میوه تازه.'),
      m('keep-s2', 'photo-1490474418585-ba9bad8fd0ea', 180, 'Whole-grain crackers with cheese', 'کراکر سبوس‌دار با پنیر', 'Simple, filling and easy to pack.', 'ساده، سیرکننده و آسان برای همراه بردن.'),
    ],
  },
  gain: {
    breakfast: [
      m('gain-b1', 'photo-1517673132405-a56a62b18caf', 550, 'Peanut-butter banana oatmeal made with milk', 'جو دوسر با شیر، موز و کره بادام‌زمینی', 'Energy-dense and rich in protein and healthy fats.', 'پرانرژی و سرشار از پروتئین و چربی سالم.'),
      m('gain-b2', 'photo-1493770348161-369560ae357d', 600, 'Scrambled eggs on toast with avocado and fruit', 'تخم‌مرغ همزده روی نان با آووکادو و میوه', 'A hearty start with protein, fats and carbs.', 'شروعی مقوی با پروتئین، چربی و کربوهیدرات.'),
    ],
    lunch: [
      m('gain-l1', 'photo-1512621776951-a57141f2eefd', 700, 'Chicken, rice and bean bowl', 'کاسه مرغ، برنج و لوبیا', 'Generous portions of lean protein and complex carbs.', 'وعده کامل پروتئین کم‌چرب و کربوهیدرات پیچیده.'),
      m('gain-l2', 'photo-1555939594-58d7cb561ad1', 680, 'Beef and vegetable wrap with hummus', 'رپ گوشت و سبزیجات با حمص', 'A filling wrap with iron-rich beef and fibre.', 'رپی سیرکننده با گوشت قرمز غنی از آهن و فیبر.'),
    ],
    dinner: [
      m('gain-d1', 'photo-1432139555190-58524dae6a55', 720, 'Baked chicken thighs with potatoes and vegetables', 'ران مرغ فر با سیب‌زمینی و سبزیجات', 'A classic tray bake with plenty of energy.', 'غذای فر کلاسیک با انرژی فراوان.'),
      m('gain-d2', 'photo-1473093295043-cdd812d0e601', 750, 'Pasta with lean meat, olive oil and a side salad', 'پاستا با گوشت کم‌چرب، روغن زیتون و سالاد', 'Calorie-dense but balanced with fresh vegetables.', 'پرکالری اما متعادل با سبزیجات تازه.'),
    ],
    snacks: [
      m('gain-s1', 'photo-1490645935967-10de6ba17061', 350, 'Smoothie with milk, banana, oats and nut butter', 'اسموتی شیر، موز، جو دوسر و کره آجیل', 'A drinkable snack that adds calories and protein.', 'میان‌وعده‌ای نوشیدنی که کالری و پروتئین اضافه می‌کند.'),
      m('gain-s2', 'photo-1508061253366-f7da158b6d46', 300, 'Trail mix with nuts and dried fruit', 'مخلوط آجیل و میوه خشک', 'Easy to carry and packed with energy.', 'قابل حمل و سرشار از انرژی.'),
    ],
  },
}
