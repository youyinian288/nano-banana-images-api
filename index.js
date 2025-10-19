const { ApolloServer, gql } = require('apollo-server');
const nanoBananaData = require('./nano_banana_examples.json');

const typeDefs = gql`
  type NanoBananaExample {
    id: ID!
    title: String!
    description: String!
    inputRequirements: String!
    prompt: String!
    inputImages: [String!]!
    outputImages: [String!]!
    notes: [String!]!
    category: String!
    mainCategory: String!
    subcategory: String!
    difficulty: String!
    useCases: [String!]!
  }

  type ApiInfo {
    name: String!
    version: String!
    description: String!
    totalExamples: Int!
    lastUpdated: String!
    categories: [String!]!
    difficultyLevels: [String!]!
    endpoints: Endpoints!
  }

  type Endpoints {
    getAll: String!
    getById: String!
    getByCategory: String!
    getByDifficulty: String!
    search: String!
    random: String!
  }

  type Query {
    # Nano-Banana API endpoints
    getApiInfo: ApiInfo!
    getAllExamples: [NanoBananaExample!]!
    getExampleById(id: ID!): NanoBananaExample
    getExamplesByCategory(category: String!): [NanoBananaExample!]!
    getExamplesByDifficulty(difficulty: String!): [NanoBananaExample!]!
    searchExamples(query: String!): [NanoBananaExample!]!
    getRandomExample: NanoBananaExample
  }
`;

const resolvers = {
  Query: {
    // Nano-Banana API resolvers
    getApiInfo: () => ({
      name: nanoBananaData.api_info.name,
      version: nanoBananaData.api_info.version,
      description: nanoBananaData.api_info.description,
      totalExamples: nanoBananaData.api_info.total_examples,
      lastUpdated: nanoBananaData.api_info.last_updated,
      categories: nanoBananaData.api_info.categories,
      difficultyLevels: nanoBananaData.api_info.difficulty_levels,
      endpoints: {
        getAll: nanoBananaData.api_info.endpoints.get_all,
        getById: nanoBananaData.api_info.endpoints.get_by_id,
        getByCategory: nanoBananaData.api_info.endpoints.get_by_category,
        getByDifficulty: nanoBananaData.api_info.endpoints.get_by_difficulty,
        search: nanoBananaData.api_info.endpoints.search,
        random: nanoBananaData.api_info.endpoints.random
      }
    }),
    getAllExamples: () => nanoBananaData.examples.map(example => ({
      id: example.id.toString(),
      title: example.title,
      description: example.description,
      inputRequirements: example.input_requirements,
      prompt: example.prompt,
      inputImages: example.input_images,
      outputImages: example.output_images,
      notes: example.notes,
      category: example.category,
      mainCategory: example.main_category,
      subcategory: example.subcategory,
      difficulty: example.difficulty,
      useCases: example.use_cases
    })),
    getExampleById: (_, {id}) => {
      const example = nanoBananaData.examples.find(example => example.id.toString() === id);
      if (!example) return null;
      return {
        id: example.id.toString(),
        title: example.title,
        description: example.description,
        inputRequirements: example.input_requirements,
        prompt: example.prompt,
        inputImages: example.input_images,
        outputImages: example.output_images,
        notes: example.notes,
        category: example.category,
        mainCategory: example.main_category,
        subcategory: example.subcategory,
        difficulty: example.difficulty,
        useCases: example.use_cases
      };
    },
    getExamplesByCategory: (_, {category}) => {
      return nanoBananaData.examples
        .filter(example => 
          example.main_category === category || example.category === category
        )
        .map(example => ({
          id: example.id.toString(),
          title: example.title,
          description: example.description,
          inputRequirements: example.input_requirements,
          prompt: example.prompt,
          inputImages: example.input_images,
          outputImages: example.output_images,
          notes: example.notes,
          category: example.category,
          mainCategory: example.main_category,
          subcategory: example.subcategory,
          difficulty: example.difficulty,
          useCases: example.use_cases
        }));
    },
    getExamplesByDifficulty: (_, {difficulty}) => {
      return nanoBananaData.examples
        .filter(example => example.difficulty === difficulty)
        .map(example => ({
          id: example.id.toString(),
          title: example.title,
          description: example.description,
          inputRequirements: example.input_requirements,
          prompt: example.prompt,
          inputImages: example.input_images,
          outputImages: example.output_images,
          notes: example.notes,
          category: example.category,
          mainCategory: example.main_category,
          subcategory: example.subcategory,
          difficulty: example.difficulty,
          useCases: example.use_cases
        }));
    },
    searchExamples: (_, {query}) => {
      const searchTerm = query.toLowerCase();
      return nanoBananaData.examples
        .filter(example => 
          example.title.toLowerCase().includes(searchTerm) ||
          example.description.toLowerCase().includes(searchTerm) ||
          example.prompt.toLowerCase().includes(searchTerm) ||
          example.use_cases.some(useCase => useCase.toLowerCase().includes(searchTerm))
        )
        .map(example => ({
          id: example.id.toString(),
          title: example.title,
          description: example.description,
          inputRequirements: example.input_requirements,
          prompt: example.prompt,
          inputImages: example.input_images,
          outputImages: example.output_images,
          notes: example.notes,
          category: example.category,
          mainCategory: example.main_category,
          subcategory: example.subcategory,
          difficulty: example.difficulty,
          useCases: example.use_cases
        }));
    },
    getRandomExample: () => {
      const examples = nanoBananaData.examples;
      const randomExample = examples[Math.floor(Math.random() * examples.length)];
      return {
        id: randomExample.id.toString(),
        title: randomExample.title,
        description: randomExample.description,
        inputRequirements: randomExample.input_requirements,
        prompt: randomExample.prompt,
        inputImages: randomExample.input_images,
        outputImages: randomExample.output_images,
        notes: randomExample.notes,
        category: randomExample.category,
        mainCategory: randomExample.main_category,
        subcategory: randomExample.subcategory,
        difficulty: randomExample.difficulty,
        useCases: randomExample.use_cases
      };
    }
  }
};

// The ApolloServer constructor requires two parameters: your schema
// definition and your set of resolvers.
const server = new ApolloServer({
  introspection: true,
  playground: true,
  typeDefs,
  resolvers
});

// The `listen` method launches a web server.
server.listen({ port: process.env.PORT || 4000 }).then(({ url }) => {
  console.log(`🚀 Nano-Banana Examples API Server ready at ${url}`);
  console.log(`📚 GraphQL Playground available at ${url}`);
  console.log(`📊 Total examples: ${nanoBananaData.examples.length}`);
  console.log(`🏷️  Categories: ${nanoBananaData.api_info.categories.join(', ')}`);
});