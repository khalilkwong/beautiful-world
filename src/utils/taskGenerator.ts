import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { DailyTask, TaskCategory } from '@/types/task';

/** 任务池 - 按分类存储可用任务 */
const TASK_POOL: Omit<DailyTask, 'id' | 'date'>[] = [
  // 动物
  { taskName: '白色的猫', description: '寻找一只白色的猫，拍下它可爱的模样', category: 'animal', difficulty: 'medium', inspiration: '猫是最治愈的生物' },
  { taskName: '树上的鸟', description: '抬头看看树梢，有没有小鸟在唱歌？', category: 'animal', difficulty: 'hard', inspiration: '耐心等候，美好会出现' },
  { taskName: '路边的蚂蚁', description: '蹲下来观察蚂蚁，拍下它们忙碌的样子', category: 'animal', difficulty: 'easy', inspiration: '小小生命也有大世界' },
  { taskName: '池塘里的鱼', description: '找一池锦鲤，拍下它们游动的姿态', category: 'animal', difficulty: 'easy', inspiration: '鱼儿自由自在的样子真美' },
  { taskName: '花丛中的蝴蝶', description: '在花园里寻找蝴蝶的踪影', category: 'animal', difficulty: 'hard', inspiration: '蝴蝶是飞舞的花朵' },
  { taskName: '公园里的狗', description: '拍下公园里快乐奔跑的小狗', category: 'animal', difficulty: 'medium', inspiration: '狗狗的笑容最治愈' },

  // 自然
  { taskName: '今天的云', description: '抬头看天空，拍下你觉得最有意思的云朵', category: 'nature', difficulty: 'easy', inspiration: '每朵云都是天空的画作' },
  { taskName: '路边的小花', description: '低头看看路边，拍下不起眼但美丽的小花', category: 'nature', difficulty: 'easy', inspiration: '小小的花也有大大的美' },
  { taskName: '大树的纹理', description: '近距离拍摄树干，感受岁月的纹理', category: 'nature', difficulty: 'easy', inspiration: '每一圈年轮都是一个故事' },
  { taskName: '落叶的特写', description: '捡起一片落叶，拍下它独特的形状和颜色', category: 'nature', difficulty: 'easy', inspiration: '落叶是秋天的信' },
  { taskName: '雨后的彩虹', description: '如果下雨了，等待并寻找彩虹', category: 'nature', difficulty: 'hard', inspiration: '风雨之后总有彩虹' },
  { taskName: '清晨的露珠', description: '早起拍下草叶上的露珠', category: 'nature', difficulty: 'medium', inspiration: '露珠里有整个世界的倒影' },

  // 物品
  { taskName: '一杯咖啡', description: '拍下一杯拉花咖啡，感受生活的美好', category: 'object', difficulty: 'easy', inspiration: '生活需要仪式感' },
  { taskName: '旧书的味道', description: '拍下你最爱的那本书', category: 'object', difficulty: 'easy', inspiration: '书是最好的朋友' },
  { taskName: '窗台上的植物', description: '拍下窗台上生机勃勃的绿植', category: 'object', difficulty: 'easy', inspiration: '绿色让家更有生气' },
  { taskName: '你的钥匙串', description: '拍下你的钥匙串，每件物品都有故事', category: 'object', difficulty: 'easy', inspiration: '日常物品也值得记录' },
  { taskName: '今天的早餐', description: '精心摆盘，拍下今天的早餐', category: 'object', difficulty: 'easy', inspiration: '美好的一天从早餐开始' },
  { taskName: '你的鞋子', description: '拍下陪你走过很多路的鞋子', category: 'object', difficulty: 'easy', inspiration: '鞋子记录了你走过的路' },

  // 场景
  { taskName: '夕阳的街道', description: '在黄昏时分拍一条被夕阳染金的街道', category: 'scene', difficulty: 'medium', inspiration: '黄昏是一天最温柔的时刻' },
  { taskName: '地铁站的人', description: '拍下地铁站里行色匆匆的人们', category: 'scene', difficulty: 'medium', inspiration: '每个人都有属于自己的故事' },
  { taskName: '夜晚的霓虹', description: '夜晚出去走走，拍下霓虹灯下的城市', category: 'scene', difficulty: 'medium', inspiration: '夜色让城市换了模样' },
  { taskName: '阳光洒进窗户', description: '拍下阳光透过窗户洒进房间的画面', category: 'scene', difficulty: 'easy', inspiration: '光是最好的装饰' },
  { taskName: '雨天的窗', description: '下雨天，拍下窗外的雨景', category: 'scene', difficulty: 'easy', inspiration: '雨天也有雨天的浪漫' },
  { taskName: '安静的角落', description: '在你家或附近找一个安静的角落拍下来', category: 'scene', difficulty: 'easy', inspiration: '安静是一种力量' },

  // 颜色主题
  { taskName: '寻找红色', description: '今天出门寻找红色的事物，拍下最吸引你的那个', category: 'color', difficulty: 'easy', inspiration: '红色是热情和活力' },
  { taskName: '寻找蓝色', description: '寻找蓝色的事物，天空、大海或是小物件', category: 'color', difficulty: 'easy', inspiration: '蓝色是宁静和深远' },
  { taskName: '寻找黄色', description: '寻找黄色的美好，阳光、花朵还是什么？', category: 'color', difficulty: 'easy', inspiration: '黄色是快乐和温暖' },
  { taskName: '寻找绿色', description: '寻找生机勃勃的绿色生命', category: 'color', difficulty: 'easy', inspiration: '绿色是希望和成长' },
  { taskName: '寻找粉色', description: '寻找温柔的粉色，让世界变得柔软', category: 'color', difficulty: 'easy', inspiration: '粉色是温柔和甜蜜' },

  // 纹理
  { taskName: '墙壁的斑驳', description: '找一面有故事的老墙，拍下它的纹理', category: 'texture', difficulty: 'medium', inspiration: '斑驳是时间的印记' },
  { taskName: '水面的涟漪', description: '在有水的地方制造涟漪，拍下它的纹路', category: 'texture', difficulty: 'easy', inspiration: '一个小小的动作就能创造美' },
  { taskName: '沙子的纹路', description: '在沙地上画出图案，拍下你的创作', category: 'texture', difficulty: 'easy', inspiration: '沙子是最好的画布' },
  { taskName: '织物的纹理', description: '近距离拍摄布料的纹理，感受材质的美', category: 'texture', difficulty: 'easy', inspiration: '近看更精彩' },

  // 光影
  { taskName: '影子的游戏', description: '利用阳光和自己的影子，创造有趣的画面', category: 'light', difficulty: 'medium', inspiration: '影子是光的另一种存在' },
  { taskName: '树叶间的光', description: '拍下阳光穿过树叶的斑驳光影', category: 'light', difficulty: 'medium', inspiration: '丁达尔效应最美' },
  { taskName: '玻璃的反光', description: '利用玻璃的反光创造有趣的构图', category: 'light', difficulty: 'medium', inspiration: '反射是另一种观看方式' },
  { taskName: '烛光晚餐', description: '在烛光下拍一张温暖的照片', category: 'light', difficulty: 'easy', inspiration: '烛光让一切变得温柔' },

  // 情绪
  { taskName: '让你微笑的事', description: '拍下今天让你微笑的一件事或一个场景', category: 'emotion', difficulty: 'easy', inspiration: '快乐值得被记录' },
  { taskName: '让你感动的瞬间', description: '拍下今天让你心头一暖的画面', category: 'emotion', difficulty: 'easy', inspiration: '感动让生活更美好' },
  { taskName: '让你平静的事物', description: '拍下让你内心平静的东西', category: 'emotion', difficulty: 'easy', inspiration: '平静是一种力量' },
  { taskName: '让你惊喜的发现', description: '拍下今天让你"哇"了一下的事物', category: 'emotion', difficulty: 'easy', inspiration: '好奇心让世界更大' },
];

/** 基于日期生成确定性任务（同一天总是返回相同的任务） */
export function generateDailyTask(date: Date = new Date()): DailyTask {
  const dateStr = format(date, 'yyyy-MM-dd');
  // 使用日期字符串创建简单的 hash
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % TASK_POOL.length;
  const task = TASK_POOL[index];

  return {
    ...task,
    id: uuidv4(),
    date: dateStr,
  };
}

/** 获取随机任务（用于练习或额外任务） */
export function getRandomTask(category?: TaskCategory): DailyTask {
  const pool = category
    ? TASK_POOL.filter(t => t.category === category)
    : TASK_POOL;
  const task = pool[Math.floor(Math.random() * pool.length)];

  return {
    ...task,
    id: uuidv4(),
    date: format(new Date(), 'yyyy-MM-dd'),
  };
}

/** 获取所有可用分类 */
export function getAvailableCategories(): TaskCategory[] {
  return [...new Set(TASK_POOL.map(t => t.category))];
}

/** 按分类获取任务 */
export function getTasksByCategory(category: TaskCategory): Omit<DailyTask, 'id' | 'date'>[] {
  return TASK_POOL.filter(t => t.category === category);
}
