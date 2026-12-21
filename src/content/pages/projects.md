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

<h2 id="sarcorps">SARCORPS</h2>

I'm a co-founder of [SARCORPS](https://www.sarcorps.com.br/pt). Our team works across roles, with each person focused on a few products. I lead Atena, taking care of the product from planning to delivery, and I also work on Ísis.

<h3 id="isis">Ísis</h3>

**Search and rescue mission coordination support.** Ísis connects case management, geospatial and probabilistic planning, terrestrial and maritime search with drift simulation, sorties, and operational briefings in one workflow, with an AI assistant. It is for SAR coordination centers and planning teams. It supports decision-making and does not replace doctrine or operational responsibility.

Available for technical demonstration. Proof of concept at [EXOP Carranca 2025](https://www.sarcorps.com.br/pt/nosso-trabalho/poc-fab-2025). [Learn about Ísis](https://www.sarcorps.com.br/pt/solucoes/isis).

---

<h3 id="atena">Atena</h3>

**Multi-agency disaster and emergency operations management.** Atena connects events, maps, missions, resources, teams, affected people, shelters, briefings, SITREPs, and decision history. It is for civil defense, firefighters, command centers, and critical infrastructure operators. It does not take authority away from command.

Request a demonstration. [Learn about Atena](https://www.sarcorps.com.br/pt/solucoes/atena).

---

<h2 id="maverick-atc">Maverick ATC</h2>

[Maverick ATC](https://maverickatc.app/) is a hub of air traffic control tools built by a team of controllers. I work on the simulator and I'm a partner in Vector.

<h3 id="maverick">Simulator</h3>

**Radar training, made by controllers.** Practising air traffic control off position usually means outdated tools, or games that don't fit how controllers train. The simulator runs in the browser, with scenarios you can set up and run again, tools built around the controller's workflow, warnings that flag what matters, and a clean radar picture.

Coming soon. [Learn about the simulator](https://maverickatc.app/simulator/).

<h3 id="vector">Vector</h3>

**A free online flight planner and aeronautical map.** Vector brings navigation data, procedures, and airport information into one place: airspace layers, search for fixes, navaids, airports, and airways, SID, STAR, and approach procedures on the map, and flight planning with bearing, distance, and time for each leg.

Available now and free. [Learn about Vector](https://maverickatc.app/vector/).

---

<h2 id="arbitflux">ArbitFlux</h2>

**Stock, sales, and real profit for Amazon resellers.** Alpha. Open-source release in preparation.

### The problem

People who buy products at retail and resell them through Amazon pay much more than Amazon’s fees. There is the prep center, software subscriptions, shipping, and often currency exchange. When each cost sits in its own spreadsheet, a product can look profitable and still lose money.

### Current status

ArbitFlux is in alpha. Its code is private and there is no live demo. An open-source release is in preparation. Further implementation details will be added after they are reviewed for public sharing.
