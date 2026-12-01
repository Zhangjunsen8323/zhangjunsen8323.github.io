window.SITE_DATA = {
  profile: {
    name: { zh: "张俊森", en: "Junsen Zhang" },
    heroName: { zh: "张俊森 <span class=\"hero-en\">Junsen Zhang</span>", en: "Junsen Zhang <span class=\"hero-zh\">张俊森</span>" },
    email: "zhangjunsen8323@163.com",
    wechat: "Sen18650538323",
    resumePdf: "assets/Junsen_Zhang_Resume.pdf",
    bio: {
      zh: [
        "我目前是浙江大学结构工程专业硕士生，研究兴趣聚焦于具身智能、双臂视觉-语言-动作模型（VLA）、世界动作模型（WAM）以及面向真实机器人系统的在线与离线强化学习。",
        "我曾在擎仓机器人（QuicRobot）具身智能算法团队实习，负责双臂快递供包策略演进与 Data Scaling、在线残差强化学习节拍优化、长程多阶段操作与精密装配泛化，以及跨机统一推理框架与高并发仿真评测工程，相关工作产出 3 篇 CVPR 2027 投稿论文（PaWAM、Duo 与 BiWAM）。"
      ],
      en: [
        "I am an M.Sc. student at Zhejiang University working on Embodied AI, bimanual Vision-Language-Action (VLA) policies, World-Action Models (WAM), and real-robot reinforcement learning.",
        "Previously, I was an Embodied AI Algorithm Intern at QuicRobot, where I worked on bimanual parcel induction policy scaling, online residual RL throughput optimization, long-horizon and precision manipulation generalization, and unified inference & simulation infrastructure. My work contributes to three CVPR 2027 submissions (PaWAM, Duo, and BiWAM)."
      ]
    }
  },

  demos: [
    {
      id: "desktop-soft-feeding",
      thumbVideo: "assets/demos/desktop-soft-feeding.mp4",
      fullVideo: "assets/demos/desktop-soft-feeding.mp4",
      poster: "assets/posters/desktop-soft-feeding.jpg",
      title: {
        zh: "桌面静态双臂快递供包",
        en: "Tabletop Bimanual Parcel Feeding"
      }
    },
    {
      id: "piperx-conveyor-4k",
      thumbVideo: "assets/demos/piperx-conveyor-4k.mp4",
      fullVideo: "assets/demos/piperx-conveyor-4k.mp4",
      poster: "assets/posters/piperx-conveyor-4k.jpg",
      title: {
        zh: "PiPER-X 传送带双臂供包",
        en: "PiPER-X Conveyor Parcel Feeding"
      }
    },
    {
      id: "a1z-conveyor-1118mg",
      thumbVideo: "assets/demos/a1z-conveyor-1118mg.mp4",
      fullVideo: "assets/demos/a1z-conveyor-1118mg.mp4",
      poster: "assets/posters/a1z-conveyor-1118mg.jpg",
      title: {
        zh: "星海图 A1Z 双传送带混流供包",
        en: "Galaxea A1Z Dual-Conveyor Mixed Feeding"
      }
    },
    {
      id: "fold-box-bottle",
      thumbVideo: "assets/demos/fold-box-bottle.mp4",
      fullVideo: "assets/demos/fold-box-bottle.mp4",
      poster: "assets/posters/fold-box-bottle.jpg",
      title: {
        zh: "双臂折盒与水瓶装箱",
        en: "Bimanual Box Folding & Bottle Packing"
      }
    },
    {
      id: "fold-box-toy383",
      thumbVideo: "assets/demos/fold-box-toy383.mp4",
      fullVideo: "assets/demos/fold-box-toy383.mp4",
      poster: "assets/posters/fold-box-toy383.jpg",
      title: {
        zh: "双臂折盒与玩偶装箱",
        en: "Bimanual Box Folding & Toy Packing"
      }
    },
    {
      id: "screw-single-hole",
      thumbVideo: "assets/demos/screw-single-hole-thumb.mp4",
      fullVideo: "assets/demos/screw-single-hole-full.mp4",
      poster: "assets/posters/screw-single-hole-thumb.jpg",
      title: {
        zh: "单臂精密插螺丝入孔",
        en: "Single-Arm Precision Screw Insertion"
      }
    }
  ],

  publications: [
    {
      id: "pawam",
      mediaType: "image",
      mediaSrc: "assets/figures/pawam-arch.png",
      title: "PaWAM: A Substage-Guided and Progress-Aware World-Action Model for Multi-Stage Manipulation",
      authors: "Juyue Dong, Yizhi Chen, <strong>Junsen Zhang</strong>, Binhua Zuo",
      venue: "CVPR 2027 Submission (Under Review)"
    },
    {
      id: "duo",
      mediaType: "image",
      mediaSrc: "assets/figures/duo-arch.png",
      title: "Duo: Towards Spatiotemporal Action Coordination in Bimanual Policies",
      authors: "Zhimu Zhou, Yuqi Yang, Yixin Lin, <strong>Junsen Zhang</strong>, Jian Zhao, Jiayu Zhong, Jiaxun Sun, Bingxin Wang, Binhua Zuo, Bo Zhao",
      venue: "CVPR 2027 Submission (Under Review)"
    },
    {
      id: "biwam",
      mediaType: "image",
      mediaSrc: "assets/figures/biwam-arch.png",
      title: "BiWAM: A Lightweight Bimanual World-Action Model with Causal Interaction Modeling",
      authors: "Hongming Fu, Yuqi Yang, Zhimu Zhou, <strong>Junsen Zhang</strong>, Yixin Lin, Binhua Zuo, Bo Zhao",
      venue: "CVPR 2027 Submission (Under Review)"
    }
  ],

  work: [
    {
      title: {
        zh: "双臂供包策略与 Data Scaling",
        en: "Bimanual Policies & Real-Robot Scaling"
      },
      desc: {
        zh: "参与双流 DINO-DiT（跨臂注意力、增量动作块、RTC 闭环）与共享主干 FLOWER 改造，PiPER-X 80 次盲测软包达 90.0%、硬包 83.8%；独立完成硬包 2h–32h 无泄漏切分与 400 次真机盲测，32h 档双流架构升至 72.5%、单包耗时由 36.2s 降至 23.1s。",
        en: "Contributed to Dual-Stream DINO-DiT (cross-arm attention, delta action chunks, RTC alignment) and shared-backbone FLOWER (90.0% soft / 83.8% rigid over 80 blind trials); led leak-free 2h–32h splits and 400 real-robot trials, lifting 32h success to 72.5% and cutting cycle time from 36.2s to 23.1s."
      },
      meta: "DINOv2 + DiT · FLOWER · π0.5 · PiPER-X"
    },
    {
      title: {
        zh: "在线残差 RL 与精密插螺丝优化",
        en: "Online Residual RL & Screw Insertion"
      },
      desc: {
        zh: "通过 B-spline 时间规整与速度条件引导将软包离线执行提至 333 包/h（短段峰值 638 包/h），进一步设计 256D RL Token 双频残差策略（Smoothstep + TD3+BC）将在线有效节拍提升 +68.9%；将单臂 DINO-DiT 拓展至插螺丝并解除固件 1.5° 死区，40 次入孔评测由 15.0%（6/40）提至 87.5%（35/40）。",
        en: "Lifted offline parcel feeding to 333 pkg/h (638 pkg/h burst) via B-spline time-warping and speed conditioning, and improved online effective tempo by +68.9% with a dual-rate 256D RL token Smoothstep TD3+BC controller. Extended single-arm DINO-DiT to screw insertion, eliminating a 1.5° firmware deadband to lift 40-trial success from 15.0% (6/40) to 87.5% (35/40)."
      },
      meta: "TD3+BC · RL Token · RECAP · Dual-CFG"
    },
    {
      title: {
        zh: "跨任务泛化与世界模型（WAM）消融",
        en: "Cross-Task Generalization & WAM Ablations"
      },
      desc: {
        zh: "将 DINO-DiT 拓展至折盒装玩偶，多帧历史网格与 HG-DAgger 迭代将无干预成功率由 30% 升至 82.5%，并负责 PaWAM 真机评测（80.0%）；在 RoboTwin 2.0 完成 BiWAM 8 组消融（主干 60.24%，零 LR 预检排查梯度爆炸恢复 9.97%→57.80%），并将双臂架构移植至单臂 LIBERO-Plus 零样本扰动集（63.29%）。",
        en: "Scaled DINO-DiT to long-horizon box folding via multi-frame history grids and HG-DAgger (30% to 82.5% zero-intervention) and evaluated PaWAM (80.0%). Completed 8 BiWAM ablations on RoboTwin 2.0 (60.24% full, recovering a gradient-exploding variant from 9.97% to 57.80%) and ported the architecture to single-arm LIBERO-Plus (63.29%)."
      },
      meta: "HG-DAgger · PaWAM · BiWAM · LIBERO-Plus"
    },
    {
      title: {
        zh: "真机统一推理框架与仿真评测工程",
        en: "Unified Inference & Simulation Infra"
      },
      desc: {
        zh: "参与构建真机统一推理框架，实现 π0.5 / FLOWER / DINO-DiT 依赖隔离、YAML 配置切换与多级安全预检，并通过冻结输入对照排查跨机推理时延退化；修复 RoboDojo 日志管道死锁与容器多卡 EGL 渲染崩溃，并参与完成 RoboTwin / RoboDojo / LIBERO 三大基准超 10 万集仿真评测。",
        en: "Co-built a unified real-robot inference framework with dependency isolation, YAML policy switching, multi-stage safety prechecks, and frozen-input latency debugging across heterogeneous machines. Fixed RoboDojo pipe deadlocks and multi-GPU EGL rendering crashes, supporting 100k+ simulation evaluation episodes."
      },
      meta: "PyTorch · YAML · MuJoCo · RoboTwin · RoboDojo"
    }
  ],

  experience: [
    {
      period: "2026.07 – 2026.12",
      detail: {
        zh: "<strong>擎仓机器人（QuicRobot）</strong> · 具身智能算法实习生",
        en: "<strong>QuicRobot</strong> · Embodied AI Algorithm Intern"
      }
    },
    {
      period: { zh: "2026.09 – 至今", en: "2026.09 – Present" },
      detail: {
        zh: "<strong>浙江大学 Hello World RoboMaster 战队</strong> · 算法组队员",
        en: "<strong>ZJU Hello World RoboMaster Team</strong> · Algorithm Member"
      }
    },
    {
      period: "2026.09 – 2029.06",
      detail: {
        zh: "<strong>浙江大学</strong> · 结构工程（硕士）",
        en: "<strong>Zhejiang University</strong> · M.Sc. in Structural Engineering"
      }
    },
    {
      period: "2022.09 – 2026.06",
      detail: {
        zh: "<strong>福州大学</strong> · 土木工程（工学学士）",
        en: "<strong>Fuzhou University</strong> · B.Eng. in Civil Engineering"
      }
    }
  ],

  ui: {
    zh: {
      nav: { demos: "真机演示", pubs: "学术论文", work: "代表工作", exp: "经历" },
      navResume: "简历 PDF",
      cvLabel: "简历 / CV (PDF)",
      emailLabel: "zhangjunsen8323@163.com",
      wechatLabel: "WeChat: Sen18650538323",
      wechatCopied: "✓ 已复制 Sen18650538323",
      secDemosTitle: "真机演示",
      secPubTitle: "学术论文",
      secWorkTitle: "代表工作",
      secExpTitle: "教育与经历"
    },
    en: {
      nav: { demos: "Highlights", pubs: "Publications", work: "Work", exp: "Experience" },
      navResume: "CV (PDF)",
      cvLabel: "CV (PDF)",
      emailLabel: "Email",
      wechatLabel: "WeChat: Sen18650538323",
      wechatCopied: "✓ Copied Sen18650538323",
      secDemosTitle: "Highlights",
      secPubTitle: "Publications",
      secWorkTitle: "Selected Work",
      secExpTitle: "Experience & Education"
    }
  }
};
