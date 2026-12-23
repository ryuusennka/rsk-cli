# rsk-cli

个人自用的脚手架 CLI 工具，根据内置模板快速创建项目。

## 安装

```
pnpm add -g .
```

卸载：

```
pnpm uninstall -g @sennka/rsk-cli
pnpm uninstall -g @sennka/rsk-cli@1.0.0
```

## 使用

### 根据模板创建项目

```
rsk template <模板名> [目标目录]
```

- `[目标目录]` 缺省为当前目录，不存在会自动创建；目标目录非空时会中止，不会覆盖已有文件。
- 复制模板时会忽略 `.history`、`node_modules`、`.DS_Store`。

查看可用模板：

```
rsk template --list
rsk template
```

当前可用模板：

| 模板名     | 说明                                |
| ---------- | ----------------------------------- |
| vite-vue   | Vue 3 + Vite + TypeScript 项目骨架  |
| cargo-rust | Rust + Cargo 项目骨架               |

示例：

```
rsk template vite-vue my-app
cd my-app
pnpm install
```

```
rsk template cargo-rust my-app
cd my-app
cargo run
```

创建完成后会根据模板类型给出下一步提示：含 `package.json` 的模板提示 `pnpm install`，含 `Cargo.toml` 的模板提示 `cargo run`。

### 其他命令

| 命令    | 说明               |
| ------- | ------------------ |
| `init`  | 初始化项目（占位） |
| `hello` | 打招呼示例命令     |

查看所有命令和帮助：

```
rsk --help
```

## 添加新模板

在 `template/` 下新建一个以模板名命名的目录（如 `template/electron`、`template/cargo-rust`），即可通过 `rsk template <模板名> [目标目录]` 使用，列表也会自动包含。
