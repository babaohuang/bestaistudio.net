import type { Service } from '@/types'

export const services: Service[] = [
  {
    slug: 'ai-image-generation',
    title: 'AI Image Generation',
    tagline: 'Create stunning visuals from text',
    description:
      'Transform your ideas into photorealistic images, illustrations, and digital art in seconds. Powered by the latest diffusion models, our AI image generation delivers professional-quality visuals for any creative project.',
    iconName: 'ImageGen',
    features: [
      {
        title: 'Text-to-Image',
        description:
          'Describe what you want and watch it come to life. Support for detailed prompts, styles, and artistic directions.',
      },
      {
        title: 'Image Enhancement',
        description:
          'Upscale, restore, and enhance existing images with AI-powered super-resolution and noise reduction.',
      },
      {
        title: 'Style Transfer',
        description:
          'Apply artistic styles to your photos. Transform images into oil paintings, watercolors, anime, and more.',
      },
      {
        title: 'Batch Processing',
        description:
          'Generate hundreds of variations at once. Perfect for A/B testing, marketing campaigns, and creative exploration.',
      },
    ],
    useCases: [
      'Marketing & advertising visuals',
      'Social media content creation',
      'Product mockups and prototypes',
      'Book and album cover design',
      'Game asset generation',
      'Architectural visualization',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Describe Your Vision',
        description:
          'Enter a text prompt describing the image you want. Add style preferences, aspect ratio, and quality settings.',
      },
      {
        step: 2,
        title: 'AI Creates Your Image',
        description:
          'Our AI models process your prompt and generate multiple high-quality image variations in seconds.',
      },
      {
        step: 3,
        title: 'Refine & Download',
        description:
          'Fine-tune results with inpainting, outpainting, or re-generation. Download in any format and resolution.',
      },
    ],
  },
  {
    slug: 'ai-video-creation',
    title: 'AI Video Creation',
    tagline: 'Transform ideas into professional videos',
    description:
      'Create compelling video content without a camera or editing suite. From short clips to full productions, our AI video tools handle scripting, generation, editing, and post-production.',
    iconName: 'VideoCreate',
    features: [
      {
        title: 'Text-to-Video',
        description:
          'Generate video clips from text descriptions. Create scenes, animations, and visual narratives with simple prompts.',
      },
      {
        title: 'Video Editing AI',
        description:
          'Automated cutting, transitions, color grading, and pacing. Turn raw footage into polished content.',
      },
      {
        title: 'Image-to-Video',
        description:
          'Animate still images into dynamic video sequences. Add motion, camera movements, and visual effects.',
      },
      {
        title: 'AI Avatars',
        description:
          'Create realistic digital presenters. Generate talking-head videos with custom avatars and natural lip sync.',
      },
    ],
    useCases: [
      'Social media reels and shorts',
      'Product demos and tutorials',
      'Marketing and promotional videos',
      'Educational content',
      'Music videos and visual art',
      'Corporate presentations',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Set Your Scene',
        description:
          'Write a script, upload reference images, or describe the video you want to create.',
      },
      {
        step: 2,
        title: 'Generate & Edit',
        description:
          'AI produces video clips that match your vision. Use our editor to arrange scenes and add effects.',
      },
      {
        step: 3,
        title: 'Export & Share',
        description:
          'Export in any resolution up to 4K. Optimized formats for every platform.',
      },
    ],
  },
  {
    slug: 'ai-music-production',
    title: 'AI Music Production',
    tagline: 'Compose original music with AI',
    description:
      'Create royalty-free music, sound effects, and audio tracks for any project. Our AI music engine understands genres, moods, and instrumentation to deliver professional compositions.',
    iconName: 'MusicProd',
    features: [
      {
        title: 'Text-to-Music',
        description:
          'Describe the mood, genre, and instruments. AI composes full tracks from your description.',
      },
      {
        title: 'Stem Separation',
        description:
          'Isolate vocals, drums, bass, and other instruments from any audio track with AI precision.',
      },
      {
        title: 'Audio Mastering',
        description:
          'Professional-quality mastering powered by AI. Optimize loudness, EQ, and dynamics automatically.',
      },
      {
        title: 'Sound Effects',
        description:
          'Generate custom sound effects for games, videos, and multimedia projects.',
      },
    ],
    useCases: [
      'Background music for videos',
      'Podcast intros and outros',
      'Game soundtracks',
      'Social media content',
      'Commercial jingles',
      'Lo-fi and ambient tracks',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Set the Mood',
        description:
          'Choose genre, tempo, mood, and duration. Or describe your ideal track in natural language.',
      },
      {
        step: 2,
        title: 'AI Composes',
        description:
          'Our music AI generates multiple track variations, complete with arrangement and mixing.',
      },
      {
        step: 3,
        title: 'Customize & Export',
        description:
          'Adjust individual elements, extend or shorten tracks, and export in WAV, MP3, or FLAC.',
      },
    ],
  },
  {
    slug: 'ai-browser-agent',
    title: 'AI Browser Agent',
    tagline: 'Let AI navigate the web for you',
    description:
      'An autonomous AI agent that can browse websites, fill forms, extract data, and complete tasks on the web. Automate research, data collection, and repetitive browser tasks.',
    iconName: 'BrowserAgent',
    features: [
      {
        title: 'Autonomous Navigation',
        description:
          'AI understands web pages and navigates between sites, clicking links and interacting with elements.',
      },
      {
        title: 'Data Extraction',
        description:
          'Scrape and structure data from any website. Extract tables, lists, prices, and custom data points.',
      },
      {
        title: 'Task Automation',
        description:
          'Automate form filling, account management, and repetitive browser workflows.',
      },
      {
        title: 'Research Assistant',
        description:
          'Conduct comprehensive web research. Summarize findings and compile reports automatically.',
      },
    ],
    useCases: [
      'Market research and competitor analysis',
      'Price monitoring and comparison',
      'Lead generation and data enrichment',
      'Content aggregation',
      'Automated testing',
      'Social media monitoring',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Define Your Task',
        description:
          'Tell the agent what you need in plain language. Set parameters, URLs, and output format.',
      },
      {
        step: 2,
        title: 'Agent Executes',
        description:
          'The AI browser agent navigates the web, interacts with pages, and collects information autonomously.',
      },
      {
        step: 3,
        title: 'Review Results',
        description:
          'Get structured data, screenshots, and summaries. Export to CSV, JSON, or your preferred format.',
      },
    ],
  },
  {
    slug: 'ai-writing-content',
    title: 'AI Writing & Content',
    tagline: 'Generate compelling content at scale',
    description:
      'Create high-quality written content for any purpose. From blog posts and marketing copy to technical documentation and creative writing, our AI writing tools deliver polished, on-brand content.',
    iconName: 'Writing',
    features: [
      {
        title: 'Long-form Content',
        description:
          'Generate articles, blog posts, whitepapers, and reports with coherent structure and depth.',
      },
      {
        title: 'Marketing Copy',
        description:
          'Write ad copy, landing pages, email campaigns, and social posts that convert.',
      },
      {
        title: 'SEO Optimization',
        description:
          'AI-powered keyword research, content optimization, and meta description generation.',
      },
      {
        title: 'Multilingual Support',
        description:
          'Create and translate content in 50+ languages with native-level quality.',
      },
    ],
    useCases: [
      'Blog and article writing',
      'Email marketing campaigns',
      'Product descriptions',
      'Social media content calendars',
      'Technical documentation',
      'Creative storytelling',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Brief Your AI',
        description:
          'Provide topic, tone, audience, and length. Upload brand guidelines for consistent voice.',
      },
      {
        step: 2,
        title: 'Content Generation',
        description:
          'AI writes structured, engaging content with proper formatting, headings, and flow.',
      },
      {
        step: 3,
        title: 'Edit & Publish',
        description:
          'Review AI suggestions, make edits, and export to your CMS or publishing platform.',
      },
    ],
  },
  {
    slug: 'ai-code-assistant',
    title: 'AI Code Assistant',
    tagline: 'Write better code, faster',
    description:
      'Accelerate your development workflow with AI-powered code generation, debugging, and optimization. Support for 50+ programming languages and all major frameworks.',
    iconName: 'CodeAssist',
    features: [
      {
        title: 'Code Generation',
        description:
          'Generate functions, components, and entire modules from natural language descriptions.',
      },
      {
        title: 'Bug Detection',
        description:
          'AI analyzes your code to find bugs, security vulnerabilities, and performance issues.',
      },
      {
        title: 'Code Review',
        description:
          'Automated code reviews with actionable suggestions for improvement and best practices.',
      },
      {
        title: 'Documentation',
        description:
          'Auto-generate docstrings, comments, and technical documentation from your codebase.',
      },
    ],
    useCases: [
      'Rapid prototyping',
      'Legacy code modernization',
      'API development',
      'Frontend component building',
      'Database query optimization',
      'Test case generation',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Describe or Paste Code',
        description:
          'Tell the AI what you need, or paste existing code for analysis and improvement.',
      },
      {
        step: 2,
        title: 'AI Processes',
        description:
          'The AI understands context, generates solutions, and explains its reasoning.',
      },
      {
        step: 3,
        title: 'Integrate',
        description:
          'Copy generated code, apply fixes, or integrate directly via IDE plugins and API.',
      },
    ],
  },
  {
    slug: 'ai-voice-speech',
    title: 'AI Voice & Speech',
    tagline: 'Natural voices, powered by AI',
    description:
      'Convert text to natural-sounding speech, transcribe audio with precision, and clone voices for personalized content. Enterprise-grade speech AI for any application.',
    iconName: 'VoiceSpeech',
    features: [
      {
        title: 'Text-to-Speech',
        description:
          'Generate natural, expressive speech in 100+ voices across 30+ languages.',
      },
      {
        title: 'Speech-to-Text',
        description:
          'Transcribe audio and video with industry-leading accuracy. Support for accents and dialects.',
      },
      {
        title: 'Voice Cloning',
        description:
          'Create a digital replica of any voice with just minutes of sample audio.',
      },
      {
        title: 'Real-time Translation',
        description:
          'Live speech translation across languages with natural voice output.',
      },
    ],
    useCases: [
      'Audiobook narration',
      'Podcast production',
      'Meeting transcription',
      'Customer service automation',
      'Accessibility solutions',
      'Video voiceovers',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Input Your Content',
        description:
          'Enter text for speech generation, upload audio for transcription, or record a voice sample for cloning.',
      },
      {
        step: 2,
        title: 'AI Processes',
        description:
          'Our speech models handle synthesis, recognition, or cloning with studio-quality results.',
      },
      {
        step: 3,
        title: 'Download & Use',
        description:
          'Get audio files, transcripts, or voice models ready for integration into your workflow.',
      },
    ],
  },
  {
    slug: 'ai-data-analytics',
    title: 'AI Data Analytics',
    tagline: 'Turn data into actionable insights',
    description:
      'Upload your data and let AI find patterns, generate visualizations, and deliver actionable insights. No data science degree required — just ask questions in plain English.',
    iconName: 'DataAnalytics',
    features: [
      {
        title: 'Natural Language Queries',
        description:
          'Ask questions about your data in plain English. AI generates SQL, charts, and answers.',
      },
      {
        title: 'Auto Visualization',
        description:
          'AI selects the best chart types and creates beautiful, interactive visualizations from your data.',
      },
      {
        title: 'Predictive Analytics',
        description:
          'Forecast trends, detect anomalies, and predict outcomes with machine learning models.',
      },
      {
        title: 'Report Generation',
        description:
          'Automated dashboards and reports with key metrics, insights, and recommendations.',
      },
    ],
    useCases: [
      'Business intelligence dashboards',
      'Sales forecasting',
      'Customer behavior analysis',
      'Financial reporting',
      'Operational efficiency',
      'Market trend analysis',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Upload Your Data',
        description:
          'Connect databases, upload spreadsheets, or integrate via API. Supports CSV, Excel, SQL, and more.',
      },
      {
        step: 2,
        title: 'Ask Questions',
        description:
          'Query your data in natural language. AI understands context and generates accurate analysis.',
      },
      {
        step: 3,
        title: 'Get Insights',
        description:
          'Receive visualizations, reports, and actionable recommendations. Export or share with your team.',
      },
    ],
  },
  {
    slug: 'ai-more-tools',
    title: 'More AI Tools',
    tagline: 'Explore our expanding AI toolkit',
    description:
      'We are constantly building and shipping new AI capabilities. From AI-powered presentations to 3D model generation, our platform grows with the latest advances in artificial intelligence.',
    iconName: 'MoreTools',
    features: [
      {
        title: 'AI Presentations',
        description:
          'Generate professional slide decks from text. AI designs layouts, suggests visuals, and formats content.',
      },
      {
        title: 'AI 3D Generation',
        description:
          'Create 3D models and scenes from text descriptions or 2D images.',
      },
      {
        title: 'AI Translation',
        description:
          'Document and website translation with context-aware accuracy across 100+ languages.',
      },
      {
        title: 'Coming Soon',
        description:
          'New tools launching monthly. Join our newsletter to stay updated on the latest releases.',
      },
    ],
    useCases: [
      'Slide deck automation',
      '3D asset creation for games',
      'Document translation at scale',
      'AI-powered search',
      'Workflow automation',
      'Custom AI model training',
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Choose Your Tool',
        description:
          'Browse our growing catalog of AI tools and select the one that fits your needs.',
      },
      {
        step: 2,
        title: 'Provide Input',
        description:
          'Each tool accepts natural language instructions, files, or data as input.',
      },
      {
        step: 3,
        title: 'Get Results',
        description:
          'Receive high-quality outputs ready for use. All tools follow the same intuitive workflow.',
      },
    ],
  },
]
