# 📚 Reading Analytics Pipeline

## 1. Data Pipeline

### 1.1 Preprocessing Layer

| Step | Responsibility |
| ------ | --------------- |
| **Typing (Schema)** | Define expected types, required fields, constraints, and unique keys (structural contract). |
| **Upload** | Secure file ingestion (size validation, MIME type check, security validation). |
| **Parse** | Structural CSV parsing → rows, columns, delimiters, encoding. Produces raw tabular data (`string`). |
| **Sanitize** | Technical cleanup: trim, escape unsafe characters, encoding normalization. |
| **Normalize** | Standardizes representation (ISO dates, canonical phone, lowercase email, etc.). |
| **Type Casting** | Converts values according to schema (`string → int`, `float`, `date`, `boolean`). |
| **Validation** | Semantic validation based on schema + business rules. |
| **Deduplication** | Removes duplicates (intra-batch or against persistent storage). |

### Consolidations

- `Sanitize + Validation`
- `Normalize + Type Casting`

<br />

## 2. Processing Layer

| Step | Responsibility |
| ------ | --------------- |
| **Indexation** | Create optimized indexes for querying. |
| **Aggregation** | Compute aggregated values (`SUM`, `AVG`, `COUNT`, `GROUP BY`). |
| **Persistence** | Persist data into structured JSON. |
| **Generate Metrics** | Compute derived KPIs. |
| **Generate Graphs / Badges** | Transform metrics into visual representations. |

<br />

## 3. Conceptual Architecture

```text
ContractLayer        → Schema definition
IngestionLayer       → Upload + Parse
CleaningLayer        → Sanitize + Normalize
IntegrityLayer       → Cast + Validate + Deduplicate
StorageLayer         → Persistence + Indexation
ComputationLayer     → Aggregation + Metrics
PresentationLayer    → Graphs / Badges
```

<br />

## 📊 Results Specification

## Conventions

- `Period` = selected time filter (week, month, year (3 months+))
- `historic_in` = date-based inclusion logic
- `Enum` values must be explicit and versioned
- All calculations must be null-safe

<br />

## 4. Visual Components

### 4.1 Leituras [Período]

**Type:** List
**Sort:** `Period DESC`
**Fields**

- `read: boolean`
- `title: string`
- `author: string`
- `rate: boolean`
- `review: boolean`

---

### 4.2 Páginas [Período]

**Type:** Donut Chart
**Formula**

```math
ReadingPercentage = (SUM(readspage) / SUM(totalpages)) * 100
```

**Fields**

- `read: boolean`
- `reads_page: int`
- `total_pages: int`

**Integrity Rule**

```TS
if (reads_page > total_pages) {
    return "Validate inconsistency";
}
```

```TS
if (reads_page == total_pages AND read == true), treat as 100%;
```

<br />

### 4.3 Formato % [Período]

**Type:** Categorical Percentage  

**Formula**

```math
PercentByFormat = QtdByFormat(Period) / QtdByPeriod(Period) * 100
```

**Enum: read_mode**

```TS
0 → pages → physical
1 → porcentagem → ebook
2 → minutagem → audio
```

### 4.4 Resenha Qtd. [Período]

**Type:** Badge (Metric Summary)

**Enum: rate**

```TS
0 → abandonei
1 → nao_gostei
2 → neutro
3 → gostei
4 → adorei
5 → favorito
```

**Rule**
Include:

- All `read == true` OR `reads_page > 0`

### 4.5 Avaliações Qtd. [Período]

**Type:** Badge (Metric Summary)

Include:

```TS
read == true AND reads_page > 0;
```

Uses same `rate` enum as above.

### 4.6 Lidos vs Não Lidos

**Type:** Pie Chart  

**Fields**

- `read`
- `estante`

### 4.7 Estante Mais Ativa

**Type:** Badge  

Definition:
Collection (`estante`) with highest activity in selected period.

---

### 4.8 Ritmo de Leitura

**Type:** Status Badge  

Based on total books read in period.

See classification table below.

---

### 4.9 Registro de Atividade

**Type:** Line Chart  
**Granularity Rules**

| Period | SubPeriod |
| -------- | ---------- |
| Week | Day |
| Month | Week |
| Year | Month |

### 4.10 Avaliações Gerais

**Type:** Bar Chart  

Distribution of `rate` values.

### 4.11 Autores [Período]

**Type:** Ranking List  
**Sort:** DESC  

Fields:

- `author`
- `read`

### 4.12 Progresso Médio por Formato

**Type:** Bar Chart  

**Formula (per format)**

```TS
ProgressMode = AVG(reads_page / total_pages) * 100;
```

Alternative expanded form:

```TS
ProgressMode = (1 / n) * Σ(reads_page_i / total_pages_i) * 100;
```

<br />

## 📈 Reading Rhythm Classification

| Period | Moderado | Sóbrio | Equilibrado | Intenso | Exagerado |
| -------- | ---------- | -------- |------------ | --------- | ----------- |
| Week | 0–1 | 1 | 1–2 | 2–3 | 4+ |
| Month | 0–2 | 2–3 | 4–6 | 7–10 | 11+ |
| Year | 0–12 | 13–24 | 25–50 | 51–100 | 101+ |

<br />

## ✅ Design Principles

- Deterministic calculations
- Explicit enums
- Layer separation
- Null-safe math
- Consistent naming conventions
- Aggregation always derived from validated data
