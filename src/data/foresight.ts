// 预知层数据：三列（一年 / 三年 / 十年）× 三行（上 / 中 / 下）
// 上 = 最好情况；中 = 按当前节奏最可能发生；下 = 最坏情况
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
		up: [
			{ key: '存款', value: '10000 元', num: 10000 },
			{ key: '体重', value: '60 kg', num: 60 },
			{ key: '兼职', value: '800 元/月', num: 800 },
			{ key: '工作职位行业', value: '运维，换到更合适的岗位，收入提高' },
			{ key: '日常', value: '锻炼、写作稳定' },
		],
		mid: [
			{ key: '存款', value: '8000 元', num: 8000 },
			{ key: '体重', value: '65 kg', num: 65 },
			{ key: '兼职', value: '600 元/月', num: 600 },
			{ key: '工作职位行业', value: '运维，现岗 + 兼职照常' },
			{ key: '日常', value: '每月收支转正' },
		],
		down: [
			{ key: '存款', value: '6000 元', num: 6000 },
			{ key: '体重', value: '68 kg', num: 68 },
			{ key: '兼职', value: '400 元/月', num: 400 },
			{ key: '工作职位行业', value: '待定，凭运维经验 + 网络管理员证找下一份' },
			{ key: '日常', value: '先保睡眠' },
		],
	},
	{ horizon: '三年', year: 2029, up: [], mid: [], down: [] },
	{ horizon: '十年', year: 2036, up: [], mid: [], down: [] },
];

export const foresightRows: ForesightRow[] = [
	{ key: 'up', label: '上', hint: '最好的情况是什么？' },
	{ key: 'mid', label: '中', hint: '按当前节奏最可能发生什么？' },
	{ key: 'down', label: '下', hint: '最坏的情况是什么，怎么提前防？' },
];

// 同一指标在一年三档中的最大值，用于横条宽度归一化
export const foresightIndexMax: Record<string, number> = (() => {
	const max: Record<string, number> = {};
	for (const col of foresightColumns) {
		for (const row of foresightRows) {
			for (const item of col[row.key]) {
				if (typeof item.num === 'number') {
					max[item.key] = Math.max(max[item.key] ?? 0, item.num);
				}
			}
		}
	}
	return max;
})();

// 计算某条横条的宽度百分比（相对同指标最大值）
export function barPercent(item: ForesightItem): number {
	if (typeof item.num !== 'number') return 0;
	const max = foresightIndexMax[item.key] || item.num;
	return Math.round((item.num / max) * 100);
}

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
