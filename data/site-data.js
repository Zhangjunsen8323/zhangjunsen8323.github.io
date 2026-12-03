window.SITE_DATA = {
  profile: {
    name: { zh: "张俊森", en: "Junsen Zhang" },
    heroName: { zh: "张俊森 <span class=\"hero-en\">Junsen Zhang</span>", en: "Junsen Zhang <span class=\"hero-zh\">张俊森</span>" },
    email: "22671110@zju.edu.cn",
    wechat: "Sen18650538323",
    resumePdf: "assets/Junsen_Zhang_Resume.pdf?v=20261203f",
    bio: {
      zh: [
        "我目前是浙江大学结构工程专业硕士生，研究兴趣聚焦于具身智能、双臂视觉-语言-动作模型（VLA）架构、轻量化世界动作模型（WAM）以及面向真实机器人系统的离线与在线强化学习后训练。",
        "我曾在擎仓机器人（QuicRobot）具身智能算法团队实习，聚焦双臂 VLA 统一时空架构重构与多基座全量后训练、WAM 因果交互建模与跨构型迁移，以及离线 RECAP、在线时空双残差 RL 与多轮闭环 HG-DAgger 优化，相关工作产出 3 篇 CVPR 2027 在审论文（PaWAM、Duo 与 BiWAM）。"
      ],
      en: [
        "I am an M.Sc. student at Zhejiang University working on Embodied AI, bimanual Vision-Language-Action (VLA) architectures, lightweight World-Action Models (WAM), and offline/online reinforcement learning post-training for real robots.",
        "Previously, I was an Embodied AI Algorithm Intern at QuicRobot, focusing on unified bimanual VLA spatiotemporal architecture design and full fine-tuning, causal WAM modeling and cross-embodiment transfer, and closed-loop post-training via offline RECAP, online spatiotemporal residual RL, and HG-DAgger. My work contributes to three CVPR 2027 submissions (PaWAM, Duo, and BiWAM)."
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
        zh: "桌面双臂柔性/刚性物体分拣",
        en: "Tabletop Bimanual Deformable & Rigid Sorting"
      }
    },
    {
      id: "piperx-conveyor-4k",
      thumbVideo: "assets/demos/piperx-conveyor-4k.mp4",
      fullVideo: "assets/demos/piperx-conveyor-4k.mp4",
      poster: "assets/posters/piperx-conveyor-4k.jpg",
      title: {
        zh: "PiPER-X 动态传送带双臂连续分拣",
        en: "PiPER-X Dynamic Conveyor Bimanual Sorting"
      }
    },
    {
      id: "a1z-conveyor-1118mg",
      thumbVideo: "assets/demos/a1z-conveyor-1118mg-thumb.mp4",
      fullVideo: "assets/demos/a1z-conveyor-1118mg.mp4",
      poster: "assets/posters/a1z-conveyor-1118mg.jpg",
      title: {
        zh: "星海图 A1Z 跨构型硬软包一镜到底连续分拣（2× 加速）",
        en: "Galaxea A1Z Rigid & Soft Parcel Uncut Continuous Sorting (2×)"
      }
    },
    {
      id: "a1z-100parcel-allflipped",
      thumbVideo: "assets/demos/a1z-100parcel-allflipped-thumb.mp4",
      fullVideo: "assets/demos/a1z-100parcel-allflipped.mp4",
      poster: "assets/posters/a1z-100parcel-allflipped.jpg",
      title: {
        zh: "星海图 A1Z 100 包全反面 11 分钟长测节选（2×）",
        en: "Galaxea A1Z 11-Min 100-Parcel Run Excerpt (2×)"
      }
    },
    {
      id: "fold-box-bottle",
      thumbVideo: "assets/demos/fold-box-bottle.mp4",
      fullVideo: "assets/demos/fold-box-bottle.mp4",
      poster: "assets/posters/fold-box-bottle.jpg",
      title: {
        zh: "双臂长程折盒与多物体顺序装箱",
        en: "Long-Horizon Box Folding & Sequential Multi-Object Packing"
      }
    },
    {
      id: "fold-box-toy383",
      thumbVideo: "assets/demos/fold-box-toy383.mp4",
      fullVideo: "assets/demos/fold-box-toy383.mp4",
      poster: "assets/posters/fold-box-toy383.jpg",
      title: {
        zh: "双臂长程折叠装箱（无干预闭环）",
        en: "Zero-Intervention Long-Horizon Box Folding & Packing"
      }
    },
    {
      id: "screw-single-hole",
      thumbVideo: "assets/demos/screw-single-hole-thumb.mp4",
      fullVideo: "assets/demos/screw-single-hole-full.mp4",
      poster: "assets/posters/screw-single-hole-thumb.jpg",
      title: {
        zh: "单臂接触密集精密插装",
        en: "Contact-Rich Single-Arm Precision Insertion"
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
      venue: "CVPR 2027, under review"
    },
    {
      id: "duo",
      mediaType: "image",
      mediaSrc: "assets/figures/duo-arch.png",
      title: "Duo: Towards Spatiotemporal Action Coordination in Bimanual Policies",
      authors: "Zhimu Zhou, Yuqi Yang, Yixin Lin, <strong>Junsen Zhang</strong>, Jian Zhao, Jiayu Zhong, Jiaxun Sun, Bingxin Wang, Binhua Zuo, Bo Zhao",
      venue: "CVPR 2027, under review"
    },
    {
      id: "biwam",
      mediaType: "image",
      mediaSrc: "assets/figures/biwam-arch.png",
      title: "BiWAM: A Lightweight Bimanual World-Action Model with Causal Interaction Modeling",
      authors: "Hongming Fu, Yuqi Yang, Zhimu Zhou, <strong>Junsen Zhang</strong>, Yixin Lin, Binhua Zuo, Bo Zhao",
      venue: "CVPR 2027, under review"
    }
  ],

  work: [
    {
      title: {
        zh: "双臂 VLA 统一时空架构与后训练",
        en: "Unified Bimanual VLA Architecture & Post-Training"
      },
      desc: {
        zh: "定位 FLOWER 双流跨臂门控塌缩掉点（50.15%→47.46%），基于共享 VLM + Flow Matching 将 14D 动作拆为左右臂独立 Token（7+7）并设计对称块因果掩码，经 5 档粒度-算力消融将 RoboTwin 提至 62.70%、RoboDojo 综合分由 4.89 提至 7.07（+44.6%）；解冻 VLM 全量微调迁移至 π0.5，使 RoboTwin 由 58.35% 提至 67.37%；拓展双流跨臂 DINOv2+DiT，真机柔性/刚性物体分拣达 90.0% / 83.8%。",
        en: "Diagnosed cross-arm gating collapse in FLOWER (50.15%→47.46%) and restructured a shared VLM + Flow Matching backbone with split left/right arm tokens (7+7) and symmetric block-causal masking, reaching 62.70% on RoboTwin and lifting RoboDojo score from 4.89 to 7.07 (+44.6%) via 5-granularity FLOPs ablations. Full VLM fine-tuning lifted π0.5 from 58.35% to 67.37% on RoboTwin; extended dual-stream DINOv2+DiT to 90.0% deformable and 83.8% rigid real-robot sorting."
      },
      meta: "π0.5 · FLOWER · DINOv2+DiT · Flow Matching"
    },
    {
      title: {
        zh: "轻量化世界动作模型（WAM）与跨构型迁移",
        en: "Lightweight World-Action Models & Cross-Embodiment Transfer"
      },
      desc: {
        zh: "BiWAM 以反事实消融排除侧枝 JEPA，内嵌末端 ROI 池化与动作-后果交错因果掩码，经零 LR 梯度预检与尖峰熔断解决训练崩溃后 RoboTwin 达 60.24%（抗扰较基线 +11.54pp），无填充单臂重构迁移 LIBERO-Plus 零样本抗扰达 63.29%；PaWAM 按 B 样条速率分段并融合无泄漏 Progress Query 与 2 步未来潜特征预测，0.5B 单流模型真机柔性分拣由同量级基线 22.5% 提至 72.5%（与 π0.5 的 71.3% 持平）且同卡时延仅为其 28%，长程折叠装箱达 80.0%（支持扰动回退）。",
        en: "For BiWAM, ruled out side-branch JEPA via counterfactual ablations, embedded end-effector ROI pooling with action-outcome interleaved causal masking, and fixed training collapse via zero-LR gradient prechecks and spike skipping—reaching 60.24% on RoboTwin (+11.54pp robustness) and 63.29% zero-shot perturbation transfer on LIBERO-Plus. For PaWAM, B-spline substage parsing with Progress Query and 2-step latent foresight matched π0.5 on real-robot deformable sorting (72.5% vs. 71.3%; up from 22.5% same-scale baseline) at 28% of its same-GPU latency, and 80.0% box folding with perturbation recovery."
      },
      meta: "BiWAM · PaWAM · RoboTwin · LIBERO-Plus"
    },
    {
      title: {
        zh: "离线 RECAP 与在线时空双残差 RL",
        en: "Offline RECAP & Online Spatiotemporal Residual RL"
      },
      desc: {
        zh: "构建 2 折交叉拟合 Two-Hot 分布型价值网并剔除死区悬停偏置开展离线 RECAP 使接触密集精密插装由 15.0% 提至 52.5%，协同底层死区补偿进一步达 87.5%；设计五档速度条件与流匹配 CFG 外推，使复杂翻面分拣稳态达 540 件/h（100 包全反面长测成功率 84%，无干预峰值 678 件/h）；基于冻结 DINOv2 构建策略解耦可复用 256D 潜表征，协同轨迹时间重参数化调速（LCB 选档）与块末 Smoothstep 残差，以 TD3+BC 结合 10 头悲观 Critic 集成（SAC-N）抑制 Q 漂移，使动作抖动由 6.9° 压至 1.05°、执行节拍 +68.9%。",
        en: "Built a 2-fold cross-fitted Two-Hot distributional value net and filtered deadband hover bias for offline RECAP, lifting contact-rich precision insertion from 15.0% to 52.5%, and further to 87.5% with low-level deadband compensation. Added 5-level speed conditioning with Flow-Matching CFG reaching 540 pkg/h steady-state all-flipped sorting (84% success across a 100-parcel continuous test, 678 pkg/h zero-intervention peak). Further trained a policy-agnostic 256D DINOv2 RL representation combining LCB trajectory time-warping and chunk-tail Smoothstep residuals via TD3+BC with a 10-head SAC-N critic ensemble, cutting jitter from 6.9° to 1.05° and boosting execution tempo by +68.9%."
      },
      meta: "RECAP · Two-Hot · TD3+BC · SAC-N"
    },
    {
      title: {
        zh: "历史防捷径与多轮闭环 HG-DAgger",
        en: "Anti-Shortcut History Modeling & Multi-Round HG-DAgger"
      },
      desc: {
        zh: "针对长程操作中动作历史诱发的夹爪状态复制捷径（copycat shortcut），改用 9 帧 4×4 空间池化观测网格与历史帧 Dropout，并引入三次 Hermite 连续正则消除多物体顺序装箱衔接跳变；仅对人工介入纠偏段计算监督损失开展多轮闭环 HG-DAgger 迭代，使长程折叠装箱无干预成功率在轻量策略上由 30.0% 提至 82.5%，迁移至 π0.5 达 88.9%。",
        en: "Diagnosed gripper copycat shortcuts triggered by action history and replaced them with 9-frame 4×4 spatial pooling plus history-frame dropout, applying cubic Hermite continuity regularization to eliminate motion jumps in sequential multi-object packing. Ran multi-round closed-loop HG-DAgger computing losses strictly on human-intervention segments, raising zero-intervention box-folding success from 30.0% to 82.5% on a lightweight policy and reaching 88.9% when transferred to π0.5."
      },
      meta: "HG-DAgger · Spatial Pooling · Hermite Reg"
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
      emailLabel: "22671110@zju.edu.cn",
      wechatLabel: "WeChat: Sen18650538323",
      wechatCopied: "✓ Copied Sen18650538323",
      secDemosTitle: "Highlights",
      secPubTitle: "Publications",
      secWorkTitle: "Selected Work",
      secExpTitle: "Experience & Education"
    }
  }
};
