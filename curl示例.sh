#!/bin/bash

# Nano-Banana API cURL 请求示例
# 运行前请确保服务器已启动：node index.js

API_URL="http://localhost:4000/graphql"

echo "🍌 Nano-Banana API cURL 请求示例"
echo "=================================="
echo ""

# 1. 获取API信息
echo "1. 获取API信息"
echo "--------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getApiInfo { name version description totalExamples lastUpdated categories difficultyLevels } }"
  }' | jq '.'
echo ""

# 2. 获取所有案例（简化版）
echo "2. 获取所有案例（前3个）"
echo "----------------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getAllExamples { id title description mainCategory difficulty } }"
  }' | jq '.data.getAllExamples[0:3]'
echo ""

# 3. 根据ID获取案例
echo "3. 根据ID获取案例"
echo "----------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getExampleById(id: \"1\") { id title description prompt mainCategory difficulty useCases } }"
  }' | jq '.'
echo ""

# 4. 根据类别筛选
echo "4. 根据类别筛选案例"
echo "------------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getExamplesByCategory(category: \"创意设计\") { id title description difficulty useCases } }"
  }' | jq '.data.getExamplesByCategory[0:3]'
echo ""

# 5. 根据难度筛选
echo "5. 根据难度筛选案例"
echo "------------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getExamplesByDifficulty(difficulty: \"简单\") { id title description mainCategory } }"
  }' | jq '.data.getExamplesByDifficulty[0:3]'
echo ""

# 6. 搜索案例
echo "6. 搜索案例"
echo "----------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { searchExamples(query: \"手办\") { id title description mainCategory useCases } }"
  }' | jq '.'
echo ""

# 7. 获取随机案例
echo "7. 获取随机案例"
echo "--------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getRandomExample { id title description mainCategory difficulty useCases } }"
  }' | jq '.'
echo ""

# 8. 组合查询
echo "8. 组合查询"
echo "----------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { apiInfo: getApiInfo { name version totalExamples } randomExample: getRandomExample { id title mainCategory } creativeExamples: getExamplesByCategory(category: \"创意设计\") { id title difficulty } }"
  }' | jq '.'
echo ""

# 9. 使用变量的查询
echo "9. 使用变量的查询"
echo "----------------"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query GetExamplesByCategory($category: String!) { getExamplesByCategory(category: $category) { id title description difficulty } }",
    "variables": { "category": "3D建模" }
  }' | jq '.data.getExamplesByCategory[0:3]'
echo ""

echo "✅ 所有示例执行完成！"
echo ""
echo "💡 提示："
echo "- 如果没有安装 jq，可以去掉 | jq '.' 部分"
echo "- 确保服务器正在运行：node index.js"
echo "- 可以在浏览器中访问 http://localhost:4000/graphql 使用 GraphQL Playground"
