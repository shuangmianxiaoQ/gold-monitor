# 金价监控台

一个基于 **Next.js + TypeScript + Tailwind + Prisma** 的金价监控项目，用来跟踪工行账户金 / 市场参考金价，支持轮询采集、提醒阈值、趋势展示，并为后续接数据库与通知系统预留好了接口。

## 当前交付状态

目前已经整理到可作为“明天验收版”的状态：

- 首页与提醒面板已改成中文优先
- 本地可直接启动页面
- 数据库未接入时可使用 **sample + 内存 fallback** 跑通 UI 与 API
- 已保留 Prisma / PostgreSQL 接入位
- 已提供轮询脚本与后续数据库接入说明
- 已补项目监工日志：`WORKLOG.md`

## 技术栈

- Next.js 14（App Router）
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL（待正式接入）

## 目录说明

- `app/`：页面与 API 路由
- `components/`：首页面板、提醒面板、图表、整体壳子
- `lib/`：配置、格式化、校验、Prisma、类型、服务层
- `scripts/`：单次轮询、循环轮询脚本
- `prisma/schema.prisma`：数据库模型
- `docs/`：架构与调度说明
- `WORKLOG.md`：今晚的监工记录

## 快速启动

### 1. 安装依赖

```bash
npm install
```

### 2. 复制环境变量

```bash
cp .env.example .env.local
```

### 3. 启动开发环境

```bash
npm run dev
```

默认访问：

- `http://localhost:3000`

> 即使暂时没有接 PostgreSQL，项目也能先跑起来，页面会走示例数据 + 内存回退逻辑。

## 本地验证命令

### 类型检查

```bash
npm run typecheck
```

### 构建

```bash
npm run build
```

### 单次轮询

```bash
npm run poll:once
```

### 循环轮询

```bash
npm run poll:loop
```

## 当前页面说明

### 首页

首页展示：

- 当前市场金价
- 今日涨跌
- 账户金买入 / 卖出
- 7 日趋势图
- 30 秒轮询状态

### 提醒面板

可创建阈值提醒：

- 高于阈值提醒
- 低于阈值提醒
- 启用 / 停用提醒
- 预览当前价格下是否会触发

## 数据库明天怎么接

当前项目已经把 Prisma 和 PostgreSQL 的骨架准备好了，你明天接数据库时按下面走就行。

### 1. 配置数据库连接

在 `.env.local` 中设置：

```bash
DATABASE_URL="postgresql://user:password@host:5432/gold_monitor?schema=public"
```

### 2. 生成 Prisma Client

```bash
npm run prisma:generate
```

### 3. 执行迁移

```bash
npm run prisma:migrate -- --name init
```

### 4. 初始化种子数据

```bash
npm run prisma:seed
```

## ICBC / 金价接口说明

如果你已经有正式的接口地址或鉴权配置，可以在 `.env.local` 中补这些：

```bash
ICBC_ACCOUNT_GOLD_URL=
ICBC_MARKET_GOLD_URL=
ICBC_AUTH_HEADER=
ICBC_AUTH_TOKEN=
POLL_SECRET=
```

### 当前逻辑

- 如果接口已配置：优先走真实抓取
- 如果数据库未接：走内存与示例数据回退
- 如果数据库已接：抓取后可落库并参与提醒判断

## 已完成

- 中文化首页与提醒面板关键文案
- 本地可启动的前端与 API 结构
- 单次 / 循环轮询脚本
- 数据库未接入时 fallback 方案
- README 交付文档整理
- 项目内监工日志

## 明天建议继续做的

### 高优先级
1. 接 PostgreSQL
2. 跑 Prisma migrate / seed
3. 验证真实轮询落库
4. 接通知通道（如 QQ / Telegram / 企业微信）

### 中优先级
1. 增加提醒触发历史表
2. 增加真实采集失败告警
3. 支持多金种 / 多数据源
4. 增加图表时间范围切换

## 遗留说明

- 当前重点是“先能跑、先可验收”，还不是最终生产版
- 通知派发尚未真正接通
- 数据库存储依赖你明天补正式连接
- 真实 ICBC 接口表现还要等你用正式环境再验证

## 相关文档

- `docs/architecture.md`
- `docs/scheduler.md`
- `WORKLOG.md`

如果你明天要验收，建议按这个顺序：

1. `npm install`
2. `cp .env.example .env.local`
3. `npm run dev`
4. 打开页面确认 UI 正常
5. `npm run poll:once`
6. 再决定数据库接入与通知联调
