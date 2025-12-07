# 🚀 Vercel 部署指南

## 📋 前提条件

- GitHub 账号
- Vercel 账号（可使用 GitHub 登录）
- 项目已推送到 GitHub

---

## 🌐 方法一：通过 Vercel 控制台部署（推荐）

### 步骤 1：登录 Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" 或 "Login"
3. 选择 "Continue with GitHub"

### 步骤 2：导入项目

1. 在 Vercel 控制台，点击 "Add New..." → "Project"
2. 选择你的 GitHub 仓库：`zhuzaiBro/connector`
3. 点击 "Import"

### 步骤 3：配置项目

Vercel 会自动检测到 `vercel.json` 配置文件，但你也可以手动确认：

**构建与开发设置：**
- **Framework Preset**: `Other`
- **Build Command**: `npm run build:demo`
- **Output Directory**: `docs`
- **Install Command**: `npm install --legacy-peer-deps`

**环境变量（如果需要）：**
- 暂不需要添加环境变量

### 步骤 4：部署

1. 点击 "Deploy" 按钮
2. 等待构建完成（约 1-2 分钟）
3. 部署成功后，你会看到：
   - 🎉 部署成功的提示
   - 🔗 生产环境 URL（如：`https://connector.vercel.app`）
   - 👁️ 预览链接

---

## 💻 方法二：通过 Vercel CLI 部署

### 步骤 1：安装 Vercel CLI

```bash
npm install -g vercel
```

### 步骤 2：登录 Vercel

```bash
vercel login
```

### 步骤 3：部署到生产环境

```bash
# 第一次部署
vercel --prod

# 后续部署
vercel --prod
```

### CLI 命令说明

```bash
# 部署到预览环境
vercel

# 部署到生产环境
vercel --prod

# 查看部署列表
vercel ls

# 查看项目信息
vercel inspect

# 查看日志
vercel logs
```

---

## ⚙️ 自动部署配置

### GitHub 集成（自动部署）

Vercel 会自动为你的项目设置 GitHub 集成：

**自动触发部署：**
- ✅ 推送到 `main` 分支 → 自动部署到生产环境
- ✅ 创建 Pull Request → 自动创建预览部署
- ✅ 推送到其他分支 → 自动创建预览部署

**部署状态检查：**
- GitHub PR 会显示 Vercel 部署状态
- 部署成功后会自动添加预览链接

---

## 🔧 配置文件说明

### vercel.json

```json
{
  "buildCommand": "npm run build:demo",        // 构建命令
  "outputDirectory": "docs",                   // 输出目录
  "framework": null,                           // 不使用框架预设
  "installCommand": "npm install --legacy-peer-deps",  // 安装命令
  "devCommand": "npm run dev",                 // 开发命令
  "rewrites": [                                // URL 重写规则
    {
      "source": "/(.*)",
      "destination": "/index.html"             // SPA 路由支持
    }
  ],
  "headers": [                                 // HTTP 头配置
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"  // 静态资源缓存
        }
      ]
    }
  ]
}
```

---

## 📊 部署后验证

### 1. 检查部署状态

访问 Vercel 控制台查看：
- ✅ 构建日志
- ✅ 部署时间
- ✅ 构建大小
- ✅ 域名配置

### 2. 测试网站功能

在浏览器中打开部署的 URL，测试：
- ✅ 页面正常加载
- ✅ 样式正确显示
- ✅ ConnectButton 组件工作正常
- ✅ 钱包连接功能正常
- ✅ 响应式设计在移动端正常

### 3. 查看构建日志

如果部署失败，在 Vercel 控制台查看：
1. 点击失败的部署
2. 查看 "Building" 标签页
3. 检查错误信息

---

## 🌍 自定义域名（可选）

### 添加自定义域名

1. 在 Vercel 项目设置中，找到 "Domains"
2. 点击 "Add Domain"
3. 输入你的域名（如：`connector.yourdomain.com`）
4. 按照提示配置 DNS 记录：

**A 记录：**
```
Type: A
Name: @
Value: 76.76.21.21
```

**CNAME 记录（推荐）：**
```
Type: CNAME
Name: www 或 connector
Value: cname.vercel-dns.com
```

5. 等待 DNS 生效（通常 5-30 分钟）
6. Vercel 会自动配置 SSL 证书

---

## 🔐 环境变量配置

如果项目需要环境变量：

### 在 Vercel 控制台添加

1. 进入项目设置
2. 选择 "Environment Variables"
3. 添加变量：
   - **Key**: `VITE_API_KEY`
   - **Value**: `your-api-key`
   - **Environment**: Production, Preview, Development

### 在代码中使用

```typescript
// vite 环境变量
const apiKey = import.meta.env.VITE_API_KEY;
```

---

## 🚨 常见问题

### Q1: 构建失败 - "terser not found"

**解决方案：**
```json
// 确保 vercel.json 中有正确的安装命令
{
  "installCommand": "npm install --legacy-peer-deps"
}
```

### Q2: 页面刷新后 404

**解决方案：**
vercel.json 中已配置 rewrites 规则，如果还有问题：
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Q3: 样式没有加载

**检查：**
1. 确保 `docs` 目录包含所有资源
2. 检查 `index.html` 中的资源路径
3. 查看浏览器控制台错误

### Q4: 构建时间过长

**优化建议：**
1. 使用依赖缓存（Vercel 自动启用）
2. 检查 `node_modules` 是否在 `.gitignore` 中
3. 考虑代码分割优化

### Q5: 依赖冲突问题

**解决方案：**
已在 vercel.json 中配置 `--legacy-peer-deps`，如果还有问题：
```bash
# 本地测试
npm install --legacy-peer-deps
npm run build:demo
```

---

## 📈 性能优化

### Vercel Analytics（可选）

1. 在 Vercel 控制台启用 Analytics
2. 查看访问数据和性能指标

### 构建优化

```json
// package.json
{
  "scripts": {
    "build:demo": "vite build --mode demo"
  }
}
```

已配置的优化：
- ✅ Terser 代码压缩
- ✅ 代码分割（vendor、highlight）
- ✅ 静态资源缓存头
- ✅ Gzip 压缩

---

## 🎯 部署检查清单

部署前确认：

- [ ] 代码已推送到 GitHub
- [ ] `vercel.json` 配置正确
- [ ] 本地构建成功（`npm run build:demo`）
- [ ] 依赖已正确安装（`npm install --legacy-peer-deps`）
- [ ] GitHub Actions 工作流配置正确

部署后验证：

- [ ] 部署成功无错误
- [ ] 网站可以正常访问
- [ ] 所有页面功能正常
- [ ] 移动端显示正常
- [ ] 钱包连接功能正常

---

## 📞 获取帮助

### Vercel 资源

- [Vercel 文档](https://vercel.com/docs)
- [Vercel 社区](https://github.com/vercel/vercel/discussions)
- [Vercel 状态](https://www.vercel-status.com/)

### 项目资源

- GitHub 仓库：`https://github.com/zhuzaiBro/connector`
- 问题反馈：创建 GitHub Issue

---

## 🎉 部署成功！

恭喜！你的 MetaNode Wallet SDK 演示网站已成功部署到 Vercel！

**下一步：**
1. 🔗 分享你的部署链接
2. 📝 在 README 中添加 Demo 链接
3. 🎨 继续优化和添加新功能
4. 📊 监控访问数据和性能

祝你使用愉快！🚀

