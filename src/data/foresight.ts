// 预知层数据：三列（一年 / 三年 / 十年）× 三行（上 / 中 / 下）
// 上 = 最好情况；中 = 按当前节奏最可能发生；下 = 最坏情况
// 每个情景区用「关键字：数值」的条目描述，同一指标横向可对比
// about 页右栏与 plan 页预知层共用这份数据，填一次两边同步

export type ForesightItem = {
	key: string;
	value: string;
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
			{ key: '存款', value: '超过 1 万元' },
			{ key: '体重', value: '60 kg' },
			{ key: '工作职位行业', value: '运维，换到更合适的岗位，收入提高' },
			{ key: '习惯', value: '锻炼、写作稳定' },
		],
		mid: [
			{ key: '存款', value: '1 万元（年底）' },
			{ key: '体重', value: '60 kg' },
			{ key: '工作职位行业', value: '运维，现岗 + 兼职照常' },
			{ key: '收支', value: '每月转正' },
		],
		down: [
			{ key: '存款', value: '3 个月固定支出的储备' },
			{ key: '体重', value: '58 kg' },
			{ key: '工作职位行业', value: '待定，凭运维经验 + 网络管理员证找下一份' },
			{ key: '作息', value: '先保睡眠' },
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
