# ![MappChart logo](./public/logo.png)

## Overview

**MappChart** is a client-side web application that analyzes reading data from `.csv` files exported by **Maratona.app**, generating charts, metrics and insights.
All processing is performed entirely in the browser.

- [Data](docs/data.md)

<br />

<!-- @TODO: Mudar links -->
[![Notion](https://img.shields.io/badge/Notion-000000?style=for-the-badge&logo=notion&logoColor=white)](https://www.notion.so/)
[![Behance](https://img.shields.io/badge/Behance-1769FF?style=for-the-badge&logo=behance&logoColor=white)](https://www.behance.net/portfolio/editor?project_id=242387825)

## Features

- CSV upload
- Client-side CSV parsing (JSON?)
- Schema validation
- Data normalization
- ISBN-based deduplication
- Metrics derivation
- Interactive charts
- Session-based badge system
- Time-based analysis:
  - Weekly
  - Monthly
  - Yearly (current year only)

## Processing Pipeline

CSV Upload  
→ Parse CSV (PapaParse)  
→ Validate Schema (Zod)  
→ Normalize Data  
→ Remove Duplicates (ISBN)  
→ Derive Metrics  
→ Generate Charts
→ Render Dashboard  

CSV is never persisted.  
JSON is used strictly as an in-memory internal representation.

## Tech Stack

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![ECharts](https://img.shields.io/badge/ECharts-DataViz-AA344D)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Utility--First-38B2AC?logo=tailwindcss&logoColor=white)
![ClientSide](https://img.shields.io/badge/Processing-Client--Side-success)
![Privacy](https://img.shields.io/badge/Data-100%25%20Client--Side-informational)
![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-black?logo=github)

## CSV Fields Used

| Field | Type | Notes |
| ------ | ------ | ------ |
| isbn | string | ISBN-13 or ASIN |
| titulo | string | Book title |
| autoria | string | Author(s) |
| lido | string | Boolean-like |
| modo_leitura | number | Observed values: 0, 1, 2 |
| historico_em | number | Unix timestamp (ms) |
| estante | string | Shelf name |
| estante_visibilidade | string | Public / Private |
| avaliacao | string | Rating |
| resenha | string[] | Free text |

1. Duplicate entries may exist and are deduplicated using `isbn`.

2. Private shelves can be included or excluded (public-only mode).

## Constraints

- ❌ No backend
- ❌ No persistence
- ❌ No authentication
- ❌ No cross-session memory
- 🛑 Analysis limited to the current year
- 🛑 Dependent on Maratona.app CSV schema stability
