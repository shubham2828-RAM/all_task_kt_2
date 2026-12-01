/* ========= EDIT HERE: all content lives in PROFILE and TASKS ========= */
const PROFILE = {
  intro: "Over the past 1.8 years at RapidShyp, I have worked across multiple engineering domains, contributing to the development and enhancement of B2B and B2C platforms. My journey involved building backend services, optimizing report performance, integrating third-party communication platforms, automating workflows, and developing customer-facing features. I have gained hands-on experience in backend development, API design, database optimization, event-driven communication, third-party integrations, and scalable microservices, while taking ownership of features from development to delivery.",
  // Metrics: only add verified numbers.
  metrics: [
    { value: "1.8 years", label: "Working at RapidShyp" },
    { value: "10,000+", label: "Tracking webhook requests handled per day" },
    { value: "Up to 40%", label: "Report performance improvement (MongoDB indexing/aggregation)" }
  ],
  highlights: ["Built the buyer chat capability from scratch.", "Worked on event-driven communication across WhatsApp, SMS and email.", "Improved reporting speed with MongoDB indexing and aggregation.","Designed and Developed Push Notification to mobile app.", "Integration of Zeptomails, MX18 fallback for email delivery."],
  learnings: ["Rust","React","JS","Mongodb", "Kafka", "Redis", "etcd", "S3", "Docker", "CI/CD"],
  notes: ["[Add project announcement or note]"],
  todo: ["Add exact details for each task", "Add measured impact where available"]
};
const PH = "[Details to be added]";
const mk = (id, title, icon, summary, o = {}) => Object.assign({
  id, title, icon, summary,
  url: "ADD_" + id.toUpperCase().replace(/-/g, "_") + "_URL_HERE",
  status: "Details to be added",
  context: ["[Add exact business context]"],
  contribution: ["[Add what I personally designed, built, integrated or debugged]"],
  tech: [],
  workflow: ["[Add workflow steps, API flow, storage / delivery steps, etc.]"],
  challenges: ["[Add a real challenge and how I solved it]"],
  impact: ["[Add measured impact]"],
  links: [{ label: "QA / Production page", url: "ADD_QA_URL_HERE" }, { label: "Jira / GitLab", url: "ADD_JIRA_OR_GITLAB_URL_HERE" }],
  learnings: ["[Add personal learnings]"]
}, o);

const TASKS = [
mk("b2b-rate-card", "B2B Rate Card", "tag", "Backend and related functionality for B2B rate cards.", {
  url: "https://qa.rapidshyp.com/rateCard?tab=b2b",
  workflow: [],
  context:[],
  tech:["Database : b2b_tms_freight_additional, b2b_handling_charges, b2b_oda_charges, b2b_tms_freights, b2b_mst_shipper_zones, b2b_mst_ODA_types","Repository : api_service"],
  contribution: ["I have made '/get_b2b_rate_card' API to get data for this page. As this API return data of additional charges, handling charges, ODA charges and freight charges."],
  challenges: ["Challenges in formatting the data and making it available for the front-end. I have used MongoDB aggregation to get the data in a single API call."],
  impact:[],
  links:[],
  learnings:["Since it's my first task, so I suppose to figure out new think about development like formatting data, fetching data from mongodb through aggregation, making API and testing it."]
}),
  mk("buyer-communication-platform", "Buyer Communication Platform", "msg", "Buyer communication platform and communication-log workflows.", {
    context:[], 
    workflow:[],
    impact:[],
    links:[],
    url: "https://qa.rapidshyp.com/settings/forwardCommunications/smsAndEmail",
    contribution:["Changes done in the buyer communication configuration to make it work for B2C and B2B both."],
    tech: ["Database: oms_sellers, mst_buyer_communication, oms_buyer_communication","Repository: api_service, buyer_communication, oms_consumer, ALL cpaas"],
    challenges: ["Challenges in making the communication platform work for both B2C and B2B. I have made changes in the buyer communication configuration to make it work for both."],
    learnings:["Since I have done some change in the buyer communication confirguration, against confirguration setting as I need to insert the entry in the oms_buyer_communication collection"]
  }),
  mk("buyer-chat", "Buyer Chat", "chat", "Buyer chat capability built from scratch.", { 
    url :"https://qa.rapidshyp.com/settings/valueAddedService/rapidshypConnect?type=chat",
    context:[], 
    workflow:[],
    impact:[],
    links:[],
    contribution: ["I need to make the apis of buyer chat, as this feature is built under RapidShyp Connect. I have made some APIs like '/get_sbc_chats_recent_history', '/get_sbc_chats_search_user', '/sent_message_sbc_chats', '/list_messages_user'."],
    tech:["Database: oms_cpaas_sbc_chats, oms_sellers","Repository: api_service,"],
    challenges:["I suppose to figure out the flow of buyer chat, and need to map data according to the frontend requirement.Need to fix the issue of chat json data, as the data is not coming in proper format, according to the frontend requirement."],
    learnings: ["I have learned how to integrate the buyer chat feature with the existing RapidShyp Connect infrastructure."]
  }),
  mk("manual-calling-order-verification", "Manual Calling & Order Verification", "phone", "Manual call service and order-verification pages.", {
    url:"https://qa.rapidshyp.com/iworkbench/OrderVerificationCalling/callAssignment",
    workflow: [],
    context: [],  
    impact: [],
    links: [],
    contribution: ["Made the whole Call Assignment page and Call Customer page and Call Summary page for order verifiction"],
    tech:["Database: oms_shipment_ndr_actions, oms_ndr_assigned_calls, oms_shipments, oms_sellers, oms_cpaas_c2c_logs","Repository: api_service, oms_consumer"],
    challenges:["Challenges in making this manual calling feature, as I need to make the whole flow of order verification through manual calling. I have made the Call Assignment page, Call Customer page and Call Summary page for order verification. In this type of data this order verification manual call page "],
    learnings: ["I get to know how different type of data is going to be handled in the manual calling feature. Type of issues due to data mapping and how to handle that edge cases, this feature tought me."]
  }),
  mk("whatsapp-sms-email", "WhatsApp, SMS & Email Notifications", "bell", "Communication triggers across WhatsApp, SMS and email.", {
    context: [],
    impact: [],
    links: [],
    url: "https://qa.rapidshyp.com/settings/forwardCommunications/smsAndEmail",
    contribution:["I need to integrate external service vendors for whatsapp which is meta, for email which is ZeptoMails. Need to handle the fallback for email delivery through Zeptomail and MX18 fallback. And Some issues related to the template handling. Also provided the routing condiitions according to business requirement."],
    tech: ["WhatsApp and Email integrations", "Template handling and provider routing", "ZeptoMail and MX18 fallback","Database: oms_sellers, oms_cpaas_communication_logs, mst_cpaas_emaill_templates, mst_cpaas_whatsapp_templates, mst_cpaas_sms_templates, mst_cpaas_service, mst_cpaas_service_priority, mst_cpaas_ivr_templates, oms_cpaas_whatsapp_callback","Repository: api_service, oms_consumer, buyer_communication, oms_buyer_communications, mst_buyer_communications"],
    workflow: ["Event trigger", "Pick template","Sent to cpaas accordingly", "Route to provider", "Fallback if delivery fails"],
    challenges: ["Challenges in the intrgration of meta for whatsapp, because meta need verification webhook which is used to verfiy the webhook url along with the token, Also I need to handle the webhook callback response which is too nested and need to handle according to webhook type like the webhook type is delivery event or actual message event."],
    learnings:["Learned how to integrate the external service vendors with our application. Learned how to handle the webhook callback response and how to handle the fallback for email delivery through Zeptomail and MX18 fallback."]
  }),
  mk("ndr-shipment-exceptions", "NDR & Shipment Exception Handling", "alert", "NDR workflows, reattempt actions, customer communication and exception handling.", { 
    context : [],
    impact: [],
    links: [],
    url:["https://qa.rapidshyp.com/iworkbench/operation/ndr_reports"],
    contribution:["NDR workflows, reattempt actions, customer communication and exception handling."],
    workflow: ["Order Placed","NDR Marked By Courier", "Request Received By oms_consumer","Call Assignment"],
    tech: ["Database: oms_shipment_ndr_actions, oms_ndr_assigned_calls, oms_shipment_tracking"],
    challenges:["Some exceptions are not handled during development, they came across while the feature is live."],
    learnings:["Some exceptions are useful for learning, as they help us keep things prepared for future or related features."]
  }),
  mk("ticket-management", "Ticket Management", "ticket", "Ticket emails, pickup-not-done cases, status updates and schedulers.", {
    context: [],
    links:[],
    impact:[],
    contribution:["Seller can raise any issue through raising ticket from the seller portal. Iworkbench user can see these tickets from iworkbench."],
    workflow:["Seller Portal","Ticket Page","Iworkbench Ticket Page"],
    challenges:["The scheduler developed for automatic ticket resolution contains multiple conditions, so it is important to handle and append those conditions accordingly."],
    
  }),
  mk("ivr-calling-metrics", "IVR & Calling Metrics", "headset", "IVR work and NDR manual-call metrics.", { impact: ["[Add metrics only if actual details are available]"] }),
  mk("reports-mis-logging", "Reports, MIS & Logging", "chart", "Reports logger, B2C EDD, vendor MIS and reporting improvements.", {
    tech: ["MongoDB indexing and aggregation"], impact: ["Up to 40% improvement in report performance from MongoDB indexing/aggregation work."] }),
  mk("backend-integrations-infra", "Backend, Integrations & Infrastructure", "server", "Backend APIs, webhooks, event-driven microservices and delivery pipeline.", {
    tech: ["Kafka, Redis, etcd, S3, Docker, CI/CD [keep only what I used for each piece of work]"],
    impact: ["Tracking webhook handles 10,000+ requests per day."] }),
  mk("ai-automation", "AI & Automation", "spark", "n8n voice-assistant workflow that routes RapidShyp logistics queries to AI model versions.", {
    status: "Experiment", context: ["Experiment / workflow. [Confirm production status before calling it production work]"], tech: ["n8n"] })
];
/* ========= END OF CONTENT ========= */

const I = {
  tag: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  msg: '<path d="M4 5h16v11H9l-5 4z"/>',
  chat: '<path d="M4 4h12v8H8l-4 4zM18 9h2v10l-4-3h-6v-2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  alert: '<path d="M12 3 2 20h20zM12 10v5M12 17.5v.5"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V6H3zM14 6v12"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  ext: '<path d="M14 4h6v6M20 4 10 14M18 14v5H5V6h5"/>'
};
const icon = (n, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ph = s => esc(s).replace(/\[[^\]]+\]/g, m => `<span class="ph">${m}</span>`);
const $ = id => document.getElementById(id);
const isPlaceholder = u => !u || /^ADD_/.test(u);
const store = {
  get(k, d) { try { const v = localStorage.getItem("rsj:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("rsj:" + k, JSON.stringify(v)); } catch (e) { } }
};
let query = "", current = "overview";

function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3200); }
function openUrl(u, title) {
  if (isPlaceholder(u)) return toast(`Add the URL for "${title}" in script.js (TASKS → url).`);
  window.open(u, "_blank", "noopener,noreferrer");
}
const textOf = t => [t.title, t.summary, ...t.context, ...t.contribution, ...t.tech, ...t.workflow, ...t.challenges, ...t.impact, ...t.learnings].join(" ").toLowerCase();
const matches = t => !query || textOf(t).includes(query);

function renderNav() {
  const list = TASKS.filter(matches);
  $("navList").innerHTML = list.map(t => `
    <li class="nav-item${t.id === current ? " active" : ""}" data-id="${t.id}">
      <a class="nav-link" href="#${t.id}" ${t.id === current ? 'aria-current="page"' : ""}>${icon(t.icon)}<span>${esc(t.title)}</span></a>
      <button class="nav-ext" data-ext="${t.id}" aria-label="Open ${esc(t.title)} link in a new tab">${icon("ext", 16)}</button>
    </li>`).join("");
  $("navEmpty").hidden = list.length > 0;
}

function list(items) { return items.length ? `<ul class="list">${items.map(i => `<li>${ph(i)}</li>`).join("")}</ul>` : ""; }function section(title, body) { return body ? `<section class="card"><h2>${title}</h2>${body}</section>` : ""; }

function renderOverview() {
  const checks = store.get("checks", {});
  const areas = TASKS.map(t => t.title);
  $("pageTitle").textContent = "Overview";
  let list_ = TASKS.filter(matches);
  $("content").innerHTML = `
  <div class="grid3">
    <section class="card"><h2>Activity Summary &amp; Main Progress</h2>
      <p>A record of what I built, how I built it and what I learned at RapidShyp.</p>
      <p class="activity-detail">-> Developed and enhanced key B2B and B2C platform features, including Rate Card, RapidShyp Connect, and Delivery Pro.</p>
      <p class="activity-detail">-> Optimized report queries and implemented report logging to improve performance and monitoring.</p>
      <p class="activity-detail">-> Built communication workflows across WhatsApp, SMS, Email, and ZeptoMail integrations.</p>
      <p class="activity-detail">-> Integrated third-party platforms like Meta, Kylas, Symbo, and C2C services.</p>
      <p class="activity-detail">-> Took ownership of multiple end-to-end features, focusing on performance, reliability, and business requirements.</p>
      <div class="big">${TASKS.length}</div><p class="muted">main task topics</p>
      <p class="muted">Areas: ${esc(areas.slice(0, 4).join(", "))} and ${areas.length - 4} more.</p></section>
    <section class="card"><h2>Current Task Overview</h2>
      ${list_.length ? `<ul class="mini">${list_.map(t => `<li><a href="#${t.id}">${esc(t.title)}</a><span class="tag">${esc(t.status)}</span></li>`).join("")}</ul>` : '<p class="muted">No tasks match your search.</p>'}</section>
    <section class="card"><h2>Engineering Snapshot</h2>
      ${PROFILE.metrics.map(m => `<div class="metric"><b>${esc(m.value)}</b><span class="muted">${esc(m.label)}</span></div>`).join("")}</section>
  </div>
  <section class="card"><h2>My Input</h2>
    <div class="grid2">
      <div><label for="intro"><b>Engineering journey summary</b></label><textarea id="intro" data-key="intro" placeholder="Write a short introduction"></textarea>
        <label for="notes"><b>Notes</b></label><textarea id="notes" data-key="notes" placeholder="Notes or comments (saved only in this browser)"></textarea></div>
      <div><b>Checklist</b>${["Add project details", "Add architecture/workflow explanation", "Add verified impact or metrics", "Add related redirect URL"].map((c, i) =>
        `<label class="check"><input type="checkbox" data-check="${i}" ${checks[i] ? "checked" : ""}> ${c}</label>`).join("")}
        <p class="muted">Saved in this browser only. Nothing is sent to a server.</p></div>
    </div></section>
  <h2 style="font-size:18px;margin:6px 0 12px">Important Info</h2>
  <div class="grid2">
    <section class="card"><h3>Key engineering highlights</h3>${list(PROFILE.highlights)}</section>
    <section class="card"><h3>Important technical learnings</h3>${list(PROFILE.learnings)}</section>
    
  </div>`;
  $("intro").value = store.get("intro", PROFILE.intro);
  $("notes").value = store.get("notes", "");
}

function renderTask(t) {
  $("pageTitle").textContent = t.title;
  const flow = t.workflow.map(s => `<span class="step">${ph(s)}</span>`).join('<span class="arr" aria-hidden="true">&rarr;</span>');
  const links = t.links.map(l => isPlaceholder(l.url)
    ? `<li>${esc(l.label)}: <span class="ph">${esc(l.url)}</span></li>`
    : `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join("");
  $("content").innerHTML = `
    <a class="back" href="#overview">&larr; Back to Overview</a>
    <p class="lead">${esc(t.summary)}</p>
    ${section("Business Context", list(t.context))}
    ${section("My Contribution", list(t.contribution))}
    ${section("Technical Implementation", t.tech.length ? list(t.tech) : "")}
    ${section("Workflow", t.workflow.length ? `<div class="flow">${flow}</div>` : "")}
    ${section("Challenges &amp; Solutions", list(t.challenges))}
    ${section("Impact", list(t.impact))}
    ${section("Related Links", links ? `<ul class="list">${links}</ul>` : "")}
    ${section("Personal Learnings", list(t.learnings))}`;
}

function route() {
  const id = decodeURIComponent(location.hash.slice(1)) || "overview";
  const t = TASKS.find(x => x.id === id);
  current = t ? id : "overview";
  renderNav();
  t ? renderTask(t) : renderOverview();
  closeMenu();
  window.scrollTo(0, 0);
}

function closeMenu() { $("sidebar").classList.remove("open"); $("scrim").classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); }
$("menuBtn").onclick = () => { const o = $("sidebar").classList.toggle("open"); $("scrim").classList.toggle("open", o); $("menuBtn").setAttribute("aria-expanded", o); };
$("scrim").onclick = closeMenu;

$("navList").addEventListener("click", e => {
  const b = e.target.closest("[data-ext]");
  if (b) { e.stopPropagation(); e.preventDefault(); const t = TASKS.find(x => x.id === b.dataset.ext); openUrl(t.url, t.title); }
});
$("brand").addEventListener("click", () => { if (location.hash === "#overview") route(); });

function applySearch() {
  query = $("search").value.trim().toLowerCase();
  $("clearSearch").hidden = !query;
  renderNav();
  if (current === "overview") { const y = scrollY; renderOverview(); scrollTo(0, y); }
}
$("search").addEventListener("input", applySearch);
$("clearSearch").onclick = () => { $("search").value = ""; applySearch(); $("search").focus(); };

$("content").addEventListener("input", e => { const k = e.target.dataset.key; if (k) store.set(k, e.target.value); });
$("content").addEventListener("change", e => {
  if (e.target.dataset.check === undefined) return;
  const c = store.get("checks", {}); c[e.target.dataset.check] = e.target.checked; store.set("checks", c);
});

window.addEventListener("hashchange", route);
route();
