# 📚 Reading Analytics Pipeline

## Data Pipeline

### Preprocessing Layer

| Step                | Responsibility                                                               |
| :------------------ | :--------------------------------------------------------------------------- |
| **Typing (Schema)** | Define expected types, required fields, and unique keys (`NormalizedEntry`). |
| **Upload**          | Secure file ingestion and MIME type check.                                   |
| **Parse**           | Structural CSV/file parsing into raw tabular data.                           |
| **Sanitize**        | Technical cleanup: trim, escape characters, and encoding normalization.      |
| **Normalize**       | Standardization of formats (dates to ISO, enums to canonical strings).       |
| **Type Casting**    | Converts values: `string` → `number`, `boolean`, `Date`.                     |
| **Validation**      | Semantic rules (e.g., `readPages` cannot exceed `totalPages`).               |
| **Deduplication**   | Removes duplicates based on the record’s unique ID.                          |

<br />

## 2. Processing Layer

| Step                 | Responsibility                                                |
| :------------------- | :------------------------------------------------------------ |
| **Indexation**       | Optimized indexing for filtering by shelf, format, or period. |
| **Aggregation**      | Calculation of sums and counts ($\sum, n$) for the dashboard. |
| **Persistence**      | Data lifecycle management in JSON/state (in-memory).          |
| **Generate Metrics** | Computation of derived KPIs (averages, pace, progress).       |
| **Generate Graphs**  | Transformation of metrics into coordinates for charts/UI.     |

<br />

## 📊 Results Specification (Mathematical Formulas)

### 4.2 Page Progress (Donut)

**Logic:** Converts e-book progress (%) into nominal page volume.

- **E-book Conversion ($P_{current}$):**

$$
P_{current} = \frac{\text{readPages}}{100} \times \text{totalPages}
$$

- **Total Chart Percentage:**

$$
\text{ReadingPercentage} = \left( \frac{\sum P_{current}}{\sum P_{total}} \right) \times 100
$$

**Constraints:**

- $P_{current} \leq P_{total}$
- $\text{totalPages} > 0$

---

### 4.3 Distribution by Format

**Formula:**

$$
\text{PercentByFormat} = \frac{n_{\text{format}}}{n_{\text{total\_entries}}} \times 100
$$

**Where:**

- $n_{\text{total\_entries}}$ = valid entries (read or in progress)

---

### 4.6 Read vs Unread (Pie Chart)

**Correct Formula:**

$$
\text{Read\%} = \text{round} \left( \frac{n_{\text{isRead}}}{n_{\text{total\_shelf}}} \times 100 \right)
$$

**Note:**

- $\text{Unread\%} = 100 - \text{Read\%}$

---

### 4.8 Average Progress by Format (Bar Chart)

**Logic:** Arithmetic mean of individual book progress.

#### For physical books

$$
\text{progress}_i = \min \left( \frac{\text{readPages}_i}{\text{totalPages}_i} \times 100, 100 \right)
$$

#### For e-books

$$
\text{progress}_i = \min(\text{readPages}_i, 100)
$$

#### General formula

$$
\text{AvgProgress} = \frac{1}{n} \sum_{i=1}^{n} \text{progress}_i
$$

**Constraints:**

- $\text{totalPages} > 0$
- $0 \leq \text{progress}_i \leq 100$

---

### 4.11 Author Ranking

**Sorting Criteria (DESC):**

1. **Volume:** $\text{count}(books)$
2. **Recency:** $\max(\text{historyDate})$

---

<br />

## 📈 Reading Rhythm Classification

| Period    | Moderate | Light | Balanced | Intense | Extreme |
| :-------- | :------- | :---- | :------- | :------ | :------ |
| **Week**  | 0–1      | 1     | 1–2      | 2–3     | 4+      |
| **Month** | 0–2      | 2–3   | 4–6      | 7–10    | 11+     |
| **Year**  | 0–12     | 13–24 | 25–50    | 51–100  | 101+    |

<br />

## ✅ Design Principles

- **Deterministic Math:** Same input always produces the same output.
- **Null-safe:** Mandatory check for `totalPages > 0` to prevent `NaN`.
- **Clamping:** Progress values are constrained to the `[0, 100]` range.
- **Consistency:** Centralized enums (physical, ebook, audio).
