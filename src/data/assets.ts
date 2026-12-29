// 个人资产：关于页家务事件格与知识库《家务》文章共用
// 金额单位：元

// ── 资金 ──────────────────────────────────────
export interface MoneyRow { label: string; value: number; }

export const incomeRows: MoneyRow[] = [
	{ label: '工资收入', value: 4100 },
	{ label: '兼职收入', value: 100 },
];

export const fixedCost: { items: MoneyRow[] } = {
	items: [
		{ label: '房租', value: 600 },
		{ label: '水电', value: 224 },
		{ label: '话费', value: 39 },
		{ label: '宽带', value: 99 },
		{ label: '三餐', value: 1892 },
		{ label: '出行', value: 0 },
		{ label: '婚姻（一次性）', value: 0 },
		{ label: '育儿（22 年持续）', value: 0 },
		{ label: '养老（未来预计）', value: 0 },
	],
};

export const debtRows: MoneyRow[] = [
	{ label: '花呗', value: 376 },
	{ label: '白条', value: 0 },
];

export const depositRows: MoneyRow[] = [
	{ label: '工商银行', value: 0 },
	{ label: '建设银行', value: 401 },
	{ label: '招商银行', value: 0 },
	{ label: '江西银行', value: 473 },
	{ label: '农商银行', value: 0 },
	{ label: '支付宝', value: 0 },
	{ label: '微信', value: 0 },
	{ label: '定期', value: 8000 },
];

export const totalIncome = incomeRows.reduce((s, r) => s + r.value, 0);
export const fixedTotal = fixedCost.items.reduce((s, r) => s + r.value, 0);
export const totalDebt = debtRows.reduce((s, r) => s + r.value, 0);
export const totalDeposit = depositRows.reduce((s, r) => s + r.value, 0);

// ── 物品 ──────────────────────────────────────
export interface ItemZone {
	name: string;
	tone?: string;
	sup?: string;
	items: string[];
	states?: Record<string, string[]>;
}

export interface ItemCategory {
	name: string;
	zones: ItemZone[];
}

export const itemCategories: ItemCategory[] = [
	{
		name: '随行物品',
		zones: [
			{
				name: '身体',
				tone: 'tone-neutral',
				items: ['头部（0）', '面部（0）', '颈部（0）', '手部（0）', '上身（0）', '下身（0）', '腿部（0）'],
			},
			{
				name: '出行',
				tone: 'tone-amber',
				items: ['背包（150）', '手提袋（0）', '电动车（2999）', '电动车钥匙（0）', '电动车充电器（80）', '电动车头盔 ×3（0）'],
			},
		],
	},
	{
		name: '楼内存放',
		zones: [
			{
				name: '白箱',
				sup: '390',
				tone: 'tone-white-box',
				items: ['短袖上衣（0）', '长袖外套（0）', '裤子（0）', '被子（240）', '食物（0）', '厨具（0）', '书籍（0）'],
			},
			{
				name: '黑箱',
				sup: '326',
				tone: 'tone-black-box',
				items: ['健身工具（0）', '旧鞋子（0）', '清洁工具（0）', '工具（0）'],
			},
		],
	},
	{
		name: '楼内使用',
		zones: [
			{
				name: '床铺',
				tone: 'tone-teal',
				items: [
					'枕头 ×2（130）',
					'玩偶抱枕 ×2（0）',
					'床单 ×2（150）',
					'竹席 ×1（130）',
					'眼罩 ×1（0）',
					'毛巾 ×4（0）',
					'春秋被 ×1（0）',
					'空调毯 ×1（0）',
				],
			},
			{
				name: '阳台',
				tone: 'tone-teal',
				items: [
					'晾衣架（0）',
					'毛巾（0）',
					'排插1（0）',
					'小米智能音箱（0）',
					'小米台灯（0）',
					'手机充电器（0）',
					'排插2（0）',
					'电脑主机（0）',
					'显示器 ×2（0）',
					'排插3（0）',
					'路由器（0）',
					'热水壶（0）',
					'驱蚊器（0）',
					'折叠桌（0）',
					'主机（0）',
					'平板（0）',
					'备用手机（0）',
				],
				states: { 清理: ['待洗衣物 ×8（0）'] },
			},
			{ name: '厨房', tone: 'tone-teal', items: ['牙刷（0）', '牙杯（0）', '牙膏（0）'] },
			{ name: '厕所', tone: 'tone-teal', items: ['洗头液（0）'] },
		],
	},
];

// 物品卡片顺序：身体第一、出行第二，其余按数据顺序
export const assetOrder: Record<string, number> = { 身体: 1, 出行: 3 };

// 物品条目标题：使用/维护/清理/存放 四阶段，与资金卡对齐
export function zoneStates(zone: ItemZone) {
	const storage = /^[白黑]箱/.test(zone.name);
	return ['使用', '维护', '清理', '存放'].map((label) => ({
		label,
		items: zone.states?.[label] ?? (label === (storage ? '存放' : '使用') ? zone.items : []),
	}));
}

// 物品条目形如「名称（数值）」，拆成名称与数值两段
export function splitItem(raw: string) {
	const end = raw.lastIndexOf('（');
	if (end > 0 && raw.endsWith('）')) {
		return { name: raw.slice(0, end), value: raw.slice(end + 1, -1) };
	}
	return { name: raw, value: '' };
}
