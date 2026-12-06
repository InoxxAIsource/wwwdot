/*
  Plain-language framing for each solution, shown first in the Explorer.

  `plain`    what it does, in everyday words, for a non-technical owner.
  `scenario` one realistic, fictional day-to-day situation. These are
             illustrations of the pattern, not client cases and not results.

  The outcome line shown beside the scenario is each solution's own final
  workflow stage (see Solution.stages), so nothing is promised that the
  workflow itself does not describe.
*/
export const BUSINESS_VIEW: Record<string, { plain: string; scenario: string }> = {
  'whatsapp-agent': {
    plain: 'Answers your customers on WhatsApp, books appointments and passes anything sensitive to your team.',
    scenario: 'A new patient messages a clinic at 10pm asking for Thursday morning. The agent finds a free slot, books it, and hands the insurance question to staff.',
  },
  'sales-sdr-agent': {
    plain: 'Researches your leads, drafts personal follow-ups and proposes meetings. Your reps approve what is sent.',
    scenario: 'A freight forwarder fills in your website form. The agent writes a short brief, scores the fit and drafts a reply for a rep to approve.',
  },
  'voice-agent': {
    plain: 'Answers or places consented calls for a defined purpose such as booking, and transfers to a person when needed.',
    scenario: 'A caller asks a salon for a haircut on Friday. The agent says it is an AI assistant, books the slot and texts a confirmation.',
  },
  'support-agent': {
    plain: 'Handles routine customer questions from your own documentation and sends the rest to your team with the context.',
    scenario: 'A customer asks where order 1042 is. The agent checks the order system, answers with the tracking link and escalates a damaged-parcel complaint.',
  },
  'marketing-intelligence': {
    plain: 'Pulls your campaign and market data together and tells you what changed and what to look at next.',
    scenario: 'Every Monday the marketing lead gets one summary of spend, leads and search terms, with a list of suggested changes to approve.',
  },
  'lead-qualification': {
    plain: 'Asks new enquiries the right questions, scores them against your criteria and books the good ones.',
    scenario: 'A new enquiry says it needs a quote within a month. The agent collects budget and timeline, then offers three meeting slots.',
  },
  'crm-automation': {
    plain: 'Keeps your CRM accurate without anyone retyping notes, emails or call details.',
    scenario: 'After each customer call, the contact record, next step and follow-up task are updated and a manager reviews exceptions.',
  },
  'browser-agent': {
    plain: 'Operates websites and web tools that have no usable connection, for tasks you authorise, and pauses for your approval.',
    scenario: 'A supplier portal has no export. The agent signs in with a scoped account, reads the invoice table, checks totals and waits for approval.',
  },
  'business-assistant': {
    plain: 'Sorts your email, prepares your morning briefing, manages your calendar and tracks tasks, with you approving the actions.',
    scenario: 'A manager starts the day with three items needing a decision, two drafted replies and a calendar clash with a proposed fix.',
  },
  'rag-knowledge-assistant': {
    plain: 'Lets your team ask questions and get answers taken from your own documents, with the source shown.',
    scenario: 'A new hire asks what the returns policy is for damaged goods. The assistant answers and links the exact policy page.',
  },
  'research-agents': {
    plain: 'Gathers and compares sources on a topic and returns a structured, cited summary for a person to judge.',
    scenario: 'Before a meeting, the agent compiles a one-page brief on a prospect from public sources, with every claim linked.',
  },
  'multi-agent-systems': {
    plain: 'Several specialised AI agents working together on one job, each with a clear role and limits.',
    scenario: 'One agent reads an incoming request, another checks the data, a third drafts the answer, and a person signs off.',
  },
  'scheduled-agents': {
    plain: 'AI that runs on a timetable or when something happens, so routine checks and reports are never forgotten.',
    scenario: 'Every weekday at 8am a report is assembled; when a payment fails, the right person is told with the details.',
  },
  'workflow-automation': {
    plain: 'Turns a repeated multi-step process into one that runs itself, with approval where it matters.',
    scenario: 'A purchase request arrives, is checked against the budget, routed to the right approver and recorded when approved.',
  },
  'document-pdf-processing': {
    plain: 'Reads invoices, forms and PDFs and puts the right details into your systems, with checks.',
    scenario: 'A claim file arrives as five attachments. The agent summarises them, lists what is missing and prepares the file for an adjuster.',
  },
  'email-automation': {
    plain: 'Sorts and answers routine email, drafts replies and files messages where they belong.',
    scenario: 'A shared inbox receives 80 messages. Routine questions get draft replies, urgent ones are flagged, and a person approves sends.',
  },
  'recruitment-hr': {
    plain: 'Screens CVs against criteria you set, builds shortlists and keeps candidate records up to date.',
    scenario: 'Sixty applications arrive for one role. The agent ranks them against the written criteria and a recruiter makes every decision.',
  },
  'logistics-freight': {
    plain: 'Reads booking emails and shipping documents, checks them against your rates and updates your system.',
    scenario: 'A booking email arrives with a weight that does not match the rate sheet. The agent flags it for the dispatcher and drafts the customer update.',
  },
  'real-estate': {
    plain: 'Qualifies property enquiries, matches them to listings and proposes viewings.',
    scenario: 'A portal enquiry mentions a budget and area. The agent assigns the right agent and proposes viewing slots for approval.',
  },
  'business-reporting': {
    plain: 'Builds the regular reports managers need from your live systems, with the figures traceable.',
    scenario: 'A weekly operations report is assembled from sales, support and stock data and sent for the owner to review.',
  },
  'procurement-approvals': {
    plain: 'Routes purchases and invoices through your approval rules and flags anything that does not match.',
    scenario: 'An invoice is above a spend limit. It is matched to the order, held, and sent to a manager with the reason.',
  },
  'financial-research-agents': {
    plain: 'Collects and summarises company and market information for analysts, with sources shown. It does not trade or give advice.',
    scenario: 'An analyst asks for a comparison of three suppliers’ published accounts. The agent returns a cited table to review.',
  },
  'accounting-reconciliation': {
    plain: 'Matches bank lines, invoices and ledger entries and highlights the differences for a person to resolve.',
    scenario: 'At month end, the agent matches most transactions automatically and lists the unmatched few for the accountant.',
  },
  'finance-reporting-risk': {
    plain: 'Keeps finance dashboards and risk checks up to date from your own data, for people to act on.',
    scenario: 'A dashboard shows overdue invoices and unusual spend, each with the underlying records one click away.',
  },
  'shopping-assistants': {
    plain: 'Helps shoppers find the right product from your catalogue and answers pre-sale questions.',
    scenario: 'A shopper describes what they need. The assistant suggests suitable items in stock and explains the differences.',
  },
  'product-recommendations': {
    plain: 'Suggests relevant products based on what a customer is viewing or has bought.',
    scenario: 'After a customer adds a camera to the basket, matching cards and bags are suggested from your own catalogue.',
  },
  'order-management': {
    plain: 'Handles order status, changes and returns routine work, passing exceptions to staff.',
    scenario: 'A customer asks to change a delivery address. The agent checks the order is not yet shipped and updates it within your policy.',
  },
  'inventory-intelligence': {
    plain: 'Watches stock and sales and warns you before items run out or sit unsold.',
    scenario: 'A fast-selling item is predicted to run low in a week, and a reorder suggestion goes to the buyer for approval.',
  },
  'affiliate-offer-intelligence': {
    plain: 'Tracks affiliate offers and terms across networks so your team sees what changed.',
    scenario: 'A weekly digest lists offers whose payouts or terms changed, with links to the sources.',
  },
  'sentiment-reputation': {
    plain: 'Reads reviews and mentions and shows you the themes and the messages that need a reply.',
    scenario: 'The agent groups a month of reviews into themes and drafts replies for the complaints, for staff to approve.',
  },
  'mcp-servers': {
    plain: 'A secure bridge that lets AI use your internal tools and data, with permissions and a record of every use.',
    scenario: 'Your agent can read orders from your system but cannot change them, and every request is logged.',
  },
  'api-tool-integrations': {
    plain: 'Connects the AI to the software you already use, so it works inside your existing processes.',
    scenario: 'A new enquiry in your form tool creates a CRM contact and a calendar hold without anyone copying details.',
  },
  'multi-agent-orchestration': {
    plain: 'The coordination layer that decides which AI does what, in what order, and when a person must step in.',
    scenario: 'A request is split between a research agent and a drafting agent, and one approval step covers the result.',
  },
  'model-routing': {
    plain: 'Uses the most suitable AI model for each task, so quality and cost stay balanced and you are not locked in.',
    scenario: 'Simple sorting uses a small, low-cost model; a complex contract summary uses a stronger one.',
  },
  'agent-memory-context': {
    plain: 'Lets an AI remember what matters about your customers and processes, within the limits you set.',
    scenario: 'When a returning customer writes, the agent already knows their last order and preferences, and can forget on request.',
  },
  'agent-dashboards': {
    plain: 'A screen where you see what each AI agent did, what is waiting for approval and how it is performing.',
    scenario: 'A manager opens one page to see today’s runs, the items waiting for approval and any failures.',
  },
  'human-approval-systems': {
    plain: 'Puts a person in the loop exactly where you decide, with clear approve or reject steps and a record.',
    scenario: 'Refunds above a set value pause for a manager; smaller routine ones follow your written rules.',
  },
  'monitoring-evals-cost': {
    plain: 'Tests, watches and budgets your AI so you know it is working properly and what it costs.',
    scenario: 'A set of real examples is re-run after every change, and a spending limit pauses a runaway job.',
  },
}
