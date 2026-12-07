// 预知层数据：三个阶段（一年 / 三年 / 十年），每个指标在每个阶段只有一个目标值
// 一年 = 眼下这一年的目标；三年 / 十年 = 往后阶段的目标
// about 页右栏与 plan 页预知层共用这份数据，填一次两边同步

export type ForesightItem = {
	key: string;
	value: string;
};

export type ForesightColumn = {
	horizon: string;
	year: number;
	items: ForesightItem[];
};

export const foresightColumns: ForesightColumn[] = [
	{
		horizon: '一年',
		year: 2027,
		items: [
			{ key: '存款', value: '10000 元' },
			{ key: '体重', value: '60 kg' },
			{ key: '兼职', value: '800 元/月' },
			{ key: '职业', value: '保持当前职位，同时维持兼职' },
			{ key: '日常', value: '稳住睡眠' },
			{ key: '买车', value: '二手车 10000 元；每天兼职 40 元积累，当前 400 元' },
		],
	},
	{
		horizon: '三年',
		year: 2029,
		items: [
			{ key: '职业', value: '运维，换到更合适的岗位，收入提高' },
			{ key: '日常', value: '锻炼、写作稳定' },
		],
	},
	{ horizon: '十年', year: 2036, items: [] },
];
