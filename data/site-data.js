window.SITE_DATA = {
  profile: {
    name: { zh: "张俊森", en: "Junsen Zhang" },
    heroName: { zh: "张俊森 <span class=\"hero-en\">Junsen Zhang</span>", en: "Junsen Zhang <span class=\"hero-zh\">张俊森</span>" },
    email: "22671110@zju.edu.cn",
    resumePdf: "assets/Junsen_Zhang_Resume.pdf?v=20261203f",
    bio: {
      zh: [
        "浙江大学结构工程专业硕士生，研究方向聚焦于具身智能、双臂视觉-语言-动作模型（VLA）架构、轻量化世界动作模型（WAM）及面向真机系统的强化学习后训练。",
        "2026 年 7–12 月在擎仓机器人（QuicRobot）具身智能算法团队实习，参与双臂 VLA 时空协同架构与跨策略全量微调、轻量化 WAM 因果建模与跨本体迁移，并主导离线 RECAP、在线残差 RL 与多轮闭环 HG-DAgger 真机后训练，相关工作产出 3 篇 CVPR 2027 在审论文（PaWAM、Duo 与 BiWAM）。"
      ],
      en: [
        "I am an M.Sc. student at Zhejiang University working on Embodied AI, bimanual Vision-Language-Action (VLA) architectures, lightweight World-Action Models (WAM), and offline/online reinforcement learning post-training for real robots.",
        "Previously, I was an Embodied AI Algorithm Intern at QuicRobot (Jul–Dec 2026), working on bimanual VLA spatiotemporal architecture and full fine-tuning, causal WAM modeling and cross-embodiment transfer, and real-robot post-training via offline RECAP, online residual RL, and multi-round HG-DAgger. My work contributes to three CVPR 2027 submissions (PaWAM, Duo, and BiWAM)."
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
      thumbVideo: "assets/demos/a1z-conveyor-1118mg-thumb.mp4",
      fullVideo: "assets/demos/a1z-conveyor-1118mg.mp4",
      poster: "assets/posters/a1z-conveyor-1118mg.jpg",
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
      id: "fold-box-bottle",
      thumbVideo: "assets/demos/fold-box-bottle-thumb.mp4",
      fullVideo: "assets/demos/fold-box-bottle.mp4",
      poster: "assets/posters/fold-box-bottle.jpg",
      title: {
        zh: "桌面双臂 · 多物折叠装箱",
        en: "Tabletop Bimanual · Multi-Object Box Packing"
      },
      subtitle: {
        zh: "历史观测网格 + 三次 Hermite 平滑 · 1× 实时 · 多物体顺序折叠装箱",
        en: "History observation grid + cubic Hermite smoothing · 1× real-time · sequential packing"
      }
    },
    {
      id: "fold-box-toy383",
      thumbVideo: "assets/demos/fold-box-toy383-thumb.mp4",
      fullVideo: "assets/demos/fold-box-toy383.mp4",
      poster: "assets/posters/fold-box-toy383.jpg",
      title: {
        zh: "桌面双臂 · 无干预折叠装箱",
        en: "Tabletop Bimanual · Zero-Intervention Packing"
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
        zh: "双臂 VLA 时空协同架构与后训练",
        en: "Bimanual VLA Spatiotemporal Architecture & Post-Training"
      },
      desc: {
        zh: "定位 FLOWER 双流跨臂门控退化（50.15%→47.46%），参与设计共享 VLM + Flow Matching 下的左右臂独立 Token（7+7）与对称块因果掩码，经等算力 5 档动作粒度消融将 RoboTwin 提至 62.70%、RoboDojo 综合分由 4.89 提至 7.07（+44.6%）；解冻 VLM 全量微调迁移至 π0.5，RoboTwin 由 58.35% 提至 67.37%；主导双流跨臂 DINOv2+DiT 真机落地，柔性/刚性物体分拣达 90.0% / 83.8%。",
        en: "Diagnosed cross-arm gating degradation in FLOWER (50.15%→47.46%) and co-designed split left/right arm tokens (7+7) and symmetric block-causal masking on a shared VLM + Flow Matching backbone. Equal-FLOPs ablations across 5 token granularities identified arm-wise splitting (7+7) as optimal, reaching 62.70% on RoboTwin and lifting RoboDojo score from 4.89 to 7.07 (+44.6%). Full VLM fine-tuning lifted π0.5 from 58.35% to 67.37% on RoboTwin; led real-robot deployment of dual-stream DINOv2+DiT reaching 90.0% deformable and 83.8% rigid sorting."
      },
      meta: "π0.5 · FLOWER · DINOv2+DiT · Flow Matching"
    },
    {
      title: {
        zh: "轻量化世界动作模型（WAM）与跨本体迁移",
        en: "Lightweight World-Action Models & Cross-Embodiment Transfer"
      },
      desc: {
        zh: "BiWAM 经对照消融排除旁路 JEPA，参与构建内嵌末端 ROI 池化与动作-结果交错因果掩码的架构，负责以零学习率梯度预检与梯度尖峰跳过解决训练崩溃，RoboTwin 达 60.24%（抗扰较基线 +11.54pp），去零填充单臂迁移 LIBERO-Plus 扰动集达 63.29%；PaWAM 参与研发基于 B 样条速率分段、因果可学习 Progress Query 与 2 步未来潜特征预测的 0.5B 单流模型并负责多基线训练对齐与真机验证，柔性分拣由同量级基线 22.5% 提至 72.5%（与 π0.5 的 71.3% 持平）且同卡时延仅为其 28%，长程折叠装箱达 80.0%（支持扰动后回退重做）。",
        en: "For BiWAM, ruled out auxiliary JEPA via controlled ablations, co-built an architecture embedding end-effector ROI pooling with action-outcome interleaved causal masking, and resolved training collapse via zero-LR gradient prechecks and spike skipping, reaching 60.24% on RoboTwin (+11.54pp robustness) and 63.29% on the LIBERO-Plus perturbation suite (unseen perturbations). For PaWAM, co-developed a 0.5B single-stream model with B-spline substage parsing, causal Progress Query, and 2-step latent foresight, and led multi-baseline alignment and real-robot evaluation, matching π0.5 on deformable sorting (72.5% vs. 71.3%; up from 22.5% same-scale baseline) at 28% of its same-GPU latency, and reaching 80.0% box folding with perturbation recovery."
      },
      meta: "BiWAM · PaWAM · RoboTwin · LIBERO-Plus"
    },
    {
      title: {
        zh: "离线 RECAP 与在线残差 RL",
        en: "Offline RECAP & Online Residual RL"
      },
      desc: {
        zh: "构建 2 折交叉验证 Two-Hot 分布型价值网并剔除死区悬停帧偏置进行离线 RECAP，使富接触精密插装由 15.0% 提至 52.5%，开启底层死区补偿后进一步达 87.5%；设计五档速度条件与流匹配 CFG 外推，使面单朝下需翻面包裹分拣稳态达 540 件/h（100 包连续长测成功率 84%，无干预峰值 678 件/h）；基于冻结 DINOv2 构建跨策略通用 256D 状态表征，结合轨迹时间重参数化（LCB 调速）与块末 Smoothstep 残差，以 TD3+BC 与 10 头悲观 Critic 集成抑制 Q 值高估，使动作抖动由 6.9° 压至 1.05°、单件周期由 8.4s 缩至 6.9s（峰值吞吐 +68.9%，成功率 88.8%）。",
        en: "Built a 2-fold cross-validated Two-Hot distributional value net and filtered deadband hover frames for offline RECAP, lifting contact-rich precision insertion from 15.0% to 52.5%, and further to 87.5% with low-level deadband compensation. Added 5-level speed conditioning with Flow-Matching CFG reaching 540 pkg/h steady-state sorting for face-down parcels (84% success across a 100-parcel test, 678 pkg/h zero-intervention peak). Trained a policy-agnostic 256D DINOv2 state representation combining LCB trajectory time-warping and chunk-tail Smoothstep residuals via TD3+BC with a 10-head pessimistic critic ensemble, cutting jitter from 6.9° to 1.05° and cycle time from 8.4s to 6.9s (+68.9% peak throughput, 88.8% success)."
      },
      meta: "RECAP · Two-Hot · TD3+BC · Critic Ensemble"
    },
    {
      title: {
        zh: "历史观测建模与多轮闭环 HG-DAgger",
        en: "History Observation Modeling & Multi-Round HG-DAgger"
      },
      desc: {
        zh: "针对长程操作中动作历史诱发的夹爪状态复制捷径（copycat shortcut），改用 9 帧 4×4 空间池化观测网格与历史帧 Dropout，并引入三次 Hermite 平滑正则消除多物体顺序装箱衔接跳变；仅对人工介入纠偏段回传损失进行多轮闭环 HG-DAgger 迭代，使长程折叠装箱无干预成功率在轻量策略上由 30.0% 提至 82.5%，迁移至 π0.5 达 88.9%。",
        en: "Diagnosed gripper copycat shortcuts triggered by action history and replaced them with 9-frame 4×4 spatial pooling plus history-frame dropout, applying cubic Hermite smoothing regularization to eliminate motion jumps in sequential multi-object packing. Ran multi-round closed-loop HG-DAgger computing losses strictly on human-intervention segments, raising zero-intervention box-packing success from 30.0% to 82.5% on a lightweight policy and reaching 88.9% when transferred to π0.5."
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
