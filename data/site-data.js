window.SITE_DATA = {
  profile: {
    name: { zh: "张俊森", en: "Junsen Zhang" },
    heroName: { zh: "张俊森 <span class=\"hero-en\">Junsen Zhang</span>", en: "Junsen Zhang <span class=\"hero-zh\">张俊森</span>" },
    email: "22671110@zju.edu.cn",
    resumePdf: "assets/Junsen_Zhang_Resume.pdf?v=20261216a",
    bio: {
      zh: [
        "我是浙江大学硕士研究生，研究方向包括真机策略后训练、双臂操作和视觉语言动作模型（VLA）。",
        "2026 年 6 月至 12 月，我在擎仓机器人（QuicRobot）实习，与带教工程师共同负责双臂供包算法研发。我参与了基础模型选型、自研双臂 DiT 的架构迭代、真机部署和后训练。我们还将自研 DiT 应用于折盒装箱和螺丝插装。"
      ],
      en: [
        "I’m a master’s student at Zhejiang University. I work on policy post-training for real robots, bimanual manipulation, and vision-language-action models (VLAs).",
        "During my internship at QuicRobot from June to December 2026, my mentor and I developed the policies for a two-arm parcel feeding system. I worked on model selection, the design of our bimanual DiT, deployment, and post-training on real robots. We also adapted our DiT to box packing and screw insertion."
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
        zh: "双臂供包 · 软包翻面",
        en: "Bimanual · Flipping Bags"
      },
      subtitle: {
        zh: "1× 原速 · 双臂配合推送、翻转软包，将面单朝上的包裹送出",
        en: "1× real time · The arms slide and flip soft parcels to deliver them label-side up."
      }
    },
    {
      id: "desktop-rigid-feeding",
      thumbVideo: "assets/demos/desktop-rigid-feeding-thumb.mp4",
      fullVideo: "assets/demos/desktop-rigid-feeding.mp4",
      poster: "assets/posters/desktop-rigid-feeding.jpg",
      title: {
        zh: "双臂供包 · 硬包翻面",
        en: "Bimanual · Flipping Boxes"
      },
      subtitle: {
        zh: "1× 原速 · 一只手臂推送纸箱，另一只手臂配合翻面并送出",
        en: "1× real time · One arm pushes the box into position and the other helps flip and transfer it."
      }
    },
    {
      id: "a1z-conveyor-1118mg",
      thumbVideo: "assets/demos/a1z-conveyor-1118mg-thumb.mp4?v=20261207e",
      fullVideo: "assets/demos/a1z-conveyor-1118mg.mp4?v=20261207e",
      poster: "assets/posters/a1z-conveyor-1118mg.jpg?v=20261207e",
      title: {
        zh: "星海图 A1Z · 软硬包混合供包（2×）",
        en: "Galaxea A1Z · Mixed Parcels (2×)"
      },
      subtitle: {
        zh: "2× 播放 · 连续处理软包和纸箱，原始录制时长 4 分 25 秒",
        en: "2× playback · A continuous run with bags and boxes, recorded over 4 min 25 sec."
      }
    },
    {
      id: "fold-box-rtc",
      thumbVideo: "assets/demos/fold-box-rtc-thumb.mp4",
      fullVideo: "assets/demos/fold-box-rtc.mp4",
      poster: "assets/posters/fold-box-rtc.jpg",
      title: {
        zh: "桌面双臂 · 连续折盒装箱（2×）",
        en: "Bimanual · Box Packing (2×)"
      },
      subtitle: {
        zh: "2× 播放 · π0.5 搭配 RTC 异步推理，连续两轮完成折底、装箱和合盖",
        en: "2× playback · With asynchronous RTC inference, π0.5 folds, fills, and closes two boxes in succession."
      }
    },
    {
      id: "fold-box-two-items",
      thumbVideo: "assets/demos/fold-box-two-items-thumb.mp4",
      fullVideo: "assets/demos/fold-box-two-items.mp4?v=20261216c",
      poster: "assets/posters/fold-box-two-items.jpg",
      title: {
        zh: "双臂折盒装箱 · 两件物品",
        en: "Bimanual · Packing Two Items"
      },
      subtitle: {
        zh: "1× 原速片段 · 无人工接管。双臂撑开纸箱并折好箱底，左臂扶箱，右臂依次装入两件物品，随后双臂折下箱盖并移走纸箱。",
        en: "1× real time · Excerpt from a run without human intervention. The arms open the box and fold its base. The left arm steadies the box while the right loads two items. Both arms then fold the flaps down and slide the box aside."
      }
    },
    {
      id: "fold-box-toy383",
      thumbVideo: "assets/demos/fold-box-toy383-thumb.mp4",
      fullVideo: "assets/demos/fold-box-toy383.mp4",
      poster: "assets/posters/fold-box-toy383.jpg",
      title: {
        zh: "桌面双臂 · 玩具装箱",
        en: "Bimanual · Packing a Toy"
      },
      subtitle: {
        zh: "1× 原速 · 双臂撑开纸箱、放入玩具，再折叠箱盖",
        en: "1× real time · The arms open a box, place the toy inside, and fold the flaps shut."
      }
    },
    {
      id: "piperx-conveyor-4k",
      thumbVideo: "assets/demos/piperx-conveyor-4k-thumb.mp4",
      fullVideo: "assets/demos/piperx-conveyor-4k.mp4",
      poster: "assets/posters/piperx-conveyor-4k.jpg",
      title: {
        zh: "PiPER-X · 传送带连续供包",
        en: "PiPER-X · Conveyor Feeding"
      },
      subtitle: {
        zh: "1× 原速 · 双臂连续处理软包，将包裹送上传送带",
        en: "1× real time · The two arms feed soft parcels onto a moving conveyor."
      }
    },
    {
      id: "desktop-multi-object-sort",
      thumbVideo: "assets/demos/desktop-multi-object-sort-thumb.mp4",
      fullVideo: "assets/demos/desktop-multi-object-sort.mp4",
      poster: "assets/posters/desktop-multi-object-sort.jpg",
      title: {
        zh: "桌面双臂 · 多物分类整理",
        en: "Bimanual · Object Sorting"
      },
      subtitle: {
        zh: "1× 原速 · LiLa-WAM 根据视觉目标，将纸杯、胶带和笔记本分别放到指定区域",
        en: "1× real time · LiLa-WAM uses a visual goal to sort a cup, tape rolls, and a notebook into separate areas."
      }
    },
    {
      id: "screw-single-hole",
      thumbVideo: "assets/demos/screw-single-hole-thumb.mp4",
      fullVideo: "assets/demos/screw-single-hole-full.mp4",
      poster: "assets/posters/screw-single-hole-thumb.jpg",
      title: {
        zh: "桌面单臂 · 螺丝插装",
        en: "Single Arm · Screw Insertion"
      },
      subtitle: {
        zh: "1× 原速 · 双视角展示单臂夹取螺丝、对准孔位并插入的过程",
        en: "1× real time · Two camera views show the arm picking up a screw, aligning it with the hole, and inserting it."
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
        zh: "双臂供包与在线残差强化学习",
        en: "Online Residual RL for Parcel Feeding"
      },
      desc: {
        zh: "右臂放下包裹时，左臂已在推送下一件。我让残差策略微调双臂动作，每送达一件就记录奖励，回合继续。真机首次翻面成功率从 83% 提升至 92%，全时段有效吞吐提升 14.6%。",
        en: "As the right arm releases a parcel, the left is already pushing the next one. I rewarded each delivery without ending the episode and trained a residual policy to adjust both arms’ actions. First-attempt flip success rose from 83% to 92%, and effective throughput over the full test period increased by 14.6%."
      },
      meta: "Bimanual DiT · Residual RL"
    },
    {
      title: {
        zh: "螺丝插装与离线后训练",
        en: "Offline Post-Training for Screw Insertion"
      },
      desc: {
        zh: "对孔时，第二关节约 0.56° 的微调指令低于 1.5° 的响应阈值。我用同一批轨迹对比 RECAP 式微调和筛选式 BC，最终采用筛选式 BC，并调整关节控制死区。迭代前后，真机单颗完全入孔率从 15% 提升至 87.5%。",
        en: "During alignment, joint 2 received corrections of about 0.56°, below its 1.5° response threshold. I compared RECAP-style fine-tuning with filtered behavior cloning on the same trajectories. After adopting filtered BC and adjusting the controller deadband, full insertion success per screw rose from 15% to 87.5%."
      },
      meta: "Single-arm DiT · Filtered BC"
    },
    {
      title: {
        zh: "折盒装箱与 HG-DAgger 纠偏",
        en: "Learning from Corrections in Box Packing"
      },
      desc: {
        zh: "我让双臂策略结合过去 5 秒的画面区分撑箱、装入和合盖阶段，将 124 段真机纠偏数据与原始示教混合训练。对于人机交接的动作块，只监督人工操作段。真机全程自主完成率从 25% 提升至 80%。",
        en: "I used five seconds of visual history to distinguish opening, filling, and closing a box. I mixed 124 correction segments with the original demonstrations. In action chunks spanning a handover, only human actions contributed to the loss. Fully autonomous completion rose from 25% to 80% on the robot."
      },
      meta: "DINO-DiT · HG-DAgger"
    },
    {
      title: {
        zh: "Duo · 双臂动作协同建模",
        en: "Duo · Coordinating Two Arms"
      },
      desc: {
        zh: "从供包原型出发，我们将左右臂分别编码，再用共享动作头联合去噪。Duo 在 RoboTwin 2.0 仿真中的平均成功率为 62.70%，比原版 FLOWER 高 12.55 个百分点。每个时间步都用两个 Token 时，按左右臂分组比按关节和夹爪分组高 2.56 个百分点。",
        en: "Building on our parcel feeding prototype, we encoded each arm separately and denoised both arms’ actions with a shared head. Duo averaged 62.70% success in RoboTwin 2.0, 12.55 percentage points above FLOWER. With two tokens per step, grouping by arm beat grouping by joints and grippers by 2.56 points."
      },
      meta: "Duo · FLOWER · RoboTwin 2.0"
    },
    {
      title: {
        zh: "FastForward · 跨架构 VLA 动作提速",
        en: "FastForward · Faster Manipulation Across VLAs"
      },
      desc: {
        zh: "我们保留全部示教观测，离线调整动作采样间隔，供不同 VLA 复用。真机评测覆盖 3 个任务、8 个模型。原版和加速版都成功的测试中，平均执行时间缩短 26%。两版全量成功率分别为 68% 和 71%。",
        en: "We kept every demonstration frame and varied the action sampling intervals offline so different VLAs could share the same targets. Across 3 real-world tasks and 8 models, execution took 26% less time on average in trials where both versions succeeded. Overall success was 68% for the originals and 71% for the accelerated versions."
      },
      meta: "FastForward · Shared Action Targets"
    },
    {
      title: {
        zh: "世界动作模型中的状态与进度预测",
        en: "Predicting Future States and Task Progress"
      },
      desc: {
        zh: "在 BiWAM 中，我们只让后续动作使用预测的视觉特征，RoboTwin 2.0 平均成功率从双向交互的 56.85% 提升至 60.24%。在 PaWAM 中，我提出复用策略特征判断阶段是否完成。真机折盒装箱时，PaWAM 与 π0.5 成功率均为 80%，前者单次推理延迟为后者的 28%。",
        en: "In BiWAM, passing predicted visual features only to later actions raised mean success on RoboTwin 2.0 from 56.85% with bidirectional interaction to 60.24%. For PaWAM, I proposed reusing policy features to detect stage completion. In real box packing, PaWAM and π0.5 both achieved 80% success. PaWAM took 28% as long per inference."
      },
      meta: "BiWAM · PaWAM"
    }
  ],

  experience: [
    {
      period: "2026.06 – 2026.12",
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
      nav: { demos: "Robot Demos", pubs: "Publications", work: "Work", exp: "Experience" },
      navResume: "CV (PDF)",
      cvLabel: "CV (PDF)",
      emailLabel: "22671110@zju.edu.cn",
      secDemosTitle: "Robot Demos",
      secPubTitle: "Publications",
      secWorkTitle: "Selected Work",
      secExpTitle: "Experience & Education"
    }
  }
};
