window.TABLEFLIP_DASHBOARD = {
  meta: {
    projectName: "《周末跑团大作战》Project: TableFlip",
    subtitle: "多 AI 会话协作全景看板 · 历史轨迹 · 返修档案 · 门禁与预算",
    stage: "阶段 2 · 卡牌系统 3.0（核心+2:3牌框+炉石组卡+顾哲B3）全绿收官 → 进入实机试玩 / 场景关卡丰度扩充",
    branch: "reboot/v1-clean-start",
    latestCommit: "3d44d9a",
    lastUpdated: "2026-12-16 10:12",
    repoUrl: "https://github.com/Athen3671/TableFlip"
  },

  kpis: [
    {
      label: "工程硬门禁",
      value: "6/6 · 207/207",
      sub: "Sprint P16B 2:3塔罗卡框+HS3卡背+炉石12/12组卡 独立复验全绿 (3d44d9a)",
      tone: "sage"
    },
    {
      label: "代码红线监控",
      value: "392 / 400 行",
      sub: "全仓 GDScript 严格守线（最高 392 行，card_visual_frame 净瘦身 -32 行）",
      tone: "slate"
    },
    {
      label: "DM 顾哲 & Live2D",
      value: "C1 8件套封版",
      sub: "顾哲 C1 纯单人+罗宾串门双模式 8 件套 0.6px 零跳变封版；7/7 主角 Live2D A+",
      tone: "plum"
    },
    {
      label: "卡牌系统 3.0 进度",
      value: "架构+原型包完稿",
      sub: "1A–5A 拍板 · Schema 3.0 / VPU 预算 / 7 主角卡包已入调研区待落地",
      tone: "ochre"
    },
    {
      label: "门禁 2 真人盲测",
      value: "0 / 5 局",
      sub: "进入阶段 3 的唯一硬门槛（PLAYTEST_LOG）",
      tone: "terracotta"
    }
  ],

  sessions: [
    {
      id: "godot_core",
      name: "Godot 工程执行会话",
      icon: "🎲",
      color: "#3E5C76",
      desc: "负责 src/ 纯数据核心、2.5D 立体书桌板、望月手账 UI、无头断言与压测（严守单文件 ≤400 行）。"
    },
    {
      id: "art_2d",
      name: "角色设计与 2D 美术会话",
      icon: "🎨",
      color: "#A44A3F",
      desc: "负责主角团双形态定稿、三视图、Krea2-Anime V3 配方 V 画风封版、怪物立牌与卡牌插画。"
    },
    {
      id: "writing_audio",
      name: "文案台词与音效会话",
      icon: "✍️",
      color: "#8A6534",
      desc: "负责 data/banter.json 跑团吐槽词库、事件/Boss 剧情文案以及商用合规桌游音效与 BGM。"
    },
    {
      id: "lab_3d",
      name: "3D TA 实验室与外包线",
      icon: "🧊",
      color: "#4B6B5B",
      desc: "独立于主仓（D:\\AI\\TableFlip_3D_Lab），负责商用合规底模/服装采购、外包改模验收与 Godot NPR 物理调试。"
    },
    {
      id: "personal_playtest",
      name: "个人推进 · 盲测与 3D 自学",
      icon: "🧭",
      color: "#6C567B",
      desc: "由开发者本人主导的真人盲测组织、台词手写润色、BOOTH 采购发货与 Blender 4.x 体系化自学。"
    },
    {
      id: "commander",
      name: "总指挥 · 规划与独立审计",
      icon: "🛡️",
      color: "#3D3532",
      desc: "只读独立审计每次交付（check_repo + Godot 无头 + 目视抽检）、拆解施工单与维护本全局看板。"
    }
  ],

  tasks: [
    // --- v3.0 玩法/卡牌/视听全面升维 ---
    {
      id: "ART-18C-DM-LOCK",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "DM 顾哲最终定稿 C1 全面封版（纯单人 4 件套 + 罗宾动态串门 4 件套 · 0.6px 像素级零跳变）",
      summary: "历经多轮知性智慧迭代与 /grill-me 精准收敛，最终锁死 C1（墨黑银丝低马尾 × 极细银框 × 午夜藏青建筑感大衣白衬衫红领带 × 布偶猫罗宾）：已完成 ART-18B 人猫动态走位 4 件套（全身 + 蓝区肩头挠猫 / 常态书角监考 / 红区侧边炸毛）与 ART-18C 纯单人无猫 4 件套（全身 Live2D 母图 + 蓝/常/红坐姿），两套 3 态实测肩线误差 <=0.6px、中轴误差 <=0.8px，游戏内可实时无缝互切。",
      deliverable: "art18_dm_c1_final_poses/ + art18c_dm_c1_solo/ (8 终版图 + 双拼图)",
      updated: "2026-12-16",
      nextStep: "交【live2D 2】基于 guzhe_C1_fullbody_solo.png 建终版顾哲 Live2D；同步随 Sprint P17A 并行接入 Godot 屏风双模式立绘。"
    },
    {
      id: "LEVEL-SANDBOX-DESIGN",
      session: "commander",
      priority: "P0",
      status: "done",
      title: "第一章《失落税印与黑账矿道》12 节点有限沙盒 × 5 场大棋盘 × 三产线采购单（阶段 1 & 2 完稿）",
      summary: "【关卡】会话两阶段设计全部独立复核 PASS（docs/research/20261214_模组关卡与有限沙盒设计/ 5 份 126KB 详设）：融汇 4 部经典 D&D 模组，锁定霜松镇枢纽 + 3 时段审计时钟 + 10 扁平 World Flags + 5 场 11×7/12×8/13×9 立体大棋盘（免费移动 4 格 + 3.0 射程精准校准 + 四大极端路径零软锁死），并拆出 Blender Batch 8A/8B/8C（16 件 .glb）、6 位新 NPC 立牌与 16:9 手绘羊皮卷地图采购单。",
      deliverable: "docs/research/20261214_模组关卡与有限沙盒设计/ (5 份详设文档) · check_repo 6/6 PASS",
      updated: "2026-12-15",
      nextStep: "可立即五线并行开跑：Godot P17A + live2D 2 顾哲 C1 + 3d道具 Batch 8A + 图标&卡面 羊皮卷地图 + 角色设计 4 位新 NPC。"
    },
    {
      id: "VOICE-CASTING",
      session: "writing_audio",
      priority: "P2",
      status: "in_progress",
      title: "配音工程（相对独立子线 · 制作人主导人工筛选音色与配音方案）",
      summary: "由制作人在独立【配音】会话主导推进主角团与 DM 顾哲音色筛选及配音方案测试，作为相对独立并行工程，不阻塞主线节奏，待筛选定型后再统一接入 Godot 对白与桌边飘泡。",
      deliverable: "独立【配音】会话持续筛选中",
      updated: "2026-12-14",
      nextStep: "制作人按自身节奏完成音色筛选定型后同步总指挥接入主线。"
    },
    {
      id: "SPRINT-P16B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P16B：2:3 塔罗/炉石实体卡框 + HS3/HS1/HS2 实体卡背与翻牌 + 顾哲 B3 入库 + 炉石 12/12 组卡器",
      summary: "独立复核 PASS（3d44d9a，check_repo 6/6，Godot 207/207 零报错零警告，全仓最高 392 行，hash=8969908255b4 0% 漂移）：导入 HS3(默认)/HS1/HS2 三款炉石风卡背并接入设置页实时切换持久化；card_visual_frame 瘦身至 311 行升级 2:3 塔罗/炉石实体比例（4 大主类框体/6 学派角标/4 稀有度宝石与传说流光/长标题零截断/16 武器伤害同步）；新增 3 层错叠牌堆与 0.24s 翻牌动效；全流程替换为新版午夜风衣顾哲 B3 透明立绘与头像；新建 deck_builder_service(291行) + deck_builder_panel(384行) 落地炉石双栏 12/12 场外自由组卡器与 14 套官方一键预设；3 张 1280×720 Vulkan 实机目检通过。",
      deliverable: "commit 3d44d9a · 207/207 PASS · hash 0 漂移 · 3 张 Vulkan 实机目检通过",
      updated: "2026-12-14",
      nextStep: "强烈建议你亲自实机试玩一圈 3.0 完整体验；随后可按节奏推进【场景/NPC/装饰与关卡扩充（Blender Batch 8 + Act 1 扩容）】或【Live2D 实机接入选人台/头像】。"
    },
    {
      id: "SPRINT-P16A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P16A：卡牌系统 3.0 核心引擎 + 3 AP 统一动作经济 + Schema 3.0 124 牌与 600 局六门禁平衡",
      summary: "独立复核 PASS（49cbf51，check_repo 6/6，Godot 201/201 零报错零警告，全仓最高 392 行，hash=8969908255b4）：修订 docs/DESIGN_CORE.md(2,480字) 正式立宪 3.0；新建 4 个纯 RefCounted 核心服务落地 3 AP 统一经济、护盾、7 主角单槽专注、预言、消耗回收、劝降士气减益与混合提速 D20；原地升级 data/cards.json 至 Schema 3.0（124 牌 100% 满图、唯一火球、7 传说齐全）；独立跑满 600 局六门禁全绿（G1 智能 62.6% / G2 地形优势 +62.6% / G3 N2 4.18轮·N7 4.60轮 / G4 清49.5%·机30.2%·劝20.3% / G5 7英雄极差仅 7.3% / G6 救场99.5%·红蓝71.3%）；2 张 Vulkan 实机目检通过。",
      deliverable: "commit 49cbf51 · 201/201 PASS · 600 局 6/6 门禁全绿 · 2 张实机图验过",
      updated: "2026-12-14",
      nextStep: "立即开跑 Sprint P16B：2:3 塔罗/炉石实体卡框 + HS3/HS1/HS2 实体卡背与翻牌动效 + 新版顾哲 B3 全流程入库 + 炉石式 12 张场外组卡器。"
    },
    {
      id: "CARD-3.0-DESIGN",
      session: "commander",
      priority: "P0",
      status: "done",
      title: "卡牌系统 3.0 顶层架构 + Schema 3.0 + VPU 数值模型 + 7 主角原型卡包（阶段 1 & 2 完稿）",
      summary: "独立复核 PASS（docs/research/20261214_卡牌系统3.0架构调研/ 共 4 份文档）：制作人正式解除旧“禁直伤”宪章，拍板 1A–5A（武器/法术/战技/桌边 4 大主类 + 3 AP 统一动作经济 + 塑能/防护/咒法/死灵/武勇/诡辩 6 泛学派 + 14 核心关键词 + 普通2/精良2/史诗1/传说1 稀有度 + 混合提速 D20）；完稿 Schema 3.0、108 牌迁移映射、VPU 地形杠杆预算、600 局蒙特卡洛 6 项硬门禁与 7 主角 12 张场外起手原型包 + 4 组逐 AP 连招剧本。",
      deliverable: "docs/research/20261214_卡牌系统3.0架构调研/ (4 份核心设计文档) · check_repo 6/6 PASS",
      updated: "2026-12-14",
      nextStep: "修订 docs/DESIGN_CORE.md，并结合 2:3 塔罗/炉石卡面与卡背，分批派发 Godot 3.0 实施冲刺。"
    },
    {
      id: "ART-08C",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "ART-08C：DM 顾哲最终锁定 B3 + 炉石风默认卡背最终锁定 HS3（HS1/HS2 留作收藏卡背）",
      summary: "制作人正式拍板双第三套：DM 顾哲锁定 B3（guzhe_B3_midnight_tailored.png · 午夜炭黑立领短风衣+细银方框眼镜+模组夹+D20，并已立刻完成新版 S 级 51 层 Live2D Pro PSD）；默认卡背锁定 HS3（card_back_HS3_crimson_leather.png · 复古酒红缝线皮革+锻铁黄铜框+琥珀 D20），HS1 胡桃木与 HS2 午夜蓝丝绒保留作可解锁收藏卡背。",
      deliverable: "D:\\AI\\TableFlip_3D_Lab\\art_concepts\\art08c_guzhe_hs_cardback\\ (B3 + HS3 定稿)",
      updated: "2026-12-14",
      nextStep: "在 Sprint P16B 将 HS3 卡背、2:3 塔罗/炉石卡框与新版顾哲 B3 头像/立牌正式接入 Godot 主仓。"
    },
    {
      id: "LIVE2D-PRO-V1",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "全员 8/8 都市态 Live2D Cubism 5.3 Pro 100% A+ 封版收官（含新版 S 级 DM 顾哲 B3）",
      summary: "总指挥从统一投递箱直读报告 + psd-tools 全量校验 + 逐像素目检终审 PASS：会话 1（01 林知夏 Arm_Pose1 零碎发 + 02 陆砚舟 Body_Torso_Clean 零残发/收束手臂/额角青筋/暗底发顶柔压）双双晋级 A+；会话 2 全新重建的新版 DM 顾哲 B3（51 层 / 11 组 / MAE=0.49 / 0 白边 / 独立细银镜框 + S 级眼镜反光 + 破防大喊 + 3 套手臂差分）一次 A+ 标杆通过！至此全员 8/8 都市态（林/陆/陈/新顾哲B3/苏/姜/周/沈）+ 周凛奇幻共 9 套 Cubism 5.3 Pro PSD 100% 封版，随时可拖入 Cubism 绑骨。",
      deliverable: "batch_prod/ 全员 8/8 都市态 + 1 奇幻 = 9 套 A+ 封版 PSD · 0 触碰主仓",
      updated: "2026-12-14",
      nextStep: "所有 8 套都市态 PSD 已就绪，可按节奏进 Live2D Cubism 5.3 绑骨并接入 Godot 选人台/头像框。"
    },
    {
      id: "V2.0-MAIN-MERGE",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "2.0 全量重构（B1–B8）快进合入主线：108 牌/7 引擎/立体多机关/三现场观察解谜/围炉营地/手牌化劝降",
      summary: "已无冲突快进合入 reboot/v1-clean-start @ 9157443（含 B1 底座修复、B2 法庭质询、B3 7 主角引擎与 108 牌、B4 双幕立体多机关与 600 局平衡、B5 三处观察解谜与 7 领队解法、B6 围炉夜话营地与氛围粒子、B7 全牌大白话+四色高亮、B8 劝降全面手牌化）；实测 check_repo 6/6 ALL CHECKS PASSED，Godot 195/195 PASSED。",
      deliverable: "commit 9157443 · 195/195 PASS · check_repo 6/6 PASS",
      updated: "2026-12-14",
      nextStep: "可安全清理旧沙盒工作树 D:\\AI\\TableFlip_GPT63_Lab，并基于 9157443 推进 2:3 实体卡面/卡背与卡牌系统 3.0 实装。"
    },
    // --- Godot 工程会话 (v2.0 商业发售级重塑) ---
    {
      id: "SPRINT-P15B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P15B：炉石×杀戮尖塔全卡面卡组画廊（#7）+ 全面可交互侦探案卷夹线索本（#8）",
      summary: "独立复核 PASS（410f314，check_repo 6/6，Godot 158/158，156 个 .gd 最高 393 行，10 警戒文件 0 触碰，RNG 0% 漂移 hash=62ff72e874c6）：新建 deck_gallery_helper.gd(335行) 将个人卡组页签升级为左侧 30% 炉石风实时搜索/7类筛选/费用柱/卡表速览 + 右侧 70% 杀戮尖塔风 4 列满出血真实卡面网格墙与底部放大详查及词条直达钮；新建 clue_detail_helper.gd(145行) 重构 clue_notebook_ui.gd(313行) 落地页内一键切休闲辅助、3 枚可点状态徽章、5 类线索筛选+★星标置顶与案卷注记、右侧 7 节点全可点案卷详情；2 张实机图目检 PASS，8 条实机试玩需求 100% 闭环。",
      deliverable: "commit 410f314 · 158/158 PASS · 2 张 Vulkan 实机目检通过",
      updated: "2026-12-12",
      nextStep: "8 项试玩优化全部收官，可随时开跑复玩验证、打包门禁 2 盲测 .exe 或并行打磨 TXT-02 台词。"
    },
    {
      id: "SPRINT-P15A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P15A：检定骰音/大成功大失败精准踩点 + 副武器直拖切枪自动走位 + 0AP 最大触及预览 + 战斗 DM/玩家桌边飘泡分流",
      summary: "独立复核 PASS（76688ba，check_repo 6/6，Godot 155/155，153 个 .gd 最高 393 行，10 警戒文件 0 膨胀且 narrative_flow_director 再减 17 行，RNG 0% 漂移 hash=62ff72e874c6）：起滚触发 SFX_DiceRoll.wav、根治 nat20/nat1 提前偷跑仅在落定盖章播 1 次；主副武器均可直拖出手（拖副手自动免费切枪+可选 BFS 自动移动进射程，设置可开关）；0AP/无动作单击卡牌或武器仍清晰投射最大触及双圈；战斗内 DM 解说全面路由至北侧 Seat_DM 顾哲立牌旁飘出、玩家互怼锚定各自场外立牌，彻底还回中央棋盘与底部视野。",
      deliverable: "commit 76688ba · 155/155 PASS · 3 张 Vulkan 实机目检通过",
      updated: "2026-12-12",
      nextStep: "立即推进 Sprint P15B（炉石×尖塔全卡面卡组界面 + 全可交互侦探线索本）。"
    },
    {
      id: "SPRINT-P14C",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P14C：GPT-6.3 全流程暗金沙龙统一 + 真实双骰插嘴改判 + 无跳变连续拖牌 + 音画毫秒同步 + 七节点 100 局仿真合入主线",
      summary: "独立复核 PASS（e3a7006，合并 c356a2d + cad30b7 并精修主菜单设置/退出亮金矢量图标，check_repo 6/6，Godot 150/150，150 个 .gd 最高 393 行，10 警戒文件全部净减或持平，RNG 0% 漂移 hash=62ff72e874c6）：全流程（主菜单/中底实时字幕/陶瓷双骰盘/弹窗/新手贴士）彻底统一暗金沙龙风格并清理开发术语；补齐核心真实双骰/当次DC/攻击者ID与插嘴改判展示；消除拖牌越阈 65px 瞬跳并接入卡面微透视与连续吸附；实现战斧/滚木/吊灯/法术 ±5.6ms 音画精准同步、局部打击停顿、DM 暴走压音与胜败音效分流；酒馆收束单一 [E] 焦点并新增换装卡组增删反馈、Boss 登场/四结局差异化揭晓及完整 7 节点 100 局仿真（68% 通关、0 崩溃）。",
      deliverable: "commit e3a7006 · 150/150 PASS · 主菜单与全流程 Vulkan 实机目检通过",
      updated: "2026-12-12",
      nextStep: "阶段 2 商业样板间视听与交互已基本收官，可随时打包 .exe 推进门禁 2 真人盲测（≥5 局），或并行打磨 TXT-02 台词 / P12B 玩法共创。"
    },
    {
      id: "SPRINT-P13A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P13A：调查节点 3 人小队自由漫步（点击+WASD）+ 1.5s 徘徊阶梯高亮 + NPC 棋子与暗调探索 UI",
      summary: "独立复核 PASS（7e1b793，check_repo 6/6，Godot 133/133，135 个 .gd 全 ≤400，10 警戒文件 0 净增）：新建 explore_party_roamer.gd(259行) 与 diorama_npc_helper.gd(165行)，落地酒馆 3 人无白边高清小队编队漫步、点击涟漪+WASD操控、家具防穿模推离、远距/近距/1.5s徘徊三阶高亮与按E交互、酒馆4处NPC/线索摆件与驿站伙计棋子，scene_explore_ui 全面切换暗调沙龙风并清零Emoji。非阻挡观察：① 酒保/车夫目前为极简棋子造型（待后续 P13B 换 3D 微缩棋子）；② 底部字幕框 story_subtitle_ui 仍为旧米白纸框（因在 10 文件警戒名单未触碰，后续可拆样式模块统一暗调）。",
      deliverable: "commit 7e1b793 · 133/133 PASS · 2 张实机图核验通过",
      updated: "2026-12-09",
      nextStep: "可继续派发 Sprint P14B（3D 战斗 VFX + Boss/结局过场 + 音效二期 + 顺手将底部字幕框统一暗调沙龙风）。"
    },
    {
      id: "SPRINT-P12D",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P12D：无损装入 Blender Batch 7B 全 9 件莫兰迪哑光微缩沙盘（46/46 GLB）+ 棋盘暖顶柔光",
      summary: "独立复核 PASS（10bd5b3，check_repo 6/6，Godot 130/130，132 个 .gd 全 ≤400，10 警戒文件 0 净增）：无损替换双幕底盘/松树/苔岩并新增岩崖高台、繁花灌木 A/B 与三层丘陵（全仓 46/46 GLB）；森林高台彻底淘汰裸 BoxMesh 换真岩崖、灌木格改刷真花丛、三面布置微缩丘陵围景；stage_lighting_director 新增无阴影暖顶补光（常态明亮通透、暗场预设自动压暗）。2 张 Vulkan 实机图验过（微瑕观察：金库北侧高台仍沿用石阶方台回退，功能无碍）。",
      deliverable: "commit 10bd5b3 · 130/130 PASS · 46/46 GLB + 2 张实机图验过",
      updated: "2026-12-09",
      nextStep: "至此实机试玩提出的 5 大体验与画面痛点已 100% 闭环，下一步可按需推进 Sprint P13（自由探索/3D棋子）或 P14B（3D战斗VFX与过场）。"
    },
    {
      id: "SPRINT-P12C",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P12C：纯拖牌手感重做 + 克制暗调战术指示 + 装备双击/拖拽 + 战斗单击微弹详查与双击切枪",
      summary: "独立复核 PASS（d63ee51，check_repo 6/6，Godot 128/128，131 个 .gd 全 ≤400，原 9 警戒文件 0 净增）：删除拖牌中央大圆圈与横屏线并落地先紧后松阻滞曲线；淘汰荧光蓝/亮橙高亮与浮空方块连线，改用暖象牙细金镶边、双环黄铜落点与平滑弧光带；装备栏取消单击误装，严格单击详查/双击或拖拽穿脱；战斗三翼统一单击微弹+CardInspectPopover 详查、备用武器双击切枪、点空白取消，并升级左下透明高清头像与清零残留 Emoji。警戒备注：hand_bar_ui.gd 现为 392 行，正式纳入 10 文件警戒名单。非阻挡观察：拖牌顶部提示条（top=56）轻压顾哲额头边沿。",
      deliverable: "commit d63ee51 · 128/128 PASS · 3 张实机图核验通过",
      updated: "2026-12-09",
      nextStep: "待 Blender Batch 7B（实拍微粒底纹 + 莫兰迪干扫哑光贴图）验过后，立即用 Sprint P12D 装入并补棋盘暖顶光。"
    },
    {
      id: "BLENDER-BATCH7B",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "Blender Batch 7B：保留 9 件白模不变，重做「实拍微粒底纹 + 莫兰迪手涂干扫风」明亮哑光微缩材质",
      summary: "独立复核 PASS（9/9 .glb 均 meshes=1/lights=0/cams=0，7 件道具合一为单材质 3 贴图高效率图集，主仓 0 触碰）：引入 7 组 Poly Haven CC0 1.0 实拍微粒纹理 + Cycles 3D 冷暖 AO 与曲率干扫烘焙，全场锁定哑光 Roughness 0.85–0.96 彻底去除橡胶塑料反光，两张 EEVEE 实拍图呈现温润莫兰迪微缩沙盘质感（轻微观察：7 件道具的灰绿苔色比商道棋盘草坡略浅偏冷，形成自然的景物分离层次）。",
      deliverable: "9/9 GLB PASS · 7 组 CC0 纹理台账 + 2 张 EEVEE 验收图",
      updated: "2026-12-09",
      nextStep: "待用户确认两张新实拍图满意后，即可派发 Godot 执行 Sprint P12D 无损装入并调亮棋盘暖顶柔光。"
    },
    {
      id: "SPRINT-P12A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P12A：全量 83 枚 2D 美术满图入库 + 博德 3 式 8 部位装备系统（V2-15）+ 营地/纸娃娃微瑕收口",
      summary: "独立复核 PASS（5ec6214，check_repo 6/6，Godot 124/124，129 个 .gd 全 ≤400，9 警戒文件 0 净增）：4 张 REV-09 v2 卡面 MD5 一致覆写/入库，全牌库 70/70 卡 100% 满图；新增 data/armor_gear.json（18 件防具/饰品 + 3 件注卡稀有饰品）与纯核心 armor_gear_service.gd(281行)，完整接入 AC/HP/四维/棋盘移动力、注卡与存档往返；纸娃娃升级 8 部位 + 空槽烫金底纹 + 无白边高清立绘；营地顶栏透明头像与中文化删牌按钮生效。非阻挡观察：纸娃娃选中已穿戴槽时底部左右对比卡内容重复；战斗左下角当前行动英雄小头像仍沿用旧白底小图。",
      deliverable: "commit 5ec6214 · 124/124 PASS · 83/83 2D 资产 + 8 部位装备 + 3 张实机图验过",
      updated: "2026-12-08",
      nextStep: "可随时实机体验 8 部位换装与满图三翼牌桌；后续可按节奏推进 V2-08（3 人小队自由探索）或 V2-12/14B（3D 战斗 VFX 与过场）。"
    },
    {
      id: "SPRINT-P14A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P14A 商业发行级 UI 重塑：暗调沙龙 4 大面板（V2-13）+ 按 T 锁定嵌套词条（#6）+ 选人舞台首版",
      summary: "工程硬门禁全项 PASS（116/116、9 警戒文件 0 净增、122 .gd ≤400）；暗调沙龙角色纸娃娃背包、线索、终局、设置与 L1→L2→L3 博德 3 式按 T 锁定嵌套词条视觉均达 9.5/10 商业大作级！唯选人页首版存在框套框表格感与都市预览态立绘压黑问题，已拆出 Sprint P14A-2 专项美术升级。",
      deliverable: "commit 088a1ea · 116/116 PASS · 背包/词条 9.5 分 / 选人转 P14A-2 精修",
      updated: "2026-12-08",
      nextStep: "立即派发 Sprint P14A-2 专项将选人舞台升级为无框剧场聚光灯 + 明亮都市/奇幻变身大立绘 + 紧凑肖像切片角色池！"
    },
    {
      id: "REV-11",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "返修单 REV-11：14 张 680×1024 高清归一化透明立绘 + 选人高度零漂移 + 营地/事件暗调统一",
      summary: "独立复核 PASS（9464d73，check_repo 6/6，Godot 120/120，126 个 .gd 全 ≤400，9 警戒文件 0 净增）：14 张 680×1024 RGBA 立绘实测脚底齐平 95.6%–95.8%、身高 86.8%–87.0%；stage_spotlight_fx 瘦身 381→260 行；stage_slot_card 清理重叠 Tween 并锁脚心轴心，选人都市清晰度与奇幻齐平度显著改善；营地/事件转暗调沙龙风，终局改用无白边奇幻图。遗留微瑕（非阻挡）：营地页顶部 3 人切页仍沿用白底小方头像、删基础牌按钮仍显示原始 ID（BAS_01/BAS_02），留待 Sprint P12A 顺手清理。",
      deliverable: "commit 9464d73 · 120/120 PASS · 14 张 HD RGBA 立绘 + 3 张实机图验过",
      updated: "2026-12-08",
      nextStep: "可立即启动 Sprint P12A（导入 ART-05B 34 枚 + 覆盖 REV-09 v2 4 卡实现 100% 满图 + 8 部位装备系统）。"
    },
    {
      id: "REV-09",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "返修单 REV-09 v2（方案 A 静物喜剧构图）：4 张重绘卡面 1:1 复核通过",
      summary: "独立 1:1 逐张复核 PASS：PUB_01（桌角滚落红 1 配 7/13/19）、PUB_02（黄铜镊子撬金 20 配 2/8/14）、HER_L1（暖光木碗薯片小猫便利贴与白瓷茶杯）、HER_C2（反叛涂鸦王冠贴纸 DM 屏风配红金 20）均零人脸零人手、无 OOC 与解剖穿帮，主骰二十面体拓扑正确。非阻挡微瑕：HER_C2 最右侧远景配角小骰侧面数字略模糊，实机缩略卡面尺寸下基本不可见。全套 83/83 2D 资产现已全部验完。",
      deliverable: "4/4 768×512 PNG 1:1 PASS · 主仓 0 触碰（累计 83/83 验毕）",
      updated: "2026-12-08",
      nextStep: "随 Sprint P12A 一并覆写装入主仓（替换旧版 PUB_01/PUB_02 并导入全套 ART-05B）。"
    },
    {
      id: "REV-10",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "返修单 REV-10：补齐 P14A 未验面板截屏 + 选人白衣抠底防破洞/防卡顿校验 + 清扫高频界面 Emoji 残留",
      summary: "独立复核 PASS（9807578，118/118，9 警戒文件 0 净增）：10 份高频玩家脚本高危 Emoji 已清零；3 浅衣角色（林知夏/周凛/陈默）白衣内部 0 破洞且支持分帧预热；补齐 4 张实机图核验无溢出。同时诚实记录 3 项非阻挡待后续顺手修微瑕：① 营地/事件面板仍为旧米白底色；② 终局卡顶部 3 小人仍带粗白贴纸边；③ 选人都市态外轮廓发丝仍有 1-2px 浅白抗锯齿细边。",
      deliverable: "commit 9807578 · 118/118 PASS · 4 张补拍图核验完毕",
      updated: "2026-12-08",
      nextStep: "待 REV-09 v2（方案 A 4 张卡面）验过后，一并随 Sprint P12A 装入主仓并顺手统一营地/事件暗调底色。"
    },
    {
      id: "SPRINT-P14A-2",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P14A-2 选人舞台视觉精修：去框套框剧场空间 + 体积柔光聚光灯 Shader + 明亮都市→奇幻变身大立绘 + 肖像切片角色池",
      summary: "已独立审计全项 PASS（60 分 → 96 分飞跃！）：新建 stage_spotlight_fx.gd(346行) 与 roster_slice_widget.gd(113行)，彻底拆除框套框改用柔焦 3D 沙龙剧场 + 1px 香槟金光丝分席 + 体积聚光灯/微尘光粒/双层鎏金光环 Shader + 无白底明亮都市→奇幻大立绘切换 + 底部 7 人 Apex 级满出血特写切片与 2px 流光计时条；9 警戒文件 0 触碰，124 .gd ≤400，116/116 PASS！",
      deliverable: "commit 77f9d37 · 116/116 PASS · 商业剧场级选人舞台封版",
      updated: "2026-12-08",
      nextStep: "P14A 全部商业 UI 封神收官！静候 ART-05B 与 VOICE-01 交卷，或可推进 P14B（3D VFX 战斗特效 + 音效二期）。"
    },
    {
      id: "ART-05B",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "Colab Krea2 ART-05B 补齐剩余 10 张专属/稀有手牌卡面 + 18 件 8 部位防具饰品图标 + 6 枚空槽烫金底纹（共 34 枚）",
      summary: "已独立审计全项封神 PASS：34/34 精确文件名与分辨率校验 0 错误，主仓 0 触碰；B1 最后 10 张专属/稀有卡面幽默叙事与主角客串极度惊艳（全牌库 100% 满图达成！），B2 18 枚头/胸/腿/鞋/饰品与 ART-05A 兵器库 100% 同笔触槽底，B3 6 枚空槽烫金底纹锐利清晰（累计 49+34=83 枚商业 2D 图标/卡面全员满编！）。",
      deliverable: "34/34 PNG PASS · 3 张总览拼图 + manifest_art05b.json（累计 83/83 满编）",
      updated: "2026-12-08",
      nextStep: "可立即派发 Godot 主程执行 Sprint P12A（全 34 枚入库实现 100% 满图 + 博德3式 8 部位装备纸娃娃实装）！"
    },
    {
      id: "SPRINT-P11C",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P11C ART-05A 全 49 枚正式卡面/武器/道具/烫金徽章装入 + 战斗界面零 Emoji + 长标题防截字",
      summary: "已独立审计全项 PASS：49 枚 ART-05A 正式 PNG 无损入库（12 卡面 + 37 武器/道具/B组烫金徽章），新建 art_icon_registry.gd(157行) 统一缓存映射并让全部 32 张武器战技牌自动继承父武器高精图；三翼真牌、右上角深底烫金栏、拖拽预测浮签、移动确认与纸娃娃背包全面清退 Emoji 并修复长标题截字；9 警戒文件 0 净增，117 .gd 均 ≤400 行，113/113 PASS，2 张 Vulkan 实机图已达 Steam 商业卖相！",
      deliverable: "commit c51cab9 · 113/113 PASS · 49 枚正式卡图与徽章满编",
      updated: "2026-12-08",
      nextStep: "P11A/B/C 三连冲刺全部绿灯！下一棒可开「苍翼聚光灯选人 + 暗调沙龙商业 UI」或「3D 微缩棋子工坊」。"
    },
    {
      id: "SPRINT-P11B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P11B Batch 6A+6B 17 件高精度 PBR 无损入库（42/42 满编）+ 无缝拼图大底盘与 11 条 CC-BY 鸣谢",
      summary: "已独立审计通过：无损装入 Batch 6A 桌面 7 精修小件与 Batch 6B 双幕拼图大底盘 + 8 件微缩建筑（全仓 42/42 GLB 满编），新建 board_plate_stage_helper.gd(118行) 彻底淘汰碎拼单格方块，桌面 7 小件回调真实比例稳坐桌沿，credits_dialog_ui 追加 11 条 Sketchfab CC-BY 4.0 署名；9 警戒文件 0 净增，115 .gd 均 ≤400 行，109/109 PASS，2 张 Vulkan 实机图目检封神！",
      deliverable: "commit 11cddb1 · 109/109 PASS · 42/42 GLB 满编实装",
      updated: "2026-12-07",
      nextStep: "可随时实机爽玩 11cddb1！静候 Colab Krea2 ART-05A 与语音实验室 VOICE-01 交卷。"
    },
    {
      id: "SPRINT-P11",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P11 核心手感革命：字幕防穿透 + 移动二次确认 + 高对比移动/攻击圈 + 炉石级真牌与左右武器/道具牌区",
      summary: "已独立审计通过：暗调轻奢三翼真牌布局（左武器牌/中手牌/右道具牌）+ 3 类炉石拖拽手感（瞬发阻滞/指向压暗贝塞尔箭/联动屏中悬停）+ 青蓝/红橙高对比范围外框与落点射程弧 + BFS 路径二次确认 + 字幕 STOP 防穿透 0.20s 锁；8 警戒文件 0 净增，113 个 .gd 均 ≤400 行，106/106 全绿，3 张 Vulkan 实机图目检 PASS！",
      deliverable: "commit 5ebf22e · 106/106 PASS · 3 张 Vulkan 实机目检通过",
      updated: "2026-12-07",
      nextStep: "可随时实机爽玩 5ebf22e！等 Blender Batch 6A/6B 与 Colab Krea2 ART-05A 交付后顺滑接入，或继续推进 P12/P13。"
    },
    {
      id: "SPRINT-P12B",
      session: "godot_core",
      priority: "P0",
      status: "todo",
      title: "Sprint P12B（节假日整块时间共创，原 P5）：劝降机制牌与外交流派（V2-03）+ F11命名/F12卡组重设计",
      summary: "8 部位装备已由 Sprint P12A 独立落地；本单聚焦需开发者深度拍板的玩法机制：移除通用劝降，实装 Boss 每回合塞入角色性格衍生机制牌（留手受罚）与可选外交话术流派，并完成全游戏命名审校与卡组重设计。",
      deliverable: "待节假日共创（V2-03 / F11 / F12）",
      updated: "2026-12-08",
      nextStep: "预留给开发者整块空闲时间拍板共创。"
    },
    {
      id: "SPRINT-P13B",
      session: "godot_core",
      priority: "P1",
      status: "todo",
      title: "Sprint P13B 局内 3D 手涂微缩棋子换装（V2-09）",
      summary: "V2-08 调查节点 3 人小队自由探索与 NPC 棋子已由 Sprint P13A 独立落地；本单聚焦后续待全彩手涂 3D 微缩棋子（7 主角 + Boss + 常规怪）出货后，接入 miniature_actor.gd 替换局内 2D 纸片立牌。",
      deliverable: "待 3D 微缩棋子资产就绪后装入（V2-09）",
      updated: "2026-12-09",
      nextStep: "待 3D 微缩棋子资产成型后启动。"
    },
    {
      id: "SPRINT-P14B",
      session: "godot_core",
      priority: "P1",
      status: "todo",
      title: "Sprint P14B 余项精装：战斗 3D 粒子 VFX 特效（V2-12）",
      summary: "原 P14B 的暗调字幕、音效分层与毫秒级同步、Boss 登场及四结局差异化演出已由 Sprint P14C（e3a7006）完整落地；本单仅余可选的华丽 3D 战斗粒子特效（近战劈砍剑光、远程弹道、火球爆裂、治疗上升光粒）。",
      deliverable: "待排期（仅余 V2-12 纯 3D 粒子特效）",
      updated: "2026-12-12",
      nextStep: "可作为盲测后或锦上添花精装批次执行。"
    },
    {
      id: "BLENDER-BATCH6",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "Blender Batch 6A + 6B：桌面 7 件小物件高精度重构 + 两幕桌游拼图板块地块与精细建筑",
      summary: "已独立审计通过：17/17 .glb 全检绿灯（meshes=1/lights=0/cams=0/贴图≤1024px/底面原点 Z=0），100% 商用合规（Poly Haven CC0 + 11 条 Sketchfab CC-BY 4.0，零 NC/ND/SA，台账 TABLETOP_BATCH6_LICENSE_LEDGER.md 齐备）；桌面 7 件精修质感封神，双拼图板块底盘与 8 件微缩地形/建筑可直接装入 Godot。",
      deliverable: "17/17 GLB PASS · 版权台账与 2 张 EEVEE 验收图全过",
      updated: "2026-12-07",
      nextStep: "可立即派发 Godot 主程将 Batch 6A+6B 17 件高精度资产无损装入主仓（Sprint P11B），并追加 11 条 3D CC-BY 鸣谢！"
    },
    {
      id: "ART-05A",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "Colab Krea2 ART-05A 零 Emoji 首批 49 枚图标与卡面插画（16 武器 + 9 道具 + 12 公共卡 + 12 烫金徽章）",
      summary: "已独立审计全项 PASS：49/49 精确文件名与尺寸校验 0 错误，主仓 0 触碰；A1 16 武器与 A2 9 道具望月强轮廓二分赛璐璐极度统一，A3 12 卡面更惊喜客串 1:1 官方主角团与罗宾猫，B 组 12 枚深底烫金徽章 24px 实尺寸极清晰；已具备无损装入主仓条件！",
      deliverable: "49/49 PNG PASS · 4 张总览拼图 + manifest_art05a.json",
      updated: "2026-12-08",
      nextStep: "立即派发 Godot 主程 Sprint P11C 无损接入全 49 枚正式图并全面清退界面 Emoji！"
    },
    {
      id: "VOICE-01",
      session: "writing_audio",
      priority: "P1",
      status: "in_progress",
      title: "语音实验室 VOICE-01：多路径商用合规情绪 TTS 盲测（Qwen3-TTS / CosyVoice 3 / MiniMax）+ 8 人声线选角表",
      summary: "独立并行轨道（D:\\AI\\TableFlip_3D_Lab\\voice_lab\\）：严守 100% 商用合规（仅 Apache 2.0/MIT 开源权重或付费商用 API，零 NC 权重、零克隆真人声优），先拿林知夏 + DM 顾哲双角色各 4 组跑团高情绪台词与短反应 Barks 跑多路径盲测，对比干声 vs 沙龙房间微混响后期，产出离线一键试听网页 audition_player.html。",
      deliverable: "待试听（D:\\AI\\TableFlip_3D_Lab\\voice_lab\\audition_v1\\）",
      updated: "2026-12-07",
      nextStep: "已签发独立语音实验室启动指令，试听拍板主引擎后再定型 8 人母音锚点与批产管线。"
    },
    // --- Godot 工程会话（历史已完成） ---
    {
      id: "SPRINT-P10B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P10B 豪华摩登沙龙终装：接入 Batch 5C 全部 12 件 CC0/CC-BY 高精度实景软装 + 傍晚三层暖光与 3D 鸣谢署名",
      summary: "已审计通过：Batch 5C 全部 12 件高精度沙龙 .glb 无损入库（全仓 40/40 满编），clubroom_backdrop_builder(163行) 精确装配 3 层傍晚暖光（暗场自动压暗 55%）并实装主菜单展示/对局自动隐藏吊灯避让，credits_dialog_ui(153行) 升级为音乐+16条 3D CC-BY 4.0 双栏可滚动合规鸣谢页；8 个警戒文件 0 触碰，102/102 全通！",
      deliverable: "commit 5534d6c · 102/102 PASS · 40/40 GLB 满编终装",
      updated: "2026-12-07",
      nextStep: "阶段 2 所有视觉、音频、剧情、交互与盲测收口全部绿灯！可随时实机畅玩 5534d6c。"
    },
    {
      id: "SPRINT-P10A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P10A 正式怪物立牌换装：接入 ART-04 全部 4 枚配方 V 关底与副官模切立牌",
      summary: "已审计通过：4 枚 1024px 配方 V 正式模切立牌无损入库，实现按 standee_key→id→role 优先解析，全章 Boss 战与 N4 卡口彻底告别色块占位，N4 副官全量文案同步避重更名为「暗银裁判官」并联动克拉格登场头像；8 个警戒文件 0 触碰，101/101 全通！",
      deliverable: "commit ba7450e · 101/101 PASS · 全章零占位立牌",
      updated: "2026-12-07",
      nextStep: "已完结！静候 Blender Batch 5C 方案 1 沙龙软装定稿与 Claude 角色建模极限实验结果。"
    },
    {
      id: "SPRINT-P9",
      session: "godot_core",
      priority: "P1",
      status: "done",
      title: "Sprint P9 盲测商业化收口：节点自动存档续玩 + 终局手账晒图战报 PNG + 极简 3 步新手贴士",
      summary: "已审计通过：新建纯核心 campaign_save_service.gd(215行) 落地自动存盘与主菜单「继续上次跑团」续玩，升级终局为可一键导出纪念 PNG 的望月手账晒图战报卡（含 3 人肖像与 Nat20/Nat1/顾哲掀桌统计），新建 onboarding_tips_ui.gd(160行) 落地首战 3 步轻量贴士与设置重置；8 个红线警戒文件 0 膨胀，100/100 破百全通！",
      deliverable: "commit 8804889 · 100/100 PASS · 工作区 100% 干净",
      updated: "2026-12-07",
      nextStep: "待 Blender Batch 5B（摩登沙龙风）与 ART-04（4 枚怪物立牌）定版后统一装入。"
    },
    {
      id: "SPRINT-P8",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P8 商业级音频实装：6 首场景自适应交叉淡化 BGM + 10 条实录音效 + 双轨音量滑条与 Credits 署名页",
      summary: "已审计通过：清理旧合成音频并无损导入 6 首 -16 LUFS 循环 .ogg BGM 与 10 条零爆音实录 .wav 音效，落地 Master→BGM/SFX 双总线、A/B 交叉淡化切歌、双轨音量滑条、Kevin MacLeod CC-BY 4.0 合规鸣谢弹窗及 play_weapon_hit/play_spell_sfx 扩展钩子；check_repo 6/6 PASS，Godot 97/97 PASS。",
      deliverable: "commit efd79c4 · 97/97 PASS · 16/16 商用音频实装",
      updated: "2026-12-07",
      nextStep: "总指挥已独立审计通过，顺滑接棒 Sprint P9！"
    },
    {
      id: "SPRINT-P7B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P7B 温馨社团小屋远景实装（33/33 .glb 满编）+ 全场景真实物理比例校准",
      summary: "已审计通过：Batch 4 全部 5 件社团房间远景壳与 4 把实木餐椅 .glb 入库（全仓 33/33 满编），新建 clubroom_backdrop_builder.gd(91行) 挂载夕阳窗光与暖吊灯柔光（暗场自动压暗不抢戏）；全套桌边 7 件道具按真实比例 1.65×–2.50× 校准稳坐木沿零越界，桌边 4 立牌与金库吊灯/松树/马车全部比例拉齐；7 个红线文件 0 改动，95/95 全通。",
      deliverable: "commit c60d36e · 95/95 PASS · 33/33 GLB 满编实装",
      updated: "2026-12-07",
      nextStep: "P1–P4 + P6/P6B + P7/P7B 全部收官！可随时实机畅玩 c60d36e。"
    },
    {
      id: "SPRINT-P7",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P7 商业感精装：战斗与机关 3D 动效 (#14A) + 望月手账主菜单封面页 (#4C-2 前半)",
      summary: "已审计通过：新增 combat_animation_director.gd(289行) 与 title_screen_ui.gd(145行)，实装走格跳步/攻防前扑/受击震颤/prone与濒死78°真卧姿/施法双环光效/击退爆点/实体滚木翻滚与古铜吊灯坠落 3D 机关动画，及无黑幕直透 3D 实景的望月杂志风主菜单封面页与环绕镜头；5 个红线文件 0 改动，94/94 全通。",
      deliverable: "commit dde0fee · 94/94 PASS · 3 图实机终审通过",
      updated: "2026-12-07",
      nextStep: "总指挥已独立审计通过，立刻接入 Batch 4 社团小屋远景壳！"
    },
    {
      id: "SPRINT-P6B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P6B 全道中 3D 微缩实景舞台：酒馆 / 护送马车过场 / 驿站 / 卡口 / 篝火营地 / 暗账密室",
      summary: "已审计通过：Batch 3 全部 11 件 .glb 入库（全章 28/28 手绘微缩 .glb 零闲置实装），新建 story_diorama_stage.gd(320行) 落地 6 大道中 3D 立体书实景舞台与专属氛围光，scene_explore_ui 升级为无黑幕 3D 实时锚定矢量浮标，事件/营地卡靠右轻盈化不遮挡中央舞台，顺手接入滚木堆机关与黄铜立牌底座；5 个红线警戒文件 0 改动，92/92 全通。",
      deliverable: "commit f3de2c9 · 92/92 PASS · 28/28 GLB 全装满",
      updated: "2026-12-06",
      nextStep: "P1–P4 + P6 + P6B 全部工程与美术精修收官！请实机全流程试玩，准备共创 P5 命名与卡组重设计。"
    },
    {
      id: "SPRINT-P6",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P6 全场景去毛坯精装：接入 17 件 Blender 手绘 .glb + 真比例木桌放大立牌 + 定制 SVG 图标 (#7/#10/#12)",
      summary: "已审计通过：17 件带内嵌 PBR 贴图 .glb 与 hero_d20_faces.json 无损入库，替换实木餐桌/7件桌边道具/放大1.82-2.05m 4席位立牌/两幕微缩舞台/手绘笔触地砖/真3D陶瓷烫金D20与 28 枚莫兰迪矢量 SVG 图标；5 个红线警戒文件 0 改动，90/90 全通。",
      deliverable: "commit b4d511d · 90/90 PASS · 4 张实机全景终审通过",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，立即衔接 Sprint P6B 全道中 3D 实景舞台！"
    },
    {
      id: "SPRINT-P4",
      session: "godot_core",
      priority: "P1",
      status: "done",
      title: "Sprint P4 博德风背包与纸娃娃装备槽重做 (#13)",
      summary: "已审计通过：新建 equip_slot_widget.gd(212行) 与 paperdoll_panel_helper.gd(252行)，重构 character_sheet_ui/tabs 打造左侧博德风纸娃娃舞台(中大幅立绘+左双武器槽+右三腰带槽)+右侧5列规整15格拖拽/点击背包与底部双栏对比卡；88/88全通。",
      deliverable: "commit e74a6bd · 88/88 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，随时按 Tab/I 体验拖拽换装！"
    },
    {
      id: "SPRINT-P3",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P3 叙事与 DM 存在感：中底逐字头像字幕区 (#2) + 酒馆探索/马车过渡/DM 全程解说 (#5)",
      summary: "已审计通过：升级 story_subtitle_ui.gd（中底双模式 28字/秒 逐字头像字幕、专属色条、战斗抬升零遮挡），瘦身 campaign_event_ui.gd 剥离对白；新增前情提要+橡木酒馆 4 热点自由探索+马车伏击过场与纯核心 dm_narrator_service.gd（11 类战斗高频解说）；86/86 全通。",
      deliverable: "commit efee484 · 86/86 PASS · 最大 396 行（tabletop_controller 降至 390 行）",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，实机体验剧情节奏与顾哲解说！"
    },
    {
      id: "SPRINT-P2",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P2 交互与检定重做：卡牌严格指向分流 (#8) + 博德风紧凑检定台与静态双骰滚动 (#3/#4)",
      summary: "已审计通过：全 70 张牌 + 9 道具 100% 分流 enemy/ally/dead_ally/self_or_global/reaction_only（非敌方零红格、无指向中央暖金释放光圈）；新建 bg3_dice_stage.gd 真 3D 单/双正二十面体（静态蓄力→滚动弹跳定格→保留骰金环/淘汰骰变灰）与 442×318 紧凑博德风检定台（1.35s 自动收起）；83/83 全通。",
      deliverable: "commit c134b14 · 83/83 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，随时可开游戏验双骰与精准指向！"
    },
    {
      id: "SPRINT-P1",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint P1 紧急修护：开发者跳转模式 (F9) + 停 BGM + 先选人后开局 + 清顶栏修情绪条",
      summary: "已审计通过：新增 F9 开发者调试条（秒跳 N1~N7/结局、秒赢、发铜印+全线索、濒死、调4档DM情绪）、彻底停用粗糙BGM、修复先选7选3再进N1启动时序、移除顶栏7节点剧透进度并根治DM情绪条溢出；81/81全通。",
      deliverable: "commit a58782b · 81/81 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，可直接按 F9 验 N1–N7。"
    },
    {
      id: "SPRINT-R4",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R4 合龙收官：首章 7 节点可串联模组 + 《巫光》随机线索池 + 桌边席位 1+1 双频道台词",
      summary: "已审计通过：落地7节点第一章与N6铜印隐藏密室、开局随机3变量(藏点/Boss弱点/隐形说服偏好+5/-3)、按N打开不剧透线索本(设置可开休闲高亮)、4种喜剧结局与第2章伏笔、Seat_DM/P1~P3 桌边1+1漫画气泡；81/81 全通。",
      deliverable: "commit 9e9c337 · 81/81 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "全部 Wave 1A–3B 核心设计正式合龙！"
    },
    {
      id: "SPRINT-R3",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R3 工程落地：三面纸雕微缩舞台 + 4 套灯光运镜伪动画 + 桌边全景席位锚点",
      summary: "已审计通过：落地三面纸雕松林/砖墙微缩舞台与升降换景、双焦段智能构图(滚轮/右键/R复位)、4套JSON灯光运镜模板(埋伏细聚光/推镜+底部头像字幕框/DM红温染边/精简开关)及Seat_DM/Seat_P1~P3小道具与都市立牌锚点；76/76全通。",
      deliverable: "commit d019872 · 76/76 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，进入最后一轮合龙 Sprint R4。"
    },
    {
      id: "SPRINT-R2B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R2B 交互收口：直接拖/点牌指怪（取消选目标弹窗）+ 动态双色格范围 + 命中率/期望伤/击退预览",
      summary: "已审计通过：彻底消灭文字选目标弹窗，落地拖拽/两段点击/双兼容3模式直指目标、仅点/拖牌动态亮暖红+淡琥珀双色格(已移动外圈清零)、精确命中率%/期望伤/精通标签浮签与3D发光虚线击退轨迹；74/74 全通。",
      deliverable: "commit ea44502 · 74/74 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，无缝进入 Sprint R3。"
    },
    {
      id: "SPRINT-R1B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R1B 工程落地：每幕可变尺寸立体方格核心（3 级高低差 / 掩体 / 击退碰撞 / 常规怪意图）",
      summary: "已审计通过：新增 data/boards.json（第1战7×5 / Boss战9×6）、grid_board_state.gd（BFS移动、高地优势、push撞墙+3/坠落+4倒地）、enemy_intent_service.gd（头顶明牌意图）与 3D 高低差砖块渲染；tabletop_controller.gd 成功瘦身至 306 行；70/70 全通。",
      deliverable: "commit b99219d · 70/70 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，无缝切入 Sprint R2B 指向交互收口。"
    },
    {
      id: "SPRINT-R2A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R2A 插队换脸：大刀阔斧精简 <15% 极简 HUD + 折叠战报 + 死亡豁免条 + 中央掷骰仪式",
      summary: "已审计通过：彻底拆除旧版 51% 占屏厚板与 11 枚旧按钮；HUD 压至 ~14.4%（顶部 376×38 微胶囊 + 右上 3 图标 + 居中悬浮 Dock），新增折叠战报抽屉(L)、设置浮层、头顶 3 绿/3 红死亡豁免圆点条与分级中央 3D 检定仪式台。",
      deliverable: "commit ee0f90a · 64/64 PASS · 最大 396 行",
      updated: "2026-12-06",
      nextStep: "总指挥已独立审计通过，待你实机体验验收。"
    },
    {
      id: "SPRINT-R1A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Sprint R1A 工程落地：装备造牌核心 + 4 维属性 + 全局背包腰带 + 博德角色总览页",
      summary: "已审计通过：新增 weapons.json(16件装备/6项2024武器精通) 与 items.json、4维属性、1主+1备免费切武器、保底卡与免费换牌、全局持久背包+3格腰带、Tab/I 博德风角色总览页；64/64 无头全通（旧版战斗按钮栏待 R2 彻底精简）。",
      deliverable: "commit 7a33627 · 64/64 PASS · 最大 395 行",
      updated: "2026-12-06",
      nextStep: "底层引擎已稳，下一步解决旧战斗 UI 冗余与立体方格。"
    },
    {
      id: "PLAN-W2",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Wave 2 博德级手感与信息减负：精简UI (#6) + 指向交互/范围/命中率 (#15) + 掷骰仪式 (#3)",
      summary: "已锁版：常驻HUD<15%让位舞台；点棋子只显移动格、点/拖牌才显双色范围(无移动力不画外圈)+命中/期望伤/击退预览+设置切拖拽/点击；分级3D掷骰仪式台；头顶死亡豁免圆点条；折叠战报抽屉+按T嵌套词条。",
      deliverable: "game_evolution_master_plan.md 第六节（Wave 2 锁版）",
      updated: "2026-12-06",
      nextStep: "已锁版，流转至 Wave 3A 舞台视角与打光运镜设计。"
    },
    {
      id: "PLAN-W1B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Wave 1B 系统底座：装备武器造牌 (#1) + 全局道具 (#2) + 博德风背包属性页 (#7)",
      summary: "已锁版：1主+1备武器(每轮免费切1次)、允许硬拿非熟练武器(失+2命中与2024武器精通+大失败嘲讽)、法器统一造牌(戏法保底+高环消耗)、全局背包+3格快捷腰带(2消耗+1无限工具)、4维属性(体魄/灵巧/智识/魅力)与博德风总览页。",
      deliverable: "game_evolution_master_plan.md 第五节（Wave 1B 锁版）",
      updated: "2026-12-06",
      nextStep: "Wave 1 底层底座已全部锁版，流转至 Wave 2。"
    },
    {
      id: "PLAN-W1A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Wave 1A 设计重构：卡牌×棋盘融合核心 (#12) + 解谜战损难度哲学 (#11)",
      summary: "已锁版：暗夜之子式「装备造牌驱动战棋」+ 每幕可变尺寸立体方格舞台 + 逐人先攻(1移+3AP) + 左侧1张武器保底卡/右侧4张混合手牌/每轮1次换牌 + 常规怪明牌意图与精英Boss弱点双层解谜。",
      deliverable: "game_evolution_master_plan.md 第四节（Wave 1A 锁版）",
      updated: "2026-12-06",
      nextStep: "设计已定锚，流转至 Wave 1B。"
    },
    {
      id: "PLAN-W3B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Wave 3B 模组剧本与灵魂台词：条件分支 + 《巫光》式随机线索/弱点池 (#10) + 跑团台词系统 (#9)",
      summary: "已锁版：7–8节点可串联第一章模组；开局随机3变量(信物/弱点/NPC隐形偏好)配默认不剧透线索本(设置可开高亮)；Flag条件汇流树(1隐藏节点+3~4结局)；底部字幕框与桌边席位1+1气泡双频道分离；3层250–300句口语台词池。",
      deliverable: "game_evolution_master_plan.md 第八节（Wave 3B 锁版）",
      updated: "2026-12-06",
      nextStep: "全部核心设计波次（Wave 1A–3B）已 100% 锁版，进入 R1–R4 工程落地。"
    },
    {
      id: "PLAN-W3A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Wave 3A 舞台化桌面与演出：桌边全景席位 (#4) + 高低差舞台/隔断/打光运镜 (#5)",
      summary: "已锁版：双焦段智能构图；微缩沙盘底座+3级物理高低差+三面纸雕半墙隔断；4套数据驱动灯光运镜伪动画模板(埋伏细聚光/登场推镜+底部头像字幕/阶段变光)；桌面小物件+Seat_DM/P1~P3锚点配都市2D立牌过渡。",
      deliverable: "game_evolution_master_plan.md 第七节（Wave 3A 锁版）",
      updated: "2026-12-06",
      nextStep: "已锁版，流转至 Wave 3B 模组与台词设计。"
    },
    {
      id: "PLAN-W4",
      session: "godot_core",
      priority: "P2",
      status: "waiting",
      title: "Wave 4 精装与阶段3目标：棋子动画特效 (#14A) + 关键过场 (#14B) + 3D交互小屋 (#8)",
      summary: "补齐棋子倒地卧姿/表情/攻击施法特效与关键节点过场；待桌面核心玩法过门禁后，正式解锁可走动/摸猫罗宾/换台/组牌的3D小屋大厅。",
      deliverable: "动效精装包 + 阶段3 3D小屋大厅",
      updated: "2026-12-06",
      nextStep: "严守范围红线，桌面核心定型过门禁后再启动。"
    },
    {
      id: "TASK-4C2",
      session: "godot_core",
      priority: "P1",
      status: "waiting",
      title: "Demo 打包发测：导出 Windows 试玩包 .exe（供门禁 2 朋友盲测）",
      summary: "标题页（P7）、纪念战报 PNG（P9）、正式 Boss 立牌（P10A）均已完成；本项仅余最终导出独立 Windows .exe 试玩包，待开发者拍板进入门禁 2 朋友盲测时触发。",
      deliverable: "可发朋友盲测的完整 Windows .exe 试玩包",
      updated: "2026-12-09",
      nextStep: "等 v2.0 必做视觉/玩法收口并获开发者确认后导出。"
    },
    {
      id: "TASK-4C1",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Task #4C-1（模块 C 核心）：4 节点一幕闭环 + 奇遇 + 营地构筑 + 税务总署 Boss 战",
      summary: "落地 4 节点直通迷你一幕（第1战→路途奇遇1d20检定与卖惨换优势→营地50%短休/双胞胎拉起/3选1抓牌含4张稀有整活牌/删基础牌→《地精税务总署：“铁爪”克拉格》3路线Boss战），全员状态跨节点继承。",
      deliverable: "commit 3f1bd6e · 56/56 PASS · 整幕通关率 62.0% · 最大 394 行",
      updated: "2026-12-05",
      nextStep: "总指挥已独立审计通过。"
    },
    {
      id: "TASK-4B2",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Task #4B-2：全按钮悬停 Tooltip + D&D 5e 死亡豁免与复活",
      summary: "落地全界面手账风悬停说明（含不可用原因动态提示），实装 alive/dying/stabilized/dead 四态、0AP 反应卡救命、红温补刀铁律、急救/复活卷轴/职业复活/PUB_10《双胞胎兄弟顶班》。",
      deliverable: "commit 9c6ab5c · 50/50 PASS · 最大 393 行",
      updated: "2026-12-05",
      nextStep: "总指挥已独立审计通过。"
    },
    {
      id: "TASK-4B",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Task #4B：全员 7 主角实装 + 战前 7 选 3 车卡组队",
      summary: "补齐苏茸/姜炽/周凛/沈鸦立牌、都市头像、4 套 12 张合规起始牌组与奇幻/都市技能，通过 7 选 3 混搭 100 局压测。",
      deliverable: "commit 4df7d52 & 0ba2e24 · 46/46 PASS",
      updated: "2026-12-04",
      nextStep: "已完成并合入主线。"
    },
    {
      id: "TASK-4A",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Task #4A：D&D 精准反应、都市技能、DM 导演与台词气泡",
      summary: "实装通用借机攻击与职业反应（共享 1/1 反应令牌）、都市被动/主动技能、DM 顾哲回合预告与防重叠漫画气泡。",
      deliverable: "commit 26ad9d5 · 35/35 PASS",
      updated: "2026-12-04",
      nextStep: "已完成。"
    },
    {
      id: "TASK-3C",
      session: "godot_core",
      priority: "P0",
      status: "done",
      title: "Task #3A ~ #3C-3：纯核心、2.5D 立体书桌板与望月手账换肤",
      summary: "完成纯 RefCounted 确定性核心、莫兰迪墨线 Toon 棋盘与立牌、D&D 1 级职业包、三段 3D D20 滚骰演出与响应式缩放。",
      deliverable: "commit 9f76800 · 27/27 PASS",
      updated: "2026-12-03",
      nextStep: "已完成。"
    },

    // --- 角色设计与 2D 美术会话 ---
    {
      id: "ART-04",
      session: "art_2d",
      priority: "P1",
      status: "done",
      title: "第 1 幕 Boss 战 3 枚 + N4 副官共 4 枚正式怪物立牌（Krea2 配方 V）",
      summary: "已审计通过并目检 4 格验收合图：暴躁监工「铁爪」克拉格、地精精算师「算盘精」、凶暴税犬「大黑牙」、N4 稽查副官「暗银裁判官」4 枚 1024px 透明暖米白模切立牌 PNG 全部落盘至 D:\\AI\\TableFlip_3D_Lab\\art_standees\\，品质拉满！",
      deliverable: "4 枚 1024px RGBA 配方 V 模切立牌 PNG + 4 格合图",
      updated: "2026-12-07",
      nextStep: "已正式交接 Godot Sprint P10A 秒速换装。"
    },
    {
      id: "ART-03",
      session: "art_2d",
      priority: "P1",
      status: "done",
      title: "28 套画风配方全景图鉴 + 独立约稿生图会话模板",
      summary: "整理 #01–#28 测试配方全图鉴与高清原图浏览册，输出 L4 → T4 防爆显存独立生图启动规范。",
      deliverable: "commit 4eee584 & debd41e",
      updated: "2026-12-04",
      nextStep: "随时可直接开新会话复产。"
    },
    {
      id: "ART-02",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "P1 林知夏（都市态）3D A-Pose 三视图 + 独立大衣正背",
      summary: "产出方案 A 内搭正/侧/背三视图 + 独立浮空大衣正/背与红线校准图（最大对齐误差 1.08%），已直接用于外包改模需求单。",
      deliverable: "commit 4248ec3 · turnaround_check_grid.png",
      updated: "2026-12-04",
      nextStep: "已完成并投入外包。"
    },
    {
      id: "ART-01",
      session: "art_2d",
      priority: "P0",
      status: "done",
      title: "全员 7 主角 + DM 顾哲双形态立绘封版（含周凛重绘）",
      summary: "7 位主角都市/奇幻双形态 + DM 顾哲立绘全员定稿；周凛历经 4 轮返修锁定 21 岁阳光金发蓝围巾学长形象并同步进工程。",
      deliverable: "commit ac96432 & 0ba2e24",
      updated: "2026-12-04",
      nextStep: "全员封版。"
    },

    // --- 文案与台词会话 ---
    {
      id: "TXT-02",
      session: "writing_audio",
      priority: "P1",
      status: "in_progress",
      title: "跑团台词系统专项设计 (#9) + 手写精修词库（data/banter.json）",
      summary: "系统规划台词显示位置、触发方式、触发池规模与「熟人开黑」文风；同步将现有 21 事件/159 条占位台词逐步替换为真正有朋友感的鲜活对白。",
      deliverable: "《台词系统专项设计案》+ data/banter.json 精修版",
      updated: "2026-12-06",
      nextStep: "归入 Wave 3 专项设计，与模组剧本 (#10) 协同打磨。"
    },
    {
      id: "TXT-03",
      session: "writing_audio",
      priority: "P1",
      status: "done",
      title: "商用合规桌面实录音效 + 暖调酒馆/桌游 BGM 升级（独立音频总监会话）",
      summary: "已审计通过：16/16 项商用许可核验 ALL PASS（CC0 1.0 / CC-BY 4.0 / Mixkit Free，零 AI 版权风险），交付 6 首 -16.00 LUFS 循环 .ogg BGM 与 10 条 44.1kHz 零爆音实录 .wav 音效至 D:\\AI\\TableFlip_3D_Lab\\audio_pack\\，附完整 LICENSE_LEDGER.md 与 Credits 署名文本。",
      deliverable: "6 首 BGM + 10 条 SFX + LICENSE_LEDGER.md（16/16 ALL PASS）",
      updated: "2026-12-07",
      nextStep: "正式交接 Godot Sprint P8 接入游戏。"
    },
    {
      id: "TXT-01",
      session: "writing_audio",
      priority: "P1",
      status: "done",
      title: "初版全员吐槽台词池搭建（21 事件 / 219 句）",
      summary: "完成 7 主角 + DM 顾哲覆盖战斗、大失败、嘴炮、掀桌、复活等 21 类触发点的占位台词库并通过巡检。",
      deliverable: "commit a8d6e8e & c1393ff",
      updated: "2026-12-04",
      nextStep: "已就位，转入人工精修。"
    },

    // --- 3D TA 实验室与外包线 ---
    {
      id: "3D-PROPS-05",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "Blender 5.2 MCP 场景工坊 Batch 5C（方案 1 · Poly Haven + Sketchfab CC0/CC-BY 高精度摩登沙龙 12 件套）",
      summary: "🎉 双视角实拍惊艳封神 PASS！采用 100% 商用合规 CC0/CC-BY 4.0 高精度实景模型统一莫兰迪调色：38×33×22m 黄金紧凑尺度、自然垂坠亚麻窗帘+深凹夕阳大窗、47°俯视清晰入画的巨型陷入感绒面豆袋+5只毛绒娃娃、茂盛龟背竹、黑胶意式咖啡吧、多球黄铜吊灯与 Poly Haven 真皮/拉扣餐椅，附完整 CLUBROOM_LICENSE_LEDGER.md！",
      deliverable: "12 件高精度沙龙 .glb + 双视角实拍图 + CLUBROOM_LICENSE_LEDGER.md",
      updated: "2026-12-07",
      nextStep: "已正式交接 Godot Sprint P10B 一键实装进主工程！"
    },
    {
      id: "3D-PROPS-04",
      session: "lab_3d",
      priority: "P1",
      status: "done",
      title: "Blender 5.2 MCP 场景资产工坊 Batch 4（温馨桌游社团房间静态远景壳 + 4 实木椅）",
      summary: "已审计通过：5 件社团房间静景远景与实木餐椅 .glb（暖木地板+编织地毯、三面夕阳格窗护墙板+地图挂画、桌游盒满载大书柜、配套软垫餐椅、高悬三头黄铜吊灯）全部落盘并通过合景渲染目检，累计 33/33 件统一绘本风 3D 资产收官！",
      deliverable: "5 件带贴图社团房间远景与餐椅 .glb（总计 33/33 收官）",
      updated: "2026-12-07",
      nextStep: "正式交接 Godot Sprint P7B 一键接入背景，Blender 工坊可安心休整。"
    },
    {
      id: "3D-PROPS-03",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "Blender 5.2 MCP 场景资产工坊 Batch 3（全道中 3D 微缩场景 11 件套）",
      summary: "已审计通过：11 件道中微缩实景 .glb（酒馆吧台/酒桌/橡木桶、完好香料篷车、滚木机关、林间驿站木亭、稽查卡口闸杆岗亭、篝火铜锅/帆布帐篷、密室烛光红木账桌、通用黄铜立牌底座）全部落盘并合景目检通过！累计 28/28 件全章微缩 3D 资产大满贯！",
      deliverable: "11 件带贴图 .glb（总计 28/28 全章 3D 资产大满贯）",
      updated: "2026-12-06",
      nextStep: "全部 28 件资产已交付 Godot Sprint P6B 接入。"
    },
    {
      id: "3D-PROPS-02",
      session: "lab_3d",
      priority: "P1",
      status: "done",
      title: "Blender 5.2 MCP 场景资产工坊 Batch 2（现实桌边 7 道具 + 税务总署金库 3 件套）",
      summary: "已审计通过：10 件高颜值带贴图 .glb（3折DM挡板/木骰盘/红茶杯/零食碗/冷饮杯/模组笔记/手机 + 金库砖墙/档案书架/自发光古铜大吊灯拱梁）全部落盘并通过合景渲染目检，累计 17 件全套微缩资产已齐备！",
      deliverable: "10 件带内嵌 PNG 贴图 .glb（累计 17 件就位）",
      updated: "2026-12-06",
      nextStep: "正式交接 Godot Sprint P6 全场景去毛坯精装接入。"
    },
    {
      id: "3D-PROPS-01",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "Blender 5.2 MCP 并行场景资产工坊 Batch 1（胡桃木长桌 + 绒布垫 + 林地套件 + D20）",
      summary: "已核验 7 件 .glb + 7 件 .blend + hero_d20_faces.json 全部落盘至 D:\\AI\\TableFlip_3D_Lab\\blender_props\\（内嵌 512/1024px 手绘 PBR 贴图，原点与高度严丝合缝匹配桌垫 Y=0.036）。",
      deliverable: "7 件带贴图 .glb（桌/双松树/苔藓岩/木栅栏/翻倾马车/陶釉D20）",
      updated: "2026-12-06",
      nextStep: "已入库待 Sprint P6 统一接入 Godot。"
    },
    {
      id: "3D-04",
      session: "lab_3d",
      priority: "P1",
      status: "waiting",
      title: "林知夏（都市态）3D 改模外包：nikome 排单施工",
      summary: "已与 6 年 100% 好评改模师 nikome 敲定方案与报价（940 元），排期 12.25 开工；头部 UV 已实测白底独立拆分，无需照 AI 图重绘眼妆。",
      deliverable: "带 165 表情 + 物理骨链的 .vrm / .glb + 贴图源文件",
      updated: "2026-12-05",
      nextStep: "拍单锁 12.25 档期，买齐 BOOTH 6 件配件发网盘。"
    },
    {
      id: "3D-05",
      session: "lab_3d",
      priority: "P1",
      status: "waiting",
      title: "林知夏 3D 成品进 Godot 4.7.2 实验室实机验收",
      summary: "待 12.25 后交付，立即由 3D TA 会话加载进 TableFlip_3D_Lab 验证 165 表情、SpringBone 物理飘动、无鼻影 NPR 着色与穿模情况，验完再付尾款。",
      deliverable: "实验室多角度实机截图 + 验收报告",
      updated: "2026-12-05",
      nextStep: "等待 nikome 交付。"
    },
    {
      id: "3D-06",
      session: "lab_3d",
      priority: "P2",
      status: "todo",
      title: "后续角色 3D 规划（女性复用 Inori/Vivi + 男主 Watarino Noa）",
      summary: "林知夏金丝雀跑通后，决定其余 6 位主角是继续外包改模还是由你自学 Blender 自行换装；男主候选首选 Watarino Noa（¥4,500，Fanbox 条款明许 Steam 商用）。",
      deliverable: "其余 6 主角 + DM 顾哲 3D 复产方案",
      updated: "2026-12-05",
      nextStep: "等林知夏验收通过后再拍板。"
    },
    {
      id: "3D-01",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "#3D-01：Godot 4.7.2 NPR 渲染 + 165 表情 + SpringBone 实验室",
      summary: "在仓库外搭建 TableFlip_3D_Lab 预览器，验证 .vrm 改后缀 .glb 免插件直通 Godot，落地无鼻影莫兰迪 Toon Shader 与原生 29/14 条物理骨链。",
      deliverable: "D:\\AI\\TableFlip_3D_Lab\\godot_3d_preview\\",
      updated: "2026-12-04",
      nextStep: "已验收通过，随时可承接林知夏成品。"
    },
    {
      id: "3D-02",
      session: "lab_3d",
      priority: "P0",
      status: "done",
      title: "商用合法女性底模采购 + 林知夏全套 BOOTH 配件版权核验",
      summary: "购入 RoloArt Inori + Vivi（Fab.com 商用许可），逐条核实 sashimaru 大衣/长裙、.noir 短靴、鴉屋さん 瞳孔、Terai 发型、#ikshop 腕表均 100% 允许商用游戏，并生成改模长图。",
      deliverable: "改模需求单_长图.jpg + 商用许可台账",
      updated: "2026-12-05",
      nextStep: "全部验证绿灯。"
    },

    // --- 个人推进 & 盲测 & 自学 ---
    {
      id: "ME-01",
      session: "personal_playtest",
      priority: "P0",
      status: "todo",
      title: "门禁 2 真人盲测冲刺（当前 0 / 5 局）",
      summary: "邀请朋友共屏或发试玩包完成累计 ≥ 5 局盲测，记录至 docs/PLAYTEST_LOG.md，检验笑点密度、节奏与 3 条破局路线体验。",
      deliverable: "docs/PLAYTEST_LOG.md ≥ 5 条有效记录",
      updated: "2026-12-05",
      nextStep: "可先自己测 1–2 局 9c6ab5c，模块 C 完工后集中拉朋友打满 5 局。"
    },
    {
      id: "ME-02",
      session: "personal_playtest",
      priority: "P1",
      status: "todo",
      title: "BOOTH 拍齐林知夏 6 件商用配件并打包发 nikome",
      summary: "购入 sashimaru 大衣与长裙、.noir 短靴、鴉屋さん 彼岸花瞳孔、Terai Country 发型、#ikshop 腕表（合计 ¥4,950 ≈ 235 元），与 Inori 原包一起传网盘。",
      deliverable: "林知夏改模完整素材网盘包",
      updated: "2026-12-05",
      nextStep: "先确认拍单锁住 12.25 档期，再下单采购配件。"
    },
    {
      id: "ME-03",
      session: "personal_playtest",
      priority: "LONG",
      status: "in_progress",
      title: "Blender 4.x 二次元角色建模与改模体系化自学",
      summary: "使用独立学习导师会话按三阶段推进：阶 1（改模/换装/导 Godot）→ 阶 2（头发/服装/小道具）→ 阶 3（独立造二次元角色与表情键），用实战小作业 + 线框验收驱动。",
      deliverable: "长期能力积累，逐步降低后续角色 3D 外包成本",
      updated: "2026-12-05",
      nextStep: "用刚才的导师初始化提示词开启学习会话并完成摸底。"
    },

    // --- 总指挥审计与纪律 ---
    {
      id: "CMD-01",
      session: "commander",
      priority: "P2",
      status: "done",
      title: "清理仓库内未跟踪的 Booth 调研目录",
      summary: "已将 docs/research/20261205_Booth服装调研/（含 6.86MB booth服装调研.docx）完整无损迁移至 D:\\AI\\TableFlip_3D_Lab\\20261205_Booth服装调研\\，主仓库 git status 现已 100% 干净零未跟踪文件，check_repo 6/6 全绿。",
      deliverable: "git status 零杂项未跟踪文件（原文件完整归档至 3D Lab）",
      updated: "2026-12-07",
      nextStep: "已完成。"
    },
    {
      id: "CMD-02",
      session: "commander",
      priority: "P1",
      status: "done",
      title: "上线网页版全景看板并接入每次交接更新机制",
      summary: "独立建站于 D:\\AI\\TableFlip_Dashboard\\（不污染主仓白名单），支持本地双击与 GitHub Pages 在线访问，每次回传交接单由总指挥同步更新 data.js。",
      deliverable: "D:\\AI\\TableFlip_Dashboard\\index.html + data.js",
      updated: "2026-12-05",
      nextStep: "如需公网随时查看，推到 GitHub 新建 TableFlip-Dashboard 仓库开启 Pages 即可。"
    }
  ],

  history: [
    {
      date: "2026-12-09 14:38",
      session: "godot_core",
      commit: "7e1b793",
      title: "Sprint P13A 独立审计 PASS — 酒馆 3 人小队自由漫步 + 1.5s 徘徊三阶高亮 + NPC 棋子与暗调探索 UI（133/133）",
      detail: "新建 explore_party_roamer.gd(259行) 与 diorama_npc_helper.gd(165行)：实现酒馆 3 人无白边高清小队 WASD/点地自由漫步与编队跟随、家具碰撞推离、领队头像切换、热点远/近/1.5s徘徊三阶高亮与按E交互、酒保/暗袋/双醉地精/老车夫与驿站伙计棋子，以及全暗调零Emoji探索 UI；check_repo 6/6 PASS，Godot 133/133 PASS，135 个 .gd 全 ≤400，10 警戒文件 0 净增。"
    },
    {
      date: "2026-12-09 14:07",
      session: "godot_core",
      commit: "10bd5b3",
      title: "Sprint P12D 独立审计 PASS — 装入 Batch 7B 全 9 件哑光微缩沙盘（46/46 GLB）+ 棋盘暖顶柔光（130/130）",
      detail: "无损覆写双幕底盘/松树/苔岩并新增岩崖高台、繁花灌木 A/B 与三层丘陵（全仓 46/46 GLB）；森林高台彻底淘汰裸 BoxMesh 换真岩崖、灌木格改刷真花丛、三面布置丘陵围景；stage_lighting_director 新增无阴影暖顶补光并联动暗场压暗；check_repo 6/6 PASS，Godot 130/130 PASS，132 个 .gd 全 ≤400，10 警戒文件 0 净增。"
    },
    {
      date: "2026-12-09 11:52",
      session: "lab_3d",
      commit: "BATCH-7B PASS",
      title: "Blender Batch 7B 独立审计 PASS — 9 件沙盘/植被/岩崖重烘 Poly Haven CC0 实拍微粒 + 莫兰迪哑光干扫材质",
      detail: "零几何破坏保留全部 9 件白模，引入 7 组 Poly Haven CC0 1.0 实拍微粒底纹 + Cycles 3D 冷暖 AO 与曲率干扫烘焙（7 件道具合一为单材质 3 贴图），锁定哑光 Roughness 0.85–0.96 彻底消除橡胶反光；9/9 .glb 均 meshes=1/lights=0/cams=0，版权台账 100% CC0 合规，主仓 0 触碰，就绪装入 Godot（Sprint P12D）。"
    },
    {
      date: "2026-12-09 11:25",
      session: "godot_core",
      commit: "d63ee51",
      title: "Sprint P12C 独立审计 PASS — 纯拖牌去圆圈 + 克制战术指示与平滑弧线 + 装备/战斗统一交互语法（128/128）",
      detail: "落地实机试玩 #1/#3/#4/#5 全部改造：删除拖牌中央圆圈/横线并修正先紧后松阻滞手感；淘汰荧光蓝橙色块与浮空方块连线，改用暖象牙细金镶边+平滑渐隐弧光带+双环黄铜落点；装备栏严格单击详查/双击&拖拽穿脱；新增 card_inspect_popover.gd(178行) 落地三翼单击微弹详查、备用武器双击切枪与点空白取消，升级战斗左下透明高清头像；check_repo 6/6 PASS，Godot 128/128 PASS，131 个 .gd 全 ≤400，原 9 警戒文件 0 净增（hand_bar_ui 392 行新入警戒名单）。"
    },
    {
      date: "2026-12-08 23:00",
      session: "godot_core",
      commit: "5ec6214",
      title: "Sprint P12A 独立审计 PASS — 83/83 枚 2D 美术满图入库 + 博德 3 式 8 部位装备系统 + 营地微瑕收口（124/124）",
      detail: "覆写 REV-09 v2 卡面 PUB_01/PUB_02 并导入全套 ART-05B 34 枚（全牌库 70/70 卡 100% 满图）；新增 data/armor_gear.json 与纯核心 armor_gear_service.gd(281行) 落地 8 部位穿脱、AC/HP/四维/棋盘移动力联动、3 件稀有饰品自动注卡与存档往返；升级暗调 8 部位纸娃娃与 3 张 Vulkan 实机图验过；check_repo 6/6 PASS，Godot 124/124 PASS，129 个 .gd 全 ≤400，9 警戒文件 0 净增。"
    },
    {
      date: "2026-12-08 22:32",
      session: "godot_core",
      commit: "9464d73",
      title: "REV-11 独立审计 PASS — 14 张 680×1024 高清归一化透明立绘 + 选人零漂移 + 暗调营地/事件（120/120）",
      detail: "离线生成全部 14 张 680×1024 RGBA 归一化立绘（脚底齐平 95.6%–95.8%，身高 86.8%–87.0%），stage_spotlight_fx 从 381 行瘦身至 260 行，stage_slot_card 根治连点切人高度漂移，底栏切片改用高清头肩裁切，营地/事件切换暗调沙龙风，终局改用无白边奇幻图；check_repo 6/6 PASS，Godot 120/120 PASS，9 警戒文件 0 净增。非阻挡微瑕：营地顶栏 3 人小方头像仍带白底、删基础牌按钮仍显原始 ID。"
    },
    {
      date: "2026-12-08 22:25",
      session: "art_2d",
      commit: "REV-09 v2 PASS",
      title: "REV-09 v2（方案 A 静物/道具喜剧构图）4 张返工卡面 1:1 独立复核 PASS（83/83 2D 资产全检毕）",
      detail: "PUB_01、PUB_02、HER_L1、HER_C2 改走全静物桌面道具叙事（零人脸零人手，根除 OOC 与手部解剖错误），主 D20 面片数字与相邻拓扑 1:1 核验通过（仅 HER_C2 远景右小骰侧面字迹略糊，卡面尺寸下无影响）；主仓零触碰，已就绪随 Sprint P12A 统一导入。"
    },
    {
      date: "2026-12-08 20:32",
      session: "godot_core",
      commit: "9807578",
      title: "REV-10 独立审计 PASS — 十大高频脚本清零系统 Emoji + 浅色衣物防破洞 + 补拍 4 面板实机图（118/118）",
      detail: "清扫 10 份高频玩家面板脚本的高危 Emoji，重构选人抠底防止林知夏/周凛/陈默白衣穿洞并支持分帧预热，补齐线索本/终局卡/设置鸣谢与三浅衣选人 4 张实机图核验；check_repo 6/6 PASS，Godot 118/118 PASS。"
    },
    {
      date: "2026-12-07 19:30",
      session: "godot_core",
      commit: "5534d6c",
      title: "🏆 Sprint P10B 独立审计 PASS — 40/40 高精度 3D 资产满编 + 摩登夕阳沙龙 + 102/102 全绿收官！",
      detail: "无损接入 Batch 5C 全部 12 件高精度 CC0/CC-BY 沙龙 .glb（夕阳深凹窗+垂坠亚麻帘、47°俯视清晰入画的巨型豆袋+5毛绒娃娃、茂盛龟背竹、黑胶咖啡吧、多球黄铜吊灯与混搭皮椅），落地三层傍晚暖光(暗场联动压暗55%)、对局吊灯自动避让与音乐+16条3D CC-BY 4.0 双栏鸣谢弹窗；8 个警戒文件 0 触碰，check_repo 6/6 PASS，Godot 102/102 PASSED！"
    },
    {
      date: "2026-12-07 19:14",
      session: "lab_3d",
      commit: "BATCH-5C PASS",
      title: "🏆 Blender Batch 5C（方案 1 · CC0/CC-BY 高精度摩登沙龙 12 件套）双视角实拍惊艳 PASS！",
      detail: "彻底告别纯代码塑料感！结合 Poly Haven CC0 与 Sketchfab CC-BY 4.0 高精度实景模型统一调色，产出黄金紧凑尺度 38×33×22m 傍晚暖光沙龙：深凹夕阳窗+自然垂坠窗帘、47°俯视清晰入画的巨型陷入感绒面豆袋+5只毛绒娃娃、茂盛龟背竹、意式咖啡机与黑胶唱机边柜、多球黄铜吊灯与 Poly Haven 真皮/拉扣餐椅；100% 合规台账 CLUBROOM_LICENSE_LEDGER.md 核验 PASS，立刻派发 Godot Sprint P10B 实装！"
    },
    {
      date: "2026-12-07 18:30",
      session: "godot_core",
      commit: "ba7450e",
      title: "🎉 Sprint P10A 独立审计 PASS — 101/101 全通，全章第 1 幕正式告别全部程序占位立牌！",
      detail: "无损接入铁爪克拉格/发条女地精精算师/凶暴税犬/暗银裁判官 4 枚 1024px 配方 V 模切立牌，全章关闭 usePlaceholderStandee，N4 展示名统一避重为「暗银裁判官」并联动克拉格登场头像；8 个红线警戒文件 0 触碰，check_repo 6/6 PASS，Godot 101/101 PASSED！"
    },
    {
      date: "2026-12-07 18:10",
      session: "art_2d",
      commit: "ART-04 PASS",
      title: "🎨 ART-04 关底与副官 4 枚正式配方 V 模切立牌验收封版！（零占位残留）",
      detail: "Krea2 配方 V 产出并目检通过：铁爪克拉格(777×1024)、发条女地精精算师「算盘精」(680×1024)、凶暴税犬「大黑牙」(838×1024)、N4 苍老公会裁判官「暗银裁判官」(582×1024) 4 枚透明暖米白模切立牌 PNG，品质极佳；已立刻下发 Godot Sprint P10A 秒速换装。"
    },
    {
      date: "2026-12-07 17:11",
      session: "godot_core",
      commit: "8804889",
      title: "🎉 Sprint P9 独立审计 PASS — 无头测试正式破百（100/100）+ Batch 5B 摩登沙龙风审美升级启动",
      detail: "Godot 主仓：新建 campaign_save_service(215行)、playtest_polish_director(213行)、onboarding_tips_ui(160行) 与 report_card_exporter(68行)，落地节点自动存档与主菜单续玩、可一键存 PNG 的望月手账纪念战报卡及首战 3 步极简引导；8 个红线警戒文件 0 膨胀，check_repo 6/6 PASS，Godot 100/100 PASSED！同步登记 Batch 5 暂缓入库并转向「摩登设计师沙龙风 + 超大陷入感懒人沙发与毛绒娃娃群」(Batch 5B)。"
    },
    {
      date: "2026-12-07 16:10",
      session: "godot_core",
      commit: "efd79c4",
      title: "🎉 Sprint P8 独立审计 PASS — 6 首自适应原声 BGM + 10 条桌游实录 SFX + 双轨滑条与鸣谢页全通！",
      detail: "清理全部旧合成音，落地 Master→BGM/SFX 双总线、A/B 交叉淡化切歌、设置页独立音量滑条、Kevin MacLeod CC-BY 4.0 合规鸣谢窗及武器/法术扩展钩子；check_repo 6/6 PASS，Godot 97/97 PASS，立即接棒 Sprint P9（存档+晒图战报+3步引导）！"
    },
    {
      date: "2026-12-07 14:52",
      session: "writing_audio",
      commit: "AUDIO-PACK",
      title: "🎵 独立音频总监会话交付 PASS：6 首场景自适应 BGM + 10 条桌游实录 SFX（16/16 商用合规）",
      detail: "全部经开发者试听定案并落盘至 D:\\AI\\TableFlip_3D_Lab\\audio_pack\\：6 首 -16.00 LUFS 循环 .ogg（主菜单/酒馆/篝火/驿站/商道战/Boss战）+ 10 条 44.1kHz 零爆音 .wav（滚骰/拍牌/落棋/翻书/Nat20/Nat1/剑击/滚木/吊灯/轻点），附完整 LICENSE_LEDGER.md 与 CC-BY 4.0 Credits 署名；已立刻派发 Godot Sprint P8 接入。"
    },
    {
      date: "2026-12-07 10:04",
      session: "godot_core",
      commit: "c60d36e",
      title: "🎉 Sprint P7B 独立审计 PASS — 33/33 绘本 3D 资产满编 + 社团小屋静景壳 + 全场景真实尺度校准！",
      detail: "新建 clubroom_backdrop_builder(91行) 接入 Batch 4 暖木地板地毯/三面夕阳格窗/桌游大书柜/高悬吊灯/4把实木餐椅与2盏暗场联动柔光，彻底告别灰底虚空；按 1 Godot 单位 = 10cm 真实物理尺校准全部 7 件桌边道具(1.65×–2.50×)、4 张桌边立牌与金库吊灯(1.28×)/松树/马车；7 个红线警戒文件 0 行改动，check_repo 6/6 PASS，Godot 95/95 PASS！"
    },
    {
      date: "2026-12-07 09:46",
      session: "godot_core",
      commit: "dde0fee",
      title: "🎉 Sprint P7 独立审计 PASS + Blender Batch 4（温馨社团房间静景壳，累计 33/33 .glb）双线交付！",
      detail: "Godot 主仓：新建 combat_animation_director(289行) 与 title_screen_ui(145行)，补齐立牌跳步/冲锋/受击震颤/78°真卧姿、3D光环与滚木/古铜吊灯实体物理机关动画，以及无黑幕直透3D桌板的望月手账主菜单封面页与环绕镜头；5个红线文件0改动，check_repo 6/6 PASS，Godot 94/94 PASS。同步验收 Blender Batch 4 全部 5 件社团房间静景与餐椅 .glb（夕阳窗/地毯木地板/桌游大书柜/三头黄铜吊灯/4餐椅），即刻启动 Sprint P7B 接入场景！"
    },
    {
      date: "2026-12-06 21:20",
      session: "godot_core",
      commit: "f3de2c9",
      title: "🎉 Sprint P6B 独立审计 PASS — 28/28 手绘 3D 微缩资产全章装满（含 6 大道中 3D 立体书实景）！",
      detail: "Batch 3 全部 11 件 .glb 无损入库（密室账桌以 prop_hidden_vault_desk.glb 优雅合规通过敏感词门禁），新建 story_diorama_stage.gd(320行) 为酒馆/护送马车过场/驿站/卡口/篝火营地/暗账密室全部配上真实 3D 微缩舞台与专属灯光；酒馆移除黑幕升级为 4 枚 3D 实时投影矢量浮标，事件与营地卡靠右轻盈化不遮挡中央舞台，补齐滚木堆机关与通用黄铜立牌底座；5 个红线文件 0 改动，check_repo 6/6 PASS，Godot 92/92 PASS！"
    },
    {
      date: "2026-12-06 20:55",
      session: "godot_core",
      commit: "b4d511d",
      title: "🎉 Sprint P6 独立审计 PASS + Blender Batch 3（全章 28/28 件微缩 .glb 大满贯）双线交付！",
      detail: "Godot 主仓：无损接入 17 件 Blender 手绘 PBR .glb（胡桃木餐桌、7 件桌边道具、放大 1.82-2.05m 4 席位立牌、两幕沙盘舞台、真 3D 陶釉烫金 D20），新增手绘笔触地砖与 28 枚莫兰迪矢量 SVG 图标，5 个红线文件 0 改动，check_repo 6/6 PASS，Godot 90/90 PASS。同步验收 Blender Batch 3 全部 11 件道中微缩场景（酒馆/完好马车/滚木/驿站/卡口/篝火帐篷/暗账密室/立牌底座），累计 28 件资产齐备，立即启动 Sprint P6B 全道中 3D 实景舞台！"
    },
    {
      date: "2026-12-06 20:33",
      session: "godot_core",
      commit: "e74a6bd",
      title: "Sprint P4 独立审计 PASS + Blender 场景资产 Batch 2（累计 17 件 .glb 齐备）双线交付",
      detail: "Godot 主仓：新建 equip_slot_widget 与 paperdoll_panel_helper，重构 character_sheet_ui/tabs 落地左侧博德风纸娃娃装备槽与右侧5列15格拖拽/点击背包+底部双栏对比卡；check_repo 6/6 PASS，Godot 88/88 PASS，最大 396 行。同步验收 Blender Batch 2（DM挡板/骰盘/茶杯/零食碗/冷饮杯/笔记/手机 + 金库砖墙/书架/古铜蜡烛大吊灯拱梁），17 件手绘微缩 3D 资产已全部就位，立刻启动 Sprint P6 全场景去毛坯精装！"
    },
    {
      date: "2026-12-06 20:20",
      session: "godot_core",
      commit: "efee484",
      title: "Sprint P3 独立审计 PASS + Blender 场景资产工坊 Batch 1（7 件套 .glb）双线交付",
      detail: "Godot 主仓：story_subtitle_ui 升级中偏底 28字/秒 逐字头像字幕与非阻塞实时解说，campaign_event_ui 剥离对白瘦身，新增前情提要+橡木酒馆 4 热点自由探索+护送马车过场+纯核心 dm_narrator_service(11 类战斗触发)，check_repo 6/6 PASS，Godot 86/86 PASS，tabletop_controller 反而缩至 390 行。同步验收 Blender Batch 1：胡桃木长桌+缝边绒布桌垫、双色松树、苔藓岩、木栅栏、翻倾马车、陶釉D20 共 7 件带贴图 .glb 全部落盘并目检过关。"
    },
    {
      date: "2026-12-06 20:02",
      session: "godot_core",
      commit: "c134b14",
      title: "Sprint P2 独立审计 PASS（全 70 牌+9 道具 5 类严格指向 + 博德风紧凑双 3D D20 检定台）",
      detail: "targeting_preview_service.gd 与 card_targeting_overlay.gd 实现 enemy/ally/dead_ally/self_or_global/reaction_only 100% 严格分流（非敌方零红格、无指向中央暖金释放光圈）；新建 bg3_dice_stage.gd 真 3D 单/双正二十面体静态→滚动定格动画与 442×318 紧凑自动收起检定台；check_repo 6/6 PASS，Godot 83/83 PASS，79 个 .gd 最大 396 行。同步启动独立 Blender MCP 场景道具工坊并产出首件 hero_d20_die.glb。"
    },
    {
      date: "2026-12-06 19:36",
      session: "godot_core",
      commit: "a58782b",
      title: "Sprint P1 独立审计 PASS（F9 开发者跳转 + 停 BGM + 先选人后开局 + 清顶栏修情绪条）",
      detail: "新增 dev_tools_ui.gd(166行) 与 dev_jump_helper.gd(175行)，停用粗糙合成BGM，修复先7选3再进N1流程，移除顶栏进度剧透并用 clip_contents 根治 DM 情绪条溢出；check_repo 6/6 PASS，Godot 81/81 PASS，77个 .gd 最大 396 行。"
    },
    {
      date: "2026-12-06 19:22",
      session: "commander",
      commit: "首测体检立项",
      title: "首次深度实机体检沉淀 17 项核心改进，拆分为 Sprint P1–P6 精修排期",
      detail: "完整收纳 17 项真实体验痛点并立刻启动 Sprint P1（开发者跳转模式 F9 + 停 BGM + 先选人后开局 + 移除顶栏进度条与修 DM 情绪条溢出），同步排期 P2 博德双骰检定与精准指向、P3 DM 全程解说/中底字幕/酒馆探索、P4 博德背包、P5 命名与卡组重构、P6 全场景贴图与图标精装。"
    },
    {
      date: "2026-12-06 18:15",
      session: "godot_core",
      commit: "9e9c337",
      title: "🎉 Sprint R4 独立审计 PASS — 全部 /grill-me 改造（R1A~R4）100% 合龙！",
      detail: "落地 7 节点第一章、N6 隐藏密室、《巫光》3 大随机变量与自动线索本(N键)、Boss 3 种弱点实战生效、4 结局总结页与 Seat_DM/P1~P3 桌边 1+1 漫画气泡；check_repo 6/6 PASS，Godot 无头 81/81 PASS（第1幕整幕 65.0%），75 个 .gd 最大 396 行。正式交由开发者深度实机体验体检！"
    },
    {
      date: "2026-12-06 17:45",
      session: "godot_core",
      commit: "d019872",
      title: "Sprint R3 独立审计 PASS（三面纸雕微缩舞台 + 4 套灯光运镜模板 + 桌边 4 席位锚点）",
      detail: "新增 stage_diorama_builder / tabletop_seats_builder / stage_camera_director / stage_lighting_director / story_subtitle_ui（全部 ≤228 行）并修正 Toon Shader 聚光响应；check_repo 6/6 PASS，Godot 76/76 PASS，71 个 .gd 最大 396 行。"
    },
    {
      date: "2026-12-06 16:36",
      session: "godot_core",
      commit: "ea44502",
      title: "Sprint R2B 独立审计 PASS（直指3D目标告别弹窗 + 动态双色射程 + 精确命中/击退预演）",
      detail: "新增 targeting_preview_service.gd(323行) 与 card_targeting_overlay.gd(347行)，支持拖拽/两段点击/双兼容直指目标、未移动双色与已移动外圈清零、真实d20命中率%/期望伤/精通标签浮签与3D虚线击退轨迹；check_repo 6/6 PASS，Godot 74/74 PASS，65个 .gd 最大 396 行。"
    },
    {
      date: "2026-12-06 16:02",
      session: "godot_core",
      commit: "b99219d",
      title: "Sprint R1B 独立审计 PASS（7×5 / 9×6 可变立体方格 + 3 级高低差 + 击退物理 + 普通怪意图）",
      detail: "新增 data/boards.json、grid_board_state.gd、enemy_intent_service.gd、grid_tile_renderer.gd 与 controller_action_router.gd（tabletop_controller 瘦身至 306 行）；check_repo 6/6 PASS，Godot 70/70 PASS（第1幕整幕通关率 61.0%），62 个 .gd 最大 396 行。"
    },
    {
      date: "2026-12-06 15:40",
      session: "godot_core",
      commit: "ee0f90a",
      title: "Sprint R2A 独立审计 PASS（手术级 <15% 极简 HUD + 折叠战报 + 死亡豁免圆点条 + 中央检定台）",
      detail: "纯视图层手术级大瘦身：action_hud_ui.gd 由 386 行砍至 181 行，常驻 UI 从 >50% 压缩至 ~14.4%；新增 combat_log_drawer.gd、settings_popover_ui.gd、dice_ritual_ui.gd 与头顶 3 绿/3 红死亡豁免发光圆点；check_repo 6/6 PASS，Godot 64/64 PASS，57 个 .gd 最大 396 行。"
    },
    {
      date: "2026-12-06 15:25",
      session: "godot_core",
      commit: "7a33627",
      title: "Sprint R1A 独立审计 PASS（装备造牌核心 + 4 维属性 + 全局持久背包 + Tab 角色总览页）",
      detail: "新增 weapons.json(16装备/6项2024武器精通)、items.json、70张分色牌与 Tab/I 博德风角色总览页；check_repo 6/6 PASS，Godot 无头 64/64 PASS（整幕通关率 63.0%），53个 .gd 最大 395 行。注：实机反馈旧战斗行动条尚未删减，将在 R2 彻底瘦身至 <15% 极简桌面 HUD。"
    },
    {
      date: "2026-12-06 14:42",
      session: "commander",
      commit: "全设计蓝图锁版",
      title: "/grill-me Wave 3B 完结（Wave 1A–3B 全部定稿），拆解为 Sprint R1–R4 工程路线",
      detail: "锁版 Wave 3B 全部 5 项决策（7–8节点可串联首章、巫光式3随机变量+默认不剧透线索本、Flag条件汇流树、底部字幕与桌边席位1+1气泡双频道、3层250–300句口语台词池）；至此 16 项系统重构需求全部分解完毕，正式拆成 R1→R4 四个可独立验收的工程 Sprint。"
    },
    {
      date: "2026-12-06 14:30",
      session: "commander",
      commit: "Wave 3A 锁版",
      title: "/grill-me Wave 3A 完结：锁定双焦段桌边全景、三面纸雕微缩舞台与 4 套灯光运镜模板",
      detail: "锁版 Wave 3A 全部 4 项决策：① 双焦段智能构图(常态战术俯瞰+桌边小物件与席位入画+演出拉远摇镜)；② 微缩沙盘底座+3级物理高低差+三面纸雕半墙隔断+立体书换景；③ 4套数据驱动灯光运镜伪动画模板(含埋伏聚光/推镜头像字幕/红温染边/精简开关)；④ Seat_DM与Seat_P1~P3锚点+都市2D立牌无缝过渡3D。"
    },
    {
      date: "2026-12-06 14:24",
      session: "commander",
      commit: "Wave 2 锁版",
      title: "/grill-me Wave 2 完结：锁定极简 <15% HUD、点牌动态双色范围与博德式分级掷骰仪式",
      detail: "锁版 Wave 2 全部 5 项决策：① 常驻HUD<15%留85%空间给舞台与桌边角色；② 仅点/拖牌才亮按牌射程的双色范围(已移动不画外圈)+命中/伤/击退预览+设置切拖拽/点击；③ 分级3D掷骰仪式台；④ 头顶死亡豁免3绿/3红圆点条与极简浮标；⑤ 折叠战报抽屉+按T嵌套词条。"
    },
    {
      date: "2026-12-06 14:07",
      session: "commander",
      commit: "Wave 1B 锁版",
      title: "/grill-me Wave 1B 完结：锁定武器造牌、法器统一、全局背包腰带与 4 维博德总览页",
      detail: "锁版 Wave 1B 全部 5 项决策：① 1主+1备武器自由切(主手注入2张2024武器精通战技)；② 非熟练可硬拿但失+2命中/特效并出嘲讽；③ 法器统一造牌(戏法保底+高环本场消耗)；④ 全局背包+个人3格腰带(2消耗+1无限工具)；⑤ 精简4维属性(体魄/灵巧/智识/魅力)与Tab/I博德风总览页。"
    },
    {
      date: "2026-12-06 14:02",
      session: "commander",
      commit: "Wave 1A 锁版",
      title: "/grill-me Wave 1A 完结：确立「装备造牌驱动战棋 + 可变尺寸立体方格舞台」新核心",
      detail: "锁版 5 大底层支柱：① 暗夜之子式装备造牌驱动战棋；② 每幕可变尺寸立体方格沙盘（含高低差/隔断）；③ 严格逐人先攻轮动（1移+3AP）；④ 左侧常驻1张当前武器保底卡 + 右侧4张混合抽牌 + 每轮1次免费换牌；⑤ 常规怪明牌意图 + Boss/精英模组弱点双层解谜。"
    },
    {
      date: "2026-12-06 13:32",
      session: "commander",
      commit: "演进总规划",
      title: "梳理 16 项系统级演进与重构需求，拆分为 6 大设计域与 Wave 1–4 路线图",
      detail: "完整收纳武器装备(#1)、全局道具(#2)、掷骰仪式(#3)、桌边全景席位(#4)、舞台高低差与打光运镜(#5)、精简UI(#6)、博德风背包属性(#7)、3D小屋(#8)、台词(#9)、巫光式随机线索模组(#10)、解谜战损难度(#11)、卡牌×棋盘融合(#12)、音频(#13)、动效与过场(#14A/B)、拖拽指向交互(#15)；确立“先定锚 Wave 1 再动 UI 与表现”的零返工顺序，并完成 D&D 5e (2024) 武器系统预研。"
    },
    {
      date: "2026-12-05 22:57",
      session: "godot_core",
      commit: "3f1bd6e",
      title: "Task #4C-1 独立审计 PASS（4 节点迷你一幕 + 4 张稀有牌 + 税务总署 Boss 战）",
      detail: "新增 data/campaign.json 与 6 个模块化脚本；check_repo 6/6 PASS，Godot 无头 56/56 PASS（既有 50/50 零回归；100 局整幕压测老手通关率 62.0%，Boss 三路线清场 26.0% / 吊灯 37.7% / 仲裁 16.9%），46 个 .gd 最大 394 行。"
    },
    {
      date: "2026-12-05 21:25",
      session: "commander",
      commit: "架构定案",
      title: "/grill-me 拍板模块 C 完整一幕设计方案并拆分为 #4C-1 / #4C-2",
      detail: "敲定 4 节点直通结构（第1战→路途奇遇1d20检定→营地短休/3选1抓牌含4张稀有整活牌/删基础卡→《地精黑心税务总署：“铁爪”克拉格》3路线Boss战）；同步下发 #4C-1 工程指令、Boss 立牌生图指令与商用音频检索清单。"
    },
    {
      date: "2026-12-05 19:36",
      session: "godot_core",
      commit: "9c6ab5c",
      title: "Task #4B-2 独立审计 PASS（全按钮 Tooltip + D&D 5e 死亡豁免与复活）",
      detail: "新增 death_saves.gd / tooltip_helper.gd / PUB_10《双胞胎兄弟顶班》/ 复活卷轴；check_repo 6/6 PASS，Godot 无头 50/50 PASS（A 7.0% / B 34.0% / C 79.0%，7 选 3 混搭 36.0%），最大源码 393 行。"
    },
    {
      date: "2026-12-05 19:05",
      session: "lab_3d",
      commit: "外包里程碑",
      title: "林知夏 3D 改模敲定 nikome（940 元 · 12.25 开工）+ 头部 UV 实测过关",
      detail: "拆包核验 Inori 头部贴图确认睫毛/眉毛/瞳孔/脸皮全为白底独立 UV 色块，消除照 AI 图手绘眼妆顾虑；6 件 BOOTH 部件全部确认商业游戏许可（约 235 元），定版需求单长图交付。"
    },
    {
      date: "2026-12-04 23:10",
      session: "godot_core",
      commit: "4df7d52 / 0ba2e24",
      title: "Task #4B 完工：全员 7 主角实装 + 战前 7 选 3 车卡组队",
      detail: "补齐苏茸/姜炽/周凛/沈鸦完整战斗与都市技能、12 张合规起始牌组与选人页；46/46 PASS，7 选 3 混搭 100 局 0 崩溃 0 死循环；随后同步新版金发蓝围巾周凛头像。"
    },
    {
      date: "2026-12-04 20:40",
      session: "lab_3d",
      commit: "#3D-01",
      title: "Godot 4.7.2 3D 实验室原型验收通过（Inori + Vivi）",
      detail: "突破 Fab .glb 空壳陷阱，证实 .vrm 改 .glb 原生直通 Godot 4.7.2；实现无鼻影莫兰迪 Toon Shader、165/164 表情滑条实时驱动与原生 SpringBoneSimulator3D（29/14 条骨链）。"
    },
    {
      date: "2026-12-04 17:20",
      session: "art_2d",
      commit: "ac96432",
      title: "P6 周凛（都市态）4 轮返修定稿封版",
      detail: "彻底告别通用运动男/阴郁/幼态/大叔偏差，定版 21 岁阳光金发微卷、米白针织开衫配皇家蓝围巾与臂夹头盔的校园帅哥立绘。"
    },
    {
      date: "2026-12-04 15:15",
      session: "writing_audio",
      commit: "a8d6e8e / c1393ff",
      title: "跑团吐槽台词池（data/banter.json）初版落地",
      detail: "涵盖 21 个触发事件、159 条主台词（219 句）与 60 组互怼回复，改写为更自然的日常口语占位，待后续由开发者手写精修。"
    },
    {
      date: "2026-12-04 13:00",
      session: "art_2d",
      commit: "4248ec3 / debd41e",
      title: "林知夏 3D 三视图金丝雀 + 28 套画风配方全景图鉴封版",
      detail: "输出内搭正侧背 + 独立浮空大衣正背（最大红线对齐误差 1.08%），并汇编 #01–#28 Krea2-Anime V3 全画风浏览册与复用规范。"
    },
    {
      date: "2026-12-04 10:30",
      session: "godot_core",
      commit: "26ad9d5",
      title: "Task #4A 完工：D&D 精准反应、都市技、DM 导演与台词气泡",
      detail: "落地借机攻击/怒火扛伤/邪术护盾/直觉闪避（共享 1/1 反应令牌）、都市主被动技能、DM 回合预告与防重叠气泡，35/35 PASS。"
    },
    {
      date: "2026-12-03 22:00",
      session: "godot_core",
      commit: "9f76800",
      title: "Task #3A ~ #3C-3 完工：一平米商业样板间底座成型",
      detail: "建成纯 GDScript 确定性核心、2.5D 立体书桌板、莫兰迪墨线 Toon 渲染、望月手账 UI、三段拟物 3D D20 滚骰与响应式窗口缩放，27/27 PASS。"
    }
  ],

  revisions: [
    {
      id: "REV-11",
      date: "2026-12-08",
      session: "godot_core",
      severity: "实机体验治本修复",
      title: "选人都市立绘发糊 + 奇幻态高度不齐/飘出屏外 + 营地/事件旧米白底色统一",
      problem: "实机点选发现选人页都市态立绘来自 256×256 头像放大发糊，切奇幻态时因未清理重叠 Tween、未归零像素偏移与源图高宽未归一化导致角色上下漂移甚至贴顶出屏；且营地/事件面板仍保留旧米白风格。",
      process: "离线将 14 张角色立绘统一重处理为 680×1024 无白边透明 PNG（身高 86.8%–87.0%、脚底 95.6%–95.8% 齐平）；stage_spotlight_fx 删去逐像素运行期 BFS 瘦身至 260 行；stage_slot_card 每次刷新 kill 旧 Tween 并归零布局偏移、锁定脚心缩放轴；同步把营地/事件转暗调沙龙风、终局切无白边奇幻图。",
      outcome: "commit 9464d73 独立复核 PASS（120/120，3 张实机图确认清晰度、脚底齐平与暗调营地均达标）；遗留 2 处小细节（营地 3 切页白底小头像、删基础牌显示 BAS_01/02 ID）记入后续顺手清理。"
    },
    {
      id: "REV-10",
      date: "2026-12-08",
      session: "godot_core",
      severity: "质量复核补缺",
      title: "清零 10 份高频界面脚本残留 Emoji + 选人白衣防穿洞 + 补齐 P14A 未拍面板验图",
      problem: "冷静复查发现 P14A 仍有 3 个暗调面板未截实机图、多份高频视图脚本残留高危系统 Emoji、选人运行期抠底在浅色衣物角色上存在破洞与首帧卡顿风险。",
      process: "清扫 10 份高频视图脚本替换 Emoji 为简洁中文标签，补拍 4 张 Vulkan 实机图并新增 2 条回归断言。",
      outcome: "commit 9807578 复核 PASS（118/118），并如实暴露出营地/事件旧底色与立绘轮廓问题，顺滑流转至 REV-11 治本。"
    },
    {
      id: "REV-09",
      date: "2026-12-08",
      session: "art_2d",
      severity: "2 轮美术返修",
      title: "4 张卡牌插画（PUB_01/PUB_02/HER_L1/HER_C2）人设偏离与反手翻车 → 改走方案 A 静物道具构图",
      problem: "原图存在畸形手套/骰子错数字；v1 返修仍因无角色 LoRA 导致林知夏/顾哲/姜炽严重 OOC 且 PUB_02 左臂接右手画反，被用户直接打回。",
      process: "果断放弃硬画 OC 正脸与人手特写，切换方案 A（纯桌游静物/道具喜剧构图）+ 1152×768 原图透视单应映射校准标准 D20 相邻面拓扑，1:1 逐张复核原图。",
      outcome: "v2 全部 4 张 1:1 独立复核 PASS（零人脸零人手零 OOC，D20 拓扑正确；仅 HER_C2 远景右小骰侧字略糊无碍展示），83/83 2D 资产全量验毕。"
    },
    {
      id: "REV-08",
      date: "2026-12-07",
      session: "lab_3d",
      severity: "审美品质把关",
      title: "Batch 5 初版装潢偏刻板老气 → 暂缓入库并升级为「摩登设计师沙龙风 + 超大懒人沙发与毛绒娃娃群」(Batch 5B)",
      problem: "初版 Batch 5 扩容社团房虽然面积够大，但黑木横梁、竖条纹壁纸、对称百褶灯、4 把同款直背餐椅与方块沙发显得老气普通，与望月けい时尚都市立绘气场不搭。",
      process: "在入库前果断叫停拦截（零污染主仓），立即锁定更年轻时尚的「摩登设计师沙龙风」重做方向：去掉老气木梁条纹墙，改为挑高细钢框大窗与简洁暖色墙面，沙发区改为超大陷入感懒人沙发并堆放大量可爱毛绒娃娃，已交由 Blender 会话返工建模。",
      outcome: "果断转入方案 1（Poly Haven CC0 + Sketchfab CC-BY 4.0 高精度实景软装统一调色，Batch 5C）实现质感跃迁，现已通过 Sprint P10B (5534d6c, 102/102 PASS) 满编入库，视觉直达杂志级独立游戏水准！"
    },
    {
      id: "REV-07",
      date: "2026-12-06",
      session: "godot_core",
      severity: "首次实机大体检",
      title: "9e9c337 实机体验暴露 17 项表现、流程与交互短板（启动 P1–P6 精修周期）",
      problem: "虽然 81/81 无头引擎全通，但实机游玩发现：开局破局在选人前、粗糙 BGM 刺耳、缺开发者跳幕工具、顶栏剧透进度且情绪条溢出、全卡牌套通用指向、检定/掷骰界面丑且大、缺剧情铺垫与 DM 解说中底字幕、背包无纸娃娃装备槽、全场景无贴图且立牌与桌子比例失调、命名与卡组需重写。",
      process: "总指挥将 17 项拆解为 6 个零返工精修批次（P1 立刻加开发者模式与修 3 项硬伤 → P2 精准指向与博德双骰检定 → P3 DM 解说中底字幕与探索过渡 → P4 博德背包 → P5 命名与卡组共创 → P6 全场景贴图/桌边立牌/定制图标），先跑 P1 解放开发者快速排查 N1–N7。",
      outcome: "建立清晰可控的精修排期，所有问题已建档追踪并同步上线看板。"
    },
    {
      id: "REV-06",
      date: "2026-12-05",
      session: "lab_3d",
      severity: "关键沟通纠偏",
      title: "nikome 误解“照 AI 图手绘眼妆” & 需求单面部/体型颗粒度不足",
      problem: "初版需求单对脸型体型仅写了一句“微调”，且改模师看到 AI 立绘后担心需要照平图纯手绘复杂眼妆，提出需去 BOOTH 另买 makeup。",
      process: "① 补全 7.2–7.5 头身比、胸围肩线、165 表情拓扑红线、杏眼与压淡腮红细则并转为长图；② 拆包实测 Inori 的 Tex_Inori_Head.png，证实眉毛/粉眼线/下睫毛/瞳孔/脸皮全为白底独立 UV 色块；③ 明确只需原形状改色+套彼岸花圆形瞳孔，无需重画。",
      outcome: "解除改模师顾虑，顺利敲定 940 元报价与 12.25 排期；同时沉淀出“外包前必查原包贴图 UV 结构”的经验。"
    },
    {
      id: "REV-05",
      date: "2026-12-05",
      session: "godot_core",
      severity: "数值平衡回调",
      title: "Task #4B-2 死亡豁免 Nat20 仰卧起坐导致老手胜率上飘 ~7%",
      problem: "引入 D&D 5e 死亡豁免后，英雄 0HP 不再直接出局且有 Nat20 回 1HP 仰卧起坐，使 C 组老手胜率抬升偏离目标带。",
      process: "在 data/encounter.json 中将哥布林头目攻击加值与伤害微调 +1（attackBonus: 10, damageDice: 1d10+6），并用 400 局压测复验。",
      outcome: "C 组稳定回到 79.0%（目标 55–80%），A 组 7.0% / B 组 34.0% / 7 选 3 混搭 36.0%，清场/滚木/嘴炮三路线占比高度均衡。"
    },
    {
      id: "REV-04",
      date: "2026-12-05",
      session: "lab_3d",
      severity: "版权与外包避坑",
      title: "BOOTH 商用游戏许可 [R] 排查 + 外包店铺筛选排雷",
      problem: "BOOTH 绝大多数热门服装仅允许个人直播/VRC（[A]），禁止打包进商业独立游戏（[R]）；同时闲鱼部分“定制 3D”实为 AI/Tripo 盲盒 Q 版或仅会硬表面武器的接单方。",
      process: "逐条人工核对 VN3 PDF 与作者日文条款，淘汰无 [R] 授权衣物与不匹配外包（如硬表面武器师、0 单 Q 版店），锁定全员绿灯的 6 件配件与 6 年 100% 好评的 nikome。",
      outcome: "建立 100% 商用合规的林知夏配件包（约 235 元）与安全外包合作方，彻底规避 Steam 上架版权雷区。"
    },
    {
      id: "REV-03",
      date: "2026-12-04",
      session: "lab_3d",
      severity: "管线重大突破",
      title: "Fab.com 自动转换 .glb 空壳陷阱 → .vrm 改后缀直通 Godot",
      problem: "购入的 RoloArt Inori/Vivi 包内 Fab 自动生成的 .glb 竟是 0 贴图、0 表情、厘米缩放的空壳文件。",
      process: "拆包排查发现包内自带标准 UniVRM 0.x 的 .vrm 文件本质就是 glTF 2.0 二进制，直接将 .vrm 重命名为 .glb 拖入 Godot 4.7.2 测试，并补上 ambient_light_disabled 与切人 spring_sim.reset() 修复过曝和物理炸飞。",
      outcome: "零插件保留 100% 贴图、165/164 表情键、54 根人形骨骼与全部物理骨链，打通商业级二次元 3D 进 Godot 最低成本路径。"
    },
    {
      id: "REV-02",
      date: "2026-12-04",
      session: "art_2d",
      severity: "4 轮美术返修",
      title: "P6 周凛（都市态）角色气质 4 轮迭代定稿",
      problem: "初版偏通用运动男，后续几轮依次偏阴郁、偏幼态正太、偏成熟大叔，始终未能贴合“21 岁阳光爽朗学长”设定。",
      process: "拆解年龄锚点（下颌线条、眼神明度、服饰质感），将造型收敛为微卷金发 + 米白针织开衫 + 皇家蓝围巾 + 臂夹机车头盔的校园暖光构图。",
      outcome: "最终版 youth_sun_campus.png 一次过审封版（commit ac96432），已同步替换进 Godot 战前选人与局内头像。"
    },
    {
      id: "REV-01",
      date: "2026-12-04",
      session: "writing_audio",
      severity: "风格校准",
      title: "跑团吐槽台词 AI 腔过重 → 口语化改写与后续人工精修决策",
      problem: "第一版 banter.json 虽然结构完整，但部分句子偏书面与套路化，缺乏真实跑团桌边互相拆台的鲜活感。",
      process: "先由文案会话做一轮口语化润色（c1393ff）跑通系统与防重复逻辑，同时决定保留为开发占位，后续由开发者亲自手写打磨核心笑点。",
      outcome: "台词架构零返工，内容灵魂留给人类把控。"
    }
  ],

  gates: [
    {
      name: "无头核心断言与 600 局压测（0 崩溃 / 0 死循环）",
      status: "pass",
      progress: 100,
      note: "158/158 PASSED（500 局零漂移 + 完整 7 节点 100 局仿真 68% 通关），check_repo.py 6/6 PASS"
    },
    {
      name: "v2.0 商业化重塑进度（暗金统一 / 副武自动走位 / 全卡面画廊 / 可交互线索）",
      status: "pass",
      progress: 99,
      note: "46/46 GLB、83/83 2D、副武直拖自动走位、0AP 预览、桌边飘泡、炉石×尖塔全卡面画廊与可交互线索本均已闭环；仅余可选 3D 粒子、3D 棋子与节假日 P12B 共创"
    },
    {
      name: "工程红线（单文件 ≤ 400 行、零 3D 小屋/联机越权）",
      status: "pass",
      progress: 100,
      note: "156 个 .gd 最大 393 行，10 警戒文件 0 触碰，严格守线"
    },
    {
      name: "真人盲测 ≥ 5 局并记录至 docs/PLAYTEST_LOG.md",
      status: "pending",
      progress: 0,
      note: "当前 0 / 5 局 — 进入阶段 3 的最后一道门禁"
    }
  ],

  balance: {
    groups: [
      { label: "A 组（禁牌纯棋盘）", rate: 13.0, target: "3–15%", color: "#8E847C" },
      { label: "B 组（普通玩家）", rate: 53.0, target: "30–55%", color: "#3E5C76" },
      { label: "C 组（老手单场策略）", rate: 71.0, target: "55–80%", color: "#3E6B4F" },
      { label: "7 选 3 随机混搭（100 局）", rate: 40.0, target: "稳健无崩溃", color: "#B8862D" },
      { label: "原 4 节点第 1 幕（100 局）", rate: 65.0, target: "45–75%", color: "#644A7E" },
      { label: "完整 7 节点首章（100 局）", rate: 68.0, target: "含密室双分支", color: "#A44A3F" }
    ],
    cRoutes: [
      { label: "硬打清场", count: 18, color: "#A44A3F" },
      { label: "滚木机关", count: 29, color: "#B8862D" },
      { label: "嘴炮劝降", count: 24, color: "#3E6B4F" },
      { label: "团灭翻车", count: 29, color: "#6E6560" }
    ]
  },

  budget: [
    { item: "RoloArt「Inori」商用底模（Fab.com · 供林知夏/姜炽/沈鸦复用）", cost: 133.15, status: "paid", note: "已购入库" },
    { item: "RoloArt「Vivi」商用底模（Fab.com · 供苏茸/陆砚舟复用）", cost: 133.0, status: "paid", note: "已购入库" },
    { item: "林知夏 BOOTH 全套 6 件商用配件（大衣/长裙/短靴/瞳孔/发型/腕表）", cost: 235.0, status: "planned", note: "¥4,950 约 235 元 · 12.25 前拍齐" },
    { item: "nikome 林知夏 3D 跨素体改模定制（含贴图/刘海/VRM）", cost: 940.0, status: "planned", note: "已敲定 · 12.25 排期开工" },
    { item: "未来备选：Watarino「Noa」男主商用底模（供周凛/顾哲/陈默复用）", cost: 215.0, status: "future", note: "¥4,500 · 等林知夏验收后再定" }
  ]
};
