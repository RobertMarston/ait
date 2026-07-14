# Copilot Fact Sheet — Free vs Paid (Verified)

**Purpose:** anchor document for the Copilot add-on pack. This informs real license purchasing decisions — factual precision is the product. **All sources are official Microsoft/GitHub pages, fetched 2026-07-12 through 2026-07-14 (per-item dates below).**

> **Whole-file volatility: FAST-CHANGING — expected to be the fastest-rotting pack in the catalog. Monthly re-check minimum** (naming, prices, and SKUs all changed within the last 12 months). Named in evergreen-strategy.md. Known diary dates: **2026-08-01** (Copilot Pro subscriptions stop renewing), **2026-09-30** (Business add-on $18 promo ends → $21).

---

## 1. The naming map (current official names, as of 2026-07-14)

Microsoft's own docs distinguish exactly three chat products (learn.microsoft.com/copilot/faq, ms.date 2026-02-04, updated 2026-05-01, directly fetched 2026-07-12):

| Official name | Who it's for | Grounding |
|---|---|---|
| **Microsoft Copilot** | Personal use (personal Microsoft account / MSA) — the Copilot app, Windows, Edge, Bing | Web |
| **Microsoft 365 Copilot Chat** | Work/education, signed in with an **Entra ID** account; included with M365 business/enterprise subscriptions at no extra cost | Web (+ uploaded files; + metered Copilot Studio agents) |
| **Microsoft 365 Copilot** | Work, **paid per-user license** | Web **+ work data via Microsoft Graph** |

**Recent renames to warn learners about:** "Bing Chat" → "Copilot" (2023); "Bing Chat Enterprise" / "commercial data protection" → **Microsoft 365 Copilot Chat** with **Enterprise Data Protection (EDP)** — the old "prompts are not saved" claim is superseded (see §2). "Copilot Pro" (consumer paid) → discontinued, replaced by **Microsoft 365 Premium** (see §3). Source for the current three-way split: https://learn.microsoft.com/en-us/copilot/faq. VOLATILITY: FAST-CHANGING — monthly.

## 2. FREE tier facts

### 2a. Microsoft Copilot (consumer, personal account)
- **What it is:** the consumer assistant across the Copilot app, Windows, Edge, Bing, and Microsoft 365 consumer apps. SOURCE: https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot (directly fetched 2026-07-14).
- **TRAINING — the headline governance fact:** Microsoft **does use consumer Copilot conversations to train its generative AI models** ("Microsoft uses data from Bing, MSN, Copilot, and interactions with ads on Microsoft for AI training"), with user-controllable opt-out ("you can control whether your conversation activity is used for training"). De-identification is claimed before training (names, phone numbers, device/account identifiers removed; faces blurred). **Excluded from training automatically:** users signed in with organizational **Entra ID** accounts; users under 18; users not signed in; users in Brazil, China (excl. HK), Israel, Nigeria, South Korea, Vietnam; and M365 consumer-app (Personal/Family) users. SOURCE: privacy FAQ above + https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls — accessed 2026-07-14. VOLATILITY: FAST-CHANGING — quarterly minimum; this is the highest-stakes claim in the pack.

### 2b. Microsoft 365 Copilot Chat (free with M365, Entra ID sign-in, NO Copilot license)
- **Automatic EDP:** signing in with an Entra account gets Enterprise Data Protection with **no admin action required**. Under EDP: prompts/responses are **not used to train foundation models**; **not available to OpenAI**; covered by the DPA/Product Terms with Microsoft as processor; **logged and retained** (audit, eDiscovery, Purview) — the current state of what Round 2 audited (C4): logging is a feature, not a bug, of the work tier. Ad-free. EU Data Boundary and HIPAA/BAA/FERPA supported for prompts/responses (NOT for the generated web-search queries, which fall outside the DPA). SOURCE: https://learn.microsoft.com/en-us/copilot/faq (fetched 2026-07-12) + https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection (Round 2, ms.date 2026-05-29). VOLATILITY: STABLE commitments — semi-annual.
- **What it can do without a license:** web-grounded chat, file upload (files stored in the user's OneDrive; not used for training), image generation, Copilot Pages, code interpreter, previous chats, agents (no-cost declarative agents; SharePoint/Graph-connector agents only via **metered** Copilot Studio billing, off by default). **What it cannot do:** access the user's Microsoft Graph data (mail, calendar, shared enterprise files) — that's the paid license's core delta. SOURCE: same FAQ. VOLATILITY: FAST-CHANGING (feature list) — monthly.

## 3. PAID tiers

### 3a. Microsoft 365 Copilot (the work license)
- **PRICE — verified live, with a surprise:** the pricing is now **segmented**:
  - **Enterprise:** **$30.00/user/month paid annually** ($31.50/month with annual commitment) — the widely-known figure, still current. SOURCE: https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise — accessed 2026-07-14.
  - **Business (SMB) add-on — "Microsoft 365 Copilot Business":** **$21.00/user/month annual, promotional $18.00 between 2026-07-01 and 2026-09-30**; $25.20 monthly-billing. Requires an existing M365 Business plan. Bundles also exist: Business Premium with Copilot $32.00, Business Standard with Copilot $23.50 (annual). SOURCES: https://www.microsoft.com/en-us/microsoft-365/copilot/business (fetched 2026-07-12) ; https://www.microsoft.com/en-us/microsoft-365/copilot/pricing (fetched 2026-07-14). VOLATILITY: FAST-CHANGING — monthly; diary 2026-09-30.
- **What the license adds over free Copilot Chat:** Copilot embedded in Word/Excel/PowerPoint/Outlook/Teams; **Microsoft Graph grounding** (reasoning over your mail, meetings, chats, documents — permission-trimmed: "only surfaces organizational data to which individual users have at least view permissions"); AI search over work data with 100+ connectors; pre-built agents (Researcher, Analyst, Facilitator) and custom agents grounded in work data; Copilot Notebooks; branded image/video generation; SharePoint Advanced Management; Copilot Analytics; real-time voice. Same EDP as the free work tier. SOURCES: enterprise page above + https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (ms.date 2026-07-09).
- **Model roster (multi-vendor):** Azure-hosted OpenAI GPT models **plus Anthropic Claude models** (Researcher, Copilot in Excel, Copilot Cowork), plus xAI models (hosted by xAI) and Microsoft's own — all as contracted AI subprocessors under the DPA. Note for admins: Anthropic-subprocessor models are currently **excluded from the EU Data Boundary**. SOURCES: https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview (ms.date 2026-06-03; re-checked 2026-07-12) ; M365 privacy page above. VOLATILITY: FAST-CHANGING — monthly (roster changed twice in the last year).

### 3b. Adjacent SKUs (exists-officially check, 2026-07-14)
- **Copilot Studio** — build custom agents; usage-based/metered pricing (also the billing path for Graph-grounded agents inside free Copilot Chat). SOURCE: business/pricing pages above + https://learn.microsoft.com/en-us/copilot/faq.
- **Microsoft 365 Premium (consumer paid)** — **$19.99/month** ($199.99/yr; intro offers current): Office apps + Copilot with "extensive usage limits" + 6 TB storage. **Replaces Copilot Pro**, which is no longer sold; existing Copilot Pro subscriptions do not renew after **2026-08-01**. SOURCES: https://www.microsoft.com/en-us/microsoft-365/p/microsoft-365-Premium/cfq7ttc11z3q ; https://www.microsoft.com/en-us/microsoft-365/blog/2025/10/01/meet-microsoft-365-premium-your-ai-and-productivity-powerhouse/ (official launch post) — accessed 2026-07-14. NOTE: the 2026-08-01 non-renewal date is corroborated by secondary sources; **pending manual verification** against Microsoft's official transition FAQ per E4.
- **Security Copilot and role-based agents (Sales/Service/Finance):** referenced on Microsoft's product map (which-copilot page, Round 1) but per-SKU pricing was not re-verified in this pass — **do not quote prices for these in the pack without a fresh check.**

## 4. Decision table — what a manager is actually buying

| Question | Free consumer (Microsoft Copilot) | Free work (M365 Copilot Chat, Entra ID) | Paid (M365 Copilot license) |
|---|---|---|---|
| Price | $0 | $0 with any eligible M365 business/enterprise sub | **$30/user/mo enterprise; $21 ($18 promo) business add-on** (annual) |
| Trains on your prompts? | **Yes by default** (opt-out; exclusions apply) | **No** (EDP) | **No** (EDP) |
| Logged/retained for compliance? | Consumer account terms | **Yes** — audit/eDiscovery/Purview | **Yes** — audit/eDiscovery/Purview |
| Sees your work data (Graph: mail/files/meetings)? | No | **No** (uploads only) | **Yes** — permission-trimmed Graph grounding |
| In Word/Excel/PowerPoint/Outlook/Teams? | No (consumer apps via M365 Premium instead) | No (chat surface only) | **Yes** |
| Agents | — | No-cost declarative agents; Graph agents only via metered Copilot Studio | Full, incl. Researcher/Analyst and custom Graph-grounded agents |
| DPA / EU Data Boundary / BAA | No | Yes (not for web-search queries; Anthropic models excluded from EUDB) | Yes (same caveats) |

**Ambiguity flags (Microsoft markets these fuzzily — teach with care):**
1. "Copilot is free with Microsoft 365" conflates Copilot **Chat** (true) with M365 **Copilot** (paid) — the naming gap the whole pack exists to fix.
2. "Free" Copilot Chat's Graph-grounded agents are **not** free — metered Copilot Studio billing, off by default.
3. Web-search queries generated by work Copilot go to Bing **outside** the DPA/EUDB (Bing is a separate controller) — an easy-to-miss boundary in the "enterprise-protected" story.
4. The Business vs Enterprise price split ($21/$18 vs $30) is new segmentation; quotes of "$30 for everyone" are now stale.

## 5. GitHub Copilot — the disambiguation paragraph

**GitHub Copilot is a different product with a separate license:** an AI coding assistant that provides code suggestions, chat, and coding agents inside IDEs and github.com — it does not read your email, ground in Microsoft Graph, or appear in Word/Excel. Its own tiers (verified 2026-07-14, https://github.com/features/copilot/plans): **Free** ($0, 2,000 completions/mo), **Pro** ($10/user/mo), **Pro+** ($39), **Max** ($100), plus **Business** and **Enterprise** org plans (sales-quoted). Like M365 Copilot, it offers a multi-vendor model picker (OpenAI, Anthropic Claude, Google Gemini, and others — https://docs.github.com/en/copilot/reference/ai-models/supported-models, Round 1/3 audited). Teaching line: "same brand, different product, different license, different data surface." VOLATILITY: FAST-CHANGING — monthly with the pack.

## 5a. Feature mechanics verified for the pack audit (added 2026-07-14)

- **Grounded responses include citations:** officially documented — stored interaction data "includes the user's prompt and Copilot's response, **including citations to any information used to ground Copilot's response**" (M365 privacy page, ms.date 2026-07-09); Copilot Chat "provides linked citations" (learn FAQ). SOURCES: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy ; https://learn.microsoft.com/en-us/copilot/faq. VOLATILITY: STABLE.
- **Referencing files/meetings/people in prompts:** documented on official Microsoft pages (support "Draft with Copilot" — reference up to 20 items via "/" ; Microsoft 365 Insider blog "Expanding reference capabilities with Microsoft 365 Copilot in Word"; works with OneDrive/SharePoint files under the user's permissions; requires the paid license). **NOTE (E4): the specific support pages resisted clean automated fetch — official URLs corroborated via search; browser-verify before publication.** SOURCES: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/expanding-reference-capabilities-with-microsoft-365-copilot-in-word/4406054 ; https://support.microsoft.com/en-us/topic/get-started-with-prompts-in-microsoft-365-copilot-chat-1eb6ad6b-3ccc-48aa-b788-47955e053b20. VOLATILITY: FAST-CHANGING — monthly.
- **PowerPoint: create a presentation from a Word file:** current official support doc — "Create presentation from file" in Copilot in PowerPoint; builds a draft with images and speaker notes; works best with Word docs <24 MB; requires access/permission to the file; output "should be human-reviewed." SOURCE: https://support.microsoft.com/en-us/powerpoint/copilot/create-a-new-presentation-with-copilot-in-powerpoint (official URL; content via search corroboration — browser-verify per E4). VOLATILITY: FAST-CHANGING — monthly.
- **Copilot Chat entitlement precision:** the learn FAQ says Copilot Chat is "automatically included and available to organizations that have a Microsoft 365 subscription"; the pricing page scopes it to "eligible Microsoft 365 business and enterprise customers," and features are subject to **Standard vs Priority access** usage limits (file upload, image generation). Teach: "included with eligible Microsoft 365 business/enterprise subscriptions, with usage limits on some features." SOURCES: https://learn.microsoft.com/en-us/copilot/faq ; https://www.microsoft.com/en-us/microsoft-365/copilot/pricing ; https://support.microsoft.com/topic/standard-versus-priority-access-in-microsoft-365-copilot-chat-12c8d9f8-db32-4f99-8ebe-d8d85879137f. VOLATILITY: FAST-CHANGING — monthly.

## 6. Refresh checklist (monthly)
Re-fetch, in order: learn.microsoft.com/copilot/faq → microsoft-365-copilot-privacy → copilot-subprocessor-overview → microsoft.com/…/copilot/enterprise + /pricing + /business → support.microsoft.com consumer privacy FAQ → github.com/features/copilot/plans. Diff prices, names, roster, and the consumer-training defaults; update this file's dates and the pack's factsVersion stamps; recompute the decision table.
