/*
 * Central bilingual content and project configuration.
 * Add or replace project images in each project's `cover` and `gallery` fields.
 */
window.SITE_CONFIG = {
  email: "jackxiaowuyan@163.com",
  content: {
    en: {
      meta: {
        title: "Yan Zuo Wu — Game Designer & Creative Developer",
        description: "Yan Zuo Wu is a game designer, creative developer, and interactive experience designer working across game systems, Unreal Engine, player behavior, narrative, and interactive worlds."
      },
      accessibility: { skip: "Skip to content", openMenu: "Open menu", closeMenu: "Close menu", closeCase: "Close case study", language: "Language" },
      nav: { about: "About", work: "Work", experience: "Experience", practice: "Practice", research: "Research", contact: "Contact" },
      common: {
        viewCase: "View case study", viewProject: "View project", selectedWork: "Selected environment work", scroll: "Explore the work", overview: "Overview", role: "Focus", tools: "Tools", process: "Process", learning: "Outcome / Learning", selectedImages: "Selected visuals", current: "Current work"
      },
      hero: {
        name: "YAN ZUO WU",
        roles: "Game Designer · Creative Developer · Interactive Experience Designer",
        statement: "Designing games, systems, and interactive worlds.",
        detail: "Working across game design, Unreal Engine, player experience, narrative systems, and emerging creative workflows.",
        location: "",
        previewAlt: "Sekiro-inspired environment study created in Unreal Engine"
      },
      about: {
        label: "About", title: "A multidisciplinary designer working between systems, worlds, and player experience.",
        name: "YAN ZUO WU", preferred: "Jack Wu", education: "University of Utah · Games BS", location: "Creative experience across Shanghai and Salt Lake City",
        portraitAlt: "Full-color portrait of Yan Zuo Wu",
        paragraphs: [
          "I design games and interactive experiences with an interest in how systems, environments, and stories work together.",
          "My practice spans game design, Unreal Engine development, environment construction, narrative, and research into player behavior. I use each project to connect creative direction with practical implementation.",
          "I am currently building a broader approach to interactive worlds—one that considers not only what players see, but what they can do, understand, and change."
        ]
      },
      work: {
        label: "Selected Work", title: "Work shaped by real systems, environments, and play.",
        intro: "A selection of environment development, tabletop systems, interactive narrative, and world-building projects.",
        projects: [
          {
            id: "sekiro", layout: "featured", title: "SEKIRO SCENERY", category: "Environment Design / Unreal Engine", status: "Environment study",
            summary: "A real-time environment study translating architectural reference, landscape, water, lighting, and materials into a cohesive Unreal Engine scene.",
            role: "Environment design · Scene construction · Lighting and material iteration", tools: "Unreal Engine", cover: "images/projects/sekiro/cover.webp", coverAlt: "Final temple environment with waterfall, autumn trees, and lotus pond",
            detail: {
              overview: "Sekiro Scenery explores how architecture, terrain, water, foliage, and lighting can establish a strong sense of place. The scene develops a temple environment from early blockout toward a finished real-time composition.",
              process: "The work moved from broad spatial layout and architectural blockout into scene assembly, material decisions, foliage placement, water, and lighting. Editor views and clay renders document how the composition and visual hierarchy changed through iteration.",
              learning: "The project strengthened my understanding of environmental composition and the relationship between technical scene setup and a readable final image.",
              gallery: [
                ["images/projects/sekiro/cover.webp", "Final Sekiro-inspired temple environment", "Final environment"],
                ["images/projects/sekiro/final-secondary.webp", "Secondary final render of the temple environment", "Lighting and material variation"],
                ["images/projects/sekiro/editor.webp", "Unreal Engine editor showing lit and unlit scene views", "Unreal Engine scene setup"],
                ["images/projects/sekiro/blockout-wide.webp", "Clay blockout of the temple, waterfall, and landscape", "Architectural and spatial blockout"],
                ["images/projects/sekiro/blockout-detail.webp", "Clay blockout detail of the temple walkway", "Detail development"]
              ]
            }
          },
          {
            id: "money", layout: "standard", title: "MONEY & HAPPINESS", category: "Game Systems / Tabletop Design", status: "Collaborative academic project",
            summary: "A tabletop prototype about the tension between money, desire, happiness, and the decisions players make under limited resources.",
            role: "System design · Resource relationships · Card logic · Playtesting", tools: "Tabletop prototyping", cover: "images/projects/money-happiness/cover.webp", coverAlt: "Money and Happiness tabletop game playtest with four players",
            detail: {
              overview: "Money & Happiness is a collaborative tabletop prototype built around a simple question: does more money produce more happiness? Players balance money, happiness, desire points, character traits, and event cards while making decisions with both personal and social consequences.",
              process: "The system combines money and desire-point management with character and event cards. Small-scale tests were used to refine turn structure, card effects, resource costs, and the clarity of the physical prototype.",
              learning: "The project made player behavior visible. It showed how incentives, uncertainty, social pressure, and resource scarcity can turn an abstract theme into decisions at the table.",
              gallery: [
                ["images/projects/money-happiness/cover.webp", "Four people playtesting Money and Happiness", "Final tabletop prototype"],
                ["images/projects/money-happiness/system.webp", "System overview for Money and Happiness", "Resource and decision system"],
                ["images/projects/money-happiness/cards.webp", "Event card designs with legal and illegal choices", "Event card logic"],
                ["images/projects/money-happiness/playtesting.webp", "Early Money and Happiness playtesting process", "Playtesting and iteration"]
              ]
            }
          },
          {
            id: "depression", layout: "standard", title: "THE GREAT DEPRESSION", category: "Game Design / Interactive Narrative", status: "Independent academic project",
            summary: "An interactive narrative project connecting historical setting, character attributes, exploration, dialogue, and structured game data.",
            role: "Game design · Narrative systems · Interface · Technical implementation", tools: "Unity · Visual Studio · JSON", cover: "images/projects/great-depression/cover.webp", coverAlt: "The Dust Bowl Days opening screen and historical collage",
            detail: {
              overview: "The Great Depression is an interactive project that uses historical source material to frame choices about work, food, travel, relationships, and uncertainty. Character attributes and narrative events shape how the player can respond.",
              process: "The project combines interface design, branching dialogue, location-based exploration, and a structured data workflow. Story content was organized from editable tables into JSON and interpreted inside Unity, with Visual Studio used for implementation.",
              learning: "The project connected narrative design with system architecture, showing how structured data can support a large set of characters, dialogue lines, conditions, and player-facing outcomes.",
              gallery: [
                ["images/projects/great-depression/cover.webp", "Historical collage and opening interface", "Project opening"],
                ["images/projects/great-depression/gameplay.webp", "Character attribute and gameplay system overview", "Player state and attributes"],
                ["images/projects/great-depression/exploration.webp", "Exploration, locations, and dialogue choices", "Narrative exploration"],
                ["images/projects/great-depression/implementation.webp", "Excel to JSON to Unity implementation diagram", "Structured technical implementation"]
              ]
            }
          },
          {
            id: "moonlit", layout: "wide", title: "MOONLIT PENGUIN", category: "Game Design / World Building", status: "Concept and design study",
            summary: "A post-apocalyptic world-building and gameplay study following a penguin through environmental puzzles, survivors, and a search for fragments of the Earth's core.",
            role: "Game design · World building · Narrative · Gameplay concepts", tools: "2D concept development", cover: "images/projects/moonlit-penguin/cover.webp", coverAlt: "Moonlit Penguin character in a snowy landscape",
            detail: {
              overview: "Moonlit Penguin began as a character and world concept, then expanded into a narrative journey through a frozen post-apocalyptic setting. Its core premise connects exploration, survival, environmental change, and the restoration of the world.",
              process: "The project developed through world-setting studies, storyboard sequences, character and scene assets, and mechanic concepts including rotation, gravity changes, translation, and mirroring.",
              learning: "The study helped connect narrative beats with spatial mechanics and clarified how a recognizable character can carry a larger world-building concept.",
              gallery: [
                ["images/projects/moonlit-penguin/cover.webp", "Moonlit Penguin character close-up", "Character and world"],
                ["images/projects/moonlit-penguin/storyboard.webp", "Storyboard showing the penguin's journey", "Narrative storyboard"],
                ["images/projects/moonlit-penguin/mechanics.webp", "Rotation, gravity, translation, and mirror mechanic studies", "Gameplay mechanics"],
                ["images/projects/moonlit-penguin/art-development.webp", "Penguin character and environment asset development", "Art development"]
              ]
            }
          }
        ]
      },
      experience: {
        label: "Experience", title: "Learning through making, testing, and connecting disciplines.",
        education: { period: "2025 — Present", institution: "University of Utah", program: "Games BS", location: "Salt Lake City, Utah", description: "Building a foundation across game design, development, writing, psychology, philosophy, and interactive media—with growing attention to why particular systems and environments create particular player experiences." },
        current: { title: "FallenSummer", subtitle: "Current collaborative game development work", tags: ["2D side-scrolling puzzle experience", "Unreal Engine 5", "Environment / modeling / technical implementation"], description: "Contributing to an in-development project through environment blockout, structural modeling, spatial composition, level elements, and Unreal Engine implementation." }
      },
      practice: {
        label: "Practice", title: "Four connected areas of work.",
        groups: [
          ["Design", ["Game Design", "Game Systems", "Level Design", "Player Experience", "Interaction Design"]],
          ["Development", ["Unreal Engine", "Blueprint", "Game Scripting", "Interactive Prototyping"]],
          ["World / Narrative", ["Environment Development", "3D Blockout", "World Building", "Narrative Design", "Environmental Storytelling"]],
          ["Research / Emerging", ["Player Behavior", "Virtual Economies", "Interactive Media", "AI-assisted Creative Workflows"]]
        ]
      },
      research: {
        label: "Research / Vision", title: "Designing the conditions for experiences to emerge.",
        intro: "My long-term interests extend from individual games toward the systems that make interactive worlds feel responsive, social, and alive.",
        quote: "“I am less interested in creating more content than in creating systems that make new experiences possible.”",
        themes: [
          ["Virtual Economies", "How value, scarcity, ownership, exchange, and incentives can be designed inside digital worlds."],
          ["Player Behavior", "How rules, information, friction, and feedback influence player decisions."],
          ["Interactive Worlds", "How systems and player actions can generate experiences and stories."],
          ["Interactive Storytelling", "Narrative structures that respond to action rather than only presenting a fixed sequence."],
          ["AI & Creative Production", "Human-directed workflows that use AI for ideation, writing, programming, and rapid prototyping."]
        ],
        closing: "These are developing research interests, not finished answers. They guide what I choose to build next."
      },
      contact: { label: "Contact", title: "LET'S TALK.", message: "Projects, collaborations, games, systems, or interesting ideas.", emailAction: "Email me", emailLabel: "Email Yan Zuo Wu" },
      footer: { name: "YAN ZUO WU", role: "Game Designer / Creative Developer", location: "", copyright: "© 2026 Yan Zuo Wu" }
    },
    zh: {
      meta: { title: "吴彦佐 — 游戏设计师与创意开发者", description: "吴彦佐是一名游戏设计师、创意开发者与交互体验设计师，关注游戏系统、Unreal Engine、玩家行为、叙事与交互世界。" },
      accessibility: { skip: "跳至主要内容", openMenu: "打开菜单", closeMenu: "关闭菜单", closeCase: "关闭项目详情", language: "语言" },
      nav: { about: "关于", work: "作品", experience: "经历", practice: "实践", research: "研究", contact: "联系" },
      common: { viewCase: "查看项目详情", viewProject: "查看项目", selectedWork: "精选环境作品", scroll: "探索作品", overview: "项目概述", role: "方向", tools: "工具", process: "过程", learning: "成果与思考", selectedImages: "精选视觉", current: "当前项目" },
      hero: { name: "吴彦佐", roles: "游戏设计师 · 创意开发者 · 交互体验设计师", statement: "设计游戏、<span class='zh-keep'>系统</span>与<span class='zh-keep'>交互世界</span>。", detail: "在游戏设计、Unreal Engine、玩家体验、叙事系统与新兴创作流程之间工作。", location: "", previewAlt: "使用 Unreal Engine 构建的 Sekiro 风格环境研究" },
      about: {
        label: "关于", title: "跨越<span class='zh-keep'>系统</span>、<span class='zh-keep'>世界</span>与<span class='zh-keep'>玩家体验</span>的<span class='zh-keep'>设计者</span>。", name: "吴彦佐", preferred: "Jack Wu", education: "University of Utah · Games BS", location: "横跨上海与盐湖城的创作经历", portraitAlt: "吴彦佐全彩肖像",
        paragraphs: ["我设计游戏与交互体验，关注系统、环境与故事如何共同构成完整体验。", "我的实践涵盖游戏设计、Unreal Engine 开发、环境构建、叙事，以及对玩家行为的研究。每一个项目都让我将创意方向与实际实现连接起来。", "目前，我正在逐步形成一套更广阔的交互世界设计方法——不仅考虑玩家看到什么，也考虑他们能够做什么、理解什么，以及改变什么。"]
      },
      work: {
        label: "精选作品", title: "从<span class='zh-keep'>系统</span>、<span class='zh-keep'>环境</span>与<span class='zh-keep'>游玩体验</span><span class='zh-keep'>出发</span>。", intro: "一组涵盖环境开发、桌游系统、交互叙事与世界构建的项目。",
        projects: [
          {
            id: "sekiro", layout: "featured", title: "SEKIRO SCENERY", category: "环境设计 / Unreal Engine", status: "环境研究",
            summary: "将建筑参考、地形、水体、光照与材质转化为完整 Unreal Engine 场景的实时环境研究。", role: "环境设计 · 场景构建 · 光照与材质迭代", tools: "Unreal Engine", cover: "images/projects/sekiro/cover.webp", coverAlt: "带有瀑布、红叶与莲池的寺庙环境最终效果",
            detail: {
              overview: "Sekiro Scenery 研究建筑、地形、水体、植被与光照如何共同建立清晰的空间感。场景从早期白模逐步发展为完整的实时寺庙环境。", process: "制作过程从大尺度空间布局与建筑白模开始，逐步进入场景组装、材质选择、植被布置、水体与光照。编辑器画面与灰模渲染记录了构图和视觉层级如何在迭代中变化。", learning: "这个项目加深了我对环境构图的理解，也让我更清楚地认识到技术场景设置与最终视觉可读性之间的关系。",
              gallery: [["images/projects/sekiro/cover.webp", "Sekiro 风格寺庙环境最终效果", "最终环境"], ["images/projects/sekiro/final-secondary.webp", "寺庙环境第二张最终渲染", "光照与材质版本"], ["images/projects/sekiro/editor.webp", "Unreal Engine 编辑器中的明暗场景视图", "Unreal Engine 场景设置"], ["images/projects/sekiro/blockout-wide.webp", "寺庙、瀑布与地形灰模", "建筑与空间白模"], ["images/projects/sekiro/blockout-detail.webp", "寺庙连廊灰模细节", "细节开发"]]
            }
          },
          {
            id: "money", layout: "standard", title: "MONEY & HAPPINESS", category: "游戏系统 / 桌游设计", status: "合作学术项目",
            summary: "一个研究金钱、欲望、幸福感以及玩家如何在有限资源下做出选择的桌游原型。", role: "系统设计 · 资源关系 · 卡牌逻辑 · 测试", tools: "桌游原型", cover: "images/projects/money-happiness/cover.webp", coverAlt: "四位玩家测试 Money and Happiness 桌游",
            detail: {
              overview: "Money & Happiness 是一个合作桌游原型，围绕一个简单问题展开：更多金钱是否会带来更多幸福？玩家需要在金钱、幸福感、欲望点、人物特质与事件卡之间平衡，同时面对个人与社会层面的后果。", process: "系统将金钱与欲望点管理、人物卡和事件卡结合起来。通过小规模测试，我们不断调整回合结构、卡牌效果、资源成本与实体原型的清晰度。", learning: "这个项目让玩家行为变得可以观察。它展示了激励、不确定性、社会压力与资源稀缺如何将一个抽象主题转化为桌面上的具体选择。",
              gallery: [["images/projects/money-happiness/cover.webp", "四人测试 Money and Happiness", "最终桌游原型"], ["images/projects/money-happiness/system.webp", "Money and Happiness 系统概览", "资源与决策系统"], ["images/projects/money-happiness/cards.webp", "包含合法与非法选项的事件卡", "事件卡逻辑"], ["images/projects/money-happiness/playtesting.webp", "Money and Happiness 早期测试过程", "测试与迭代"]]
            }
          },
          {
            id: "depression", layout: "standard", title: "THE GREAT DEPRESSION", category: "游戏设计 / 交互叙事", status: "独立学术项目",
            summary: "将历史背景、人物属性、探索、对话与结构化游戏数据连接起来的交互叙事项目。", role: "游戏设计 · 叙事系统 · 界面 · 技术实现", tools: "Unity · Visual Studio · JSON", cover: "images/projects/great-depression/cover.webp", coverAlt: "The Dust Bowl Days 开场界面与历史拼贴",
            detail: {
              overview: "The Great Depression 使用历史资料构建关于工作、食物、迁移、关系与不确定性的选择。人物属性与叙事事件共同影响玩家能够如何回应。", process: "项目结合了界面设计、分支对话、地点探索与结构化数据工作流。故事内容从可编辑表格整理为 JSON，并由 Unity 读取；具体实现使用 Visual Studio 完成。", learning: "这个项目将叙事设计与系统架构连接起来，展示了结构化数据如何支持大量人物、对白、条件与面向玩家的结果。",
              gallery: [["images/projects/great-depression/cover.webp", "历史拼贴与开场界面", "项目开场"], ["images/projects/great-depression/gameplay.webp", "人物属性与玩法系统概览", "玩家状态与属性"], ["images/projects/great-depression/exploration.webp", "地点探索与对话选择", "叙事探索"], ["images/projects/great-depression/implementation.webp", "Excel 到 JSON 再到 Unity 的实现图", "结构化技术实现"]]
            }
          },
          {
            id: "moonlit", layout: "wide", title: "MOONLIT PENGUIN", category: "游戏设计 / 世界构建", status: "概念与设计研究",
            summary: "一项末日后世界构建与玩法研究：一只企鹅穿越环境谜题、遇见幸存者，并寻找地核碎片。", role: "游戏设计 · 世界构建 · 叙事 · 玩法概念", tools: "2D 概念开发", cover: "images/projects/moonlit-penguin/cover.webp", coverAlt: "雪地中的 Moonlit Penguin 角色",
            detail: {
              overview: "Moonlit Penguin 从角色与世界概念出发，逐渐发展为一段穿越冰封末日环境的叙事旅程。核心设定将探索、生存、环境变化与世界修复连接起来。", process: "项目通过世界设定、故事板、角色与场景资产，以及旋转、重力变化、平移和镜像等机制概念逐步发展。", learning: "这项研究帮助我连接叙事节点与空间机制，也让我更清楚地理解一个可识别角色如何承载更大的世界构建概念。",
              gallery: [["images/projects/moonlit-penguin/cover.webp", "Moonlit Penguin 角色特写", "角色与世界"], ["images/projects/moonlit-penguin/storyboard.webp", "企鹅旅程故事板", "叙事故事板"], ["images/projects/moonlit-penguin/mechanics.webp", "旋转、重力、平移与镜像机制研究", "玩法机制"], ["images/projects/moonlit-penguin/art-development.webp", "企鹅角色与环境资产开发", "美术开发"]]
            }
          }
        ]
      },
      experience: {
        label: "经历", title: "在<span class='zh-keep'>制作</span>、<span class='zh-keep'>测试</span>与<span class='zh-keep'>跨领域连接</span>中<span class='zh-keep'>持续学习</span>。",
        education: { period: "2025 — 至今", institution: "University of Utah", program: "Games BS", location: "美国犹他州盐湖城", description: "在游戏设计、开发、写作、心理学、哲学与交互媒体之间建立基础，并逐渐将重点放在不同系统与环境为何会创造不同玩家体验这一问题上。" },
        current: { title: "FallenSummer", subtitle: "当前合作游戏开发项目", tags: ["2D 横版解谜体验", "Unreal Engine 5", "环境 / 建模 / 技术实现"], description: "参与开发中的项目，工作涉及环境白模、结构建模、空间构图、关卡元素与 Unreal Engine 实现。" }
      },
      practice: {
        label: "实践领域", title: "四个<span class='zh-keep'>彼此连接</span>的<span class='zh-keep'>工作方向</span>。",
        groups: [["设计", ["游戏设计", "游戏系统", "关卡设计", "玩家体验", "交互设计"]], ["开发", ["Unreal Engine", "Blueprint", "游戏脚本", "交互原型"]], ["世界 / 叙事", ["环境开发", "3D 白模", "世界构建", "叙事设计", "环境叙事"]], ["研究 / 新兴", ["玩家行为", "虚拟经济", "交互媒体", "AI 辅助创作流程"]]]
      },
      research: {
        label: "研究 / 愿景", title: "<span class='zh-keep'>设计</span>能够让<span class='zh-keep'>体验</span><span class='zh-keep'>自然发生</span>的<span class='zh-keep'>条件</span>。", intro: "我的长期兴趣从单个游戏延伸到更广阔的系统：交互世界如何变得可回应、具有社会性，并真正产生生命感。", quote: "“相比不断制造<span class='zh-keep'>更多内容</span>，我更关注如何<span class='zh-keep'>设计</span>能够产生<span class='zh-keep'>新体验</span>的<span class='zh-keep'>系统</span>。”",
        themes: [["虚拟经济", "数字世界中的价值、稀缺性、所有权、交换与激励机制如何被设计。"], ["玩家行为", "规则、信息、阻力与反馈如何影响玩家选择。"], ["交互世界", "系统与玩家行为如何自然产生体验与故事。"], ["交互叙事", "回应玩家行为，而不仅仅展示固定顺序的叙事结构。"], ["AI 与创意生产", "由人类主导，并使用 AI 进行构思、写作、编程与快速原型的工作流。"]],
        closing: "这些是正在发展的研究兴趣，而不是已经完成的答案。它们决定了我接下来选择构建什么。"
      },
      contact: { label: "联系", title: "<span class='zh-keep'>欢迎联系</span>", message: "项目、合作、游戏、系统，或者任何有意思的想法。", emailAction: "发送邮件", emailLabel: "发送邮件给吴彦佐" },
      footer: { name: "吴彦佐", role: "游戏设计师 / 创意开发者", location: "", copyright: "© 2026 Yan Zuo Wu" }
    }
  }
};
