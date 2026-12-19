---
title: "Portfolio"
description: "Portfolio of Stanley Lucas: the problem, the decisions, and the result of each project."
---

<h2 id="falcon9">Falcon 9 Telemetry Dashboard</h2>

**A data pipeline and dashboard for historical Falcon 9 launches.** [Code on GitHub](https://github.com/stanley-lucas/falcon9-telemetry-dashboard)

### The problem

Comparing missions, booster landings, and reuse means joining launch records from several endpoints.

### What I built

A Python pipeline that collects and cleans the records, stores them in PostgreSQL, and serves them through an API to an interactive dashboard.

### Decisions that mattered

- **PostgreSQL first.** Launches and boosters are related data. A specialized time-series database can wait until there is a baseline to measure against.
- **Decisions are documented.** The [architecture notes](https://github.com/stanley-lucas/falcon9-telemetry-dashboard/blob/main/ARCHITECTURE.md) explain each choice.

The dataset depends on a community API; data loading depends on that service being available.

**Built with:** Python, FastAPI, PostgreSQL, Streamlit, and Docker. [Read the first build log](/posts/falcon9-dashboard-part-1/)

---

<h2 id="arbitflux">ArbitFlux</h2>

**Stock, sales, and real profit for Amazon resellers.** Alpha. Open-source release in preparation.

### The problem

People who buy products at retail and resell them through Amazon pay much more than Amazon’s fees. There is the prep center, software subscriptions, shipping, and often currency exchange. When each cost sits in its own spreadsheet, a product can look profitable and still lose money.

### Current status

ArbitFlux is in alpha. Its code is private and there is no live demo. An open-source release is in preparation. Further implementation details will be added after they are reviewed for public sharing.
