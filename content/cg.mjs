const archive = 'https://github.com/AJ-nb/3d-asset-archive'
const images = 'https://raw.githubusercontent.com/AJ-nb/3d-asset-archive/main/projects'

export default [
  {
    id: 'x7-max-axis-protocol',
    category: 'cg',
    title: '支撑轴 · 黑白调 X7 Max',
    en: 'AXIS PROTOCOL · Hbada X7 Max',
    status: '独立概念广告',
    summary: '一支为 X7 Max 星轨白制作的 Three.js 概念广告。腰托负责让错位画面归位，脚托展开时，数字城市的桥面随之合拢。把操作和场景动作连起来，让观众能从一支短片里记住两处产品结构。',
    sections: [
      ['问题', '腰托调节和脚托展开各有自己的运动顺序。镜头需要先交代动作发生的位置，再让整体座椅回到画面里，给观众建立部件与整机之间的关系。'],
      ['制作', '用 Three.js 搭建数字城市和机械舱。脚托依照公开使用指南中可见的顺序抽出导轨、翻起承托面。27 组外部组件的分解与回装用于解释可见结构，内部机构和工厂装配顺序仍未知。'],
      ['交付', '归档包括 36 秒横版、横版净片、15 秒竖版、分镜和可编辑工程。离线播放器可逐帧查看场景，几何、镜头、动态图文和声音可以分别编辑。'],
    ],
    figures: [
      { src: `${images}/hbada-x7max/dimension/cover.jpg`, alt: '星轨白 X7 Max 位于深蓝摄影棚右侧的横版影片封面', caption: '《支撑轴》横版影片封面。' },
      { src: `${images}/hbada-x7max/dimension/contact-sheet.jpg`, alt: '支撑轴影片分镜，包含腰托对位、脚托展开和座椅分解', caption: '全片分镜记录，从腰托对位转入机械舱分解与回装。' },
    ],
    links: [
      { label: '制作档案', url: `${archive}/tree/main/projects/hbada-x7max/dimension` },
      { label: '成片与 Three.js 工程', url: `${archive}/releases/tag/hbada-x7max-axis-protocol-v1` },
    ],
  },
  {
    id: 'pocket-camera-cg',
    category: 'cg',
    title: '口袋云台相机 · 从白模到成片',
    en: 'Pocket Gimbal Camera · Blender CG',
    status: '独立产品 CG 研究',
    summary: '围绕一台口袋云台相机，用 Blender 记录从体块、结构修正到材质和镜头的迭代。终版以同机位白模、线框和渲染呈现，让外壳分缝、云台支承与最终光线可以直接对照。',
    sections: [
      ['问题', '云台、镜头和机身的比例在三分之四视角容易互相遮挡。案例通过侧视轮廓和同机位对照逐步检查支承空间、镜头正面和机身连接。'],
      ['制作', '自建主线保留 V1 至 V7 的 Blender 工程。最早三个建模节点根据原脚本复演。V7 白模、线框和成品图在归档时补渲，用来比较几何、材质和灯光。'],
      ['交付', '公开档案提供可编辑终版、15 秒 CG、分辨率和来源记录。桌面支撑另有一组白模试作，记录支撑路径、底部供电和动作干涉的权衡。'],
    ],
    figures: [
      { src: 'https://raw.githubusercontent.com/AJ-nb/3d-asset-archive/main/skills/product-cg-studio/examples/dji/pocket-v7-optics.jpg', alt: 'V7 云台相机双镜头面板和两侧转轴的材质特写', caption: 'V7 自建终版的镜组与云台特写。' },
      { src: `${images}/pocket-camera/previews/4k/v7-clay.jpg`, alt: '同一视角的 V7 云台相机白模', caption: '白模保留机身与云台的体块，便于核对轮廓和连接。' },
      { src: `${images}/pocket-camera/previews/4k/v7-wire.jpg`, alt: '同一视角的 V7 云台相机网格线框', caption: '线框显示曲面和细节处的网格布局。' },
    ],
    links: [
      { label: '制作档案', url: `${archive}/tree/main/projects/pocket-camera` },
      { label: '终版与可编辑工程', url: `${archive}/releases/tag/pocket-process-v1` },
    ],
  },
  {
    id: 'romo-p2-the-last-fold',
    category: 'cg',
    title: '把海铺到墙边 · DJI ROMO P2',
    en: 'The Last Fold · DJI ROMO P2',
    status: '独立产品 CG 故事片',
    summary: '最后一折海图即将碰到柜脚边的茶渍。一艘纸船在折页里停航，直至扫地机器人沿柜边清出通道。影片借一个家庭片段呈现贴边清洁，并让纸船的航线承接产品动作。',
    sections: [
      ['问题', '需要把贴边清洁变成观众看得懂的事件。分镜让柜脚、茶渍和折页边缘共同限定行动空间，拖盘靠近柜脚后，纸海的断线才重新接通。'],
      ['制作', '产品机构由 Blender 动画表现，人物与居室采用生成式影像。折纸海峡共享同一艘船和同一航线。带声样片用于校验按键、纸船方向和高潮转场，竖版重新取景并调整字幕。'],
      ['交付', '公开发行包含 48 秒横竖版和净片、15 秒功能剪辑、独立声轨及剪辑交换文件。茶渍尺度和擦除速度为叙事设定，真实去渍率和耗时未测量。'],
    ],
    figures: [
      { src: `${images}/dji-romo-p2-last-fold/master/poster-wide.jpg`, alt: 'ROMO P2 主机、水箱基站和纸船的横版产品定帧', caption: '成片的横构图片尾把主机、水箱基站和折页置于同一地面。' },
      { src: `${images}/dji-romo-p2-last-fold/master/film-poster.jpg`, alt: '故事片海报，依次展示母女铺纸、橙色纸船和地面清洁机器人', caption: '故事片海报串起家庭场景、折页里的纸船和产品片尾。' },
      { src: `${images}/dji-romo-p2-last-fold/proof/transition-strip.jpg`, alt: '从拖盘外摆到纸海通航的六帧转场拆解', caption: '转场测试让拖布划过地面的弧线延续到纸海。' },
    ],
    links: [
      { label: '制作与分镜档案', url: `${archive}/tree/main/projects/dji-romo-p2-last-fold` },
      { label: '成片与可编辑工程', url: `${archive}/releases/tag/dji-romo-p2-last-fold-v1` },
    ],
  },
  {
    id: 'mavic-4-pro-cg',
    category: 'cg',
    title: 'DJI Mavic 4 Pro · 折叠机构与产品动画',
    en: 'DJI Mavic 4 Pro · Folding Study and CG',
    status: '独立产品 CG 研究',
    summary: '以公开资料为依据，在 Blender 中重建 Mavic 4 Pro 的可见结构。案例沿着预演、白模、后肩修订与 15 秒成片展开，把折叠机构的判断和最终摄影组织在一起。',
    sections: [
      ['问题', '机臂折叠涉及铰链位置、后肩轮廓和收放时的空间关系。静态照片不足以确认后肩轴线，档案将公开图推断和装配复验记录保留在一起。'],
      ['制作', '从体块和首轮装配开始，逐轮修订网格和动作。用同机位 Cycles 补渲保留体块、白模和材质灯光的对照，并记录后肩修订前后的差异。'],
      ['交付', '归档提供折叠机构说明、后肩修订 Blender 工程、发布图及 15 秒《Kinetic》。短片用 12 个镜头跟随云台、旋翼、后肩与机臂的动作，配套保存机位、焦点数据和播放记录。'],
    ],
    figures: [
      { src: 'media/cg-mavic-hero.webp', alt: 'Mavic 4 Pro 四支机臂展开，机头云台朝向镜头的横版成品渲染', caption: '后肩修订定稿的同机位 Cycles 材质灯光补渲。原始 4K 图见建模档案。' },
      { src: `${images}/mavic-4-pro/post/05-%E7%99%BD%E6%A8%A1%E4%B8%8E%E7%BA%BF%E6%A1%86.png`, alt: 'Mavic 4 Pro 机身和机臂的白模与线框', caption: '白模与线框用于比较外壳轮廓和几何细节。' },
      { src: `${images}/mavic-4-pro/post/08-%E6%8A%98%E5%8F%A0%E6%9C%BA%E6%9E%84%E4%B8%8E%E5%8A%A8%E7%94%BB.png`, alt: 'Mavic 4 Pro 的折叠机构和动画过程对照', caption: '图组记录机臂收放过程和关键姿态。' },
    ],
    links: [
      { label: '建模与后肩修订档案', url: `${archive}/tree/main/projects/mavic-4-pro` },
      { label: '《Kinetic》与可编辑工程', url: `${archive}/releases/tag/kinetic-film-v1` },
    ],
  },
]
