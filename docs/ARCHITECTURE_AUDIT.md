# CreatorFlow SaaS Architecture & Codebase Audit (Phase 0)

## 📌 Executive Summary
This document provides a comprehensive audit of the existing CreatorFlow Instagram DM Automation codebase. The goal of this audit is to plan the progressive conversion from the prototype/demo state into a production-grade multi-tenant SaaS backend while preserving 100% of the visual UI components and design system.

---

## 1. What is Already Real
- **Next.js 14 App Router Setup**: Clean project structure with TypeScript, Tailwind CSS, Framer Motion, and PostCSS.
- **UI Component Foundation**:
  - `Header.tsx`, `HeroSection.tsx`, `OpportunitySection.tsx`, `TriggersSection.tsx`, `NichesSection.tsx`, `StepsSection.tsx`, `WhySection.tsx`, `PerformanceSection.tsx`, `TestimonialsSection.tsx`, `Footer.tsx` (Production-ready marketing & visual components).
  - `Hero3DCanvas.tsx` (Pure WebGL Three.js canvas for floating 3D event nodes).
  - `SmoothScroll.tsx` (Lenis scroll provider).
  - `MagneticButton.tsx` (Spring physics cursor tracking).
- **API Endpoint Structure**:
  - `/api/webhooks/instagram` (Webhook verification challenge & entry parsing).
  - `/api/automations` (GET/POST for automation rules).
  - `/api/pipeline/simulate` (Event pipeline simulation endpoint).
  - `/api/analytics` (GET for system metrics and captured leads).

---

## 2. What is Mocked
- **In-Memory Store (`pipeline-store.ts`)**:
  - Automation rules stored in a JavaScript array.
  - Event deduplication using a JavaScript `Set()` instead of Redis / Mongo unique index.
  - Queue job dispatching using an in-memory array (`bullMQQueue`) instead of a real Redis BullMQ instance.
  - Analytics and leads stored in memory arrays (`capturedLeads`, `logs`).
- **Instagram API Provider**:
  - Instagram Graph API HTTP 200 responses and message ID generation (`mid.1784...`) are simulated synchronously inside `pipeline-store.ts`.

---

## 3. Client-Side vs Server-Side Inventory

| Component / Module | Type | State & Dependencies | Refactoring Plan |
| :--- | :--- | :--- | :--- |
| `page.tsx` | Client Component | Manages tab state (`landing`, `builder`, `pipeline`, `analytics`) | Convert layout & static sections to Server Components; isolate interactive elements |
| `WorkflowBuilder.tsx` | Client Component | Uses `fetch('/api/automations')` with local state | Connect to real MongoDB automations API with Zod validation |
| `AnalyticsDashboard.tsx` | Client Component | Uses `fetch('/api/analytics')` with Recharts | Connect to real MongoDB analytics aggregation API |
| `PipelineVisualizer.tsx` | Client Component | Uses `fetch('/api/pipeline/simulate')` | Connect to real execution logs, BullMQ jobs, and event store |
| `PhoneSimulator.tsx` | Client Component | Local state chat simulation | Keep interactive demo provider for instant user feedback |

---

## 4. Production Requirements Gap Analysis

### A. Database Persistence (MongoDB + Mongoose)
- **Current**: Data lost on server restart.
- **Needed**: Mongoose models for `User`, `Workspace`, `WorkspaceMember`, `InstagramAccount`, `Automation`, `AutomationExecution`, `InstagramEvent`, `Contact`, `Conversation`, `Message`, `Lead`, `AnalyticsEvent`, `WebhookEvent`, `Subscription`.

### B. Authentication & Workspaces (Multi-Tenant RBAC)
- **Current**: No login/register or session verification.
- **Needed**: NextAuth / JWT session authentication, password hashing (`bcryptjs`), and workspace-level tenant isolation (`requireWorkspaceAccess()`).

### C. Queues & Background Workers (Redis + BullMQ)
- **Current**: Synchronous simulation in HTTP request.
- **Needed**: Redis connection via `ioredis`, BullMQ queue producers, and standalone background worker threads (`instagram-event.worker.ts`, `automation.worker.ts`, etc.).

### D. Meta / Instagram Provider Abstraction
- **Current**: Hardcoded mock response.
- **Needed**: `SocialProvider` interface with `MetaInstagramProvider` (production Graph API with OAuth & token encryption) and `DemoInstagramProvider` (for local sandbox testing).

### E. Idempotency & Security
- **Current**: In-memory `Set()` hash check.
- **Needed**: Database-level unique index on `eventId` & Redis lock, rate limiting via Redis, Zod schema validation, and sensitive key encryption at rest.

---

## 5. Implementation Roadmap
1. **Phase 1**: MongoDB + Mongoose Schemas & Indexes.
2. **Phase 2 & 3**: Authentication (NextAuth / JWT) & Multi-Tenant Workspaces (RBAC).
3. **Phase 4 & 5**: Automation Engine & Workflow Builder Persistence.
4. **Phase 6 & 7**: Immutable Event Store & Idempotency Engine.
5. **Phase 8 & 9**: Redis + BullMQ Queues & Scalable Background Workers.
6. **Phase 10 & 11**: Provider Abstraction (`MetaInstagramProvider` & `DemoInstagramProvider`).
7. **Phase 12 & 13**: Real Meta OAuth & Webhook API Route.
8. **Phase 14 & 15**: Message Dispatcher & CRM Contacts / Conversations.
9. **Phase 16-20**: API Layer, Zod Validation, Security & Rate Limiting.
10. **Phase 21-30**: Existing UI Integration, Testing, & Final Verification.
