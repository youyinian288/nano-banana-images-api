// GraphQL 请求示例脚本
// 运行前请确保服务器已启动：node index.js

const API_URL = 'http://localhost:4000/graphql';

// 通用请求函数
async function graphqlRequest(query, variables = {}) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables
      })
    });

    const data = await response.json();
    
    if (data.errors) {
      console.error('GraphQL错误:', data.errors);
      return null;
    }
    
    return data.data;
  } catch (error) {
    console.error('请求错误:', error);
    return null;
  }
}

// 示例1: 获取API信息
async function getApiInfo() {
  console.log('\n=== 1. 获取API信息 ===');
  const query = `
    query {
      getApiInfo {
        name
        version
        description
        totalExamples
        lastUpdated
        categories
        difficultyLevels
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('API信息:', JSON.stringify(data.getApiInfo, null, 2));
  }
}

// 示例2: 获取所有案例（简化版）
async function getAllExamples() {
  console.log('\n=== 2. 获取所有案例（前5个） ===');
  const query = `
    query {
      getAllExamples {
        id
        title
        description
        mainCategory
        difficulty
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('案例总数:', data.getAllExamples.length);
    console.log('前5个案例:', JSON.stringify(data.getAllExamples.slice(0, 5), null, 2));
  }
}

// 示例3: 根据ID获取特定案例
async function getExampleById() {
  console.log('\n=== 3. 根据ID获取案例 ===');
  const query = `
    query {
      getExampleById(id: "1") {
        id
        title
        description
        prompt
        mainCategory
        difficulty
        useCases
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('案例详情:', JSON.stringify(data.getExampleById, null, 2));
  }
}

// 示例4: 根据类别筛选
async function getExamplesByCategory() {
  console.log('\n=== 4. 根据类别筛选案例 ===');
  const query = `
    query {
      getExamplesByCategory(category: "创意设计") {
        id
        title
        description
        difficulty
        useCases
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('创意设计类案例数量:', data.getExamplesByCategory.length);
    console.log('前3个案例:', JSON.stringify(data.getExamplesByCategory.slice(0, 3), null, 2));
  }
}

// 示例5: 根据难度筛选
async function getExamplesByDifficulty() {
  console.log('\n=== 5. 根据难度筛选案例 ===');
  const query = `
    query {
      getExamplesByDifficulty(difficulty: "简单") {
        id
        title
        description
        mainCategory
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('简单难度案例数量:', data.getExamplesByDifficulty.length);
    console.log('前3个案例:', JSON.stringify(data.getExamplesByDifficulty.slice(0, 3), null, 2));
  }
}

// 示例6: 搜索案例
async function searchExamples() {
  console.log('\n=== 6. 搜索案例 ===');
  const query = `
    query {
      searchExamples(query: "手办") {
        id
        title
        description
        mainCategory
        useCases
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('搜索结果数量:', data.searchExamples.length);
    console.log('搜索结果:', JSON.stringify(data.searchExamples, null, 2));
  }
}

// 示例7: 获取随机案例
async function getRandomExample() {
  console.log('\n=== 7. 获取随机案例 ===');
  const query = `
    query {
      getRandomExample {
        id
        title
        description
        mainCategory
        difficulty
        useCases
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('随机案例:', JSON.stringify(data.getRandomExample, null, 2));
  }
}

// 示例8: 组合查询
async function combinedQuery() {
  console.log('\n=== 8. 组合查询 ===');
  const query = `
    query {
      apiInfo: getApiInfo {
        name
        version
        totalExamples
      }
      
      randomExample: getRandomExample {
        id
        title
        mainCategory
      }
      
      creativeExamples: getExamplesByCategory(category: "创意设计") {
        id
        title
        difficulty
      }
    }
  `;
  
  const data = await graphqlRequest(query);
  if (data) {
    console.log('组合查询结果:', JSON.stringify(data, null, 2));
  }
}

// 示例9: 使用变量的查询
async function queryWithVariables() {
  console.log('\n=== 9. 使用变量的查询 ===');
  const query = `
    query GetExamplesByCategory($category: String!) {
      getExamplesByCategory(category: $category) {
        id
        title
        description
        difficulty
      }
    }
  `;
  
  const variables = {
    category: "3D建模"
  };
  
  const data = await graphqlRequest(query, variables);
  if (data) {
    console.log('3D建模类案例数量:', data.getExamplesByCategory.length);
    console.log('前3个案例:', JSON.stringify(data.getExamplesByCategory.slice(0, 3), null, 2));
  }
}

// 运行所有示例
async function runAllExamples() {
  console.log('🚀 开始运行GraphQL请求示例...');
  console.log('请确保服务器已启动: node index.js\n');
  
  await getApiInfo();
  await getAllExamples();
  await getExampleById();
  await getExamplesByCategory();
  await getExamplesByDifficulty();
  await searchExamples();
  await getRandomExample();
  await combinedQuery();
  await queryWithVariables();
  
  console.log('\n✅ 所有示例运行完成！');
}

// 如果直接运行此脚本
if (require.main === module) {
  runAllExamples().catch(console.error);
}

// 导出函数供其他模块使用
module.exports = {
  graphqlRequest,
  getApiInfo,
  getAllExamples,
  getExampleById,
  getExamplesByCategory,
  getExamplesByDifficulty,
  searchExamples,
  getRandomExample,
  combinedQuery,
  queryWithVariables,
  runAllExamples
};
