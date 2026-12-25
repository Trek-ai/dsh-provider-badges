# dsh-provider-badges

把 DeepSeek Harness 模型选择列表里的供应商分组标题显示成黑底白字的小标签，例如 `WorkBuddy`、`WorkBuddy Global`。标签下面的模型列表保持不变。

![badge preview](assets/preview.png)

## 行为范围

- 输入框上方的模型选择菜单（`role="menu"` 中的 `data-menu-group-heading`）。
- `/model` 命令弹出列表（`role="listbox"` 且 `aria-label` 含 `/model`）。
- 只注入一小段 CSS，不读取模型目录数据，不修改模型行、搜索框、勾选状态或选择逻辑。
- 标签按分组标题节点统一处理，不写死供应商名称；以后新增的供应商也会自动带上标签。

## 安装

从源码或 GitHub Release tarball 安装到当前 profile：

```powershell
dsh plugin --profile desktop add dsh-provider-badges
```

```powershell
dsh plugin --profile desktop add https://github.com/Trek-ai/dsh-provider-badges/releases/download/v0.1.0/dsh-provider-badges-0.1.0.tgz
```

安装后重启或刷新 DSH 界面。

## 兼容性

在 DSH `0.2.0-rc.2` 上验证。插件依赖原生 `MenuGroup` 渲染的 `data-menu-group-heading` 属性；如果后续 DSH 改动该 DOM 结构，选择器需要同步更新。

## English

Shows every provider group heading in the DSH model picker as a black pill, for example `WorkBuddy` and `WorkBuddy Global`, while leaving the model rows below it unchanged.

It covers the composer model picker (`data-menu-group-heading` inside `role="menu"`) and the `/model` popup (`role="listbox"` with an `aria-label` containing `/model`). The plugin injects CSS only: it does not read the model catalog, change model rows, search, checkmarks, or selection handlers. Because it targets the native group heading node rather than provider names, newly added providers receive the badge automatically.

Tested on DSH `0.2.0-rc.2`. The selector relies on the `data-menu-group-heading` attribute emitted by the native `MenuGroup` primitive.
