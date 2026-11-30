# System Architecture Diagram

This diagram shows the support-to-engineering agent pipeline: two AI agents, the
services they consult, and how a seller's report reaches its most important
hand-off point: **GitHub Issues**.

## How it reaches GitHub

The support agent only writes to GitHub after two checks: Foundry IQ for a
documented explanation, and Fabric IQ for the seller's actual setup. The issue it
creates carries both answers, which is what lets the nightly coding agent and the
morning engineer start from facts instead of asking the seller again.

## Diagram

```mermaid
flowchart LR
    Seller(["Seller<br/>reports a problem"])

    subgraph Support["Support side (real time)"]
        SA["Support agent<br/>triages reports"]
    end

    FIQ[["Foundry IQ<br/>help articles"]]
    FAB[["Fabric IQ<br/>ontology over OneLake"]]
    GH[["GitHub Issues<br/>escalated reports"]]

    subgraph Eng["Engineering side (nightly)"]
        CA["Coding agent<br/>drafts plans"]
        ENG["Engineer<br/>morning review"]
    end

    Seller -->|"ticket"| SA
    SA -->|"agentic retrieval"| FIQ
    FIQ -.->|"cited answer"| SA
    SA -->|"NL query"| FAB
    FAB -.->|"seller's discounts"| SA
    SA -->|"new issue"| GH
    CA -->|"nightly read"| GH
    CA -->|"posts plan"| GH
    ENG -->|"morning review"| GH

    classDef external fill:#333,stroke:#999,color:#fff;
    class FIQ,FAB,GH external;
```

**Reading the diagram:**

- Solid arrows = request/command direction; dashed = returned answer.
- Dark boxes = services the company depends on but doesn't control.
