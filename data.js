// ============================================================
// 趣味做菜网站 v0.7 — 数据与逻辑文件
// 版本: 0.7
// 最后更新: 2026-07-11
//
// 数据结构说明:
//   INGREDIENTS        — 食材列表 (id/name/category/emoji/tags)
//   COOKING_METHODS    — 烹饪方式 (id/name/emoji/desc)
//   SPECIAL_COMBOS     — 特殊菜品组合 (ingredients/methods/name/desc/method_detail/taste)
//   REVIEWS_LONG       — 评价模板 (byCount/byMethod/special)
//   REAL_FOOD_MAP      — 真实食物映射 (match/name/info)
//   INGREDIENT_FLAVORS — 食材兼容性分组 (味道/口感/烹饪)
//
// 扩展指南:
//   1. 新增食材: 在 INGREDIENTS 末尾追加, id 保持唯一
//   2. 新增菜品: 在 SPECIAL_COMBOS 末尾追加, ingredients/methods 引用已有的 id
//   3. 新增评价: 在 REVIEWS_LONG 对应数组中追加字符串
//   4. 文件名常量见 PAGES 对象
// ============================================================

// ==================== 页面文件名常量 ====================
const PAGES = {
  HOME: 'index.html',
  INGREDIENTS_PAGE: '食材选择.html',
  METHODS_PAGE: '烹饪方式.html',
  RESULT_PAGE: '结果页.html',
};

// ==================== 食材列表 ====================
const INGREDIENTS = [
  // ---- 素菜 ----
  { id: 'cabbage', name: '白菜', category: '素菜', emoji: '🥬' },
  { id: 'spinach', name: '菠菜', category: '素菜', emoji: '🥬' },
  { id: 'lettuce', name: '生菜', category: '素菜', emoji: '🥬' },
  { id: 'choy_sum', name: '油菜', category: '素菜', emoji: '🥬' },
  { id: 'broccoli', name: '西兰花', category: '素菜', emoji: '🥦' },
  { id: 'cauliflower', name: '花菜', category: '素菜', emoji: '🥦' },
  { id: 'potato', name: '土豆', category: '素菜', emoji: '🥔' },
  { id: 'carrot', name: '胡萝卜', category: '素菜', emoji: '🥕' },
  { id: 'radish', name: '白萝卜', category: '素菜', emoji: '🥬' },
  { id: 'eggplant', name: '茄子', category: '素菜', emoji: '🍆' },
  { id: 'tomato', name: '番茄', category: '素菜', emoji: '🍅' },
  { id: 'cucumber', name: '黄瓜', category: '素菜', emoji: '🥒' },
  { id: 'corn', name: '玉米', category: '素菜', emoji: '🌽' },
  { id: 'green_pepper', name: '青椒', category: '素菜', emoji: '🫑' },
  { id: 'onion', name: '洋葱', category: '素菜', emoji: '🧅' },
  { id: 'mushroom', name: '蘑菇', category: '素菜', emoji: '🍄' },
  { id: 'shiitake', name: '香菇', category: '素菜', emoji: '🍄' },
  { id: 'tofu', name: '豆腐', category: '素菜', emoji: '🧊' },
  { id: 'egg', name: '鸡蛋', category: '素菜', emoji: '🥚' },
  { id: 'bean_sprout', name: '豆芽', category: '素菜', emoji: '🌱' },
  { id: 'pumpkin', name: '南瓜', category: '素菜', emoji: '🎃' },
  { id: 'sweet_potato', name: '红薯', category: '素菜', emoji: '🍠' },
  // ---- 肉类 ----
  { id: 'pork_belly', name: '五花肉', category: '肉类', emoji: '🥩' },
  { id: 'pork_lean', name: '瘦肉', category: '肉类', emoji: '🥩' },
  { id: 'chicken_thigh', name: '鸡腿肉', category: '肉类', emoji: '🍗' },
  { id: 'chicken_breast', name: '鸡胸肉', category: '肉类', emoji: '🍗' },
  { id: 'chicken_wings', name: '鸡翅', category: '肉类', emoji: '🪽' },
  { id: 'beef', name: '牛肉', category: '肉类', emoji: '🥩' },
  { id: 'brisket', name: '牛腩', category: '肉类', emoji: '🥩' },
  { id: 'lamb', name: '羊肉', category: '肉类', emoji: '🐑' },
  { id: 'ribs', name: '排骨', category: '肉类', emoji: '🍖' },
  { id: 'pork_trotter', name: '猪蹄', category: '肉类', emoji: '🐷' },
  { id: 'bacon', name: '培根', category: '肉类', emoji: '🥓' },
  { id: 'ham', name: '火腿', category: '肉类', emoji: '🍖' },
  { id: 'duck', name: '鸭肉', category: '肉类', emoji: '🦆' },
  // ---- 海鲜 ----
  { id: 'shrimp', name: '虾', category: '海鲜', emoji: '🦐' },
  { id: 'grass_carp', name: '草鱼', category: '海鲜', emoji: '🐟' },
  { id: 'salmon', name: '三文鱼', category: '海鲜', emoji: '🍣' },
  { id: 'crab', name: '蟹', category: '海鲜', emoji: '🦀' },
  { id: 'clam', name: '蛤蜊', category: '海鲜', emoji: '🐚' },
  { id: 'squid', name: '鱿鱼', category: '海鲜', emoji: '🦑' },
  { id: 'ribbonfish', name: '带鱼', category: '海鲜', emoji: '🐟' },
  { id: 'scallop', name: '扇贝', category: '海鲜', emoji: '🐚' },
  { id: 'lobster', name: '龙虾', category: '海鲜', emoji: '🦞' },
  { id: 'seaweed', name: '海带', category: '海鲜', emoji: '🥬' },
  // ---- 主食 ----
  { id: 'rice', name: '米饭', category: '主食', emoji: '🍚' },
  { id: 'noodle', name: '面条', category: '主食', emoji: '🍜' },
  { id: 'rice_cake', name: '年糕', category: '主食', emoji: '🍥' },
  { id: 'vermicelli', name: '粉丝', category: '主食', emoji: '🍜' },
  // ---- 调料/辅料 ----
  { id: 'cheese', name: '芝士', category: '调料', emoji: '🧀' },
  { id: 'garlic', name: '蒜', category: '调料', emoji: '🧄' },
  { id: 'ginger', name: '姜', category: '调料', emoji: '🫚' },
  { id: 'scallion', name: '葱', category: '调料', emoji: '🫛' },
  { id: 'chili', name: '辣椒', category: '调料', emoji: '🌶️' },
  { id: 'pepper', name: '花椒', category: '调料', emoji: '🌶️' },
  // ---- 新增 ----
  { id: 'green_bean', name: '四季豆', category: '素菜', emoji: '🫘', tags: ['脆嫩', '清甜'] },
];

// ==================== 食材兼容性标签 ====================
// 每种食材的 flavor_tags 用于检测离谱组合
// 在 INGREDIENTS 中已内联 tags 字段（见上方）
// 以下是辅助兼容性检测的类别分组
const INGREDIENT_FLAVORS = {
  // 味道属性
  sweet: ['sweet_potato', 'pumpkin', 'corn', 'carrot', 'tomato', 'onion'],
  sour: ['tomato', 'cabbage'],
  spicy: ['chili', 'green_pepper', 'pepper', 'garlic', 'ginger'],
  savory: ['pork_belly', 'pork_lean', 'beef', 'brisket', 'lamb', 'ribs', 'chicken_thigh', 'chicken_breast', 'chicken_wings', 'duck', 'shrimp', 'crab', 'salmon', 'fish', 'egg'],
  mild: ['tofu', 'egg', 'rice', 'noodle', 'vermicelli', 'rice_cake', 'mushroom', 'shiitake'],
  // 口感属性
  crispy: ['cucumber', 'bean_sprout', 'cabbage', 'lettuce', 'green_bean'],
  tender: ['tofu', 'egg', 'fish', 'salmon', 'chicken_breast'],
  chewy: ['rice_cake', 'squid', 'pork_trotter', 'ribs'],
  // 烹饪兼容性
  good_for_stir_fry: ['egg', 'tomato', 'green_pepper', 'onion', 'potato', 'carrot', 'cabbage', 'beef', 'pork_belly', 'chicken_breast', 'shrimp', 'tofu', 'mushroom', 'eggplant', 'cauliflower', 'green_bean', 'vermicelli'],
  good_for_soup: ['ribs', 'chicken_thigh', 'fish', 'tofu', 'corn', 'carrot', 'radish', 'pumpkin', 'clam', 'shrimp', 'egg', 'tomato', 'seaweed'],
  good_for_roast: ['chicken_wings', 'chicken_thigh', 'ribs', 'pork_belly', 'sweet_potato', 'salmon', 'potato', 'corn'],
  good_for_cold: ['cucumber', 'tomato', 'tofu', 'cabbage', 'seaweed', 'vermicelli', 'bean_sprout', 'garlic', 'chili'],
};

// ==================== 烹饪方式 ====================
const COOKING_METHODS = [
  { id: 'stir_fry', name: '炒', emoji: '🍳', desc: '大火快炒，锅气十足' },
  { id: 'braise', name: '红烧', emoji: '🍲', desc: '酱香浓郁，色泽红亮' },
  { id: 'stew', name: '炖', emoji: '🥘', desc: '慢火细炖，入味透彻' },
  { id: 'steam', name: '蒸', emoji: '♨️', desc: '原汁原味，清淡健康' },
  { id: 'boil', name: '煮', emoji: '🫕', desc: '沸水滚煮，暖胃舒心' },
  { id: 'deep_fry', name: '炸', emoji: '🍤', desc: '金黄酥脆，热量即正义' },
  { id: 'pan_fry', name: '煎', emoji: '🥞', desc: '小火慢煎，外酥里嫩' },
  { id: 'roast', name: '烤', emoji: '🔥', desc: '炭火烘烤，香气四溢' },
  { id: 'cold_mix', name: '凉拌', emoji: '🥗', desc: '清爽开胃，夏日首选' },
  { id: 'simmer', name: '焖', emoji: '🥘', desc: '盖盖焖煮，汁浓味厚' },
  { id: 'soup', name: '煲汤', emoji: '🍵', desc: '慢煲成汤，暖心暖胃' },
  { id: 'cure', name: '腌', emoji: '🧂', desc: '盐渍入味，风味独特' },
  { id: 'bake', name: '焗', emoji: '🧀', desc: '芝士焗烤，拉丝诱惑' },
];

// ==================== 特殊组合规则 ====================
const SPECIAL_COMBOS = [
  // ---- 经典菜名 ----
  { ingredients: ['tomato', 'egg'], methods: ['stir_fry'], name: '番茄炒蛋', desc: '红黄相间，酸甜可口，国民第一家常菜',
    method_detail: '鸡蛋打散加盐搅匀，番茄切块。热油先炒蛋至嫩滑盛出，再炒番茄出汁，最后混合炒匀。',
    taste: '酸甜开胃，鸡蛋嫩滑，番茄软烂出汁，拌饭一绝。' },
  { ingredients: ['tomato', 'egg'], methods: ['soup'], name: '番茄蛋花汤', desc: '酸甜清爽的蛋花汤，暖心又开胃',
    method_detail: '番茄切块炒软出汁后加水烧开，淋入打散的蛋液搅成蛋花，撒葱花出锅。',
    taste: '汤色红亮，酸甜清爽，蛋花嫩滑如丝，解腻暖胃。' },
  { ingredients: ['potato', 'carrot', 'beef', 'brisket'], methods: ['stew'], name: '土豆胡萝卜炖牛肉', desc: '经典俄式炖菜，软烂入味，冬日暖身首选',
    method_detail: '牛肉切块焯水，入锅加香料炒香后加水烧开转小火炖1小时，再加土豆胡萝卜炖30分钟。',
    taste: '牛肉软烂入味，土豆绵密吸汤，胡萝卜清甜，汤汁浓郁暖心。' },
  { ingredients: ['potato', 'beef', 'brisket'], methods: ['stew'], name: '土豆炖牛肉', desc: '牛肉软烂土豆绵密，绝配搭档',
    method_detail: '牛肉焯水后加酱油、八角等香料煸炒，加水炖1小时至软烂，再加土豆炖20分钟收汁。',
    taste: '酱香浓郁，牛肉酥烂不柴，土豆吸饱肉汁绵密入味。' },
  { ingredients: ['potato', 'carrot', 'beef'], methods: ['stew'], name: '土豆胡萝卜炖牛肉', desc: '经典搭配，百吃不厌',
    method_detail: '牛肉焯水后煸炒上色，加水炖至七成熟，加土豆块和胡萝卜继续炖至所有食材软烂。',
    taste: '三种食材各具口感，牛肉香、土豆糯、胡萝卜甜，汤汁浓郁。' },
  { ingredients: ['pork_belly', 'egg'], methods: ['braise'], name: '红烧肉卤蛋', desc: '五花肉入口即化，卤蛋吸饱了肉汁',
    method_detail: '五花肉焯水切块煸炒至微黄，加冰糖炒色、加酱油料酒和水炖40分钟，放入煮熟去壳的鸡蛋再炖20分钟。',
    taste: '五花肉肥而不腻入口即化，卤蛋蛋白劲道蛋黄绵密，肉汁浸透后比肉还抢手。' },
  { ingredients: ['pork_belly'], methods: ['braise'], name: '红烧肉', desc: '浓油赤酱，肥而不腻，米饭杀手',
    method_detail: '五花肉切块焯水，锅中炒糖色后下肉块翻炒上色，加料酒酱油八角桂皮和水，小火慢炖50分钟至酥烂。',
    taste: '色泽红亮，肥而不腻瘦而不柴，酱香浓郁，配白米饭绝配。' },
  { ingredients: ['chicken_wings'], methods: ['roast'], name: '烤鸡翅', desc: '外皮焦香，肉质嫩滑，聚会必备',
    method_detail: '鸡翅划刀加生抽蚝油蜂蜜蒜末腌制2小时以上，入烤箱200度烤20分钟，翻面再烤10分钟至金黄。',
    taste: '外皮焦香微甜，肉质嫩滑多汁，蜂蜜的焦糖味与酱香交织。' },
  { ingredients: ['chicken_wings'], methods: ['stir_fry'], name: '可乐鸡翅', desc: '甜咸交织，大人小孩都爱',
    method_detail: '鸡翅煎至两面金黄，倒入可乐没过鸡翅，加生抽姜片，中小火炖15分钟至收汁。',
    taste: '甜咸交织，可乐赋予鸡翅独特的焦糖色泽和微甜口感，骨肉轻松分离。' },
  { ingredients: ['eggplant', 'garlic'], methods: ['steam'], name: '蒜蓉蒸茄子', desc: '蒜香扑鼻，软糯入味',
    method_detail: '茄子切段蒸15分钟至软，蒜末辣椒爆香后加生抽蚝油调成酱汁，浇在茄子上再蒸2分钟。',
    taste: '茄子软糯如绵，蒜香浓郁扑鼻，酱汁咸鲜微辣，清淡不腻。' },
  { ingredients: ['eggplant'], methods: ['stir_fry'], name: '鱼香茄子', desc: '虽然没有鱼，但比鱼还下饭',
    method_detail: '茄子切条过油至软，泡椒姜蒜爆香，加醋糖酱油调成的鱼香汁，下茄子翻炒收汁。',
    taste: '酸甜微辣，酱汁浓郁挂满茄子，口感软糯，川式复合味型令人上瘾。' },
  { ingredients: ['tofu', 'pork_belly', 'shrimp'], methods: ['stew'], name: '全家福砂锅', desc: '荤素一锅端，团圆的味道',
    method_detail: '砂锅铺白菜，依次码入豆腐、虾、五花肉片，加高汤烧开后转小火炖15分钟。',
    taste: '食材丰盛，汤鲜味醇，豆腐吸满汤汁，虾肉弹牙，暖到心底。' },
  { ingredients: ['tofu'], methods: ['soup'], name: '豆腐汤', desc: '清淡鲜美，简单即是真味',
    method_detail: '嫩豆腐切块入沸水，加紫菜虾皮提鲜，盐胡椒调味，淋香油撒葱花即可。',
    taste: '汤清味鲜，豆腐嫩滑如脂，紫菜虾皮带来淡淡的海味。' },
  { ingredients: ['fish', 'tofu'], methods: ['soup'], name: '鱼头豆腐汤', desc: '汤白如奶，鲜美至极',
    method_detail: '鱼头煎至两面金黄，加姜片开水大火滚煮至汤色奶白，放入豆腐块再煮10分钟。',
    taste: '汤色奶白浓郁，鱼头胶质丰富，豆腐嫩滑，鲜味从舌尖暖到胃里。' },
  { ingredients: ['shrimp', 'egg'], methods: ['stir_fry'], name: '虾仁滑蛋', desc: '虾仁弹牙，鸡蛋嫩滑',
    method_detail: '虾仁用料酒盐淀粉腌10分钟，炒至变色盛出。蛋液加盐打散，入锅滑炒至半凝固时下虾仁翻匀。',
    taste: '鸡蛋嫩滑如云朵，虾仁弹牙鲜美，两者互相衬托，清淡又鲜美。' },
  { ingredients: ['beef', 'green_pepper'], methods: ['stir_fry'], name: '青椒炒牛肉', desc: '家常小炒之王，简单又美味',
    method_detail: '牛肉逆纹切薄片，用生抽淀粉料酒腌制。热油大火快炒牛肉至变色盛出，下青椒炒断生后合炒。',
    taste: '牛肉嫩滑不柴，青椒脆甜微辣，酱香和椒香完美融合。' },
  { ingredients: ['potato', 'green_pepper'], methods: ['stir_fry'], name: '土豆丝', desc: '爽脆可口，人人会做的国民菜',
    method_detail: '土豆切细丝泡水去淀粉，热油下干辣椒花椒爆香，大火快炒土豆丝至透明，加醋盐调味。',
    taste: '土豆丝爽脆酸辣，镬气十足，清爽开胃又下饭。' },
  { ingredients: ['potato', 'green_pepper', 'chili'], methods: ['stir_fry'], name: '酸辣土豆丝', desc: '酸辣爽脆，配饭绝了',
    method_detail: '土豆丝泡水后入沸水焯10秒捞出过凉，热油爆香干辣椒花椒，下土豆丝大火快炒加醋盐调味。',
    taste: '酸辣爽口，土豆丝脆而不生，醋香和辣椒的焦香交织。' },
  { ingredients: ['egg', 'chives'], methods: ['stir_fry'], name: '韭菜炒鸡蛋', desc: '经典搭配，简单又下饭',
    method_detail: '鸡蛋打散炒熟盛出。韭菜切段入锅大火快炒几下，下鸡蛋碎翻匀调味。',
    taste: '韭菜清香微甜，鸡蛋软嫩，二者结合后韭菜的鲜和鸡蛋的香互相激发。' },
  { ingredients: ['pork_belly', 'shiitake'], methods: ['braise'], name: '香菇烧肉', desc: '香菇吸饱了肉汁，比肉还香',
    method_detail: '五花肉焯水切块煸炒，加冰糖炒色后下泡发的香菇和水，加酱油小火炖40分钟。',
    taste: '五花肉入口即化，香菇厚实肥厚吸饱了肉汁，口感胜过肉本身。' },
  { ingredients: ['chicken_thigh', 'potato'], methods: ['stew'], name: '土豆炖鸡块', desc: '鸡肉鲜嫩土豆绵软，暖心家常',
    method_detail: '鸡腿剁块焯水，入锅与姜蒜炒香，加酱油加水炖15分钟后下土豆块再炖15分钟。',
    taste: '鸡肉鲜嫩多汁，土豆软糯入味裹着鸡汁酱香，暖胃家常味道。' },
  { ingredients: ['lamb', 'carrot'], methods: ['stew'], name: '胡萝卜炖羊肉', desc: '羊肉温补，胡萝卜清甜，冬日绝配',
    method_detail: '羊肉焯水去膻，加姜片花椒炒干水分，加水和胡萝卜块炖1小时至羊肉酥烂。',
    taste: '羊肉酥烂无膻味，胡萝卜吸足肉汁后清甜软糯，汤鲜味美，冬天喝一碗全身暖。' },
  { ingredients: ['cucumber', 'garlic'], methods: ['cold_mix'], name: '拍黄瓜', desc: '蒜香爽脆，夏天必吃',
    method_detail: '黄瓜用刀拍裂（不切）切段，加蒜末、生抽醋糖辣椒油拌匀，冷藏20分钟更入味。',
    taste: '爽脆多汁，蒜香醋香辣油香交织，冰凉爽口，夏天的开胃神器。' },
  { ingredients: ['cucumber'], methods: ['cold_mix'], name: '凉拌黄瓜', desc: '清爽解腻，夏日必备',
    method_detail: '黄瓜拍裂或切片，加盐抓匀腌出水倒掉，加蒜末陈醋生抽香油拌匀即可。',
    taste: '清脆爽口，酸咸适中，蒜香提味，解腻又开胃。' },
  { ingredients: ['ribs'], methods: ['braise'], name: '红烧排骨', desc: '骨肉分离，酱香浓郁',
    method_detail: '排骨焯水，炒糖色后下排骨翻炒，加酱油料酒八角和水炖40分钟至骨肉分离。',
    taste: '排骨色泽红亮，酱香浓郁，肉质酥烂脱骨。' },
  { ingredients: ['ribs'], methods: ['soup'], name: '排骨汤', desc: '汤鲜肉烂，暖胃又暖心',
    method_detail: '排骨焯水后入锅加姜片葱段，加水大火烧开转小火炖1小时，加盐调味撒葱花。',
    taste: '汤色清澈乳白，排骨酥烂，原汁原味，暖胃暖心。' },
  { ingredients: ['ribs', 'corn', 'carrot'], methods: ['soup'], name: '玉米排骨汤', desc: '玉米清甜，排骨鲜美，家家都爱',
    method_detail: '排骨焯水后与玉米段、胡萝卜块一起入锅，加水大火烧开转小火炖1小时。',
    taste: '汤清甜鲜美，玉米的甜和排骨的鲜完美融合，胡萝卜软糯。' },
  { ingredients: ['crab'], methods: ['steam'], name: '清蒸大闸蟹', desc: '原汁原味，蟹黄饱满，秋天的仪式感',
    method_detail: '大闸蟹刷净，肚皮朝上装盘，每只放姜片，水开后上锅大火蒸15分钟，配姜醋蘸料。',
    taste: '蟹黄饱满鲜香，蟹肉洁白细嫩，蘸姜醋后鲜甜无比，秋日限定的极致享受。' },
  { ingredients: ['shrimp'], methods: ['stir_fry'], name: '油焖大虾', desc: '色泽红亮，虾肉紧实弹牙',
    method_detail: '大虾开背去虾线，油热后下虾煎至两面变红，加姜蒜番茄酱糖料酒焖3分钟收汁。',
    taste: '虾壳酥脆，虾肉弹牙紧实，酱汁酸甜浓郁渗入虾肉。' },
  { ingredients: ['salmon'], methods: ['pan_fry'], name: '香煎三文鱼', desc: '外酥里嫩，保留了三文鱼的鲜美',
    method_detail: '三文鱼抹盐黑胡椒腌制10分钟，平底锅热油，鱼皮朝下煎至金黄翻面，每面约3分钟。',
    taste: '外皮酥脆焦香，内里粉嫩多汁，鱼油的香在口中融化，原汁原味。' },
  { ingredients: ['salmon'], methods: ['bake'], name: '芝士焗三文鱼', desc: '三文鱼与芝士的完美融合',
    method_detail: '三文鱼摆入烤盘，撒盐黑胡椒，铺上马苏里拉芝士碎和少许黄油，200度烤15分钟至芝士金黄。',
    taste: '三文鱼嫩滑多汁，芝士拉丝浓郁，奶香和鱼油香交融，口感丰富饱满。' },
  { ingredients: ['salmon', 'lemon'], methods: ['pan_fry'], name: '柠檬煎三文鱼', desc: '清爽的北欧风味轻食料理',
    method_detail: '三文鱼用盐胡椒调味，两面各煎3分钟至金黄，出锅前挤柠檬汁，摆柠檬片装饰。',
    taste: '外皮酥脆鱼肉嫩滑，柠檬的酸爽解了鱼油的腻，清新优雅的北欧风味。' },
  { ingredients: ['squid'], methods: ['stir_fry'], name: '爆炒鱿鱼', desc: '脆嫩弹牙，下酒好菜',
    method_detail: '鱿鱼切花刀焯水10秒捞出，大火热油爆香姜蒜青椒，下鱿鱼快速翻炒调味即出锅。',
    taste: '鱿鱼脆嫩弹牙，花刀卷曲美观，酱香微辣，配啤酒绝配。' },
  { ingredients: ['clam'], methods: ['soup'], name: '蛤蜊汤', desc: '汤鲜味美，大海的味道',
    method_detail: '蛤蜊吐沙洗净，姜片爆香后加水和蛤蜊，大火煮至蛤蜊开口，撒葱花香菜。',
    taste: '汤色清亮，鲜味来自蛤蜊本身的汁水，一口汤就是一口大海。' },
  { ingredients: ['pumpkin', 'rice'], methods: ['stew'], name: '南瓜粥', desc: '甜糯暖胃，秋日养生粥',
    method_detail: '南瓜去皮切块蒸熟后捣成泥，与洗净的米加水入锅小火熬煮30分钟至粘稠。',
    taste: '南瓜的天然甜味融入粥里，绵密顺滑，暖胃又养生。' },
  { ingredients: ['sweet_potato'], methods: ['roast'], name: '烤红薯', desc: '香甜软糯，街头冬日的温暖记忆',
    method_detail: '红薯刷净不用去皮，烤箱200度烤40~60分钟至表面流糖汁，筷子可轻松穿透。',
    taste: '焦糖化的红薯肉香甜软糯，靠近表皮的部分微焦有嚼劲，是冬天街头最温暖的味道。' },
  // ---- 第三版新增菜品 ----
  { ingredients: ['tofu', 'pork_belly'], methods: ['stir_fry'], name: '麻婆豆腐', desc: '麻辣鲜香，豆腐嫩滑，川菜之魂',
    method_detail: '豆腐切块焯水。肉末炒香加豆瓣酱花椒粉，加高汤下豆腐，勾芡收汁，撒花椒面和葱花。',
    taste: '麻辣鲜香烫，豆腐嫩滑入口即化，肉末酥香，花椒的麻在舌尖跳舞。' },
  { ingredients: ['fish', 'cabbage', 'bean_sprout'], methods: ['boil'], name: '水煮鱼', desc: '麻辣过瘾，鱼肉嫩滑，宴客硬菜',
    method_detail: '鱼片用蛋清淀粉上浆，白菜豆芽焯水铺底，豆瓣酱花椒炒香加水煮开，下鱼片烫熟，泼热油激发香味。',
    taste: '鱼肉嫩滑不散，麻辣汤汁渗透每一片，垫底蔬菜吸满红油，香辣过瘾。' },
  { ingredients: ['pork_lean'], methods: ['deep_fry'], name: '糖醋里脊', desc: '外酥里嫩，酸甜可口，孩子们的最爱',
    method_detail: '里脊肉切条腌制，裹淀粉糊炸至金黄酥脆。另起锅调糖醋汁（番茄酱醋糖），下炸里脊快速翻匀。',
    taste: '外皮酥脆咔哧响，内里嫩滑多汁，糖醋酱汁酸甜挂满每条里脊，开胃又满足。' },
  { ingredients: ['chicken_breast', 'green_pepper', 'pepper'], methods: ['stir_fry'], name: '宫保鸡丁', desc: '鸡肉嫩滑花生酥脆，酸甜微辣，经典川菜',
    method_detail: '鸡丁腌制上浆滑油备用。干辣椒花椒爆香，下葱段鸡丁，烹入糖醋酱油调成的宫保汁，最后撒炸花生米。',
    taste: '鸡肉嫩滑、花生酥脆、葱段清甜，荔枝味型酸甜微辣多重口感叠加。' },
  { ingredients: ['pork_belly', 'green_pepper'], methods: ['stir_fry'], name: '回锅肉', desc: '肥而不腻，蒜香浓郁，川菜之首',
    method_detail: '五花肉整块煮至断生切片，入锅煸炒出油至微卷，加豆瓣酱豆豉炒香，下蒜苗（或青椒）翻炒出锅。',
    taste: '肉片灯盏窝卷曲，肥而不腻焦香四溢，豆瓣酱咸香微辣，蒜苗清甜解腻。' },
  { ingredients: ['fish', 'cabbage'], methods: ['stew'], name: '酸菜鱼', desc: '酸爽开胃，鱼肉嫩滑，汤都能喝光',
    method_detail: '鱼片用蛋清淀粉上浆，酸菜切段炒香加水煮开，下鱼骨煮出味后捞起，鱼片烫熟铺上，浇热油。',
    taste: '汤色金黄酸爽浓郁，鱼肉嫩滑无刺，酸菜的乳酸发酵味和鱼鲜完美融合。' },
  { ingredients: ['cauliflower', 'pork_belly'], methods: ['stir_fry'], name: '干锅花菜', desc: '焦香爽脆，干锅特有镬气',
    method_detail: '花菜掰小朵焯水，五花肉片煸出油，下干辣椒花椒爆香，下花菜大火翻炒，加生抽蚝油调味。',
    taste: '花菜边缘微焦爽脆，五花肉油脂浸润每一朵，麻辣干香镬气十足。' },
  { ingredients: ['shrimp'], methods: ['boil'], name: '白灼虾', desc: '原汁原味，虾肉鲜甜弹牙，最简单也最考验鲜度',
    method_detail: '虾洗净，水加姜片葱段料酒烧开，下虾煮至变色弯曲即捞出，过冰水更弹，蘸生抽或姜醋。',
    taste: '虾肉紧实弹牙，鲜甜本味毫无保留，蘸料提鲜不抢味。' },
  { ingredients: ['scallop', 'garlic'], methods: ['steam'], name: '蒜蓉粉丝蒸扇贝', desc: '蒜香浓郁，扇贝鲜甜，宴席精品',
    method_detail: '泡软的粉丝垫底放上扇贝，铺上金银蒜蓉（生熟蒜混合），水开后大火蒸5分钟，淋热油和蒸鱼豉油。',
    taste: '扇贝鲜甜弹牙，粉丝吸饱蒜香汁水，蒜蓉金黄焦香，鲜美至极。' },
  { ingredients: ['chicken_thigh'], methods: ['boil'], name: '口水鸡', desc: '红油鲜亮，鸡肉嫩滑，口水止不住',
    method_detail: '鸡腿煮熟浸冰水使皮脆，斩块摆盘。红油、花椒油、生抽、醋、糖调成酱汁浇上，撒花生碎葱花。',
    taste: '鸡皮爽脆鸡肉嫩滑，红油麻辣鲜香带微甜，复合味型一吃就停不下来。' },
  { ingredients: ['tofu', 'pork_belly', 'bean_sprout'], methods: ['boil'], name: '毛血旺', desc: '麻辣鲜香一锅端，鸭血嫩滑（豆腐代替），重庆江湖菜代表',
    method_detail: '火锅底料豆瓣酱炒香加水煮开，下豆腐豆芽等食材煮熟，碗中放花椒辣椒段泼热油激香。',
    taste: '红油汪亮麻辣浓郁，豆腐嫩滑入味，各色食材吸满汤汁，酣畅淋漓。' },
  { ingredients: ['chicken_thigh', 'shiitake'], methods: ['simmer'], name: '黄焖鸡', desc: '酱香浓郁，鸡肉嫩滑，米饭杀手',
    method_detail: '鸡块煸炒至微黄，加姜蒜干辣椒炒香，加生抽老抽蚝油和水，下香菇小火焖15分钟收汁。',
    taste: '鸡肉嫩滑入味，香菇厚实吸汁，酱汁浓稠挂满鸡块，配白米饭绝了。' },
  { ingredients: ['eggplant', 'green_pepper', 'potato'], methods: ['stir_fry'], name: '地三鲜', desc: '东北名菜，三种蔬菜各自精彩',
    method_detail: '土豆茄子分别过油至微黄，青椒略炒。蒜末爆香，下三种食材加生抽糖盐快速翻炒出锅。',
    taste: '土豆绵软茄子嫩滑青椒脆甜，三种不同口感层次丰富，酱香浓郁。' },
  { ingredients: ['cabbage', 'chili'], methods: ['stir_fry'], name: '手撕包菜', desc: '脆爽微辣，醋香扑鼻，湘菜经典',
    method_detail: '包菜手撕成片去梗，干辣椒花椒爆香，大火快炒包菜至断生，沿锅边淋醋，加盐生抽翻匀。',
    taste: '包菜脆爽带着焦边，醋香炝锅激发了清甜，微辣开胃，素菜里的下饭之王。' },
  { ingredients: ['green_bean'], methods: ['stir_fry'], name: '干煸四季豆', desc: '外焦里嫩，干香微辣，下饭又下酒',
    method_detail: '四季豆去筋掰段，入油锅中小火煸炒至表面起皱微焦，加干辣椒花椒蒜末炒香，加盐调味。',
    taste: '外皮焦香微皱，里面的豆仁甜嫩，干辣椒花椒的香麻裹在每一根四季豆上，越嚼越香。' },
  { ingredients: ['pork_belly'], methods: ['roast'], name: '脆皮烧肉', desc: '皮脆肉嫩，肥瘦相间，广式烧腊经典',
    method_detail: '五花肉煮至七成熟，皮面扎洞抹盐和小苏打，入烤箱200度烤至皮起泡酥脆，切块蘸白糖或酱。',
    taste: '猪皮酥脆如饼干咬下咔哧响，肥肉晶莹不腻，瘦肉咸香，三重口感绝佳。' },
  { ingredients: ['chicken_breast', 'corn'], methods: ['stir_fry'], name: '玉米炒鸡丁', desc: '清甜嫩滑，色彩缤纷，老少皆宜',
    method_detail: '鸡胸肉切丁腌制滑熟盛出，甜玉米粒入锅翻炒，下鸡丁加盐和少许糖翻匀。',
    taste: '玉米粒清甜爆汁，鸡丁嫩滑不柴，金黄配白色清爽又好看。' },
  { ingredients: ['tofu', 'pork_belly'], methods: ['stew', 'soup'], name: '珍珠豆腐丸子', desc: '软糯鲜香，清淡雅致',
    method_detail: '嫩豆腐捣碎与肉末混合调味，搓成丸子裹上泡好的糯米，上锅蒸20分钟至糯米透明。',
    taste: '外层糯米晶莹软糯，内馅豆腐肉末鲜嫩多汁，清淡又不失鲜美。' },
  { ingredients: ['egg', 'vermicelli'], methods: ['stir_fry'], name: '蚂蚁上树', desc: '粉丝吸饱酱汁，肉末如蚂蚁爬满树枝，川味家常',
    method_detail: '粉丝泡软剪短。肉末炒散加豆瓣酱炒香，加少量水煮开后下粉丝，翻炒至汤汁收干。',
    taste: '粉丝弹滑吸足了酱香微辣的汤汁，肉末酥香黏在粉丝上，口感丰富有趣。' },
  { ingredients: ['pork_lean', 'green_pepper'], methods: ['stir_fry'], name: '鱼香肉丝', desc: '酸甜微辣，肉丝嫩滑，鱼香型川菜代表作',
    method_detail: '瘦肉切丝腌制滑油。泡椒姜蒜爆香，下木耳笋丝炒断生，下肉丝烹入鱼香汁（醋糖酱油淀粉水）翻匀。',
    taste: '酸甜微辣复合味型，肉丝嫩滑，木耳脆爽，酱汁浓稠挂满每一根。' },
  // ---- 0.8全覆盖补充 ----
  { ingredients: ['spinach', 'garlic'], methods: ['stir_fry'], name: '蒜蓉菠菜', desc: '蒜香浓郁，菠菜嫩绿，简单快手的营养菜',
    method_detail: '菠菜洗净焯水10秒去草酸。热油爆香蒜末，下菠菜大火快炒，加盐调味即刻出锅。',
    taste: '菠菜嫩绿爽口，蒜香浓郁，清爽不油腻，营养丰富。' },
  { ingredients: ['lettuce'], methods: ['stir_fry'], name: '蚝油生菜', desc: '脆嫩爽口，蚝油提鲜，五分钟搞定的快手菜',
    method_detail: '生菜入沸水焯10秒捞出摆盘。蚝油生抽蒜末调汁加热，浇在生菜上。',
    taste: '生菜脆嫩多汁，蚝油酱汁咸鲜挂满每片叶，清爽又入味。' },
  { ingredients: ['choy_sum', 'garlic'], methods: ['stir_fry'], name: '清炒油菜', desc: '翠绿鲜嫩，清淡爽口，最家常的绿叶菜做法',
    method_detail: '油菜洗净切段。热油爆香蒜末，下油菜大火快炒至变软，加盐调味出锅。',
    taste: '油菜翠绿脆嫩，蒜香淡雅，保留了蔬菜本身的清甜。' },
  { ingredients: ['broccoli', 'garlic'], methods: ['stir_fry'], name: '蒜蓉西兰花', desc: '翠绿爽脆，蒜香四溢，健康又美味',
    method_detail: '西兰花掰小朵焯水1分钟。热油爆香蒜末，下西兰花翻炒，加盐和少许蚝油调味。',
    taste: '西兰花翠绿爽脆，蒜香裹满每一朵，清淡健康营养丰富。' },
  { ingredients: ['radish', 'ribs'], methods: ['soup'], name: '白萝卜排骨汤', desc: '汤清味甜，白萝卜绵软，润肺暖胃的冬日汤品',
    method_detail: '排骨焯水后与姜片一同炖40分钟，下白萝卜块再炖20分钟至透明，加盐撒葱花。',
    taste: '汤色清亮微甜，排骨酥烂，白萝卜绵软吸满肉汤的清甜。' },
  { ingredients: ['onion', 'beef'], methods: ['stir_fry'], name: '洋葱炒牛肉', desc: '洋葱甜软，牛肉嫩滑，经典下饭菜',
    method_detail: '牛肉逆纹切片腌制上浆，滑油至变色盛出。洋葱切丝爆炒至微焦透明，下牛肉翻匀。',
    taste: '洋葱焦甜软糯，牛肉嫩滑不柴，酱香与葱香交融。' },
  { ingredients: ['mushroom', 'green_pepper'], methods: ['stir_fry'], name: '蘑菇炒青椒', desc: '菌香浓郁，青椒脆甜，素菜也能很下饭',
    method_detail: '蘑菇切片焯水，青椒切块。热油爆香蒜片，下蘑菇和青椒大火翻炒，加盐生抽调味。',
    taste: '蘑菇嫩滑菌香浓郁，青椒脆甜微辣，简单却鲜美。' },
  { ingredients: ['pork_trotter'], methods: ['stew'], name: '红烧猪蹄', desc: '软糯Q弹，胶原蛋白满满，下酒又美容',
    method_detail: '猪蹄焯水刮净，炒糖色后下猪蹄翻炒上色，加八角桂皮生抽老抽和水炖1.5小时至软糯。',
    taste: '猪蹄软糯Q弹，皮筋入口即化，酱香浓郁满满的胶质感。' },
  { ingredients: ['bacon', 'egg'], methods: ['pan_fry'], name: '培根煎蛋', desc: '培根咸香焦脆，煎蛋外酥里嫩，元气早餐标配',
    method_detail: '培根入平底锅煎至微焦盛出。用培根油煎鸡蛋至边缘焦脆蛋黄半熟，搭配培根摆盘。',
    taste: '培根咸香焦脆，煎蛋外酥里嫩流心，简单却满足感爆棚。' },
  { ingredients: ['ham', 'egg', 'rice'], methods: ['stir_fry'], name: '火腿蛋炒饭', desc: '金包银的经典炒饭，粒粒分明，夜宵之王',
    method_detail: '火腿切丁，鸡蛋打散与冷米饭拌匀。热油大火翻炒米饭至粒粒分明，加火腿丁葱花盐调味。',
    taste: '米饭粒粒分明裹着蛋香，火腿咸鲜，葱香提味，简单又管饱。' },
  { ingredients: ['duck'], methods: ['roast'], name: '烤鸭', desc: '皮脆肉嫩，油亮红润，中华名菜代表',
    method_detail: '鸭处理干净后抹调料风干，入烤箱200度烤40分钟至皮脆肉熟，片皮蘸甜面酱配饼吃。',
    taste: '鸭皮酥脆油亮，鸭肉嫩滑多汁，蘸酱后甜咸交织肥而不腻。' },
  { ingredients: ['grass_carp'], methods: ['steam'], name: '清蒸草鱼', desc: '鱼肉鲜嫩，葱姜去腥，原汁原味最考验鲜度',
    method_detail: '草鱼处理干净抹盐姜片腌制，上锅大火蒸10分钟，倒掉蒸汁铺葱姜丝淋热油和蒸鱼豉油。',
    taste: '鱼肉洁白嫩滑，鲜甜本味完整保留，葱姜丝和热油激发出香气。' },
  { ingredients: ['ribbonfish'], methods: ['deep_fry'], name: '干炸带鱼', desc: '外酥里嫩，咸香可口，老少皆宜的炸物经典',
    method_detail: '带鱼切段腌制，裹薄淀粉糊，油温七成热下锅炸至金黄捞出，复炸一次更酥脆。',
    taste: '外酥里嫩，鱼肉咸香紧实不散，金黄酥脆越嚼越香。' },
  { ingredients: ['lobster', 'garlic'], methods: ['steam'], name: '蒜蓉蒸龙虾', desc: '龙虾鲜甜弹牙，蒜蓉金黄飘香，宴席硬菜',
    method_detail: '龙虾处理干净对半剖开，铺上金银蒜蓉（生熟蒜混合），大火蒸8分钟，淋热油激香。',
    taste: '龙虾肉紧实弹牙鲜甜，蒜蓉金黄焦香，鲜味和蒜香完美交融。' },
  { ingredients: ['seaweed', 'egg'], methods: ['soup'], name: '紫菜蛋花汤', desc: '清淡鲜美，一分钟速成，最家常的快手汤',
    method_detail: '锅中水烧开，放入紫菜和虾皮。蛋液打散沿筷子淋入搅成蛋花，加盐香油撒葱花。',
    taste: '汤清味鲜，紫菜滑嫩，蛋花如丝，简单一碗暖到心底。' },
  { ingredients: ['noodle', 'egg', 'tomato'], methods: ['boil'], name: '番茄鸡蛋面', desc: '酸甜开胃，面条筋道，疲惫时最治愈的一碗',
    method_detail: '番茄炒出汁加水烧开，下面条煮至筋道。淋入蛋液搅成蛋花，加盐葱花出锅。',
    taste: '汤底酸甜浓郁，面条筋道爽滑，蛋花嫩滑，一碗下去全身暖。' },
  { ingredients: ['rice_cake', 'cabbage'], methods: ['stir_fry'], name: '炒年糕', desc: '软糯弹牙，酱香微辣，街边小吃经典',
    method_detail: '年糕切片焯水至软。热油炒香辣白菜和洋葱，下年糕加生抽糖翻炒，撒白芝麻。',
    taste: '年糕软糯弹牙，酱香微辣裹满每一片，搭配白菜的爽脆口感丰富。' },
  { ingredients: ['cheese', 'shrimp'], methods: ['bake'], name: '芝士焗大虾', desc: '虾肉弹牙芝士拉丝，西式做法碰撞中式食材',
    method_detail: '大虾开背去虾线，铺上马苏里拉芝士碎和蒜末，烤箱200度烤10分钟至芝士金黄冒泡。',
    taste: '虾肉弹牙鲜甜，芝士拉丝浓郁奶香，蒜香和虾鲜层层叠加。' },
  { ingredients: ['ginger', 'scallion', 'chicken_thigh'], methods: ['stew'], name: '姜葱焖鸡', desc: '姜葱爆香鸡肉嫩滑，最经典的广东家常做法',
    method_detail: '鸡块煸炒至变色，加大量姜片葱段爆香，加生抽蚝油和水焖15分钟至收汁。',
    taste: '鸡肉嫩滑入味，姜葱的辛香渗入每一块肉中，酱香浓郁。' },
];

// ==================== 评价模板 ====================
// ==================== 扩展评价（100~160字暖心简评） ====================
const REVIEWS_LONG = {
  // ---- 按食材数量 ----
  byCount: {
    1: [
      '大道至简，你有大智慧。当别人在琳琅满目的食材前犹豫不决时，你一眼就抓住了最本质的那一样。真正的高手从不靠堆砌取胜——一种食材，一份纯粹，一道真心。你选择的不是菜，是一种生活态度：少即是多，简即是美。相信自己的直觉吧，它从来没有骗过你。',
      '你是一个懂得欣赏孤独的美味的人。有时候一个人吃饭，不需要太复杂，一样好食材，一份好心情，就足够了。你选的这种东西，本身就是闪闪发光的主角，不需要配角来抢戏。这种笃定和自信，才是厨房里最高级的调味料。你很棒。',
      '独食者的浪漫，往往藏在最朴素的选择里。你没有贪心地把整个菜市场搬进锅里，而是认认真真地挑选了那一样你真正想吃的。懂得取悦自己，是这个世界上最温柔的能力。不管别人怎么说，你选的，就是最好的。',
    ],
    2: [
      '一加一大于二！你这组搭配看似随意，实则暗藏玄机。也许你没有意识到，但你的直觉已经替你做出了最完美的排列组合。两种食材在一起，像老朋友重逢，不需要过多的修饰就能碰撞出美妙的火花。你天生就懂搭配，这不是巧合，是品味。',
      '你的选择透露着一种恰到好处的平衡感——不多不少，刚好两种。没有第三种食材来捣乱，也没有只用一种的孤单。这两种食材互相衬托，谁也没有抢了谁的风头，像一对默契的舞伴。你不仅是选菜，你是在谱写一首和谐的二重奏。',
      '黄金搭档说的就是你！你的直觉告诉你，这两种食材在一起会很搭——而你是对的。有时候最好的组合不是靠学习的，是靠感觉的。你有一种与生俱来的食物直觉，这种天赋不是每个人都有的。相信这种感觉，它在带你走向美味。',
    ],
    3: [
      '三足鼎立，稳如泰山！三种食材在你的手下达成了一种美妙的平衡。你是个讲究人——不多不少，刚好三种，既丰富又不杂乱。这就像一个稳固的三角，每一种都在为自己的位置发光。你控制节奏的能力很强，在你的厨房里，一切井井有条。',
      '心有灵犀的三重奏！这三种食材在你的指挥下奏出了和谐的乐章。你有一种天生的编排能力，知道什么东西放在一起会有化学反应。不是所有人都能做到三种食材不打架的，但你做到了，而且做得很漂亮。为你的搭配直觉鼓掌！',
      '丰富而不杂乱，这是最难得的。你选了三种食材，却没有让人觉得「是不是太多了」，反而让人觉得「嗯，就该是这样」。你对度的把握很准，不管是做菜还是生活，你都懂得什么叫做刚刚好。这是一种难得的品质，请一定珍惜它。',
    ],
    4: [
      '配料大师登场！四种食材在你手下井井有条，像一支配合默契的交响乐团。你选的每一样都有它的位置和价值，没有一个是多余的。你做事一定也很讲究层次感吧——先做什么，再放什么，心里清清楚楚。这份从容和规划能力，到了菜里就是好味道。',
      '博采众长，敢于尝试！你没有局限于「老三样」，而是大胆地拓宽了选择的边界。四种食材意味着更多的可能性、更丰富的口感、更立体的味觉体验。你是个探索者，不满足于舒适区，永远在寻找新的组合和惊喜。这份好奇心，是做菜的源动力。',
      '豪华阵容不过如此！四种食材整整齐齐排开，这场面谁看了不得说一句「真舍得放料啊」。但你放得并不盲目，你很清楚自己在做什么。你选的每一样都有它的道理，它们在一起不是为了热闹，而是为了成就一道真正的美味。你很懂。',
    ],
    5: [
      '满汉全席预备军！五种食材齐上阵，你这是要搞大事情啊。别人还在纠结选什么，你已经全部都要了——这份豪气和果断，不是每个人都有的。你选的五种食材各司其职，就像一支精锐的小分队，在你的指挥下整装待发。期待你的大作！',
      '贪心的快乐你值得拥有！你没有被「选择困难症」绊住脚步，而是大大方方地对自己说：我全都要。这种态度放在做菜上叫做大气，放在生活里叫做热爱。五样食材一锅出，热闹非凡，味道层层叠叠，光是想想就让人期待。真会吃！',
      '你绝对是那个「全都要」的人！五种食材一字排开，那种满足感是无法形容的。虽然有人会说「会不会太多了」，但你知道——好的味道不怕多，只要搭配得当，每一种都会在锅里找到自己的位置。你敢于做选择，也敢于做加法，这份自信，就是美味的第一步。',
    ],
  },

  // ---- 按烹饪方式（约100~140字） ----
  byMethod: {
    stir_fry: [
      '大火快炒，锅气冲天！你选的是一种最有人间烟火气的做法。炒菜讲究一个快字——油热了、菜下了、铲子翻飞间，香味就直往鼻子里钻。选择炒菜的人，大多性格直爽、做事利落，不喜欢拖泥带水。你一看就是那种锅铲翻出残影的街头大厨，好！',
      '炒是中国菜最浪漫的烟火气。你选择了炒，就选择了那种噼里啪啦热闹的幸福感。食材在滚烫的锅子里跳舞，酱油沿着锅边淋下去，「滋啦」一声，香味就起来了。你会是一个能把普通食材变成人间美味的人，因为你懂得把握火候，更懂得把握生活的温度。',
    ],
    braise: [
      '红烧是中式烹饪的灵魂技法，你选它，说明你骨子里是个传统又讲究的人。浓油赤酱、小火慢炖，把味道一点点收进食材的每一丝纹理里。红烧的菜上桌总是最抢手的——那红亮的色泽一出现，米饭就得多煮两碗。你的选择，是对「时间的味道」最高的致敬。',
      '懂得红烧的人，一定懂得等待的意义。酱油和糖在锅里慢慢交融，食材在汤汁里慢慢蜕变——这个过程急不来，但你愿意等。你是个有耐心、有深度的人，知道好东西值得花时间去成就。红烧菜上桌那一刻的成就感，就是你应得的奖赏。真会吃！',
    ],
    stew: [
      '慢工出细活，你是个有耐心的人。炖菜是所有做法里最温柔的一种——不争不抢，小火慢慢煨着，让时间把味道一点一点炖进食材里。你愿意等一锅好汤慢慢绽放，这种不急不躁的态度本身就是一种魅力。生活也应该像炖菜一样，慢一点，味道才够浓。',
      '炖菜最见功夫。大火烧开，小火慢炖，中间的等待是考验也是享受。你选择炖，说明你懂得「好的东西值得等待」这个道理。食材在锅里咕嘟咕嘟冒着热气，整个屋子都是温暖的香味——这就是家的味道，就是你带给别人的感觉。暖暖的，很安心。',
    ],
    steam: [
      '你是个懂得欣赏原味的人！在所有人都追求浓油赤酱、重口味的时候，你坚定地选择了清蒸。蒸是最高级的烹饪方式——它不给食材加任何掩饰，把食材最本真的样子和味道完整地呈现出来。你选蒸菜，说明你自信、坦荡，不靠修饰也能闪闪发光。健康又高级，会吃！',
      '清淡却不寡淡，你证明了「原汁原味」才是最高级的味觉享受。蒸菜保留了食材最完整的营养和最纯粹的味道，每一口都是食材自己的告白。在这个什么都追求「加料」的时代，你选择做减法——这是一种很通透的生活态度。你懂生活，也懂自己。',
    ],
    boil: [
      '水煮一切，大道至简！你选择了最古老也最直接的烹饪方式。别小看煮——把食材放进滚水里，看着它们在沸水中翻滚、变色、散发出香气，这本身就是一种治愈。真正的美食不需要复杂的技法，你掌握了这个真理。简单，直接，温暖，就像你这个人。',
      '沸水翻滚，万物可煮。你选择煮，说明你是个务实的人——不追求花哨的形式，只在乎最终入口的味道。煮出来的食物总是暖洋洋的，一碗下肚，从胃暖到心。你带给别人的感觉大概也是这样：朴实、温暖、可靠。选择煮的人，心里都有一团温柔的火。',
    ],
    deep_fry: [
      '热量就是正义，你懂我！炸物带来的快乐，是其他任何烹饪方式都无法替代的。看着食材在油锅里慢慢变成金黄色，听着那滋滋的声音，闻着那扑鼻的香气——这就是幸福最直接的样子。你是个懂得享受生活的人，不计较卡路里，只在乎这一刻的快活。就该这样！',
      '没有人能拒绝金黄酥脆的炸物，你也不能——而且你大方地承认了这一点。选择炸，说明你坦率、直接，不跟自己过不去。什么养生不养生的，快乐最重要！你炸的不是菜，是一种「我就要开心」的态度。生活已经够辛苦了，吃炸物的时候就不要有负担了，吃就完事！',
    ],
    pan_fry: [
      '小火慢煎，精准控温。你是个注重细节的人，因为你选择了最考验耐心和技巧的做法之一。煎不像炸那么热烈，也不像煮那么随意——它需要你守在锅边，看着食材一点点变成金黄，在合适的时机翻面。你对火候的把控，就像你对生活的把控一样，精准而温柔。',
      '煎是一门艺术，你显然已经掌握了这门手艺的精髓。选煎的人，大多追求那种外酥里嫩、层次分明的口感——外面金黄焦脆，里面鲜嫩多汁。这不只是一道菜，这是一种追求极致的态度。你对口感的执着，说明你是个非常讲究生活品质的人。精细，到位，有追求！',
    ],
    roast: [
      '炭火与食材的热恋！选择烤，说明你骨子里有一种原始的野性魅力。烤是人类最古老的烹饪方式——从远古祖先围着篝火烤肉开始，这种烟火气就刻在了我们的基因里。你选的不仅是一种做法，更是一种传承万年的仪式感。烤出来的食物，永远带着最纯粹的本味。',
      '在烤箱或者炭火前等待食物慢慢变得金黄焦香，那种期待感本身就是一种享受。选择烤的人，大多有一种不急不躁的笃定——因为急也急不来，烤东西讲究的就是时间和温度的完美配合。你是一个愿意等待的人，而等待的回报，就是入口那一刻的惊艳。有耐心，值得等！',
    ],
    cold_mix: [
      '你的选择很清醒！在所有人都追求热乎乎、滚烫烫的菜时，你选择了清爽冷静的凉拌。凉菜做得好，这顿饭就差不了——这是每个懂吃的人都知道的道理。你选择凉拌，说明你有一种不随大流的独立判断力。清爽开胃，简单好吃，你的品味很在线！',
      '凉拌是一门看似简单实则讲究的功夫。食材的处理、调味的搭配、入口的温度——每一样都在考验厨师的功力。你选择凉拌，说明你不是那种喜欢凑热闹的人，而是安安静静追求本味的那一派。你的性格大概也是这样：清醒、独立、有自己的节奏。很不错！',
    ],
    simmer: [
      '盖盖一焖，香气全锁住！选择焖的人，多半懂得什么叫「闷声发大财」。食材在密闭的空间里互相成就，汁水在锅盖下循环往复，把每一样食材的味道都融合在一起。你选择焖，说明你做事喜欢做到位、做透彻——不流于表面，要的是深入骨髓的好味道。踏实，靠谱！',
      '焖菜的精髓你拿捏得死死的。所有烹饪方式里，焖是最懂得「合作」的一种——它不让任何一种食材单独出头，而是让它们在一起慢慢融合，最终成就一个整体的味道。你选择焖，说明你有一种团队精神，懂得合作的力量。食材在锅里互相成就，你在生活里大概也是这样温暖的人。',
    ],
    soup: [
      '一碗好汤，胜过千言万语。选择煲汤的人，内心一定是温暖而柔软的。汤是所有菜品里最包容的一种——什么食材放进去，它都接纳，都把它们的好味道融进一锅里。你选择汤，说明你有一个愿意照顾别人的心。在这个快节奏的世界里，你愿意花时间煲一锅汤，真的太温柔了。',
      '汤是饮食的最高境界。把食材的精华一点一点熬进水里，每一口都是浓缩的用心。选择煲汤的人，不追求立竿见影的效果，而是在意那种慢慢渗透的滋养。你大概也是这样的人吧——不张扬、不着急，但你给身边的人带来的温暖，就像一碗好汤一样，回味悠长。会吃，更会爱。',
    ],
    cure: [
      '腌制是一门时间的艺术，你选了它，说明你有一种难得的耐心。把食材交给盐和时间，静静地等待它慢慢变化——这个过程不能急，也急不来。选择腌制的人，大多有一种从容不迫的气质，知道美好的东西需要用时间去交换。在这个什么都追求「快来」的时代，你愿意慢下来，这份从容很动人。',
      '腌制是最古老的食物保存方式，也是最有韵味的烹饪技法之一。你选择了腌，说明你欣赏那种被时间打磨过的风味——不是新鲜食材的直接，而是经历过沉淀之后才有的醇厚和层次感。你的品味有深度，你不满足于表面的东西，而是追求那种被岁月浸透的味道。很特别，很会品。',
    ],
    bake: [
      '芝士就是力量！选择焗烤的人，一定是个懂得享受生活的人。看着芝士在高温下慢慢融化、冒泡、变成诱人的金黄色，拉丝的那一刻——没有人能拒绝这种诱惑。你选择焗，说明你追求那种浓郁、饱满、有层次的口感体验，不委屈自己的味蕾。会吃的人，都是这么坦率的！',
      '焗烤是西式烹饪里最有幸福感的一种做法。芝士、奶油、面包糠，在烤箱的温度下融为一体，变成那种让人欲罢不能的金黄色。你选焗，说明你懂得什么叫「人间值得」。你对自己不吝啬，对味道不妥协，每一口都值得被认真对待。这份对美食的尊重和热爱，真的很棒！',
    ],
  },

  // ---- 特殊（针对离谱组合）扩充版 ----
  special: [
    '你的选择让我眼前一亮……不，两亮！这道菜要是真的做出来，可能会开创一个全新的菜系。传统菜谱在你面前不过是参考意见，你走的是一条前无古人的路。大胆、疯狂、充满想象力——这就是你，一个不按套路出牌的厨房探险家。不管结果如何，敢于尝试就已经赢了。respect！',
    '创意满分！虽然这个组合看起来有点……特别，甚至可能会让传统厨师皱眉头，但谁说美食不能有想象力呢？番茄酱和冰淇淋、巧克力和老干妈——所有被后人津津乐道的奇妙搭配，在第一次被尝试的时候都被认为是「疯了」。而你，就是那个敢于说「试试看」的勇士。加油！',
    '你是一个敢于突破常规的厨房勇士！当别人在老老实实照着菜谱做的时候，你已经跳出三界外、不在五行中了。这个组合如果成功了，你就是天才；如果失败了，你至少获得了一段可以笑很久的记忆——不管哪种结果，你都不亏。生活就是这样，不试试怎么知道呢？你做得对！',
    '别人还在纠结「能不能这样做」，你已经在想「做了会怎样」。你选择的这条烹饪路线，地图上没有标注，指南里没有说明，但你就是想去走走看。所有的伟大发明都是从「试试看」开始的——番茄一开始被认为是毒药，咖啡一开始被当成零食嚼。你的尝试，说不定就是下一个美食传奇的开端。',
    '这个组合……说实话我一时间不知道该怎么评价。但你知道吗？很多年前第一个往披萨上放菠萝的人，一定也被周围的人用同样的目光注视过。现在呢？夏威夷披萨已经有了自己的一席之地。你今天的这个选择，可能就是这个时代的「菠萝披萨」！大胆走下去，时间会证明你的品味。',
    '厨房里的科学家就是你了！你根本不在乎什么传统不传统，你在乎的是「如果我把这个和那个放在一起会怎样」。这种实验精神，是推动美食进步的原动力。就算翻车了，那也是通往新大陆的必经之路。',
    '等一下，你确定要把这两样放在一起吗？好吧既然你已经决定了，那我只能说——勇者啊，欢迎来到未知的美食领域。你的菜谱不需要局限于任何框架，因为你就是那个打破框架的人。',
    '美食评论家看到你的选择可能会晕过去，但你说实话吧——你根本不在乎他们怎么想。你做菜是因为好玩，因为好奇，因为「为什么不可以」。这份自由自在的态度，才是真正的料理精神。',
    '把这几样组合在一起的人，一定有一颗不安分的心。常规的菜谱已经满足不了你了，你想要的是突破、是冒险、是做出别人想都不敢想的东西。不管结果如何，这个过程已经值了。',
    '有些搭配是前人验证过的经典，有些搭配是你这种人才会想到的野路子。但所有经典在成为经典之前，都是野路子。你今天做的，也许就是明天的经典——至少，是明天的谈资。',
    '温馨提醒：如果你打算真的按照这个组合下厨，建议先备好外卖APP的快捷键。但如果你真的做出来了并且味道还不错——请立刻申请专利，你可能是下一位料理天王。',
    '这个组合让我想起了第一次吃巧克力蘸酱油的感觉——入口前是怀疑，入口后是惊喜，吃完之后是「我到底经历了什么」的恍惚。你选择的这条路，注定不会平淡。',
  ],
};

// ==================== 真实食物映射 ====================
const REAL_FOOD_MAP = [
  { match: { ingredients: ['tomato', 'egg'], methods: ['stir_fry'] }, name: '番茄炒蛋', info: '国民家常菜，几乎每个中国家庭都会做。据说每个中国留学生出国后学会的第一道菜就是它。' },
  { match: { ingredients: ['tomato', 'egg'], methods: ['soup'] }, name: '番茄蛋花汤', info: '简单又经典的汤品。番茄的酸甜配上蛋花的嫩滑，是无数人童年的味道。' },
  { match: { ingredients: ['potato', 'beef', 'brisket'], methods: ['stew'] }, name: '土豆炖牛肉', info: '匈牙利著名菜肴goulash的变体传入中国后本土化的产物，也是赫鲁晓夫口中"共产主义"的代表菜。' },
  { match: { ingredients: ['pork_belly'], methods: ['braise'] }, name: '红烧肉', info: '苏东坡发明的名菜，东坡肉是其高级变体。色泽红亮，肥而不腻，是中国人心中"家的味道"代表。' },
  { match: { ingredients: ['chicken_wings'], methods: ['roast'] }, name: '烤鸡翅', info: '美式烧烤的经典代表。Buffalo Wings起源于1964年纽约州水牛城的一家小酒吧。' },
  { match: { ingredients: ['chicken_wings'], methods: ['stir_fry'] }, name: '可乐鸡翅', info: '中国特色的创意菜，用可乐代替糖来上色和提味。据说是山东一位厨师偶然发明的。' },
  { match: { ingredients: ['eggplant'], methods: ['stir_fry'] }, name: '鱼香茄子', info: '川菜名菜，虽然叫"鱼香"但实际没有鱼。鱼香味型是川菜特有的复合味型——泡椒、姜蒜、糖醋调出来的神奇味道。' },
  { match: { ingredients: ['tofu', 'fish'], methods: ['soup'] }, name: '鱼头豆腐汤', info: '粤式经典汤品。豆腐吸收了鱼头的鲜味，汤色奶白，被誉为"穷人的鱼翅汤"。' },
  { match: { ingredients: ['potato', 'green_pepper'], methods: ['stir_fry'] }, name: '醋溜土豆丝', info: '鲁菜经典。考验刀工的标杆菜——切得细而均匀才是高手。' },
  { match: { ingredients: ['beef', 'green_pepper'], methods: ['stir_fry'] }, name: '青椒炒牛肉', info: '广式家常小炒的代表。关键在于牛肉要逆纹切、大火快炒才能嫩滑。' },
  { match: { ingredients: ['cucumber'], methods: ['cold_mix'] }, name: '拍黄瓜', info: '中国最普及的凉菜之一。用刀拍而不是切是精髓——不规则的断面更容易入味。' },
  { match: { ingredients: ['crab'], methods: ['steam'] }, name: '清蒸大闸蟹', info: '江南秋季的时令至味。阳澄湖大闸蟹最为出名，俗话说"秋风起，蟹脚痒"。吃蟹还有专门的"蟹八件"工具。' },
  { match: { ingredients: ['salmon'], methods: ['pan_fry'] }, name: '香煎三文鱼', info: '西餐中的经典做法。三文鱼富含Omega-3脂肪酸，被誉为"水中珍品"。' },
  { match: { ingredients: ['ribs', 'corn', 'carrot'], methods: ['soup'] }, name: '玉米排骨汤', info: '广式老火靓汤的代表之一。清甜鲜美，是广东人"宁可食无菜，不可食无汤"精神的体现。' },
  { match: { ingredients: ['shrimp'], methods: ['stir_fry'] }, name: '油焖大虾', info: '鲁菜名菜。关键在于油温控制和焖的时间——虾肉要外酥里嫩，壳脆肉弹。' },
  { match: { ingredients: ['lamb', 'carrot'], methods: ['stew'] }, name: '胡萝卜炖羊肉', info: '西北地区的传统菜。羊肉温补，胡萝卜清甜，是冬天御寒的绝佳选择。' },
  { match: { ingredients: ['sweet_potato'], methods: ['roast'] }, name: '烤红薯', info: '街头冬日最温暖的记忆。红薯中的焦糖化反应产生了独特的甜香，远远就能闻到。' },
  { match: { ingredients: ['pumpkin', 'rice'], methods: ['stew'] }, name: '南瓜粥', info: '韩式南瓜粥（단호박죽）是韩国养生饮食的代表，清淡甜糯，老少皆宜。' },
  { match: { ingredients: ['pork_belly', 'egg'], methods: ['braise'] }, name: '红烧肉卤蛋', info: '红烧肉的升级版。鸡蛋在红烧肉汁里慢炖，蛋白吸收了满满的肉香，比肉还受欢迎。' },
  { match: { ingredients: ['noodle', 'beef'], methods: ['soup'] }, name: '兰州牛肉面', info: '中国最著名的面条之一，有一清二白三红四绿五黄的讲究（汤清、萝卜白、辣椒红、蒜苗绿、面条黄）。' },
  // ---- 第三版新增真实食物映射 ----
  { match: { ingredients: ['tofu', 'pork_belly'], methods: ['stir_fry'] }, name: '麻婆豆腐', info: '川菜代表菜，陈麻婆创制于1862年成都万福桥。豆腐嫩滑、麻辣鲜香，著名文人郭沫若曾盛赞。' },
  { match: { ingredients: ['fish', 'cabbage', 'bean_sprout'], methods: ['boil'] }, name: '水煮鱼', info: '源自重庆渝北地区的江湖菜。看似用水煮，实则是滚烫的红油将鱼片烫熟，上桌时热油还在滋滋作响。' },
  { match: { ingredients: ['pork_lean'], methods: ['deep_fry'] }, name: '糖醋里脊', info: '鲁菜经典。糖醋味型在中国菜中独占一席，里脊肉外酥里嫩，酸甜开胃，是宴席上最受小朋友欢迎的菜。' },
  { match: { ingredients: ['chicken_breast', 'green_pepper'], methods: ['stir_fry'] }, name: '宫保鸡丁', info: '源自清朝官员丁宝桢的家厨。贵州有"宫保鸡丁"与四川"宫保鸡丁"之争——贵州版用糍粑辣椒，四川版用干辣椒花椒。' },
  { match: { ingredients: ['pork_belly', 'green_pepper'], methods: ['stir_fry'] }, name: '回锅肉', info: '四川人心中"川菜之魂"。传说回锅肉起源于清朝，煮过的肉回锅再炒，"回锅"一词由此而来。与蒜苗同炒最为正宗。' },
  { match: { ingredients: ['fish', 'cabbage'], methods: ['stew'] }, name: '酸菜鱼', info: '重庆江湖菜代表，源自重庆江津。用泡酸菜的乳酸发酵味去腥提鲜，鱼肉嫩滑、酸爽开胃，一碗酸菜鱼汤能下三碗饭。' },
  { match: { ingredients: ['shrimp'], methods: ['boil'] }, name: '白灼虾', info: '粤菜经典。"白灼"是粤菜特有的烹饪技法——用沸水烫熟食材，不加任何调味，吃的就是食材本身的鲜甜。' },
  { match: { ingredients: ['chicken_thigh'], methods: ['boil'] }, name: '口水鸡', info: '川菜冷菜名品。名字来源有两种说法：一是郭沫若诗中"口水直流"的描写，二是花椒的麻会刺激唾液分泌。' },
  { match: { ingredients: ['eggplant', 'green_pepper', 'potato'], methods: ['stir_fry'] }, name: '地三鲜', info: '东北传统名菜。"三鲜"指土豆、茄子、青椒三种时令蔬菜，先过油再炒是其灵魂工序。虽是素菜却比肉还香。' },
  { match: { ingredients: ['cabbage', 'chili'], methods: ['stir_fry'] }, name: '手撕包菜', info: '湘菜经典。强调手撕而非刀切——不规则的断面更容易入味，且能避免菜刀带来的金属味影响口感。' },
];

// ==================== 工具函数 ====================

// 根据食材ID获取食材对象
function getIngredient(id) {
  return INGREDIENTS.find(i => i.id === id);
}

// 根据烹饪方式ID获取方式对象
function getMethod(id) {
  return COOKING_METHODS.find(m => m.id === id);
}

// 判断两个数组是否包含相同元素（无视顺序）
function arraysMatchIgnoringOrder(a, b) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, idx) => val === sortedB[idx]);
}

// 判断子集匹配（基材和方式均作为子集匹配）
function isSubsetMatch(selected, combo) {
  // 所有选中的食材都在组合里存在
  return selected.every(s => combo.includes(s));
}

// 生成结果
function generateResult(selectedIngredients, selectedMethods) {
  // 1. 找特殊组合（完全匹配）
  let specialDish = null;
  for (const combo of SPECIAL_COMBOS) {
    // 尝试全匹配
    if (arraysMatchIgnoringOrder(combo.ingredients, selectedIngredients) &&
        arraysMatchIgnoringOrder(combo.methods, selectedMethods)) {
      specialDish = combo;
      break;
    }
  }

  // 2. 如果没找到全匹配，尝试食材+方式的部分匹配
  if (!specialDish) {
    for (const combo of SPECIAL_COMBOS) {
      if (arraysMatchIgnoringOrder(combo.ingredients, selectedIngredients) &&
          isSubsetMatch(selectedMethods, combo.methods)) {
        specialDish = combo;
        break;
      }
    }
  }

  // 3. 如果还没找到，只匹配食材
  if (!specialDish) {
    for (const combo of SPECIAL_COMBOS) {
      if (arraysMatchIgnoringOrder(combo.ingredients, selectedIngredients)) {
        specialDish = { ...combo };
        break;
      }
    }
  }

  // 4. 生成菜名
  let dishName = '';
  let dishDesc = '';

  if (specialDish) {
    dishName = specialDish.name;
    dishDesc = specialDish.desc;
  } else {
    // 兜底：自动拼接
    const ingNames = selectedIngredients.map(id => getIngredient(id).name);
    const methodNames = selectedMethods.map(id => getMethod(id).name);
    // 取第一种烹饪方式 + 所有食材
    const mainMethod = methodNames[0];
    const joinedIngs = ingNames.join('');
    dishName = `${mainMethod}${joinedIngs}`;
    dishDesc = '你创造了一道独一无二的新菜！这份创意值得被载入烹饪史册。';
  }

  // 5. 生成评价
  const count = selectedIngredients.length;
  const countReviews = REVIEWS_LONG.byCount[count] || REVIEWS_LONG.byCount[5];
  const countReview = countReviews[Math.floor(Math.random() * countReviews.length)];

  const methodReviews = [];
  for (const mId of selectedMethods) {
    const reviews = REVIEWS_LONG.byMethod[mId];
    if (reviews) {
      methodReviews.push(reviews[Math.floor(Math.random() * reviews.length)]);
    }
  }

  // 判断是否离谱组合（基于 INGREDIENT_FLAVORS 规则引擎）
  let isCrazy = false;

  // 规则1: 甜品食材 + 咸味烹饪（排除已知正常组合）
  hasSweet = false;
  for (var i = 0; i < selectedIngredients.length; i++) {
    if (INGREDIENT_FLAVORS.sweet.indexOf(selectedIngredients[i]) !== -1) {
      hasSweet = true;
      break;
    }
  }
  if (hasSweet && hasSweet) {
    var savoryM = ['stir_fry', 'braise', 'stew', 'simmer', 'cure'];
    var hasSavory = false;
    for (var i = 0; i < selectedMethods.length; i++) {
      if (savoryM.indexOf(selectedMethods[i]) !== -1) { hasSavory = true; break; }
    }
    if (hasSavory) {
      // 排除已知正常的甜+咸搭配
      var normalSweet = [
        ['sweet_potato', 'roast'],
        ['pumpkin', 'rice', 'stew'],
        ['corn', 'ribs', 'soup'],
      ];
      var isNormal = false;
      for (var ni = 0; ni < normalSweet.length; ni++) {
        var matchAll = true;
        var combo = normalSweet[ni];
        for (var ci = 0; ci < combo.length; ci++) {
          if (selectedIngredients.indexOf(combo[ci]) === -1 && selectedMethods.indexOf(combo[ci]) === -1) {
            matchAll = false;
            break;
          }
        }
        if (matchAll) { isNormal = true; break; }
      }
      if (!isNormal) isCrazy = true;
    }
  }

  // 规则2: 海鲜 + 不适配的烹饪方式（除非有特殊组合）
  var hasSeafood = false;
  for (var i = 0; i < selectedIngredients.length; i++) {
    if (['shrimp','crab','clam','scallop','lobster','squid','ribbonfish','salmon','fish','grass_carp'].indexOf(selectedIngredients[i]) !== -1) {
      hasSeafood = true; break;
    }
  }
  var badForSeafood = ['cure'];
  if (hasSeafood) {
    for (var i = 0; i < selectedMethods.length; i++) {
      if (badForSeafood.indexOf(selectedMethods[i]) !== -1) {
        if (!specialDish) isCrazy = true;
        break;
      }
    }
  }

  // 规则3: 芝士 + 非焗烤中式烹饪
  if (selectedIngredients.indexOf('cheese') !== -1) {
    var hasBakeOrRoast = false;
    for (var i = 0; i < selectedMethods.length; i++) {
      if (selectedMethods[i] === 'bake' || selectedMethods[i] === 'roast') {
        hasBakeOrRoast = true; break;
      }
    }
    if (!hasBakeOrRoast) isCrazy = true;
  }

  // 规则4: 纯调料 + 非凉拌
  var seasoningIds = ['garlic', 'ginger', 'scallion', 'chili', 'pepper'];
  var onlySeasonings = true;
  for (var i = 0; i < selectedIngredients.length; i++) {
    if (seasoningIds.indexOf(selectedIngredients[i]) === -1) { onlySeasonings = false; break; }
  }
  if (onlySeasonings && selectedMethods.indexOf('cold_mix') === -1) isCrazy = true;

  // 规则5: 多主食混搭
  var stapleIds = ['rice', 'noodle', 'rice_cake', 'vermicelli'];
  var stapleCount = 0;
  for (var i = 0; i < selectedIngredients.length; i++) {
    if (stapleIds.indexOf(selectedIngredients[i]) !== -1) stapleCount++;
  }
  if (stapleCount >= 2) isCrazy = true;

  let review;
  if (isCrazy) {
    review = REVIEWS_LONG.special[Math.floor(Math.random() * REVIEWS_LONG.special.length)];
  } else {
    // 组合评价：食材评价 + 随机一条烹饪评价
    const extraMethodReview = methodReviews.length > 0
      ? methodReviews[Math.floor(Math.random() * methodReviews.length)]
      : '';
    review = countReview + (extraMethodReview ? ' ' + extraMethodReview : '');
  }

  // 6. 找真实食物映射
  let realFood = null;
  for (const rf of REAL_FOOD_MAP) {
    if (arraysMatchIgnoringOrder(rf.match.ingredients, selectedIngredients) &&
        isSubsetMatch(selectedMethods, rf.match.methods)) {
      realFood = rf;
      break;
    }
  }

  // 食材/方法数据（供页面展示）
  const ingredientData = selectedIngredients.map(id => getIngredient(id));
  const methodData = selectedMethods.map(id => getMethod(id));

  return {
    dishName,
    dishDesc,
    review,
    realFood,
    ingredientData,
    methodData,
  };
}

// 从URL参数读取选择
function getSelectionFromURL() {
  const params = new URLSearchParams(window.location.search);
  const ingStr = params.get('ings') || '';
  const methodStr = params.get('methods') || '';
  const ingredients = ingStr ? ingStr.split(',') : [];
  const methods = methodStr ? methodStr.split(',') : [];
  return { ingredients, methods };
}

// 生成跳转URL
function buildNextURL(page, ingredients, methods) {
  const params = new URLSearchParams();
  if (ingredients.length) params.set('ings', ingredients.join(','));
  if (methods.length) params.set('methods', methods.join(','));
  return `${page}?${params.toString()}`;
}

// ==================== 随机生成（一键随机） ====================
function generateRandomSelection() {
  // 随机选 1~5 种食材
  const count = Math.floor(Math.random() * 5) + 1;
  const shuffledIngs = [...INGREDIENTS].sort(() => Math.random() - 0.5);
  const ingredients = shuffledIngs.slice(0, count).map(i => i.id);

  // 随机选 1~3 种烹饪方式
  const methodCount = Math.floor(Math.random() * 3) + 1;
  const shuffledMethods = [...COOKING_METHODS].sort(() => Math.random() - 0.5);
  const methods = shuffledMethods.slice(0, methodCount).map(m => m.id);

  return { ingredients, methods };
}

// 构建随机结果页 URL
function getRandomResultURL() {
  const { ingredients, methods } = generateRandomSelection();
  return buildNextURL('结果页.html', ingredients, methods);
}

// ==================== 推荐菜系统 ====================

// 获取随机推荐菜（在食材页面侧边展示）
function getRandomRecommendedDishes() {
  // 从 SPECIAL_COMBOS 里随机挑 1~3 道
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = [...SPECIAL_COMBOS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(combo => {
    const ingNames = combo.ingredients.map(id => getIngredient(id)?.name || id).join('、');
    const methodNames = combo.methods.map(id => getMethod(id)?.name || id).join('、');
    return {
      name: combo.name,
      desc: combo.desc,
      ings: combo.ingredients,
      methods: combo.methods,
      ingredientsText: ingNames,
      methodsText: methodNames + ' | ' + combo.desc,
    };
  });
}

// 根据选中的食材，找出所有能导向的现成菜品
function getDishesForIngredient(selectedIngIds) {
  if (selectedIngIds.length === 0) return [];

  const results = [];

  for (const combo of SPECIAL_COMBOS) {
    // 检查选中食材是否是组合的子集
    const isCovered = selectedIngIds.every(id => combo.ingredients.includes(id));
    if (isCovered) {
      // 计算进度百分比
      const totalIngs = combo.ingredients.length;
      const matchedCount = combo.ingredients.filter(id => selectedIngIds.includes(id)).length;
      const progress = Math.round((matchedCount / totalIngs) * 100);

      // 找出还缺的食材
      const missingIds = combo.ingredients.filter(id => !selectedIngIds.includes(id));
      const missingNames = missingIds.map(id => getIngredient(id)?.name || id);
      const methodNames = combo.methods.map(id => getMethod(id)?.name || id).join('、');

      results.push({
        name: combo.name,
        desc: combo.desc,
        matchType: missingIds.length === 0 ? 'exact' : 'partial',
        progress: progress,
        missing: missingNames,
        ings: combo.ingredients,
        methods: combo.methods,
        method_detail: combo.method_detail || '',
        taste: combo.taste || (missingIds.length === 0 ? combo.desc : ''),
      });
    }
  }

  // 按进度从高到低排序
  results.sort((a, b) => b.progress - a.progress);

  return results;
}

// ==================== 数据导出接口（方便管理） ====================
// 数据管理说明：
// 1. 直接在 data.js 中编辑 INGREDIENTS / SPECIAL_COMBOS / REVIEWS_LONG 等
// 2. 运行后可在浏览器控制台调用 getAllData() 查看完整数据结构
// 3. data.json 为自动生成的摘要，供快速查看数据规模
// 4. 新增食材/菜品/评价时先确保 ID 唯一，再添加到对应数组
function getAllData() {
  return { ingredients: INGREDIENTS, methods: COOKING_METHODS, combos: SPECIAL_COMBOS, reviews: REVIEWS_LONG, realFoods: REAL_FOOD_MAP };
}
