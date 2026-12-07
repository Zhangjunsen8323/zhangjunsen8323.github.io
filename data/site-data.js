window.SITE_DATA = {
  profile: {
    name: { zh: "张俊森", en: "Junsen Zhang" },
    heroName: { zh: "张俊森 <span class=\"hero-en\">Junsen Zhang</span>", en: "Junsen Zhang <span class=\"hero-zh\">张俊森</span>" },
    email: "22671110@zju.edu.cn",
    resumePdf: "assets/Junsen_Zhang_Resume.pdf?v=20261207g",
    bio: {
      zh: [
        "浙江大学结构工程专业硕士生，研究方向聚焦于具身智能、双臂视觉-语言-动作模型（VLA）架构、轻量化世界动作模型（WAM）及面向真机系统的强化学习后训练。",
        "2026 年 7–12 月在擎仓机器人（QuicRobot）具身智能算法团队实习，参与双臂 VLA 时空协同架构与跨策略全量微调、轻量化 WAM 因果建模与跨本体迁移，并主导离线 RECAP、在线残差 RL 与多轮 HG-DAgger 真机后训练，相关工作产出 1 篇 RSS 2027 在审论文（FastForward）与 3 篇 CVPR 2027 在审论文（PaWAM、Duo 与 BiWAM）。"
      ],
      en: [
        "I am an M.Sc. student in Structural Engineering at Zhejiang University working on Embodied AI, bimanual Vision-Language-Action (VLA) architectures, lightweight World-Action Models (WAM), and reinforcement learning post-training for real robots.",
        "Previously, I was an Embodied AI Algorithm Intern at QuicRobot (Jul–Dec 2026), where I co-developed bimanual VLA spatiotemporal architectures with cross-policy full fine-tuning and lightweight causal WAMs with cross-embodiment transfer, and led real-robot post-training via offline RECAP, online residual RL, and multi-round HG-DAgger. This work resulted in one RSS 2027 submission (FastForward) and three CVPR 2027 submissions (PaWAM, Duo, and BiWAM)."
      ]
    }
  },

  demos: [
    {
      id: "desktop-soft-feeding",
      thumbVideo: "assets/demos/desktop-soft-feeding-thumb.mp4",
      fullVideo: "assets/demos/desktop-soft-feeding.mp4",
      poster: "assets/posters/desktop-soft-feeding.jpg",
      title: {
        zh: "桌面双臂 · 柔性物体分拣",
        en: "Tabletop Bimanual · Deformable Sorting"
      },
      subtitle: {
        zh: "DINOv2+DiT 双流分臂策略 · 1× 实时 · 真机盲测 90.0%（N=80）",
        en: "Dual-stream DINOv2+DiT · 1× real-time · 90.0% real-robot success (N=80)"
      }
    },
    {
      id: "desktop-rigid-feeding",
      thumbVideo: "assets/demos/desktop-rigid-feeding-thumb.mp4",
      fullVideo: "assets/demos/desktop-rigid-feeding.mp4",
      poster: "assets/posters/desktop-rigid-feeding.jpg",
      title: {
        zh: "桌面双臂 · 刚性物体分拣",
        en: "Tabletop Bimanual · Rigid Box Sorting"
      },
      subtitle: {
        zh: "DINOv2+DiT 双流分臂策略 · 1× 实时 · 全反面翻盒 10/10（整体 83.8%）",
        en: "Dual-stream DINOv2+DiT · 1× real-time · 10/10 face-down flipping (83.8% overall)"
      }
    },
    {
      id: "piperx-conveyor-4k",
      thumbVideo: "assets/demos/piperx-conveyor-4k-thumb.mp4",
      fullVideo: "assets/demos/piperx-conveyor-4k.mp4",
      poster: "assets/posters/piperx-conveyor-4k.jpg",
      title: {
        zh: "PiPER-X · 传送带连续分拣",
        en: "PiPER-X · Continuous Conveyor Sorting"
      },
      subtitle: {
        zh: "PiPER-X 双臂动态传送带 · 1× 实时 · 连续自主分拣",
        en: "PiPER-X bimanual dynamic conveyor · 1× real-time · continuous autonomous sorting"
      }
    },
    {
      id: "a1z-conveyor-1118mg",
      thumbVideo: "assets/demos/a1z-conveyor-1118mg-thumb.mp4?v=20261207e",
      fullVideo: "assets/demos/a1z-conveyor-1118mg.mp4?v=20261207e",
      poster: "assets/posters/a1z-conveyor-1118mg.jpg?v=20261207e",
      title: {
        zh: "星海图 A1Z · 刚柔混合分拣（2×）",
        en: "Galaxea A1Z · Rigid & Soft Sorting (2×)"
      },
      subtitle: {
        zh: "星海图 A1Z · 2× 加速 · 4 分 25 秒一镜到底零干预连续分拣",
        en: "Galaxea A1Z · 2× speed · 4m25s uncut zero-intervention continuous sorting"
      }
    },
    {
      id: "fold-box-rtc",
      thumbVideo: "assets/demos/fold-box-rtc-thumb.mp4",
      fullVideo: "assets/demos/fold-box-rtc.mp4",
      poster: "assets/posters/fold-box-rtc.jpg",
      title: {
        zh: "桌面双臂 · 礼盒连续折叠装箱（2×）",
        en: "Tabletop Bimanual · Continuous Box Packing (2×)"
      },
      subtitle: {
        zh: "π0.5 原生 RTC 异步推理 · 2× 加速 · 连续两轮折底、装箱、封顶零干预闭环",
        en: "π0.5 native RTC async inference · 2× speed · two consecutive zero-intervention fold-pack-seal cycles"
      }
    },
    {
      id: "fold-box-toy383",
      thumbVideo: "assets/demos/fold-box-toy383-thumb.mp4",
      fullVideo: "assets/demos/fold-box-toy383.mp4",
      poster: "assets/posters/fold-box-toy383.jpg",
      title: {
        zh: "桌面双臂 · 玩具折叠装箱",
        en: "Tabletop Bimanual · Toy Box Packing"
      },
      subtitle: {
        zh: "多轮闭环 HG-DAgger · 1× 实时 · 无干预成功率 82.5%（π0.5 达 88.9%）",
        en: "Multi-round HG-DAgger · 1× real-time · 82.5% zero-intervention (88.9% on π0.5)"
      }
    },
    {
      id: "desktop-multi-object-sort",
      thumbVideo: "assets/demos/desktop-multi-object-sort-thumb.mp4",
      fullVideo: "assets/demos/desktop-multi-object-sort.mp4",
      poster: "assets/posters/desktop-multi-object-sort.jpg",
      title: {
        zh: "桌面双臂 · 多物分类整理",
        en: "Tabletop Bimanual · Multi-Object Sorting"
      },
      subtitle: {
        zh: "无语言视觉目标 LiLa-WAM · 1× 实时 · 纸杯/胶带/笔记本三类四件零干预",
        en: "Language-free goal LiLa-WAM · 1× real-time · zero-intervention 4-item sorting"
      }
    },
    {
      id: "screw-single-hole",
      thumbVideo: "assets/demos/screw-single-hole-thumb.mp4",
      fullVideo: "assets/demos/screw-single-hole-full.mp4",
      poster: "assets/posters/screw-single-hole-thumb.jpg",
      title: {
        zh: "桌面单臂 · 精密螺栓插装",
        en: "Tabletop Single-Arm · Precision Bolt Insertion"
      },
      subtitle: {
        zh: "离线 RECAP + 底层 1.5° 死区补偿 · 1× 实时 · 成功率 15.0% → 87.5%（N=40）",
        en: "Offline RECAP + 1.5° deadband compensation · 1× real-time · 15.0% → 87.5% (N=40)"
      }
    }
  ],

  // 论文区：已公开到 arXiv 的论文使用论文 teaser 并附链接；在审论文展示方法总览图，点击可放大。
  // 排序规则：按作者顺位（3作优先）+ 投稿时间最新（RSS 2027 置顶）排列：FastForward -> PaWAM -> Duo -> BiWAM。
  publications: [
    {
      id: "fastforward",
      short: "FastForward",
      teaser: {
        thumb: "assets/figures/fastforward-arch-thumb.png",
        full: "assets/figures/fastforward-arch.png",
        alt: "FastForward overview: offline spline and prediction consistency stride selection with shared action targets across VLAs"
      },
      title: "FastForward: Faster Robot Manipulation Across VLAs with Shared Action Targets",
      authors: "Yizhi Chen, Yuqi Yang, <strong>Junsen Zhang</strong>, Yongjie Zhu, Meng Wang, Binhua Zuo",
      venue: "RSS 2027, under review"
    },
    {
      id: "pawam",
      short: "PaWAM",
      teaser: {
        thumb: "assets/figures/pawam-arch-thumb.png",
        full: "assets/figures/pawam-arch.png",
        alt: "PaWAM architecture: substage-guided and progress-aware world-action model for multi-stage manipulation"
      },
      title: "PaWAM: A Substage-Guided and Progress-Aware World-Action Model for Multi-Stage Manipulation",
      authors: "Juyue Dong, Yizhi Chen, <strong>Junsen Zhang</strong>, Binhua Zuo",
      venue: "CVPR 2027, under review"
    },
    {
      id: "duo",
      short: "Duo",
      teaser: {
        thumb: "assets/figures/duo-teaser-thumb.png",
        full: "assets/figures/duo-teaser.png",
        alt: "Duo teaser: combined vs. separate vs. Duo bimanual action generation with cross-arm attention"
      },
      title: "Duo: Towards Spatiotemporal Action Coordination in Bimanual Policies",
      authors: "Zhimu Zhou, Yuqi Yang, Yixin Lin, <strong>Junsen Zhang</strong>, Jian Zhao, Jiayu Zhong, Jiaxun Sun, Bingxin Wang, Binhua Zuo, Bo Zhao",
      venue: "arXiv 2026 · CVPR 2027, under review",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2611.32108" },
        { label: "PDF", href: "https://arxiv.org/pdf/2611.32108" }
      ]
    },
    {
      id: "biwam",
      short: "BiWAM",
      teaser: {
        thumb: "assets/figures/biwam-teaser-thumb.jpg",
        full: "assets/figures/biwam-teaser.jpg",
        alt: "BiWAM at a glance: bimanual state learning, action-conditioned consequences, and causal consequence-action interaction"
      },
      title: "BiWAM: A Lightweight Bimanual World-Action Model with Causal Interaction Modeling",
      authors: "Hongming Fu, Yuqi Yang, Zhimu Zhou, <strong>Junsen Zhang</strong>, Yixin Lin, Binhua Zuo, Bo Zhao",
      venue: "arXiv 2026 · CVPR 2027, under review",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2612.01138" },
        { label: "PDF", href: "https://arxiv.org/pdf/2612.01138" }
      ]
    }
  ],

  work: [
    {
      title: {
        zh: "双臂 VLA 时空协同架构",
        en: "Bimanual VLA Spatiotemporal Coordination"
      },
      desc: {
        zh: "定位 FLOWER 跨臂门控退化，参与设计物理分臂（7+7）独立 Token 与对称块因果掩码，并将协同机制迁移至 π0.5 全量微调（RoboTwin 67.37%、RoboDojo +44.6%）；主导双流 DINOv2+DiT 真机落地，柔/刚性分拣达 90.0% / 83.8%。",
        en: "Diagnosed cross-arm gating degradation in FLOWER and co-designed arm-wise (7+7) action tokens with symmetric block-causal masking, transferring it to full fine-tuning on π0.5 (67.37% on RoboTwin, +44.6% on RoboDojo) and dual-stream DINOv2+DiT real-robot sorting (90.0% deformable / 83.8% rigid)."
      },
      meta: "π0.5 · FLOWER · DINOv2+DiT · Flow Matching"
    },
    {
      title: {
        zh: "轻量化世界动作模型（WAM）",
        en: "Lightweight World-Action Models (WAM)"
      },
      desc: {
        zh: "参与研发 BiWAM 动作-结果交错因果掩码与 PaWAM 进度感知潜特征前瞻架构，以梯度预检跳过解决训练崩溃；BiWAM 在 RoboTwin 达 60.24%（单臂迁移 LIBERO-Plus 63.29%），0.5B PaWAM 柔性分拣 72.5% 且时延仅为 π0.5 的 28%。",
        en: "Co-developed BiWAM's action-outcome interleaved masking and PaWAM's progress-aware latent prediction while resolving training collapse via gradient prechecks. BiWAM reaches 60.24% on RoboTwin (63.29% on single-arm LIBERO-Plus), and 0.5B PaWAM achieves 72.5% deformable sorting at 28% of π0.5's latency."
      },
      meta: "BiWAM · PaWAM · RoboTwin · LIBERO-Plus"
    },
    {
      title: {
        zh: "RL 与闭环模仿学习后训练",
        en: "RL & Closed-Loop Imitation Post-Training"
      },
      desc: {
        zh: "构建 Two-Hot 价值网离线 RECAP 与速度条件 CFG（精密插装 15.0%→87.5%，翻面分拣 540 件/h）；设计 256D DINOv2 状态表征 TD3+BC 在线残差 RL（吞吐 +68.9%）；结合空间池化历史帧与多轮 HG-DAgger，长程折盒提至 82.5%（π0.5 达 88.9%）。",
        en: "Built Two-Hot offline RECAP with speed-conditioned CFG (precision insertion 15.0% → 87.5%, 540 pkg/h sorting), 256D frozen-DINOv2 TD3+BC online residual RL (+68.9% peak throughput), and spatially pooled observation history with multi-round HG-DAgger lifting long-horizon box packing to 82.5% (88.9% on π0.5)."
      },
      meta: "RECAP · TD3+BC · HG-DAgger · CFG"
    },
    {
      title: {
        zh: "跨架构 VLA 离线动作加速",
        en: "Model-Agnostic Offline VLA Acceleration"
      },
      desc: {
        zh: "参与提出保留全量观测的离线共享变步长监督框架 FastForward，联合局部三次 B 样条几何/夹爪约束与轻量 ACT 跨视角预测一致性实现零推理开销加速；零改源码适配 12 组异构 VLA 与 BAKU，RoboTwin 中位提速 1.45× 且终局成功率 +2.9pp。",
        en: "Co-developed FastForward, a model-agnostic offline variable-stride supervision framework combining local cubic B-spline/gripper bounds with lightweight ACT cross-view prediction consistency for zero-overhead speedup. Transfers without architectural changes across 12 VLA configs and BAKU (1.45× median speedup, +2.9pp terminal success on RoboTwin)."
      },
      meta: "FastForward · B-Spline · ACT Consistency · Cross-VLA"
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
        zh: "<strong>浙江大学（985）</strong> · 结构工程 · 硕士",
        en: "<strong>Zhejiang University</strong> · M.Sc. in Structural Engineering"
      }
    },
    {
      period: "2022.09 – 2026.06",
      detail: {
        zh: "<strong>福州大学（211）</strong> · 土木工程 · 学士",
        en: "<strong>Fuzhou University</strong> · B.Eng. in Civil Engineering"
      }
    }
  ],

  ui: {
    zh: {
      nav: { demos: "真机演示", pubs: "学术论文", work: "代表工作", exp: "经历" },
      navResume: "简历 PDF",
      cvLabel: "简历 / CV (PDF)",
      emailLabel: "22671110@zju.edu.cn",
      secDemosTitle: "真机演示",
      secPubTitle: "学术论文",
      secWorkTitle: "代表工作",
      secExpTitle: "教育与经历"
    },
    en: {
      nav: { demos: "Highlights", pubs: "Publications", work: "Work", exp: "Experience" },
      navResume: "CV (PDF)",
      cvLabel: "CV (PDF)",
      emailLabel: "22671110@zju.edu.cn",
      secDemosTitle: "Highlights",
      secPubTitle: "Publications",
      secWorkTitle: "Selected Work",
      secExpTitle: "Experience & Education"
    }
  }
};
