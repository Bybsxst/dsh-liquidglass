# DSH Liquid Glass

**DeepSeek Harness 的液态玻璃材质插件**（iOS 26 风格）。独立客户端包，不是主题 fork，也不改组件几何——只往仓库自带的插件机制里挂一层可调的玻璃表皮，参数在 **设置 → 通用设置 → 液态玻璃材质** 里实时拖，值写进本机设置文档。

[English](#english) ・ 中文说明如下

---

## 效果

亮色（设置里的 8 条滑杆）：

![亮色设置面板](screenshots/dsh-glass-settings-light.png)

暗色（在设置里点「深色」真实切换，壁纸与玻璃同步转暗）：

![暗色设置面板](screenshots/dsh-glass-settings-dark.png)

主界面——左栏是玻璃，输入卡浮起，壁纸从背后透上来：

![主界面亮色](screenshots/dsh-real-light.png)
![主界面暗色](screenshots/dsh-real-dark.png)

关掉开关，整窗退回改造前的不透明面板：

![关闭状态](screenshots/dsh-glass-off.png)

## 它做了什么

- `body` 铺一张多色径向壁纸（玻璃得有东西可透）；
- 只有「满幅表面」（`.frame` / `.sidebarCol` / `.centerCol` / 侧栏与会话的内容根）透明化或玻璃化，浮层、菜单、代码块、图片灯箱继续用原来的不透明 token —— 它们没有 `backdrop-filter`，底一透明就会变成「透出正文的虚框」；
- 需要的表面自己加 `backdrop-filter` + 镜面 rim（上高光 / 边缘折射光带 / 外投影）；
- 亮暗成对的值全部走 `light-dark()`，不读 `data-ds-dark-theme` 这类主题属性（仓库有闸门 `verify-theme-attributes` 专门拦这个）。

## 环境要求

- [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)，`master` 分支，验证于 `841f76d`
- Node.js ≥ 22、pnpm ≥ 10

## 安装

### 方式 A：打 patch（推荐）

```bash
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
git apply /path/to/dsh-liquid-glass.patch
pnpm install
```

patch 包含新包 `packages/client/ui-glass/`、5 处工作区接线（`tsconfig.base.json` / `tsconfig.client.json` / `tsconfig.host.json` / `packages/bundle/web-app/package.json` / `packages/bundle/web-app/cordis.patch.yml`）以及 4 个模块样式的玻璃化改动。

### 方式 B：只拷包，手动接线

把本仓库的 `packages/client/ui-glass/` 拷进 harness 的同名路径，然后：

1. `tsconfig.base.json` 的 `paths` 加一行：
   `"@deepseek-ai/dsh-client-ui-glass": ["./packages/client/ui-glass/src"]`
2. `tsconfig.client.json`、`tsconfig.host.json` 各加一条 `references` 指向该包的两个 tsconfig；
3. `packages/bundle/web-app/package.json` 的 `dependencies` 加 `"@deepseek-ai/dsh-client-ui-glass": "workspace:*"`；
4. `packages/bundle/web-app/cordis.patch.yml` 加：

   ```yaml
   - id: ui-glass
     name: '@deepseek-ai/dsh-client-ui-glass'
   ```

5. 把 `AppFrame.module.css`、`SidebarRoot.module.css`、`ConversationRoot.module.css`、`InputBar.module.css` 的玻璃化改动照 patch 抄一遍（这几处是「哪些表面该透明」的取舍，纯 CSS）。

`pnpm install` 之后按下面的「构建」跑一次。

## 构建 & 运行

只改客户端包时，单包重建就够（约 0.3s/包）：

```bash
cd packages/client/ui-glass && DSH_BUILD_FACE=client npx tsdown
cd ../ui-layout       && DSH_BUILD_FACE=client npx tsdown   # 动了 AppFrame
cd ../ui-sidebar      && DSH_BUILD_FACE=client npx tsdown   # 动了 SidebarRoot
cd ../ui-conversation && DSH_BUILD_FACE=client npx tsdown   # 动了 ConversationRoot / InputBar
```

起服务（`apps/web` 不能裸跑 `vite serve`，必须有 `window.__DSH_BOOT__`）：

```bash
node --import tsx/esm apps/cli/src/bin.ts web --no-open --port 8123 --host 127.0.0.1
```

或内存充足时直接用 `pnpm dev:web`。

> `pnpm run build:artifacts` 的全量闸门在部分环境会停在 `Client bundle`：仓库把 `@tsdown/css` 当 tsdown 的可选 peer，没装就由 tsdown 的 css-guard 拦下，装上又可能撞 `@fortune-sheet/react` 的 vendor CSS ENOENT。这与本插件无关，客户端产物用上面的单包 `tsdown` 重建即可。

## 参数

设置入口：**设置 → 通用设置 → 液态玻璃材质**（`settings.general.item`，`id: liquid-glass`，`order: 12`）。

| 滑杆 | 字段 | CSS 变量 | 范围 / 默认 |
| --- | --- | --- | --- |
| 模糊 | `glassBlur` | `--glass-blur` | 0–60px / 20 |
| 色彩饱和 | `glassSaturation` | `--glass-sat` | 60–300% / 181 |
| 亮度 | `glassBrightness` | `--glass-bri` | 60–180% / 106 |
| 染色浓度 | `glassAlpha` | `--glass-alpha` | 0–80% / 26 |
| 圆角 | `glassRadius` | `--glass-radius-panel` | 0–48px / 26 |
| 边缘高光 | `glassSpecular` | `--glass-spec` | 0–120% / 68 |
| 投影 | `glassShadow` | `--glass-shadow` | 0–100% / 28 |
| 折射光带 | `glassRefract` | `--glass-refract` | 0–40px / 25 |

写入落在 `~/.dsh/profiles/web/cordis.patch.yml`：

```yaml
- id: ui-glass
  name: "@deepseek-ai/dsh-client-ui-glass"
  config:
    glassBlur: 20
    glassEnabled: true
```

## 结构

```
packages/client/ui-glass/
├── package.json              # @deepseek-ai/dsh-client-ui-glass · dsh.client.inject · platform: web
├── tsdown.config.ts
├── tsconfig.json / .host.json / .client.json
└── src/
    ├── index.ts              # Host：Config(9 字段，全部 .volatile()) + schema
    ├── glass-settings.ts     # 契约：namespace / lens 规格 / 默认值 / sectionGlass / sameGlass
    ├── boot-glass.ts         # 首帧注入，避免刷新闪白
    ├── styles/glass.css      # 唯一参数表 + 壁纸（light-dark）
    └── client/
        ├── index.ts          # GlassPresenter + 注册设置行
        ├── GlassSettingsGroup.tsx / .module.css
        ├── settings-store.ts
        ├── locales.ts        # 9 种语言
        └── styles.ts
```

三个合成变量，任何表面贴上就是一块玻璃：

```css
background: var(--glass-surface);
-webkit-backdrop-filter: var(--glass-filter);
backdrop-filter: var(--glass-filter);
box-shadow: var(--glass-rim);
```

## 已知限制

- **`--refract` 是「边缘折射光带」，不是物理折射**。真要位移折射得走 SDF 采样 → canvas → `feImage` → `feDisplacementMap` 接进 `backdrop-filter` 链，每帧全屏重绘且浏览器支持不一致；这一版落成沿边框的内发光进深。
- 参数按设备存（写进 profile 补丁层），不同步到账号。
- `prefers-reduced-transparency: reduce` 时自动 blur 归零、退回不透明底。

## 换壁纸

只改 `src/styles/glass.css` 的 `--glass-wallpaper`，每个色标写成 `light-dark(亮, 暗)` 一对即可，不用再写暗色选择器。

## License

MIT © Bybsxst

---

## English

A standalone **liquid-glass material plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)** — iOS 26 style. It registers itself through the harness's own plugin pipeline (`cordis.patch.yml`), adds one settings row, and exposes eight live sliders. No component geometry is touched, no design token is globally overridden, and dark mode is handled with `light-dark()` instead of reading theme attributes.

```bash
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
git apply /path/to/dsh-liquid-glass.patch
pnpm install
cd packages/client/ui-glass && DSH_BUILD_FACE=client npx tsdown
node --import tsx/esm apps/cli/src/bin.ts web --no-open --port 8123 --host 127.0.0.1
```

Open **Settings → General → Liquid glass material**. Sliders apply instantly and persist to `~/.dsh/profiles/web/cordis.patch.yml` under the `ui-glass` namespace.

Requires `master` at `841f76d`. Tested with Node 22 / pnpm 11. MIT licensed.
