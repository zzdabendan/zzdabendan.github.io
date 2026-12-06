// 预知层数据：三列（一年 / 三年 / 十年）
// 一年阶段不分情景，直接把「上」当作最终目标，只有单列
// 三年 / 十年保留三行（上 / 中 / 下）：上 = 最好情况；中 = 按当前节奏最可能发生；下 = 最坏情况
// 每个情景区用「关键字：数值」的条目描述，同一指标横向可对比
// 带 num 的条目会额外渲染横条，条长按该指标三档中的最大值归一化
// about 页右栏与 plan 页预知层共用这份数据，填一次两边同步

export type ForesightItem = {
	key: string;
	value: string;
	num?: number;
};

export type ForesightColumn = {
	horizon: string;
	year: number;
	/** 只展示单列时给出列名，如一年阶段直接写「最终目标」，不再分上/中/下 */
	single?: string;
	up: ForesightItem[];
	mid: ForesightItem[];
	down: ForesightItem[];
};

export type ForesightRow = {
	key: 'up' | 'mid' | 'down';
	label: string;
	hint: string;
};

export const foresightColumns: ForesightColumn[] = [
	{
		horizon: '一年',
		year: 2027,
		single: '最终目标', // 一年阶段不再分上/中/下，直接把「上」当作最终目标
		up: [
			{ key: '存款', value: '10000 元', num: 10000 },
			{ key: '体重', value: '60 kg', num: 60 },
			{ key: '兼职', value: '800 元/月', num: 800 },
			{ key: '职业', value: '运维，换到更合适的岗位，收入提高' },
			{ key: '日常', value: '锻炼、写作稳定' },
		],
		mid: [],
		down: [],
	},
	{ horizon: '三年', year: 2029, up: [], mid: [], down: [] },
	{ horizon: '十年', year: 2036, up: [], mid: [], down: [] },
];

export const foresightRows: ForesightRow[] = [
	{ key: 'up', label: '上', hint: '最好的情况是什么？' },
	{ key: 'mid', label: '中', hint: '按当前节奏最可能发生什么？' },
	{ key: 'down', label: '下', hint: '最坏的情况是什么，怎么提前防？' },
];

// 一个指标在一组情景里的三个值（缺失的情景 item 为 undefined）
export type ForesightMetric = {
	key: string;
	rows: { row: ForesightRow; item?: ForesightItem }[];
};

// 把某阶段的上/中/下条目按指标聚合，行顺序固定为上、中、下
export function groupByMetric(col: ForesightColumn): ForesightMetric[] {
	const order: string[] = [];
	const buckets = new Map<string, Map<ForesightRow['key'], ForesightItem>>();
	for (const row of foresightRows) {
		for (const item of col[row.key]) {
			if (!buckets.has(item.key)) {
				buckets.set(item.key, new Map());
				order.push(item.key);
			}
			buckets.get(item.key)!.set(row.key, item);
		}
	}
	return order.map((key) => ({
		key,
		rows: foresightRows.map((row) => ({ row, item: buckets.get(key)!.get(row.key) })),
	}));
}
