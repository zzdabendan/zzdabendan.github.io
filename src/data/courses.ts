// 我的课程：技能的获取与训练。新增课程只需在此追加一条，关于页自动同步

export type CourseStatus = '已完' | '在学' | '待学';

export interface Course {
	/** 课程名称 */
	name: string;
	/** 对应技能 */
	skill: string;
	/** 获取渠道：学校、驾校、自学、平台等 */
	source: string;
	status: CourseStatus;
	/** 备注：进度、证书、时间安排等，可空 */
	note?: string;
}

export const courses: Course[] = [
	{ name: '组网技术', skill: '网络运维', source: '学校', status: '已完' },
	{ name: 'Linux 系统', skill: '系统运维', source: '学校', status: '已完' },
	{ name: '无线技术', skill: '网络运维', source: '学校', status: '已完' },
	{ name: 'Windows 系统', skill: '系统运维', source: '学校', status: '已完' },
	{ name: '综合布线', skill: '网络运维', source: '学校', status: '已完' },
	{ name: '网络管理员（软考）', skill: '网络运维', source: '软考', status: '已完', note: '2026/11 成绩通过' },
	{ name: '机动车驾驶证', skill: '驾驶', source: '驾校', status: '已完' },
];
