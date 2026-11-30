# Support-to-Engineering Agent Pipeline — System Architecture

Source: the blog post `src/content/articles/SupportToEngineeringPipelineArticle.jsx`
and its diagram `images/support-agent-pipeline-workflow.svg`. This describes the
pipeline the post explains, not a codebase.

## Components

**Internal (owned by the SaaS company)**

- **Support agent** — an AI agent, deployed with the help of a Microsoft expert,
  that answers product questions and triages bug reports in real time. For each
  report it checks the help docs, checks the seller's setup, then either
  resolves the report or creates a GitHub issue.
- **Coding agent** — an AI agent that runs nightly, reads new GitHub issues,
  drafts an investigation plan for each bug and proposes an implementation
  approach for each feature request. It never merges or ships anything. (The
  case doesn't name it; GitHub Copilot's cloud agent is one documented option.)
- **Engineer** — reviews the coding agent's plan each morning.

**External (services the company uses but doesn't control)**

- **Foundry IQ** (Microsoft, formerly Azure AI Search) — a knowledge base over
  the company's help articles and release notes. Agentic retrieval splits a
  question into subqueries, runs them in parallel, reranks the results and
  returns a grounded answer with citations.
- **Fabric IQ** (Microsoft Fabric workload) — an ontology (preview) of business
  entities such as Seller, Discount and Product, bound to live data in OneLake. It stores definitions and bindings, not the data itself.
  It turns a plain-language question into a query and runs it under Fabric
  permissions.
- **GitHub Issues** — where escalated reports land, and where the coding agent
  and the engineer pick them up.
- **Seller** — the company's customer, a seller on the platform who reports the
  problem.

## Connections

| From → To | Mechanism |
|---|---|
| Seller → Support agent | support ticket / chat |
| Support agent → Foundry IQ | agentic retrieval over the knowledge base |
| Support agent → Fabric IQ | natural-language question → ontology query |
| Support agent → GitHub | creates an issue with full context |
| Coding agent ↔ GitHub | nightly read of new issues, posts its plan |
| Engineer ↔ GitHub | morning review of the issue and the plan |

The key connection is **Support agent → GitHub**: the issue carries what the
seller reported, what the setup check found and which documented explanation
was ruled out, so neither agent nor engineer has to ask the seller again.

## End-to-end scenario

A seller writes in: "We set up a 10% discount, but shoppers are seeing 20% off
at checkout." Foundry IQ finds a help article: when two discounts are active on
the same product, both apply, so two 10% discounts make 20%. Fabric IQ shows the
seller has only one discount running. So the article doesn't explain it, and
it's a real bug. The support agent creates a GitHub issue. Overnight the coding
agent drafts an investigation plan pointing at the code that adds up discounts
at checkout. Next morning an engineer reviews it.
