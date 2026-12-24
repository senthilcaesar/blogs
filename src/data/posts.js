const imageUrl = (fileName) =>
  new URL(`../../images/${fileName}`, import.meta.url).href;

// Every post, archived ones included. Archived posts leave the home page,
// search and counts, but their article pages still open from old links.
const allPosts = [
  {
    title: 'What is knowledge driven export model?',
    slug: 'knowledge-driven-export-model',
    category: 'Export',
    tags: ['export', 'economics', 'knowledge', 'innovation', 'intellectual-property'],
    excerpt:
      'Instead of exporting things you dig out of the ground (like coal or cotton) or assemble with labor (like basic t-shirts), you export what your people know.',
    image: imageUrl('knowledge-driven-export-model.webp'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/knowledge-driven-export-model',
    author: {
      name: 'Senthil Palanivelu',
      role: 'Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Export',
      summary:
        'Instead of exporting things you dig out of the ground (like coal or cotton) or assemble with labor (like basic t-shirts), you export what your people know.',
    },
  },
  {
    title: 'Agent Evaluator Types',
    slug: 'agent-evaluator-types',
    category: 'AI',
    tags: ['ai', 'agents', 'evals', 'llm-as-judge', 'human-review', 'decision-models'],
    excerpt: 'An evaluator scores live runs of your agent.',
    image: imageUrl('agent-evaluator-types.webp'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agent-evaluator-types',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Evals',
      summary:
        'As a rule of thumb, use code where you can, a model judge where you can\u2019t, and humans to check both.',
    },
  },
  {
    title: 'What is a benchmark?',
    slug: 'what-is-a-benchmark',
    category: 'AI',
    tags: ['benchmarks', 'langchain', 'langsmith', 'ai', 'agents', 'evals', 'harbor'],
    excerpt: 'A benchmark is composed of a set of tasks.',
    image: imageUrl('agent-benchmarks.webp'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/what-is-a-benchmark',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Benchmarks',
      summary:
        'You\u2019ve probably seen benchmark scores used to compare models and agents.',
    },
  },
  {
    title: '8 Agent Eval Questions',
    slug: '8-agent-eval-questions',
    category: 'AI',
    tags: ['ai', 'agents', 'evals', 'llm-as-judge', 'langsmith', 'benchmarks'],
    excerpt:
      'Read the traces to see what is going wrong, then pick one behavior to test.',
    image: imageUrl('agent-eval-questions.webp'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/8-agent-eval-questions',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Evals',
      summary:
        'Read the traces to see what is going wrong, then pick one behavior to test.',
    },
  },
  {
    title: 'Install Microsoft Learn MCP Server in Claude Code',
    slug: 'microsoft-learn-mcp-server-in-claude-code',
    category: 'AI',
    tags: ['ai', 'mcp', 'claude-code', 'plugins', 'microsoft-learn', 'tutorial'],
    excerpt:
      'The Microsoft Learn MCP Server currently exposes three tools that allow Claude Code to interact with official Microsoft documentation.',
    image: imageUrl('microsoft-learn-mcp-claude-code.png'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/microsoft-learn-mcp-server-in-claude-code',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Model Context Protocol',
      summary:
        'The Microsoft Learn MCP Server currently exposes three tools that allow Claude Code to interact with official Microsoft documentation.',
    },
  },
  {
    title: 'Neo4j Intro Workshop',
    slug: 'neo4j-intro-workshop',
    category: 'Data',
    tags: ['neo4j', 'graph', 'cypher', 'database', 'auradb'],
    excerpt:
      'A hands-on walkthrough to getting started with Neo4j AuraDB: provisioning a free instance, importing graph datasets with AI, querying with Cypher, visualizing with Bloom, and building Dashboards.',
    image: imageUrl('neo4j-workshop-cover.webp'),
    date: 'Sep 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/neo4j-intro-workshop',
    author: {
      name: 'Tech Notes',
      role: 'Graph Database & Data Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Graph Databases & Data Architecture',
      summary:
        'A hands-on walkthrough to getting started with Neo4j AuraDB: provisioning a free instance, importing graph datasets with AI, querying with Cypher, visualizing with Bloom, and building Dashboards.',
    },
  },
  {
    title: 'Write your first SKILL.md',
    slug: 'writing-your-first-skill-md-file',
    category: 'AI',
    tags: [
      'ai',
      'agents',
      'skills',
      'agents-folder',
      'progressive-disclosure',
      'tutorial',
    ],
    excerpt:
      'A hands-on walkthrough: build a working /greet skill from an empty folder, then split the detail into references/ and control who is allowed to fire it.',
    image: imageUrl('skill.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/writing-your-first-skill-md-file',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Skills Tutorial',
      summary:
        'A skill is a set of instructions - packaged as a simple folder - that teaches an Agent how to handle specific tasks or workflows.',
    },
  },
  {
    title: 'Formula for Success: Quality = f(K,p,t)',
    slug: 'formula-for-success-patrick-winston',
    category: 'Career',
    tags: ['career', 'success', 'knowledge', 'practice', 'talent'],
    excerpt:
      'Your success in life will be determined largely by your ability to speak, your abaility to write, and the quality of your ideas, in that order.',
    image: imageUrl('kpt.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/formula-for-success-patrick-winston',
    author: {
      name: 'Patrick Winston',
      role: 'Professor & Author',
      initials: 'PW',
    },
    hero: {
      eyebrow: 'Career & Growth',
      summary:
        'Your success in life will be determined largely by your ability to speak, your abaility to write, and the quality of your ideas, in that order.',
    },
  },
  {
    title:
      'The Engine Behind Autonomous AI: Agents, Harnesses, and Autoresearch',
    slug: 'engine-behind-autonomous-ai-agents-harnesses-autoresearch',
    category: 'AI',
    tags: ['ai', 'agents', 'harness', 'autoresearch', 'autonomous'],
    excerpt:
      "You’ve probably heard a lot about AI lately. But there's a big shift happening right now. We are moving from AI that just chats to AI that actually does things.",
    image: imageUrl('harness.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/engine-behind-autonomous-ai-agents-harnesses-autoresearch',
    author: {
      name: 'Tech Notes',
      role: 'Autonomous AI Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Autonomous AI',
      summary:
        "You’ve probably heard a lot about AI lately. But there's a big shift happening right now. We are moving from AI that just chats to AI that actually does things.",
    },
  },
  {
    title: 'Context Engineering',
    slug: 'context-engineering',
    category: 'AI',
    tags: ['ai', 'context-engineering', 'prompt-engineering', 'llm'],
    excerpt:
      'Most people have heard of prompt engineering. It usually comes down to one question: How do I phrase my instructions to get exactly what I want from an AI? But there is a bigger picture. It is called context engineering.',
    image: imageUrl('ce.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/context-engineering',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Engineering',
      summary: 'Beyond the Prompt: A Beginner’s Guide to Context Engineering.',
    },
  },
  {
    title: 'Skills over MCP: Shipping the Manual with the Tools',
    slug: 'skills-over-mcp',
    category: 'AI',
    tags: ['ai', 'agents', 'mcp', 'skills', 'progressive-disclosure'],
    excerpt:
      'An MCP server tells an agent what it can do; a skill tells it how. The official Skills extension lets a server serve both, one file at a time, only when needed.',
    image: imageUrl('skills-over-mcp-cover.jpg'),
    imageFit: 'contain',
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/skills-over-mcp',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Model Context Protocol',
      summary:
        'How the Skills extension (SEP-2640) serves SKILL.md files as MCP resources, why it reuses an existing primitive, and why a skill is riskier than a tool.',
    },
  },
  {
    title: 'Semantic Model vs Ontology vs Knowledge Graph',
    slug: 'semantic-model-vs-ontology-vs-knowledge-graph',
    category: 'Data',
    tags: ['semantic-layer', 'ontology', 'knowledge-graph', 'ai', 'data'],
    excerpt:
      'Semantic models, ontologies and knowledge graphs all add business context to raw data, but they are complementary tools built for different jobs.',
    image: imageUrl('semantic-model-ontology-knowledge-graph-cover-whiteboard.png'),
    imageFit: 'contain',
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/semantic-model-vs-ontology-vs-knowledge-graph',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Data & AI',
      summary:
        'What each of the three does, a concrete example of each, and how they work together to give an enterprise AI agent reliable context.',
    },
  },
  {
    title: 'Your CLAUDE.md file',
    slug: 'your-claude-md-file',
    category: 'AI',
    tags: ['ai', 'claude-code', 'claude-md', 'memory', 'context-engineering'],
    excerpt:
      'One of the most useful features in Claude Code is the CLAUDE.md file. It gives Claude Code persistent memory about your project.',
    image: imageUrl('claude-md-cover.webp'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/your-claude-md-file',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Claude Code',
      summary:
        'An onboarding script for your codebase: how CLAUDE.md gives Claude Code persistent memory about your project.',
    },
  },
  {
    title: 'From Customer Report to Engineering Action in Days: A Two-Agent Pipeline',
    slug: 'support-to-engineering-agent-pipeline',
    category: 'AI',
    tags: ['ai', 'agents', 'foundry-iq', 'fabric-iq', 'github', 'support'],
    excerpt:
      'A support agent checks the help docs in Foundry IQ and the seller\'s setup in Fabric IQ, then hands what it can\'t solve to a coding agent that prepares it overnight.',
    image: imageUrl('support-agent-pipeline-cover.webp'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/support-to-engineering-agent-pipeline',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Pipelines',
      summary:
        'Two agents on either side of the support inbox: one decides what engineering should see, the other makes it ready to act on by morning.',
    },
  },
  {
    title: 'The Skills You Still Need When Agents Write the Code',
    slug: 'skills-you-still-need-ai-agents',
    category: 'AI',
    tags: ['ai', 'agents', 'software-engineering', 'sdlc'],
    excerpt:
      'Building software is a loop of ten steps. Follow one search bar through all of them to see which need human skills, which you can delegate to AI and which are shared.',
    image: imageUrl('skills-you-still-need.webp'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/skills-you-still-need-ai-agents',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'AI & Software Engineering',
      summary:
        'Five steps need human skills, two can be delegated to AI agents and three are shared. Here is what happens at each one.',
    },
  },
  {
    title: 'What Is the Marginal Productivity of Labour?',
    slug: 'marginal-productivity-of-labour',
    category: 'Statistics',
    tags: ['economics', 'productivity', 'diminishing-returns', 'hiring', 'labour'],
    excerpt:
      'The additional output produced when one more worker is employed, while keeping other factors of production constant.',
    image: imageUrl('marginal-productivity-cover.webp'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/marginal-productivity-of-labour',
    author: {
      name: 'Senthil Palanivelu',
      role: 'Economics Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Economics',
      summary:
        'This concept is particularly important in understanding how businesses decide how many employees to hire and how much they can afford to pay them.',
    },
  },
  {
    title: 'What Factory Electrification Teaches Us About Agentic AI',
    slug: 'factory-electrification-agentic-ai',
    category: 'AI',
    tags: ['ai', 'agents', 'agentic-ai', 'productivity', 'economics', 'history'],
    excerpt:
      'Early factories bolted electric motors onto old steam-era shafts and saw little gain; the payoff came decades later, when they redesigned the floor. Companies adding AI agents to unchanged workflows face the same choice, only with far cheaper experiments.',
    image: imageUrl('factory-electrification-cover.webp'),
    imageFit: 'contain',
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/factory-electrification-agentic-ai',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Technology & Organisations',
      summary:
        'The technology mattered, but the payoff had to wait on the reorganisation. Agentic AI is at the same turning point, with one important difference.',
    },
  },
  {
    title: 'Give Your AI Agent a Memory: A Beginner\'s Step-by-Step Tutorial',
    slug: 'agent-memory-tutorial',
    category: 'AI',
    tags: ['ai', 'agents', 'agent-memory', 'context-graph', 'neo4j', 'tutorial'],
    excerpt:
      'A support agent asks for your email twice because it keeps nothing between messages. Starting from zero, run one agent through five stages, from stateless to short-term, long-term and reasoning memory in Neo4j, and finally to a reusable skill.',
    image: imageUrl('mem.jpg'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agent-memory-tutorial',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Memory & Context Graphs',
      summary:
        'No graph or agent background needed. Set up a free database, run a working support agent and watch it gain memory one module at a time, checking the results and reading the code at each stage.',
    },
  },
  {
    title: 'Neo4j Agentic GraphRAG + Memory',
    slug: 'nams-agentic-graphrag',
    category: 'AI',
    tags: ['ai', 'neo4j', 'graphrag', 'agents', 'agent-memory', 'knowledge-graph'],
    excerpt:
      'An assistant that answers from a knowledge graph, picks the right way to query it, and remembers yesterday. Follow two questions about ACME contracts through every box and arrow of the NAMS + Agentic GraphRAG architecture.',
    image: imageUrl('nams-agentic-graphrag.svg'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/nams-agentic-graphrag',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Neo4j · GraphRAG',
      summary:
        'What each component does, why it is there, and how the planner, NAMS memory, the four retrieval tools and the knowledge graph pass one question from start to finish. No Neo4j background needed.',
    },
  },
  {
    title: 'Benchmarking RAG Systems: A Hands-On Introduction',
    slug: 'benchmarking-rag-systems',
    category: 'AI',
    tags: ['ai', 'rag', 'graphrag', 'evals', 'neo4j', 'python', 'benchmarking'],
    excerpt:
      'A wrong answer and a right one sound exactly alike. Learn how to score a RAG system on correctness, faithfulness and refusal, then benchmark vector RAG against GraphRAG on Neo4j in Python.',
    image: imageUrl('rag-benchmark-pipeline.webp'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/benchmarking-rag-systems',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'RAG Evaluation',
      summary:
        'What to ask, how to score it, and how to tell a retrieval problem from a generation problem, with a step-by-step Python and Neo4j workshop comparing vector RAG and GraphRAG.',
    },
  },
  {
    title: 'Hooks in Claude',
    slug: 'hooks-in-claude',
    category: 'AI',
    tags: ['ai', 'claude-code', 'hooks', 'automation', 'settings'],
    excerpt:
      "Hooks let you run commands at specific points in Claude Code's lifecycle. Unlike prompts, hooks are deterministic - they always run.",
    image: imageUrl('hooks.png'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/hooks-in-claude',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Claude Code',
      summary:
        'Deterministic control over Claude Code: auto-format with PostToolUse, block dangerous operations with PreToolUse, and share hooks with your team.',
    },
  },
  {
    title: 'Encore: An Advanced Claude Code Workshop',
    slug: 'claude-code-workshop',
    category: 'AI',
    tags: ['ai', 'claude-code', 'workshop', 'subagents', 'hooks', 'skills', 'automation'],
    excerpt:
      'A half-day, hands-on Claude Code workshop that chases one double-charge bug through ten features, from subagents to work that starts without you.',
    image: imageUrl('claude-code-workshop-cover.png'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/claude-code-workshop',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Claude Code Workshop',
      summary:
        'A half-day, hands-on Claude Code workshop that chases one double-charge bug through ten features, from subagents to work that starts without you.',
    },
  },
  {
    title: 'Traces: The New Type of Data for AI Agents',
    slug: 'traces',
    category: 'AI',
    tags: ['ai', 'agents', 'observability', 'traces', 'evals'],
    excerpt:
      'Agents fail quietly, with confident answers that are wrong. Traces record every step so you can see why, and they need to be ingested, stored and queried differently.',
    image: imageUrl('traces-hierarchy.jpg'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/traces',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agent Observability',
      summary:
        'What a trace is, how runs roll up into traces, threads and trajectories, and the simple loop teams use to turn traces into fixes.',
    },
  },
  {
    title: 'Auto Ontology',
    slug: 'auto-ontology',
    category: 'Data',
    tags: ['ontology', 'nvidia', 'text-to-sql', 'ai-agents', 'semantic-layer'],
    excerpt:
      'A beginner-friendly introduction to NVIDIA Auto Ontology: how it drafts a map of what your database means, how people certify it, and why that helps an AI agent write the right SQL.',
    image: imageUrl('auto-ontology-cover.png'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/auto-ontology',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Data & AI',
      summary:
        'Why AI agents get database questions wrong, and how NVIDIA Auto Ontology drafts a shared map of business meaning that people check and agents use.',
    },
  },
  {
    title: 'Terminologies',
    slug: 'terminologies',
    category: 'AI',
    tags: ['ai', 'glossary', 'terminology', 'semantic-indexing', 'vectorization'],
    excerpt:
      'Semantic indexing is a method of organizing and retrieving data by understanding its contextual and conceptual meaning rather than relying solely on exact keyword matches.',
    image: imageUrl('terminologies-card.png'),
    imageFit: 'contain',
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/terminologies',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Glossary',
      summary:
        'Semantic indexing is a method of organizing and retrieving data by understanding its contextual and conceptual meaning rather than relying solely on exact keyword matches.',
    },
  },
  {
    title:
      'What does PR (Pull Request) mean in the context of GitHub and software development?',
    slug: 'pull-request',
    category: 'Code',
    tags: ['github', 'git', 'pull-request', 'code-review', 'collaboration'],
    excerpt:
      'A Pull Request is a request to review and merge changes you have made in one branch of a repository into another branch.',
    image: imageUrl('pullrequest.jpg'),
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/pull-request',
    author: {
      name: 'Tech Notes',
      role: 'DevOps & Software Delivery Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Git & GitHub Basics',
      summary:
        'What a Pull Request is, how it works step by step, and why developers use PRs for code review, collaboration, quality control and documentation.',
    },
  },
  {
    title: 'Claude Plugins',
    slug: 'claude-plugins',
    category: 'AI',
    tags: ['ai', 'claude-code', 'plugins', 'marketplace', 'teams'],
    excerpt:
      'A plugin packages your skills, subagents, hooks and MCP configs into one installable unit, so the Claude Code setup you trust reaches your whole team.',
    image: imageUrl('plugins.png'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/claude-plugins',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Claude Code',
      summary:
        'Install plugins and add a team marketplace, read what a plugin runs before you turn it on, and package your own .claude directory with a manifest.',
    },
  },
  {
    title: 'How Reinforcement Learning Taught Models to Reason',
    slug: 'rlhf',
    category: 'AI',
    tags: ['ai', 'llm', 'rlhf', 'reasoning', 'reinforcement-learning'],
    excerpt:
      'The best RL systems involve rewards that derive not from subjective human choices but from an objective ground truth.',
    image: imageUrl('rlhf-card.webp'),
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/rlhf',
    author: {
      name: 'Tech Notes',
      role: 'AI & Machine Learning Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Reasoning',
      summary:
        'Rather than mimicking human reasoning, which might be flawed, the model figured out for itself what good reasoning steps looked like.',
    },
  },
  {
    title: 'What Is a Q-Table in Reinforcement Learning?',
    slug: 'q-table-reinforcement-learning',
    category: 'AI',
    tags: ['ai', 'reinforcement-learning', 'q-learning', 'dqn', 'machine-learning'],
    excerpt:
      'A Q-table is a lookup table that holds an agent’s estimate of how good each action is in each situation: the core data structure of Q-learning.',
    image: imageUrl('q-table-cover.svg'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/q-table-reinforcement-learning',
    author: {
      name: 'Tech Notes',
      role: 'AI & Machine Learning Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Reinforcement Learning',
      summary:
        'What a Q-table holds, how the Bellman update fills it in, why the agent explores, and where the table breaks down.',
    },
  },
  {
    title: 'Install MCP Servers in VS Code',
    slug: 'install-mcp-servers-in-vs-code',
    category: 'AI',
    tags: ['ai', 'mcp', 'vs-code', 'tools', 'tutorial'],
    excerpt:
      'A five-minute walkthrough for adding the GitHub, Context7, Playwright and Microsoft Learn MCP servers from VS Code’s built-in gallery, plus the fix when the gallery is empty.',
    image: imageUrl('vscode-mcp-4.png'),
    imageFit: 'contain',
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/install-mcp-servers-in-vs-code',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Model Context Protocol',
      summary:
        'Give the AI in your editor tools it can call: current docs, GitHub, a real browser and Microsoft Learn, installed in a few clicks without a config file.',
    },
  },
  {
    title: 'Is Your Website Built for AI Agents?',
    slug: 'is-your-website-built-for-ai-agents',
    category: 'AI',
    tags: ['ai', 'agents', 'accessibility', 'html', 'webdev', 'aria'],
    excerpt:
      'Websites are typically built for human users, but AI agents increasingly interact with the same interfaces. Semantic HTML and accessibility attributes provide the context agents need to understand and act reliably.',
    image: imageUrl('arira1.webp'),
    date: 'Sep 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/is-your-website-built-for-ai-agents',
    author: {
      name: 'Tech Notes',
      role: 'AI & Web Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Agents & Web Standards',
      summary:
        'Websites are typically built for human users, but AI agents increasingly interact with the same interfaces. Semantic HTML and accessibility attributes provide the context agents need to understand and act reliably.',
    },
  },
  {
    title: 'What is API Endpoint',
    slug: 'what-is-api-endpoint',
    category: 'Web Dev',
    tags: ['api', 'webdev', 'backend', 'http', 'endpoints'],
    excerpt:
      'An API endpoint is a specific digital location - usually a URL—where two software programs connect to share information or trigger an action. If an API is the entire menu of services a system offers, the endpoint is the specific address you use to order one of those services.',
    image: imageUrl('api-card.webp'),
    date: 'Sep 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/what-is-api-endpoint',
    author: {
      name: 'Tech Notes',
      role: 'Web & API Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Web & API Fundamentals',
      summary:
        'An API endpoint is a specific digital location - usually a URL where two software programs connect to share information or trigger an action.',
    },
  },
  {
    title: 'Writing Loops',
    slug: 'writing-loops',
    category: 'AI',
    tags: ['ai', 'agents', 'loops', 'autonomous', 'workflows'],
    excerpt:
      'Instead of prompting an agent to build a feature or fix a specific problem and then supervising each step of the work, they hand the Al an ambitious goal.',
    image: imageUrl('loop1.webp'),
    date: 'Sep 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/writing-loops',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Autonomous AI Workflows',
      summary:
        'Instead of prompting an agent to build a feature or fix a specific problem and then supervising each step of the work, they hand the Al an ambitious goal.',
    },
  },
  {
    title: 'How Companies Are Building Their Own AI',
    slug: 'how-companies-are-building-their-own-ai',
    category: 'AI',
    tags: [
      'ai',
      'architecture',
      'evals',
      'post-training',
      'harness',
      'open-stack',
    ],
    excerpt:
      'There is a big shift happening in tech. Instead of just renting generic AI models from big companies, businesses are starting to build their own. This is about taking control. It is about owning the intelligence that powers your products.',
    image: imageUrl('intellect.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/how-companies-are-building-their-own-ai',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Engineering & Strategy',
      summary:
        'There is a big shift happening in tech. Instead of just renting generic AI models from big companies, businesses are starting to build their own. This is about taking control. It is about owning the intelligence that powers your products.',
    },
  },
  {
    title: 'Agent Evaluations: The Foundations',
    slug: 'agent-evaluations-foundations',
    category: 'AI',
    tags: [
      'ai',
      'agents',
      'evals',
      'llm-as-judge',
      'testing',
      'reliability',
      'metrics',
    ],
    excerpt:
      "You can't tell whether an agent works by running it once. The vocabulary, the three things worth measuring, how to grade open-ended output, and the mistakes that cost the most time.",
    image: imageUrl('agent-evaluations.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agent-evaluations-foundations',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Engineering',
      summary:
        'An eval is not a test that proves your agent works — it is the instrument that makes changes in its behaviour visible. Here is what one is made of.',
    },
  },
  {
    title: 'Five Agentic Coding Frameworks, Explained for Beginners',
    slug: 'agentic-coding-frameworks-for-beginners',
    archived: true,
    category: 'AI',
    tags: ['ai', 'claude-code', 'agents', 'frameworks', 'spec-driven-development', 'tutorial'],
    excerpt:
      'Superpowers, gstack, Spec Kit, BMAD-METHOD and GSD give your coding agent a process: plan first, test first, check before release. One concert-ticket app, five steps.',
    image: imageUrl('agentic-frameworks-cover.svg'),
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agentic-coding-frameworks-for-beginners',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agentic Coding',
      summary:
        'What each framework adds to Claude Code, how to install it, its key commands, and the step it handles in Encore, a small concert-ticket app used for every step, from fixing its first double-charge bug to letting venues sell their own tickets, including debugging and testing.',
    },
  },
  {
    title: 'Structured Formats for Writing Effective AI Agent Skills',
    slug: 'structured-formats-for-effective-ai-agent-skills',
    category: 'AI',
    tags: [
      'ai',
      'agents',
      'skills',
      'prompt-engineering',
      'xml-tags',
      'json-schema',
      'reason-act',
    ],
    excerpt:
      'Explore 5 production-proven structured formats—from YAML frontmatter and XML schemas to ReAct loops and function signatures—for building reliable AI agent skills.',
    image: imageUrl('ai-skills-framework.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/structured-formats-for-effective-ai-agent-skills',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Agent Architecture',
      summary:
        'Explore 5 production-proven structured formats—from YAML frontmatter and XML schemas to ReAct loops and function signatures—for building reliable AI agent skills.',
    },
  },
  {
    title: 'Agents for Complex Workflows',
    slug: 'agents-for-complex-workflows',
    category: 'AI',
    tags: [
      'ai',
      'agents',
      'workflows',
      'context-engineering',
      'ast',
      'subagents',
    ],
    excerpt:
      "If you've built anything with AI agents, you've probably hit two walls pretty quickly: visual understanding and codebase navigation.",
    image: imageUrl('complex.webp'),
    date: 'Aug 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agents-for-complex-workflows',
    author: {
      name: 'Tech Notes',
      role: 'AI Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Architecture',
      summary:
        "If you've built anything with AI agents, you've probably hit two walls pretty quickly: visual understanding and codebase navigation.",
    },
  },
  {
    title: 'From Formulating Thoughts to Expressing Them Clearly',
    slug: 'formulating-thoughts-to-expressing-them-clearly',
    category: 'Career',
    tags: ['communication', 'speaking', 'writing', 'clarity', 'soft-skills'],
    excerpt:
      'The goal is not to make your language complicated or overly formal. It is to help you express what you already understand in a clear, coherent and natural way.',
    image: imageUrl('clear-expression.jpg'),
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/formulating-thoughts-to-expressing-them-clearly',
    author: {
      name: 'Tech Notes',
      role: 'Communication & Career Skills Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Communication Skills',
      summary:
        'Two practical techniques for turning clear thoughts into clear sentences: organize ideas as point, reason and example, and start with the main idea before refining the wording.',
    },
  },
  {
    title: 'The Pilot Principle: Demonstrate Measurable Impact Before You Scale',
    slug: 'the-pilot-principle',
    category: 'Brainstorm',
    tags: ['claude-code', 'delivery', 'pilot', 'roi', 'metrics', 'leadership'],
    excerpt:
      'Name the use case in one sentence. State what Claude Code will do in the context of a specific codebase or workflow.',
    image: imageUrl('pilot-principle-scale.png'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/the-pilot-principle',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Architecture Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'The Pilot Principle',
      summary:
        'Name the use case in one sentence. State what Claude Code will do in the context of a specific codebase or workflow.',
    },
  },
  {
    title: 'Mongo DB Atlas for React Apps',
    slug: 'mongodb-atlas-for-react-apps',
    category: 'Data',
    tags: ['mongodb', 'react', 'atlas', 'json', 'vector-search', 'ai'],
    excerpt:
      'Rethinking app state and database infrastructure: How a single data platform replaces ORMs, external search, and separate vector DBs.',
    image: imageUrl('mongodb-atlas-react.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/mongodb-atlas-for-react-apps',
    author: {
      name: 'Tech Notes',
      role: 'Database & Data Infrastructure Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Data Infrastructure',
      summary:
        'Why moving to a native JSON data platform with built-in search and vector storage eliminates ORMs and sync pipelines for React apps.',
    },
  },
  {
    title: 'From Application-Centric to Data-Centric: Building Shared Meaning',
    slug: 'building-shared-meaning',
    category: 'Data',
    tags: ['ontology', 'knowledge-graph', 'semantics', 'neo4j', 'domain-modeling', 'data-modeling'],
    excerpt:
      'When data only serves an application, structure can be enough. When data must serve an enterprise, meaning becomes essential.',
    image: imageUrl('building-shared-meaning-cover.webp'),
    imageFit: 'contain',
    date: 'Dec 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/building-shared-meaning',
    author: {
      name: 'Jesús Barrasa (Neo4j)',
      role: 'Neo4j',
      initials: 'JB',
    },
    hero: {
      eyebrow: 'Knowledge Graphs & Semantics',
      summary:
        'When data only serves an application, structure can be enough. When data must serve an enterprise, meaning becomes essential.',
    },
  },
  {
    title: "How to Build React UI Packages That Don't Break",
    slug: 'how-to-build-react-ui-packages-that-dont-break',
    category: 'Code',
    tags: ['react', 'ui', 'css', 'tailwind', 'frontend'],
    excerpt:
      'Building a React UI package is tricky. Learn how to prevent CSS leakage using prefixes and scoped root containers.',
    image: imageUrl('react-ui-packages.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/how-to-build-react-ui-packages-that-dont-break',
    author: {
      name: 'Tech Notes',
      role: 'Frontend & UI Systems Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Frontend Architecture',
      summary:
        'Prevent CSS leakage and host app conflicts in reusable React UI components with Tailwind prefixes and scoped resets.',
    },
  },
  {
    title:
      'The 1-Hour Next.js Build: How OpenTelemetry Shined a Light on CI/CD Bottlenecks',
    slug: '1-hour-nextjs-build-opentelemetry-cicd',
    category: 'Web Dev',
    tags: ['nextjs', 'opentelemetry', 'cicd', 'performance', 'webpack'],
    excerpt:
      'If your team is suffering from sluggish Next.js builds, here is the step-by-step breakdown of how to stop guessing and start measuring.',
    image: imageUrl('trace.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/1-hour-nextjs-build-opentelemetry-cicd',
    author: {
      name: 'Tech Notes',
      role: 'CI/CD & Observability Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'CI/CD Observability',
      summary:
        'How OpenTelemetry, Thoth, and Oodle.ai uncovered Webpack as the 80% bottleneck in a 1-hour Next.js CI/CD build.',
    },
  },
  {
    title: 'Making Sense of React Server Components and the Aggregation Layer',
    slug: 'react-server-components-aggregation-layer',
    category: 'Web Dev',
    tags: ['react', 'rsc', 'nextjs', 'architecture', 'bff'],
    excerpt:
      'React Server Components solve SPA and SSR challenges by shifting component rendering and data aggregation back to the server.',
    image: imageUrl('rsc-aggregation.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/react-server-components-aggregation-layer',
    author: {
      name: 'Tech Notes',
      role: 'Web Architecture Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Web Architecture',
      summary:
        'Understanding how React Server Components move heavy lifting and data aggregation from the browser back to the server.',
    },
  },
  {
    title: '4 Prompts That Can Tell You What Chatbots Really Know About You',
    slug: 'chatbots-know-about-you',
    category: 'AI',
    tags: ['ai', 'chatbots', 'prompts', 'privacy'],
    excerpt:
      'Four prompts you can ask AI chatbots to discover what they have inferred about your background, personality, and blind spots.',
    image: imageUrl('prompts.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/chatbots-know-about-you',
    author: {
      name: 'AI Insights',
      role: 'Prompt Explainer',
      initials: 'AI',
    },
    hero: {
      eyebrow: 'AI Prompts',
      summary:
        'Four prompts to discover what AI chatbots have inferred about your background, future decisions, blind spots, and sensitive information.',
    },
  },
  {
    title: 'CI/CD',
    slug: 'ci-cd',
    category: 'Code',
    tags: ['cicd', 'devops', 'github-actions', 'automation', 'pipelines'],
    excerpt:
      'CI/CD stands for Continuous Integration and Continuous Delivery. It is a way of working where every code change is automatically built, tested and prepared for release, so teams can ship small updates quickly and safely.',
    image: imageUrl('cicd-card.svg'),
    date: 'Oct 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/ci-cd',
    author: {
      name: 'Tech Notes',
      role: 'DevOps & Software Delivery Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'DevOps Fundamentals',
      summary:
        'A beginner-friendly introduction to Continuous Integration and Continuous Delivery: what they mean, how a pipeline works, and why teams rely on them.',
    },
  },
  {
    title: 'Python ORM, SQLAlchemy',
    slug: 'python-orm-sqlalchemy',
    category: 'Code',
    tags: ['python', 'orm', 'sqlalchemy', 'database'],
    excerpt:
      'To understand SQLAlchemy, it helps to first understand the problem it solves.',
    image: imageUrl('sqlalchemy-cover.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/python-orm-sqlalchemy',
    author: {
      name: 'Tech Notes',
      role: 'Python & Systems Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'Python Programming',
      summary:
        'To understand SQLAlchemy, it helps to first understand the problem it solves.',
    },
  },
  {
    title: 'AI Agents are nothing but micro services with Intelligence',
    slug: 'ai-agents-microservices-intelligence',
    category: 'AI',
    tags: ['ai', 'agents', 'microservices'],
    excerpt:
      'Thinking of AI agents as "smart microservices" gets you most of the way there, and it\'s a great mental model to use.',
    image: imageUrl('ai-microservices.webp'),
    date: 'Jul 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/ai-agents-microservices-intelligence',
    author: {
      name: 'Tech Notes',
      role: 'AI & Systems Explainer',
      initials: 'TN',
    },
    hero: {
      eyebrow: 'AI Architecture',
      summary:
        'Thinking of AI agents as "smart microservices" gets you most of the way there, and it\'s a great mental model to use.',
    },
  },
  {
    title: 'AI Changed the rules at Duolingo',
    slug: 'duolingo-ai-culture',
    category: 'AI',
    tags: ['ai', 'culture', 'product'],
    excerpt:
      'How Duolingo uses "vibe coding," prototypes, and technical literacy to drive quality outcomes for learners.',
    image: imageUrl('duolingo.avif'),
    date: 'Apr 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/duolingo-ai-culture',
    author: {
      name: 'Luis von Ahn',
      role: 'CEO of Duolingo',
      initials: 'LA',
    },
    hero: {
      eyebrow: 'AI Culture',
      summary:
        'Operating principles for a high-performance AI culture that focuses on outcomes over inputs.',
    },
  },
  {
    title: 'Are Ontologies Having Their Main Character Moment?',
    slug: 'ontologies-main-character-moment',
    category: 'Data',
    tags: ['ontology', 'knowledge-graph', 'semantics', 'agentic-ai', 'enterprise-ai'],
    excerpt:
      'AI didn\'t invent the need for ontologies. It just made the consequences of not having shared business meaning a whole lot more obvious.',
    image: imageUrl('semantic-model-ontology-knowledge-graph-cover.png'),
    date: 'Nov 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/ontologies-main-character-moment',
    author: {
      name: 'Sabrina Rashiq (Stardog)',
      role: 'Stardog',
      initials: 'SR',
    },
    hero: {
      eyebrow: 'Ontologies & Knowledge Graphs',
      summary:
        'Ontologies didn\'t suddenly become useful. AI just made their absence a LOT harder to ignore.',
    },
  },
  {
    title: 'Career Move Advice: Market, Company, Job',
    slug: 'career-move-advice-andy-kofoid',
    category: 'Career',
    tags: ['career', 'strategy', 'advice'],
    excerpt:
      'Andy Kofoid, President of Databricks, shares why you should look at the market and company before focusing on your title or scope.',
    image: imageUrl('andy.webp'),
    date: 'Apr 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/career-move-advice-andy-kofoid',
    author: {
      name: 'Andy Kofoid',
      role: 'President of Databricks',
      initials: 'AK',
    },
    hero: {
      eyebrow: 'Career Strategy',
      summary:
        'Why the market and company trajectory matters more than your title or scope.',
    },
  },
  {
    title: '10 steps to master AI agents and Claude Code',
    slug: 'ai-agents-mastery',
    category: 'AI',
    tags: ['ai', 'agents', 'strategy'],
    excerpt:
      'A practical synthesis of Jack Clark’s advice on specification writing, agent workflows, and building better judgment around AI tools.',
    image: imageUrl('jack.webp'),
    date: 'Mar 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/ai-agents-mastery',
    author: {
      name: 'Jack Clark',
      role: 'Co-Founder of Anthropic',
      initials: 'JC',
    },
    hero: {
      eyebrow: 'AI Strategy',
      summary:
        'Ten operating principles for getting real leverage from agentic tools without surrendering judgment.',
    },
  },
  {
    title: 'How to have a successful interview',
    slug: 'successful-interview',
    category: 'Career',
    tags: ['career', 'interview', 'advice'],
    excerpt:
      'Interview advice from Stephen A. Schwarzman on preparation, authenticity, candor, and curiosity.',
    image: imageUrl('blackstone.webp'),
    date: 'Mar 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/successful-interview',
    author: {
      name: 'Stephen A. Schwarzman',
      role: 'CEO and Co-Founder of Blackstone',
      initials: 'SS',
    },
    hero: {
      eyebrow: 'Career Development',
      summary:
        'A direct checklist for showing up in interviews with preparation, confidence, and honesty.',
    },
  },
  {
    title: "5 Articles to figure out what's next",
    slug: 'whats-next',
    category: 'Career',
    tags: ['career', 'planning', 'articles'],
    excerpt:
      'A curated reading list for career reflection, decision-making, and finding work that fits.',
    image: imageUrl('next.webp'),
    date: 'Feb 2026',
    priority: 'Medium',
    type: 'local',
    route: '/posts/whats-next',
    author: {
      name: 'Reading List',
      role: 'Career Direction Notes',
      initials: 'RL',
    },
    hero: {
      eyebrow: 'Career Compass',
      summary:
        'Five essays worth revisiting when you need clarity on direction, ambition, or fit.',
    },
  },
  {
    title: 'Agency is the most important skill in the AI era',
    slug: 'agency-ai-era',
    category: 'AI',
    tags: ['ai', 'agency', 'leadership'],
    excerpt:
      'Why initiative, resourcefulness, and ownership compound faster than technical skill alone in the AI era.',
    image: imageUrl('agency.webp'),
    date: 'Feb 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/agency-ai-era',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'AI Era Skills',
      summary:
        'In this context, agency means the ability to take initiative and get things done without needing a manual.',
    },
  },
  {
    title: 'Building Your First AI Agent Team',
    slug: 'first-ai-agent-team',
    category: 'AI',
    tags: ['ai', 'agents', 'productivity'],
    excerpt:
      'A beginner-friendly guide to moving from single prompts to coordinated teams of AI helpers.',
    image: imageUrl('agent.webp'),
    date: 'Feb 2026',
    priority: 'High',
    type: 'local',
    route: '/posts/first-ai-agent-team',
    author: {
      name: 'Senthil Palanivelu',
      role: 'AI Explainer',
      initials: 'SP',
    },
    hero: {
      eyebrow: 'Agents & Skills Workflow',
      summary:
        'Instead of one overwhelmed assistant, you\'ll build a structured team of specialized agents.',
    },
  },
  {
    title: 'Practice Questions SQL and Python',
    slug: 'practice-questions-sql-python',
    category: 'Code',
    tags: ['sql', 'python', 'practice'],
    excerpt:
      'A practice set for sharpening data manipulation and programming fundamentals.',
    image: imageUrl('questions.webp'),
    date: 'Feb 2026',
    priority: 'Medium',
    type: 'external',
    url: 'https://woolly-revolve-fec.notion.site/Coding-Practice-308bdfa1611d8070b2ecc6644ee23dbc?source=copy_link',
    author: {
      name: 'Notion Essay',
      role: 'External Read',
      initials: 'NT',
    },
  },
  {
    title: 'Confidence Intervals: Correct and Incorrect Interpretations',
    slug: 'confidence-intervals',
    category: 'Statistics',
    tags: ['statistics', 'data', 'analysis'],
    excerpt:
      'A breakdown of what confidence intervals do and do not say in statistical analysis.',
    image: imageUrl('interval.webp'),
    date: 'Feb 2026',
    priority: 'Medium',
    type: 'external',
    url: 'https://woolly-revolve-fec.notion.site/Confidence-intervals-Correct-and-incorrect-interpretations-304bdfa1611d80779a19f78c67263804?source=copy_link',
    author: {
      name: 'Notion Essay',
      role: 'External Read',
      initials: 'NT',
    },
  },
  {
    title: 'Data Analysis with Claude Sonnet 4.5',
    slug: 'data-analysis-claude-sonnet',
    category: 'Data',
    tags: ['data', 'ai', 'analysis'],
    excerpt:
      'Notes on using Claude Sonnet for regional performance analysis, trends, and profit insights.',
    image: imageUrl('sql.webp'),
    date: 'Feb 2026',
    priority: 'High',
    type: 'external',
    url: 'https://woolly-revolve-fec.notion.site/Data-Analysis-with-Claude-Sonnet-4-5-2f9bdfa1611d80e6953be762481a6f30?source=copy_link',
    author: {
      name: 'Notion Essay',
      role: 'External Read',
      initials: 'NT',
    },
  },
  {
    title: 'What is Serum Cholesterol?',
    slug: 'serum-cholesterol',
    category: 'Health',
    tags: ['health', 'medicine', 'wellness'],
    excerpt:
      'A compact guide to serum cholesterol, reference ranges, and why lipid profiles matter.',
    image: imageUrl('serum.webp'),
    date: 'Feb 2026',
    priority: 'Low',
    type: 'local',
    route: '/posts/serum-cholesterol',
    author: {
      name: 'Health Notes',
      role: 'Explainer',
      initials: 'HN',
    },
    hero: {
      eyebrow: 'Health Explainer',
      summary:
        'A plain-language refresher on cholesterol markers, target ranges, and risk context.',
    },
  },
  {
    title: '3 Questions with Eric Mosley, CEO of Workhuman',
    slug: 'eric-mosley-interview',
    category: 'Leadership',
    tags: ['leadership', 'hr', 'culture'],
    excerpt:
      'A short interview on culture, recognition, and what AI gets wrong in HR.',
    image: imageUrl('eric.webp'),
    date: 'Feb 2026',
    priority: 'Medium',
    type: 'local',
    route: '/posts/eric-mosley-interview',
    author: {
      name: 'Eric Mosley',
      role: 'CEO of Workhuman',
      initials: 'EM',
    },
    hero: {
      eyebrow: 'Leadership Interview',
      summary:
        'Three sharp takes on culture as a performance system and AI as an amplifier of HR data quality.',
    },
  },
  {
    title: 'Top Platforms to Build Export Presence & Generate Global Leads',
    slug: 'export-platforms',
    category: 'Export',
    tags: ['export', 'business', 'global'],
    excerpt:
      'Ten platforms that help exporters increase visibility, credibility, and direct buyer access.',
    image: imageUrl('export.webp'),
    date: 'Feb 2026',
    priority: 'Medium',
    type: 'local',
    route: '/posts/export-platforms',
    author: {
      name: 'Export Notes',
      role: 'Growth Guide',
      initials: 'EX',
    },
    hero: {
      eyebrow: 'Global Growth',
      summary:
        'A ranked shortlist of platforms that matter when you want more international visibility and qualified leads.',
    },
  },
];

export const posts = allPosts.filter((post) => !post.archived);

export const localPosts = allPosts.filter((post) => post.type === 'local');
