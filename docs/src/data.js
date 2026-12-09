/* Checked portfolio data: edit here to keep this site current. */
window.PORTFOLIO_DATA = {
  "/api/profile": {
    "name": "Faith Nhlamulo Kubayi",
    "headline": "AI Engineering Intern | Python · RAG · Data Engineering · AWS",
    "tagline": "Building useful data pipelines, AI applications and integrations.",
    "summary": "I am an AI Engineering Intern at Indsafri with a BSc in Mathematical Sciences (Computer Science and Statistics) and previous Business Intelligence experience at FNB. My interests include reliable data pipelines, retrieval-augmented generation, AI agents, evaluation and backend APIs. I enjoy solving practical problems, documenting my decisions and learning through collaborative development. This portfolio links to real repositories and distinguishes working examples from areas still being tested.",
    "location": "South Africa",
    "email": "faithnhlamulokubayi@gmail.com",
    "phone": "",
    "linkedin": "https://www.linkedin.com/in/faith-nhlamulo-kubayi-7085651b4",
    "github": "https://github.com/Nhlaf",
    "profile_image": "images/faith-photo.svg",
    "open_to": "AI Engineering, Data Engineering and Cloud Engineering opportunities"
  },
  "/api/projects": {
    "projects": [
      {
        "id": "data-quality",
        "title": "Intelligent Data Quality Pipeline",
        "category": "Data",
        "tags": [
          "Python",
          "Pandas",
          "FastAPI",
          "AWS",
          "Machine Learning"
        ],
        "problem": "Invalid customer records and unusual transaction activity can undermine reporting and business decisions.",
        "solution": "Built a pipeline to ingest, validate and quarantine records, identify anomalies, and generate structured reports and AI-assisted explanations.",
        "architecture": "Python data ingestion; Pydantic rules; Parquet Bronze/Silver/Gold-style storage; anomaly detection; FastAPI and Streamlit; Docker and documented AWS EC2 deployment.",
        "results": "Repository documents 64 automated tests and includes genuine Streamlit dashboard and analysis screenshots. Results are from sample data, not production business impact.",
        "summary": "Invalid customer records and unusual transaction activity can undermine reporting and business decisions. Built a pipeline to ingest, validate and quarantine records, identify anomalies, and generate structured reports and AI-assisted explanations.",
        "description": "Built a pipeline to ingest, validate and quarantine records, identify anomalies, and generate structured reports and AI-assisted explanations. Repository documents 64 automated tests and includes genuine Streamlit dashboard and analysis screenshots. Results are from sample data, not production business impact.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/Intelligent-Data-Quality-Pipeline",
          "demo": null
        }
      },
      {
        "id": "deepeval",
        "title": "DeepEval Evaluation Dashboard",
        "category": "AI",
        "tags": [
          "React",
          "TypeScript",
          "Express",
          "FastAPI",
          "DeepEval"
        ],
        "problem": "LLM and RAG outputs may be irrelevant or unsupported, making quality difficult to assess consistently.",
        "solution": "Developed a dashboard to inspect LLM and RAG evaluation metrics with a React UI, Express API and FastAPI evaluator.",
        "architecture": "React/TypeScript interface → Express API → Python/FastAPI DeepEval service.",
        "results": "Verified: screenshots of the UI and Swagger, reachable services and successful builds. Live model scoring encountered provider authentication errors and remains unverified.",
        "summary": "LLM and RAG outputs may be irrelevant or unsupported, making quality difficult to assess consistently. Developed a dashboard to inspect LLM and RAG evaluation metrics with a React UI, Express API and FastAPI evaluator.",
        "description": "Developed a dashboard to inspect LLM and RAG evaluation metrics with a React UI, Express API and FastAPI evaluator. Verified: screenshots of the UI and Swagger, reachable services and successful builds. Live model scoring encountered provider authentication errors and remains unverified.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/deepeval-evaluation-dashboard",
          "demo": null
        }
      },
      {
        "id": "sa-news",
        "title": "SA News Digest RAG",
        "category": "AI",
        "tags": [
          "React",
          "TypeScript",
          "MongoDB Atlas",
          "RAG"
        ],
        "problem": "Reading news from multiple publishers and finding relevant sources takes time.",
        "solution": "Built a news-digest interface with ingestion, keyword/vector retrieval and source-grounded answer generation as the target workflow.",
        "architecture": "TypeScript ingestion and REST API, MongoDB Atlas Search and vector search, optional Groq digest generation, React frontend.",
        "results": "Verified: 19 automated tests passed, frontend/backend builds, and Vite-to-Express health endpoint responding. Live news ingestion and generated digests have not been verified end to end.",
        "summary": "Reading news from multiple publishers and finding relevant sources takes time. Built a news-digest interface with ingestion, keyword/vector retrieval and source-grounded answer generation as the target workflow.",
        "description": "Built a news-digest interface with ingestion, keyword/vector retrieval and source-grounded answer generation as the target workflow. Verified: 19 automated tests passed, frontend/backend builds, and Vite-to-Express health endpoint responding. Live news ingestion and generated digests have not been verified end to end.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/sa-news-digest-rag",
          "demo": null
        }
      },
      {
        "id": "n8n-review",
        "title": "n8n AI Code Reviewer",
        "category": "AI",
        "tags": [
          "n8n",
          "Groq",
          "Automation",
          "Java"
        ],
        "problem": "First-pass code reviews can involve repetitive checks of readability and maintainability.",
        "solution": "Designed an n8n workflow for retrieving Java source code, drafting AI-assisted feedback and delivering a review by email.",
        "architecture": "n8n form → HTTP request → Groq analysis chain → email.",
        "results": "Workflow and email screenshots are included. The HTTP request uses a fixed sample file; the user-submitted URL is not connected yet.",
        "summary": "First-pass code reviews can involve repetitive checks of readability and maintainability. Designed an n8n workflow for retrieving Java source code, drafting AI-assisted feedback and delivering a review by email.",
        "description": "Designed an n8n workflow for retrieving Java source code, drafting AI-assisted feedback and delivering a review by email. Workflow and email screenshots are included. The HTTP request uses a fixed sample file; the user-submitted URL is not connected yet.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/n8n-ai-code-reviewer",
          "demo": null
        }
      },
      {
        "id": "jira-agent",
        "title": "Jira LangChain Tool-Calling Agent",
        "category": "AI",
        "tags": [
          "Python",
          "LangChain",
          "Jira",
          "Groq"
        ],
        "problem": "Jira issue lookup and issue creation are repetitive in routine delivery workflows.",
        "solution": "Built a command-line agent that chooses from five Jira operations with LLM tool calling and an isolated API client.",
        "architecture": "Groq tool selection → LangChain tools → Jira client → Jira Cloud REST API.",
        "results": "Mocked tests and passing CI are documented; live Jira integration has not been independently verified.",
        "summary": "Jira issue lookup and issue creation are repetitive in routine delivery workflows. Built a command-line agent that chooses from five Jira operations with LLM tool calling and an isolated API client.",
        "description": "Built a command-line agent that chooses from five Jira operations with LLM tool calling and an isolated API client. Mocked tests and passing CI are documented; live Jira integration has not been independently verified.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/jira-langchain-tool-calling-agent",
          "demo": null
        }
      },
      {
        "id": "jira-mcp",
        "title": "Jira MCP Server",
        "category": "AI",
        "tags": [
          "Python",
          "MCP",
          "FastAPI",
          "Groq"
        ],
        "problem": "AI assistants need structured, controlled access to project-management operations.",
        "solution": "Built an MCP tool layer for five Jira operations with a FastAPI interface and a custom Groq agent loop.",
        "architecture": "FastAPI endpoint → agent loop → Jira MCP tools → Jira API.",
        "results": "Offline unit tests and syntax checks cover Jira operations; live Jira/MCP/Groq execution is not yet verified.",
        "summary": "AI assistants need structured, controlled access to project-management operations. Built an MCP tool layer for five Jira operations with a FastAPI interface and a custom Groq agent loop.",
        "description": "Built an MCP tool layer for five Jira operations with a FastAPI interface and a custom Groq agent loop. Offline unit tests and syntax checks cover Jira operations; live Jira/MCP/Groq execution is not yet verified.",
        "year": "2026",
        "featured": true,
        "image": "",
        "links": {
          "github": "https://github.com/Nhlaf/jira-mcp-server",
          "demo": null
        }
      },
      {
        "id": "knowledgeops-team",
        "title": "KnowledgeOps AI (Team Project)",
        "category": "AI",
        "tags": [
          "FastAPI",
          "React",
          "OIDC",
          "RBAC",
          "RAG"
        ],
        "problem": "Enterprise knowledge applications need authentication, access control and permission-aware workflows.",
        "solution": "Contributed to collaborative engineering work, focusing on understanding authentication, authorisation and application request flows.",
        "architecture": "Collaborative organisation-owned AI application with frontend, backend and access-control components.",
        "results": "Team contribution; repository is owned by Indsafri AI Engineering. Not presented as an independently built project.",
        "summary": "Enterprise knowledge applications need authentication, access control and permission-aware workflows. Contributed to collaborative engineering work, focusing on understanding authentication, authorisation and application request flows.",
        "description": "Contributed to collaborative engineering work, focusing on understanding authentication, authorisation and application request flows. Team contribution; repository is owned by Indsafri AI Engineering. Not presented as an independently built project.",
        "year": "2026",
        "featured": false,
        "image": "",
        "links": {
          "github": "https://github.com/Indsafri-AI-Engineering/knowledgeops-ai",
          "demo": null
        }
      },
      {
        "id": "ticket-team",
        "title": "AI Support Ticket Triage Agent (Team Project)",
        "category": "AI",
        "tags": [
          "LangGraph",
          "AI Agents",
          "Collaboration"
        ],
        "problem": "Support operations require triage and routing across different ticket types and processes.",
        "solution": "Participated in a collaborative team project exploring ticket workflows, document processing and LangGraph-based triage.",
        "architecture": "Team-owned ticket management and AI triage application.",
        "results": "Organisation/team-owned repository; not presented as an individual project.",
        "summary": "Support operations require triage and routing across different ticket types and processes. Participated in a collaborative team project exploring ticket workflows, document processing and LangGraph-based triage.",
        "description": "Participated in a collaborative team project exploring ticket workflows, document processing and LangGraph-based triage. Organisation/team-owned repository; not presented as an individual project.",
        "year": "2026",
        "featured": false,
        "image": "",
        "links": {
          "github": "https://github.com/Group-D-AI-Interns/AI-Support-Ticket-Triage-Agent",
          "demo": null
        }
      }
    ]
  },
  "/api/certifications": {
    "certifications": [
      {
        "id": "aws-certified-cloud-practitioner",
        "name": "AWS Certified Cloud Practitioner",
        "issuer": "Amazon Web Services",
        "logo": "https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png",
        "color": "#FF9900",
        "description": "Foundational AWS cloud services and concepts.",
        "category": "Cloud",
        "url": "https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner"
      },
      {
        "id": "aws-cloud-quest-cloud-practitioner",
        "name": "AWS Cloud Quest: Cloud Practitioner",
        "issuer": "Amazon Web Services",
        "logo": "https://images.credly.com/images/30816e43-2550-4e1c-be22-3f03c5573bb9/blob",
        "color": "#FF9900",
        "description": "Hands-on AWS Cloud Quest learning activities.",
        "category": "Cloud",
        "url": "https://www.credly.com/org/amazon-web-services/badge/aws-cloud-quest-cloud-practitioner-training-badge"
      },
      {
        "id": "aws-cloud-quest-generative-ai-practitioner",
        "name": "AWS Cloud Quest: Generative AI Practitioner",
        "issuer": "Amazon Web Services",
        "logo": "https://images.credly.com/images/15fa08e6-ca73-4fa3-94ed-c36f7f157313/blob",
        "color": "#FF9900",
        "description": "Generative AI learning exercises using AWS services.",
        "category": "AI",
        "url": "https://www.credly.com/org/amazon-web-services/badge/aws-cloud-quest-generative-ai-practitioner-training"
      },
      {
        "id": "aws-re-start-graduate",
        "name": "AWS re/Start Graduate",
        "issuer": "Amazon Web Services",
        "logo": "https://images.credly.com/images/44e2c252-5d19-4574-9646-005f7225bf53/image.png",
        "color": "#FF9900",
        "description": "Completed AWS re/Start cloud and professional-skills training.",
        "category": "Cloud",
        "url": "https://www.credly.com/org/amazon-web-services/badge/aws-re-start-graduate"
      },
      {
        "id": "microsoft-azure-ai-fundamentals-ai-900-",
        "name": "Microsoft Certified: Azure AI Fundamentals (AI-900)",
        "issuer": "Microsoft",
        "logo": "https://swiftanalytics.uk/images/training/fundamentals.webp",
        "color": "#0078D4",
        "description": "Microsoft certification earned May 29, 2026. Active and online verifiable.",
        "category": "AI",
        "url": "https://learn.microsoft.com/en-us/users/faithnhlamulokubayi-5144/credentials/certification/azure-ai-fundamentals?tab=credentials-tab",
        "linkType": "verification"
      },
      {
        "id": "microsoft-ai-skills-fest-2026",
        "name": "Microsoft AI Skills Fest 2026",
        "issuer": "Microsoft",
        "logo": "https://images.credly.com/images/082c8d0c-5232-4597-b6c4-6bebcc4f3046/blob",
        "color": "#0078D4",
        "description": "Earned AI Skills Fest digital badge.",
        "category": "AI",
        "url": "https://www.credly.com/org/microsoft-certification/badge/ai-skills-fest-2026"
      },
      {
        "id": "data-fundamentals",
        "name": "Data Fundamentals",
        "issuer": "IBM SkillsBuild",
        "logo": "https://images.credly.com/images/edaf0f19-2df0-4759-8871-7b1b44687f53/image.png",
        "color": "#1F70C1",
        "description": "Data analysis, data tools and data-science fundamentals.",
        "category": "Data",
        "url": "https://www.credly.com/org/ibm-skillsbuild/badge/data-fundamentals"
      },
      {
        "id": "future-aws-ai-programmer-nanodegree",
        "name": "Future AWS AI Programmer Nanodegree",
        "issuer": "Udacity & AWS",
        "logo": "images/udacity-provider.svg",
        "color": "#FF9900",
        "description": "Completed hands-on programming and AI projects.",
        "category": "AI",
        "url": "https://www.udacity.com/certificate/e/c5c7fef6-900d-11f1-a6d0-abfd1ed176c2",
        "linkType": "verification"
      },
      {
        "id": "aws-ai-ml-scholars-programme",
        "name": "AWS AI Practitioner Challenge",
        "issuer": "Udacity & AWS",
        "logo": "images/udacity-provider.svg",
        "color": "#FF9900",
        "description": "Verified Udacity course completion, awarded June 13, 2026, as part of AWS AI learning.",
        "category": "AI",
        "url": "https://www.udacity.com/certificate/e/8597eeea-2861-11f1-a043-af422400a6cb",
        "linkType": "verification"
      }
    ]
  },
  "/api/experience": {
    "experience": [
      {
        "id": "indsafri",
        "role": "AI Engineering Intern",
        "company": "Indsafri",
        "type": "Internship",
        "period": "2026 – Present",
        "current": true,
        "highlights": [
          "Contribute to AI application development and team-based engineering work.",
          "Explore RAG, API development, agent workflows and authentication/access-control concepts.",
          "Collaborate with others to understand system components, integration points and implementation decisions."
        ],
        "tags": [
          "Python",
          "RAG",
          "FastAPI",
          "Collaboration"
        ]
      },
      {
        "id": "fnb",
        "role": "Business Intelligence Analyst Intern",
        "company": "FNB",
        "type": "Internship",
        "period": "Previous role",
        "current": false,
        "highlights": [
          "Extracted and validated data using SQL and SAS.",
          "Supported exploratory analysis, financial reporting and documentation.",
          "Communicated analysis and findings with stakeholders."
        ],
        "tags": [
          "SQL",
          "SAS",
          "Excel",
          "Reporting"
        ]
      }
    ],
    "education": [
      {
        "id": "degree",
        "qualification": "BSc Mathematical Sciences (Computer Science & Statistics)",
        "institution": "University of Limpopo",
        "period": "Completed"
      },
      {
        "id": "secondary",
        "qualification": "National Senior Certificate",
        "institution": "South Africa",
        "period": "Completed"
      }
    ]
  },
  "/api/skills": {
    "skills": [
      {
        "category": "Languages",
        "items": [
          "Python",
          "SQL",
          "JavaScript",
          "TypeScript"
        ]
      },
      {
        "category": "AI / ML",
        "items": [
          "Generative AI",
          "RAG",
          "LangChain",
          "LangGraph",
          "MCP",
          "DeepEval",
          "Embeddings",
          "Scikit-learn"
        ]
      },
      {
        "category": "Cloud & AI Platforms",
        "items": [
          "AWS",
          "AWS EC2",
          "AWS IAM",
          "Microsoft Azure",
          "Groq"
        ]
      },
      {
        "category": "Data & BI",
        "items": [
          "Pandas",
          "MongoDB Atlas",
          "SQL",
          "SAS",
          "Power BI",
          "Data Validation",
          "Data Quality"
        ]
      },
      {
        "category": "Statistics",
        "items": [
          "Regression Analysis",
          "Time Series",
          "Sampling",
          "Experimental Design"
        ]
      },
      {
        "category": "Other Tools",
        "items": [
          "FastAPI",
          "React",
          "GitHub Actions",
          "n8n",
          "Docker",
          "Git",
          "Microsoft Excel"
        ]
      }
    ]
  }
};