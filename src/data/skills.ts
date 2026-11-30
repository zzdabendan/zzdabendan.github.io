// 技能公式：关于页技能栏与知识库首页共用，统一为「子项 + 子项 + 子项 = 技能」
// 已确定的先填子项，其余用「待填」占位，之后逐个补齐
export const skillParts: Record<string, string[]> = {
	运动: ['饮食', '睡眠', '训练'],
	写作: ['记录', '修改', '发布'],
};

export const placeholderParts = ['待填', '待填', '待填'];
