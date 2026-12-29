// 预知层数据：三个阶段（一年 / 三年 / 十年），每个指标在每个阶段只有一个目标值
// 一年 = 眼下这一年的目标；三年 / 十年 = 往后阶段的目标
// about 页右栏与 plan 页预知层共用这份数据，填一次两边同步

export type ForesightItem = {
	key: string;
	// 单个目标值用字符串；「一天」这类需要逐条列出的用字符串数组，渲染时每项占一行
	value: string | string[];
};

// 项目元信息：问句标题、难度（低/中/高）与消耗资源简述，不随阶段变化，渲染在项目标题处及下方
export type ForesightProjectMeta = {
	title: string;
	difficulty: '低' | '中' | '高';
	resource: string;
};

export const foresightProjectMeta: Record<string, ForesightProjectMeta> = {
	谋划: { title: '我应该怎么谋划好谋划？', difficulty: '低', resource: '每天 10 分钟 · 0 元' },
	体重: { title: '我应该怎么控制好体重？', difficulty: '中', resource: '每天 1 小时 · 0 元' },
	日常: { title: '我应该怎么运行好日常？', difficulty: '低', resource: '每天 1 小时 · 0 元' },
	职业: { title: '我应该怎么发展好职业？', difficulty: '高', resource: '每天 2 小时 · 0 元' },
	兼职: { title: '我应该怎么坚持兼职增收？', difficulty: '中', resource: '每周 10 小时 · 月入 800 元' },
	存款: { title: '我应该怎么按计划存钱？', difficulty: '中', resource: '每月 800 元 · 3 年 3 万 · 10 年 10 万' },
	买车: { title: '我应该怎么攒钱买车？', difficulty: '高', resource: '累计 1 万元 · 约 1 年' },
};

export type ForesightColumn = {
	horizon: string;
	year: number;
	items: ForesightItem[];
};

export const foresightColumns: ForesightColumn[] = [
	// 「一天」排在最前，渲染时按倒序落在「一年」下面，形成 十年 → 三年 → 一年 → 一天
	{
		horizon: '一天',
		year: 2026,
		items: [
			{
				key: '谋划',
				value: [
					'花 10 分钟回顾：今天的谋划落地了几条？',
					'没落地的原因是什么？是时间不够、优先级不对、还是目标本身不合理？',
				],
			},
			{
				key: '日常',
				value: [
					'固定早上 7 点起床',
					'用力气控制肢体重心，维稳呼吸，行动与思想专注结合',
					'准备好一天三餐和饮用水',
					'准备好身上需要穿戴的物品衣物',
					'准备好清洁物品，个人清洁完毕',
					'准备好出行物品',
					'晚上 21 点准备床铺',
					'23 点睡觉',
				],
			},
		],
	},
	{
		horizon: '一年',
		year: 2027,
		items: [
			{ key: '谋划', value: '每周小复盘、每月中复盘、每季度大复盘；谋划项目每季度增减一次' },
			{ key: '存款', value: '10000 元' },
			{ key: '体重', value: '60 kg；燃脂增肌，降低内脏脂肪' },
			{ key: '兼职', value: '800 元/月' },
			{ key: '职业', value: '保持当前职位，同时维持兼职' },
			{ key: '日常', value: '稳住睡眠，多喝水吃青菜' },
			{ key: '买车', value: ['二手车 10000 元；每天兼职 40 元积累', '当前金额 410 元 / 剩余 19590 元 / 目标 20000 元', '当前单量 82 单 / 剩余 3918 单 / 目标 4000 单'] },
		],
	},
	{
		horizon: '三年',
		year: 2029,
		items: [
			{ key: '谋划', value: '谋划体系成熟：项目增减有依据、执行有数据、复盘有结论，不再凭感觉调' },
			{ key: '存款', value: '30000 元' },
			{ key: '体重', value: '60 kg，肌肉增长一些' },
			{ key: '兼职', value: '1400 元/月' },
			{ key: '职业', value: '运维，换到更合适的岗位，收入提高' },
			{ key: '日常', value: '锻炼、写作稳定' },
		],
	},
	{
		horizon: '十年',
		year: 2036,
		items: [
			{ key: '谋划', value: '谋划成为生活本能：不需要刻意谋划，日常决策已按体系自动运行' },
			{ key: '日常', value: '平安健康' },
			{ key: '存款', value: '100000 元' },
			{ key: '兼职', value: '2000 元/月' },
			{ key: '职业', value: '获得更多高级证书' },
		],
	},
	{ horizon: '十五年', year: 2041, items: [] },
	{ horizon: '二十年', year: 2046, items: [] },
	{ horizon: '二十五年', year: 2051, items: [] },
];
