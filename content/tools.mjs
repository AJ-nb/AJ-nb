export default [
  {
    id: 'lensflow',
    category: 'tools',
    title: '镜序 Lensflow',
    en: 'Lensflow',
    status: '开源工具',
    summary: '镜序把网页采集、本地分析、提示词编辑和生成任务连成一条可追溯的创作流程。项目的产品与交互为共同创作，包含 AI 辅助实现与开源组件。',
    sections: [
      ['问题', '从参考图到生成成品，来源、分析与提示词往往散落在多个工具里。批量生成时，个别位置失败也容易打断整批工作。'],
      ['制作', '用扩展收集网页图片或从本地导入。工作台先读取尺寸、比例等图像信息，再组织色板、结构化分析和可编辑简报。参考图可按风格、主体、构图、色彩和动态组织。生成位置单独保存，用户可补齐失败位置。'],
      ['交付', '公开源码包含 Chrome 采集扩展、Studio 工作台和产品站。图中的 v0.3.0 演示使用预计算样例，可先了解流程。不同生成服务的可用模型随账户和配置而异。'],
    ],
    figures: [
      {
        src: 'https://aj-nb.github.io/sun-yingjie-portfolio/works/digital/lensflow/studio-guide.webp',
        alt: '镜序工作台首次使用引导和预计算演示界面',
        caption: '首次使用引导，来自公开案例中的 v0.3.0 演示画面。',
      },
      {
        src: 'https://aj-nb.github.io/sun-yingjie-portfolio/works/digital/lensflow/studio-analysis.webp',
        alt: '镜序工作台并列展示灯具参考图与结构化分析',
        caption: '素材分析与结构化结果。灯具是界面演示样例。',
      },
    ],
    links: [
      { label: '公开案例', url: 'https://aj-nb.github.io/sun-yingjie-portfolio/work/lensflow/' },
      { label: '源码', url: 'https://github.com/AJ-nb/lensflow' },
      { label: '下载与版本记录 · Releases', url: 'https://github.com/AJ-nb/lensflow/releases' },
    ],
  },
  {
    id: 'yantai',
    category: 'tools',
    title: '砚台 · 产品造型学习工具',
    en: 'Yantai',
    status: '公开原型案例',
    summary: '砚台尝试把一张产品参考图变成设计练习。它沿着观察、拆解、迁移、归档组织工作，并把图中证据与待验证的判断分开。产品与交互为共同创作。',
    sections: [
      ['问题', '单个风格标签很难解释造型怎么成立。学习者需要看到形态关系对应的位置，还要能把观察变成可尝试的设计动作。'],
      ['制作', '以案例中的灯具为例，先对照图像查看灯罩、立杆和底座的轴线与比例，再讨论这些关系如何影响视觉重心，最后保留一项关系并调整另一项进行比较。归档时由用户确认标签、目标文件夹和写入内容。'],
      ['交付', '公开案例展示 v0.7.5 RC 的学习流程和演示样例。早期 luck-power 源码可在 GitHub 查阅。真实 Eagle 图库写入需要按使用环境验证。'],
    ],
    figures: [
      {
        src: 'https://aj-nb.github.io/sun-yingjie-portfolio/works/digital/yantai/design-study-fixture.webp',
        alt: '砚台用灯具参考图展示观察、拆解、迁移和归档流程',
        caption: '公开案例的灯具练习，用于说明如何把轮廓和比例转化为练习。',
      },
      {
        src: 'https://raw.githubusercontent.com/AJ-nb/luck-power/main/public/brand/yantai-logo.png',
        alt: 'luck-power 公开仓库中的砚台品牌标识',
        caption: '砚台标识，来自早期公开项目的品牌素材。',
      },
    ],
    links: [
      { label: '公开案例', url: 'https://aj-nb.github.io/sun-yingjie-portfolio/work/yantai/' },
      { label: '早期公开源码', url: 'https://github.com/AJ-nb/luck-power' },
    ],
  },
  {
    id: 'quick-studio',
    category: 'tools',
    title: 'Quick Studio · 服装视觉工作台',
    en: 'Quick Studio',
    status: '在线工具',
    summary: 'Quick Studio 将商品参考、模特上身图、人工定稿与交付文件组织在同一工作台里。使用者可以自行配置图像服务，也可以先体验模拟流程。',
    sections: [
      ['问题', '服装商品图制作涉及参考素材、生成参数、候选图与交付文件。每个 SKU 需要保留可追踪的正背面参考，方便审核时逐项比对。'],
      ['制作', '准备正面与背面商品图，先测试生成一张。审核时对照实拍检查商品一致性、标识、裁切和清晰度，确认后再整理输出。详情长图和视频按项目需要追加。'],
      ['交付', '公开入口提供工作台及使用指南。实际生成需用户配置支持图像编辑的服务和模型。模拟只返回参考图副本，可用于熟悉工作流程。'],
    ],
    figures: [
      {
        src: 'media/tools-quick-workflow.png',
        alt: 'Quick Studio 公开说明页展示商品参考、模特上身、人工审核与交付流程',
        caption: '公开工作流说明，展示一个 SKU 从参考到定稿的顺序。',
      },
      {
        src: 'media/tools-quick-workbench.png',
        alt: 'Quick Studio 公开工作台的初始操作界面',
        caption: '公开工作台界面截图，用于说明操作入口。',
      },
    ],
    links: [
      { label: '公开案例', url: 'https://aj-nb.github.io/sun-yingjie-portfolio/tools/quick-studio/' },
      { label: '打开工作台', url: 'https://quick-studio-web.vercel.app/' },
      { label: '使用指南', url: 'https://quick-studio-web.vercel.app/guide.html' },
    ],
  },
]
