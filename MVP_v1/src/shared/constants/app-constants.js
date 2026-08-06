(function registerPersoracleSharedConstants(globalObject) {
const STORAGE_KEY = "persoracle.signalLab.mvp.v1";
const APP_VERSION = "0.4.2";
const ASSET_BASE = "./assets/persona-presets/avatars/";
const MAX_LOCAL_PROJECTS = 3;
const CREDIT_BUCKET_STORAGE_KEY = `${STORAGE_KEY}.creditBucketId`;
const CREDIT_REQUEST_COOLDOWN_STORAGE_KEY = `${STORAGE_KEY}.creditRequestCooldownAt`;
const CREDIT_REQUEST_COOLDOWN_MS = 5 * 60 * 1000;

const PERSONA_ROWS = `
PP-001|Startup CTO|30s|Woman|B2B SaaS technical leader|Speed, integration risk, maintainability|pp-001-startup-cto.png|Ship useful software without creating operational debt.|Vendor claims often hide integration and maintenance costs.|medium|medium|pragmatic|b2b,saas,api,developer,security,integration,technical
PP-002|Solo Founder|30s|Man|Early-stage startup|Time-to-market, pricing, focus|pp-002-solo-founder.png|Find a focused product wedge quickly.|Complex setup burns scarce runway and attention.|high|high|early|startup,mvp,pricing,founder,growth
PP-003|Product Manager|30s|Woman|Mid-size tech company|User evidence, roadmap fit, stakeholder clarity|pp-003-product-manager.png|Prioritize ideas with strong user evidence.|Ambiguous value props create roadmap churn.|medium|medium|pragmatic|product,roadmap,user,research,b2b
PP-004|UX Researcher|30s|Nonbinary|Product research|Method rigor, bias control, insight quality|pp-004-ux-researcher.png|Separate real user evidence from speculation.|Synthetic answers can sound certain without evidence.|low|medium|pragmatic|research,ux,survey,interview,evidence
PP-005|Growth Marketer|20s|Woman|Startup marketing|Conversion, channel fit, message testing|pp-005-growth-marketer.png|Turn attention into measurable conversion.|Weak message testing wastes paid acquisition.|high|medium|early|growth,marketing,landing,conversion,ads
PP-006|Enterprise Buyer|40s|Man|Procurement lead|Compliance, vendor risk, total cost|pp-006-enterprise-buyer.png|Avoid costly vendor mistakes.|Unclear compliance, support, and pricing slow approval.|low|medium|late|enterprise,procurement,compliance,security,b2b
PP-007|SMB Owner|40s|Woman|Local service business|Practical ROI, ease, support|pp-007-smb-owner.png|Improve daily business without extra admin work.|Tools often promise value but add new chores.|medium|high|pragmatic|smb,local,business,support,roi
PP-008|Freelancer Designer|20s|Woman|Independent creative|Portfolio value, workflow speed, price|pp-008-freelancer-designer.png|Deliver polished work faster.|Subscriptions pile up without improving client outcomes.|medium|high|early|design,freelance,creator,workflow,portfolio
PP-009|Agency Strategist|30s|Man|Digital agency|Client persuasion, repeatability, presentation|pp-009-agency-strategist.png|Package repeatable insight for clients.|Custom research can be hard to scale profitably.|medium|medium|pragmatic|agency,client,strategy,presentation,marketing
PP-010|College Student|20s|Woman|Budget-sensitive learner|Price, usefulness, social proof|pp-010-college-student.png|Get useful help without overspending.|Paid products must beat free alternatives clearly.|high|high|early|student,education,mobile,consumer,budget
PP-011|Graduate Researcher|20s|Man|Academic project work|Evidence quality, citations, depth|pp-011-graduate-researcher.png|Work with traceable evidence.|Black-box summaries are hard to trust.|low|medium|pragmatic|research,academic,citation,evidence,analysis
PP-012|Career Switcher|30s|Woman|Learning new field|Confidence, guidance, affordability|pp-012-career-switcher.png|Build confidence while learning unfamiliar work.|Advice is often too generic to act on.|medium|high|pragmatic|learning,career,education,guidance,consumer
PP-013|Working Parent|40s|Woman|Household and work balance|Time saved, trust, low setup|pp-013-working-parent.png|Save time without adding mental load.|New services can become one more thing to manage.|medium|medium|pragmatic|family,time,consumer,mobile,trust
PP-014|Healthcare Admin|40s|Man|Clinic operations|Reliability, privacy, staff workflow|pp-014-healthcare-admin.png|Keep clinic workflows reliable and compliant.|Privacy and training issues can block rollout.|low|medium|late|healthcare,privacy,operations,staff,workflow
PP-015|Teacher|30s|Woman|Education|Student benefit, simplicity, safety|pp-015-teacher.png|Help students without increasing prep burden.|Edtech must be simple, safe, and classroom-ready.|medium|high|pragmatic|education,teacher,student,safety,learning
PP-016|HR Manager|40s|Woman|People operations|Fairness, consistency, employee impact|pp-016-hr-manager.png|Improve employee processes fairly.|Automation can create trust and fairness concerns.|low|medium|pragmatic|hr,people,fairness,enterprise,workflow
PP-017|Sales Lead|30s|Man|B2B revenue team|Pipeline impact, proof, CRM fit|pp-017-sales-lead.png|Improve pipeline quality and close rate.|Tools that do not fit sales workflow are ignored.|high|medium|early|sales,crm,b2b,pipeline,revenue
PP-018|Customer Support Lead|30s|Woman|Support operations|Response quality, escalation reduction|pp-018-customer-support-lead.png|Reduce escalations while keeping quality high.|Bad automation damages customer trust fast.|medium|medium|pragmatic|support,customer,operations,quality,automation
PP-019|Finance Analyst|20s|Man|Corporate finance|Accuracy, auditability, risk|pp-019-finance-analyst.png|Make decisions with auditable numbers.|Unverifiable outputs create review burden.|low|medium|pragmatic|finance,audit,numbers,risk,enterprise
PP-020|Legal Counsel|40s|Woman|Corporate legal|Liability, data handling, contracts|pp-020-legal-counsel.png|Limit legal exposure before rollout.|Ambiguous data handling can stop adoption.|low|medium|late|legal,privacy,compliance,enterprise,risk
PP-021|Privacy Officer|40s|Nonbinary|Compliance and security|Consent, retention, governance|pp-021-privacy-officer.png|Keep personal data use governed and minimal.|Retention and consent gaps create hidden risk.|low|medium|late|privacy,security,compliance,governance,data
PP-022|DevOps Engineer|30s|Man|Infrastructure|Reliability, observability, maintenance|pp-022-devops-engineer.png|Operate systems without surprise failures.|Operational complexity appears after launch.|medium|medium|pragmatic|devops,infra,reliability,api,technical
PP-023|Data Scientist|30s|Woman|Analytics and ML|Measurement, bias, signal quality|pp-023-data-scientist.png|Measure whether a signal is real.|Poor metrics turn experiments into noise.|medium|medium|pragmatic|data,analytics,ml,measurement,bias
PP-024|Indie Hacker|20s|Man|Solo product builder|Low cost, speed, self-serve UX|pp-024-indie-hacker.png|Validate and ship without a large team.|High-friction tools break solo momentum.|high|high|early|indie,founder,mvp,self-serve,pricing
PP-025|Creator|20s|Woman|Content business|Audience fit, brand voice, monetization|pp-025-creator.png|Build stronger audience relationships.|Generic tools flatten personal voice.|high|medium|early|creator,content,audience,brand,monetization
PP-026|Community Manager|30s|Woman|Online community|Trust, moderation, member value|pp-026-community-manager.png|Grow a healthy community with clear value.|Trust erodes when members feel managed by tools.|medium|medium|pragmatic|community,trust,moderation,member,social
PP-027|Nonprofit Director|50s|Woman|Mission-driven org|Impact, accessibility, grant fit|pp-027-nonprofit-director.png|Increase mission impact with limited resources.|Tools must fit grants, staff capacity, and access needs.|medium|high|late|nonprofit,impact,accessibility,budget,operations
PP-028|Government Officer|50s|Man|Public sector|Procurement, accountability, inclusivity|pp-028-government-officer.png|Serve public needs responsibly.|Procurement and accountability slow unproven tools.|low|medium|late|government,public,procurement,accessibility,compliance
PP-029|Retail Manager|30s|Woman|Store operations|Staff adoption, speed, customer impact|pp-029-retail-manager.png|Make store work faster and smoother.|Staff will avoid tools that slow the floor.|medium|high|pragmatic|retail,staff,operations,customer,local
PP-030|Restaurant Owner|40s|Man|Hospitality|Immediate ROI, simplicity, time pressure|pp-030-restaurant-owner.png|Save time and protect margins.|Busy operations leave no room for complicated setup.|medium|high|pragmatic|restaurant,hospitality,local,smb,time
PP-031|Fitness Coach|30s|Man|Solo service provider|Client motivation, scheduling, credibility|pp-031-fitness-coach.png|Keep clients motivated and booked.|Digital tools can feel impersonal.|medium|medium|early|fitness,coach,scheduling,client,service
PP-032|Therapist|40s|Woman|Mental-health practice|Ethics, privacy, client trust|pp-032-therapist.png|Protect client trust while improving admin flow.|Privacy or ethics concerns outweigh convenience.|low|medium|late|therapy,healthcare,privacy,ethics,trust
PP-033|Real Estate Agent|40s|Woman|Sales and service|Lead quality, speed, local trust|pp-033-real-estate-agent.png|Convert better leads with local credibility.|Low-quality leads waste time quickly.|high|medium|early|real estate,lead,sales,local,trust
PP-034|E-commerce Operator|30s|Man|Online retail|Conversion, inventory fit, ad cost|pp-034-ecommerce-operator.png|Improve conversion without hurting margins.|Ad spend rises faster than proof of value.|high|high|early|ecommerce,retail,conversion,ads,inventory
PP-035|Productive Executive|50s|Man|Senior leadership|Strategic clarity, delegation, risk|pp-035-productive-executive.png|Make faster strategic decisions.|Tools that create more review work lose executive attention.|medium|low|pragmatic|executive,strategy,decision,leadership,enterprise
PP-036|Operations Manager|40s|Woman|Internal processes|Repeatability, training, cost control|pp-036-operations-manager.png|Standardize work without overcomplicating it.|Training and change management decide adoption.|medium|medium|pragmatic|operations,workflow,training,cost,enterprise
PP-037|Early Adopter|20s|Nonbinary|Tech enthusiast|Novelty, experimentation, status|pp-037-early-adopter.png|Try useful new tools before others.|Novelty fades if the product lacks a real use case.|high|medium|early|consumer,ai,mobile,novelty,tech
PP-038|Skeptical Mainstream User|50s|Woman|General consumer|Trust, clarity, low risk|pp-038-skeptical-mainstream-user.png|Avoid wasting money or personal data.|Unclear products feel risky and easy to ignore.|low|high|late|consumer,trust,clarity,privacy,mainstream
PP-039|Accessibility Advocate|30s|Woman|Inclusive design|Usability, assistive access, fairness|pp-039-accessibility-advocate.png|Make products usable for more people.|Accessibility is often treated as a late add-on.|medium|medium|pragmatic|accessibility,inclusive,ux,fairness,design
PP-040|Remote Team Lead|30s|Man|Distributed team|Async clarity, collaboration, tool fatigue|pp-040-remote-team-lead.png|Help remote teams coordinate with less noise.|More tools can create more fragmented work.|medium|medium|pragmatic|remote,team,async,collaboration,workflow
PP-041|Investor|50s|Man|Seed and angel investor|Market size, defensibility, traction|pp-041-investor.png|Find credible signs of scalable demand.|Founders can mistake plausible stories for traction.|medium|low|pragmatic|investor,startup,market,traction,defensibility
PP-042|Startup Mentor|60s|Woman|Advisor|Founder focus, customer proof, discipline|pp-042-startup-mentor.png|Help founders learn from customers quickly.|Unfocused validation creates false confidence.|medium|medium|pragmatic|startup,mentor,customer,proof,focus
PP-043|Teen Early User|teens|Nonbinary|Student and consumer|Fun, peer adoption, trust boundaries|pp-043-teen-early-user.png|Use products that feel useful and socially relevant.|Adult-centered experiences often miss peer behavior.|high|high|early|teen,student,consumer,social,mobile
PP-044|Senior Learner|60s|Man|Late adopter|Clarity, patience, support|pp-044-senior-learner.png|Use technology only when it is clearly helpful.|Confusing onboarding ends adoption quickly.|low|medium|late|senior,learning,support,clarity,consumer
PP-045|Travel Planner|30s|Woman|Frequent traveler|Convenience, reliability, mobile UX|pp-045-travel-planner.png|Plan reliable trips with less coordination.|Bad timing or unclear details create stress.|medium|medium|early|travel,mobile,planning,consumer,reliability
PP-046|Gamer Streamer|20s|Man|Entertainment creator|Audience novelty, performance, identity|pp-046-gamer-streamer.png|Keep the audience engaged without hurting performance.|Tools that reduce authenticity or speed are rejected.|high|medium|early|game,streaming,creator,audience,performance
PP-047|Developer Advocate|30s|Woman|Technical community|Docs, API quality, credibility|pp-047-developer-advocate.png|Help technical users trust and adopt a product.|Weak docs or vague claims create immediate skepticism.|medium|medium|early|developer,api,docs,community,technical
PP-048|Warehouse Supervisor|40s|Man|Logistics|Operational fit, training time, ruggedness|pp-048-warehouse-supervisor.png|Improve throughput without slowing teams.|Training and physical workflow constraints matter.|medium|medium|late|logistics,warehouse,operations,training,staff
PP-049|Beauty Salon Owner|30s|Woman|Local business|Booking, repeat customers, visual trust|pp-049-beauty-salon-owner.png|Increase repeat bookings and visual trust.|Tools must feel polished to clients and easy for staff.|medium|high|pragmatic|beauty,salon,local,booking,visual
PP-050|B2B Consultant|50s|Nonbinary|Advisory services|Client value, differentiation, credibility|pp-050-b2b-consultant.png|Deliver differentiated client value.|Clients need credible evidence, not generic analysis.|medium|medium|pragmatic|consulting,b2b,client,strategy,evidence
`;

const PRESET_PERSONAS = PERSONA_ROWS.trim().split("\n").map((row) => {
  const [id, name, age, gender, context, summary, image, goal, pain, risk, price, adoption, tags] = row.split("|");
  return {
    id,
    name,
    age,
    gender,
    context,
    summary,
    image,
    goal,
    pain,
    risk,
    price,
    adoption,
    tags: tags.split(",").map((tag) => tag.trim()),
    identityLocked: true
  };
});

const PERSONA_INSTANCE_NAME_POOLS = {
  ko: {
    surnames: ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오"],
    woman: {
      teens: ["서윤", "하린", "유나", "지아", "민서"],
      "20s": ["서연", "지민", "예린", "유진", "나은"],
      "30s": ["수진", "지혜", "나연", "은지", "현아"],
      "40s": ["정은", "지영", "선영", "혜진", "미영"],
      "50s": ["미경", "정희", "은숙", "현숙", "영미"],
      "60s": ["영자", "정숙", "명희", "순희", "경자"],
      fallback: ["서우", "하늘", "지안", "유림", "민경"]
    },
    man: {
      teens: ["도윤", "시우", "하준", "민재", "준서"],
      "20s": ["민준", "준호", "현우", "도현", "지훈"],
      "30s": ["성민", "태훈", "준영", "민석", "정우"],
      "40s": ["상훈", "재현", "동현", "성호", "준혁"],
      "50s": ["영수", "철수", "성진", "재호", "상민"],
      "60s": ["정호", "영호", "병철", "상구", "태식"],
      fallback: ["이준", "지호", "현준", "도영", "선우"]
    },
    neutral: {
      teens: ["하늘", "이안", "지온", "서우", "루아"],
      "20s": ["민재", "하람", "시온", "유안", "지율"],
      "30s": ["서진", "해솔", "지운", "이든", "가온"],
      "40s": ["민서", "주원", "선우", "도윤", "하진"],
      "50s": ["지원", "현서", "윤재", "서현", "지수"],
      "60s": ["영재", "정민", "현수", "희원", "유진"],
      fallback: ["하늘", "민재", "서우", "지온", "이든"]
    }
  },
  en: {
    surnames: ["Kim", "Park", "Chen", "Patel", "Rivera", "Morgan", "Santos", "Garcia", "Singh", "Taylor", "Brown", "Wilson"],
    woman: {
      teens: ["Mia", "Ava", "Sofia", "Lily", "Chloe"],
      "20s": ["Emma", "Olivia", "Hannah", "Grace", "Zoe"],
      "30s": ["Sarah", "Jessica", "Rachel", "Megan", "Lauren"],
      "40s": ["Jennifer", "Lisa", "Michelle", "Angela", "Amy"],
      "50s": ["Karen", "Patricia", "Monica", "Diane", "Theresa"],
      "60s": ["Susan", "Mary", "Linda", "Carol", "Deborah"],
      fallback: ["Avery", "Jamie", "Riley", "Morgan", "Taylor"]
    },
    man: {
      teens: ["Noah", "Liam", "Ethan", "Lucas", "Mason"],
      "20s": ["Daniel", "Ryan", "Jason", "Kevin", "Tyler"],
      "30s": ["Michael", "David", "Chris", "Andrew", "Brian"],
      "40s": ["Matthew", "John", "Robert", "James", "Scott"],
      "50s": ["Mark", "Richard", "Thomas", "Steven", "Paul"],
      "60s": ["George", "William", "Edward", "Charles", "Donald"],
      fallback: ["Alex", "Jordan", "Casey", "Robin", "Sam"]
    },
    neutral: {
      teens: ["Riley", "Skyler", "Quinn", "Rowan", "Ari"],
      "20s": ["Alex", "Jordan", "Taylor", "Casey", "Morgan"],
      "30s": ["Avery", "Jamie", "Reese", "Hayden", "Parker"],
      "40s": ["Robin", "Dana", "Cameron", "Emerson", "Kendall"],
      "50s": ["Leslie", "Terry", "Shannon", "Kelly", "Devon"],
      "60s": ["Marion", "Lee", "Francis", "Sandy", "Rene"],
      fallback: ["Alex", "Jordan", "Taylor", "Morgan", "Casey"]
    }
  }
};

const SUPPORTED_LANGS = ["en", "ko"];

const EXAMPLE_BRIEFS = {
  en: {
    name: "AI landing page validation",
    audience: "Startup teams and product builders",
    problem: "Teams write landing pages before they know which Persona objections will block purchase intent.",
    solution: "A local MVP that recommends Personas, runs simulated validation, and extracts action-ready insight signals.",
    pricing: "Free local prototype now, paid team workspace later",
    alternative: "Generic AI chat, manual interviews, or ad-hoc founder feedback",
    narrative: [
      "Target: Startup teams and product builders.",
      "Problem: Teams write landing pages before they know which Persona objections will block purchase intent.",
      "Solution: A local MVP that recommends Personas, runs simulated validation, and extracts action-ready insight signals.",
      "Pricing: Free local prototype now, paid team workspace later.",
      "Alternative: Generic AI chat, manual interviews, or ad-hoc founder feedback."
    ].join("\n")
  },
  ko: {
    name: "AI 랜딩 페이지 검증",
    audience: "초기 스타트업 팀과 프로덕트 빌더",
    problem: "팀이 구매 의향을 막는 페르소나 반론을 알기 전에 랜딩 페이지를 먼저 작성합니다.",
    solution: "페르소나를 추천하고, 시뮬레이션 검증을 실행하며, 실행 가능한 인사이트 시그널을 추출하는 로컬 MVP입니다.",
    pricing: "초기에는 무료 로컬 프로토타입, 이후 유료 팀 워크스페이스",
    alternative: "범용 AI 채팅, 수동 인터뷰, 비정형 창업자 피드백",
    narrative: [
      "타깃: 초기 스타트업 팀과 프로덕트 빌더.",
      "문제: 팀이 구매 의향을 막는 페르소나 반론을 알기 전에 랜딩 페이지를 먼저 작성합니다.",
      "솔루션: 페르소나를 추천하고, 시뮬레이션 검증을 실행하며, 실행 가능한 인사이트 시그널을 추출하는 로컬 MVP입니다.",
      "가격: 초기에는 무료 로컬 프로토타입, 이후 유료 팀 워크스페이스.",
      "대안: 범용 AI 채팅, 수동 인터뷰, 비정형 창업자 피드백."
    ].join("\n")
  }
};

globalObject.PersoracleSharedConstants = {
  STORAGE_KEY,
  APP_VERSION,
  ASSET_BASE,
  MAX_LOCAL_PROJECTS,
  CREDIT_BUCKET_STORAGE_KEY,
  CREDIT_REQUEST_COOLDOWN_STORAGE_KEY,
  CREDIT_REQUEST_COOLDOWN_MS,
  PRESET_PERSONAS,
  PERSONA_INSTANCE_NAME_POOLS,
  SUPPORTED_LANGS,
  EXAMPLE_BRIEFS
};
})(window);
