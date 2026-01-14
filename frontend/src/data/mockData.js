// Complete Technical Founder Curriculum Data

export const ENGINEERING_MARVELS = [
    {
        id: 'google-search',
        company: 'GOOGLE',
        title: 'The Fastest Search Engine',
        description: 'How distributed computing and PageRank enabled sub-second search across billions of pages',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
        valuation: '$2 Trillion',
        keyLessons: ['Distributed Systems', 'Caching Strategy', 'Custom Hardware'],
        phase: 0,
        chapter: '0.1',
        fullContent: {
            challenge: 'In 1998, search engines took 30+ seconds to return results. Larry Page and Sergey Brin needed to search billions of web pages in under a second.',
            innovations: [
                {
                    title: 'PageRank Algorithm',
                    description: 'Instead of just matching keywords, Google ranked pages by analyzing the link structure of the entire web. A page with many high-quality links pointing to it was deemed more important.'
                },
                {
                    title: 'Distributed Computing',
                    description: 'Google split their index across thousands of cheap commodity servers. A single search query hit hundreds of machines simultaneously, each searching a portion of the index.'
                },
                {
                    title: 'Caching Strategy',
                    description: 'Popular queries were cached. If someone searched for "weather," Google didn\'t recompute everything—they returned a cached result if it was recent enough.'
                },
                {
                    title: 'Custom Hardware',
                    description: 'Google eventually designed their own servers optimized specifically for search, with custom power supplies and cooling systems.'
                }
            ],
            takeaways: [
                'Architecture matters more than individual code quality',
                'Distribute work across multiple machines for speed',
                'Cache aggressively where data doesn\'t change often',
                'Sometimes you need custom solutions for unique problems'
            ],
            impact: 'Google\'s architecture became the foundation for modern cloud computing. The same principles (distributed systems, caching, custom hardware) now power AWS, Azure, and Google Cloud—the infrastructure running most of the internet.'
        }
    },
    {
        id: 'stripe-payments',
        company: 'STRIPE',
        title: 'Processing $1 Trillion',
        description: 'Using Idempotency Keys to prevent double-charges and Webhooks to handle asynchronous payment events reliably',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400',
        valuation: '$95 Billion',
        keyLessons: ['Idempotency', 'Webhooks', 'Atomic Transactions'],
        phase: 0,
        chapter: '0.2',
        fullContent: {
            challenge: 'Processing payments requires extreme reliability. A single failed transaction loses customer trust and revenue. Stripe needed 99.999% uptime (5 minutes of downtime per year maximum).',
            innovations: [
                {
                    title: 'Idempotency Keys',
                    description: 'Every API request to Stripe includes a unique idempotency key. If the same request is sent twice (due to network issues), Stripe knows to only process it once. This prevents double-charging customers.'
                },
                {
                    title: 'Atomic Transactions',
                    description: 'When you charge a customer, multiple things must happen: deduct from their account, add to merchant account, log the transaction, send receipts. If any step fails, everything rolls back.'
                },
                {
                    title: 'Webhook Events',
                    description: 'Instead of constantly polling "Did the payment succeed?", Stripe sends HTTP POST requests (webhooks) to your server when events occur. This is asynchronous communication.'
                },
                {
                    title: 'Retry Logic with Exponential Backoff',
                    description: 'If Stripe\'s request to your webhook fails, they retry with increasing delays: 1 second, 2 seconds, 4 seconds, 8 seconds... This prevents overwhelming a temporarily down server.'
                }
            ],
            takeaways: [
                'Every external API call can fail—design for retries',
                'Use unique identifiers to prevent duplicate operations',
                'Webhooks are better than polling for asynchronous events',
                'Database transactions ensure data consistency'
            ],
            impact: 'Stripe\'s reliability made it the default payment infrastructure for the internet. Their architecture patterns (idempotency, webhooks, atomic transactions) became industry standards.'
        }
    },
    {
        id: 'youtube-scale',
        company: 'YOUTUBE',
        title: 'Serving 1 Billion Hours',
        description: 'Using Polyglot Persistence (Bigtable for metadata, MySQL for users), Read Replicas, and CDNs to scale video delivery',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
        valuation: '$180 Billion',
        keyLessons: ['Polyglot Persistence', 'Read Replicas', 'Sharding'],
        phase: 0,
        chapter: '0.3',
        fullContent: {
            challenge: 'YouTube hosts 800+ million videos totaling exabytes of data. Users expect instant playback, recommendations, and comments. How do you query this much data quickly?',
            innovations: [
                {
                    title: 'Multiple Database Types',
                    description: 'YouTube doesn\'t use one database for everything: Bigtable stores video metadata, MySQL stores user accounts and subscriptions, Vitess shards MySQL across thousands of servers.'
                },
                {
                    title: 'Read Replicas',
                    description: 'YouTube\'s data is read-heavy (billions watch, millions upload). Primary database handles all writes, replica databases handle reads.'
                },
                {
                    title: 'Caching Layers',
                    description: 'Memcached for frequently accessed data (popular videos\' metadata). Videos themselves are cached on CDN servers worldwide.'
                },
                {
                    title: 'Sharding Strategy',
                    description: 'YouTube partitions data by user and video ID. User #1-1,000,000 on Server A, User #1,000,001-2,000,000 on Server B, etc.'
                }
            ],
            takeaways: [
                'Use the right database for each job (polyglot persistence)',
                'Separate reads from writes to scale',
                'Cache aggressively',
                'Shard when a single database can\'t handle the load'
            ],
            impact: 'YouTube\'s data architecture enabled them to scale from thousands to billions of users without rewriting everything. The patterns they pioneered are now standard for any large-scale application.'
        }
    },
    {
        id: 'facebook-newsfeed',
        company: 'FACEBOOK',
        title: 'News Feed at 3B Users',
        description: 'Pre-computed feeds, ranking algorithms, and React Virtual DOM for real-time updates at massive scale',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400',
        valuation: '$1.3 Trillion',
        keyLessons: ['Virtual DOM', 'Feed Ranking', 'Write-time Computation'],
        phase: 1,
        chapter: '1.1',
        fullContent: {
            challenge: 'Facebook\'s News Feed must load instantly despite aggregating content from thousands of friends, pages, and groups. The feed is personalized, ranked by relevance, and updates in real-time.',
            innovations: [
                {
                    title: 'Write-time Computation',
                    description: 'Facebook doesn\'t generate your feed on-demand. A background process continuously updates your feed based on new posts. This pre-computed feed is stored in cache.'
                },
                {
                    title: 'Ranking Algorithm',
                    description: 'Each post gets a relevance score based on recency, your interactions with this person/page, engagement (likes, comments, shares), and content type.'
                },
                {
                    title: 'React Virtual DOM',
                    description: 'Facebook invented React to solve their News Feed performance problem. Only the specific post that changed re-renders, not the entire feed.'
                },
                {
                    title: 'Infinite Scroll',
                    description: 'As you scroll, Facebook loads more posts asynchronously. They preload posts before you reach the bottom to make it feel instant.'
                }
            ],
            takeaways: [
                'Precompute expensive operations (don\'t do them at request time)',
                'Rank and personalize algorithmically',
                'Update only what changed (Virtual DOM)',
                'Lazy-load content as needed'
            ],
            impact: 'Facebook\'s News Feed architecture made social media feel instant despite massive scale. React, which they open-sourced, is now used by millions of developers worldwide.'
        }
    },
    {
        id: 'figma-collab',
        company: 'FIGMA',
        title: 'Real-Time Collaboration',
        description: 'CRDTs and Operational Transformation for conflict-free multi-user editing with instant synchronization',
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400',
        valuation: '$20 Billion',
        keyLessons: ['CRDTs', 'Operational Transform', 'Optimistic Updates'],
        phase: 1,
        chapter: '1.2',
        fullContent: {
            challenge: 'Figma needed to let multiple designers work on the same file simultaneously, seeing each other\'s changes in real-time. When one person moves a shape, everyone else should see it move instantly.',
            innovations: [
                {
                    title: 'Operational Transformation',
                    description: 'Instead of sending final states, Figma sends operations (move the rectangle 50 pixels right). The server and each client transform these operations to account for concurrent changes.'
                },
                {
                    title: 'Optimistic Updates',
                    description: 'The client applies operations locally immediately (making the UI feel instant), then sends them to the server. The server broadcasts to all connected clients.'
                },
                {
                    title: 'Cursor Tracking',
                    description: 'Figma streams cursor position data continuously but throttles updates (20 per second) and uses interpolation to make movement look smooth.'
                },
                {
                    title: 'CRDTs (Conflict-free Replicated Data Types)',
                    description: 'Data structures designed to merge automatically without conflicts. Each change can be applied in any order and produce the same result.'
                }
            ],
            takeaways: [
                'Real-time collaboration requires treating state as operations, not snapshots',
                'Optimistic updates make apps feel fast',
                'Conflict resolution strategies are essential',
                'Debounce/throttle frequent updates'
            ],
            impact: 'Figma\'s real-time collaboration made design feel like a multiplayer game. Their patterns (operational transformation, CRDTs, optimistic updates) are now available in libraries like Yjs and Automerge.'
        }
    },
    {
        id: 'netflix-streaming',
        company: 'NETFLIX',
        title: 'Adaptive Bitrate Streaming',
        description: 'Dynamic quality adjustment based on network conditions, serving 200M+ subscribers globally',
        image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400',
        valuation: '$180 Billion',
        keyLessons: ['ABR Streaming', 'Buffer Management', 'CDN Architecture'],
        phase: 1,
        chapter: '1.3',
        fullContent: {
            challenge: 'Netflix streams to over 200 million subscribers simultaneously, on connections ranging from slow 3G mobile to gigabit fiber. Video must start instantly, never buffer mid-stream, and look as good as the connection allows.',
            innovations: [
                {
                    title: 'Multiple Quality Encodings',
                    description: 'Every video is encoded at multiple quality levels: 240p, 360p, 480p, 720p, 1080p, and 4K. The video is split into small chunks (4-10 seconds each).'
                },
                {
                    title: 'Adaptive Bitrate Selection',
                    description: 'The player downloads chunks one at a time, measuring download speed. If the buffer starts depleting, it requests lower quality. If growing, it requests higher quality.'
                },
                {
                    title: 'Buffer Management',
                    description: 'Netflix maintains a buffer of 30-60 seconds ahead of playback. This smooths out temporary network issues without visible buffering.'
                },
                {
                    title: 'Global CDN',
                    description: 'Netflix places cache servers (Open Connect Appliances) inside ISP networks to reduce latency and bandwidth costs.'
                }
            ],
            takeaways: [
                'Adapt to user conditions in real-time',
                'Monitor metrics and adjust behavior accordingly',
                'Buffer aggressively to handle variance',
                'Use CDNs to reduce latency globally'
            ],
            impact: 'Netflix\'s adaptive streaming means users on fast connections get 4K automatically, while slow connections still get smooth playback. This saves bandwidth costs while maximizing quality.'
        }
    },
    {
        id: 'discord-perf',
        company: 'DISCORD',
        title: 'Million Concurrent Channels',
        description: 'Virtual lists, aggressive memoization, lazy loading, and message batching for massive scale messaging',
        image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
        valuation: '$15 Billion',
        keyLessons: ['Virtual Rendering', 'Memoization', 'Lazy Loading'],
        phase: 1,
        chapter: '1.4',
        fullContent: {
            challenge: 'Discord servers have thousands of channels and millions of messages. When you open a server, Discord needs to render the channel list and load the message history instantly without freezing the browser.',
            innovations: [
                {
                    title: 'Virtual Lists',
                    description: 'The channel sidebar might have thousands of channels, but Discord only creates DOM elements for visible channels. As you scroll, channels unmount and mount efficiently.'
                },
                {
                    title: 'Aggressive Memoization',
                    description: 'Each message component is heavily memoized. When a new message arrives, only that message renders, not the entire list.'
                },
                {
                    title: 'Lazy Loading',
                    description: 'Discord doesn\'t load message content until you scroll to it. They fetch the most recent 50 messages, then load older batches on demand.'
                },
                {
                    title: 'Message Batching',
                    description: 'Discord batches messages sent within a short time window into a single request, reducing network overhead.'
                }
            ],
            takeaways: [
                'Virtual rendering for long lists',
                'Memoization to prevent unnecessary renders',
                'Lazy loading of data and assets',
                'Batch network requests when possible'
            ],
            impact: 'Discord\'s performance optimizations are why it displaced Skype and Slack for gaming. Their ability to handle massive servers while feeling lightweight made them indispensable.'
        }
    },
    {
        id: 'github-perms',
        company: 'GITHUB',
        title: 'Fine-Grained Permissions',
        description: 'Multi-layer authorization with teams, protected branches, and token scopes at scale',
        image: 'https://images.unsphash.com/photo-1618401471353-b98afee0b2eb?w=400',
        valuation: '$27 Billion',
        keyLessons: ['RBAC', 'Token Scopes', 'Audit Logging'],
        phase: 2,
        chapter: '2.2',
        fullContent: {
            challenge: 'GitHub hosts millions of repositories with complex permission requirements. A repository might have public visibility, specific users with write access, teams with admin access, and organization-level permissions.',
            innovations: [
                {
                    title: 'Repository-Level Permissions',
                    description: 'Three levels: read, write, and admin. Read lets you clone and view. Write adds ability to push. Admin adds settings and destructive actions.'
                },
                {
                    title: 'Team-Based Access',
                    description: 'Organizations create teams and grant them access to multiple repositories. Teams can be nested—a "Frontend" team might be part of an "Engineering" team.'
                },
                {
                    title: 'Protected Branches',
                    description: 'The main branch might require pull request reviews before merging, even for users with write access. Some users can bypass protection rules.'
                },
                {
                    title: 'Fine-Grained Tokens',
                    description: 'API tokens with specific permissions scoped to specific repositories. A token might have read-only access to repos A and B, but write access to repo C.'
                }
            ],
            takeaways: [
                'Layer simple permission models for sophisticated access control',
                'Cache aggressively but invalidate carefully',
                'Encode permissions in tokens to avoid database lookups',
                'Always audit authorization decisions'
            ],
            impact: 'GitHub\'s permission system scales from individuals to enterprises with thousands of engineers. The fine-grained control made GitHub trustworthy for hosting sensitive code.'
        }
    },
    {
        id: 'instagram-db',
        company: 'INSTAGRAM',
        title: 'Scaling to Billions of Photos',
        description: 'Database sharding, custom ID generation, and denormalization for horizontal scaling',
        image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400',
        valuation: '$1+ Trillion',
        keyLessons: ['Sharding', 'ID Generation', 'Denormalization'],
        phase: 2,
        chapter: '2.3',
        fullContent: {
            challenge: 'Instagram started with a single PostgreSQL database. Within two years they had hundreds of millions of users uploading billions of photos. A single database couldn\'t handle the write load or store all the data.',
            innovations: [
                {
                    title: 'Sharding',
                    description: 'Instagram splits data across multiple database servers. Users 1-10 million on shard 1, users 10-20 million on shard 2, etc. This distributes the load.'
                },
                {
                    title: 'Custom ID Generation',
                    description: 'Auto-increment IDs don\'t work across shards. Instagram created 64-bit IDs composed of: Timestamp (41 bits), Shard ID (13 bits), Sequence (10 bits). Globally unique and time-ordered.'
                },
                {
                    title: 'Denormalization',
                    description: 'Instead of joining data across shards, Instagram duplicates data. When someone you follow posts, a copy of that post metadata goes to your shard\'s feed table.'
                },
                {
                    title: 'Read Replicas',
                    description: 'Each shard has a master (handles writes) and multiple replicas (handle reads). This separates read and write workloads.'
                }
            ],
            takeaways: [
                'Scaling databases requires fundamentally different architectures',
                'Sharding distributes load but complicates queries',
                'Denormalize for read performance',
                'Most applications never need sharding—vertical scaling handles most cases'
            ],
            impact: 'Instagram\'s database architecture let them scale from thousands to billions of users. The lessons they learned became industry standards for every large-scale application.'
        }
    }
];

export const CURRICULUM_DATA = {
    title: 'The Complete Software Product Developer',
    subtitle: 'From Zero to Technical Founder: A Master Curriculum',
    description: 'A comprehensive guide to becoming a one-person product organization capable of building, shipping, and scaling software products of any complexity',
    duration: '12-18 months',
    totalChapters: 35,
    totalProjects: 7,
    caseStudies: 50,
    tools: 200,
    phases: [
        {
            id: 'phase-0',
            number: 0,
            title: 'The Foundation',
            subtitle: 'Understanding How Software Actually Works',
            description: 'Build accurate mental models of the entire software stack before writing a single line of code.',
            color: '#5E35B1',
            duration: '1 month',
            project: 'Interactive explainer website showing how the web works',
            outcome: 'Mental model of the entire software stack',
            chapters: [
                {
                    id: 'ch-0-1',
                    number: '0.1',
                    title: 'The Mental Model of Software',
                    duration: '5 hours',
                    type: 'theory',
                    description: 'How computers talk to each other - the client-server architecture that powers the internet.',
                    topics: ['DNS Lookup', 'TCP Handshake', 'HTTP Request/Response', 'Browser Rendering'],
                    marvel: 'google-search',
                    project: 'Build an HTTP Request Visualizer',
                    tools: ['Browser DevTools', 'Postman', 'cURL', 'Wireshark']
                },
                {
                    id: 'ch-0-2',
                    number: '0.2',
                    title: 'The Frontend-Backend Connection',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'What happens when you submit a form - the full lifecycle of data flow.',
                    topics: ['Event Handling', 'Data Serialization', 'Server Validation', 'Response Handling'],
                    marvel: 'stripe-payments',
                    project: 'Build a Full-Stack Waitlist App',
                    tools: ['Fetch API', 'Express.js', 'JSONPlaceholder', 'Thunder Client']
                },
                {
                    id: 'ch-0-3',
                    number: '0.3',
                    title: 'How Databases Store Information',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'The fundamentals of data persistence - SQL vs NoSQL, indexes, and querying.',
                    topics: ['Relational Databases', 'NoSQL', 'Indexes', 'Query Optimization'],
                    marvel: 'youtube-scale',
                    project: 'Extend Waitlist with Analytics Dashboard',
                    tools: ['PostgreSQL', 'Prisma', 'Supabase', 'TablePlus']
                }
            ]
        },
        {
            id: 'phase-1',
            number: 1,
            title: 'Frontend Mastery',
            subtitle: 'Building Interfaces Users Love',
            description: 'Master React, state management, and modern frontend patterns to build production-grade interfaces.',
            color: '#1976D2',
            duration: '2-3 months',
            project: 'Complete task management application (Trello clone)',
            outcome: 'Master React, state management, and modern frontend patterns',
            chapters: [
                {
                    id: 'ch-1-1',
                    number: '1.1',
                    title: 'React Fundamentals',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Components, Props, State - the building blocks of modern frontend development.',
                    topics: ['Virtual DOM', 'Components', 'Props', 'State', 'JSX'],
                    marvel: 'facebook-newsfeed',
                    project: 'Build Task Management App (Part 1 - UI)',
                    tools: ['React 19', 'Vite', 'Tailwind CSS', 'shadcn/ui']
                },
                {
                    id: 'ch-1-2',
                    number: '1.2',
                    title: 'Advanced State Management',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Context, Reducers, and Global State - solving the props drilling problem.',
                    topics: ['Context API', 'useReducer', 'Zustand', 'Redux Toolkit'],
                    marvel: 'figma-collab',
                    project: 'Add Real-Time Collaboration',
                    tools: ['React Context', 'Zustand', 'Liveblocks', 'Yjs']
                },
                {
                    id: 'ch-1-3',
                    number: '1.3',
                    title: 'React Hooks Deep Dive',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'useEffect, Custom Hooks, and Side Effects - mastering the component lifecycle.',
                    topics: ['useEffect', 'Custom Hooks', 'Data Fetching', 'Subscriptions'],
                    marvel: 'netflix-streaming',
                    project: 'Add Data Persistence and Auto-Save',
                    tools: ['TanStack Query', 'SWR', 'usehooks-ts', 'Axios']
                },
                {
                    id: 'ch-1-4',
                    number: '1.4',
                    title: 'Performance Optimization',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Memoization, Code Splitting, and Rendering Optimization for production apps.',
                    topics: ['React.memo', 'useMemo', 'useCallback', 'Code Splitting', 'Virtual Lists'],
                    marvel: 'discord-perf',
                    project: 'Optimize Performance and Add Advanced Features',
                    tools: ['React DevTools', 'Lighthouse', 'react-window', 'Bundle Analyzer']
                }
            ]
        },
        {
            id: 'phase-2',
            number: 2,
            title: 'Backend & APIs',
            subtitle: 'Building the Server-Side Foundation',
            description: 'Master backend architecture, databases, and API design for scalable applications.',
            color: '#388E3C',
            duration: '2-3 months',
            project: 'Multi-user SaaS with auth, payments, and file uploads',
            outcome: 'Master backend architecture, databases, and API design',
            chapters: [
                {
                    id: 'ch-2-1',
                    number: '2.1',
                    title: 'REST API Design Principles',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'What makes a good API - resources, HTTP methods, status codes, and best practices.',
                    topics: ['REST Principles', 'HTTP Methods', 'Status Codes', 'API Versioning'],
                    marvel: 'stripe-payments',
                    project: 'Build SaaS Backend API (Part 1)',
                    tools: ['Express.js', 'Fastify', 'Postman', 'Swagger']
                },
                {
                    id: 'ch-2-2',
                    number: '2.2',
                    title: 'Authentication & Authorization',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Sessions, JWTs, and RBAC - securing your API properly.',
                    topics: ['Sessions', 'JWT', 'Password Hashing', 'RBAC', 'OAuth'],
                    marvel: 'github-perms',
                    project: 'Add Authentication and Authorization',
                    tools: ['Passport.js', 'Auth.js', 'bcrypt', 'jsonwebtoken']
                },
                {
                    id: 'ch-2-3',
                    number: '2.3',
                    title: 'Database Design & Optimization',
                    duration: '15 hours',
                    type: 'theory',
                    description: 'Relationships, Indexes, and Query Performance for production databases.',
                    topics: ['Normalization', 'Relationships', 'Indexes', 'N+1 Problem', 'Transactions'],
                    marvel: 'instagram-db',
                    project: 'Optimize Database and Add Complex Features',
                    tools: ['PostgreSQL', 'Prisma', 'pgAdmin', 'EXPLAIN ANALYZE']
                },
                {
                    id: 'ch-2-4',
                    number: '2.4',
                    title: 'File Uploads & Storage',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Handling user-generated content with S3, CDNs, and image processing.',
                    topics: ['Object Storage', 'Pre-signed URLs', 'Image Processing', 'CDN'],
                    marvel: null,
                    project: 'Add File Upload System',
                    tools: ['AWS S3', 'Cloudflare R2', 'Sharp', 'Multer']
                }
            ]
        },
        {
            id: 'phase-3',
            number: 3,
            title: 'Full-Stack Integration',
            subtitle: 'Connecting All the Pieces',
            description: 'Learn to architect complete applications with proper separation of concerns.',
            color: '#F57C00',
            duration: '2 months',
            project: 'Complete SaaS application with real users',
            outcome: 'Ship a complete, production-ready SaaS product',
            chapters: [
                {
                    id: 'ch-3-1',
                    number: '3.1',
                    title: 'API Integration Patterns',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Connecting frontend to backend with proper error handling and loading states.',
                    topics: ['Data Fetching', 'Error Boundaries', 'Loading States', 'Optimistic Updates'],
                    marvel: null,
                    project: 'Connect Frontend to Your Backend',
                    tools: ['TanStack Query', 'Axios', 'React Error Boundary']
                },
                {
                    id: 'ch-3-2',
                    number: '3.2',
                    title: 'Real-Time Features',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'WebSockets, Server-Sent Events, and building real-time applications.',
                    topics: ['WebSockets', 'SSE', 'Socket.io', 'Real-time Databases'],
                    marvel: 'figma-collab',
                    project: 'Add Real-Time Notifications',
                    tools: ['Socket.io', 'Pusher', 'Ably', 'Supabase Realtime']
                },
                {
                    id: 'ch-3-3',
                    number: '3.3',
                    title: 'Payment Integration',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Stripe integration for subscriptions, one-time payments, and billing.',
                    topics: ['Stripe API', 'Webhooks', 'Subscriptions', 'Invoicing'],
                    marvel: 'stripe-payments',
                    project: 'Add Subscription Billing',
                    tools: ['Stripe', 'Stripe CLI', 'Stripe Dashboard']
                },
                {
                    id: 'ch-3-4',
                    number: '3.4',
                    title: 'Email & Notifications',
                    duration: '5 hours',
                    type: 'theory',
                    description: 'Transactional emails, push notifications, and in-app messaging.',
                    topics: ['Email Services', 'Push Notifications', 'In-App Messaging'],
                    marvel: null,
                    project: 'Build Notification System',
                    tools: ['Resend', 'SendGrid', 'React Email', 'Web Push']
                }
            ]
        },
        {
            id: 'phase-4',
            number: 4,
            title: 'DevOps & Deployment',
            subtitle: 'From Code to Production',
            description: 'Learn to deploy, monitor, and scale applications in production environments.',
            color: '#00ACC1',
            duration: '1-2 months',
            project: 'Fully deployed SaaS with CI/CD and monitoring',
            outcome: 'Deploy and operate production systems confidently',
            chapters: [
                {
                    id: 'ch-4-1',
                    number: '4.1',
                    title: 'Docker & Containers',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Containerization fundamentals for consistent deployment environments.',
                    topics: ['Docker', 'Images', 'Containers', 'Docker Compose'],
                    marvel: null,
                    project: 'Containerize Your Application',
                    tools: ['Docker', 'Docker Compose', 'Docker Hub']
                },
                {
                    id: 'ch-4-2',
                    number: '4.2',
                    title: 'CI/CD Pipelines',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Automated testing and deployment with GitHub Actions.',
                    topics: ['GitHub Actions', 'Testing', 'Deployment Automation'],
                    marvel: null,
                    project: 'Set Up CI/CD Pipeline',
                    tools: ['GitHub Actions', 'Jest', 'Playwright']
                },
                {
                    id: 'ch-4-3',
                    number: '4.3',
                    title: 'Cloud Deployment',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Deploying to AWS, Vercel, and Railway for production workloads.',
                    topics: ['AWS', 'Vercel', 'Railway', 'DNS', 'SSL'],
                    marvel: null,
                    project: 'Deploy to Production',
                    tools: ['Vercel', 'Railway', 'AWS', 'Cloudflare']
                },
                {
                    id: 'ch-4-4',
                    number: '4.4',
                    title: 'Monitoring & Observability',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Logging, metrics, and alerting for production applications.',
                    topics: ['Logging', 'Metrics', 'Alerting', 'Error Tracking'],
                    marvel: null,
                    project: 'Add Production Monitoring',
                    tools: ['Sentry', 'Datadog', 'Grafana', 'Axiom']
                }
            ]
        },
        {
            id: 'phase-5',
            number: 5,
            title: 'System Design',
            subtitle: 'Designing for Scale',
            description: 'Learn to architect systems that handle millions of users and terabytes of data.',
            color: '#E91E63',
            duration: '2 months',
            project: 'Design document for a billion-user system',
            outcome: 'Design systems that scale to millions of users',
            chapters: [
                {
                    id: 'ch-5-1',
                    number: '5.1',
                    title: 'Scalability Fundamentals',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Horizontal vs vertical scaling, load balancing, and caching strategies.',
                    topics: ['Scaling Strategies', 'Load Balancing', 'Caching', 'CDNs'],
                    marvel: 'youtube-scale',
                    project: 'Scale Your SaaS to 10x Load',
                    tools: ['Redis', 'Nginx', 'CloudFlare', 'HAProxy']
                },
                {
                    id: 'ch-5-2',
                    number: '5.2',
                    title: 'Database Scaling',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Sharding, replication, and distributed databases.',
                    topics: ['Sharding', 'Replication', 'CAP Theorem', 'Distributed Databases'],
                    marvel: 'instagram-db',
                    project: 'Implement Database Scaling',
                    tools: ['PlanetScale', 'CockroachDB', 'Vitess']
                },
                {
                    id: 'ch-5-3',
                    number: '5.3',
                    title: 'Microservices Architecture',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'When and how to split monoliths into services.',
                    topics: ['Microservices', 'Service Communication', 'API Gateway'],
                    marvel: null,
                    project: 'Extract a Microservice',
                    tools: ['Kong', 'Traefik', 'gRPC', 'RabbitMQ']
                },
                {
                    id: 'ch-5-4',
                    number: '5.4',
                    title: 'Message Queues & Async Processing',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Background jobs, event-driven architecture, and message brokers.',
                    topics: ['Message Queues', 'Redis', 'RabbitMQ', 'Event-Driven'],
                    marvel: null,
                    project: 'Add Background Job Processing',
                    tools: ['BullMQ', 'Redis', 'RabbitMQ', 'Temporal']
                }
            ]
        },
        {
            id: 'phase-6',
            number: 6,
            title: 'AI Integration',
            subtitle: 'Building with AI',
            description: 'Integrate AI capabilities into your products using modern LLMs and ML APIs.',
            color: '#7C4DFF',
            duration: '1-2 months',
            project: 'AI-powered feature for your SaaS',
            outcome: 'Build AI-powered features into any product',
            chapters: [
                {
                    id: 'ch-6-1',
                    number: '6.1',
                    title: 'LLM Integration',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Using OpenAI, Anthropic, and other LLM APIs in your applications.',
                    topics: ['OpenAI API', 'Prompt Engineering', 'Streaming', 'Cost Management'],
                    marvel: null,
                    project: 'Add AI Chat to Your App',
                    tools: ['OpenAI API', 'Anthropic API', 'Vercel AI SDK']
                },
                {
                    id: 'ch-6-2',
                    number: '6.2',
                    title: 'RAG & Vector Databases',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Retrieval-Augmented Generation for knowledge-based AI.',
                    topics: ['Embeddings', 'Vector DBs', 'RAG', 'Knowledge Bases'],
                    marvel: null,
                    project: 'Build a Knowledge Assistant',
                    tools: ['Pinecone', 'Weaviate', 'LangChain', 'LlamaIndex']
                },
                {
                    id: 'ch-6-3',
                    number: '6.3',
                    title: 'AI Agent Patterns',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Building autonomous AI agents that can use tools and take actions.',
                    topics: ['AI Agents', 'Tool Use', 'Chain of Thought', 'Autonomy'],
                    marvel: null,
                    project: 'Build an AI Agent',
                    tools: ['LangGraph', 'AutoGPT', 'CrewAI', 'Semantic Kernel']
                }
            ]
        },
        {
            id: 'phase-7',
            number: 7,
            title: 'Business & Leadership',
            subtitle: 'From Engineer to Founder',
            description: 'Product thinking, metrics, pricing, and the business skills to launch.',
            color: '#795548',
            duration: '1 month',
            project: 'Launch your product',
            outcome: 'Launch and grow a real product business',
            chapters: [
                {
                    id: 'ch-7-1',
                    number: '7.1',
                    title: 'Product Thinking & Metrics',
                    duration: '4 hours',
                    type: 'business',
                    description: 'North Star metrics, product-market fit, and data-driven decisions.',
                    topics: ['Product Metrics', 'PMF', 'Analytics', 'A/B Testing'],
                    marvel: null,
                    project: 'Define Your Product Metrics',
                    tools: ['Mixpanel', 'Amplitude', 'PostHog', 'Google Analytics']
                },
                {
                    id: 'ch-7-2',
                    number: '7.2',
                    title: 'Pricing Psychology & Growth',
                    duration: '4 hours',
                    type: 'business',
                    description: 'Pricing strategies, growth loops, and monetization.',
                    topics: ['Pricing', 'Growth Loops', 'Conversion', 'Retention'],
                    marvel: null,
                    project: 'Design Your Pricing Strategy',
                    tools: ['Stripe Billing', 'ProfitWell', 'ChartMogul']
                },
                {
                    id: 'ch-7-3',
                    number: '7.3',
                    title: 'Legal, Compliance & IP',
                    duration: '3 hours',
                    type: 'business',
                    description: 'Terms of service, privacy policies, and protecting your work.',
                    topics: ['Legal', 'Privacy', 'Terms', 'IP Protection'],
                    marvel: null,
                    project: 'Set Up Legal Foundation',
                    tools: ['Termly', 'Iubenda', 'Clerk', 'Stripe Atlas']
                },
                {
                    id: 'ch-7-4',
                    number: '7.4',
                    title: 'Incident Handling & Leadership',
                    duration: '3 hours',
                    type: 'business',
                    description: 'Managing incidents, leading teams, and founder mindset.',
                    topics: ['Incident Response', 'Leadership', 'Team Management'],
                    marvel: null,
                    project: 'Create Incident Playbook',
                    tools: ['PagerDuty', 'Linear', 'Notion']
                },
                {
                    id: 'ch-7-5',
                    number: '7.5',
                    title: 'Launch Your Product',
                    duration: '8 hours',
                    type: 'project',
                    description: 'The final capstone - launching your product to real users.',
                    topics: ['Launch Strategy', 'Marketing', 'User Acquisition'],
                    marvel: null,
                    project: 'Launch to Real Users',
                    tools: ['Product Hunt', 'Twitter/X', 'Indie Hackers', 'Hacker News']
                }
            ]
        }
    ]
};

// Solo Founder Curriculum - Chapters 1-7 Detailed Content
export const CHAPTER_CONTENT = {
    // Chapter 1: Foundation & Mindset
    'ch-1-foundation': {
        id: 'ch-1-foundation',
        number: '1',
        title: 'Foundation & Mindset',
        subtitle: 'Building Your Internal Mental Model as a Solo Technical Founder',
        duration: '8 hours',
        type: 'foundation',
        theory: {
            title: 'What Does "Solo Founder" Actually Mean?',
            sections: [
                {
                    heading: 'The Three Phases of a Solo Founder',
                    content: `Being a solo technical founder is not about doing everything yourself—it's about making smart trade-offs with limited resources (time, money, energy) to build something people want.

**Phase 1: Idea to MVP (0-3 months)** - You are the architect, engineer, designer, and marketer. Your goal is to validate if people actually want what you're building. Your constraint is speed.

**Phase 2: MVP to Product-Market Fit (3-12 months)** - You're learning what users actually need. Your goal is finding repeatable growth. Your constraint is burnout.

**Phase 3: Product-Market Fit to Scaling (12+ months)** - You're at a decision point: stay lean, hire, or sell. Your goal is scaling without losing quality. Your constraint is time.`
                },
                {
                    heading: 'Real Example: Marcus\'s E-commerce SaaS',
                    content: `Marcus started a SaaS tool for e-commerce sellers. Instead of building the "perfect" platform, he:
• Took an existing tool (Zapier-like automation)
• Added one specific feature for sellers (tax calculation automation)
• Manually handled support via messaging for the first 50 users
• Iterated based on feedback in 2-week cycles
• **Result**: 500 users in 3 months, then hired first engineer

**What this teaches**: Your MVP doesn't need perfect code. It needs perfect problem-solving.`
                },
                {
                    heading: 'The Mental Model: Leverage Over Effort',
                    content: `Most engineers think: "I'll work harder. I'll learn more. I'll code faster."

Successful solo founders think: "How do I solve this problem without me doing the work?"

This isn't laziness—it's **leverage**.

**Four Types of Leverage:**
1. **Code** - Automation replaces manual work
2. **Infrastructure** - Managed services free you to focus on product
3. **Automation** - Chatbots and templates handle support
4. **Community** - Users help each other, you handle escalations`
                },
                {
                    heading: 'The Solo Founder\'s Constraints Framework',
                    content: `You have three key constraints:

**TIME (168 hours/week)**
├── Sleep (56 hours)
├── Eating/Exercise/Life (28 hours)
├── Deep work (60 hours) ← This is your real resource
├── Admin/email/meetings (14 hours)
└── Chaos buffer (10 hours)

**MONEY** (varies, but assume limited)
├── Survival costs
├── Technology (hosting, tools, subscriptions)
├── Learning (books, courses)
└── Growth (marketing, sales)

**ENERGY** (limited and depletes with stress)
├── Technical work (requires peak energy)
├── Decision-making (requires peak energy)
├── Customer communication (requires medium energy)
└── Admin work (requires low energy)

Your job as a solo founder: Optimize how you spend these three constraints.`
                },
                {
                    heading: 'Managing Energy and Avoiding Burnout',
                    content: `Being a solo founder is a marathon, not a sprint. The biggest failure point is not technical—it's founder burnout.

**Energy Depletion Pattern:**
• Week 1-4: Excited, high energy, 60+ hour weeks
• Week 5-12: Reality sets in, bugs appear, complaints start
• Week 13-20: Tired, poor decisions, quick fixes over proper solutions
• Week 21+: Burnout zone—shipping less despite working more

**Prevention Strategies:**
1. Track your energy, not just hours
2. Separate building from customer conversations  
3. Have a non-negotiable rest day
4. Have a "shutdown ritual" each evening
5. Track metrics that motivate you`
                }
            ]
        },
        examples: [
            {
                title: 'Sarah\'s Scheduling App',
                description: 'Sarah built a scheduling app for wedding vendors. She realized her original features weren\'t solving the real problem, listened to complaints, spent 6 weeks rebuilding core product (offline-first, messaging-native). Growth jumped from 10 to 100 new users/week.',
                lesson: 'Your second version will be very different from your first. Build for iteration, not perfection.'
            },
            {
                title: 'Alex\'s API Service',
                description: 'Alex built an API rate-limiting service. By month 12, he was profitable with 200 paying customers and 100 hours of weekly feature requests. He decided to stay solo but hire a freelance marketer and part-time support.',
                lesson: 'Success doesn\'t mean "hire everyone." It means making conscious choices about how to spend your finite time.'
            }
        ],
        keyTakeaways: [
            'Being solo is about leverage, not effort—every hour you spend, ask: "Can code/systems do this instead?"',
            'You have three phases: Idea → PMF → Scaling—each requires different skills and priorities',
            'Your constraints are your advantages—forces you to think profitability and efficiency early',
            'Energy > Hours—protect peak energy for hard problems, prevent burnout by tracking energy',
            'Validate before building—first 30 days = talking to users, not coding',
            'Build with leverage—use managed services, automate repetitive work, let community scale support'
        ],
        project: {
            title: 'Build Your 30-Day Foundation Plan',
            description: 'Create a detailed 30-day plan following the validation framework.',
            features: [
                'Week 1: Write hypothesis and talk to 10 potential users',
                'Week 2-3: Build minimal prototype based on feedback',
                'Week 4: Make pivot decision based on user response',
                'Document your constraints (time, money, energy budget)',
                'Create your leverage strategy for each constraint'
            ],
            successCriteria: [
                'Hypothesis document completed',
                'List of 10 user interviews with key insights',
                'Prototype scope defined with clear limitations',
                'Decision framework for Week 4 outcomes documented'
            ]
        },
        tools: ['Notion', 'Calendly', 'Loom', 'Linear', 'Google Sheets']
    },

    // Chapter 2: Understanding Your Market
    'ch-2-market': {
        id: 'ch-2-market',
        number: '2',
        title: 'Understanding Your Market',
        subtitle: 'How to Think About Markets, Not Just Products',
        duration: '6 hours',
        type: 'strategy',
        theory: {
            title: 'What Is a Market, Really?',
            sections: [
                {
                    heading: 'Product Thinking vs Market Thinking',
                    content: `Most founders think about their product. Successful founders think about their market.

**Product thinking**: "I'm building a scheduling app with AI"
**Market thinking**: "I'm solving the scheduling problem for wedding vendors earning $50-200K annually, losing 30% of business to poor booking management"

Can you see the difference?
• Product thinking leads you to compete with Calendly, Google Calendar (impossible)
• Market thinking leads you to understand a specific group's exact pain point (solvable)`
                },
                {
                    heading: 'Three Layers of Market Understanding',
                    content: `**Layer 1: WHO is your customer?**
├─ Demographic (age, profession, location)
├─ Psychographic (mindset, values, behaviors)
├─ Geographic (region, city tier)
└─ Economic (income, budget)

**Layer 2: WHAT is their pain?**
├─ Current solution (what are they using today?)
├─ Friction (what frustrates them?)
├─ Cost of pain (how much are they losing?)
└─ Willingness to pay (if you save them $10K, will they pay $1K?)

**Layer 3: HOW do they buy?**
├─ Decision maker (who decides?)
├─ Buying process (negotiation, contracts?)
├─ Sales cycle (how long?)
└─ Distribution (direct, word-of-mouth?)`
                },
                {
                    heading: 'Market Segmentation',
                    content: `**Segment 1: Individuals (B2C)**
• Very price-sensitive
• Prefer free trials
• Mobile-first, messaging-first
• Build loyalty through communities

**Segment 2: Small Business (B2B SME)**
• Limited IT infrastructure
• Buy based on word-of-mouth
• Need localized solutions
• Decision-makers often non-technical

**Segment 3: Mid-Market (B2B)**
• Professional procurement process
• Need integrations with existing systems
• Buy based on ROI, not just features
• Longer sales cycles (3-6 months)

**Segment 4: Enterprise**
• Very long sales cycles (6-18 months)
• Need security certifications
• Need custom integrations
• Not for solo founders initially`
                },
                {
                    heading: 'Finding Your Wedge',
                    content: `The biggest mistake is trying to be "for everyone." Successful solo founders find a **wedge**—a small, specific group they can dominate.

**Step 1: Who do you understand better than anyone?**
Think about your background, industry experience, and communities.

**Step 2: What specific problem can you solve?**
Not "Scheduling for everyone" but "Scheduling for wedding vendors"
Not "Invoicing software" but "Invoicing for freelancers in your currency"

**Step 3: Is the market big enough?**
Minimum viable market: 1000+ potential customers, each willing to pay $50-500/year

**Step 4: Is this market accessible to you?**
Can you reach them? Can you understand them? Can you serve them?`
                },
                {
                    heading: 'Market Sizing: Realistic Method',
                    content: `**Bottom-Up (What you can actually reach):**
Step 1: How many customers in year 1? (Realistic: 50-500)
Step 2: What's the contract value? (B2C: $50-500/year, SMB: $1K-10K/year)
Step 3: Year 1 revenue estimate (Example: 100 × $200 = $20K)
Step 4: Year 5 estimate with growth

**Three Tiers:**
• Tier 3 (Too Small): 500-1000 people - lifestyle business only
• Tier 2 (Good): 5000-50000 people - can build $100K-1M business solo
• Tier 1 (Very Big): 100K+ people - need to hire to scale

**For solo founders: Tier 2 is perfect.**`
                }
            ]
        },
        examples: [
            {
                title: 'Inventory for Restaurants - Finding the Wedge',
                description: 'Instead of "Inventory management software" (competing with SAP, Tally), the founder targeted "Messaging-based inventory for cloud kitchen operators in specific cities earning $50-200K/year." Result: 50 cloud kitchens in 3 months via word-of-mouth.',
                lesson: 'Specificity is your competitive advantage. Incumbents can\'t compete because this segment is a rounding error for them.'
            },
            {
                title: 'Content Management for Creators',
                description: 'Instead of "Content management platform" (competing with WordPress, Notion), targeted "Channel management for educational creators (50K-500K subscribers) who want to repurpose content into courses." Result: 100 creators in 6 months.',
                lesson: 'Growing community + specific pain + specific outcome = winning formula.'
            }
        ],
        keyTakeaways: [
            'Market > Product—understand who you\'re serving, not just what you\'re building',
            'Find your wedge—pick a specific customer segment you understand deeply',
            'Size your market realistically—not "how big could this be?" but "how many can I actually serve?"',
            'Your advantage is focus and intimacy—build for one person better than everyone moderately',
            'Understand market structure—B2C, SMB, Mid-market each require different approaches',
            'Compliance is non-optional—start early with registrations and tax filing'
        ],
        project: {
            title: 'Market Analysis Document',
            description: 'Create a comprehensive market analysis for your product idea.',
            features: [
                'Define your customer using all three layers (WHO, WHAT, HOW)',
                'Identify which segment you\'re targeting (B2C, SMB, Mid-market)',
                'Calculate bottom-up market size with realistic assumptions',
                'Document your wedge and why you\'re uniquely positioned',
                'List 5 direct competitors and 5 indirect competitors'
            ],
            successCriteria: [
                'Customer profile document completed',
                'Market size calculation with clear assumptions',
                'Competitive analysis with your differentiation',
                'Wedge statement in one clear sentence'
            ]
        },
        tools: ['Google Trends', 'SimilarWeb', 'Crunchbase', 'LinkedIn Sales Navigator']
    },

    // Chapter 3: Product Philosophy
    'ch-3-product': {
        id: 'ch-3-product',
        number: '3',
        title: 'Product Philosophy',
        subtitle: 'How to Think About Building Products, Not Just Features',
        duration: '7 hours',
        type: 'strategy',
        theory: {
            title: 'Products vs Features: Understanding the Difference',
            sections: [
                {
                    heading: 'The Problem with Feature Thinking',
                    content: `**Feature thinking**: "I need to add [X feature] to my app"
**Product thinking**: "My users need to achieve [outcome]. What's the minimal way to help them achieve it?"

Example of feature thinking gone wrong:
You: "I should add A/B testing to my analytics"
Result after 2 weeks of building: 1 user uses it, 99 don't care

Better product thinking approach:
Step 1: Why would users want A/B testing? → To see which variant performs better
Step 2: What are they trying to achieve? → Increase conversion rate
Step 3: What's the minimal way to help? → Maybe just show top 3 pages by conversion and suggest improvements

Result: Users get what they need in 2 days instead of 2 weeks.`
                },
                {
                    heading: 'First Principles of Product Philosophy',
                    content: `**Principle 1: Solve One Problem Incredibly Well**
❌ Anti-pattern: "It's like Slack, but for local businesses" (competing with funded products)
✅ Pattern: "It's for wedding vendors to manage bookings via messaging" (no direct competition)

**Principle 2: Defaults Over Customization**
❌ Anti-pattern: 50 settings, user spends 2 hours configuring, never gets value
✅ Pattern: Smart defaults that work for 95% of users, 1 setting per edge case

**Principle 3: Workflows Over Features**
❌ Anti-pattern: Better dashboard, export, import, calendar, notifications (6 features, no coherent workflow)
✅ Pattern: See all customers → Add new customer → Check status → Bulk action (4 features, complete workflow)

**Principle 4: Constraint Breeds Clarity**
Constraints like "must run on mobile" or "must be learnable in 5 minutes" force you to remove unnecessary complexity.`
                },
                {
                    heading: 'The MVP Philosophy',
                    content: `MVP doesn't mean "broken product." It means "the smallest product that validates your core hypothesis."

**Your Core Hypothesis Template:**
"I believe [target user]
has the problem [problem statement]
and they will pay [amount]
if we solve it via [solution]"

**In your MVP, build:**
✅ The core workflow (how users achieve their outcome)
✅ Something that proves users will pay (payment integration)
✅ Just enough onboarding
✅ Basic support (email is fine)

**Don't build:**
❌ Advanced features (multi-user, advanced analytics)
❌ Integration with 10 tools (1 is enough initially)
❌ Mobile app (web is fine)
❌ Scalability for 1M users (you have 10)
❌ Beautiful design (functional is enough)
❌ SEO and marketing infrastructure`
                },
                {
                    heading: 'Metrics: What Actually Matters',
                    content: `**Phase 1 Metrics (Idea → MVP)**
✅ User signups, Daily active users, Conversion to paid, Qualitative feedback
❌ Engagement optimization, Feature adoption, Growth rate, Churn (not enough data)
Target: 50-100 signups, 20+ daily users, 10+ paying in 4 weeks

**Phase 2 Metrics (MVP → PMF)**
✅ Retention rate, Monthly recurring revenue, Cost to acquire, Churn rate, Customer feedback
❌ DAU (weekly is fine), Feature completion, Time spent
Target: 500+ users, 50+ paying, <5% monthly churn by month 6

**Phase 3 Metrics (PMF → Scaling)**
✅ Net revenue retention, Viral coefficient, CAC vs LTV, Net Promoter Score`
                },
                {
                    heading: 'Cost Optimization for Solo Founders',
                    content: `**Principle: Pay Money to Save Time, Not the Reverse**

Wrong: "I'll host my own database to save $50/month" → Costs 10 hours/month maintenance
Right: "I'll pay managed service $75/month" → Saves 10 hours/month

**Where to Spend Money:**
Tier 1 (Essentials - don't cheap out): Hosting, Database, Payments, Email, Support
Tier 2 (Helpful - use free tier first): Analytics, Error tracking, Monitoring
Tier 3 (Nice to have - stay free): Design tools, No-code tools, CMS
Tier 4 (Don't buy yet): Business insurance, Office, Marketing agency

**Optimizations:**
1. Use open source (don't build auth, PDF generation, email templates)
2. Batch manual work (weekly sync vs real-time support)
3. Automate expensive processes
4. Use leverage tools (component libraries, AI for documentation)`
                }
            ]
        },
        examples: [
            {
                title: 'Invoicing for Freelancers - MVP Scope',
                description: 'MVP included: Create invoice (3 fields), Send via email, Payment link, Invoice history. Excluded: Recurring invoices, Expense tracking, Tax reports, Multi-user, Custom templates. Time to build: 2 weeks.',
                lesson: 'Focus on "create and send invoice" workflow, not every feature.'
            },
            {
                title: 'Booking App for Vendors - MVP Scope',
                description: 'MVP included: Calendar view, Customer booking, Confirmation via messaging, Vendor sees bookings, Cancellation. Excluded: Payments, Multi-calendar, Video tours, Reviews, Marketplace. Time to build: 4 weeks.',
                lesson: 'Focus on "see availability, book, confirm" workflow, not entire vendor network.'
            }
        ],
        keyTakeaways: [
            'Product > Features—build workflows, not feature catalogs',
            'Solve one problem incredibly well—don\'t be "all-in-one"',
            'MVP is about validation, not perfection—7/10 in week 2 beats 10/10 in week 8',
            'Constraints breed clarity—limited time forces focus, limited money forces efficiency',
            'Measure what matters for your phase—don\'t measure everything',
            'Write down your product philosophy—return to it when tempted by shiny features'
        ],
        project: {
            title: 'Product Philosophy Document',
            description: 'Create your product philosophy and MVP scope.',
            features: [
                'Write your core hypothesis statement',
                'Define your product philosophy with core principles',
                'List what you will build (3-5 features)',
                'List what you explicitly won\'t build (3-5 anti-features)',
                'Define success metrics for Phase 1'
            ],
            successCriteria: [
                'One-sentence hypothesis statement',
                'Product philosophy with 3+ principles',
                'MVP scope document completed',
                'Phase 1 metrics with targets defined'
            ]
        },
        tools: ['Figma', 'Linear', 'Notion', 'Mixpanel', 'Stripe']
    },

    // Chapter 4: Psychology for Developers
    'ch-4-psychology': {
        id: 'ch-4-psychology',
        number: '4',
        title: 'Psychology for Developers',
        subtitle: 'How Solo Founders Make Better Decisions Under Uncertainty',
        duration: '5 hours',
        type: 'mindset',
        theory: {
            title: 'The Founder\'s Decision-Making Problem',
            sections: [
                {
                    heading: 'The Three Types of Decisions',
                    content: `As a solo founder, you make 100+ decisions every day. Most don't have "right" answers—they have trade-offs.

**Type 1: Reversible Decisions (Easy to Change)**
Examples: UI library, email service, analytics tool, TypeScript vs JavaScript
Cost of wrong choice: 1-2 weeks of rework
Time to decide: 5 minutes
Strategy: Decide quickly, you can always change

**Type 2: Semi-Reversible Decisions (Medium Effort)**
Examples: Database choice, backend framework, deployment strategy, build vs buy
Cost of wrong choice: 2-4 weeks of rework
Time to decide: 1-2 hours
Strategy: Decide based on your constraints

**Type 3: Irreversible Decisions (Very Hard to Change)**
Examples: Target market, core product philosophy, tech stack at scale
Cost of wrong choice: 6-12 months of lost progress
Time to decide: 1-2 weeks of research + user interviews
Strategy: Decide slowly, with lots of user input`
                },
                {
                    heading: 'Decision-Making Framework',
                    content: `**Step 1: Identify the Decision Type**
Ask: "If I choose wrong, how much time will I lose?"
<1 week → Type 1 (decide in 5 min)
1-4 weeks → Type 2 (decide in 1-2 hours)
>4 weeks → Type 3 (decide in 1-2 weeks)

**Step 2: Define Your Constraints**
Example: Should I use Next.js or Django?
• I know JavaScript better (skill constraint)
• I have 4 weeks to MVP (time constraint)
• I need offline-first (feature constraint)
• Budget < $100/month (cost constraint)
• 100-1000 users in year 1 (scale constraint)

Which solution fits best? Make that choice.

**Step 3: Check Against Product Philosophy**
Does this decision align with your stated principles?`
                },
                {
                    heading: 'The Psychology of Technical Perfectionism',
                    content: `The biggest productivity killer for solo founders is **perfectionism**.

**The Perfectionism Trap:**
Phase 1: "I'm going to build the most beautiful codebase" → 3 days on one component
Phase 2: Users don't care about clean code, you're falling behind
Phase 3: Code is messy AND you keep adding to it, changes take 3x longer

**The Better Approach: "Good Enough" Engineering**

**Tier 1: MVP Code (0-3 months)**
What matters: Works, solves the problem
Code standard: "If it works, ship it"
Refactoring: Zero
Time spent: 60% feature, 40% bugs

**Tier 2: PMF Code (3-12 months)**
What matters: Stable, team can read it
Code standard: "Works reliably, can be understood"
Refactoring: 20% of time
Time spent: 70% feature, 20% bugs, 10% refactor

**Tier 3: Scale Code (12+ months)**
What matters: Performant, maintainable
Code standard: "Production ready, handles 10x load"
Refactoring: 30% of time`
                },
                {
                    heading: 'The 70% Rule',
                    content: `Most decisions won't have perfect information. You have to decide with 70% information. This is normal.

**The Rule:**
• Don't wait for 100% information (it never comes)
• Don't decide at 50% (you're just guessing)
• Make decision when you have 70%

**Example: Should I add feature X?**
At 50%: 2 users asked for it → Wait for more data
At 70%: 10 users asked, 5 more mentioned similar pain, philosophy says it's in scope → Build it
At 100%: You don't have this → Don't wait

**How to get from 50% to 70%:**
• Talk to 3 more users (30 min)
• Check your analytics (15 min)
• Sketch quick implementation (30 min)
Total: 1.5 hours of research vs weeks of guessing`
                },
                {
                    heading: 'Decision Management for Sanity',
                    content: `With 100+ decisions per day, you'll burn out if you treat them all equally.

**Decision Batching:**
Monday morning (30 min): Architecture decisions
Wednesday morning (1 hour): Feature decisions
Friday afternoon (30 min): Business/growth decisions

**Decision Defaults (faster decisions, consistent direction):**
• Framework question? → Use what you know best
• Should I optimize? → Only after users complain
• Should I add feature X? → No, unless 3+ users ask
• Should I refactor? → No, unless it blocks new feature
• Should I hire? → No, unless preventing growth
• Which tool? → Free tier first, pay when you hit limit`
                }
            ]
        },
        examples: [
            {
                title: 'Framework Decision Example',
                description: 'Choosing between Next.js and Django. Constraints: know JavaScript better, 4 weeks to MVP, need offline-first, budget < $100/month, 100-1000 users year 1. Decision: Next.js (fits constraints despite offline-first being harder) with offline-first library added later.',
                lesson: 'Let your constraints determine the right answer, not abstract "best practices."'
            },
            {
                title: 'Database Decision Example',
                description: 'PostgreSQL vs MongoDB vs Firebase. Constraint: ship quickly, scale to 1000s. Decision: PostgreSQL (Supabase) - known SQL, $50-100/month, scales to 100K users easily, can migrate later.',
                lesson: 'Semi-reversible decisions deserve 1-2 hours of thought, not days of analysis.'
            }
        ],
        keyTakeaways: [
            'Three types of decisions need different time investments—reversible (5 min), semi-reversible (1-2 hours), irreversible (1-2 weeks)',
            'Always identify your constraints first—time, money, skill, users, scale determine the right answer',
            'Perfectionism kills startups—MVP code should work, not be beautiful',
            'Use the 70% rule—decide at 70% information, not 50% or 100%',
            'Batch decisions, don\'t scatter them—protect your deep work time',
            'Set decision defaults—faster decisions, fewer random changes, consistent direction'
        ],
        project: {
            title: 'Decision Framework Document',
            description: 'Create your personal decision-making framework.',
            features: [
                'List your top 5 constraints (time, money, skill, etc.)',
                'Define your decision defaults for common choices',
                'Create decision batching schedule for your week',
                'Identify 3 irreversible decisions you need to make carefully',
                'Practice the framework on one real decision'
            ],
            successCriteria: [
                'Constraints document completed',
                'Decision defaults list with 5+ defaults',
                'Weekly decision schedule created',
                'One decision documented using the framework'
            ]
        },
        tools: ['Notion', 'Linear', 'Miro', 'Whimsical']
    },

    // Chapter 5: Ethics & Responsibility
    'ch-5-ethics': {
        id: 'ch-5-ethics',
        number: '5',
        title: 'Ethics & Responsibility',
        subtitle: 'Building Products Your Users Can Trust',
        duration: '4 hours',
        type: 'principles',
        theory: {
            title: 'Why Ethics Matter for Solo Founders',
            sections: [
                {
                    heading: 'The Trust Equation',
                    content: `As a solo founder, your greatest asset is **trust**. Users try your product if friends recommend it. Users pay money if they trust you. Users stay if they believe you care.

**The Trust Equation:**
User trust = (1 if transparency) × (1 if data safety) × (1 if keeps promises)

If any factor = 0, trust = 0

You can have:
• Great product, secret algorithms, broken trust → Users leave
• Mediocre product, full transparency, kept promises → Users forgive and stay
• Mediocre product, data breach, broken promises → Dead product

For solo founders: Trust is your moat. Protect it.`
                },
                {
                    heading: 'Data Privacy: The Non-Negotiable Minimum',
                    content: `If your product handles any user data, you must protect it. Not optional.

**The Bare Minimum:**
1. **Encryption in transit** - Use HTTPS, not HTTP (free with most hosts)
2. **Encryption at rest** - Passwords use bcrypt/Argon2 (never plaintext)
3. **Access control** - Users can only see their own data, implement row-level security
4. **Data deletion** - Users can delete their data, actually delete it
5. **Breach notification** - If breached, tell users within 48 hours

**What founders skip (and shouldn't):**
• HTTPS (automatic with Vercel, Supabase)
• Password encryption (criminal mistake to skip)
• Backend authorization checks
• Keeping data "just in case"
• Being honest about breaches`
                },
                {
                    heading: 'Transparent Communication',
                    content: `Users don't expect you to be perfect. They expect you to be honest.

**What to Be Transparent About:**

**1. Bugs and Issues**
❌ Don't: Hide bugs, pretend they don't exist, blame users
✅ Do: "We found a bug affecting X% of users. Fix expected Thursday. Workaround: do Y."

**2. Limitations**
❌ Don't: Say product does X when it sort of does but not really
✅ Do: "Handles up to 1000 invoices/month reliably. For more, contact us."

**3. Roadmap**
❌ Don't: Promise features then never deliver
✅ Do: Share roadmap but note "priorities may change based on feedback"

**4. Pricing**
❌ Don't: Hidden fees, surprise price changes
✅ Do: Clear pricing shown before payment, email before changes`
                },
                {
                    heading: 'The Accountability Framework',
                    content: `You will mess up. You'll ship a bug that deletes user data. You'll accidentally charge someone twice. How you handle it determines if you keep the user.

**Step 1: Acknowledge (today)**
"We made a mistake. We're sorry. Here's what happened: [specific facts]"
Don't: Make excuses, blame users, minimize

**Step 2: Fix (within 48 hours)**
"Here's what we did to fix it: [specific actions]"
Don't: Say you'll fix and disappear, partially fix

**Step 3: Compensate (if user was harmed)**
"This caused you [harm]. We're providing [compensation]"
Examples: Data loss → Free month, Double charge → Full refund + credit

**Step 4: Prevent (within 1 week)**
"Here's what we changed to prevent this: [technical improvements]"
Don't: Say "we'll be more careful" (vague), make the same mistake twice`
                },
                {
                    heading: 'Ethical Monetization',
                    content: `Being ethical also means making money. You're not a charity.

**What matters:**
• Are you providing value worth the price? (Yes = ethical)
• Are you helping users achieve their goals? (Yes = ethical)
• Are you being honest about what you're charging for? (Yes = ethical)

**Pricing Strategies Assessment:**
• Freemium (free tier + paid features) → Ethical if free tier provides real value
• Free trial then must pay → Ethical if trial is genuine, not crippled
• Feature gating → Ethical if clear about limits upfront
• Bait and switch ("free" but actually paywall) → Unethical + bad business`
                }
            ]
        },
        examples: [
            {
                title: 'Data Breach Response - Bad vs Good',
                description: 'Bad: Hide breach, quietly fix, users notice Day 3, news article Day 5, you tell users Day 10 (too late), product dead Day 60. Good: Discover Day 1, notify all users Day 2 with full explanation, users appreciate honesty, some leave but many stay, reputation intact.',
                lesson: 'Users forgive honesty. They never forgive cover-ups.'
            },
            {
                title: 'Handling Double-Charge Mistake',
                description: 'Using accountability framework: Acknowledge ("We charged you twice, we\'re sorry"), Fix (process refund same day), Compensate (refund + one month free), Prevent (added idempotency checks to payment system).',
                lesson: 'Following the framework turns frustrated users into loyal advocates.'
            }
        ],
        keyTakeaways: [
            'Trust is your only moat as a solo founder—lose it once, you lose everything',
            'Data privacy is non-negotiable—encryption, access control, deletion rights, breach notification',
            'Transparency builds loyalty—be honest about bugs, limitations, roadmap, pricing',
            'Make money ethically—charge for value, be clear about what you\'re charging for',
            'Accountability framework fixes mistakes—Acknowledge → Fix → Compensate → Prevent',
            'Compliance matters—privacy policy, data handling, tax registration'
        ],
        project: {
            title: 'Trust & Compliance Checklist',
            description: 'Create your ethics and compliance foundation.',
            features: [
                'Implement HTTPS and password encryption',
                'Create privacy policy for your product',
                'Document your breach notification process',
                'Create refund policy and display it',
                'Set up contact/support information'
            ],
            successCriteria: [
                'HTTPS verified working',
                'Privacy policy published on website',
                'Breach notification template created',
                'Refund policy documented and visible',
                'Support contact information accessible'
            ]
        },
        tools: ['Termly', 'Iubenda', 'Have I Been Pwned', 'SSL Labs']
    },

    // Chapter 6: Frontend Architecture
    'ch-6-frontend': {
        id: 'ch-6-frontend',
        number: '6',
        title: 'Frontend Architecture',
        subtitle: 'Building Scalable, User-Friendly Interfaces',
        duration: '10 hours',
        type: 'technical',
        theory: {
            title: 'What Frontend Architecture Actually Means',
            sections: [
                {
                    heading: 'Why Architecture Matters',
                    content: `Frontend architecture is the set of decisions about how your code is organized to make it easy to build, change, and scale.

**Bad architecture:**
• 2000 lines in one file
• Adding a feature means changing 10 places
• You're afraid to refactor
• Bugs appear in unexpected places
→ You stop shipping, features slow down, users leave

**Good architecture:**
• Each feature in its own folder
• Adding a feature = new folder with a few files
• Refactoring a feature is one folder
• Bugs are isolated to one feature
→ You ship fast, features are reliable, users stay

In months 1-3, you won't notice bad architecture. By month 6, you're at half speed. By month 12, you want to rewrite everything.`
                },
                {
                    heading: 'The Solo Founder\'s Frontend Stack (2026)',
                    content: `**Recommended for solo founders:**

**1. Next.js (TypeScript)**
Pro: Full-stack in one language, great defaults, fast
Con: Opinionated, steeper learning curve
Best for: Server-driven apps, real-time features
Time to ship: Fastest (2 weeks to MVP)

**2. SvelteKit (TypeScript)**
Pro: Elegant syntax, small bundle size
Con: Smaller community, fewer libraries
Best for: High-performance, animation-heavy apps
Time to ship: Fast (3 weeks to MVP)

**3. React + Vite (standalone)**
Pro: Flexible, huge ecosystem
Con: More setup, need separate backend
Time to ship: Medium (3-4 weeks to MVP)

**Not recommended:** Vue.js (smaller ecosystem), Angular (overkill), Remix (newer, smaller community), Astro (for content sites, not apps)`
                },
                {
                    heading: 'The Golden Folder Structure',
                    content: `Your folder structure should tell you what your app does:

project-root/
├── src/
│   ├── app/                    # Pages and routing
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Home
│   │   ├── dashboard/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── components/             # Reusable UI
│   │   ├── common/            # Used everywhere
│   │   ├── dashboard/         # Dashboard-specific
│   │   └── forms/             # Form components
│   │
│   ├── lib/                    # Utilities, API client
│   ├── hooks/                  # Custom React hooks
│   ├── styles/                 # Global styles
│   ├── types/                  # TypeScript types
│   └── config/                 # Configuration
│
├── public/                     # Static files
└── .env.local                  # Environment variables`
                },
                {
                    heading: 'State Management: Keep It Simple',
                    content: `Beginners over-engineer state management. You don't need Redux. Not yet.

**Phase 1: MVP (0-3 months)**
Tool: React Context + useState
How: useState for component state, Context for global (auth, theme)
Why: No dependencies, fast, good enough for 100K users

**Phase 2: PMF (3-12 months)**
Tool: TanStack Query + Context
How: TanStack Query for server state, Context for app state
Why: Caching, background refetching, handles errors

**Phase 3: Scale (12+ months)**
Option A: Stick with TanStack Query + Context (many apps never need more)
Option B: Add Zustand for complex app state
Option C: Add Redux if you have 5+ engineers

For solo founders: 99% stay with TanStack Query + Context`
                },
                {
                    heading: 'Common Frontend Patterns',
                    content: `**Pattern 1: Form Handling**
Use React Hook Form (lightweight, performant)
Time saved: 3-4 hours vs building own validation

**Pattern 2: Data Tables**
Use TanStack Table for 100-1000 rows with sorting, filtering, pagination
Time saved: 1-2 weeks vs custom table

**Pattern 3: Real-Time Updates**
For solo founders: Use TanStack Query + polling (refetch every N seconds)
Upgrade to WebSockets only when polling causes problems

**Performance Priority:**
1. Measure (Lighthouse, 1 hour)
2. Images (optimize, lazy load, 2 hours)
3. JavaScript (code splitting, remove unused deps, 2-4 hours)
4. Advanced (only if necessary)`
                },
                {
                    heading: 'Design Systems: Don\'t Over-Engineer',
                    content: `**Phase 1: Use Existing (0-3 months)**
Choose ONE component library and use as-is:
• shadcn/ui (recommended, Radix + Tailwind)
• Material-UI (comprehensive)
• Chakra UI (accessible)

Cost: Free. Time: 30 minutes setup. Result: Beautiful app in days.

**Phase 2: Customize (3-12 months)**
Change colors, spacing, maybe 1-2 custom components.
Don't: Rebuild all components, change architecture

**Phase 3: Build Custom (12+ months, if needed)**
Only if: 50K+ users, specific design needs, time to maintain
Even then: Extract from shadcn, don't rebuild from scratch`
                }
            ]
        },
        examples: [
            {
                title: 'Form with React Hook Form',
                description: 'Invoice form using useForm hook with register for field binding, handleSubmit for submission, and errors for validation. Handles required fields, min values, and async submission cleanly.',
                lesson: 'Use proven libraries for complex patterns—saves 3-4 hours per form.'
            },
            {
                title: 'Real-Time with Polling',
                description: 'Instead of complex WebSocket setup, use TanStack Query with refetchInterval: 5000. Simple, works, good enough for most apps until scale requires upgrade.',
                lesson: 'Simple solutions that work beat complex solutions that might work better.'
            }
        ],
        keyTakeaways: [
            'Frontend architecture is about productivity, not perfection—good architecture = fast shipping',
            'Use proven stacks—Next.js for full-stack, SvelteKit for elegant, React+Vite for flexibility',
            'Folder structure tells your story—Pages, Components, Lib, Hooks, Types, Config',
            'Keep state management simple—Context + TanStack Query handles 99% of cases',
            'Use libraries for complex patterns—React Hook Form, TanStack Table save weeks',
            'Design systems grow with product—start with existing, customize later, build custom only at scale'
        ],
        project: {
            title: 'Frontend Architecture Setup',
            description: 'Set up a production-ready frontend architecture.',
            features: [
                'Initialize Next.js with TypeScript',
                'Set up folder structure following the golden pattern',
                'Add shadcn/ui component library',
                'Implement authentication context',
                'Create first form with React Hook Form'
            ],
            successCriteria: [
                'Project runs with npm run dev',
                'Folder structure matches golden pattern',
                'At least 3 shadcn components integrated',
                'Auth context provides user state',
                'Form validates and submits correctly'
            ]
        },
        tools: ['Next.js', 'TypeScript', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Tailwind CSS']
    },

    // Chapter 7: Backend Systems Design
    'ch-7-backend': {
        id: 'ch-7-backend',
        number: '7',
        title: 'Backend Systems Design',
        subtitle: 'Building Reliable APIs That Scale',
        duration: '12 hours',
        type: 'technical',
        theory: {
            title: 'The Backend Architecture Problem',
            sections: [
                {
                    heading: 'What Your Backend Needs',
                    content: `As a solo founder, your backend needs to:
1. Work reliably (users depend on it)
2. Scale to 10K→100K users without major rewrites
3. Be easy to understand (so you don't lose 2 days debugging)
4. Not require a DevOps expert (that's you, and you have no time)

**The Three Phases of Backend Architecture:**

**Phase 1: MVP (0-3 months)**
• 1 monolithic backend (one file, one database)
• Handles: Auth, payments, core features
• Deployment: Single instance
• Uptime: 95% (good enough)
• DevOps effort: 1 hour/week

**Phase 2: PMF (3-12 months)**
• Backend split into logical services (organization, not microservices)
• 1-2 main databases
• Multiple instances with load balancing
• Uptime: 99%
• DevOps effort: 5-10 hours/week

**Phase 3: Scale (12+ months)**
• Might need: Multiple services, caching, async workers
• Might need: Read replicas or sharding
• Uptime: 99.9%
• This is when you hire

**Spend 90% of time in Phase 1 and 2.** Don't jump to Phase 3 until you must.`
                },
                {
                    heading: 'The Solo Founder\'s Backend Stack',
                    content: `**Option 1: Next.js API Routes (Recommended for JS developers)**
Pro: Same language as frontend, scales to 100K, zero DevOps
Con: Limited to Node.js runtime
Best for: Full-stack in one language, quick iteration

Architecture:
app/api/
├── auth/login/route.ts
├── invoices/route.ts
├── invoices/[id]/route.ts
└── payments/webhook/route.ts

**Option 2: Python + FastAPI (Complex logic)**
Pro: Excellent for business logic, great libraries
Con: Different language than frontend, deploy separately
Best for: Data processing, complex calculations

**Option 3: Go (Extreme performance)**
Pro: Blazing fast, single binary deployment
Con: Steeper learning curve, smaller ecosystem
Recommendation: Skip for MVP. Use only at specific performance limits.`
                },
                {
                    heading: 'RESTful API Design Pattern',
                    content: `Every endpoint follows consistent pattern:

GET    /api/[resource]         # List all
POST   /api/[resource]         # Create one
GET    /api/[resource]/[id]    # Get one
PATCH  /api/[resource]/[id]    # Update one
DELETE /api/[resource]/[id]    # Delete one

**Example: Invoices**
GET    /api/invoices           # List my invoices
POST   /api/invoices           # Create invoice
GET    /api/invoices/123       # Get invoice #123
PATCH  /api/invoices/123       # Update invoice #123
DELETE /api/invoices/123       # Delete invoice #123

**Common Mistakes:**
❌ GET /api/invoices, POST /api/createinvoice, PUT /api/update_invoice
✅ Consistent verbs and paths

❌ POST /api/invoices/sendandbill (what does this do?)
✅ POST /api/invoices, POST /api/invoices/123/send, POST /api/invoices/123/bill`
                },
                {
                    heading: 'Authentication & Authorization',
                    content: `Most security breaches come from auth bugs. Get this right from day 1.

**Phase 1: Use a Service (Recommended)**
Don't build your own auth in MVP. Use Supabase Auth, Auth0, or Firebase Auth.
Cost: Free tier covers 50K users
Benefits: No password storage bugs, no session bugs, handles 2FA

**Phase 2: Add Fine-Grained Authorization**
Pattern: Role-based access control (RBAC)
• Users have roles (admin, user, viewer)
• Roles have permissions (read, write, delete)
• Check permissions on each endpoint

// Check permission
const canDelete = hasPermission(user, 'delete_invoice')
if (!canDelete) return forbidden()

// Or use middleware
if (path.startsWith('/api/admin') && user.role !== 'admin') {
    return unauthorized()
}`
                },
                {
                    heading: 'Database Design: Start Simple',
                    content: `The biggest mistake: over-normalizing databases.

**Phase 1: Simple Schema (MVP)**
Keep it simple. 3-5 tables is normal.

Example: Invoicing app
• users (id, email, name, password_hash, created_at)
• invoices (id, user_id, customer_name, amount, due_date, status, created_at)
• invoice_items (id, invoice_id, description, quantity, unit_price)
• payments (id, invoice_id, amount, payment_method, status)

Index strategy for MVP:
• Index user_id on invoices (fast lookup)
• Index created_at on invoices (fast time filtering)
• That's it.

**Phase 2: Optimize When Needed**
By month 6, you'll see what queries are slow. Add indexes there.
Don't guess about performance. Measure first, optimize second.

❌ "I might need to search by X" → Add index
✅ "Users complaining about slow X searches" → Add index`
                },
                {
                    heading: 'Error Handling: Be Helpful',
                    content: `Users will make mistakes. Errors will happen. How you handle them determines trust.

**Bad error handling:**
if (!invoice) {
    return { error: 'Error' }  // What error?
}

**Good error handling:**
if (!invoice) {
    return {
        error: 'invoice_not_found',
        message: 'Invoice #123 not found. Did you mean #456?',
        statusCode: 404
    }
}

**Even better - help users:**
if (user.remaining_storage < file_size) {
    return {
        error: 'storage_exceeded',
        message: 'You have 2 GB left. This file is 3 GB.',
        suggestion: 'Delete some old files or upgrade your plan',
        statusCode: 402
    }
}

Pattern: Identify error → Explain what went wrong → Suggest how to fix`
                }
            ]
        },
        examples: [
            {
                title: 'Next.js API Endpoint',
                description: 'GET and POST handlers for /api/invoices. Both check authentication first with getAuth(req), return 401 if unauthorized, then fetch or create invoices using service layer.',
                lesson: 'Consistent pattern across all endpoints makes code predictable and maintainable.'
            },
            {
                title: 'Simple Database Schema',
                description: '4 tables (users, invoices, invoice_items, payments) with proper foreign keys and only essential indexes. No premature optimization, just what\'s needed to work.',
                lesson: 'Start simple—you can add complexity when you have data showing what\'s slow.'
            }
        ],
        keyTakeaways: [
            'Start with a monolithic backend—one app, one database, scales to 100K users easily',
            'Pick a proven stack—Next.js for JavaScript, FastAPI for Python, Go only for extreme performance',
            'Use RESTful API design—GET/POST/PATCH/DELETE, consistent across all endpoints',
            'Don\'t build authentication—use Supabase, Auth0, or Firebase Auth',
            'Start with simple database schema—3-5 tables for MVP, add indexes only when you measure slow queries',
            'Error handling is user experience—errors should be specific and helpful'
        ],
        project: {
            title: 'Backend API Setup',
            description: 'Build a production-ready backend API.',
            features: [
                'Set up Next.js API routes or FastAPI',
                'Implement auth using Supabase Auth',
                'Create CRUD endpoints for one resource',
                'Design simple database schema',
                'Add proper error handling with helpful messages'
            ],
            successCriteria: [
                'API responds to all CRUD operations',
                'Authentication protects private endpoints',
                'Database schema created and seeded',
                'Error responses include code, message, and suggestion',
                'API tested with Postman or similar'
            ]
        },
        tools: ['Next.js API', 'Supabase', 'PostgreSQL', 'Prisma', 'Postman', 'Thunder Client']
    },

    // Chapter 8: Database Mastery
    'ch-8-database': {
        id: 'ch-8-database',
        number: '8',
        title: 'Database Mastery',
        subtitle: 'From Simple to Scalable Databases',
        duration: '8 hours',
        type: 'technical',
        theory: {
            title: 'The Database Evolution for Solo Founders',
            sections: [
                {
                    heading: 'What Your Database Needs',
                    content: `Your database is the source of truth for your product. Get it wrong, and you lose data. Get it right, and it scales to millions of users.

As a solo founder, your database needs to:
1. **Not lose data** (most important)
2. **Be queryable** (fast lookups)
3. **Scale gradually** (100 users → 100K users)
4. **Require minimal maintenance** (you don't have a DBA)`
                },
                {
                    heading: 'The Three Database Phases',
                    content: `**Phase 1: MVP (0-3 months)**
├─ Single PostgreSQL database
├─ Simple schema (3-5 tables)
├─ No optimization (it's fast enough)
├─ Managed service (Supabase, Railway)
└─ DevOps: 0 hours/week

**Phase 2: PMF (3-12 months)**
├─ Same PostgreSQL database
├─ Growing schema (10-20 tables)
├─ Selective indexing (based on actual slow queries)
├─ Query optimization (identify N+1 problems)
└─ DevOps: 2-4 hours/week

**Phase 3: Scale (12+ months)**
├─ Might need: Read replicas, caching layer (Redis)
├─ Schema: 30-50 tables, complex relationships
├─ Indexing: Comprehensive strategy
└─ DevOps: 10+ hours/week (time to hire)`
                },
                {
                    heading: 'Common Database Mistakes',
                    content: `**Mistake 1: N+1 Queries**
Problem: Fetching related data inefficiently
Wrong: Loop through orders, fetch items for each (100 queries)
Right: Use JOIN to fetch all at once (1 query)

**Mistake 2: Missing Indexes**
Problem: Queries scan entire table instead of using index
Solution: Add indexes on frequently filtered columns
But only after you see slow queries—don't guess

**Mistake 3: Unnormalized Data**
Problem: Duplicate data, hard to update
Solution: Separate tables with foreign keys
One source of truth per piece of data`
                },
                {
                    heading: 'Query Optimization Timeline',
                    content: `**Month 1-3: Don't optimize**
├─ Focus on shipping features
├─ Database is fast at 1000 rows anyway
└─ Optimization premature

**Month 3-6: Monitor and identify slow queries**
├─ Turn on slow query logging (>100ms)
├─ See what's actually slow
└─ Optimize only the slow queries

**Month 6-12: Systematic optimization**
├─ Add caching (Redis) for expensive queries
├─ Denormalize specific tables (if you have data)
├─ Add read replicas (if you have money)`
                },
                {
                    heading: 'Backups: Your Insurance Policy',
                    content: `Your database is your product. Losing it = losing the business.

**MVP Phase:**
├─ Automatic daily backups (managed service handles this)
├─ 7-day retention (enough for most issues)
└─ Cost: Included (Supabase, Railway)

**PMF Phase:**
├─ Daily backups (automated)
├─ 30-day retention
├─ Geographic redundancy
└─ Monthly restoration test (verify backups work)

**Rule:** Test restoring from backup monthly. Backups you haven't tested aren't real backups.`
                }
            ]
        },
        examples: [
            {
                title: 'E-Commerce Schema Example',
                description: 'Users, Products, Orders, Order Items—4 core tables with proper foreign keys. Users have many products and orders, orders have many items. Indexes on user_id, created_at for common queries.',
                lesson: 'Simple schema that handles 95% of e-commerce needs. Add complexity later when you have actual performance data.'
            },
            {
                title: 'N+1 Query Fix',
                description: 'Before: 1 query for orders + 100 queries for items = 101 queries (slow). After: 1 query with LEFT JOIN = 1 query (fast). Same result, 100x fewer database calls.',
                lesson: 'Use JOINs for related data. Most ORMs have "eager loading" to prevent N+1 automatically.'
            }
        ],
        keyTakeaways: [
            'Use managed PostgreSQL (Supabase, Railway)—zero DevOps, automatic backups, easy scaling',
            'Start with simple schema—5 tables for MVP is normal',
            'Avoid N+1 queries—use JOINs to fetch related data',
            'Index only after profiling—don\'t guess what\'s slow',
            'Backups are non-negotiable—test restores monthly',
            'Normalize data by default—denormalize only with performance data'
        ],
        project: {
            title: 'Design Your Database Schema',
            description: 'Create a production-ready database schema for your application.',
            features: [
                'Design 5-7 core tables with proper relationships',
                'Define foreign keys and cascade rules',
                'Add indexes for common query patterns',
                'Set up automated backups',
                'Write 3 complex queries with JOINs'
            ],
            successCriteria: [
                'Schema diagram completed with relationships',
                'Tables created in Supabase/Railway',
                'Indexes added for foreign keys and timestamps',
                'Backup schedule configured',
                'Complex queries execute under 100ms'
            ]
        },
        tools: ['PostgreSQL', 'Supabase', 'Railway', 'Prisma', 'DataGrip']
    },

    // Chapter 9: DevOps & Infrastructure
    'ch-9-devops': {
        id: 'ch-9-devops',
        number: '9',
        title: 'DevOps & Infrastructure',
        subtitle: 'From Laptop to Production Without the Pain',
        duration: '6 hours',
        type: 'technical',
        theory: {
            title: 'What DevOps Actually Means (For Solo Founders)',
            sections: [
                {
                    heading: 'The DevOps Timeline',
                    content: `DevOps sounds scary. It's not. It's just: "How do you get your code from laptop to users' devices?"

For solo founders: **You want zero DevOps**. Use services that handle it for you.

**Phase 1: MVP (0-3 months)**
├─ Laptop → Git → Deployed to production automatically
├─ One-click deployments (Vercel, Railway)
├─ DevOps time: 0 hours
└─ Cost: Free-$30/month

**Phase 2: PMF (3-12 months)**
├─ Multiple environments (staging, production)
├─ Automated tests before deployment
├─ Monitoring and alerts (basic)
└─ DevOps time: 2-4 hours/week

**Phase 3: Scale (12+ months)**
├─ Multiple regions
├─ Database replication
├─ Advanced monitoring and alerting
└─ DevOps time: 20+ hours/week (hire someone)`
                },
                {
                    heading: 'Vercel: Recommended for Full-Stack',
                    content: `**What you get:**
✅ Git push → Automatic deployment
✅ Preview deployments (test before production)
✅ Automatic scaling
✅ Global CDN (fast for users everywhere)
✅ Automatic HTTPS
✅ Serverless functions (your backend)

**Cost:**
├─ Free tier: Covers MVP completely
├─ Hobby plan: $20/month (covers PMF)

**Setup time:** 5 minutes

**How it works:**
1. Push code to GitHub
2. Vercel automatically builds and deploys
3. Preview URL appears (test before production)
4. Merge to main → Goes live automatically
5. That's it. Zero DevOps needed.`
                },
                {
                    heading: 'Railway: Recommended for Flexibility',
                    content: `**What you get:**
✅ Deploy anything (Next.js, Python, Go, Docker)
✅ PostgreSQL included
✅ Automatic scaling
✅ Environment isolation (dev/staging/production)
✅ Zero-downtime deployments

**Cost:**
├─ Pay as you go ($5 monthly minimum)
├─ MVP: $20-40/month

**Setup time:** 10 minutes

Similar to Vercel, but more flexible for non-JavaScript backends.`
                },
                {
                    heading: 'Environment Variables & Secrets',
                    content: `Your app has secrets: Database password, API keys (Stripe, SendGrid), JWT secret.

**Never commit these to GitHub.**

**Step 1:** Add to .env.local (not in Git)
STRIPE_SECRET_KEY=sk_test_...
DATABASE_URL=postgres://user:pass@host/db

**Step 2:** .gitignore prevents committing
.env.local
.env.*.local

**Step 3:** In production, set via platform
Vercel/Railway dashboard: Project Settings → Environment Variables

Your app reads from process.env:
const stripeKey = process.env.STRIPE_SECRET_KEY`
                },
                {
                    heading: 'Monitoring: Know When Things Break',
                    content: `**What to Monitor (MVP):**

**1. Is the site up?**
└─ Simple check every 5 minutes
└─ Tool: Better Uptime (free tier)

**2. What's the error rate?**
└─ Track 5xx errors
└─ Alert if > 1% of requests
└─ Tool: Sentry (free for 5K errors/month)

**3. How fast is it?**
└─ Track page load time
└─ Alert if > 3 seconds
└─ Tool: Vercel Analytics (built-in)

Setup time: 30 minutes
Cost: Free`
                }
            ]
        },
        examples: [
            {
                title: 'GitHub Workflow Example',
                description: 'git add . → git commit → git push → Vercel automatically checks code, runs tests, builds app, deploys to preview URL. Tests pass? Merge to main → automatic production deployment.',
                lesson: 'Zero DevOps needed. The platform handles everything.'
            },
            {
                title: 'Database Migration Pattern',
                description: 'Migration file: CREATE TABLE invoices (...). On app startup, run pending migrations. Dev, staging, and production all stay in sync automatically.',
                lesson: 'Never run raw SQL on production. Always test migrations on staging first.'
            }
        ],
        keyTakeaways: [
            'Use managed services (Vercel or Railway)—zero DevOps for MVP and PMF',
            'Set up in 5-10 minutes—connect GitHub, configure environment variables, done',
            'Never commit secrets to Git—use .gitignore and platform dashboard',
            'Test migrations on staging first—always have rollback plan',
            'Monitor the essentials—uptime, error rate, performance',
            'Don\'t optimize infrastructure until you need to—Vercel/Railway scales to 100K users'
        ],
        project: {
            title: 'Production Deployment Setup',
            description: 'Deploy your application to production with proper DevOps practices.',
            features: [
                'Connect GitHub to Vercel or Railway',
                'Configure environment variables',
                'Set up staging environment',
                'Configure uptime monitoring',
                'Set up error tracking with Sentry'
            ],
            successCriteria: [
                'App deploys automatically on git push',
                'Staging URL works for testing',
                'Production URL is live',
                'Environment variables configured securely',
                'Monitoring alerts configured'
            ]
        },
        tools: ['Vercel', 'Railway', 'GitHub', 'Sentry', 'Better Uptime']
    },

    // Chapter 10: Security by Design
    'ch-10-security': {
        id: 'ch-10-security',
        number: '10',
        title: 'Security by Design',
        subtitle: 'Building Products Users Can Trust',
        duration: '7 hours',
        type: 'technical',
        theory: {
            title: 'The Security Mindset',
            sections: [
                {
                    heading: 'Security Priority Matrix',
                    content: `Security is not a feature. It's a responsibility. One breach loses users forever.

But security is not "implement everything." It's "implement the right things based on risk."

**CRITICAL:**
├─ Data breach (user info stolen) → Encrypt everything
├─ Account takeover → Strong auth, 2FA
├─ Payment fraud → PCI compliance

**HIGH:**
├─ XSS attacks (inject code) → Input validation
├─ SQL injection → Parameterized queries
├─ DDoS attacks → Rate limiting

**MEDIUM:**
├─ Account enumeration → Don't reveal if email exists
├─ Brute force attacks → Rate limit login attempts

For MVP: Focus on CRITICAL and HIGH.
For PMF: Add MEDIUM.`
                },
                {
                    heading: 'Essential 1: HTTPS Everywhere',
                    content: `**Requirement:** All traffic encrypted

✅ Do:
- Enable HTTPS (automatic with Vercel/Railway)
- Redirect HTTP → HTTPS
- Set security headers

❌ Don't:
- Use HTTP for sensitive endpoints
- Accept unencrypted passwords

**Cost:** Free (included with deployment platform)
**Time:** 0 minutes (automatic)

**Verify:** Check URL starts with "https://" and click lock icon.`
                },
                {
                    heading: 'Essential 2: Input Validation',
                    content: `**Threat:** User enters malicious data that breaks your app

Example: User enters <script>alert('hacked')</script>

Without validation: Script runs for all users (XSS attack)
With validation: Reject or escape before storing/displaying

**Tools:**
- Use form validation library (React Hook Form, Zod)
- Always validate on backend, not just frontend
- Escape output before displaying

**Cost:** 1-2 hours to implement properly
**Time saved:** Prevents 80% of security issues`
                },
                {
                    heading: 'Essential 3: SQL Injection Prevention',
                    content: `**Threat:** User enters SQL code that modifies your database

❌ Never do this:
const query = \`SELECT * FROM users WHERE email = '\${email}'\`
→ If email = admin'-- → Breaks your security

✅ Always use parameterized queries:
const query = \`SELECT * FROM users WHERE email = $1\`
const user = await db.query(query, [email])
→ Database treats email as data, not code
→ Safe from SQL injection

**Cost:** 0 hours (use your ORM, it does this automatically)
**Tools:** Prisma, TypeORM, Supabase (all handle this)`
                },
                {
                    heading: 'Essential 4-6: Auth, Authorization, Dependencies',
                    content: `**Essential 4: Authentication**
Use Supabase Auth, Auth0, or Firebase Auth
→ All handle passwords, sessions, 2FA securely
→ Don't build your own

**Essential 5: Authorization**
User A shouldn't access User B's data
Always check: Is this user the resource owner?
→ SELECT * FROM invoices WHERE id = $1 AND user_id = $2

**Essential 6: Keep Dependencies Updated**
Old libraries have known vulnerabilities
Check monthly: npm outdated
Update: npm update
Test after updating: npm run test
Tools: Dependabot (automatic GitHub PRs)`
                }
            ]
        },
        examples: [
            {
                title: 'Authorization Check Pattern',
                description: 'GET /api/invoices/123 checks: Is this user the invoice owner? If no: Return 403 Forbidden. If yes: Return invoice. Simple check prevents data leaks.',
                lesson: 'Always check ownership before returning data. Never trust user input.'
            },
            {
                title: 'Security Checklist Before PMF',
                description: 'Data encrypted in transit (HTTPS), passwords hashed (bcrypt), user can only see their own data, no hardcoded secrets, rate limiting on login/payment.',
                lesson: 'Run through checklist with a friend developer. Most issues are caught with fresh eyes.'
            }
        ],
        keyTakeaways: [
            'Security is not optional—one breach loses all trust',
            'The six essentials: HTTPS, input validation, SQL injection prevention, auth, authorization, dependency updates',
            'Never commit secrets to Git—use environment variables',
            'Use managed services for auth—Supabase, Auth0, Firebase',
            'Have a backup and restore plan—test monthly',
            'Compliance grows with business—MVP: Privacy policy, PMF: Refund policy, Scale: SOC 2'
        ],
        project: {
            title: 'Security Audit & Implementation',
            description: 'Secure your application against common vulnerabilities.',
            features: [
                'Verify HTTPS is working with SSL Labs test',
                'Add input validation to all forms',
                'Ensure all database queries use parameterized queries',
                'Implement authorization checks on all endpoints',
                'Set up Dependabot for dependency updates'
            ],
            successCriteria: [
                'SSL Labs gives A+ rating',
                'All forms reject invalid input',
                'No raw SQL queries in codebase',
                'Users can only access their own data',
                'Dependabot PRs configured'
            ]
        },
        tools: ['Supabase Auth', 'Zod', 'Dependabot', 'SSL Labs', 'npm audit']
    },

    // Chapter 11: AI Integration
    'ch-11-ai': {
        id: 'ch-11-ai',
        number: '11',
        title: 'AI Integration & Smart Features',
        subtitle: 'Adding AI Without Becoming an ML Engineer',
        duration: '6 hours',
        type: 'technical',
        theory: {
            title: 'The AI Opportunity for Solo Founders',
            sections: [
                {
                    heading: 'Integrate, Don\'t Build',
                    content: `AI is no longer "futuristic." It's practical. You can add AI features to your product in weeks, not months.

Here's the truth: **You don't need to build AI. You need to integrate AI.**

Built: Training models from scratch (6+ months, $100K+)
Integrate: Using OpenAI, Anthropic, Google AI (weeks, $100-1000/month)

For solo founders: Always integrate, never build.`
                },
                {
                    heading: 'What AI Can Do For Your Product',
                    content: `**Use Case 1: Content Generation**
├─ Auto-write invoice descriptions
├─ Generate product titles from images
├─ Auto-reply to support emails
└─ Implementation time: 1-2 days

**Use Case 2: Data Processing**
├─ Extract structured data from documents
├─ Classify customer feedback
├─ Summarize long texts
└─ Implementation time: 1-2 days

**Use Case 3: Search & Recommendations**
├─ Semantic search (find similar products)
├─ Recommendations (users like you loved X)
└─ Implementation time: 2-3 days

**Use Case 4: Conversations**
├─ Customer support chatbot
├─ Onboarding bot
└─ Implementation time: 2-3 days`
                },
                {
                    heading: 'The AI Stack: OpenAI (Recommended)',
                    content: `**What you get:**
✅ GPT-4, GPT-3.5 (language understanding)
✅ DALL-E (image generation)
✅ Embeddings (semantic search)
✅ Most mature, best documented

**Cost:**
├─ GPT-4: $0.03 per 1K input tokens
├─ GPT-3.5: $0.50 per 1M tokens
├─ Example: Invoice description generation
   100 characters → ~25 tokens → $0.00012
   1000 descriptions/month → $0.12/month

**Setup time:** 15 minutes
**Example budget:** $50-200/month for typical MVP`
                },
                {
                    heading: 'Practical AI Patterns',
                    content: `**Pattern 1: Content Generation (With Safety)**
AI generates → Show to user → User edits/confirms → Save
Always have human in the loop initially

**Pattern 2: Semantic Search**
Convert products to embeddings (vectors)
Convert search query to embedding
Find closest vectors (most similar products)
Cost: $0.02 per 1M tokens (very cheap)

**Pattern 3: Classification**
Customer submits ticket
AI categorizes: billing, technical, feature-request
Route to right team automatically`
                },
                {
                    heading: 'Common AI Mistakes',
                    content: `**Mistake 1: Treating AI Output as Gospel**
❌ AI generates → Save to database
✅ AI generates → User reviews → Save

**Mistake 2: Over-Relying on AI**
Good: Generate first draft, categorize tickets, search
Bad: Auto-approve payments, make business decisions

**Mistake 3: Not Handling Cost**
Solution:
├─ Set up billing alerts (OpenAI dashboard)
├─ Implement rate limiting (max API calls/user)
├─ Cache responses (don't regenerate same content)
└─ Monitor costs weekly`
                }
            ]
        },
        examples: [
            {
                title: 'Invoice Description Generator',
                description: 'User enters product items, AI generates professional invoice description. User can edit before saving. Rate limited to 5 generations per user per day to control costs.',
                lesson: 'AI works great for drafts and suggestions. Always let users edit before finalizing.'
            },
            {
                title: 'Customer Support Classification',
                description: 'Ticket text goes to GPT-4 with prompt: "Classify into billing, technical, feature-request, or other." Response routes ticket to correct team automatically.',
                lesson: 'Simple classification saves hours of manual sorting per week.'
            }
        ],
        keyTakeaways: [
            'Integrate, don\'t build—use OpenAI, Claude, Google AI',
            'Start with simple use cases—content generation, classification, search',
            'Always have human in the loop—AI hallucinates (makes up facts)',
            'Cost is cheap, but monitor it—billing alerts, rate limits, caching',
            'Be honest about limitations—AI for drafts and suggestions, not critical decisions',
            'Don\'t use AI for real-time latency-critical features (adds 1-5 second delay)'
        ],
        project: {
            title: 'Add AI Feature to Your Product',
            description: 'Implement one AI-powered feature using OpenAI API.',
            features: [
                'Set up OpenAI API key in environment variables',
                'Implement content generation feature',
                'Add user review step before saving AI output',
                'Implement rate limiting per user',
                'Add cost monitoring and alerting'
            ],
            successCriteria: [
                'AI generates useful content',
                'User can edit before saving',
                'Rate limiting works (5 calls/day/user)',
                'Cost stays under $50/month',
                'API errors handled gracefully'
            ]
        },
        tools: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'Pinecone', 'Rate Limiter']
    },

    // Chapter 12: Design Logic for Engineers
    'ch-12-design': {
        id: 'ch-12-design',
        number: '12',
        title: 'Design Logic for Engineers',
        subtitle: 'Building Products That Don\'t Look Broken',
        duration: '5 hours',
        type: 'design',
        theory: {
            title: 'Design Is Not Decoration',
            sections: [
                {
                    heading: 'The Five Principles of Good Design',
                    content: `Most engineers think: "Design is how it looks"
Good designers know: "Design is how it works"

**Principle 1: Clarity**
├─ Users understand what to do without confusion
├─ One primary action per page
└─ Example: Payment page - ONE big button "Complete Payment"

**Principle 2: Consistency**
├─ Same patterns for similar tasks
├─ If delete uses red button, always use red for delete
└─ Button locations consistent across pages

**Principle 3: Feedback**
├─ User knows their action worked
├─ Button shows "Loading..." not silent delay
└─ Error messages explain what went wrong

**Principle 4: Efficiency**
├─ Fewer clicks to accomplish task
├─ Pre-fill known data
└─ Example: Don't make user re-enter email on payment page

**Principle 5: Constraint**
├─ Prevent mistakes before they happen
├─ Can't select invalid date
└─ Disable "Submit" button until form is valid`
                },
                {
                    heading: 'The Minimal Design System',
                    content: `Don't build a 200-component design system. Build a 10-component system and iterate.

**Tier 1: Typography**
├─ Heading (large, bold, dark)
├─ Body (regular, medium, readable)
└─ Monospace (for code, errors)

**Tier 2: Colors**
├─ Primary (your brand color)
├─ Danger (red, for destructive actions)
├─ Success (green, for confirmations)
└─ Neutral (gray, for inactive states)

**Tier 3: Components**
├─ Button (primary, secondary, danger)
├─ Input (text, email, password)
├─ Card (container for content)
├─ Alert (error, warning, success)
├─ Modal (confirmation dialogs)
└─ Form group (label + input + error)

**Tier 4: Spacing**
├─ Grid: 4px, 8px, 16px, 24px, 32px
└─ Never use random spacing like 13px or 27px`
                },
                {
                    heading: 'Layout Patterns',
                    content: `**Pattern 1: Sidebar Navigation**
[Sidebar | Content]
CSS: grid-template-columns: 250px 1fr
Use: Admin dashboards, app navigation

**Pattern 2: Card Grid**
[Card] [Card] [Card]
CSS: grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))
Use: Product listings, dashboard widgets

**Pattern 3: Modal Dialog**
[Dimmed background]
  [Modal box with close button]
Use: Confirmations, forms in limited space`
                },
                {
                    heading: 'Accessibility: Your Legal and Moral Obligation',
                    content: `**Level 1: Must-Have**
☐ Color contrast: 4.5:1 for normal text
☐ Keyboard navigation: Tab through all controls
☐ Screen reader: Use semantic HTML (button not div)
☐ Focus indicator: Clear border when tabbing
☐ Form labels: Every input has <label> connected

**Level 2: Should-Have**
☐ ARIA labels: aria-label="Close modal"
☐ Text alternatives: Alt text for images
☐ Readable fonts: 14px+ for body text

**Tools:**
- Lighthouse (Chrome, built-in)
- axe DevTools (free extension)
- WebAIM contrast checker`
                },
                {
                    heading: 'Common Design Mistakes',
                    content: `**Mistake 1: Too Many Colors**
❌ Rainbow mess, no hierarchy
✅ Primary, neutral, red, green - that's it
Rule: If you use more than 5 colors, you're designing wrong

**Mistake 2: Poor Touch Targets**
❌ Button is 20px square (too small to tap)
✅ Button is 44px × 44px minimum
Rule: Buttons should be 44px minimum

**Mistake 3: No Error Messages**
❌ Red border, no message ("What did I do wrong?")
✅ "Please enter a valid email address"
Always explain what went wrong`
                }
            ]
        },
        examples: [
            {
                title: 'Form Error Pattern',
                description: 'Input shows red border + error text below: "Please enter a valid email address". User immediately knows what to fix.',
                lesson: 'Error messages should be specific and actionable.'
            },
            {
                title: 'Dark Mode with CSS Variables',
                description: '--bg-primary, --text-primary defined in :root. [data-color-scheme="dark"] overrides to dark values. Toggle changes attribute, whole UI updates automatically.',
                lesson: 'CSS variables make theming simple. Add dark mode later when 20%+ users request it.'
            }
        ],
        keyTakeaways: [
            'Design is how it works, not how it looks—clarity, consistency, feedback, efficiency, constraint',
            'Build a minimal design system—10 components get you 80% of the way',
            'Use CSS variables for theming—easy to add dark mode later',
            'Accessibility is mandatory—color contrast, keyboard navigation, semantic HTML',
            'Avoid common mistakes—too many colors (use 3-5), small touch targets (44px minimum), no error messages'
        ],
        project: {
            title: 'Build Your Design System',
            description: 'Create a minimal, consistent design system for your application.',
            features: [
                'Define typography scale (heading, body, small)',
                'Create color palette (primary, danger, success, neutral)',
                'Build 6 core components (Button, Input, Card, Alert, Modal, Form)',
                'Implement consistent spacing (8px grid)',
                'Run accessibility audit with Lighthouse'
            ],
            successCriteria: [
                'Typography scale documented and applied',
                'Color palette consistent across app',
                'Components reusable and consistent',
                'Lighthouse accessibility score > 90',
                'All forms have proper labels and error messages'
            ]
        },
        tools: ['Figma', 'Tailwind CSS', 'Radix UI', 'Lighthouse', 'axe DevTools']
    },

    // Chapter 13: Product Thinking & GTM
    'ch-13-gtm': {
        id: 'ch-13-gtm',
        number: '13',
        title: 'Product Thinking & GTM',
        subtitle: 'From Building to Getting Users',
        duration: '8 hours',
        type: 'business',
        theory: {
            title: 'You Built It. Now What?',
            sections: [
                {
                    heading: 'The Three Growth Channels',
                    content: `Having a great product is not enough. You need users.

**Channel 1: Word-of-Mouth**
├─ User loves product → Tells 10 friends → 10 become 100
├─ Cost: Free (but you must earn it)
├─ Timeline: Slow but compound growth
└─ For solo founders: Primary channel

**Channel 2: Content Marketing**
├─ Write about your market (Twitter, blog, LinkedIn)
├─ Share knowledge freely
├─ Build audience (1K-10K followers)
├─ Cost: Free (your time)
└─ Timeline: 3-6 months to see traction

**Channel 3: Paid Ads**
├─ Google Ads, Facebook Ads
├─ Cost: Expensive ($1-10 per click)
└─ For solo founders: Rarely worth it at MVP stage`
                },
                {
                    heading: 'Getting Your First 100 Users',
                    content: `**Strategy 1: Direct Outreach**
1. List 100 people who have your problem
2. Message each person personally (don't pitch)
3. Ask about their problem
4. Demo for interested people
Result: 6% conversion (6 paying from 100 contacts)
Time: 4-6 weeks of 2 hours/day

**Strategy 2: Content Marketing**
1. Pick a platform (Twitter recommended)
2. Share weekly insights (not pitching)
3. Build 1000 followers over 6 months
4. Occasional product mentions
Result: 5% of audience tries it (50 signups)

**Strategy 3: Community Participation**
1. Find community with target users (Reddit, Indie Hackers)
2. Help without pitching - answer questions thoroughly
3. Build reputation as helpful person
4. Over time, when relevant, mention your product
Result: 5-20 users per month`
                },
                {
                    heading: 'Metrics That Matter',
                    content: `**MVP Phase:**
├─ Sign-ups: Target 50-100 in first month
├─ Active Users: 20-50% of signups use product
├─ Conversion to Paid: 10-20% of active users pay
├─ Feedback: 20+ user conversations

**PMF Phase:**
├─ MRR: $1000-5000 by end of phase
├─ Retention: 80%+ monthly retention
├─ CAC: < MRR (pay back cost in first month)
├─ NPS: 30+ (promoters minus detractors)`
                },
                {
                    heading: 'Pricing Strategy',
                    content: `**Step 1: What are your costs?**
Infrastructure: $100-500/month
Minimum: 100 customers at $10/month = $1000 MRR

**Step 2: What's your value?**
If tool saves 10 hours/month × $50/hour = $500 value

**Step 3: Competitor pricing?**
Research: $30-50 range typical

**Step 4: Your price**
├─ Too low ($5): Unsustainable
├─ Just right ($20-30): Sustainable, feels fair
├─ Too high ($200): No one buys
└─ Start at: $19-29/month for SMB

**Free tier:** Let users try → convert 20-40% to paid
**Annual billing:** 20% discount for cash upfront`
                },
                {
                    heading: 'Messaging: How to Talk About Your Product',
                    content: `Your pitch should answer:

**1. Who is this for?**
"For freelancers earning $10K-100K/year"

**2. What problem do you solve?**
"Who spend 5-10 hours/month managing invoices manually"

**3. How do you solve it?**
"We automate invoicing, send reminders, track payments"

**4. Why should they believe you?**
"Helped 500+ freelancers save 20+ hours/month"

Example: "We help freelancers save 20 hours/month on invoicing. You set up once, invoices auto-send on due dates, clients pay via our payment link."`
                }
            ]
        },
        examples: [
            {
                title: 'Twitter Launch Strategy',
                description: 'Day 1: Post asking about pain point. Day 2-7: Get 20 replies, message back. Day 8-14: Zoom calls with interested people. Day 15-21: 2 sign up and pay. By day 30: 6-8 paying users.',
                lesson: 'Direct outreach takes effort but builds real relationships and understanding.'
            },
            {
                title: 'Pricing Example',
                description: 'Costs: $300/month infrastructure. Price: $29/month. Need 11 customers to break even. Value: Save 10 hours/month worth $500. Customer happy paying $29.',
                lesson: 'Price based on value delivered, not just costs.'
            }
        ],
        keyTakeaways: [
            'You need users before you perfect the product—launch to get feedback',
            'Three growth channels: Word-of-mouth (primary), content (secondary), paid ads (tertiary)',
            'Get first 100 users without money—direct outreach, content marketing, community participation',
            'Measure what matters—MVP: signups, active users, conversion. PMF: MRR, retention, CAC',
            'Price for sustainability—$20-30/month for SMB, free tier + paid tier model',
            'Be specific in messaging—who, what problem, how you solve, why believe you'
        ],
        project: {
            title: 'Launch & Get First Users',
            description: 'Execute a go-to-market strategy to acquire your first paying customers.',
            features: [
                'Create list of 50 potential users',
                'Craft outreach message (ask about problem, don\'t pitch)',
                'Set up basic analytics (signups, active users)',
                'Define pricing tiers',
                'Write product messaging (who, problem, solution, proof)'
            ],
            successCriteria: [
                '50 outreach messages sent',
                '10 conversations with potential users',
                '3 paying customers',
                'Pricing page live',
                'Analytics tracking working'
            ]
        },
        tools: ['Twitter', 'LinkedIn', 'Indie Hackers', 'Stripe', 'Plausible Analytics']
    },

    // Chapter 14: Observability & Production Excellence
    'ch-14-observability': {
        id: 'ch-14-observability',
        number: '14',
        title: 'Observability & Production Excellence',
        subtitle: 'Knowing What\'s Happening When Things Break',
        duration: '6 hours',
        type: 'operations',
        theory: {
            title: 'The Observability Mindset',
            sections: [
                {
                    heading: 'Three Pillars of Observability',
                    content: `Production is chaos. 100 things can go wrong.
Your job: Detect problems **before** users complain, fix them fast.

**Pillar 1: Monitoring**
├─ Is the system running?
├─ Is it fast enough?
├─ Is the error rate acceptable?
└─ Tools: Vercel Analytics, Better Uptime, Datadog

**Pillar 2: Logging**
├─ What happened?
├─ Who did it?
├─ When did it happen?
└─ Tools: Sentry, LogRocket, ELK stack

**Pillar 3: Alerting**
├─ When should I be notified?
├─ How do I get notified?
└─ Tools: PagerDuty, Opsgenie, Slack`
                },
                {
                    heading: 'Monitoring: Know Your System is Alive',
                    content: `**Monitor 1: Uptime**
├─ Is your API responding?
├─ Check every 5 minutes
├─ Alert if down > 2 minutes
└─ Tool: Better Uptime ($10/month, free tier)

**Monitor 2: Error Rate**
├─ What % of requests return errors?
├─ Alert if > 1% of requests fail
└─ Tool: Sentry ($10-50/month)

**Monitor 3: Response Time**
├─ How fast is your API?
├─ Alert if > 3 seconds average
└─ Tool: Vercel Analytics (free)

Setup time: 30 minutes
Cost: $0-20/month`
                },
                {
                    heading: 'Logging: What Actually Happened',
                    content: `**Log Level 1: Error**
├─ When: API returns 5xx error
├─ What: Error message, user ID, endpoint
└─ Example: "Payment API failed: Stripe timeout for user 123"

**Log Level 2: Warning**
├─ When: Something unusual but not broken
└─ Example: "Slow query: Getting invoices took 5 seconds"

**Log Level 3: Info**
├─ When: Important business events
└─ Example: "User 123 upgraded to Pro"

**Log Level 4: Debug**
├─ When: Detailed troubleshooting
└─ Usually muted in production`
                },
                {
                    heading: 'Alerting: Be Notified Fast',
                    content: `**Rule 1: Critical (Wake me up)**
├─ API is down
├─ Error rate > 10%
├─ Database is down
└─ Alert method: Slack (immediate), Email

**Rule 2: High (Inform me today)**
├─ Error rate 1-10%
├─ Response time > 3 seconds
└─ Alert method: Email (morning check)

**Rule 3: Medium (For analysis later)**
├─ Error rate < 1%
├─ Unusual patterns
└─ Alert method: Slack #alerts

**Never alert for:**
❌ Warnings and debug logs (too noisy)
❌ Normal traffic patterns`
                },
                {
                    heading: 'Building Robust APIs',
                    content: `**Pattern 1: Graceful Degradation**
Stripe fails → Accept offline payment → Users can still order
Don't crash completely when one service fails

**Pattern 2: Idempotency (Safe Retries)**
User clicks Pay, network drops, clicks again
Solution: Idempotency key - "I already processed this"
Second attempt returns original result, no double charge

**Pattern 3: Circuit Breaker**
If API fails 5 times: Stop trying for 5 minutes
Return: "Service temporarily unavailable"
Don't hammer failing API`
                }
            ]
        },
        examples: [
            {
                title: 'Better Uptime Setup',
                description: 'Add monitor: URL https://your-app.com/api/health, frequency 5 min. Set up alerts: Email on down, Slack on down. Create public status page for customers.',
                lesson: 'Status page builds trust. Users see "All systems operational" instead of wondering.'
            },
            {
                title: 'Sentry Error Tracking',
                description: 'Error logged with context: user ID, amount, customer email. Dashboard shows: Error "Stripe rate limit", when, which user, environment, stack trace.',
                lesson: 'Good logging tells you immediately: what broke, for whom, and why.'
            }
        ],
        keyTakeaways: [
            'Monitor three things: uptime, error rate, response time—tools cost $0-50/month',
            'Log strategically—errors (always), warnings (unusual), info (important events)',
            'Alert on critical issues only—API down, error rate > 10%',
            'Build for reliability—graceful degradation, idempotency, circuit breakers',
            'Less monitoring = more reliability—monitoring is safety net, not solution'
        ],
        project: {
            title: 'Production Observability Setup',
            description: 'Set up monitoring, logging, and alerting for your production application.',
            features: [
                'Set up uptime monitoring with Better Uptime',
                'Configure error tracking with Sentry',
                'Create public status page',
                'Define alert rules for critical, high, medium',
                'Implement graceful degradation for external API'
            ],
            successCriteria: [
                'Uptime monitoring active',
                'Errors appear in Sentry dashboard',
                'Status page live and public',
                'Alerts trigger correctly on test errors',
                'External API failure doesn\'t crash app'
            ]
        },
        tools: ['Better Uptime', 'Sentry', 'Datadog', 'PagerDuty', 'Slack']
    },

    // Chapter 15: Incident Management
    'ch-15-incidents': {
        id: 'ch-15-incidents',
        number: '15',
        title: 'Incident Management',
        subtitle: 'When Things Break (And They Will)',
        duration: '5 hours',
        type: 'operations',
        theory: {
            title: 'Incidents Happen. Prepare Now.',
            sections: [
                {
                    heading: 'The Difference is How You Respond',
                    content: `You will have downtime. You will have bugs in production. You will have data loss. Maybe.

The difference between great companies and failures: **How they respond to incidents**.

**Worst response:**
Bug appears → Users complain → You ignore → Users leave

**Okay response:**
Bug appears → You fix it → Users: "Finally!"

**Great response:**
Bug appears → You detect it → Fix in 30 min → Users don't notice

**Excellent response:**
Bug appears → You prevent it → Users: "This company is reliable"`
                },
                {
                    heading: 'Incident Severity Levels',
                    content: `**Level 1 (Critical): Complete outage**
├─ No users can access product
├─ Time limit: Fix in 1 hour
├─ Response: Drop everything, fix now
└─ Post-incident: Analysis within 1 week

**Level 2 (High): Major feature broken**
├─ Users can access but core feature doesn't work
├─ Time limit: Fix in 4 hours
└─ Example: Payments not processing, logins failing

**Level 3 (Medium): Partial functionality broken**
├─ Users can work around it
├─ Time limit: Fix within 24 hours
└─ Example: Reports page is slow, export broken

**Level 4 (Low): Minor issue**
├─ Doesn't impact work
├─ Can wait until next release
└─ Example: Button misaligned, help text unclear`
                },
                {
                    heading: 'The Incident Response Plan',
                    content: `**Step 1: Detection (0-5 minutes)**
├─ Alert comes in (monitoring, user report)
├─ Check: Is this real?
└─ Determine: Severity level

**Step 2: Communication (Immediately)**
├─ Status page: "We are investigating..."
├─ Don't say "We're fixing it" if you don't know
└─ Say: "We're investigating and will update in 15 min"

**Step 3: Investigation (5-20 minutes)**
├─ Check logs (Sentry)
├─ Find recent changes (git log)
└─ Verify: Is it your system or external?

**Step 4: Fix**
├─ Temporary fix (get running immediately)
├─ Permanent fix (prevent recurrence)
└─ Deploy (careful rollout, monitor closely)

**Step 5: Communication Update**
├─ Status page: "🟡 Resolved"
├─ Wait 30 min to confirm stability
└─ Status page: "✅ All systems operational"`
                },
                {
                    heading: 'Post-Incident: Learn, Don\'t Blame',
                    content: `Post-mortems are not about assigning blame. They're about prevention.

**Post-Mortem Template:**
├─ Incident: What happened, when
├─ Severity: Level 1-4
├─ Timeline: Minute-by-minute
├─ Impact: Users affected, revenue lost
├─ Root Cause: Why it happened
├─ Permanent Fix: What will prevent recurrence
├─ Learnings: What went well, what didn't

**Example Root Cause:**
Environment variable for Stripe key wasn't loaded after deployment tool change.

**Permanent Fix:**
1. Add integration test that verifies Stripe key
2. Add monitoring alert on Stripe API errors
3. Test deploys in staging first`
                },
                {
                    heading: 'Preventing Common Incidents',
                    content: `**Incident Type 1: Bad Deploy**
Prevention:
├─ Staging environment (test before production)
├─ Feature flags (deploy disabled, enable gradually)
└─ Automated tests for critical paths

**Incident Type 2: Database Issues**
Prevention:
├─ Monitor disk usage (alert > 80%)
├─ Automated backups (test monthly)
└─ Connection pooling

**Incident Type 3: External API Failures**
Prevention:
├─ Graceful degradation
├─ Circuit breaker
└─ Monitor third-party status pages`
                }
            ]
        },
        examples: [
            {
                title: 'Stripe Integration Outage Example',
                description: 'Timeline: 14:30 Stripe failing, 14:35 alert triggered, 14:37 found invalid API key, 14:40 discovered deploy changed env variables, 14:45 reverted, 14:50 working. Impact: 50 users, 10 failed payments.',
                lesson: 'Good detection and quick revert limited damage to 30 minutes.'
            },
            {
                title: 'Feature Flag Pattern',
                description: 'Deploy new payment flow as disabled. Enable for 1% of users. Monitor errors. Gradually increase to 100%. If errors: flip flag off instantly.',
                lesson: 'Feature flags let you deploy safely—instant rollback without redeploy.'
            }
        ],
        keyTakeaways: [
            'Incidents will happen—define severity levels, have response plan ready',
            'When incident occurs: communicate fast—update status page immediately',
            'Post-mortem is not blame, it\'s learning—what happened, why, how to prevent',
            'Prevention is better than reaction—staging environment, feature flags, automated tests',
            'Prepare before something breaks—monitoring, response plan, team contact info'
        ],
        project: {
            title: 'Incident Response Preparation',
            description: 'Prepare your incident response infrastructure and processes.',
            features: [
                'Define severity levels for your product',
                'Create incident response checklist',
                'Set up staging environment',
                'Implement feature flags for one feature',
                'Write post-mortem template'
            ],
            successCriteria: [
                'Severity levels documented',
                'Response checklist ready',
                'Staging environment works',
                'Feature can be toggled on/off',
                'Post-mortem template created'
            ]
        },
        tools: ['LaunchDarkly', 'Feature Flags', 'Statuspage', 'Notion', 'Linear']
    },

    // Chapter 16: Communication & Documentation
    'ch-16-documentation': {
        id: 'ch-16-documentation',
        number: '16',
        title: 'Communication & Documentation',
        subtitle: 'Making Your Product Understandable',
        duration: '4 hours',
        type: 'business',
        theory: {
            title: 'Documentation Is Part of Your Product',
            sections: [
                {
                    heading: 'Why Documentation Matters',
                    content: `Bad product with great docs: Users figure it out
Great product with bad docs: Users get frustrated, leave

Documentation is not optional. It's infrastructure.

**Documentation Types:**
├─ Getting started (first value in 5 minutes)
├─ Feature guides (how to use each feature)
├─ API docs (for developers integrating)
├─ FAQ (common questions)
├─ Blog/learning (educational content)
└─ Status page (uptime/incidents)`
                },
                {
                    heading: 'Getting Started Guide (Most Important)',
                    content: `**Goal:** New user goes from signup to "wow, this works" in 5 minutes

**Structure:**
**1. Hook (30 seconds)**
"In 5 minutes, you'll create your first invoice"

**2. Setup (2-3 minutes)**
"Connect your business: Name, email, payment method"

**3. First Action (2 minutes)**
"Create your first invoice" - step by step with screenshots

**4. Success (30 seconds)**
"You did it! Your first invoice is ready"
Link to next step

**Do NOT:**
❌ Explain every feature
❌ Long walls of text
❌ Technical jargon
❌ Vague instructions

**Do:**
✅ Action-oriented ("Click here")
✅ Visual (screenshots, videos)
✅ Specific (not "set it up", but "enter your email")
✅ One path (not 10 options)`
                },
                {
                    heading: 'Feature Guides & API Docs',
                    content: `**Feature Guide Template:**
1. What is this feature? (one sentence)
2. When would you use it? (specific scenario)
3. How to use it (step-by-step)
4. Common mistakes
5. Advanced tips (optional)

**API Docs Structure:**
1. Authentication (how to get/use API key)
2. Base URL (https://api.yourapp.com/v1)
3. Resources (GET, POST, PATCH, DELETE)
4. Example request & response
5. Errors (400, 401, 404, 429, 500)
6. Rate limiting
7. Webhooks (if applicable)`
                },
                {
                    heading: 'FAQ: Answer Common Questions Once',
                    content: `FAQ saves you from answering the same question 100 times.

**Format:**
Q: Can I have multiple users?
A: Yes, go to Settings → Team. Add users and assign roles.

Q: How do I export my data?
A: Settings → Data Export. Choose date range, get CSV link.

Q: What happens if I delete something?
A: Soft-deleted for 30 days. Go to Deleted Items to restore.

Q: How do I cancel?
A: Settings → Billing → Cancel. Access until billing period ends.`
                },
                {
                    heading: 'Help in the Product',
                    content: `Users shouldn't have to leave your app to understand features.

**Help Patterns:**
**Pattern 1: Tooltip**
Hover for hint: "Click to see all invoices"

**Pattern 2: Placeholder text**
Example in empty field: "e.g., John Doe"

**Pattern 3: Inline help**
Short explanation below label: "USD amount for this invoice"

**Pattern 4: Help modal**
Click ? for more detailed explanation

**Pattern 5: Contextual guidance**
First-time user: "Welcome! Here's your first invoice template. Click 'Send' to email it."`
                }
            ]
        },
        examples: [
            {
                title: 'Getting Started Guide Example',
                description: 'Hook: "Create your first invoice in 5 minutes." Setup: Enter business name, email. Action: Click New Invoice, add client email, add amount, click Send. Success: "Invoice sent! Check your client\'s inbox."',
                lesson: 'Single happy path, no options, visual at each step.'
            },
            {
                title: 'In-Product Help Example',
                description: 'Amount field has placeholder "$0.00", inline help "Amount in USD, excluding tax". Tooltip on ? icon explains tax handling in detail.',
                lesson: 'Layer help: obvious hints inline, detailed explanations on demand.'
            }
        ],
        keyTakeaways: [
            'Documentation is infrastructure, not optional—users leave without it',
            'Getting started guide determines retention—5 minutes to first success',
            'Feature guides follow template—what, when, how, common mistakes',
            'FAQ saves support time—answer common questions once',
            'Help in the product—tooltips, placeholders, inline help, modals'
        ],
        project: {
            title: 'Create Documentation Suite',
            description: 'Build comprehensive documentation for your product.',
            features: [
                'Write getting started guide (5 min to first success)',
                'Document 3 core features with template',
                'Create FAQ with 10 common questions',
                'Add tooltips and inline help to forms',
                'Set up public documentation site'
            ],
            successCriteria: [
                'Getting started guide tested with 3 new users',
                'Feature guides follow consistent template',
                'FAQ covers common support questions',
                'Forms have helpful hints and placeholders',
                'Docs site live and searchable'
            ]
        },
        tools: ['GitBook', 'Notion', 'Loom', 'Mintlify', 'ReadMe']
    },

    // Chapter 17: Legal & Business Foundations
    'ch-17-legal': {
        id: 'ch-17-legal',
        number: '17',
        title: 'Legal & Business Foundations',
        subtitle: 'The Boring But Important Stuff',
        duration: '5 hours',
        type: 'business',
        theory: {
            title: 'Why You Can\'t Ignore This',
            sections: [
                {
                    heading: 'Risk Zones',
                    content: `You built a great product. Now some legal thing comes up and kills your business. Don't let that happen.

Legal isn't glamorous, but it's infrastructure. The cheapest time to fix legal is before you need to.

**Risk zones:**
├─ Not paying taxes (get audited, lose money)
├─ No contracts (customer disputes, lose revenue)
├─ IP not yours (can't sell, can't use)
├─ Not following data laws (breach, lawsuits)
├─ Employment problems (lawsuit)
└─ No insurance (accident, business dies)`
                },
                {
                    heading: 'Business Structure Options',
                    content: `**Option 1: Sole Proprietorship (Easiest)**
├─ You and business are same entity
├─ Zero setup cost, zero complexity
├─ Personal liability (assets at risk)
└─ When: MVP phase, testing if idea works

**Option 2: Private Limited Company**
├─ Separate legal entity
├─ Limited liability (company pays, not you)
├─ More compliance, more complex taxes
├─ Setup: $500, Annual: $1000+ compliance
└─ When: Raising money, hiring, serious about business

**Option 3: LLP (Limited Liability Partnership)**
├─ Between sole prop and company
├─ Limited liability
└─ When: You have cofounders

**Recommendation:**
MVP: Sole proprietorship (minimal overhead)
PMF: Consider Pvt Ltd (liability, tax benefits)
Scale: Definitely Pvt Ltd (investors require it)`
                },
                {
                    heading: 'Taxes: Pay On Time',
                    content: `Taxes are mandatory. Underpaying = penalties, audits.

**Tax Type 1: Income Tax**
├─ If earning > $3K/year
├─ File by July 31 (for previous year)
├─ Track all business expenses (reduces tax)
└─ Hire accountant: $50-100/year, saves $1000+ in taxes

**Tax Type 2: GST/Sales Tax**
├─ If revenue > threshold for your country
├─ File monthly or quarterly
├─ Customer pays you + tax
├─ You pay tax to government
└─ Keep good records of all invoices

**Minimize pain:**
- File on time (avoids penalty)
- Track expenses (reduces tax)
- Hire accountant early (costs little, saves a lot)`
                },
                {
                    heading: 'Essential Contracts',
                    content: `**Contract 1: Terms of Service (TOS)**
├─ Who you are
├─ What users get
├─ What you get (payment)
├─ What you're not responsible for
├─ Privacy (link to policy)
├─ How disputes resolved
└─ Cost: Use template (free) or lawyer ($100-200)

**Contract 2: Privacy Policy**
├─ What data you collect
├─ Why you collect it
├─ Who you share it with
├─ How long you keep it
├─ How users can delete data
└─ Contact for privacy questions

**Contract 3: SLA (Optional but Professional)**
├─ "We commit to 99.9% uptime"
├─ Credits if you fail
└─ Support response times`
                },
                {
                    heading: 'Insurance: Cheap Protection',
                    content: `You could lose everything. Insurance costs $500-2000/year.

**Type 1: General Liability**
├─ Coverage: Customer sues for damages
├─ Cost: $500-1000/year
└─ When: When you have customers

**Type 2: Professional Liability (E&O)**
├─ Coverage: You made mistake, customer lost money
├─ Cost: $1000-2000/year
└─ When: B2B SaaS customers require this

**Type 3: Cyber Liability**
├─ Coverage: If hacked, insurance covers costs
├─ Cost: $1000-3000/year
└─ When: You store sensitive customer data

**For MVP:** Skip insurance
**For PMF:** Get professional liability
**For Scale:** Get all three`
                }
            ]
        },
        examples: [
            {
                title: 'Business Structure Decision',
                description: 'MVP phase: Sole proprietorship, just testing idea. Hit $5K MRR with paying customers: Switch to Pvt Ltd for liability protection and tax benefits. Hiring first employee: Definitely need Pvt Ltd.',
                lesson: 'Business structure grows with your business. Start simple, formalize later.'
            },
            {
                title: 'Terms of Service Essentials',
                description: 'Use Termly.io or Iubenda template. Customize: your company name, product description, payment terms, refund policy. Publish before first paying user. Review annually.',
                lesson: 'Templates get you 90% of the way. Lawyer review only needed for complex cases.'
            }
        ],
        keyTakeaways: [
            'You need a business structure—MVP: Sole proprietorship, PMF: Consider Pvt Ltd, Scale: Pvt Ltd required',
            'Taxes are mandatory—file on time, track expenses, hire accountant early',
            'You need three documents—Privacy policy, Terms of service (templates OK), Refund policy',
            'Insurance is cheap protection—$500-2000/year, skip MVP, get for PMF+',
            'Compliance grows with business—MVP: minimal, PMF: tax registration, Scale: legal review'
        ],
        project: {
            title: 'Legal & Business Setup',
            description: 'Establish legal foundation for your business.',
            features: [
                'Choose business structure appropriate for phase',
                'Create Terms of Service (use template)',
                'Create Privacy Policy (use template)',
                'Set up accounting/bookkeeping system',
                'Research insurance options for your market'
            ],
            successCriteria: [
                'Business structure decided and documented',
                'Terms of Service published on website',
                'Privacy Policy published on website',
                'Expense tracking system in place',
                'Insurance options researched'
            ]
        },
        tools: ['Termly.io', 'Iubenda', 'QuickBooks', 'Wave', 'Coverfox']
    }
};

// Solo Founder Curriculum - Structured Data
export const SOLO_FOUNDER_CURRICULUM = {
    title: 'The Solo Founder\'s Full-Stack Curriculum',
    subtitle: 'Building, Shipping, and Scaling Software Products as One Person',
    description: 'Enable a single technical founder to build, ship, and scale full-stack software products of any complexity.',
    version: '2.0',
    batch: 'Complete Curriculum: Chapters 1-17',
    chapters: [
        {
            id: 'ch-1-foundation',
            number: '1',
            title: 'Foundation & Mindset',
            subtitle: 'Building Your Internal Mental Model',
            duration: '8 hours',
            type: 'foundation',
            color: '#5E35B1',
            topics: ['Three Phases', 'Leverage', 'Constraints', 'Energy Management', 'First 30 Days'],
            description: 'What does "solo founder" actually mean? The mental model of leverage over effort, managing constraints, and avoiding burnout.'
        },
        {
            id: 'ch-2-market',
            number: '2',
            title: 'Understanding Your Market',
            subtitle: 'Think About Markets, Not Just Products',
            duration: '6 hours',
            type: 'strategy',
            color: '#1976D2',
            topics: ['Market Layers', 'Segmentation', 'Finding Your Wedge', 'Market Sizing', 'Competition'],
            description: 'Product thinking vs market thinking. Understanding WHO you serve, finding your wedge, and sizing your market realistically.'
        },
        {
            id: 'ch-3-product',
            number: '3',
            title: 'Product Philosophy',
            subtitle: 'Building Products, Not Just Features',
            duration: '7 hours',
            type: 'strategy',
            color: '#388E3C',
            topics: ['Product vs Features', 'First Principles', 'MVP Philosophy', 'Metrics', 'Cost Optimization'],
            description: 'The difference between products and features. How to build with constraints, measure what matters, and optimize costs.'
        },
        {
            id: 'ch-4-psychology',
            number: '4',
            title: 'Psychology for Developers',
            subtitle: 'Better Decisions Under Uncertainty',
            duration: '5 hours',
            type: 'mindset',
            color: '#F57C00',
            topics: ['Decision Types', 'Framework', 'Perfectionism', '70% Rule', 'Decision Management'],
            description: 'The three types of decisions, avoiding perfectionism, the 70% rule, and staying sane with 100+ daily decisions.'
        },
        {
            id: 'ch-5-ethics',
            number: '5',
            title: 'Ethics & Responsibility',
            subtitle: 'Products Your Users Can Trust',
            duration: '4 hours',
            type: 'principles',
            color: '#E91E63',
            topics: ['Trust Equation', 'Data Privacy', 'Transparency', 'Accountability', 'Ethical Monetization'],
            description: 'Trust as your moat. Data privacy essentials, transparent communication, and the accountability framework.'
        },
        {
            id: 'ch-6-frontend',
            number: '6',
            title: 'Frontend Architecture',
            subtitle: 'Scalable, User-Friendly Interfaces',
            duration: '10 hours',
            type: 'technical',
            color: '#00ACC1',
            topics: ['Stack Choices', 'Folder Structure', 'State Management', 'Patterns', 'Design Systems'],
            description: 'Choosing the right stack, golden folder structure, state management progression, and design system strategy.'
        },
        {
            id: 'ch-7-backend',
            number: '7',
            title: 'Backend Systems Design',
            subtitle: 'Reliable APIs That Scale',
            duration: '12 hours',
            type: 'technical',
            color: '#7C4DFF',
            topics: ['Architecture Phases', 'Stack Choices', 'REST API', 'Auth', 'Database Design'],
            description: 'Three phases of backend architecture, RESTful design, authentication, database simplicity, and helpful errors.'
        },
        {
            id: 'ch-8-database',
            number: '8',
            title: 'Database Mastery',
            subtitle: 'From Simple to Scalable Databases',
            duration: '8 hours',
            type: 'technical',
            color: '#009688',
            topics: ['PostgreSQL', 'Schema Design', 'N+1 Queries', 'Indexing', 'Backups'],
            description: 'Database evolution for solo founders. PostgreSQL basics, common mistakes (N+1, missing indexes), query optimization, and backup strategies.'
        },
        {
            id: 'ch-9-devops',
            number: '9',
            title: 'DevOps & Infrastructure',
            subtitle: 'From Laptop to Production Without the Pain',
            duration: '6 hours',
            type: 'technical',
            color: '#FF5722',
            topics: ['Deployment Stack', 'Vercel', 'Railway', 'Environment Variables', 'Monitoring'],
            description: 'Zero DevOps for solo founders. Vercel/Railway deployment, secrets management, database migrations, and essential monitoring.'
        },
        {
            id: 'ch-10-security',
            number: '10',
            title: 'Security by Design',
            subtitle: 'Building Products Users Can Trust',
            duration: '7 hours',
            type: 'technical',
            color: '#D32F2F',
            topics: ['HTTPS', 'Input Validation', 'SQL Injection', 'Auth', 'Authorization'],
            description: 'The six security essentials: HTTPS, input validation, SQL injection prevention, authentication, authorization, and dependency updates.'
        },
        {
            id: 'ch-11-ai',
            number: '11',
            title: 'AI Integration & Smart Features',
            subtitle: 'Adding AI Without Becoming an ML Engineer',
            duration: '6 hours',
            type: 'technical',
            color: '#9C27B0',
            topics: ['OpenAI API', 'Content Generation', 'Semantic Search', 'Classification', 'Cost Management'],
            description: 'Integrate, don\'t build. OpenAI/Claude for content generation, semantic search, classification, and cost-effective AI patterns.'
        },
        {
            id: 'ch-12-design',
            number: '12',
            title: 'Design Logic for Engineers',
            subtitle: 'Building Products That Don\'t Look Broken',
            duration: '5 hours',
            type: 'design',
            color: '#673AB7',
            topics: ['Design Principles', 'Design System', 'Layout Patterns', 'Dark Mode', 'Accessibility'],
            description: 'Design is how it works, not how it looks. Minimal design system, layout patterns, accessibility checklist, and common design mistakes.'
        },
        {
            id: 'ch-13-gtm',
            number: '13',
            title: 'Product Thinking & GTM',
            subtitle: 'From Building to Getting Users',
            duration: '8 hours',
            type: 'business',
            color: '#2196F3',
            topics: ['Growth Channels', 'First 100 Users', 'Metrics', 'Pricing Strategy', 'Messaging'],
            description: 'Getting your first 100 users without money. Word-of-mouth, content marketing, community participation, pricing, and messaging.'
        },
        {
            id: 'ch-14-observability',
            number: '14',
            title: 'Observability & Production Excellence',
            subtitle: 'Knowing What\'s Happening When Things Break',
            duration: '6 hours',
            type: 'operations',
            color: '#795548',
            topics: ['Monitoring', 'Logging', 'Alerting', 'Graceful Degradation', 'Circuit Breakers'],
            description: 'Three pillars of observability: monitoring, logging, alerting. Building robust APIs with graceful degradation and circuit breakers.'
        },
        {
            id: 'ch-15-incidents',
            number: '15',
            title: 'Incident Management',
            subtitle: 'When Things Break (And They Will)',
            duration: '5 hours',
            type: 'operations',
            color: '#FF9800',
            topics: ['Severity Levels', 'Response Plan', 'Post-Mortems', 'Prevention', 'Feature Flags'],
            description: 'Incident severity levels, response plans, blameless post-mortems, and prevention strategies with feature flags and staging.'
        },
        {
            id: 'ch-16-documentation',
            number: '16',
            title: 'Communication & Documentation',
            subtitle: 'Making Your Product Understandable',
            duration: '4 hours',
            type: 'business',
            color: '#3F51B5',
            topics: ['Getting Started Guide', 'Feature Guides', 'API Docs', 'FAQ', 'In-Product Help'],
            description: 'Documentation is infrastructure. Getting started guides, feature documentation, API docs, FAQ, and help patterns in the product.'
        },
        {
            id: 'ch-17-legal',
            number: '17',
            title: 'Legal & Business Foundations',
            subtitle: 'The Boring But Important Stuff',
            duration: '5 hours',
            type: 'business',
            color: '#607D8B',
            topics: ['Business Structure', 'Taxes', 'Contracts', 'Privacy Policy', 'Insurance'],
            description: 'Business structure options, tax obligations, essential contracts (TOS, Privacy Policy, SLA), and insurance protection.'
        }
    ]
};

export default CURRICULUM_DATA;
