# clash-Shadowrocket-

跨设备（Windows **Clash Verge Rev** + iOS **Shadowrocket**）个人分流与 DNS 配置仓库，方便在 GitHub 云端查看、编辑与拉取。

> **隐私与安全声明**
> 本仓库目前为 **Public（公开）仓库**，因此已严格**移除所有真实账号密码、代理服务器地址、端口、SS 密钥、订阅链接以及花云节点 `[Host]` 映射**。
> - `clash-verge/proxies-override.example.yaml` 仅保留节点结构占位符（`YOUR_PROXY_HOST` / `YOUR_PROXY_USERNAME` / `YOUR_PROXY_PASSWORD`），实际带密码的本地覆写文件（如 `pHnEMHG1htrU.yaml` / `proxies-override.yaml`）**不会**上传。
> - `shadowrocket/Flower_SS-shadowrocket-rules.conf` 已剔除 `[Proxy]` 节点凭据段与 `[Host]` 段，仅保留 `[General]`、`[Proxy Group]`、`[Rule]`（4,300+ 条内联规则 + `ChinaMax_Domain.list` `DOMAIN-SET`）与 `[URL Rewrite]`。
> - 如果你后续希望连同真实节点或订阅链接一起在云端备份，请务必先到 GitHub 仓库的 **Settings → General → Danger Zone** 将仓库设为 **Private（私有）**，再另行添加本地凭据文件。

---

## 目录结构与本地对应关系

```text
.
├── .gitignore
├── README.md
├── clash-verge/
│   ├── dns-merge.yaml              <- %APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\mZITuZEN2xHe.yaml
│   ├── rules-override.yaml         <- %APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\r11Io7rUWwHc.yaml
│   ├── cn-direct-script.js         <- %APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\sFFJX5lWQfSr.js
│   ├── global-merge.yaml           <- %APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\Merge.yaml
│   ├── groups-override.yaml        <- %APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\gYnZSLsFEb25.yaml
│   └── proxies-override.example.yaml  (pHnEMHG1htrU.yaml 的脱敏占位模板)
└── shadowrocket/
    └── Flower_SS-shadowrocket-rules.conf  (Flower_SS-小火箭完整分流.conf 的脱敏规则版)
```

### 1. Clash Verge Rev（Windows 桌面端，对应订阅 `Flower_SS.yaml` / `RlBYFkJJxeSI`）

| 仓库文件 | 本地对应文件 | 作用 |
|---|---|---|
| [`clash-verge/dns-merge.yaml`](./clash-verge/dns-merge.yaml) | `profiles/mZITuZEN2xHe.yaml` | 分流 DNS：国内（`geosite:cn,private` 等）走 `223.5.5.5#DIRECT` / `1.12.12.12#DIRECT` 加密 DoH；海外与 `browserleaks` / `claude` / `ip.net.coffee` 走 `1.1.1.1#Proxies` / `1.0.0.1#Proxies`，防止 DNS 泄露 |
| [`clash-verge/rules-override.yaml`](./clash-verge/rules-override.yaml) | `profiles/r11Io7rUWwHc.yaml` | 前置规则：`ip.net.coffee`、机械革命控制中心等本地进程 `DIRECT`、Claude 相关域名 UDP REJECT + 走 `Claude` 策略组、`browserleaks` 强制走 `Proxies` |
| [`clash-verge/cn-direct-script.js`](./clash-verge/cn-direct-script.js) | `profiles/sFFJX5lWQfSr.js` | 在订阅海外规则组之后、`GEOIP,CN,DIRECT` / `MATCH,Final` 之前自动插入 `GEOSITE,cn,DIRECT`、`snssdk.com`、`baidustatic.com` |
| [`clash-verge/global-merge.yaml`](./clash-verge/global-merge.yaml) | `profiles/Merge.yaml` | 全局合并模板：开启 `profile.store-selected` 与 TUN `exclude-process` 进程白名单 |
| [`clash-verge/groups-override.yaml`](./clash-verge/groups-override.yaml) | `profiles/gYnZSLsFEb25.yaml` | 策略组覆写：追加 `Claude` 策略组（默认指向 `Decodo ISP IPv4`，不可用时回退 `REJECT`） |
| [`clash-verge/proxies-override.example.yaml`](./clash-verge/proxies-override.example.yaml) | `profiles/pHnEMHG1htrU.yaml`（**仅模板**） | `Decodo ISP IPv4` 链式代理模板（通过 `dialer-proxy` 前置落地），请勿在公开仓库填入真实密码 |

### 2. Shadowrocket（iPhone 端）

| 仓库文件 | 本地对应文件 | 作用 |
|---|---|---|
| [`shadowrocket/Flower_SS-shadowrocket-rules.conf`](./shadowrocket/Flower_SS-shadowrocket-rules.conf) | `Downloads/Flower_SS-小火箭完整分流.conf`（**脱敏版**） | 含完整 `[General]`、`[Proxy Group]`、`[Rule]`（全部内联规则 + `ChinaMax_Domain.list` `DOMAIN-SET`，IP 规则均带 `no-resolve`）与 `[URL Rewrite]`，已移除 `[Proxy]` 凭据段与 `[Host]` |

---

## GitHub Raw 链接（云端直链）

修改并推送到 `main` 分支后，可通过以下 Raw 链接直接查看或拉取最新规则：

- **Clash Verge DNS Merge**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/clash-verge/dns-merge.yaml`
- **Clash Verge Rules Override**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/clash-verge/rules-override.yaml`
- **Clash Verge CN Direct Script**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/clash-verge/cn-direct-script.js`
- **Clash Verge Global Merge**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/clash-verge/global-merge.yaml`
- **Clash Verge Groups Override**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/clash-verge/groups-override.yaml`
- **Shadowrocket 脱敏规则配置**：`https://raw.githubusercontent.com/layz1209/clash-Shadowrocket-/main/shadowrocket/Flower_SS-shadowrocket-rules.conf`

> **提示**：Shadowrocket 若从 Raw URL 直接导入本规则文件，由于其中不含 `[Proxy]` 节点段，需先在本地已存有对应名字的节点（或导入机场订阅后再与本规则合并使用）。
