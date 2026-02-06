import { 
  Server, 
  Database, 
  ShieldCheck, 
  Workflow, 
  MessageSquare, 
  Search, 
  FileText, 
  Share2, 
  Globe,
  Cpu
} from "lucide-react";

export const siteContent = {
  nav: {
    links: [
      { name: "Overview", href: "#overview" },
      { name: "Outcomes", href: "#outcomes" },
      { name: "How it Works", href: "#architecture" },
      { name: "Capabilities", href: "#capabilities" },
      { name: "Use Cases", href: "#use-cases" },
      { name: "Pricing", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
    ]
  },
  hero: {
    headline: "Make data discoverable, governed, and AI-ready.",
    subheadline: "DataSpaces is a containerized service stack combining a unified Angular Web UI, REST APIs, Keycloak IAM, semantic storage, workflow automation, and embedded AI search—all in one deployable platform.",
    chips: [
      "Faster Onboarding",
      "Semantic Interoperability",
      "Workflow Automation"
    ]
  },
  problemSolution: {
    problem: [
      "Low visibility into existing data assets.",
      "Slow onboarding for new data consumers.",
      "Inconsistent documentation of sources & schemas.",
      "Manual, brittle processes for data movement."
    ],
    solution: [
      "Unified Web UI for documentation & definitions.",
      "Standardized Middle & Backend REST APIs.",
      "Secure Identity Management via Keycloak (OIDC).",
      "Semantic layer, Automation & AI-ready Search."
    ]
  },
  outcomes: [
    {
      title: "Accelerated Value",
      desc: "Faster time-to-value for data consumers via centralized discovery and documented endpoints.",
      icon: "TrendingUp"
    },
    {
      title: "Reduced Integration Effort",
      desc: "Standardized access via REST APIs and shared identity using Keycloak & Bearer tokens.",
      icon: "Zap"
    },
    {
      title: "Consistency & Reuse",
      desc: "Semantic interoperability supported by ontology upload and AllegroGraph triplestore.",
      icon: "RefreshCw"
    },
    {
      title: "Automated Processes",
      desc: "Reduction of manual effort via Prefect workflow orchestration and worker execution.",
      icon: "Bot"
    },
    {
      title: "AI-Ready Retrieval",
      desc: "Semantic search enabled by PostgreSQL vector extensions, embeddings triggers, and Ollama.",
      icon: "Brain"
    }
  ],
  architecture: {
    steps: [
      { id: 1, title: "Access", desc: "Users access the Angular Web UI or Public APIs." },
      { id: 2, title: "Identity", desc: "Authentication via Keycloak (OAuth2/OIDC) & Token issuance." },
      { id: 3, title: "Orchestration", desc: "Middle API routes requests; Backend API handles core logic." },
      { id: 4, title: "Integration", desc: "Backend connects to DBs, Storage, Workflows, and Messaging." },
      { id: 5, title: "Infrastructure", desc: "Services: Mongo, Postgres, MinIO, AllegroGraph, Prefect, RabbitMQ, Ollama." }
    ]
  },
  capabilities: {
    tabs: [
      {
        id: "govern",
        label: "Document & Govern",
        bullets: [
          "Document sources: groups, packages, and resources.",
          "Manage datasets attached to resources.",
          "Separate storage for Entities (MongoDB) and Catalogs (PostgreSQL).",
          "Web UI model for defining 'Data Needs' (Targets)."
        ],
        audience: "Data Stewards & Ops"
      },
      {
        id: "interoperate",
        label: "Integrate",
        bullets: [
          "REST APIs separated into Middle (UI-facing) and Backend.",
          "SPARQL triplestore integration via AllegroGraph.",
          "Ontology upload and external ontology fetching.",
          "OIDC Identity integration for APIs and Object Storage."
        ],
        audience: "Architects & Engineers"
      },
      {
        id: "automate",
        label: "Automate",
        bullets: [
          "Prefect Server + Worker pool configured for workflows.",
          "Backend configured with workflows directory.",
          "Automated target resolution via Composer endpoints.",
          "Health checks for key services included in Docker Compose."
        ],
        audience: "DevOps & Engineers"
      },
      {
        id: "message",
        label: "Message & Event",
        bullets: [
          "RabbitMQ backbone with MQTT and Stream plugins enabled.",
          "Event-driven integration patterns support.",
          "Telemetry integration via MQTT connectivity.",
          "Decoupled service communication."
        ],
        audience: "System Architects"
      },
      {
        id: "ai",
        label: "AI-Ready Search",
        bullets: [
          "PostgreSQL with vector, vectorscale, and ai extensions.",
          "Trigger-based embedding generation using ai.ollama_embed.",
          "Semantic search function for similarity retrieval.",
          "Local model endpoint integration (Ollama)."
        ],
        audience: "Data Scientists & Product"
      }
    ]
  },
  personas: [
    {
      id: "business",
      title: "Business Decision Makers",
      role: "CIO/CTO, Product Owners",
      desc: "Gain visibility into data assets, reduce tribal knowledge dependency, and ensure compliance."
    },
    {
      id: "non-technical",
      title: "Non-Technical Users",
      role: "Operations, Business Teams",
      desc: "Easily document data sources and define data needs without specialized tools."
    },
    {
      id: "technical",
      title: "Technical Stakeholders",
      role: "Architects, Engineers",
      desc: "Integrate systems using standard APIs, validate security, and automate pipelines."
    }
  ],
  useCases: [
    "Document source groups, packages, and resources.",
    "Define and resolve data needs (Targets).",
    "Manage datasets and attach to documented resources.",
    "Upload ontologies for semantic consistency.",
    "Store and retrieve objects/files via MinIO.",
    "Operate an Entity Registry (MongoDB backed).",
    "Automate workflows via Prefect Server & Workers.",
    "Enable semantic search via Vector Embeddings."
  ],
  security: {
    included: [
      "Keycloak as Identity Provider (IdP).",
      "OAuth2/OIDC Authorization Code Flow for Web UI.",
      "Bearer-token security for Backend APIs.",
      "MinIO OIDC integration with 'policy' claim mapping.",
      "TLS port 8443 exposed for Keycloak."
    ],
    notSpecified: [
      "Specific RBAC role definitions beyond client config.",
      "Detailed audit trails and retention policies.",
      "Encryption at rest configuration.",
      "Production certificate management (Demo certs used)."
    ]
  },
  pricing: [
    {
      tier: "Starter",
      focus: "Documentation & Basic Storage",
      features: [
        "Web UI + Middle/Backend APIs",
        "Keycloak SSO",
        "MongoDB + Postgres/Timescale",
        "MinIO Object Storage"
      ]
    },
    {
      tier: "Professional",
      focus: "Semantic & Automation",
      features: [
        "Everything in Starter",
        "AllegroGraph Triplestore",
        "Prefect Workflows (Server + Worker)",
        "RabbitMQ (MQTT + Streaming)"
      ]
    },
    {
      tier: "Enterprise",
      focus: "AI & Advanced Integration",
      features: [
        "Everything in Professional",
        "Embeddings Triggers + Semantic Search",
        "Ollama Model Endpoint Integrated",
        "Memgraph Container Pool Support"
      ]
    }
  ],
  faq: [
    {
      q: "Is DataSpaces a single product or multiple services?",
      a: "It is a containerized stack of cooperating services (Web UI, APIs, Keycloak, Storage, Workflow, Messaging) deployed via Docker Compose."
    },
    {
      q: "How do users authenticate?",
      a: "The Web UI uses OAuth2/OIDC against a configured Keycloak issuer. Backend APIs are configured as bearer-only clients."
    },
    {
      q: "Does it support Semantic Search?",
      a: "Yes. PostgreSQL is initialized with vector extensions and functions (semantic_search) that use Ollama for embedding generation."
    },
    {
      q: "Where is documentation stored?",
      a: "Documentation content is stored in MongoDB, while catalogs and embeddings live in PostgreSQL/TimescaleDB."
    },
    {
      q: "Can I automate workflows?",
      a: "Yes. The stack includes Prefect Server and a configured Worker pool to orchestrate data pipelines."
    },
    {
      q: "Is an external AI provider required?",
      a: "The stack is configured to use Ollama for local embedding generation, though configuration for OpenAI keys exists."
    }
  ],
  openQuestions: [
    "Role-Based Access Control (RBAC) granular model details.",
    "Audit event retention and SIEM integration.",
    "Encryption at rest for databases and object storage.",
    "Production certificate management and rotation.",
    "Scaling topologies for Databases and RabbitMQ."
  ]
};