# GitHub Pages 部署说明

## 📋 部署步骤

### 1. 创建GitHub仓库
1. 登录 GitHub
2. 点击 "New repository"
3. 仓库名称: `nano-banana-images`
4. 设置为 Public
5. 点击 "Create repository"

### 2. 上传文件到GitHub
```bash
# 克隆仓库
git clone https://github.com/your-username/nano-banana-images.git
cd nano-banana-images

# 复制文件到仓库
cp -r /path/to/your/images ./
cp nano_banana_examples_github.json ./

# 提交并推送
git add .
git commit -m "Add Nano-Banana images and data"
git push origin main
```

### 3. 启用GitHub Pages
1. 进入仓库设置 (Settings)
2. 找到 "Pages" 选项
3. 选择 "Deploy from a branch"
4. 选择 "main" 分支
5. 点击 "Save"

### 4. 访问您的CDN
等待几分钟后，图片将通过以下URL访问：
```
https://your-username.github.io/nano-banana-images/images/case1/input0.jpg
https://your-username.github.io/nano-banana-images/images/case1/output0.jpg
```

## 📊 文件结构
```
nano-banana-images/
├── images/
│   ├── case1/
│   │   ├── input0.jpg
│   │   └── output0.jpg
│   ├── case2/
│   │   ├── input.jpg
│   │   ├── input2.jpg
│   │   ├── input3.jpg
│   │   ├── output.jpg
│   │   ├── output2.jpg
│   │   └── output3.jpg
│   └── ... (所有case文件夹)
├── nano_banana_examples_github.json
└── README.md
```

## ✅ 优势
- 完全免费
- 全球CDN加速
- 自动HTTPS
- 无需配置
- 版本控制

## ⚠️ 注意事项
- 单个文件最大: 100MB
- 仓库总大小最大: 1GB
- 每月带宽限制: 100GB
- 适合中小型项目

## 🔧 更新GraphQL服务器
将您的GraphQL服务器中的JSON文件路径更新为：
```javascript
const data = require('./nano_banana_examples_github.json');
```

## 📞 技术支持
如有问题，请检查：
1. GitHub仓库是否为Public
2. GitHub Pages是否已启用
3. 文件路径是否正确
4. 网络连接是否正常
