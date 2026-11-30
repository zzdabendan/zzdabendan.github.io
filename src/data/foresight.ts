// 预知层数据：四列（一年 / 三年 / 四年 / 十年）× 三行（上 / 中 / 下）
// 上 = 最好情况；中 = 按当前节奏最可能发生；下 = 最坏情况
// about 页右栏与 plan 页预知层共用这份数据，填一次两边同步

export type ForesightColumn = {
	horizon: string;
	year: number;
	up: string;
	mid: string;
	down: string;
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
		up: '换到一份更合适的运维工作，收入提高；存款超过 1 万，锻炼和写作都变成稳定习惯。',
		mid: '继续现在的运维岗位，兼职照常。每月收支转正，年底存款到 1 万；保持锻炼和每日记录。',
		down: '公司变动或兼职中断。先留够 3 个月固定支出，再凭运维经验和网络管理员证书找下一份；作息上先保睡眠。',
	},
	{ horizon: '三年', year: 2029, up: '', mid: '', down: '' },
	{ horizon: '四年', year: 2030, up: '', mid: '', down: '' },
	{ horizon: '十年', year: 2036, up: '', mid: '', down: '' },
];

export const foresightRows: ForesightRow[] = [
	{ key: 'up', label: '上', hint: '最好的情况是什么？' },
	{ key: 'mid', label: '中', hint: '按当前节奏最可能发生什么？' },
	{ key: 'down', label: '下', hint: '最坏的情况是什么，怎么提前防？' },
];
