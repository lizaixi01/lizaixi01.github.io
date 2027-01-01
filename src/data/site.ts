import projectData from './projects.json'

export interface Project {
  id: string
  name: string
  url: string
  demoUrl?: string
  downloadUrl?: string
  tech: string
  status: string
  description: string
  focus: string
  boundary: string
  group: string
  updated: string
}
export const projects: Project[] = projectData
export const featuredProjects = projects.slice(0, 3)
export const site = {
  title: 'Zaixi Personal Blog',
  name: '李在希',
  englishName: 'Zaixi Li',
  nickname: 'Zaixi',
  description: '电子科技大学 · 电子信息科学与技术 · 2029 届本科',
  introduction: '正在寻找基模团队的日常实习机会，关注大模型后训练、强化学习、数学推理和 Agent。',
  englishIntroduction: 'I’m looking for an internship on a foundation model team, with a focus on post-training, RL, mathematical reasoning and agents.',
  email: 'lizaixi01@gmail.com',
  github: 'https://github.com/lizaixi01',
  university: '电子科技大学',
  major: '电子信息科学与技术',
  graduation: '2029 年秋季',
  location: '成都',
  experiences: [
    {
      company: '杭州伏羲空间智能科技',
      role: 'AI + CAD · Agent 工程师实习生（2026.11 – 至今）',
      summary:
        '参与公司开源的 Agent-native CAD SDK SimpleCADAPI：工程图参数化标注、GUI 建模交互（Human Interface）、基于拾取的自然语言改模（AI Native）与撤销栈。',
      link: 'https://github.com/PhySpace/SimpleCADAPI'
    },
    {
      company: '成都华西数字医疗科技',
      role: '医疗 AI · Agent 开发实习生（2026.11 – 至今）',
      summary: '参与医疗场景 Agent 的开发与测评体系建设。'
    },
    { company: '诚益财务', role: 'AI Engineer' }
  ],
  honors: [
    { title: '2026 年华为 CANN 挑战赛 · 全国总决赛', result: '二等奖' },
    { title: '2026 年华为 CANN 挑战赛 · 西南赛区决赛（32 支队伍）', result: '一等奖 · 第一名' },
    { title: '电子科技大学 · 电子信息科学与技术专业成绩', result: '年级前 10%' }
  ],
  papers: [
    { title: 'CVPR 2027 · DrawScore：用工程三视图评估 AI 生成的 CAD 模型（共同作者）', result: '在投' },
    { title: 'IEEE 学术年会 · 基于 Lean 4 智能体与引理 DAG 的数学论文审计（第一作者）', result: '在投' }
  ],
  cities: ['北京', '上海', '杭州', '深圳', '成都']
}
