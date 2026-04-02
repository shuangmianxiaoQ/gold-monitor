# 交付验收清单

## 明天验收建议顺序

### 一、启动与页面
- [ ] `npm install`
- [ ] `cp .env.example .env.local`
- [ ] `npm run dev`
- [ ] 打开首页，确认页面能正常显示
- [ ] 查看首页是否已是中文文案

### 二、脚本与接口
- [ ] `npm run poll:once`
- [ ] 查看输出是否正常
- [ ] 检查 `/api/gold/current` 是否可返回数据
- [ ] 检查提醒接口是否可新增/切换

### 三、数据库接入（明天继续）
- [ ] 配置 `DATABASE_URL`
- [ ] `npm run prisma:generate`
- [ ] `npm run prisma:migrate -- --name init`
- [ ] `npm run prisma:seed`
- [ ] 验证落库后页面和脚本是否仍正常

### 四、后续增强
- [ ] 接真实通知通道
- [ ] 记录提醒触发历史
- [ ] 增加更多图表维度
- [ ] 增加多数据源支持
