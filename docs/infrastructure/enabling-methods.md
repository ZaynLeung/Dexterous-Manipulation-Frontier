<a id="-5-enabling-tasks"></a>
<a id="43-enabling-methods--system-utilities"></a>

# 4.3 Enabling Methods & System Utilities

[Home](../../README.md) / [Infrastructure](README.md)

- [Grasp & Initialization](#grasp--initialization)
- [Retargeting](#retargeting)
- [Perception & Tracking](#perception--tracking)
- [Evaluation & Robustness](#evaluation--robustness)

Adjacent tasks that often determine whether a dexterous manipulation system can be initialized, transferred, sensed, calibrated, and evaluated reliably.

<a id="51-grasp--initialization"></a>
<a id="431-grasp--initialization"></a>

## Grasp & Initialization

| Date | Keywords | Institute (first) | Paper / Resource | Publication | Others |
| :--: | :------: | :---------------: | :--------------- | :---------: | :----: |
| 2026-11-15 | Cross-Embodiment Grasping, Arm–Hand Pairs, Zero-Shot Transfer | HKUST (Guangzhou) | [DexFormer 2.0: Towards a Cross-Embodiment Foundation Policy for Dexterous Grasping](https://arxiv.org/abs/2611.20273) | arXiv | [project](https://davidlxu.github.io/dexformer2-web/) / [rendering code and recorded trajectories](https://github.com/DavidLXu/dexformer2) |
| 2026-10-18 | Cross-Embodiment Grasping, SE(3) Flow Matching, Kinematic Topology | NTU | [DexGraspFlow: Topology-Aware SE(3) Flow Matching for Cross-Embodiment Dexterous Grasp Generation](https://arxiv.org/abs/2610.26962) | arXiv | [project](https://zhoubin818.github.io/DexGraspFlow/) / [github (forthcoming)](https://github.com/ZhouBin818/DexGraspFlow) |
| 2026-08-20 | Contact Topology, Functional Grasp Types, Object-Agnostic Training | CEA-List | [CoToGrasp: Contact-Topology-Conditioned Dexterous Grasp Synthesis via Canonical Workspace Learning](https://arxiv.org/abs/2608.19776) | ECCV 2026 | [project](https://cea-list.github.io/cotograspweb/) / [github](https://github.com/CEA-LIST/CoToGrasp) |
| 2026-08-20 | Object-Agnostic Grasping, Generative Contacts, Multi-Gripper | CEA-List | [GOAG: Generative and Object-Agnostic Grasp Planner for Dexterous Robotic Manipulation](https://arxiv.org/abs/2608.19759) | IROS 2026 | [project](https://cea-list.github.io/goagweb/) / [github](https://github.com/CEA-LIST/GOAG) |
| 2026-08-06 | 3D Visuo-Tactile Fusion, Contact-Aware Grasping, Adaptive Refinement | Peking University | [AdaDexGrasp: Adaptive Dexterous Grasping via 3D Visuo-Tactile Representation Fusion](https://arxiv.org/abs/2608.07600) | ECCV 2026 | [paper](https://arxiv.org/abs/2608.07600) |
| 2026-08-03 | 3D Gaussians, Cross-Embodiment Dexterous Grasping | A*STAR | [MANGO-Grasp: Mahalanobis Fields over Geometry-Oriented 3D Gaussians for Cross-Embodiment Dexterous Grasping](https://arxiv.org/abs/2608.02014) | arXiv | [project](https://connor-zh.github.io/MANGO-Grasp/) |
| 2026-07-22 | Language-Guided, Multi-Embodiment, Executable Grasp, Clutter | University of Toronto | [SeededGrasp: Language-Guided Grasping in Complex Scenes with Multiple Embodiments](https://arxiv.org/abs/2607.20207) | arXiv | [project](https://uoft-isl.github.io/seeded-grasp/) / [github](https://github.com/uoft-isl/SeededGrasp) |
| 2026-07-13 | Flow Matching, URDF Graph, Cross-Hand, Executable Grasp | KAIST | [GraspGraphNet: Graph-Structured Multi-Embodiment Dexterous Grasp Generation](https://arxiv.org/abs/2607.11031) | arXiv | [project](https://lysees.github.io/graspgraphnet-page) |
| 2026-07-06 | Human Grasp Prior, Multi-Mode, Cross-Scale, 3.2M Synthetic Grasps | Tsinghua University | [HUGS: Guiding Unified Dexterous Grasp Synthesis Across Modes and Scales via Learned Human Priors](https://arxiv.org/abs/2607.04554) | arXiv | [project](https://hugs-dex.github.io/) |
| 2026-07-03 | Tactile MPC, Contact Coordination, Uncertainty, 15k Simulated Grasps | Tsinghua University | [CoorGrasp: Coordinated Contact Control for Adaptive Dexterous Grasping Under Uncertainty](https://arxiv.org/abs/2607.03557) | ICRA 2026 | [project](https://ada-grasp-ctrl.github.io/) / [github](https://github.com/ada-grasp-ctrl/ada-grasp-ctrl) |
| 2026-06-10 | Contact-Grounded, SE(3)-Equivariant, Generative Grasps | University of Maryland | [EquiDexFlow: Contact-Grounded SE(3)-Equivariant Dexterous Grasp Generative Flows](https://arxiv.org/abs/2606.12728) | arXiv | — |
| 2026-04-28 | Sequential Grasp-Conditioned Manipulation, Resource Awareness | Northwestern University | [HANDFUL: Sequential Grasp-Conditioned Dexterous Manipulation with Resource Awareness](https://arxiv.org/abs/2604.25126) | arXiv | [project](https://handful-dex.github.io//) / [github](https://github.com/handful-dex/HANDFUL) |
| 2026-03-17 | Zero-Shot Cross-Embodiment, Morphology Alignment | Sun Yat-sen University | [DexGrasp-Zero: A Morphology-Aligned Policy for Zero-Shot Cross-Embodiment Dexterous Grasping](https://arxiv.org/abs/2603.16806) | arXiv | — |
| 2026-03-01 | Differentiable Digital Twin, Mass Identification, Force-Aware Grasping | University of Southern California | [D-REX: Differentiable Real-to-Sim-to-Real Engine for Learning Dexterous Grasping](https://arxiv.org/abs/2603.01151) | ICLR 2026 | [paper](https://arxiv.org/abs/2603.01151) |
| 2025-12-15 | Functional Grasping, Demonstration Editing, Reinforcement Learning | Peking University | [Universal Dexterous Functional Grasping via Demonstration-Editing Reinforcement Learning](https://arxiv.org/abs/2512.13380) | arXiv | [project](https://beingbeyond.github.io/DemoFunGrasp/) / [github (license unverified)](https://github.com/BeingBeyond/DemoFunGrasp) |
| 2025-10-27 | Cross-Object Dexterous Grasping, Foundation Model, Force Feedback | Sun Yat-sen University | [OmniDexGrasp: Generalizable Dexterous Grasping via Foundation Model and Force Feedback](https://arxiv.org/abs/2510.23119) | arXiv | [project](https://isee-laboratory.github.io/OmniDexGrasp/) / [github](https://github.com/iSEE-Laboratory/OmniDexGrasp) |
| 2025-08-20 | Force Closure, Differentiable Optimization, Grasp Synthesis | ETH Zurich | [GraspQP: Differentiable Optimization of Force Closure for Diverse and Robust Dexterous Grasping](https://arxiv.org/abs/2508.15002) | IROS 2025 | [paper](https://arxiv.org/abs/2508.15002) |
| 2025-06-17 | Clutter, Sim-to-Real, Dexterous Grasping | Tsinghua | [ClutterDexGrasp: A Sim-to-Real System for General Dexterous Grasping in Cluttered Scenes](https://arxiv.org/abs/2506.14317) | CoRL 2025 | [project](https://clutterdexgrasp.github.io/) |
| 2025-04-26 | Grasp Taxonomy, Type-Conditional, 10.7k Objects, 9.5M Grasps, 31 Grasp Types | Shanghai AI Lab / Peking | [Dexonomy: Synthesizing All Dexterous Grasp Types in a Grasp Taxonomy](https://arxiv.org/abs/2504.18829) | RSS 2025 | [paper](https://arxiv.org/abs/2504.18829) |
| 2025-04-07 | Robust Grasping, Single-View, Adaptive | Seoul National University | [RobustDexGrasp: Robust Dexterous Grasping of General Objects from Single-view Perception](https://arxiv.org/abs/2504.05287) | CoRL 2025 | [paper](https://arxiv.org/abs/2504.05287) |
| 2025-03-06 | Geometric Algebra, SE(3) Equivariant, Diffusion | Georgia Tech | [GAGrasp: Geometric Algebra Diffusion for Dexterous Grasping](https://arxiv.org/abs/2503.04123) | ICRA 2025 | [paper](https://arxiv.org/abs/2503.04123) |
| 2024-10-02 | Cross-Embodiment, Unified Representation, D(R,O) | Tsinghua | [(R,O) Grasp: A Unified Representation of Robot and Object Interaction for Cross-Embodiment Dexterous Grasping](https://arxiv.org/abs/2410.01702) | ICRA 2025 | [paper](https://arxiv.org/abs/2410.01702) |
| 2024-04-28 | Transformer, Dexterous Grasp Generation, Point Clouds | Sun Yat-sen University | [Dexterous Grasp Transformer](https://arxiv.org/abs/2404.18135) | arXiv | [github](https://github.com/iSEE-Laboratory/DGTR) |
| 2024-02-05 | Diffusion, Partial Point Clouds, Dexterous Grasp Synthesis | KTH Royal Institute of Technology | [DexDiffuser: Generating Dexterous Grasps with Diffusion Models](https://arxiv.org/abs/2402.02989) | arXiv | — |
| 2023-10-24 | Multi-Object, DexHand, Synthetic Dataset | Peking University | [Grasp Multiple Objects with One Hand](https://arxiv.org/abs/2310.15599) | RA-L 2024 | [project](https://multigrasp.github.io/) / [github](https://github.com/MultiGrasp/MultiGrasp) |
| 2022-10-06 | Large-Scale, DexHand, Grasp Synthesis | Peking University | [DexGraspNet: A Large-Scale Robotic Dexterous Grasp Dataset for General Objects Based on Simulation](https://arxiv.org/abs/2210.02697) | ICRA 2023 | [project](https://pku-epic.github.io/DexGraspNet/) / [github](https://github.com/PKU-EPIC/DexGraspNet) |
| 2022-10-03 | Hand-Agnostic, MultiDex, Grasp Synthesis | BIGAI | [GenDexGrasp: Generalizable Dexterous Grasping](https://arxiv.org/abs/2210.00722) | ICRA 2023 | [project](https://sites.google.com/view/gendexgrasp/home) / [github](https://github.com/tengyu-liu/GenDexGrasp) |
| 2021-01-08 | Initial Grasp, Motion Planning, TriFinger | TTIC | [Grasp and Motion Planning for Dexterous Manipulation for the Real Robot Challenge](https://arxiv.org/abs/2101.02842) | arXiv | [challenge](https://real-robot-challenge.com/) |

<a id="52-retargeting"></a>
<a id="432-retargeting"></a>

## Retargeting

| Date | Keywords | Institute (first) | Paper / Resource | Publication | Others |
| :--: | :------: | :---------------: | :--------------- | :---------: | :----: |
| 2026-11-18 | Egocentric Human Demonstrations, Contact-Aware Transfer, Robot Retargeting | Beijing University of Posts and Telecommunications | [Ego2X: Contact-aware Transfer from Egocentric Human Data to Any Robot](https://arxiv.org/abs/2611.24138) | arXiv | — |
| 2026-11-03 | Physics-Based Retargeting, Contact, Gradient-Guided Sampling | Harvard University | [GRASP: Gradient-Guided Sampling for Contact-Rich Physics-Based Motion Retargeting](https://arxiv.org/abs/2611.05754) | arXiv | [project](https://computationalrobotics.seas.harvard.edu/GRASP) / [github](https://github.com/ComputationalRobotics/GRASP_code) / [assets](https://huggingface.co/datasets/1duahcua9/GRASP-OakInk2) |
| 2026-11-02 | Video, Contact Plan, Humanoid Whole-Body Retargeting | Tohoku University | [ReContact: Reconstruct and Retarget Human Contacts from Video for Contact-Rich Humanoid Manipulation](https://arxiv.org/abs/2611.02968) | arXiv | [project](https://recontact-robot.github.io/) |
| 2026-10-29 | Kinematic-Tactile Retargeting, Contact Wrench Alignment | Shanghai Jiao Tong University | [Kinematic-Tactile Aligned Dexterous Retargeting with Contact Wrench Space Alignment](https://arxiv.org/abs/2610.39582) | arXiv | — |
| 2026-10-27 | Contact-Preserving Retargeting, Tactile Tracking, Video+Glove | Carnegie Mellon University | [CARD: Contact-Anchored Retargeting for Dexterous Manipulation](https://arxiv.org/abs/2610.36539) | arXiv | [project](https://card-retargeting.github.io/) |
| 2026-10-19 | Object-Aware Retargeting, Contact-Consistent Hands, Open-Loop Hardware Replay | Inria | [DexOAK: Object-Aware Kinematic Retargeting](https://arxiv.org/abs/2610.26762) | arXiv | [project](https://fspinola.github.io/dexoak/) |
| 2026-10-19 | EmbodyHOI, Embodiment-Aware HOI Generation, Differentiable IK, Humanoids | CMU | [EmbodyHOI: Embodiment-Aware Generation of Hand-Object Interactions for Humanoid Dexterous Manipulation](https://arxiv.org/abs/2610.27242) | arXiv | [project](https://embodyhoi.github.io/) |
| 2026-10-09 | Object-Agnostic Residual Policy, Contact Errors, Physics-Based Retargeting | Multiply Labs | [OATH: Object-Agnostic Tracking for Dexterous Hands, Enabling Rapid Physics-based Retargeting](https://arxiv.org/abs/2610.14379) | arXiv | [project](https://multiplylabs.github.io/oath/) |
| 2026-10-05 | DexForge, Contact Retargeting, Differentiable Physics | Tongji University | [DexForge: High-Fidelity Physics-Informed Dexterous Retargeting](https://arxiv.org/abs/2610.06331) | arXiv | [project](https://wmz1226.github.io/DexForge/) / [github](https://github.com/wmz1226/DexForge) |
| 2026-10-01 | Multi-Motion Retargeting, Physics-Based RL, Bimanual Data | KAIST | [FlashDexRetarget: Accelerating Dexterous Manipulation Data Generation through Multi-Motion Retargeting](https://arxiv.org/abs/2610.01849) | arXiv | [project](https://holiday-robot.github.io/FlashDexRetarget/) / [github](https://github.com/Holiday-Robot/FlashDexRetarget) |
| 2026-09-21 | Human Mocap, Contact-Anchored Retargeting, Residual RL, Bimanual | DexGEM Lab | [Dexterous Robot Manipulation from Human Demonstrations via Contact-Anchored Retargeting and Residual Policy Learning](https://arxiv.org/abs/2609.24093) | arXiv | [repository (code forthcoming)](https://github.com/DexGEM-Lab/real2sim2real) |
| 2026-08-16 | Force-Aware Retargeting, Online Teleoperation, Offline Translation, XHand | UC San Diego | [ReForce: Learning Force-aware Retargeting for Dexterous Manipulation](https://arxiv.org/abs/2608.15560) | arXiv | [project](https://wuyuhang-eai.github.io/reforce/) |
| 2026-07-09 | Calibration-Free, Few-Shot, Cross-Hand, Teleoperation | Noematrix | [AnyDexRT: Calibration-Free Dexterous Hand Retargeting with Few-Shot Human Guidance](https://arxiv.org/abs/2607.08341) | arXiv | [project](https://chenxi-wang.github.io/projects/anydexrt) / [github](https://github.com/chenxi-wang/anydexrt) |
| 2026-07-08 | Sampling-Based, Kinematic Retargeting, Real-Time | ETH Zurich | [Smooth Operator: A Real-Time Sampling-Based Algorithm for Kinematic Hand Retargeting](https://arxiv.org/abs/2607.07491) | arXiv | [paper](https://arxiv.org/abs/2607.07491) |
| 2026-06-15 | Interaction-Preserving, Contact Topology, Cross-Hand RL | Tsinghua University | [TopoRetarget: Interaction-Preserving Retargeting for Dexterous Manipulation](https://arxiv.org/abs/2606.16272) | arXiv | [project](https://toporetarget2026.github.io/TopoRetarget/) / [github](https://github.com/wuji-technology/toporetarget) |
| 2026-04-01 | Force-Aware Retargeting, VR Demonstrations, Pneumatic Soft Hand | Carnegie Mellon University | [Functional Force-Aware Retargeting from Virtual Human Demos to Soft Robot Policies](https://arxiv.org/abs/2604.01224) | RSS 2026 | [project](https://soft-act.github.io/) |
| 2026-02-18 | Canonical Hand, Cross-Embodiment, LEAP Hand | UNC Chapel Hill | [One Hand to Rule Them All: Canonical Representations for Unified Dexterous Manipulation](https://arxiv.org/abs/2602.16712) | arXiv | [project](https://zhenyuwei2003.github.io/OHRA/) / [github](https://github.com/zhenyuwei2003/OHRA) |
| 2025-11-12 | Physics-Informed, Retargeting, Scalable | Columbia University | [SPIDER: Scalable Physics-Informed Dexterous Retargeting](https://arxiv.org/abs/2511.09484) | arXiv | [paper](https://arxiv.org/abs/2511.09484) |
| 2025-05-30 | Functional Retargeting, Bimanual, Sim2Real | NVIDIA | [DexMachina: Functional Retargeting for Bimanual Dexterous Manipulation](https://arxiv.org/abs/2505.24853) | arXiv | [project](https://project-dexmachina.github.io/) |
| 2025-03-27 | Bimanual Transfer, DexHand, Residual Learning | Tsinghua | [ManipTrans: Efficient Dexterous Bimanual Manipulation Transfer via Residual Learning](https://arxiv.org/abs/2503.21860) | CVPR 2025 | [project](https://maniptrans.github.io/) / [github](https://github.com/ManipTrans/ManipTrans) |
| 2025-03-10 | GeoRT, Neural Retargeting, 1kHz | UC Berkeley | [Geometric Retargeting: A Principled, Ultrafast Neural Hand Retargeting Algorithm](https://arxiv.org/abs/2503.07541) | arXiv | [project](https://zhaohengyin.github.io/geort/) / [github](https://github.com/facebookresearch/GeoRT) |
| 2024-08-21 | Visual-Exoskeleton, Retargeting, Teleop | UC San Diego | [ACE: A Cross-Platform Visual-Exoskeletons System for Low-Cost Dexterous Teleoperation](https://arxiv.org/abs/2408.11805) | CoRL 2024 | [project](https://ace-teleop.github.io/) / [hardware](https://github.com/ACETeleop/ACE_hardware) / [github](https://github.com/ACETeleop/ACETeleop) |
| 2024-03-12 | Mocap, Retargeting, DexHand | Stanford | [DexCap: Scalable and Portable Mocap Data Collection System for Dexterous Manipulation](https://arxiv.org/abs/2403.07788) | arXiv | [github](https://github.com/j96w/DexCap) |
| 2023-07-10 | Vision Teleop, Multi-Hand, Hardware-Agnostic | UC San Diego | [AnyTeleop: A General Vision-Based Dexterous Robot Arm-Hand Teleoperation System](https://arxiv.org/abs/2307.04577) | RSS 2023 | [project](https://yzqin.github.io/anyteleop/) |
| 2022-02-21 | Human Video, Telekinesis, Dexterous Hand | Stanford | [Robotic Telekinesis: Learning a Robotic Hand Imitator by Watching Humans on YouTube](https://arxiv.org/abs/2202.10448) | RSS 2022 | [project](https://robotic-telekinesis.github.io/) |
| 2019-10-07 | Vision Teleop, Hand-Arm, DexHand | NVIDIA | [DexPilot: Vision Based Teleoperation of Dexterous Robotic Hand-Arm System](https://arxiv.org/abs/1910.03135) | arXiv | [project](https://sites.google.com/view/dex-pilot) |

<a id="53-perception--tracking"></a>
<a id="433-perception--tracking"></a>

## Perception & Tracking

| Date | Keywords | Institute (first) | Paper / Resource | Publication | Others |
| :--: | :------: | :---------------: | :--------------- | :---------: | :----: |
| 2026-11-18 | Single RGB-D, Hand-Object Tracking, Bimanual Contact Force | Tsinghua University | [HOForce: Motion and Force Reconstruction of Hand-Object Interaction Using a Single-View RGB-D Video](https://arxiv.org/abs/2611.23871) | arXiv | [author showcase](https://huggingface.co/spaces/fnoi16wjhui/HOForce) |
| 2026-11-18 | Sparse Touch, Shape Completion, Training-Free | Gachon University | [TapTacTouch: Shape Completion from Sparse Tactile Contacts with Geometric Priors](https://arxiv.org/abs/2611.24207) | arXiv | — |
| 2026-11-16 | Cross-Sensor Tactile, Six-Axis Wrench, Representation Learning | ShanghaiTech University | [TaF-Foundation: Wrench-Grounded Cross-Sensor Tactile Representations](https://arxiv.org/abs/2611.20718) | arXiv | [project](https://mrjiangjm.github.io/TaF-Foundation/) |
| 2026-11-16 | Tactile Video, Cross-Sensor Correspondence, Masked Modeling | University of Bristol | [TacBridge: Learning Unified Tactile Representations through Cross-Sensor Correspondence](https://arxiv.org/abs/2611.20939) | arXiv | — |
| 2026-11-12 | In-Hand Object Pose, Velocity, Acceleration, RGB-D | Shanghai Jiao Tong University | [VOKE: Visual Object Kinematics Estimator for Dexterous In-Hand Manipulation](https://arxiv.org/abs/2611.16423) | arXiv | [project](https://voke-project.pages.dev/) |
| 2026-10-29 | Egocentric Monocular Video, World-Space Hand/Scene Geometry, Vertex Contact | Tsinghua University | [EgoHSI3R: Online 4D Hand-Scene Interaction Reconstruction from Egocentric Video](https://arxiv.org/abs/2610.40832) | CoRL 2026 Workshop | [project](https://pmz-enterprise.github.io/egohsi3r-page/) |
| 2026-10-20 | Vision-Touch-Language, Test-Time Feature Adaptation, Modality Reliability | NYU | [SenseAlign: Understanding Vision and Touch through Language at Test Time](https://arxiv.org/abs/2610.28511) | arXiv | — |
| 2026-10-19 | Monocular Hand Reconstruction, Estimated Contact+Pressure | Imperial College London | [DenseHap: Dense Hand Haptic Estimation from Monocular Images](https://arxiv.org/abs/2610.26583) | arXiv | — |
| 2026-10-13 | Two Tactile Sensors, In-Gripper Rotation, SO(3) Tracking | Hunan University | [TacSpin: Tactile Tracking of In-Gripper Object Rotation on SO(3) via Axis-Magnitude Estimation](https://arxiv.org/abs/2610.17574) | arXiv | — |
| 2026-10-12 | Tactile Texture–Force Decoupling, Paired Sensor Data, Cross-Sensor | Peking University | [DeTac: Dual-branch Decoupling of Texture and Force Signals in Vision-Based Tactile Sensors](https://arxiv.org/abs/2610.16463) | CoRL 2026 | — |
| 2026-10-04 | Visual-Inertial Glove, Contact, RGB-D | DGIST | [VICON: Visual-Inertial-Contact based Hand-Object Tracking for Manipulation Datasets](https://arxiv.org/abs/2610.05180) | arXiv | — |
| 2026-09-14 | UMI Tactile Training, Pressure + Vibration, Slip Detection, Zero-Shot Tesollo Transfer | Analog Devices | [SlipSense: Multimodal Tactile Learning for Low-Latency and Generalized Slip Detection](https://arxiv.org/abs/2609.15910) | CoRL 2026 | — |
| 2026-09-08 | Active In-Hand Reorientation, Uncertainty Planning, 3D Reconstruction | ShanghaiTech University | [AURORA: Active Uncertainty-Driven Re-Orientation for In-Hand Reconstruction](https://arxiv.org/abs/2609.08493) | CoRL 2026 | [project](https://aurorahand.github.io/) |
| 2026-07-16 | Visuo-Haptic Fusion, Occluded Object, 6D Tracking | KIST | [KineFuse: Kinematic-Aware Haptic Fusion for In-Hand Occluded-Object Pose Tracking](https://arxiv.org/abs/2607.14842) | arXiv | [project](https://cold-young.github.io/kine-fuse/) |
| 2026-01-04 | RGB-D+Tactile, In-Hand Pose, Dense Fusion | Honda Research Institute | [VisuoTactile 6D Pose Estimation of an In-Hand Object using Vision and Tactile Sensor Data](https://arxiv.org/abs/2601.01675) | arXiv | [paper](https://arxiv.org/abs/2601.01675) |
| 2026 | Egocentric 3D Hand Benchmark, MANO, Seven Source Datasets | Nanyang Technological University | [EgoHandBench: A Unified Benchmark for Egocentric 3D Hand Reconstruction](https://egohandbench.github.io/) | Benchmark | [evaluator](https://github.com/NTUYWANG103/EgoHandBench) / [data and checkpoints](https://huggingface.co/datasets/WANG-XIXI/EgoHandBench) |
| 2025-09-19 | Visuo-Tactile, Render-Compare, Uncertainty | Peking University | [UniTac2Pose: A Unified Approach Learned in Simulation for Category-level Visuotactile In-hand Pose Estimation](https://arxiv.org/abs/2509.15934) | arXiv | [openreview](https://openreview.net/forum?id=DiyLz91PKF) |
| 2025-06-12 | RGB-D+Tactile, ICP Fusion, Insertion | TU Darmstadt | [In-Hand Object Pose Estimation via Visual-Tactile Fusion](https://arxiv.org/abs/2506.10787) | arXiv | [paper](https://arxiv.org/abs/2506.10787) |
| 2025-03-25 | Factor Graph, Proprioception, Low-Res Tactile | MPI-IS | [Visuo-Tactile Object Pose Estimation for a Multi-Finger Robot Hand with Low-Resolution In-Hand Tactile Sensing](https://arxiv.org/abs/2503.19893) | ICRA 2025 | [paper](https://arxiv.org/abs/2503.19893) |
| 2023-03-25 | Visuo-Tactile, Shape Completion, Reconstruction | Shanghai Jiao Tong University | [Visual-Tactile Sensing for In-Hand Object Reconstruction](https://arxiv.org/abs/2303.14498) | CVPR 2023 | [cvf](https://openaccess.thecvf.com/content/CVPR2023/html/Xu_Visual-Tactile_Sensing_for_In-Hand_Object_Reconstruction_CVPR_2023_paper.html) |
| 2022-04-25 | Tactile Pose, First Touch, Contrastive | MIT | [Tac2Pose: Tactile Object Pose Estimation from the First Touch](https://arxiv.org/abs/2204.11701) | IJRR 2023 | [journal](https://journals.sagepub.com/doi/10.1177/02783649231196925) |
| 2021-11-15 | Tactile Tracking, Surface Normals, Factor Graph | Meta AI | [PatchGraph: In-hand tactile tracking with learned surface normals](https://arxiv.org/abs/2111.07524) | ICRA 2022 | [paper](https://arxiv.org/abs/2111.07524) |
| 2020-12-07 | Tactile Factors, Object State, Planar Pushing | Meta AI | [Learning Tactile Models for Factor Graph-based Estimation](https://arxiv.org/abs/2012.03768) | ICRA 2021 | [cmu](https://www.cs.cmu.edu/~kaess/pub/Sodhi21icra.html) |
| 2020-03-30 | Tactile Dynamics, Friction, Inertia | University of Utah | [In-Hand Object-Dynamics Inference using Tactile Fingertips](https://arxiv.org/abs/2003.13165) | IROS 2020 | [paper](https://arxiv.org/abs/2003.13165) |
| 2020-02-27 | Contact Feedback, GPU Simulation, 30Hz | NVIDIA | [In-Hand Object Pose Tracking via Contact Feedback and GPU-Accelerated Robotic Simulation](https://arxiv.org/abs/2002.12160) | ICRA 2020 | [project](https://sites.google.com/view/in-hand-object-pose-tracking/) |

<a id="55-evaluation--robustness"></a>
<a id="435-evaluation--robustness"></a>

## Evaluation & Robustness

| Date | Keywords | Institute (first) | Paper / Resource | Publication | Others |
| :--: | :------: | :---------------: | :--------------- | :---------: | :----: |
| 2026-10-29 | Dexterous Teleoperation, Long-Horizon Skill Evaluation, Offline Proxies | Analog Devices | [From Teleoperation to Long-Horizon Dexterity: Evaluating Visuomotor Skills and Offline Proxies for Dexterous Manipulation](https://arxiv.org/abs/2610.40828) | CoRL 2026 Workshop | — |
| 2026-10-19 | Magnetic Tactile Robustness, Physical Spoofing, Multimodal Defense | Shanghai Jiao Tong University | [PhantomTac: Hijacking Robotic Tactile Systems with Deploy-and-forget Tags](https://arxiv.org/abs/2610.26174) | arXiv | — |
| 2026-10-15 | MAIA, Multimodal World Model, Contact-Anomaly Anticipation | Shanghai Jiao Tong University | [MAIA: Anticipating Interaction Anomalies in Contact-Rich Manipulation via Multimodal World Models](https://arxiv.org/abs/2610.21686) | arXiv | [project](https://joringell.github.io/project/MAIA/) |
| 2026-08-21 | Tactile Security, Contactless EMI, 15 Sensors, Two DexHands | Zhejiang University | [GhostTac: Manipulating Tactile Sensors without Physical Contact](https://arxiv.org/abs/2608.20817) | ACM CCS 2026 | [project](https://ghosttac.github.io/GhostTacCCS.io/) |
| 2026-01-06 | Zero-Shot Sim2Real, Force-Based Grasping, Tactile | ByteDance Seed | [Closing the Reality Gap: Zero-Shot Sim-to-Real Deployment for Dexterous Force-Based Grasping and Manipulation](https://arxiv.org/abs/2601.02778) | arXiv | [paper](https://arxiv.org/abs/2601.02778) |
| 2024-12-13 | Force Safety, Implicit Tactile, Vision-Guided | CUHK | [SafeDiff: Ensuring Force Safety in Vision-Guided Robotic Manipulation via Implicit Tactile Calibration](https://arxiv.org/abs/2412.10349) | CoRL 2025 | [paper](https://arxiv.org/abs/2412.10349) |
| 2022-10-10 | Adaptation, Domain Randomization, Disturbance | UC Berkeley | [HORA: In-Hand Object Rotation via Rapid Motor Adaptation](https://arxiv.org/abs/2210.04887) | arXiv | [paper](https://arxiv.org/abs/2210.04887) |
| 2020-04-15 | Offline RL, Adroit, Benchmark | UC Berkeley | [D4RL: Datasets for Deep Data-Driven Reinforcement Learning](https://arxiv.org/abs/2004.07219) | arXiv | [github](https://github.com/Farama-Foundation/D4RL) |
| 2020-01-09 | Benchmark, YCB Objects, In-Hand Pose | KTH | [Benchmarking In-Hand Manipulation](https://arxiv.org/abs/2001.03070) | RA-L 2020 | [paper](https://arxiv.org/abs/2001.03070) |
| 2019-10-16 | Rubik's Cube, Vision, Domain Randomization | OpenAI | [Solving Rubik's Cube with a Robot Hand](https://arxiv.org/abs/1910.07113) | arXiv | [blog](https://openai.com/index/solving-rubiks-cube/) |
| 2018-08-01 | In-Hand Manipulation, Domain Randomization | OpenAI | [Learning Dexterous In-Hand Manipulation](https://arxiv.org/abs/1808.00177) | IJRR 2020 | [blog](https://openai.com/index/learning-dexterity/) |
