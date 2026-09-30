# 🚀 CreatorFlow — Instagram DM Automation SaaS Platform & Event Architecture

Welcome to **CreatorFlow**, a modern, high-converting 2026 SaaS platform and event-driven automation engine built for Instagram DM Automation (turning comments, story replies, and direct messages into instant sales, links, and captured leads).

---

## 📑 Complete Logic & Backend Event Architecture (11-Step Pipeline)

System diagram aur complete event execution logic pipeline:

```
Instagram
   ↓
Webhook (/api/webhooks/instagram)
   ↓
Validation + Idempotency (HMAC SHA-256 Signature Verification & Event Deduplication)
   ↓
MongoDB Event (Immutable RAW Event Store with PENDING/PROCESSING/COMPLETED status)
   ↓
Redis / BullMQ (High-throughput async job queue with exponential backoff & 3 retries)
   ↓
Worker (Concurrent thread dequeue & job locking mechanism)
   ↓
Automation Engine (Account rule scanner)
   ↓
Trigger Matcher (Keyword regex & exact matcher: LINK, PRICE, GUIDE, DEAL)
   ↓
Actions (DM Payload generation, CTA button link attachment, Lead email capture)
   ↓
Instagram API (Meta Graph API POST /v19.0/me/messages with rate limit handling)
   ↓
Analytics (Real-time conversion logging, p99 latency calculation, lead recording)
```

### 🧠 Logic Explanation (Kaise Kam Karta Hai):
1. **Instagram Event Trigger**: Jab koi user Instagram Reel comment, Post comment, Story reply, ya Direct Message bhejta hai (`LINK`, `PRICE`, `GUIDE`), tab Meta Graph API event trigger hota hai.
2. **Webhook Ingress (`/api/webhooks/instagram`)**: Next.js App Router endpoint incoming webhook payload receive karta hai. `GET` method Meta verify token check karta hai aur `POST` payload process karta hai.
3. **Validation & Idempotency**:
   - `x-hub-signature-256` HMAC SHA-256 signature verify karta hai security ke liye.
   - SHA-256 idempotency hash generate karke duplicate webhooks ko discard karta hai taaki ek user ko duplicate DM na jaye.
4. **MongoDB Event Document**: Raw payload MongoDB collection `'instagram_events'` mein save hota hai with `status: PENDING`.
5. **Redis / BullMQ Queue**: Heavy traffic handle karne ke liye event BullMQ Redis queue mein push hota hai with backoff retry strategy.
6. **Worker Process**: Background worker thread job receive karke status `PROCESSING` update karta hai.
7. **Automation Engine & Trigger Matcher**: System creator ke active automation rules fetch karta hai aur comment text mein keyword match karta hai (`LINK`, `PRICE`, `GUIDE`, `DEAL`).
8. **Action Dispatcher**: Automated DM response message aur CTA button (`Shop Now →`, `Download Guide →`) construct karta hai. Agar lead collection enabled ho, toh user email capture karta hai.
9. **Instagram Graph API Dispatch**: Meta Graph API (`POST /v19.0/me/messages`) ko HTTP 200 OK response ke saath dispatch karta hai.
10. **Analytics Engine**: Real-time counter increment hota hai (`Total Webhooks`, `DMs Sent`, `Leads Captured`, `p99 Latency`) aur lead database update hoti hai.

---

## 🎨 Design & UI Components Created (Exact Screenshot Replicas)

1. **Header Component (`Header.tsx`)**
   - Brand Logo `CF CreatorFlow` with animated lime status dot.
   - Clean view mode tab switcher (`Overview`, `Builder`, `Architecture`, `Analytics`) with Framer Motion `layoutId` pill movement.
   - Language selector (`EN`), Login, aur magnetic `Get Started` button.

2. **Hero Section (`HeroSection.tsx`)**
   - Headline: *"More clicks, leads, and sales from Instagram"*.
   - Fluid typography with split word reveal animation.
   - Three.js 3D Floating Event Node Canvas background (`Hero3DCanvas.tsx`).
   - Interactive iPhone DM Simulator (`PhoneSimulator.tsx`) jisme live keyword typing (`LINK`, `PRICE`, `GUIDE`, `DEAL`) aur automated bot reply simulation hai.

3. **Opportunity Section (`OpportunitySection.tsx`)**
   - Headline: *"Your Instagram is already full of buyers. You're just not catching them."* with neon green highlight badges.
   - 8 Interactive Feature Pills (`Comment to DM`, `Collect leads`, `Send links`, `Grow your list`, `Run giveaways`, `Share codes`, `Book calls`, `Save emails`).

4. **Every Trigger Covered Section (`TriggersSection.tsx`)**
   - 4 Interactive Feature Cards with live comment previews & bot DM responses (`Reel comments`, `Post comments`, `Story replies`, `Keyword DMs`).

5. **Built For Your Niche Section (`NichesSection.tsx`)**
   - 20 Interactive Niche Category Pills (`Fitness`, `Fashion`, `Beauty`, `Finance`, `Travel`, `Tech & SaaS`, etc.).
   - 3 Audience Scale Tier Cards (`Under 5K`, `5K–50K`, `50K–200K+`) with animated progress bars.

6. **Three Steps Section (`StepsSection.tsx`)**
   - *"Three steps. No flowcharts."*
   - Step 1: Connect Instagram (Meta login preview card).
   - Step 2: Pick a trigger, write your DM (`When comment is LINK → Here's your link 👇`).
   - Step 3: Turn it on (Live toggle switch with `Live • auto-replying`).

7. **Why CreatorFlow Comparison Section (`WhySection.tsx`)**
   - *"A link in bio just sits there. CreatorFlow goes and gets the click."*
   - 3 Value Pillars (*You own every email*, *It sells in the DM*, *You run it, not an agency*).
   - Comparison Matrix Table (`CreatorFlow ✓` vs `By hand ✕`).

8. **Real-Time Performance Section (`PerformanceSection.tsx`)**
   - *"See what's selling, in real time."*
   - Real-time stat cards (`3,180 Link clicks`, `1,284 Leads`, `9.4% CTR`).
   - Country click distribution progress bars (`US`, `GB`, `DE`, `BR`).

9. **Trustpilot Reviews Section (`TestimonialsSection.tsx`)**
   - *"What creators say in their own words"* (Trustpilot 4.3/5 rated with 5 green stars).
   - 6 Review Cards from real creators.

10. **Pipeline Architecture Visualizer (`PipelineVisualizer.tsx`)**
    - Interactive 11-stage event workflow diagram.
    - **"Run Pipeline"** simulation button jo actual execution latency, SHA-256 HMAC hash, MongoDB document ID, aur JSON stage payloads dikhata hai.

11. **Workflow & Trigger Builder (`WorkflowBuilder.tsx`)**
    - Custom rule deployment form (Trigger type, keywords, response DM, CTA button link, lead capture toggle).

12. **Analytics & Leads Dashboard (`AnalyticsDashboard.tsx`)**
    - 24-Hour Webhook & DM throughput Recharts chart.
    - Searchable captured leads database with email, keyword, timestamp, and status.

---

## 🛠️ Tech Stack Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Variables Design Tokens
- **Animations**: Framer Motion (for staggered reveals & layoutId tabs)
- **Smooth Scroll**: Lenis
- **3D Graphics**: Three.js (Pure WebGL Canvas for 60fps floating node mesh)
- **Charts**: Recharts
- **Icons**: Lucide React

---

## 💻 How to Run the Project Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📁 Key File Map

- `src/lib/pipeline/pipeline-store.ts` — Complete 11-stage event pipeline logic & store
- `src/app/api/webhooks/instagram/route.ts` — Meta Instagram Webhook handler
- `src/components/Header.tsx` — Clean header navigation
- `src/components/HeroSection.tsx` — Hero section with 3D Canvas
- `src/components/PhoneSimulator.tsx` — Interactive Phone DM chat simulator
- `src/components/PipelineVisualizer.tsx` — 11-step visual diagram & payload inspector
- `src/components/WorkflowBuilder.tsx` — Rule creation engine
- `src/components/AnalyticsDashboard.tsx` — Analytics metrics & leads database
