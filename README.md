<div align="center">

<h1 id="dexterous-manipulation-frontier">Dexterous-Manipulation-Frontier</h1>

<p>
  <strong>A curated map of papers, hardware, sensors, methods, datasets, benchmarks, and infrastructure for the frontier of dexterous robot manipulation.</strong>
</p>

<p>
  This repository is built upon and extends the excellent curated list from <a href="https://github.com/chang-xinhai/Awesome-Dexterous-Manipulation">chang-xinhai/Awesome-Dexterous-Manipulation</a>.
</p>
<!-- [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) -->
<!-- [![PR's Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](http://makeapullrequest.com) -->

<p>
  <a href="docs/hardware/README.md"><img alt="Hardware" src="https://img.shields.io/badge/Hardware-Dexterous%20Hands-a8d8ff?style=for-the-badge"></a>
  <a href="docs/tasks/README.md"><img alt="Tasks" src="https://img.shields.io/badge/Tasks-In--Hand%20Dexterity-b8e6c9?style=for-the-badge"></a>
  <a href="docs/methods/README.md"><img alt="Methods" src="https://img.shields.io/badge/Methods-Learning%20%26%20Control-ffd6a5?style=for-the-badge"></a>
  <a href="docs/infrastructure/README.md"><img alt="Infrastructure" src="https://img.shields.io/badge/Infrastructure-Sim%20%26%20Data-d7c5ff?style=for-the-badge"></a>
  <a href="docs/surveys.md"><img alt="Surveys" src="https://img.shields.io/badge/Surveys-Field%20Map-ffb7b2?style=for-the-badge"></a>
</p>

</div>

## About

**Dexterous-Manipulation-Frontier** is a curated list for the ecosystem around dexterous robot manipulation: dexterous hands, tactile sensing, hand-centric tasks, robot learning, optimal control, teleoperation, benchmarks, datasets, and simulators.

This list is intentionally **dexterity-first**. It includes strong adjacent manipulation work only when it materially helps understand, build, evaluate, or deploy dexterous manipulation systems.

<p align="center">
  <img src="assets/dexterous-manipulation-examples.png" alt="Examples of dexterous manipulation systems and tasks" width="900">
  <br>
  <sub><span style="color: #777;">Source: Fig. 1 from <a href="https://arxiv.org/abs/2504.03515">Dexterous Manipulation through Imitation Learning: A Survey</a>.</span></sub>
</p>

## Must Read

Start here if you want the shortest path through the field.

| Goal | Start with |
| :-- | :-- |
| Understand classic dexterous manipulation | [A Mathematical Introduction to Robotic Manipulation](https://www.cds.caltech.edu/~murray/mlswiki/index.php/Main_Page), [A framework for planning dexterous manipulation](https://dblp.org/rec/conf/icra/TrinkleH91) |
| Learn modern in-hand RL | [Learning Dexterous In-Hand Manipulation](https://arxiv.org/abs/1808.00177), [Learning Complex Dexterous Manipulation with Deep RL and Demonstrations](https://arxiv.org/abs/1709.10087), [HORA: In-Hand Object Rotation via Rapid Motor Adaptation](https://arxiv.org/abs/2210.04887) |
| Study dexterous hands | [LEAP Hand](https://v1.leaphand.com/), [Shadow Dexterous Hand](https://www.shadowrobot.com/dexterous-hand-series/), [Allegro Hand](https://github.com/Wonikrobotics-git/allegro_hand_ros_v5) |
| Study tactile sensing | [TacThru](https://tacthru.yuyang.li/), [GelSight](https://gelsight.com/), [DIGIT](https://digit.ml/), [ReSkin](https://reskin.dev/), [Awesome Touch](https://github.com/linchangyi1/Awesome-Touch) |
| Find benchmarks and datasets | [DexYCB](https://dex-ycb.github.io/), [DexGraspNet](https://pku-epic.github.io/DexGraspNet/), [Adroit](https://github.com/Farama-Foundation/D4RL/wiki/Tasks#adroit), [Shadow Hand environments](https://isaac-sim.github.io/IsaacLab/main/source/overview/environments.html) |
| Build with simulators | [Isaac Lab](https://isaac-sim.github.io/IsaacLab/), [MuJoCo](https://mujoco.org/), [SAPIEN](https://sapien.ucsd.edu/), [PyBullet](https://github.com/bulletphysics/bullet3) |
| Explore data collection | [Pre-training Visual Dexterity in Simulation](https://arxiv.org/abs/2608.15917), [YUBI](https://arxiv.org/abs/2606.10244), [AutoDex](https://arxiv.org/abs/2606.23689), [DexDirect](https://arxiv.org/abs/2607.27784), [DexCap](https://arxiv.org/abs/2403.07788), [DexUMI](https://arxiv.org/abs/2505.21864), [DexWild](https://dexwild.github.io/) |

## News

- 2026-12-25: Split the resource catalog into topic pages and added a technical knowledge network.
- 2026-06-24: Realigned the README navigation to the canonical five-section taxonomy and folded enabling-system material into Infrastructure.
## Contents

| Section | Topics |
| --- | --- |
| [Hardware & Sensor Systems](docs/hardware/README.md) | [Dexterous hands](docs/hardware/dexterous-hands.md), [tactile sensors](docs/hardware/tactile-sensors.md), [multimodal fusion](docs/hardware/multi-modal-fusion.md) |
| [Dexterity Capabilities & Tasks](docs/tasks/README.md) | [Prehensile](docs/tasks/prehensile.md), [non-prehensile](docs/tasks/non-prehensile.md), [dynamic and agile](docs/tasks/dynamic-agile.md), [complex and specialized](docs/tasks/complex-specialized.md) |
| [Methodology](docs/methods/README.md) | [Reinforcement learning](docs/methods/reinforcement-learning.md), [imitation learning](docs/methods/imitation-learning.md), [VLA and foundation models](docs/methods/vla-foundation-models.md), [trajectory optimization and control](docs/methods/trajectory-optimization.md), [data collection](docs/methods/data-collection.md) |
| [Infrastructure](docs/infrastructure/README.md) | [Simulators](docs/infrastructure/simulators.md), [benchmarks and datasets](docs/infrastructure/benchmarks-datasets.md), [enabling methods](docs/infrastructure/enabling-methods.md) |
| [Surveys & Reviews](docs/surveys.md) | Surveys, reviews, and taxonomies |

## Knowledge Network

Explore how technical branches relate, develop, and support one another. The graph links to topic sections, not individual papers.

- [Open the visualization online](https://zaynleung.github.io/Dexterous-Manipulation-Frontier/knowledge-network/) (GitHub Pages)
- [Open locally or learn how to add a technology](knowledge-network/README.md)

## Acknowledgement

This repository would not exist without the outstanding work of [chang-xinhai](https://github.com/chang-xinhai) on the original [Awesome-Dexterous-Manipulation](https://github.com/chang-xinhai/Awesome-Dexterous-Manipulation). Thank you for creating and maintaining such a comprehensive and well-organized curated list of resources for the dexterous manipulation community. Your contribution has been invaluable, and this repository aims to build upon that foundation while giving full credit to the original authors and curators.

The original list follows the single-file, compact-table style of [Awesome-UMI](https://github.com/chang-xinhai/Awesome-UMI) and cross-checks scope against related public resources:

- [Dexterous-Manipulation](https://github.com/kingchou007/Dexterous-Manipulation)
- [awesome-humanoid-manipulation](https://github.com/Tsunami-kun/awesome-humanoid-manipulation)
- [Awesome-Robotics-Manipulation](https://github.com/BaiShuanghao/Awesome-Robotics-Manipulation)
- [Awesome-Touch](https://github.com/linchangyi1/Awesome-Touch)
- [Awesome-Embodied-Data-Pyramid](https://github.com/worldbench/awesome-embodied-data-pyramid)
- [Awesome-Dexterous-Hands](https://github.com/CyanHaze/Awesome-Dexterous-Hands)
- [Awesome-Visuo-Tactile-Datasets](https://github.com/lif314/Awesome-Visuo-Tactile-Datasets)
- [awesome-robot-descriptions](https://github.com/robot-descriptions/awesome-robot-descriptions)

## Citation

If this repository helps your work, please cite or link it, and **please also cite and acknowledge the original repository**:

```bibtex
@misc{dexterous_manipulation_frontier,
  title        = {Dexterous-Manipulation-Frontier},
  year         = {2026},
  howpublished = {\url{https://github.com/ZaynLeung/Dexterous-Manipulation-Frontier}},
  note         = {Based on Awesome-Dexterous-Manipulation by Xinhai Chang}
}

@misc{awesome_dexterous_manipulation,
  title        = {Awesome-Dexterous-Manipulation},
  author       = {Xinhai Chang},
  year         = {2026},
  howpublished = {\url{https://github.com/chang-xinhai/Awesome-Dexterous-Manipulation}},
}
```
