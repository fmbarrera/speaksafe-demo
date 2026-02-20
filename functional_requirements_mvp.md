# 7. Functional Requirements (MVP)

Let's break these down into modules. This will map cleanly into build phases later.

---

## 7.1 Authentication & Roles (MVP Simplification)

- **FR-1:** The system MUST support at least 2 roles:
  - **Operator:** can create incidents and view own incidents.
  - **Quality:** can view all incidents and dashboards.
- **FR-2:** For MVP, a simple login is sufficient (email + password or even pre-set test users).
- **FR-3:** Session management to keep users logged in during a session.

> *If this is too heavy for MVP, you can initially fake auth with a simple "Choose role: Operator / Quality" on start.*

---

## 7.2 Incident Data Model / Fields

Each incident MUST store at least the following:

| Field | Type / Notes |
|---|---|
| Incident ID | Auto-generated |
| Timestamp | Created datetime |
| Reporter | User ID or name |
| Line | e.g., "Line 3" |
| Station | Optional; e.g., "Station 4" |
| Product / Device type | String |
| Batch / Lot number | String (optional) |
| Incident category | Enum: Assembly, Contamination/Near-miss |
| Severity | Enum: Low, Medium, High |
| Incident description | Free text |
| Estimated downtime minutes | Integer (optional) |
| Estimated scrap quantity | Integer (optional) |
| Suspected cause | Short text |
| Original speech transcript | String |
| Status | Enum: Draft, Submitted *(MVP can just use Submitted)* |

---

## 7.3 Speech Capture & Transcription

- **FR-4:** The system MUST provide a **"Record" button** for the operator to start/stop audio capture.
- **FR-5:** The system MUST send recorded audio to a speech-to-text component (real API or mocked function).
- **FR-6:** The system MUST display the transcribed text to the operator for review.
- **FR-7:** In case of API failure, the system SHOULD allow the operator to **type the description manually**.

---

## 7.4 NLP-Based Field Extraction (Lightweight)

- **FR-8:** The system MUST parse the transcription and suggest values for:
  - Incident category (Assembly vs Contamination)
  - Severity
  - Downtime minutes (if mentioned)
  - Scrap quantity (if mentioned)
  - Suspected cause (short phrase)

- **FR-9:** For MVP, simple heuristic / rules-based extraction is acceptable:
  - Keyword-based category detection
  - Heuristics for severity (e.g., "no injury" → Low, "major delay" → High)
  - Regex/keyword-based extraction for numbers (e.g., "fifteen minutes", "200 units")

- **FR-10:** Operator MUST be able to **override/edit any suggested value**.

---

## 7.5 Incident Review & Submission

- **FR-11:** After automatic extraction, the system MUST show the operator a **review screen** containing:
  - Transcription
  - Structured fields (line, category, severity, downtime, scrap, cause, etc.)
- **FR-12:** Operator MUST be able to **edit each field** before submitting.
- **FR-13:** On submit, the incident MUST be **stored in the database**.
- **FR-14:** A **confirmation message** MUST be shown after successful submission.

---

## 7.6 Incident List & Detail View (Quality Role)

- **FR-15:** Quality users MUST see a **paginated or scrollable list** of incidents.
- **FR-16:** Each incident line SHOULD show:
  - ID, Timestamp, Line, Category, Severity, Product, Reporter
- **FR-17:** Quality users MUST be able to click an incident to see:
  - All structured fields + original transcript

---

## 7.7 Filtering & Basic Dashboard

- **FR-18:** Quality users MUST be able to filter incidents by:
  - Date range
  - Line
  - Category
  - Severity

- **FR-19:** Dashboard MUST show:
  - Count of incidents by category
  - Count of incidents by line
  - Count of incidents by severity

- **FR-20:** For MVP, a simple bar chart, pie chart, or numeric counters is sufficient.
