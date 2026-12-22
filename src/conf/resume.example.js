export default {
  locale: "zh-CN",
  defaultLocale: "zh-CN",
  title: "初级喂猫师",
  pageAndFileName: "猫宁-初级喂猫师",
  personInfo: {
    enabled: true,
    left: [
      {
        id: "name",
        labelKey: "name",
        value: "猫宁",
      },
      {
        id: "gender",
        labelKey: "gender",
        value: "女",
      },
      {
        id: "email",
        labelKey: "email",
        value: "noreply@example.com",
      },
    ],
    right: [
      {
        id: "school",
        labelKey: "school",
        value: "江南猫科大学",
        startDate: "2017-09",
        endDate: "2021-06",
      },
      {
        id: "major",
        labelKey: "major",
        value: "生物制猫",
      },
      {
        id: "degree",
        labelKey: "degree",
        value: "本科",
      },
    ],
  },
  companies: {
    enabled: true,
    items: [
      {
        id: "rabbit-tech",
        name: "上海兔飞猛进网络科技有限公司",
        iconName: "pixel-rabbit",
        startDate: "2022-06",
        endDate: null,
        tags: [
          {
            id: "animals",
            name: "动物",
            bgc: "orange",
          },
          {
            id: "care",
            name: "爱心",
            bgc: "red",
          },
        ],
        department: "猫爪发行事业部 - 喂猫组",
        position: "初级喂猫师",
        description: "按主人约定的时间上门添粮换水、清理猫砂、开窗通风。陪猫咪玩耍时观察精神状态，离开前向主人反馈进食和活动情况。",
        products: [
          {
            id: "black-cat",
            name: "黑猫警长",
            iconName: "mr-black",
            link: "https://example.com/",
            bgc: "black",
          },
          {
            id: "doraemon",
            name: "哆啦A梦",
            iconName: "doraemon",
            link: "https://example.com/",
            bgc: "cyan",
          },
          {
            id: "tom-and-jerry",
            name: "猫和老鼠",
            iconName: "tom",
            link: "https://example.com/",
            bgc: "secondary",
          },
        ],
      },
      {
        id: "meow-education",
        name: "深圳喵步天下教育科技有限公司",
        iconName: "pixel-cat",
        startDate: "2021-06",
        endDate: "2022-06",
        tags: [
          {
            id: "food",
            name: "美食",
            bgc: "e-commerce",
          },
          {
            id: "travel",
            name: "旅游",
            bgc: "kusano-yui",
          },
        ],
        department: "旅游攻略事业部 - 文案组",
        position: "初级文案员",
        description: "实地走访餐厅、酒店和景点，拍摄照片，撰写旅行攻略。对接商家，安排试吃、试住和商品推广合作。",
        products: [
          {
            id: "photography",
            name: "旅行拍照",
            iconName: "pet-photography",
            link: "https://example.com/",
            bgc: "vue",
          },
          {
            id: "prague-cafe",
            name: "布拉格猫咪咖啡馆",
            iconName: "cat-sale",
            link: "https://example.com/",
            bgc: "coffee",
          },
        ],
      },
    ],
  },
  projects: {
    enabled: true,
    items: [
      {
        id: "spring-cat-care",
        name: "春节期间外高桥保税区上门喂猫",
        iconName: "orange-cat",
        startDate: "2023-01",
        endDate: "2023-03",
        tags: [
          {
            id: "feeding",
            name: "喂猫",
            bgc: "react",
          },
          {
            id: "litter",
            name: "铲猫砂",
            bgc: "error-monitor",
          },
          {
            id: "play",
            name: "陪玩",
            bgc: "game",
          },
        ],
        description: "春节期间为外出的主人照看猫咪。每次上门清洗食碗、补充猫粮和饮用水，清理猫砂并带走垃圾。根据猫咪的反应安排陪玩，离开前确认窗户已关好。",
      },
      {
        id: "holiday-dog-walking",
        name: "国庆节静安区遛狗服务",
        iconName: "brown-dog",
        startDate: "2022-09",
        endDate: "2022-10",
        tags: [
          {
            id: "feeding",
            name: "喂狗",
            bgc: "orange",
          },
          {
            id: "walking",
            name: "遛狗",
            bgc: "green",
          },
        ],
        description: "按主人指定的路线遛狗，回家后补充狗粮、冻干零食和饮用水。清理散落的杂物，开窗通风，并用照片或短视频向主人反馈狗狗的状态。",
      },
      {
        id: "xinjiang",
        name: "遥远的梦：海蒂和爷爷的生活",
        iconName: "pink-flower",
        startDate: "2021-06",
        endDate: "2022-09",
        tags: [
          {
            id: "lakes",
            name: "湖泊",
            bgc: "cyan",
          },
          {
            id: "flowers",
            name: "花田",
            bgc: "yellow",
          },
        ],
        description: "以《海蒂和爷爷》里的山间生活为线索，撰写新疆旅行手记，记录沿途的湖泊、草原与小城。",
        highlights: [
          {
            id: "sayram",
            text: "赛里木湖：清晨，天鹅从湖面游过，岸边的花田一直延伸到雪山脚下。",
          },
          {
            id: "duku",
            text: "独库公路：沿途从草原驶入雪山，在攻略中提醒读者出发前确认通行时间。",
          },
          {
            id: "nalati",
            text: "那拉提草原：毡房升起炊烟，牧民弹起冬不拉，歌声传过草地。",
          },
          {
            id: "tekes",
            text: "特克斯八卦城：沿着从城中心向外延伸的街道，拍下街角的壁画。",
          },
        ],
      },
    ],
  },
  // 以下公开记录仅用于演示，发布简历前请替换为自己的贡献。
  openSourceContributions: {
    enabled: false,
    items: [
      {
        id: "typescript",
        name: "TypeScript",
        repository: "microsoft/TypeScript",
        tags: [{ id: "compiler", name: "编译器", bgc: "secondary" }],
        contributions: [
          {
            id: "const-type-parameters",
            type: "pr",
            number: 51865,
            description: "为泛型参数引入 const 修饰符，让编译器在推断类型时保留字面量信息。",
          },
          {
            id: "satisfies",
            type: "pr",
            number: 46827,
            description: "实现 satisfies 运算符，在检查类型兼容性的同时保留表达式的推断类型。",
          },
          {
            id: "variadic-tuples",
            type: "pr",
            number: 39094,
            description: "支持可变参数元组，简化了拼接元组时的类型声明。",
          },
        ],
      },
      {
        id: "react",
        name: "React",
        repository: "react/react",
        tags: [{ id: "hooks", name: "Hooks", bgc: "react" }],
        contributions: [
          {
            id: "strict-mode",
            type: "issue",
            number: 24502,
            description: "复现并报告了开发环境中启用严格模式后，useEffect 在首次挂载时执行两次的现象。",
          },
          {
            id: "hook-dependencies",
            type: "issue",
            number: 14920,
            description: "收集开发者对 exhaustive-deps 规则的反馈，重点关注 Hook 依赖检查中的误报。",
          },
          {
            id: "missing-fallback",
            type: "pr",
            number: 14068,
            description: "改写组件挂起时的报错信息，提示开发者检查 Suspense 的 fallback 配置。",
          },
        ],
      },
    ],
  },
  individualProjects: {
    enabled: false,
    items: [
      {
        id: "visit-log",
        name: "上门喂猫服务记录与照护交接清单",
        link: "https://example.com/projects/visit-log",
        linkContent: "在线预览",
      },
      {
        id: "feeding-planner",
        name: "多猫家庭每日喂食计划与食量记录表",
        link: "https://example.com/projects/feeding-planner",
        linkContent: "查看模板",
      },
      {
        id: "dog-walk-map",
        name: "社区遛狗路线与宠物友好公园地图",
        link: "https://example.com/projects/dog-walk-map",
        linkContent: "打开地图",
      },
    ],
  },
  writingAndSpeaking: {
    enabled: false,
    items: [
      {
        id: "typescript-visit-log",
        name: "技术文章：用 TypeScript 区分未填写和已完成的喂猫记录",
        iconName: "line-cat",
        linkContent: "阅读原文",
        link: "https://example.com/articles/typescript-visit-log",
      },
      {
        id: "react-care-checklist",
        name: "演讲：用 React 管理多人协作的宠物照护清单",
        iconName: "red-cat-pad",
        linkContent: "查看幻灯片",
        link: "https://example.com/talks/react-care-checklist",
      },
      {
        id: "patent",
        name: "专利：贵族猫粮系列「贵芬溶菌酶无谷猫粮」",
        iconName: "gray-cat",
        linkContent: "B0F2000000002103AD1C",
        link: "https://example.com/",
      },
    ],
  },
  skills: {
    enabled: true,
    items: [
      {
        id: "cat-feeding",
        name: "喂猫",
        level: 95,
      },
      {
        id: "dog-walking",
        name: "遛狗",
        level: 90,
      },
      {
        id: "photography",
        name: "拍照",
        level: 85,
      },
      {
        id: "play",
        name: "陪玩",
        level: 80,
      },
      {
        id: "writing",
        name: "文案",
        level: 75,
      },
      {
        id: "travel",
        name: "旅游",
        level: 70,
      },
      {
        id: "litter",
        name: "铲猫砂",
        level: 70,
      },
      {
        id: "cleaning",
        name: "清理",
        level: 70,
      },
    ],
  },
  others: {
    enabled: true,
    items: [
      {
        id: "exhibition",
        name: "展览：USHOWART《猫》公益艺术展（文明养宠主题）",
        iconName: "line-cat",
        linkContent: "长宁天山",
        link: "https://example.com/",
      },
      {
        id: "adoption-day",
        name: "志愿服务：在社区领养日为待领养的猫拍照，整理性格和生活习惯介绍。",
        iconName: "gray-cat",
      },
      {
        id: "photo-journal",
        name: "摄影作品：《窗台上的猫》",
        iconName: "pet-photography",
        linkContent: "查看相册",
        link: "https://example.com/photos/window-cats",
      },
      {
        id: "workshop",
        name: "社区活动：为第一次养猫的家庭举办新猫到家准备会。",
        iconName: "pink-flower",
        linkContent: "查看准备清单",
        link: "https://example.com/guides/bringing-a-cat-home",
      },
      {
        id: "summary",
        name: "自我总结：我习惯先了解每只猫的作息和偏好，再安排照护。遇到异常时，我会记下时间和具体表现，及时与主人沟通。",
        iconName: "red-cat-pad",
      },
    ],
  },
};
