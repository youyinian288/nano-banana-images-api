# Nano-Banana Examples API 文档

## 概述

这是一个基于GraphQL的Nano-Banana AI图像生成案例数据库API，提供110个精心分类的AI图像生成案例。该API已完全清理，专注于Nano-Banana案例数据，移除了所有无关的moments数据源。

## 服务器启动

```bash
npm install
node index.js
```

服务器将在 `http://localhost:4000` 启动，GraphQL Playground可在 `http://localhost:4000/graphql` 访问。

## API端点

### 1. 获取API信息
```graphql
query {
  getApiInfo {
    name
    version
    description
    totalExamples
    lastUpdated
    categories
    difficultyLevels
    endpoints {
      getAll
      getById
      getByCategory
      getByDifficulty
      search
      random
    }
  }
}
```

### 2. 获取所有案例
```graphql
query {
  getAllExamples {
    id
    title
    description
    mainCategory
    difficulty
    useCases
  }
}
```

### 3. 根据ID获取案例
```graphql
query {
  getExampleById(id: "1") {
    id
    title
    description
    inputRequirements
    prompt
    inputImages
    outputImages
    category
    mainCategory
    subcategory
    difficulty
    useCases
  }
}
```

### 4. 根据类别筛选案例
```graphql
query {
  getExamplesByCategory(category: "创意设计") {
    id
    title
    description
    mainCategory
    difficulty
  }
}
```

支持的类别：
- 创意设计
- 商业应用
- 技术处理
- 3D建模
- 教育应用
- 人物编辑

### 5. 根据难度筛选案例
```graphql
query {
  getExamplesByDifficulty(difficulty: "简单") {
    id
    title
    description
    difficulty
  }
}
```

支持的难度等级：
- 简单
- 中等
- 困难

### 6. 搜索案例
```graphql
query {
  searchExamples(query: "手办") {
    id
    title
    description
    mainCategory
    useCases
  }
}
```

### 7. 获取随机案例
```graphql
query {
  getRandomExample {
    id
    title
    description
    mainCategory
    difficulty
  }
}
```

## 数据结构

### NanoBananaExample
```graphql
type NanoBananaExample {
  id: ID!                    # 案例ID
  title: String!             # 案例标题
  description: String!       # 案例描述
  inputRequirements: String! # 输入要求
  prompt: String!            # 提示词
  inputImages: [String!]!    # 输入图像路径
  outputImages: [String!]!   # 输出图像路径
  notes: [String!]!          # 注意事项
  category: String!          # 详细类别
  mainCategory: String!      # 主要类别
  subcategory: String!       # 子类别
  difficulty: String!        # 难度等级
  useCases: [String!]!       # 应用场景
}
```

## 使用示例

### 获取所有3D建模案例
```graphql
query {
  getExamplesByCategory(category: "3D建模") {
    id
    title
    description
    prompt
    difficulty
    useCases
  }
}
```

### 搜索包含"插画"的案例
```graphql
query {
  searchExamples(query: "插画") {
    id
    title
    description
    mainCategory
    subcategory
  }
}
```

### 获取简单难度的商业应用案例
```graphql
query {
  getExamplesByCategory(category: "商业应用") {
    id
    title
    description
    difficulty
  }
}
```

## 部署建议

1. **生产环境部署**：
   - 使用PM2或Docker进行进程管理
   - 配置Nginx反向代理
   - 添加CORS支持
   - 实现缓存策略

2. **数据更新**：
   - 定期更新`nano_banana_examples.json`
   - 实现热重载机制
   - 添加数据验证

3. **监控和日志**：
   - 添加请求日志
   - 监控API性能
   - 设置错误告警

## 扩展功能

可以考虑添加的功能：
- 用户收藏案例
- 案例评分系统
- 案例使用统计
- 批量操作接口
- 数据导出功能

---

**API版本**: 1.0.0  
**最后更新**: 2025-10-19  
**总案例数**: 110个
