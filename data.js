// Flashcard content for Claude Certified Architect – Foundations (CCA-F / CCAR-F)
// Domains and weights reflect Anthropic's published exam blueprint.

const DOMAINS = [
  { id: "agentic", name: "Agentic Architecture & Orchestration", weight: 27, color: "#c15f3c" },
  { id: "claudecode", name: "Claude Code Configuration & Workflows", weight: 20, color: "#3c7dc1" },
  { id: "prompt", name: "Prompt Engineering & Structured Output", weight: 20, color: "#8a5cc1" },
  { id: "tools", name: "Tool Design & MCP Integration", weight: 18, color: "#3c9c6b" },
  { id: "context", name: "Context Management & Reliability", weight: 15, color: "#c1a13c" },
];

const CARDS = [
  // ---------- Agentic Architecture & Orchestration ----------
  {
    domain: "agentic",
    term: "The Agentic Loop",
    detail:
      "The core cycle an agent runs: gather context, take an action (usually a tool call), verify the result, and repeat until the task is done or a limit is hit. Architecting agents mostly means shaping this loop, not writing one-off prompts.",
  },
  {
    domain: "agentic",
    term: "Deterministic Workflow vs. Model-Directed Agent",
    detail:
      "A workflow is fixed code that calls the model at defined steps — predictable, cheap, and easy to test. An agent lets the model decide what to do next dynamically. Choose a workflow when the task path is known in advance; choose an agent when the path is genuinely open-ended.",
  },
  {
    domain: "agentic",
    term: "Orchestrator-Worker Pattern",
    detail:
      "A coordinator agent decomposes a goal into subtasks, delegates each to a specialized worker (sub)agent, then integrates the results. Keeps individual workers' context small and focused instead of one agent doing everything.",
  },
  {
    domain: "agentic",
    term: "Hub-and-Spoke Coordination",
    detail:
      "A multi-agent topology where a central hub agent routes work out to specialized spoke agents and aggregates what comes back. Spokes don't talk to each other directly, which keeps coordination logic and failure modes centralized and easier to reason about.",
  },
  {
    domain: "agentic",
    term: "Subagent Spawning & Task Decomposition",
    detail:
      "Breaking a large, ambiguous goal into smaller subtasks, each handed to a dedicated subagent with its own isolated context window. Reduces context pollution and lets subagents specialize, at the cost of coordination overhead.",
  },
  {
    domain: "agentic",
    term: "Iteration Limits",
    detail:
      "A host-enforced cap on how many tool-call loops an agent may run before it's forced to stop. This is safety enforced outside the model — the model can't be trusted alone to know when to quit, so the harness bounds cost and runaway behavior.",
  },
  {
    domain: "agentic",
    term: "Session / State Management",
    detail:
      "How conversation and task progress persists across turns, tool calls, or agent handoffs — e.g. in memory, a file, or a database — so an interrupted or long-running agent can resume without losing critical progress.",
  },
  {
    domain: "agentic",
    term: "Human-in-the-Loop (HITL) Review",
    detail:
      "A mandatory checkpoint where a human must approve before a high-risk or irreversible action (sending an email, deploying code, spending money) proceeds. Architected as a hard gate in the workflow, not a suggestion to the model.",
  },
  {
    domain: "agentic",
    term: "Cost, Latency & Nondeterminism Tradeoffs",
    detail:
      "Agentic flexibility isn't free: more autonomy generally means more tokens burned, more round-trips (latency), and less predictable output. A good architect picks the minimum amount of agentic freedom the task actually requires.",
  },
  {
    domain: "agentic",
    term: "Context Passing Between Agents",
    detail:
      "A deliberate design choice about what a coordinator hands to a subagent (or gets back): the full transcript, a condensed summary, or discrete structured facts. Passing too much wastes tokens and dilutes focus; passing too little loses information the subagent needs.",
  },

  // ---------- Claude Code Configuration & Workflows ----------
  {
    domain: "claudecode",
    term: "CLAUDE.md Hierarchy",
    detail:
      "Instructions load from multiple scopes — user-level (~/.claude/CLAUDE.md), project-level (repo root), and directory-level — with more specific scopes layering on top of broader ones. Lets teams share baseline conventions while individuals or subfolders add local context.",
  },
  {
    domain: "claudecode",
    term: ".claude/rules/ (Path-Scoped Rules)",
    detail:
      "Rule files with YAML frontmatter that only apply when Claude touches matching file paths (e.g. rules that only load for *.sql files). Keeps instructions relevant and out of context when they're not needed.",
  },
  {
    domain: "claudecode",
    term: "Slash Commands",
    detail:
      "Reusable custom commands (markdown files, e.g. /review) that trigger a predefined prompt or workflow on demand, instead of re-typing the same instructions every time.",
  },
  {
    domain: "claudecode",
    term: "Hooks",
    detail:
      "User-defined shell commands that fire automatically on lifecycle events (PreToolUse, PostToolUse, Stop, etc.), enforcing validation or policy outside the model's control — the model can't talk its way past a hook.",
  },
  {
    domain: "claudecode",
    term: "Permissions Management",
    detail:
      "Allow / deny / ask rules that govern which tools or shell commands Claude Code may run without prompting the user. Central lever for balancing autonomy against safety in a given environment.",
  },
  {
    domain: "claudecode",
    term: "Skills & SKILL.md",
    detail:
      "Packaged, discoverable instruction sets (with frontmatter metadata) that extend what Claude knows how to do for a specific recurring task, loaded on demand rather than always being in context.",
  },
  {
    domain: "claudecode",
    term: "Headless / Non-Interactive Mode (-p flag)",
    detail:
      "Running Claude Code programmatically — no interactive REPL — by passing a prompt directly, e.g. `claude -p \"...\"`. The foundation for scripting Claude Code inside automation and CI/CD.",
  },
  {
    domain: "claudecode",
    term: "--output-format json",
    detail:
      "A flag that makes Claude Code emit structured JSON instead of plain text, so pipelines can reliably parse results, exit codes, and metadata rather than scraping free-form output.",
  },
  {
    domain: "claudecode",
    term: "Claude Agent SDK",
    detail:
      "A programmatic framework for building custom agents on the same agent loop, tools, and permission model that powers Claude Code — for teams that want Claude Code's engine embedded in their own product rather than the CLI itself.",
  },
  {
    domain: "claudecode",
    term: "Plan Mode",
    detail:
      "A Claude Code mode where Claude proposes a plan of action and waits for explicit approval before making any changes — a built-in human-in-the-loop gate for higher-stakes edits.",
  },
  {
    domain: "claudecode",
    term: "CI/CD Integration",
    detail:
      "Using Claude Code headlessly inside pipelines — automated PR review, test generation, changelog drafting — typically combining -p, --output-format json, and scoped permissions so runs are unattended but bounded.",
  },
  {
    domain: "claudecode",
    term: "context: fork",
    detail:
      "A configuration that runs a subagent or command in an isolated context rather than inheriting the parent conversation's full history — trading shared context for a clean, focused window.",
  },
  {
    domain: "claudecode",
    term: "allowed-tools Restriction",
    detail:
      "Scoping exactly which tools a given command, subagent, or skill is permitted to call. Narrowing the toolset is a safety and reliability lever, not just convenience — fewer tools means fewer ways to go wrong.",
  },

  // ---------- Prompt Engineering & Structured Output ----------
  {
    domain: "prompt",
    term: "Few-Shot Prompting",
    detail:
      "Providing example input/output pairs in the prompt to steer behavior — most valuable exactly at the ambiguous edge cases where instructions alone are easy to misread.",
  },
  {
    domain: "prompt",
    term: "XML Organization in Prompts",
    detail:
      "Using tags like <instructions>, <context>, <examples> to clearly separate parts of a prompt. Makes long prompts easier for the model to parse correctly and easier for humans to maintain.",
  },
  {
    domain: "prompt",
    term: "tool_use with JSON Schema",
    detail:
      "Defining a tool's expected input as a strict JSON schema so the model's tool calls are structurally constrained — reducing malformed calls versus relying on free-text instructions alone.",
  },
  {
    domain: "prompt",
    term: "Validation-Retry Loop",
    detail:
      "Programmatically checking a model's structured output against a schema or business rule, and automatically re-prompting (often with the specific error) when it fails, instead of accepting invalid output silently.",
  },
  {
    domain: "prompt",
    term: "Decision Boundaries (Positive / Negative / Ambiguous)",
    detail:
      "Explicitly telling the model what counts as a clear yes, a clear no, and what to do with cases in between — undefined boundaries are where models are most likely to behave inconsistently.",
  },
  {
    domain: "prompt",
    term: "Semantic vs. Syntactic Correctness",
    detail:
      "Output can be syntactically valid (well-formed JSON matching the schema) while still being semantically wrong (false, illogical, or unsupported). Validation needs to check both, not just parse success.",
  },
  {
    domain: "prompt",
    term: "Factual Support Verification",
    detail:
      "Checking that a model's claims are actually grounded in the source material it was given, rather than plausible-sounding but unsupported — critical wherever hallucination risk has real consequences.",
  },
  {
    domain: "prompt",
    term: "Nullable Fields",
    detail:
      "Designing an output schema so a field can be explicitly null/unknown when the source data doesn't support a value — this beats forcing the model to guess just to satisfy the schema.",
  },
  {
    domain: "prompt",
    term: "Multi-Pass Review Loops",
    detail:
      "Chaining multiple model passes — draft, then critique, then revise — to improve output quality beyond what a single pass reliably achieves, at the cost of extra latency and tokens.",
  },
  {
    domain: "prompt",
    term: "System Prompt vs. User Prompt",
    detail:
      "The system prompt carries persistent role, tone, and constraint instructions that apply across the whole interaction; the user prompt carries the specific per-turn task or question.",
  },

  // ---------- Tool Design & MCP Integration ----------
  {
    domain: "tools",
    term: "Model Context Protocol (MCP)",
    detail:
      "An open, client-server standard for connecting models to external tools, data, and prompts in a uniform way — instead of every integration being a bespoke, one-off API wrapper.",
  },
  {
    domain: "tools",
    term: "MCP Tools vs. Resources vs. Prompts",
    detail:
      "Three distinct primitives an MCP server can expose: tools are callable actions the model invokes, resources are readable data/context, and prompts are reusable prompt templates the server offers to clients.",
  },
  {
    domain: "tools",
    term: "Tool Naming & Description Design",
    detail:
      "Clear, unambiguous tool names and descriptions so the model reliably picks the right tool and fills in its arguments correctly — vague names cause wrong-tool selection even when the right tool exists.",
  },
  {
    domain: "tools",
    term: "Input Schema Design",
    detail:
      "Defining a tool's required vs. optional parameters, types, and constraints precisely — a well-constrained schema prevents malformed calls before they ever reach your code.",
  },
  {
    domain: "tools",
    term: "Output Contract",
    detail:
      "A predictable, well-documented shape for what a tool returns, so both the model and any downstream code can rely on its structure rather than parsing loosely-formatted text.",
  },
  {
    domain: "tools",
    term: "Error Categories & isRetryable",
    detail:
      "Classifying tool failures (e.g. transient network error vs. permanent invalid-input error) and flagging whether a retry could plausibly succeed — lets an agent decide to retry, adjust, or give up instead of looping blindly.",
  },
  {
    domain: "tools",
    term: "Human-Readable Error Messages",
    detail:
      "Designing tool error output the model can actually understand and act on (what went wrong, what to try instead), rather than an opaque status code that just triggers a dead-end retry.",
  },
  {
    domain: "tools",
    term: "Stop Reasons: tool_use vs. end_turn",
    detail:
      "An API response field indicating why Claude stopped generating: tool_use means it wants to call a tool and expects a result back; end_turn means it has finished its turn. Architects use this to drive the orchestration loop correctly.",
  },
  {
    domain: "tools",
    term: ".mcp.json",
    detail:
      "A project-level configuration file declaring which MCP servers a project connects to and how to launch/reach them — checked into the repo so the toolset is reproducible for the whole team.",
  },
  {
    domain: "tools",
    term: "Transport Selection (stdio vs. HTTP/SSE)",
    detail:
      "Choosing how an MCP client and server communicate: stdio suits local, same-machine processes; HTTP/SSE suits remote or shared servers. The choice affects latency, deployment, and multi-client access.",
  },
  {
    domain: "tools",
    term: "Server Boundaries",
    detail:
      "Deciding what functionality belongs together in one MCP server versus split across servers, based on cohesion, security isolation, and independent deployability — not just convenience.",
  },
  {
    domain: "tools",
    term: "Tool Overlap Resolution",
    detail:
      "Avoiding or resolving situations where multiple available tools could plausibly satisfy the same request — overlap confuses tool selection and increases the odds of the wrong one being called.",
  },
  {
    domain: "tools",
    term: "Safe Capability Selection (Least Privilege)",
    detail:
      "Exposing to the model only the minimal set of tool capabilities actually needed for the task at hand, rather than a broad toolkit \"just in case\" — smaller attack surface, fewer wrong-tool errors.",
  },

  // ---------- Context Management & Reliability ----------
  {
    domain: "context",
    term: "Context Window Management",
    detail:
      "Actively curating what stays inside the model's limited context so it remains relevant and within budget, instead of passively letting the transcript grow until it's truncated or degrades quality.",
  },
  {
    domain: "context",
    term: "Compaction",
    detail:
      "Summarizing or compressing older conversation history to free up context space while trying to preserve the facts that still matter — a key technique for long-running agent sessions.",
  },
  {
    domain: "context",
    term: "Retrieval Strategies (RAG)",
    detail:
      "Fetching only the relevant external information on demand at the moment it's needed, instead of stuffing an entire knowledge base into context upfront — trades a retrieval step for much better token efficiency.",
  },
  {
    domain: "context",
    term: "Prompt Caching",
    detail:
      "Reusing a cached prefix of a prompt across multiple requests so repeated context (system prompt, docs, tool defs) doesn't have to be reprocessed each time — cuts both latency and cost.",
  },
  {
    domain: "context",
    term: "Durable State Separation",
    detail:
      "Storing important facts or task state outside the conversation itself (files, a database, structured memory) rather than relying on it surviving inside a context window that can be compacted or dropped.",
  },
  {
    domain: "context",
    term: "Escalation Procedures",
    detail:
      "A defined path for an agent to hand off to a human, or to a higher-capability process, when it's stuck, uncertain, or facing a high-stakes decision it shouldn't make alone.",
  },
  {
    domain: "context",
    term: "Confidence Handling",
    detail:
      "Designing the system so the model (or the surrounding logic) explicitly signals low confidence rather than silently guessing — a prerequisite for meaningful escalation and human review.",
  },
  {
    domain: "context",
    term: "Fact Preservation & Provenance",
    detail:
      "Tracking where a retained fact or claim originally came from, so it can be verified, audited, or corrected later rather than becoming an untraceable assertion buried in a summary.",
  },
  {
    domain: "context",
    term: "Structured Records vs. Prose Summaries",
    detail:
      "Preferring structured data (e.g. JSON key/value state) over free-text summaries when information needs to be reliably machine-read later — prose is lossy and hard to query precisely.",
  },
  {
    domain: "context",
    term: "Unresolved Field Documentation",
    detail:
      "Explicitly marking a field as \"could not be determined\" rather than silently omitting it or guessing a plausible-looking value — keeps downstream consumers from mistaking a guess for a verified fact.",
  },

  // ---------- Example workflows / scenarios ----------
  {
    domain: "agentic",
    term: "Example: Customer Support Resolution Agent",
    detail:
      "A scenario testing first-contact resolution: the agent should resolve what it safely can, and escalate to a human the moment it hits a decision boundary it isn't confident about — testing both agentic loop design and escalation procedures together.",
  },
  {
    domain: "agentic",
    term: "Example: Multi-Agent Research System",
    detail:
      "A coordinator delegates research subtasks to specialized subagents, each working in its own context, then merges their findings back — testing orchestrator-worker design and disciplined context passing.",
  },
  {
    domain: "claudecode",
    term: "Example: Claude Code in CI/CD",
    detail:
      "An automated PR-review or test-generation pipeline runs Claude Code headlessly with -p and --output-format json, scoped down with allowed-tools and permissions so it's safe to run unattended on every push.",
  },
  {
    domain: "prompt",
    term: "Example: Structured Data Extraction Pipeline",
    detail:
      "Extracting fields from unstructured documents into a strict JSON schema, using nullable fields for missing data and the Message Batches API to process large volumes efficiently and asynchronously.",
  },
];
