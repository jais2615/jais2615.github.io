export const emailAddress = "jaismeenkaur2615@gmail.com";

export const links = {
  email: `mailto:${emailAddress}`,
  github: "https://github.com/jais2615",
  linkedin: "https://www.linkedin.com/in/jaismeenkaurr/",
  thesis: "https://github.com/jais2615/quantum-noise-predictor",
};

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  category: string;
  date: string;
  context: string;
  summary: string;
  stack: string[];
  metrics: [string, string][];
  steps: [string, string][];
  sections: [string, string][];
  repo?: string;
  demo?: string;
  deck?: string;
  toolsHeading?: string;
};

export const amazon: CaseStudy = {
  slug: "amazon", name: "Amazon India", title: "From reconciliation requests to resolution", category: "Software development internship",
  date: "May – July 2026 · Gurugram, India", context: "Software Development Engineer Intern",
  summary: "I built an LLM-powered reconciliation workflow that turned recurring financial requests into repeatable, tool-driven investigations.",
  stack: ["Python", "MCP", "AWS Athena", "Glue", "DynamoDB", "S3", "IAM", "React", "TypeScript"],
  metrics: [["7", "query types automated"], ["5+ hrs → ~15 min", "triage time"], ["83%", "resolution in a production run"]],
  steps: [["Requests", "Seven recurring request types were reconstructed from email threads and expressed as modular agent skills."], ["Agent skills", "The LLM selects the relevant workflow and calls structured tools exposed by a Python MCP server."], ["Compound MCP tools", "A compound tool executes sequential sub-tools, reducing the intermediate context the model has to retain."], ["Resolution or escalation", "SQL validation and controlled tool access help prevent unsafe queries. Work logs support traceability, and Slack alerts route edge cases to a human reviewer."]],
  sections: [
    ["Turning undocumented work into software", "The reconciliation workflows lived in email threads. I reconstructed seven workflows and translated each into a modular skill so the agent could repeat the relevant investigation for each request type."],
    ["Orchestration and context", "Sequential tool calls grew the context window and degraded model attention. I grouped related calls in compound MCP tools and used prompt guardrails to reduce hallucinations and protect sensitive data."],
    ["Data pipelines and permissions", "I worked across Athena, Glue, DynamoDB and S3, creating least-privilege IAM roles and deploying Glue jobs to process enriched production data for reconciliation."],
    ["Self-service data sharing", "I also built a React and TypeScript micro-frontend with a seven-step wizard that guided users through a data-sharing workflow."],
    ["Production outcomes", "The system reduced triage from over five hours to approximately fifteen minutes. One production run resolved 83% of requests, with Slack alerts handling edge cases. The workflow diagram summarizes CV-disclosed responsibilities."],
  ],
};

export const projects: CaseStudy[] = [
  {
    slug: "clockback", name: "ClockBack", title: "Chargeback dispute resolution", category: "Software Engineering",
    date: "July 2026", context: "AMEX CodeStreet Hackathon 2026",
    summary: "A dispute workspace that extracts candidate evidence with AI and uses deterministic rules to produce auditable recommendations.",
    stack: ["Next.js 14", "FastAPI", "SQLAlchemy", "SQLite", "Gemini", "Qwen", "Python", "MCP-style tools"],
    metrics: [["3", "role-based workspaces"], ["12", "demo dispute cases"]],
    steps: [["Evidence intake", "Card members and merchants submit statements and supporting files."], ["AI extraction", "Gemini or Qwen proposes structured evidence from text and supported attachments."], ["Evidence mapping", "The workflow records candidate evidence and maps it to the dispute reason."], ["Deterministic evaluation", "Rules assess the evidence and record an explainable recommendation for operations review."]],
    sections: [
      ["Disputes as a product workflow", "Card members can file and track disputes. Merchants can respond to Retrieval Requests. Operations can review evidence, manage deadlines and resolve or escalate cases. The timeline keeps outcomes and lifecycle events visible."],
      ["A clear boundary for AI", "Language models extract candidate evidence. The Python rule engine owns recommendation logic and explains which requirements are satisfied or missing. Operations retains control over human review and resolution."],
      ["Structured backend tools", "FastAPI exposes the workflow to the Next.js UI. The MCP-style registry provides case retrieval, timeline access, evidence handling, rule evaluation and Retrieval Request creation. SQLAlchemy and SQLite persist the audit trail."],
    ], repo: "https://github.com/jais2615/ClockBack",
  },
  {
    slug: "codematch", name: "CodeMatch", title: "Semantic code equivalence", category: "AI / ML",
    date: "August 2026", context: "TuneQuest · IITG.ai",
    summary: "A fine-tuned Gemma model that evaluates whether two pieces of code implement the same behaviour.",
    stack: ["Gemma 3 1B IT", "LoRA", "Python", "Mixed precision", "Model evaluation"],
    metrics: [["0.9705", "validation F1"], ["0.97247", "Kaggle leaderboard score"], ["3rd", "TuneQuest rank"]],
    steps: [["Prepare 120K pairs", "Deduplicate examples, filter conflicting labels and apply length-based cleaning."], ["Fine-tune Gemma", "LoRA adapts 13M trainable parameters using 384 tokens per function and 800-token inputs."], ["Validate and select", "Measure F1 on validation data and choose a decision threshold of 0.750."], ["Evaluate", "The submission scored 0.97247 on the Kaggle leaderboard."]],
    sections: [
      ["Dataset quality", "The pipeline starts with 120,000 code pairs. Deduplication, conflict filtering and length-based cleaning improve the consistency of the training examples."],
      ["Training within a compute budget", "The model trains for 4,000 steps at an effective batch size of 16, using gradient accumulation, checkpointing and mixed precision."],
      ["Thresholding as a modelling decision", "Validation F1 reached 0.9705 at a 0.750 threshold. The Kaggle leaderboard score is a separate evaluation result, and the entry placed third in TuneQuest."],
    ], repo: "https://github.com/jais2615/CodeMatch",
  },
  {
    slug: "assignment-autograder", name: "Assignment Autograder", title: "Automated grading and code feedback", category: "Software Engineering",
    date: "August 2025", context: "CSEA · IIT Guwahati",
    summary: "A full-stack grading tool combining automated tests, rubric scores, code quality checks and similarity analysis.",
    stack: ["FastAPI", "React", "MongoDB", "Gemini", "Pylint", "Porter stemming", "TF-IDF", "Cosine similarity", "SHA-256"],
    metrics: [],
    steps: [["Submission", "A React interface collects code for processing by FastAPI."], ["Duplicate check", "SHA-256 detects identical submissions before redundant grading or API calls."], ["Grading and feedback", "Automated tests, rubric scoring, Pylint and Gemini contribute separate grading signals."], ["Similarity review", "Porter stemming, TF-IDF and cosine similarity flag potentially overlapping submissions."]],
    sections: [["Multiple signals for grading", "The application combines automated test execution and rubric scoring with Pylint diagnostics and Gemini feedback. FastAPI serves the React frontend, with MongoDB backing the platform."], ["Exact duplicates and near matches", "SHA-256 identifies exact duplicates before external calls. The separate plagiarism pipeline normalizes text with Porter stemming, represents submissions with TF-IDF and compares them with cosine similarity. A similarity flag gives reviewers a lead to investigate."]],
    repo: "https://github.com/shrish-29331/Assignment-Autograder",
  },
  {
    slug: "pricesense", name: "PriceSense", title: "Data-driven dynamic pricing", category: "Data Science & Analytics",
    date: "January 2026", context: "E-Cell · IIT Guwahati",
    summary: "A pricing policy model that links customer segmentation, demand behaviour and business trade-offs.",
    stack: ["Python", "SQL", "Pandas", "K-Means", "Markov Decision Process"],
    metrics: [["50,000+", "transactions analysed"], ["3", "demand profiles"], ["8–12%", "simulated gross margin improvement"]],
    steps: [["Aggregate transactions", "Clean and group records by customer, product, geography and occasion."], ["Segment demand", "Use K-Means to identify three buying profiles."], ["Model pricing policy", "Use a Markov Decision Process to derive revenue-maximising policies and map segment price bands."], ["Back-test", "Estimate margin changes under simulated demand scenarios."]],
    sections: [["From transaction data to demand profiles", "Python and SQL prepare more than 50,000 transactions. Aggregations surface purchase patterns across products, locations and occasions, and K-Means groups customers into three demand profiles."], ["Translate profiles into decisions", "The MDP-based engine derives pricing policies. Segment-specific bands incorporate elasticity and willingness-to-pay thresholds to mitigate cannibalisation."], ["Measure the policy in simulation", "Back-testing under simulated demand scenarios estimated an 8–12% gross margin improvement. This figure describes the simulation."]],
    repo: "https://github.com/jais2615/PriceSense",
    deck: "https://github.com/shrish-29331/PriceSense/blob/main/Project_PriceSense_PPT.pdf",
  },
  {
    slug: "news2nifty", name: "News2Nifty", title: "Next-day NIFTY 50 movement", category: "Applied Machine Learning",
    date: "April 2025", context: "Finance & Economics Club · IIT Guwahati",
    summary: "An end-to-end forecasting application that combines financial news sentiment with market time series.",
    stack: ["Python", "TensorFlow", "LSTM", "Selenium", "VADER", "Streamlit", "NewsData.io", "yfinance", "Plotly"],
    metrics: [["10 years", "historical data"], ["80%", "CV-reported directional accuracy"]],
    steps: [["Collect", "Gather financial headlines with Selenium and combine them with NIFTY 50 close prices."], ["Engineer features", "Compute VADER sentiment and combine it with technical indicators such as RSI and SMA."], ["Train", "Fit a sequential TensorFlow LSTM to historical price and sentiment features."], ["Serve", "Streamlit integrates live news and market feeds, cached inference and Plotly charts."]],
    sections: [["Build the dataset", "The project uses ten years of Google News headlines processed with VADER compound sentiment. Market closing prices, RSI and SMA provide the time-series context."], ["Evaluate direction", "The sequential LSTM achieved 80% directional accuracy in the CV-reported evaluation of next-day NIFTY 50 direction. The metric describes directional predictions in that evaluation."], ["Deliver an application", "Streamlit combines NewsData.io and yfinance with URL-based headline extraction, cached model and API results, persisted inference, prediction history and Plotly visualisations."]],
    repo: "https://github.com/jais2615/News2Nifty", demo: "https://news2nifty.streamlit.app/",
  },
  {
    slug: "carsync", name: "CarSync", title: "Automotive customer experience and lead intelligence", category: "Product & Analytics",
    date: "March 2026", context: "Campus finalist · Maruti Suzuki Innovation Hackathon",
    summary: "A car-buying journey that connects discovery, shortlisting, and test drives with better-timed dealer follow-up.",
    toolsHeading: "Methods",
    stack: ["Customer journey mapping", "Preference-based ranking", "Time-decayed lead scoring"],
    metrics: [["5", "purchase criteria for vehicle matching"], ["6", "signals in the lead model"], ["72 hours", "lead-scoring window"]],
    steps: [
      ["Map the journey", "Identify where digital leads drop off between discovery and dealer follow-up."],
      ["Rank vehicles", "Turn preferences for budget, running cost, comfort, features, and performance into ranked recommendations."],
      ["Prioritize follow-up", "Use six intent signals with time decay over 72 hours to help dealers prioritize recent, high-intent interest."],
    ],
    sections: [
      ["The customer journey", "CarSync connects vehicle discovery, shortlisting, and test drives in one flow. The matching engine narrows the shortlist around the buyer’s own priorities."],
      ["The dealer handoff", "The lead-intelligence model combines six signals into a buyer-intent score. Time decay gives more weight to recent activity so dealers can decide whom to contact first."],
    ],
    repo: "https://github.com/jais2615/CarSync",
    deck: "https://github.com/jais2615/CarSync/blob/main/Reimagining-the-Customer-Experience-A-Data-Driven-Customer-Journey-for-Automotive-OEMs.pdf",
  },
  {
    slug: "ixigo-product-strategy", name: "Ixigo", title: "Product strategy and feature proposals", category: "Product Strategy",
    date: "August 2026", context: "Independent product case study",
    summary: "Research, prioritization, and a four-phase roadmap for student trip planning, urgent bookings, and AI-assisted travel.",
    toolsHeading: "Methods",
    stack: ["Market research", "Competitor analysis", "RICE prioritization", "Roadmapping"],
    metrics: [["3", "feature proposals"], ["8 → 2 min", "booking time target"], ["3 → 1 days", "refund time target"]],
    steps: [
      ["Research", "Review competitors and map user pain points across trip planning, booking, and refunds."],
      ["Propose", "Develop TripMate for student trips, RapidRoute for emergency bookings, and Tara 2.0 for AI-assisted planning."],
      ["Prioritize", "Use RICE to sequence the initiatives into a four-phase roadmap."],
    ],
    sections: [
      ["Three different travel needs", "TripMate helps students plan trips around a budget. RapidRoute focuses on urgent bookings. Tara 2.0 extends the AI assistant to support travel planning across modes."],
      ["What success would look like", "The roadmap proposes reducing booking time from eight minutes to two and refund turnaround from three days to one. These are proposed targets for the case study."],
    ],
    repo: "https://github.com/jais2615/ixigo-product-makeover",
    deck: "https://github.com/jais2615/ixigo-product-makeover/blob/main/IXIGO_MAKEOVER.pdf",
  },
];

export const skills = [
  ["Programming", "C++, Python, SQL", "/work/amazon/", "Amazon"],
  ["ML frameworks", "TensorFlow, Scikit-learn, PyTorch", "/work/news2nifty/", "News2Nifty"],
  ["Web technologies", "HTML, CSS, React, Streamlit", "/work/assignment-autograder/", "Assignment Autograder"],
  ["Data analysis", "NumPy, Pandas, Matplotlib, Seaborn", "/work/pricesense/", "PriceSense"],
  ["Databases", "MongoDB, SQLite", "/work/clockback/", "ClockBack"],
  ["Product & strategy", "KPI trees, GTM strategy, A/B testing, RICE prioritization", "/work/ixigo-product-strategy/", "Ixigo"],
  ["Tools", "AWS, Power BI, Excel, Git, GitHub", "/work/amazon/", "Amazon"],
];
